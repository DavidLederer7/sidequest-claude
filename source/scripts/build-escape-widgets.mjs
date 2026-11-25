import { readFile, writeFile, mkdir } from 'node:fs/promises';
import {
  build,
  transform,
} from '../prototypes/mcp-app/node_modules/esbuild/lib/main.js';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const buildScript = async (mcp) =>
  (
    await build({
      absWorkingDir: process.cwd(),
      entryPoints: ['prototypes/mcp-app/escape-widget.js'],
      bundle: true,
      format: 'iife',
      platform: 'browser',
      target: 'es2020',
      tsconfigRaw: { compilerOptions: { alwaysStrict: true } },
      minify: false,
      minifySyntax: !mcp, // Remove unreachable host calls from the native fragment.
      write: false,
      define: { 'window.__SIDEQUEST_MCP__': String(mcp) },
      // The native fragment must not carry the SDK's initialization side
      // effects (or its payload) when it has no MCP host.
      plugins: mcp
        ? []
        : [
            {
              name: 'omit-unused-mcp-client',
              setup(builder) {
                builder.onResolve({ filter: /^\.\/mcp-bridge\.js$/ }, () => ({
                  path: 'unused-mcp-client',
                  namespace: 'sidequest-native',
                }));
                builder.onLoad(
                  { filter: /.*/, namespace: 'sidequest-native' },
                  () => ({
                    contents: 'export const createMcpBridge = undefined;',
                    loader: 'js',
                  }),
                );
              },
            },
          ],
    })
  ).outputFiles[0].text.replace(/^[\t ]+$/gm, '');
const [inlineScript, mcpScript] = await Promise.all([
  buildScript(false),
  buildScript(true),
]);
const css = (
  await transform(
    (await readFile('prototypes/mcp-app/escape-widget.css', 'utf8')) +
      (await readFile('components/escape/victory.css', 'utf8')),
    { loader: 'css', minify: false },
  )
).code;
const base =
  '<style>' + css + '</style><div id="escape-inline">Opening Sidequest…</div>';
const inline =
  base +
  '<script>window.sidequestChallenge=__SIDEQUEST_CHALLENGE__;' +
  inlineScript +
  '</script>';
const mcp =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sidequest</title></head><body>' +
  base +
  '<script>' +
  mcpScript +
  '</script></body></html>';
await mkdir('plugins/sidequest/skills/sidequest/assets', { recursive: true });
await mkdir('prototypes/mcp-app/public', { recursive: true });
await writeFile(
  'plugins/sidequest/skills/sidequest/assets/claude-inline-widget.html',
  inline,
);
await writeFile('prototypes/mcp-app/public/sidequest-widget.html', mcp);
console.log('Built Escape inline and MCP widgets from shared game logic.');
