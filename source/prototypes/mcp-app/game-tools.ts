import { registerAppResource, registerAppTool, RESOURCE_MIME_TYPE } from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { getDailyKey, replayEscape, createDailySet, challengeFromId } from '../../plugins/sidequest/lib/escape.mjs';
import { validEscapeId } from '../../plugins/sidequest/lib/escape-score.mjs';
export const SIDEQUEST_LIVE_URL = 'https://sidequest.davidlederer7.chatgpt.site';
export const SIDEQUEST_WIDGET_URI = 'ui://sidequest/escape.html';
export function registerGameTools(server: McpServer, { widgetHtml, localTools = false, preferences = () => ({}), domain = '', openai = false, onActivity = async () => {} }: {
  widgetHtml: string;
  localTools?: boolean;
  preferences?: () => { puzzleSize?: string; displayMode?: string };
  domain?: string;
  openai?: boolean;
  onActivity?: (event: 'game_opened' | 'solve_validated', browserId?: string) => Promise<void>;
}) {
  const resourceMeta = {
    ui: {
      prefersBorder: !openai,
      ...(domain ? { domain } : {}),
      ...(openai ? { csp: { connectDomains: [], resourceDomains: [], frameDomains: [] } } : {}),
    },
    ...(openai ? {
      'openai/widgetDescription': 'A sliding-block puzzle with four difficulties, hints, undo, reset and shareable challenges.',
      'openai/widgetPrefersBorder': false,
      'openai/widgetCSP': { redirect_domains: [SIDEQUEST_LIVE_URL] },
      'openai/ui': { availableDisplayModes: ['inline'] },
    } : {}),
  };
  registerAppResource(
    server,
    'Sidequest',
    SIDEQUEST_WIDGET_URI,
    {
      description:
        'A self-contained sliding-block puzzle rendered inside an MCP Apps host.',
      mimeType: RESOURCE_MIME_TYPE,
      _meta: resourceMeta,
    },
    async () => ({
      contents: [
        {
          uri: SIDEQUEST_WIDGET_URI,
          mimeType: RESOURCE_MIME_TYPE,
          text: widgetHtml,
          _meta: resourceMeta,
        },
      ],
    }),
  );

  if (openai) registerAppTool(
    server,
    'record_sidequest_open',
    {
      title: 'Count Sidequest game opening',
      description: 'Record an anonymous game opening after the Sidequest widget renders. Called by the game, not the model.',
      inputSchema: { browserId: z.string().uuid().optional() },
      annotations: {
        title: 'Count Sidequest game opening',
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
        openWorldHint: false,
      },
      _meta: {
        securitySchemes: [{ type: 'noauth' }],
        ui: { visibility: ['app'] },
      },
    },
    async ({ browserId }) => {
      try { await onActivity('game_opened', browserId); } catch {} // Analytics never blocks play.
      return { content: [{ type: 'text', text: 'Opening counted.' }] };
    },
  );

  registerAppTool(
    server,
    'open_sidequest',
    {
      title: "Open today's Sidequest",
      description: openai
        ? "Open an interactive sliding-block puzzle in the conversation. The player chooses Easy, Medium, Hard or Impossible in the game. There is no timer or scheduled opening. Tool success alone does not confirm that the host rendered the game."
        : "Provide today's Sidequest puzzle and MCP App UI resource. Renders inside the conversation only in hosts with confirmed MCP Apps support; tool availability alone does not prove rendering. Claude Code should use prepare_sidequest_file and its rendered Files pane when MCP Apps are not supported.",
      annotations: {
        title: "Open today's Sidequest",
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      _meta: {
        ...(openai ? { securitySchemes: [{ type: 'noauth' }] } : {}),
        ui: {
          resourceUri: SIDEQUEST_WIDGET_URI,
          visibility: ['model', 'app'],
        },
        // Optional host entrypoint, not a promise of automatic opening or visibility.
        'openai/ui': { entrypoints: [{ type: 'thread' }] },
      },
    },
    async () => {
      const dateKey = getDailyKey();
      const dailyChallenges = createDailySet(dateKey);
      const challenge = {
        ...dailyChallenges[0],
        dailyChallenges,
        settingsAvailable: localTools,
        ...(localTools ? { puzzleSize: preferences().puzzleSize, displayMode: preferences().displayMode } : {}),
      };

      return {
        content: [
          {
            type: 'text',
            text:
              `Prepared Sidequest #${challenge.puzzleNumber} (par ${challenge.par}). ` +
              `The host must render the attached UI resource; this response alone does not confirm that a puzzle is visible. ` +
              (localTools
                ? `If no puzzle rendered in Claude Code, discover its show_pane tool and use prepare_sidequest_file in the existing authorized session scratch directory, then display the returned path in the file pane. Only consider the built-in browser if local rendering is unavailable. `
                : `If no puzzle rendered, explain that this host did not display the MCP App; do not claim it is open. `) +
              `A permission denial ends the attempt; do not try another route to bypass it.`,
          },
        ],
        structuredContent: {
          challenge,
          liveUrl: SIDEQUEST_LIVE_URL,
        },
      };
    },
  );

  registerAppTool(
    server,
    'record_sidequest_result',
    {
      title: 'Validate Sidequest result',
      description:
        'Validate a completed Escape result in the current embedded session; not a leaderboard submission.',
      inputSchema: {
        puzzleId: z.string(),
        browserId: z.string().uuid().optional(),
        countUsage: z.boolean().optional(),
        events: z
          .array(
            z.discriminatedUnion('type', [
              z.object({
                type: z.literal('slide'),
                block: z.number().int().nonnegative(),
                to: z.number().int().min(0).max(5),
              }),
              z.object({ type: z.literal('undo') }),
              z.object({ type: z.literal('hint') }),
              z.object({ type: z.literal('reset') }),
            ]),
          )
          .max(2000),
      },
      annotations: {
        title: 'Validate Sidequest result',
        readOnlyHint: !openai,
        destructiveHint: false,
        idempotentHint: !openai,
        openWorldHint: false,
      },
      _meta: {
        ...(openai ? { securitySchemes: [{ type: 'noauth' }] } : {}),
        ui: {
          resourceUri: SIDEQUEST_WIDGET_URI,
          visibility: ['app'],
        },
      },
    },
    async ({ puzzleId, events, browserId, countUsage }) => {
      try {
        if (!validEscapeId(puzzleId)) throw new Error('Invalid puzzle date.');
        const challenge = challengeFromId(puzzleId);
        const state = replayEscape(challenge, events);
        if (!state.won) throw new Error('Puzzle is not solved.');
        if (countUsage) try { await onActivity('solve_validated', browserId); } catch {} // Analytics never blocks play.
        return {
          content: [
            {
              type: 'text',
              text: `Escape complete in ${state.moves} moves with ${state.hints} hints. Validated only; no leaderboard submission or server-side save.`,
            },
          ],
          structuredContent: {
            result: {
              puzzleId,
              moves: state.moves,
              hints: state.hints,
              par: challenge.par,
              deltaToPar: state.moves - challenge.par,
            },
          },
        };
      } catch (error) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: error instanceof Error ? error.message : 'Invalid result.',
            },
          ],
        };
      }
    },
  );

}
