import { BrowserApp } from './browser-app.js';

// Register handlers before connecting: some hosts deliver the first puzzle
// during the handshake. The small protocol client handles transport and sizing.
export function createMcpBridge(
  { onResult, onContext, onTeardown },
  app = new BrowserApp(),
) {
  app.addEventListener('toolresult', onResult);
  app.addEventListener('hostcontextchanged', onContext);
  app.onteardown = async () => {
    onTeardown();
    return {};
  };
  return {
    async connect() {
      await app.connect();
      onContext(app.getHostContext() || {});
    },
    preferences: (patch) =>
      app.callServerTool({
        name: patch ? 'set_sidequest_preferences' : 'get_sidequest_preferences',
        arguments: patch || {},
      }),
    record: (args) => app.callServerTool(args),
    // Only called by an explicit user click. A host acknowledgement is not
    // proof that setup, hook review, or the follow-up test has completed.
    sendRequest: (text) =>
      app.sendMessage(
        {
          role: 'user',
          content: [{ type: 'text', text }],
        },
        { timeout: 10000 },
      ),
    openLink: (args) => app.openLink(args),
    displayMode: (args) => app.requestDisplayMode(args),
  };
}
