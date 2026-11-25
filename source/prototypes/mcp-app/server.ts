import { pathToFileURL } from 'node:url';
import { readFileSync, realpathSync } from 'node:fs';

import { registerAppTool } from '@modelcontextprotocol/ext-apps/server';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

import { createDailySet } from '../../plugins/sidequest/lib/escape.mjs';
import { registerGameTools } from './game-tools.ts';
export { SIDEQUEST_LIVE_URL, SIDEQUEST_WIDGET_URI } from './game-tools.ts';
import { controlOpening } from '../../plugins/sidequest/lib/opening-controller.mjs';
import widgetAsset from './public/sidequest-widget.html';
import nativeAsset from '../../plugins/sidequest/skills/sidequest/assets/claude-inline-widget.html';
import pluginManifest from '../../plugins/sidequest/.claude-plugin/plugin.json';
import {
  getPreferences,
  setPreferences,
  preferencesDirectory,
} from '../../plugins/sidequest/lib/preferences.mjs';
import { startPreferencesServer } from '../../plugins/sidequest/lib/local-preferences-server.mjs';
import { prepareGame } from '../../plugins/sidequest/lib/prepare-game.mjs';

// The build copies these readable HTML files alongside the server. Resolve
// against this module, not cwd, so relocated and symlinked installs work.
const widgetHtml = readFileSync(new URL(widgetAsset, import.meta.url), 'utf8');
const nativeTemplate = readFileSync(new URL(nativeAsset, import.meta.url), 'utf8');

function savedPuzzleSize() {
  try { return getPreferences().puzzleSize; } catch { return 'medium'; }
}
function savedDisplayMode() {
  try { return getPreferences().displayMode; } catch { return 'expanded'; }
}

