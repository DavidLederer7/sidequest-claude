import { build } from '../prototypes/mcp-app/node_modules/esbuild/lib/main.js';
import {
  mkdir,
  readFile,
  readdir,
  writeFile,
  unlink,
  cp,
  rm,
} from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const base = join(root, 'prototypes/mcp-app');
const output = join(root, 'plugins/sidequest/mcp');
// Preserve dependency boundaries: MCP's compatibility layer uses all three
// Zod entrypoints. ESM splitting shares their common implementation once.
// HTML stays a readable asset, never an encoded JS string or remote download.
const options = {
  absWorkingDir: base,
  entryPoints: {
    'sidequest-mcp-app': 'server.ts',
    'validation-v3': 'node_modules/zod/v3/index.js',
    'validation-v4': 'node_modules/zod/v4/index.js',
    'validation-mini': 'node_modules/zod/v4-mini/index.js',
  },
  bundle: true,
  splitting: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  preserveSymlinks: true,
  tsconfig: join(base, 'tsconfig.json'),
  external: ['../scripts/wait-detector.mjs'],
  loader: { '.html': 'file' },
  assetNames: 'assets/[name]',
  // All modules share a directory; asset URLs resolve identically from an
  // entrypoint or shared chunk. Never relocate chunks into a subdirectory.
  chunkNames: 'shared-[hash]',
  outExtension: { '.js': '.mjs' },
  outdir: output,
  write: false,
  metafile: true,
};
// Keep dependency module boundaries visible to reviewers. Add public entrypoints
// for substantial source modules instead of producing a monolithic SDK chunk.
const discovery = await build(options);
for (const [path, info] of Object.entries(discovery.metafile.inputs)) {
  if (
    (info.bytes < 16000 && !path.includes('zod/v4/locales/')) ||
    !path.includes('node_modules/') ||
    !/\.m?js$/.test(path)
  )
    continue;
  const name = path
    .replace(/^.*node_modules\//, '')
    .replace(/[^a-zA-Z0-9]+/g, '-');
  options.entryPoints['dependency-' + name] = path;
}
const result = await build(options);
// Ship the first-party inputs as well as readable generated modules. Third-party
// source module names and exact dependency versions remain in BUILD-MAP/notices.
const sourceRoot = join(root, 'plugins/sidequest/source');
await rm(sourceRoot, { recursive: true, force: true });
const sources = new Set([
  ...Object.keys(result.metafile.inputs)
    .filter(
      (path) => !path.includes('node_modules/') && !path.endsWith('.html'),
    )
    .map((path) => relative(root, join(base, path))),
  'prototypes/mcp-app/escape-widget.js',
  'prototypes/mcp-app/mcp-bridge.js',
  'prototypes/mcp-app/browser-app.js',
  'prototypes/mcp-app/preferences-fetch.js',
  'prototypes/mcp-app/settings-request.js',
  'plugins/sidequest/lib/escape-drag.mjs',
  'plugins/sidequest/lib/escape-input.mjs',
  'plugins/sidequest/scripts/wait-detector.mjs',
  'prototypes/mcp-app/escape-widget.css',
  'components/escape/victory.css',
  'prototypes/mcp-app/package.json',
  'prototypes/mcp-app/tsconfig.json',
  'prototypes/mcp-app/package-lock.json',
  'scripts/build-escape-widgets.mjs',
  'scripts/bundle-mcp.mjs',
]);
for (const path of sources) {
  if (path.startsWith('..') || path.startsWith('/'))
    throw Error('Source escapes repository');
  await mkdir(dirname(join(sourceRoot, path)), { recursive: true });
  await cp(join(root, path), join(sourceRoot, path));
}
await writeFile(join(sourceRoot, 'package.json'), '{"private":true,"type":"module"}\n');
await writeFile(
  join(sourceRoot, 'README.md'),
  '# Build inputs\n\nFirst-party source used by this release is preserved here at its repository paths.\nInstall the pinned build dependencies in prototypes/mcp-app with npm ci, then\nrun scripts/build-escape-widgets.mjs and scripts/bundle-mcp.mjs from this root.\nThe installed plugin never installs dependencies or builds code. Third-party\nmodule paths are recorded in ../mcp/BUILD-MAP.json and exact versions/licenses\nin ../THIRD-PARTY-NOTICES.md. No credentials are required.\n',
);
const inventory = result.outputFiles.map((file) => ({
  path: relative(output, file.path).replaceAll('\\', '/'),
  bytes: file.contents.length,
}));
for (const file of inventory) {
  if (file.bytes > 256 * 1024)
    throw Error(`Readable marketplace file exceeds 256 KiB: ${file.path}`);
}
// Remove only obsolete generated chunks; never sweep arbitrary MCP files.
const current = new Set(inventory.map((file) => file.path));
await mkdir(output, { recursive: true });
for (const name of await readdir(output)) {
  if (
    /^(?:shared-[A-Z0-9]+|dependency-[a-zA-Z0-9-]+|validation-[a-zA-Z0-9-]+)\.mjs$/.test(
      name,
    ) &&
    !current.has(name)
  )
    await unlink(join(output, name));
}
for (const file of result.outputFiles) {
  await mkdir(dirname(file.path), { recursive: true });
  await writeFile(file.path, file.contents);
}
const outputs = Object.fromEntries(
  Object.entries(result.metafile.outputs).map(([path, value]) => [
    relative(output, join(base, path)).replaceAll('\\', '/'),
    [
      ...new Set(
        [...Object.keys(value.inputs), value.entryPoint].filter(Boolean),
      ),
    ].map((input) => input.replace('../../plugins/sidequest/', 'plugin/')),
  ]),
);
await writeFile(
  join(output, 'BUILD-MAP.json'),
  JSON.stringify(
    {
      description:
        'Readable local ESM modules and HTML assets. No runtime downloads. Paths are relative to prototypes/mcp-app in the source repository; plugin/ denotes plugins/sidequest.',
      files: inventory.map((file) => ({
        ...file,
        sources: outputs[file.path]?.length
          ? outputs[file.path]
          : ['esbuild-generated-runtime-helpers'],
      })),
    },
    null,
    2,
  ) + '\n',
);
const packages = new Map();
for (const input of Object.keys(result.metafile.inputs)) {
  if (!input.includes('node_modules/')) continue;
  let directory = dirname(join(base, input));
  while (directory.includes('node_modules')) {
    try {
      const pkg = JSON.parse(
        await readFile(join(directory, 'package.json'), 'utf8'),
      );
      if (!pkg.name) {
        directory = dirname(directory);
        continue;
      }
      if (!packages.has(pkg.name)) {
        const files = (await readdir(directory)).filter((name) =>
          /^(licen[cs]e|copying)(\.|$)/i.test(name),
        );
        const texts = await Promise.all(
          files.map((name) => readFile(join(directory, name), 'utf8')),
        );
        if (!texts.length)
          throw new Error('Missing license text for ' + pkg.name);
        packages.set(
          pkg.name,
          `## ${pkg.name} ${pkg.version}\n\nLicense: ${pkg.license || 'See below'}\n\n${texts.join('\n\n')}`,
        );
      }
      break;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      directory = dirname(directory);
    }
  }
}
await writeFile(
  join(root, 'plugins/sidequest/THIRD-PARTY-NOTICES.md'),
  '# Bundled MCP dependency notices\n\nGenerated from the exact modules included in the server bundle.\n\n' +
    [...packages.values()]
      .sort((a, b) => a.localeCompare(b))
      .join('\n\n---\n\n'),
);
console.log(
  `Built MCP server and notices for ${packages.size} bundled dependencies.`,
);
