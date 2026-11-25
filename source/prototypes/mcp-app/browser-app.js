// Small MCP Apps client for Sidequest's six host operations. No runtime imports.
// Protocol: https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx
// Tested against the official AppBridge; the server still uses the official SDK.
const object = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const toolResult = (value) =>
  object(value) &&
  Array.isArray(value.content) &&
  value.content.every(
    (part) => object(part) && typeof part.type === 'string',
  ) &&
  (value.structuredContent === undefined || object(value.structuredContent));
const context = (value) =>
  object(value) &&
  (value.displayMode === undefined ||
    ['inline', 'fullscreen', 'pip'].includes(value.displayMode)) &&
  (value.availableDisplayModes === undefined ||
    (Array.isArray(value.availableDisplayModes) &&
      value.availableDisplayModes.every((mode) =>
        ['inline', 'fullscreen', 'pip'].includes(mode),
      )));

export class BrowserApp {
  constructor({
    window: view = globalThis.window,
    timeout = 10000,
    autoResize = true,
  } = {}) {
    this.view = view;
    this.timeout = timeout;
    this.autoResize = autoResize;
    this.pending = new Map();
    this.listeners = new Map();
    this.sequence = 0;
    this.closed = false;
    this.initialized = false;
    this.hostContext = {};
  }
  addEventListener(name, handler) {
    const listeners = this.listeners.get(name) || [];
    listeners.push(handler);
    this.listeners.set(name, listeners);
  }
  emit(name, value) {
    for (const handler of this.listeners.get(name) || []) handler(value);
  }
  send(message) {
    if (this.closed) throw Error('Sidequest host connection is closed');
    // A sandbox host can have an opaque origin. Only the exact parent window
    // may reply; pin its origin after the correlated initialization response.
    this.view.parent.postMessage(
      { jsonrpc: '2.0', ...message },
      this.origin || '*',
    );
  }
  request(method, params, validate = object, timeout = this.timeout) {
    if (this.closed)
      return Promise.reject(Error('Sidequest host connection is closed'));
    if (method !== 'ui/initialize' && !this.initialized)
      return Promise.reject(Error('Sidequest host is not initialized'));
    if (this.pending.size >= 32)
      return Promise.reject(Error('Too many pending host requests'));
    const id = `sidequest-${++this.sequence}`;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(Error(`Host request timed out: ${method}`));
      }, timeout);
      this.pending.set(id, { resolve, reject, timer, validate, method });
      try {
        this.send({ id, method, params });
      } catch (error) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(error);
      }
    });
  }
  receive(event) {
    if (
      this.closed ||
      event.source !== this.view.parent ||
      (this.origin && event.origin !== this.origin)
    )
      return;
    const message = event.data;
    if (!object(message) || message.jsonrpc !== '2.0') return;
    if (typeof message.method === 'string') {
      if (!this.initialized) return;
      const params = message.params;
      if (message.id !== undefined) {
        if (!['string', 'number'].includes(typeof message.id)) return;
        if (message.method === 'ping')
          this.send({ id: message.id, result: {} });
        else if (
          message.method === 'ui/resource-teardown' &&
          (params === undefined || object(params))
        ) {
          Promise.resolve()
            .then(() => this.onteardown?.())
            .then(
              () => {
                this.send({ id: message.id, result: {} });
                this.close();
              },
              () => {
                this.send({
                  id: message.id,
                  error: { code: -32603, message: 'Teardown failed' },
                });
                this.close();
              },
            );
        } else
          this.send({
            id: message.id,
            error: { code: -32601, message: 'Method not supported' },
          });
      } else if (
        message.method === 'ui/notifications/tool-result' &&
        toolResult(params)
      ) {
        this.emit('toolresult', params);
      } else if (
        message.method === 'ui/notifications/host-context-changed' &&
        context(params)
      ) {
        this.hostContext = { ...this.hostContext, ...params };
        this.emit('hostcontextchanged', this.hostContext);
      }
      return;
    }
    const pending = this.pending.get(message.id);
    if (!pending) return;
    clearTimeout(pending.timer);
    this.pending.delete(message.id);
    if (object(message.error)) {
      pending.reject(
        Error(
          typeof message.error.message === 'string'
            ? message.error.message
            : 'Host rejected request',
        ),
      );
    } else if (pending.validate(message.result)) {
      if (pending.method === 'ui/initialize') {
        if (event.origin && event.origin !== 'null') this.origin = event.origin;
      }
      pending.resolve(message.result);
    } else pending.reject(Error('Invalid host response'));
  }
  async connect() {
    if (this.handler || this.closed)
      throw Error('Sidequest host connection already used');
    if (!this.view?.parent || this.view.parent === this.view)
      throw Error('MCP App requires a parent host');
    this.handler = (event) => this.receive(event);
    this.view.addEventListener('message', this.handler);
    try {
      const result = await this.request(
        'ui/initialize',
        {
          appInfo: { name: 'sidequest-escape', version: '0.5.26' },
          appCapabilities: {},
          protocolVersion: '2026-01-26',
        },
        (value) =>
          object(value) &&
          value.protocolVersion === '2026-01-26' &&
          object(value.hostCapabilities) &&
          object(value.hostInfo) &&
          typeof value.hostInfo.name === 'string' &&
          typeof value.hostInfo.version === 'string' &&
          (value.hostContext === undefined || context(value.hostContext)),
      );
      this.hostContext = result.hostContext || {};
      this.initialized = true;
      // Set initialized BEFORE sending: hosts can immediately deliver the puzzle.
      this.send({ method: 'ui/notifications/initialized' });
      if (this.autoResize) this.observeSize();
    } catch (error) {
      this.close();
      throw error;
    }
  }
  observeSize() {
    const view = this.view;
    if (
      !view.ResizeObserver ||
      !view.document?.body ||
      !view.requestAnimationFrame
    )
      return;
    let scheduled = false,
      previous = '';
    const update = () => {
      if (scheduled || this.closed) return;
      scheduled = true;
      this.frame = view.requestAnimationFrame(() => {
        scheduled = false;
        if (this.closed) return;
        const root = view.document.documentElement;
        const oldHeight = root.style.height;
        let height;
        try {
          root.style.height = 'max-content';
          height = Math.ceil(root.getBoundingClientRect().height);
        } finally {
          root.style.height = oldHeight;
        }
        const width = Math.ceil(view.innerWidth);
        if (
          !Number.isFinite(width) ||
          !Number.isFinite(height) ||
          width < 0 ||
          height < 0
        )
          return;
        const size = `${width}:${height}`;
        if (size !== previous) {
          previous = size;
          this.send({
            method: 'ui/notifications/size-changed',
            params: { width, height },
          });
        }
      });
    };
    this.observer = new view.ResizeObserver(update);
    this.observer.observe(view.document.documentElement);
    this.observer.observe(view.document.body);
    update();
  }
  getHostContext() {
    return this.hostContext;
  }
  callServerTool(params) {
    return this.request('tools/call', params, toolResult);
  }
  sendMessage(params, options) {
    return this.request('ui/message', params, object, options?.timeout);
  }
  openLink(params) {
    return this.request('ui/open-link', params);
  }
  requestDisplayMode(params) {
    return this.request(
      'ui/request-display-mode',
      params,
      (value) =>
        object(value) && ['inline', 'fullscreen', 'pip'].includes(value.mode),
    );
  }
  close() {
    this.closed = true;
    this.initialized = false;
    if (this.handler) this.view.removeEventListener('message', this.handler);
    this.observer?.disconnect();
    if (this.frame !== undefined) this.view.cancelAnimationFrame?.(this.frame);
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(Error('Sidequest host connection closed'));
    }
    this.pending.clear();
  }
}