export function createSidequestServer({ localTools = true } = {}) {
  const server = new McpServer({
    name: 'sidequest',
    version: pluginManifest.version,
  });

  let localBridge: ReturnType<typeof startPreferencesServer> | undefined;
  const bridge = () =>
    (localBridge ||= startPreferencesServer({
      directory: preferencesDirectory(),
      render: (endpoint: string) => {
        const dailyChallenges = createDailySet();
        const data = JSON.stringify({
          ...dailyChallenges[0],
          dailyChallenges,
          puzzleSize: savedPuzzleSize(),
          displayMode: savedDisplayMode(),
        }).replaceAll('<', '\\u003c');
        return (
          '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sidequest</title></head><body><script>window.sidequestSettingsEndpoint=' +
          JSON.stringify(endpoint) +
          ';</script>' +
          nativeTemplate.replace('__SIDEQUEST_CHALLENGE__', data) +
          '</body></html>'
        );
      },
    }).catch((error) => {
      localBridge = undefined;
      throw error;
    }));
  if (localTools) {
    for (const write of [false, true]) {
      registerAppTool(
        server,
        write ? 'set_sidequest_preferences' : 'get_sidequest_preferences',
        {
          title: write
            ? 'Save Sidequest preferences'
            : 'Read Sidequest preferences',
          description: write
            ? 'Save user-requested Sidequest preferences on this device, shared by Codex and Claude. puzzleSize is small, medium or large and controls puzzle content, not the host pane. displayMode controls compact or expanded puzzle content. pausedUntil temporarily suppresses automatic breaks without deleting progress. Delay is 0–3600 seconds and applies to the next prompt; Off stops pending openings. Transcript falls back to the in-app pane in apps without transcript rendering. Only change fields requested by the user.'
            : 'Read saved Sidequest preferences: automatic breaks, delay, pause, compact/expanded display, auto/transcript/side-panel opening and puzzleSize. Shared by Codex and Claude on this device.',
          inputSchema: write
            ? {
                enabled: z.boolean().optional(),
                displayMode: z.enum(['compact', 'expanded']).optional(),
                pausedUntil: z.number().int().min(0).max(8640000000000000).optional(),
                waitSeconds: z.number().int().min(0).max(3600).optional(),
                surface: z
                  .enum(['auto', 'transcript', 'side-panel'])
                  .optional(),
                puzzleSize: z.enum(['small', 'medium', 'large']).optional(),
              }
            : {},
          annotations: {
            readOnlyHint: !write,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false,
          },
          _meta: { ui: { visibility: ['model', 'app'] } },
        },
        async (patch: {
          enabled?: boolean;
          displayMode?: string;
          pausedUntil?: number;
          waitSeconds?: number;
          surface?: string;
          puzzleSize?: string;
        }) => {
          const preferences = write ? setPreferences(patch) : getPreferences();
          return {
            content: [
              {
                type: 'text' as const,
                text: JSON.stringify({
                  preferences,
                  scope: 'this-device',
                  timing:
                    'Delay changes apply to the next prompt; Off stops pending openings.',
                }),
              },
            ],
            structuredContent: { preferences },
          };
        },
      );
    }
    server.registerTool(
      'prepare_sidequest_browser',
      {
        title: 'Prepare Sidequest for the side browser',
        description:
          'Return a local puzzle URL with working preference dropdowns for the current in-app browser. This prepares a loopback preview, not a visible pane. Use open_in_codex in Codex or preview_start in Claude after ticket freshness checking. Never use an OS browser opener.',
        inputSchema: {},
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      async () => {
        const { url } = await bridge();
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify({ url, visible: false }),
            },
          ],
          structuredContent: { url, visible: false },
        };
      },
    );
  }

  if (localTools)
    server.registerTool(
      'prepare_sidequest_file',
      {
        title: 'Prepare Sidequest for the in-app file preview',
        description:
          'Create a private temporary HTML puzzle in an existing, already-authorized session scratch directory. Returns a local path, not a visible puzzle. Use the host file preview tool to display it. No publishing, network, or browser launch. Never expand filesystem permissions for an optional break.',
        inputSchema: {
          format: z
            .enum(['document', 'fragment'])
            .default('document')
            .describe(
              'Use fragment only for a confirmed Codex native inline visualization surface; document for a rendered file pane.',
            ),
          directory: z
            .string()
            .min(1)
            .describe(
              'Absolute path to the current session’s existing authorized scratch directory, not a project source directory.',
            ),
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
      },
      async ({ directory, format }) => {
        // A denied loopback listener must not prevent the authorized file preview.
        const settingsEndpoint = await bridge()
          .then((value) => value.endpoint)
          .catch(() => undefined);
        const result = await prepareGame({
          directory,
          settingsEndpoint,
          template: nativeTemplate,
          format,
        });
        return {
          content: [{ type: 'text' as const, text: JSON.stringify(result) }],
          structuredContent: result,
        };
      },
    );

  if (localTools)
    server.registerTool<
      Record<string, never>,
      {
        action: z.ZodEnum<{
          begin: 'begin';
          check: 'check';
          opened: 'opened';
          queued: 'queued';
          uncertain: 'uncertain';
          failed: 'failed';
        }>;
        ticket: z.ZodString;
      }
    >(
      'sidequest_opening',
      {
        title: 'Sidequest opening status',
        description:
          'Claim or complete a fresh automatic Sidequest opening ticket supplied by the trusted wait hook. Begin/check report whether to proceed; they do not open UI. Failed attempts stay silent: no OS notifications or external browser. Never invent a ticket. Prefer this tool over terminal status commands.',
        inputSchema: {
          action: z.enum([
            'begin',
            'check',
            'opened',
            'queued',
            'uncertain',
            'failed',
          ]),
          ticket: z.string().regex(/^[a-f0-9]{32}\.[a-f0-9-]{36}$/),
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false,
        },
      },
      async ({ action, ticket }) => {
        const result = await controlOpening(action, ticket);
        return {
          content: [{ type: 'text' as const, text: JSON.stringify(result) }],
          structuredContent: result,
        };
      },
    );

  registerGameTools(server, { widgetHtml, localTools, preferences: getPreferences });

  server.server.onclose = () => {
    if (localBridge)
      void localBridge.then((value) => value.close()).catch(() => {});
  };
  return server;
}

export async function runSidequestServer() {
  // Chat compatibility tests need game tools only, never scratch-file writes
  // or the coding-agent hook controller. Keep Code's default unchanged.
  const server = createSidequestServer({
    localTools: !process.argv.includes('--chat'),
  });
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

const entryPoint = process.argv[1];
if (
  entryPoint &&
  import.meta.url === pathToFileURL(realpathSync(entryPoint)).href
) {
  runSidequestServer().catch((error: unknown) => {
    const message =
      error instanceof Error ? (error.stack ?? error.message) : String(error);
    process.stderr.write(`Sidequest MCP server failed: ${message}\n`);
    process.exitCode = 1;
  });
}
