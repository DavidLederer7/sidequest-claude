# Sidequest review notes

This plugin needs no Sidequest API key or account credential. Its declared
`sidequest-chat` remote MCP connection powers inline Chat/Cowork play; local
Code play uses the bundled server or standalone terminal game. No `user_config`
credential is required or requested.

## Directory package and remote connector

The Claude directory package excludes native mods and the Codex hook-review
launcher. Its four standard command hooks only track local break timing.

The declared remote endpoint is
`https://sidequest-claude-mcp.davidlederer7.workers.dev/mcp`. It serves puzzle
requests and validates move histories in memory. It does not receive hook
tickets, credentials, prompts or source code, persist scores, or edit local
preferences. Regular Chat opens on request only. Cowork automatic inline play
was confirmed by the user on October 11; it requires the full plugin, not just
the connector. See `PRIVACY.md` for hosting and public-website data handling.

## Local hook data flow

`scripts/wait-detector.mjs` imports `lib/opening-state.mjs`,
`lib/preferences.mjs` and `lib/runtime-config.mjs`. That dependency graph uses
only local filesystem, hashing, time and path operations. It has no HTTP client,
network connection or child-process launcher.

- `sessionKey()` hashes the hook-supplied session ID into a local filename.
  This is a storage identifier, not an API key. The raw session ID, prompt text
  and tool input are not stored in the state file or copied into opening output.
- `runtime-config.mjs` selects only `SIDEQUEST_STATE_DIR`,
  `SIDEQUEST_WAIT_SECONDS` and `SIDEQUEST_WAIT_MODE`. Direct `SIDEQUEST_DEBUG`
  access controls local error logging. None is a vendor credential. The plugin
  does not enumerate, copy or forward the installer's entire environment.
- The website address in the hook instructions is a fixed in-app fallback URL.
  The hook does not request that address or append session IDs, environment
  values or opening tickets to it. The URL check in `opening-state.mjs` only
  detects an existing host UI-opening action to avoid duplicate openings.
- State and preferences stay under the configured local Sidequest directory.
  The host sees the hook's timing instructions and opaque opening ticket through
  standard tool/hook output; this is not a direct upload to the game website.

The preview bridge in `lib/local-preferences-server.mjs` is separate: it listens
only on `127.0.0.1`, validates Host/Origin and uses a freshly generated per-process
capability URL. That capability permits puzzle/preference access only; it is
not read from an account or environment and is not sent to the public website.

## November 25 remediation (0.5.26)

- Removed the native terminal mod and its environment mutation from the Claude
  directory package. Standard command hooks remain; no `modules` entry ships.
- Removed the Codex-only CLI launcher and references to it from the Claude skill.
- Formatted all puzzle catalogs. First-party build inputs ship in `source/`.
- `opening-state.mjs` now names its local filename argument `sessionDigest`.
  It is still the same SHA-256 filename identifier, not an API key or credential.
  No new authentication configuration is required. The MCP bundle was rebuilt.
- Replaced the browser's general-purpose SDK bundle with a small readable MCP
  Apps protocol client. It accepts messages only from its parent window, pins a
  non-opaque origin after initialization, validates replies, bounds outstanding
  requests, times out failures, and cleans up on teardown. Tests exercise it
  against the official AppBridge, including early tool results and host errors.
- The server retains the official MCP SDK. Its build preserves dependency module
  boundaries (including locale modules) as readable local ESM files. It does not
  encode, fetch, or reconstruct a hidden executable payload.
- The release audit rejects any file above 256 KiB, more than 512 files, binary
  payloads, exceptionally long source lines, accidental credentials, symlinks,
  developer paths, native mods and the Codex launcher.

`mcp/BUILD-MAP.json` records each generated file's inputs and size. Exact
third-party versions and licenses are in `THIRD-PARTY-NOTICES.md`. First-party
build inputs and the dependency lockfile are in `source/`. Runtime installation
requires no package download, compiler, credential, or build step.

Local checks do not constitute Anthropic approval. The new version must undergo
fresh directory policy and security scans; no appeal or exception is assumed.

## Product scope and public website

The local stdio server is for supported coding hosts; the separately declared
remote connector is for Chat/Cowork inline play. Host permissions remain the user's responsibility.
Optional opening instructions do not approve hooks or bypass permissions.

The public game website has its own score service. The bundled local game does
not upload scores to it. Sharing deliberately exposes the selected challenge
link/result through the user's chosen sharing service. See `PRIVACY.md` for the
full local-plugin and website distinction.
