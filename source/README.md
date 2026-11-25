# Build inputs

First-party source used by this release is preserved here at its repository paths.
Install the pinned build dependencies in prototypes/mcp-app with npm ci, then
run scripts/build-escape-widgets.mjs and scripts/bundle-mcp.mjs from this root.
The installed plugin never installs dependencies or builds code. Third-party
module paths are recorded in ../mcp/BUILD-MAP.json and exact versions/licenses
in ../THIRD-PARTY-NOTICES.md. No credentials are required.
