import {
  beginBlockDrag,
  settleBlock,
  EXIT_TRAVEL,
  exitTravel,
} from '../../plugins/sidequest/lib/escape-drag.mjs';
import { clickTarget } from '../../plugins/sidequest/lib/escape-input.mjs';
import { createMcpBridge } from './mcp-bridge.js';
import { fetchPreferences } from './preferences-fetch.js';
import { settingsChangeRequest } from './settings-request.js';
import pluginManifest from '../../plugins/sidequest/.claude-plugin/plugin.json';
import {
  replayEscape,
  moveRange,
  solveEscape,
  escapeShare,
  puzzleLink,
  practiceChallenge,
} from '../../plugins/sidequest/lib/escape.mjs';

const root = document.getElementById('escape-inline');
const arrowIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;pointer-events:none"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>';
let challenge = null,
  events = [],
  hint = null,
  selected = null,
  minimized = false,
  drag = null,
  dragged = false,
  hostContext = {};
let mcpBridge;
let mcpConnected = false;
let openingCounted = false;
let openingInFlight = false;
const usageChoiceKey = 'sidequest:inline:usage-counts';
const browserIdKey = 'sidequest:inline:anonymous-browser-id';
let usagePreference;
function usageEnabled() {
  if (usagePreference !== undefined) return usagePreference;
  try { return localStorage.getItem(usageChoiceKey) !== 'off'; }
  catch { return true; }
}
function anonymousBrowserId() {
  try {
    let id = localStorage.getItem(browserIdKey);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(browserIdKey, id);
    }
    return id;
  } catch { return undefined; }
}
function countOpeningOnce() {
  if (window.__SIDEQUEST_USAGE__ !== true || !gameOnly() || !mcpConnected || !challenge || openingCounted || openingInFlight || !usageEnabled()) return;
  openingInFlight = true;
  void mcpBridge.record({
    name: 'record_sidequest_open',
    arguments: { browserId: anonymousBrowserId() },
  }).then(() => { openingCounted = true; }).catch(() => {}).finally(() => { openingInFlight = false; });
}
const gameOnly = () => window.sidequestChallenge?.settingsAvailable === false;
const chatSizeKey = 'sidequest:inline:chat-size';
const welcomeKey = 'sidequest:inline:welcome:v1';
let welcomeDismissed = false;
try { welcomeDismissed = localStorage.getItem(welcomeKey) === 'dismissed'; } catch {}
let sizeRevision = 0;
let displayRevision = 0, displayKnown = false, displaySave = Promise.resolve();
const displayKey = 'sidequest:inline:display-mode';
let displayNotice = '';
try {
  const saved = localStorage.getItem(displayKey);
  if (['compact', 'expanded'].includes(saved)) applyDisplayMode(saved);
} catch {}
function applyDisplayMode(value) {
  if (!['compact', 'expanded'].includes(value)) return;
  displayKnown = true;
  minimized = value === 'compact';
}
function setDisplayMode(value) {
  const revision = ++displayRevision;
  applyDisplayMode(value);
  try { localStorage.setItem(displayKey, value); } catch {}
  displayNotice = 'Saving display choice…';
  saveRuns();
  render();
  // Serialize writes so rapid Open / Minimize clicks cannot save out of order.
  if (gameOnly()) { displayNotice = ''; render(); return; }
  displaySave = displaySave.catch(() => {}).then(async () => {
    try {
      await preferencesRequest({ displayMode: value });
      if (revision === displayRevision) displayNotice = '';
    } catch {
      if (revision === displayRevision) displayNotice = 'Changed here only. Shared settings are disconnected; ask your chat to remember ' + value + ' mode.';
    }
    if (revision === displayRevision) render();
  });
}
function applyPuzzleSize(value) {
  sizeRevision++;
  root.dataset.puzzleSize = ['small', 'medium', 'large'].includes(value)
    ? value : 'medium';
}
async function refreshPuzzleSize() {
  if (gameOnly()) {
    try { applyPuzzleSize(localStorage.getItem(chatSizeKey) || 'medium'); } catch {}
    return;
  }
  const revision = sizeRevision;
  const displayVersion = displayRevision;
  try {
    const preferences = await preferencesRequest();
    // A remounted file/card can contain an older payload. Read the saved choice,
    // but never let an in-flight read overwrite a later user save.
    if (revision === sizeRevision && ['small', 'medium', 'large'].includes(preferences.puzzleSize))
      applyPuzzleSize(preferences.puzzleSize);
    if (displayVersion === displayRevision) {
      applyDisplayMode(preferences.displayMode);
      if (challenge) render();
    }
  } catch {} // Unavailable settings must not prevent play or erase the payload size.
}
async function pausePanel() {
  const { body, confirm, cancel, revision } = openPanel(
    root.querySelector('#pause-breaks'), 'Pause automatic breaks',
    'Applies to Codex and Claude on this computer. You can still open and play puzzles yourself.',
    'Apply', async () => {
      confirm.disabled = true;
      const now = Date.now();
      const tomorrow = new Date(now);
      tomorrow.setHours(24, 0, 0, 0);
      const patch = choice.value === 'off' ? { enabled: false, pausedUntil: now }
        : choice.value === 'resume' ? { enabled: true, pausedUntil: now }
        : { pausedUntil: choice.value === 'tomorrow' ? tomorrow.getTime() : now + Number(choice.value) * 60000 };
      try {
        const saved = await preferencesRequest(patch);
        if (revision !== panelRevision) return;
        status.textContent = !saved.enabled ? 'Automatic breaks are off until you resume them. Manual play still works.'
          : saved.pausedUntil > Date.now() ? 'Paused until ' + new Date(saved.pausedUntil).toLocaleString() + '. No catch-up pop-up when the pause ends.'
          : 'Resumed for your next work session. Your display choice is unchanged.';
        cancel.textContent = 'Done';
      } catch {
        if (revision !== panelRevision) return;
        status.textContent = 'Save was not confirmed. Ask your chat to check your pause setting before retrying. This preview cannot guarantee automatic breaks are paused.';
      } finally {
        if (revision === panelRevision) confirm.disabled = false;
      }
    },
  );
  const label = document.createElement('label');
  label.textContent = 'Pause for';
  const choice = document.createElement('select');
  choice.id = 'pause-duration';
  choice.setAttribute('aria-label', 'Pause automatic breaks duration');
  for (const [value, text] of [['30', '30 minutes'], ['60', '1 hour'], ['tomorrow', 'Until tomorrow (local midnight)'], ['off', 'Until I resume'], ['resume', 'Resume automatic breaks']]) {
    const option = document.createElement('option');
    option.value = value; option.textContent = text; choice.append(option);
  }
  choice.value = '30';
  const status = document.createElement('p');
  status.className = 'copy-status'; status.setAttribute('role', 'status');
  status.textContent = 'Checking current status…';
  label.append(choice); body.append(label, status);
  try {
    const saved = await preferencesRequest();
    if (revision !== panelRevision) return;
    status.textContent = !saved.enabled ? 'Automatic breaks are currently off.'
      : saved.pausedUntil > Date.now() ? 'Currently paused until ' + new Date(saved.pausedUntil).toLocaleString() + '.'
      : 'Automatic breaks are on.';
  } catch {
    if (revision === panelRevision) status.textContent = 'Shared settings are disconnected. Ask your chat to pause or resume automatic breaks.';
  }
}
const live = 'https://sidequest.davidlederer7.chatgpt.site';
const runs = {};
let rounds = {};
let celebrating = false, celebrationTimer;
const packRun = (events) =>
  events
    .map((e) =>
      e.type === 'slide' ? 's' + e.block.toString(36) + e.to : e.type[0],
    )
    .join('');
function unpackRun(value) {
  if (Array.isArray(value)) return value; // Older host snapshots remain valid.
  if (typeof value !== 'string' || value.length > 6000)
    throw Error('Invalid saved run');
  const events = [];
  for (let i = 0; i < value.length; i++) {
    if (value[i] === 's')
      events.push({
        type: 'slide',
        block: parseInt(value[++i], 36),
        to: Number(value[++i]),
      });
    else if ('uhr'.includes(value[i]))
      events.push({ type: { u: 'undo', h: 'hint', r: 'reset' }[value[i]] });
    else throw Error('Invalid saved run');
  }
  return events;
}
function currentRound(base) {
  try {
    return practiceChallenge(base, rounds[base.difficulty] || 0);
  } catch {
    return base;
  }
}
function loadRoundCursors(day) {
  try {
    rounds =
      JSON.parse(
        localStorage.getItem('sidequest:inline:rounds:' + day) || '{}',
      ) || {};
  } catch {
    rounds = {};
  }
}
function initialRound(next) {
  // Explicit single-puzzle payloads and restored host snapshots win. Only the
  // default daily-set opening uses the player's last chosen level.
  if (next.difficulty === 'easy' && next.dailyChallenges) {
    try {
      const level = localStorage.getItem('sidequest:inline:selected-level');
      const saved = next.dailyChallenges.find((c) => c.difficulty === level);
      if (saved) return { ...next, ...currentRound(saved), dailyChallenges: next.dailyChallenges };
    } catch {}
  }
  return currentRound(next);
}
let dailyChallenges = [],
  lastSavedSnapshot = '',
  storageWarning = '';
function saveRuns() {
  try { localStorage.setItem('sidequest:inline:selected-level', challenge.difficulty); } catch {}
  const snapshot = {
    day: challenge.dateKey,
    level: challenge.difficulty,
    minimized,
    welcomeDismissed,
    rounds,
    runs: Object.fromEntries(
      Object.entries(runs).map(([id, events]) => [id, packRun(events)]),
    ),
  };
  lastSavedSnapshot = JSON.stringify(snapshot);
  try {
    localStorage.setItem(
      'sidequest:inline:rounds:' + challenge.dateKey,
      JSON.stringify(rounds),
    );
  } catch {}
  // Host snapshots have a 16 KiB limit. Never silently claim a long run persisted.
  if (window.openai?.setWidgetState && lastSavedSnapshot.length < 14000)
    window.openai
      .setWidgetState({ modelContent: null, privateContent: snapshot })
      .catch(() => {
        storageWarning = 'Host saving is unavailable. Keep this view open.';
        if (root.querySelector('#daily-note'))
          root.querySelector('#daily-note').textContent = storageWarning;
      });
  else if (window.openai?.setWidgetState)
    storageWarning =
      'This long run exceeds host saving limits. Keep this view open.';
}
// Keep transient UI in the iframe's top layer: no transcript reflow or host dialogs.
let panelOrigin = null;
let panelRevision = 0;
function closePanel() {
  panelRevision++;
  const dialog = root.querySelector('#game-dialog');
  if (dialog?.open) dialog.close();
  panelOrigin?.focus({ preventScroll: true });
  panelOrigin = null;
}
function openPanel(origin, title, description, actionLabel, action) {
  const dialog = root.querySelector('#game-dialog');
  if (dialog.open) closePanel();
  panelOrigin = origin;
  const revision = ++panelRevision;
  root.querySelector('#panel-title').textContent = title;
  root.querySelector('#panel-description').textContent = description;
  const body = root.querySelector('#panel-body');
  const actions = root.querySelector('#panel-actions');
  body.replaceChildren();
  actions.replaceChildren();
  root.querySelector('#panel-close').onclick = closePanel;
  dialog.oncancel = (event) => {
    event.preventDefault();
    closePanel();
  };
  // Only a gesture beginning and ending on the backdrop dismisses the dialog.
  let backdrop = false;
  dialog.onpointerdown = (event) => {
    backdrop = event.target === dialog;
  };
  dialog.onclick = (event) => {
    if (backdrop && event.target === dialog) closePanel();
    backdrop = false;
  };
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'panel-button secondary';
  cancel.textContent = actionLabel ? 'Cancel' : 'Got it';
  cancel.onclick = closePanel;
  actions.append(cancel);
  let confirm;
  if (actionLabel) {
    confirm = document.createElement('button');
    confirm.type = 'button';
    confirm.id = 'panel-confirm';
    confirm.className = 'panel-button primary';
    confirm.textContent = actionLabel;
    confirm.onclick = () => action(confirm, revision);
    actions.append(confirm);
  }
  dialog.showModal();
  cancel.focus({ preventScroll: true });
  return { body, confirm, cancel, revision };
}
async function preferencesRequest(patch) {
  if (
    window.__SIDEQUEST_MCP__ &&
    window.sidequestChallenge?.settingsAvailable !== false
  ) {
    const response = await mcpBridge.preferences(patch);
    if (response.isError || !response.structuredContent?.preferences)
      throw Error('Settings unavailable');
    return response.structuredContent.preferences;
  }
  if (!window.sidequestSettingsEndpoint)
    throw Error('Settings connection unavailable');
  return fetchPreferences(window.sidequestSettingsEndpoint, patch);
}
const setupRequest = 'Help me set up Sidequest automatic breaks in this app. Check that the plugin is enabled, guide me through any required hook approvals without approving them for me, ask which delay I want, and help me test it. Do not change unrelated settings.';
const testRequest = 'Help me test Sidequest automatic breaks in this chat. Read my saved delay first. If breaks are Off, ask before enabling them. If the delay is over 60 seconds, ask before a long test. Run separate foreground work steps past the delay and follow only a fresh automatic hook ticket; do not manually open the game, change permissions, or send notifications. Continue work after the opening and ask me whether the puzzle appeared and is playable. If there is no ticket, diagnose rather than claiming success.';
function dismissWelcome() {
  welcomeDismissed = true;
  try { localStorage.setItem(welcomeKey, 'dismissed'); } catch {}
  if (challenge) saveRuns();
  render();
}
function renderWelcome() {
  let card = root.querySelector('#welcome');
  if (!card) {
    card = document.createElement('section');
    card.id = 'welcome';
    card.className = 'welcome-card';
    card.setAttribute('aria-label', 'Welcome to Sidequest');
    const title = document.createElement('h2');
    title.textContent = 'Your agent works. You stay sharp.';
    const copy = document.createElement('p');
    copy.textContent = 'Play a puzzle now, or set up automatic breaks for longer tasks. Setup is always in Settings.';
    const actions = document.createElement('div');
    actions.className = 'welcome-actions';
    const play = document.createElement('button');
    play.id = 'welcome-play';
    play.type = 'button';
    play.className = 'panel-button secondary';
    play.textContent = 'Play now';
    play.onclick = () => { dismissWelcome(); root.querySelector('#settings').focus({ preventScroll: true }); };
    const setup = document.createElement('button');
    setup.id = 'welcome-setup';
    setup.type = 'button';
    setup.className = 'panel-button primary';
    setup.textContent = 'Set up automatic breaks';
    setup.onclick = () => { dismissWelcome(); void settingsPanel(true); };
    actions.append(play, setup);
    card.append(title, copy, actions);
    root.querySelector('.escape-heading').append(card);
  }
  card.hidden = welcomeDismissed || minimized;
  if (gameOnly()) card.hidden = true;
}
function automaticBreaksGuide(revision, expanded = false) {
  const guide = document.createElement('details');
  guide.id = 'automatic-breaks-setup';
  guide.className = 'setup-guide';
  guide.open = expanded;
  const summary = document.createElement('summary');
  summary.textContent = 'Automatic breaks setup';
  const intro = document.createElement('p');
  intro.textContent = 'Chose Play now? Setup is always available here. Setup checks installation and helps choose a delay. Test checks whether a puzzle opens during work. ' + (window.__SIDEQUEST_MCP__ ? 'Ask chat to help below.' : 'These buttons show messages to paste into your chat; they do not start setup or a test here.');
  const steps = document.createElement('ol');
  for (const text of [
    'With the Sidequest plugin installed, paste the setup request below into your Codex or Claude Code chat.',
    'In Codex, review and approve Sidequest’s hooks (the scripts that detect longer work). The supported review screen is /hooks in Codex CLI. Ask your chat to help you find it; approve only hooks you have reviewed. In Claude Code, confirm Sidequest is enabled and follow any host permission prompts.',
    'Choose a Show after delay instead of Off and save your preferences. If settings are disconnected, ask your chat to set the delay. Saving a delay does not approve hooks.',
    'Start a new chat and ask for a tool-using task longer than your delay. The puzzle can open at the next completed tool step—not during uninterrupted thinking. If nothing appears, ask your chat to check the setup.',
  ]) {
    const item = document.createElement('li');
    item.textContent = text;
    steps.append(item);
  }
  const prompt = document.createElement('textarea');
  prompt.id = 'setup-request';
  prompt.className = 'share-fallback';
  prompt.readOnly = true;
  prompt.rows = 4;
  prompt.setAttribute('aria-label', 'Automatic breaks setup request');
  prompt.value = setupRequest;
  const copy = document.createElement('button');
  copy.id = 'copy-setup-request';
  copy.type = 'button';
  copy.className = 'panel-button';
  copy.textContent = 'Copy setup request';
  const status = document.createElement('p');
  status.className = 'copy-status';
  status.setAttribute('role', 'status');
  const send = document.createElement('button');
  send.id = 'send-setup-request';
  send.type = 'button';
  send.className = 'panel-button primary';
  send.textContent = window.__SIDEQUEST_MCP__ ? 'Ask chat to set up' : 'Setup request';
  const test = document.createElement('button');
  test.id = 'test-automatic-breaks';
  test.type = 'button';
  test.className = 'panel-button secondary';
  test.textContent = window.__SIDEQUEST_MCP__ ? 'Ask chat to test' : 'Test request';
  let manualCopy = false;
  // A rejected second request must not re-enable an already delivered first one.
  const delivered = new Set();
  const updateRequestButtons = () => {
    send.disabled = delivered.has(send);
    test.disabled = delivered.has(test);
  };
  const copyLabel = () => manualCopy ? 'Select text to copy' : (prompt.value === testRequest ? 'Copy test request' : 'Copy setup request');
  const selectForCopy = () => {
    prompt.focus({ preventScroll: true });
    prompt.select();
    prompt.scrollIntoView?.({ block: 'nearest' });
  };
  status.textContent = window.__SIDEQUEST_MCP__ ? '' : 'Choose a request, copy it, then paste and send it in your Claude Code chat. If copying is unavailable, use ⌘C or Ctrl+C on the selected text.';
  const dispatch = async (text, button) => {
    if (button.disabled) return;
    prompt.value = text;
    copy.textContent = copyLabel();
    prompt.setAttribute('aria-label', text === testRequest ? 'Automatic breaks test request' : 'Automatic breaks setup request');
    if (!window.__SIDEQUEST_MCP__) {
      selectForCopy();
      status.textContent = (text === testRequest ? 'Test request selected. No test has started.' : 'Setup request selected. No settings have changed.') + ' Press ⌘C or Ctrl+C, then paste and send it in your coding chat.';
      return;
    }
    send.disabled = test.disabled = true;
    status.textContent = 'Sending request…';
    try {
      const result = await mcpBridge.sendRequest(text);
      if (revision !== panelRevision) return;
      if (result.isError) {
        status.textContent = 'Your host did not accept the request. Copy it below and paste it into your chat.';
        updateRequestButtons();
        return;
      }
      button.textContent = 'Request sent';
      delivered.add(button);
      status.textContent = 'Request sent to chat. Setup is not verified yet. Check your chat for the next step.';
      // Do not resubmit an acknowledged request on repeated clicks.
      updateRequestButtons();
    } catch {
      if (revision !== panelRevision) return;
      status.textContent = 'Could not confirm delivery. Check your chat before copying this request to avoid sending it twice.';
      // A timeout may have delivered. Keep dispatch disabled in this dialog.
    }
  };
  send.onclick = () => dispatch(setupRequest, send);
  test.onclick = () => dispatch(testRequest, test);
  copy.onclick = async () => {
    if (manualCopy) {
      selectForCopy();
      status.textContent = 'Text selected, not copied. Press ⌘C or Ctrl+C, then paste and send it in your coding chat.';
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt.value);
      if (revision !== panelRevision) return;
      status.textContent = 'Copied. Paste it into your coding chat.';
    } catch {
      if (revision !== panelRevision) return;
      manualCopy = true;
      copy.textContent = copyLabel();
      selectForCopy();
      status.textContent = 'This preview could not copy to your clipboard. Text selected, not copied. Press ⌘C or Ctrl+C, then paste and send it in your coding chat.';
    }
  };
  const actions = document.createElement('div');
  actions.className = 'welcome-actions';
  actions.append(send, test);
  const note = document.createElement('p');
  note.textContent = 'These buttons request help; they do not grant permissions. Confirm a puzzle opens during work before considering automatic setup complete.';
  guide.append(summary, intro, steps, actions, prompt, copy, note, status);
  return guide;
}
async function settingsPanel(expandSetup = false) {
  if (window.__SIDEQUEST_MCP__ && gameOnly()) {
    const { body } = openPanel(root.querySelector('#settings'), 'Puzzle settings',
      'Play on request in this chat. Automatic breaks require a supported Claude Code or Cowork session; chat does not run plugin hooks.');
    const label = document.createElement('label');
    label.textContent = 'Puzzle size';
    const size = document.createElement('select');
    size.setAttribute('aria-label', 'Puzzle size');
    for (const value of ['small', 'medium', 'large']) {
      const option = document.createElement('option');
      option.value = value; option.textContent = value[0].toUpperCase() + value.slice(1);
      size.append(option);
    }
    size.value = root.dataset.puzzleSize || 'medium';
    const status = document.createElement('p'); status.setAttribute('role', 'status');
    status.textContent = 'Size and minimize apply here only, not to your coding apps.';
    size.onchange = () => {
      applyPuzzleSize(size.value);
      try { localStorage.setItem(chatSizeKey, size.value); status.textContent = 'Saved in this browser/widget.'; }
      catch { status.textContent = 'Applied for this view. This host blocks persistent storage.'; }
    };
    label.append(size); body.append(label, status);
    const usageLabel = document.createElement('label');
    usageLabel.className = 'setting-field';
    const usage = document.createElement('input');
    usage.type = 'checkbox';
    usage.checked = usageEnabled();
    usageLabel.append(usage, document.createTextNode(' Count anonymous game openings and solves'));
    const usageNote = document.createElement('p');
    usageNote.textContent = 'A random ID kept in this browser helps estimate distinct browsers. No names, chats or move histories are saved for analytics. Turn this off any time.';
    usage.onchange = () => {
      usagePreference = usage.checked;
      let saved = true;
      try {
        localStorage.setItem(usageChoiceKey, usage.checked ? 'on' : 'off');
        if (!usage.checked) localStorage.removeItem(browserIdKey);
      } catch { saved = false; }
      if (usage.checked) countOpeningOnce();
      status.textContent = saved
        ? (usage.checked ? 'Anonymous counting is on.' : 'Anonymous counting is off for future activity.')
        : 'Applied for this view. This host could not save your usage choice.';
    };
    if (window.__SIDEQUEST_USAGE__ === true) body.append(usageLabel, usageNote);
    return;
  }
  let current, disconnected = false, requestArea, requestSequence = 0;
  const { body, confirm, cancel, revision } = openPanel(
    root.querySelector('#settings'),
    'Your Sidequest rhythm',
    'Choose when a puzzle appears, where it opens, and its size.',
    'Save preferences',
    async () => {
      if (disconnected) {
        const sequence = ++requestSequence;
        let request;
        try {
          request = settingsChangeRequest({ size: size.value, surface: surface.value, delay: delay.value, custom: custom.value });
        } catch (error) {
          status.textContent = error.message;
          return;
        }
        requestArea.value = request;
        requestArea.hidden = false;
        try {
          await navigator.clipboard.writeText(request);
          if (revision !== panelRevision || sequence !== requestSequence) return;
          status.textContent = 'Copied — not saved yet. Paste and send this request in your coding chat, then wait for confirmation.';
          confirm.textContent = 'Copy settings request';
        } catch {
          if (revision !== panelRevision || sequence !== requestSequence) return;
          requestArea.focus({ preventScroll: true });
          requestArea.select();
          status.textContent = 'Text selected, not copied or saved. Press ⌘C or Ctrl+C, then paste and send it in your coding chat. Wait for confirmation.';
          confirm.textContent = 'Select request to copy';
        }
        return;
      }
      const seconds =
        delay.value === 'custom'
          ? Number(custom.value)
          : delay.value === 'off'
            ? current.waitSeconds
            : Number(delay.value);
      if (
        (delay.value === 'custom' && custom.value.trim() === '') ||
        !Number.isInteger(seconds) ||
        seconds < 0 ||
        seconds > 3600
      ) {
        status.textContent = 'Choose a whole number from 0 to 3,600 seconds.';
        custom.focus();
        return;
      }
      confirm.disabled =
        delay.disabled =
        surface.disabled =
        size.disabled =
        custom.disabled =
          true;
      status.textContent = 'Saving…';
      try {
        current = await preferencesRequest({
          enabled: delay.value !== 'off',
          waitSeconds: seconds,
          surface: surface.value,
          puzzleSize: size.value,
        });
        // A successful save still applies if the dialog was closed meanwhile.
        applyPuzzleSize(current.puzzleSize);
        if (revision !== panelRevision) return;
        status.textContent = 'Saved on this device for Codex and Claude.';
        confirm.textContent = 'Saved';
        cancel.textContent = 'Done';
      } catch {
        if (revision !== panelRevision) return;
        status.textContent =
          'Save was not confirmed; it may still have applied. Reopen Settings to check, or ask your chat to check your Sidequest preferences before trying again.';
      } finally {
        if (revision === panelRevision)
          confirm.disabled =
            delay.disabled =
            surface.disabled =
            size.disabled =
            custom.disabled =
              false;
      }
    },
  );
  confirm.disabled = true;
  const status = document.createElement('p');
  status.className = 'copy-status';
  status.setAttribute('role', 'status');
  status.textContent = 'Loading your preferences…';
  const setupGuide = automaticBreaksGuide(revision, expandSetup === true);
  body.append(status, setupGuide);
  const field = (label, id, tag) => {
    const wrap = document.createElement('div'),
      text = document.createElement('label'),
      input = document.createElement(tag);
    wrap.className = 'setting-field';
    text.htmlFor = input.id = id;
    text.textContent = label;
    wrap.append(text, input);
    return { wrap, input };
  };
  const { wrap: delayWrap, input: delay } = field(
    'Show after',
    'setting-delay',
    'select',
  );
  const { wrap: customWrap, input: custom } = field(
    'Wait time in seconds',
    'setting-custom',
    'input',
  );
  custom.type = 'number';
  custom.min = '0';
  custom.max = '3600';
  custom.step = '1';
  const { wrap: surfaceWrap, input: surface } = field(
    'Open in',
    'setting-surface',
    'select',
  );
  const options = (select, values) => {
    for (const [value, text] of values) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      select.append(option);
    }
  };
  const { wrap: sizeWrap, input: size } = field(
    'Puzzle size', 'setting-size', 'select',
  );
  options(size, [['small', 'Small'], ['medium', 'Medium'], ['large', 'Large']]);
  const sizeNote = document.createElement('p');
  sizeNote.className = 'keyboard-note';
  sizeNote.textContent = 'Resizes the puzzle, not the app’s pane. Text stays readable. Larger sizes fit the available space.';
  sizeWrap.append(sizeNote);
  options(delay, [
    ['15', '15 seconds'],
    ['30', '30 seconds'],
    ['60', '1 minute'],
    ['120', '2 minutes'],
    ['300', '5 minutes'],
    ['custom', 'Choose another wait time'],
    ['off', 'Off'],
  ]);
  options(surface, [
    ['auto', 'Automatic'],
    ['transcript', 'Transcript'],
    ['side-panel', 'Side panel'],
  ]);
  const note = document.createElement('p');
  note.className = 'keyboard-note';
  note.textContent =
    'Delay changes start with your next chat request; Off stops pending openings. A puzzle appears after the next completed work step. If your app cannot show puzzles in the transcript, Sidequest uses its in-app pane.';
  const changed = () => {
    requestSequence++;
    confirm.textContent = disconnected ? 'Create settings request' : 'Save preferences';
    cancel.textContent = disconnected ? 'Close' : 'Cancel';
    status.textContent = disconnected ? 'No preferences have changed. Create a request, then send it in your coding chat.' : '';
    if (requestArea) requestArea.hidden = true;
  };
  delay.onchange = () => {
    customWrap.hidden = delay.value !== 'custom';
    changed();
  };
  size.onchange = surface.onchange = custom.oninput = changed;
  try {
    current = await preferencesRequest();
    if (revision !== panelRevision) return;
    delay.value = !current.enabled
      ? 'off'
      : ['15', '30', '60', '120', '300'].includes(String(current.waitSeconds))
        ? String(current.waitSeconds)
        : 'custom';
    custom.value = String(current.waitSeconds);
    customWrap.hidden = delay.value !== 'custom';
    surface.value = current.surface;
    size.value = current.puzzleSize || 'medium';
    status.textContent = 'Shared across Codex and Claude on this device.';
    body.replaceChildren(sizeWrap, delayWrap, customWrap, surfaceWrap, note, status, setupGuide);
    confirm.disabled = false;
  } catch {
    if (revision !== panelRevision) return;
    disconnected = true;
    const explanation = document.createElement('p');
    explanation.textContent = 'Change settings through your chat. This preview cannot read or save your shared preferences directly. Automatic breaks may still be working. Choose only what you want to change; current values are not available here.';
    for (const select of [size, delay, surface]) {
      options(select, [['keep', 'Keep current setting']]);
      select.value = 'keep';
    }
    customWrap.hidden = true;
    requestArea = document.createElement('textarea');
    requestArea.className = 'share-fallback';
    requestArea.readOnly = true;
    requestArea.rows = 6;
    requestArea.hidden = true;
    requestArea.setAttribute('aria-label', 'Settings change request');
    body.replaceChildren(explanation, sizeWrap, delayWrap, customWrap, surfaceWrap, note, requestArea, status, setupGuide);
    confirm.disabled = false;
    changed();
  }
}
function feedbackPanel() {
  const text = `Sidequest ${pluginManifest.version}\nPuzzle: ${challenge.dateKey} / ${challenge.difficulty} / ${challenge.difficulty === 'impossible' ? 'daily' : 'round ' + ((challenge.round || 0) + 1)}\nRenderer: ${window.__SIDEQUEST_MCP__ ? 'MCP App' : 'local document'}\nApp and version: [please fill in]\nExpected: [please fill in]\nWhat happened: [please fill in]\nSteps to reproduce: [please fill in]`;
  const { body, confirm } = openPanel(root.querySelector('#feedback'),
    `Sidequest ${pluginManifest.version}`, 'Email this to Dav.lederer@gmail.com. No report is uploaded automatically. Leave out private chats, code and file paths.', 'Copy report',
    async (button, revision) => {
      try {
        await navigator.clipboard.writeText(text);
        if (revision === panelRevision) button.textContent = 'Copied!';
      } catch {
        if (revision !== panelRevision) return;
        area.focus({ preventScroll: true });
        area.select();
        status.textContent = 'Copy the selected text with ⌘C or Ctrl+C.';
      }
    });
  const area = document.createElement('textarea');
  area.className = 'share-fallback';
  area.value = text;
  area.readOnly = true;
  area.rows = 8;
  area.setAttribute('aria-label', 'Problem report');
  const status = document.createElement('p');
  status.className = 'copy-status';
  status.setAttribute('role', 'status');
  body.append(area, status);
  confirm.focus({ preventScroll: true });
}
function sharePanel(origin, state) {
  const level = challenge.difficulty || 'daily';
  const text = state.won
    ? escapeShare(challenge, state.moves, state.hints)
    : 'Try Sidequest · ' +
      level[0].toUpperCase() +
      level.slice(1) +
      '\n' +
      puzzleLink(challenge, live);
  const { body, confirm } = openPanel(
    origin,
    state.won ? 'Share your result' : 'Share this puzzle',
    state.won
      ? 'A good puzzle is better with a friend.'
      : 'Send a friend the same puzzle and compare your moves.',
    state.won ? 'Copy result' : 'Copy challenge',
    async (button, revision) => {
      button.disabled = true;
      try {
        await navigator.clipboard.writeText(text);
        if (revision !== panelRevision) return;
        button.textContent = 'Copied!';
        status.textContent = 'Ready to paste into a message.';
      } catch {
        if (revision !== panelRevision) return;
        area.focus({ preventScroll: true });
        area.select();
        status.textContent = 'Copy the selected text with ⌘C or Ctrl+C.';
      } finally {
        if (revision === panelRevision) button.disabled = false;
      }
    },
  );
  root.querySelector('#panel-actions').children[0].textContent = 'Done';
  const label = document.createElement('label');
  label.className = 'share-label';
  label.htmlFor = 'share-preview';
  label.textContent = state.won ? 'Your result' : 'Your invitation';
  const area = document.createElement('textarea');
  area.id = 'share-preview';
  area.className = 'share-fallback';
  area.value = text;
  area.readOnly = true;
  area.rows = state.won ? 7 : 4;
  area.setAttribute('aria-label', 'Share text');
  const status = document.createElement('p');
  status.className = 'copy-status';
  status.setAttribute('role', 'status');
  body.append(label, area, status);
  confirm.focus({ preventScroll: true });
}
function mount(next) {
  if (!next || next.gameId !== 'escape' || !Array.isArray(next.blocks)) return;
  if (challenge?.id === next.id) return;
  if (drag) {
    drag();
    drag = null;
  }
  if (challenge) {
    closePanel();
    root.replaceChildren();
  }
  if (Array.isArray(next.dailyChallenges))
    dailyChallenges = next.dailyChallenges;
  challenge = next;
  clearTimeout(celebrationTimer);
  celebrating = false;
  events = [];
  hint = null;
  selected = null;
  try {
    const saved =
      runs[challenge.id] ||
      JSON.parse(
        localStorage.getItem('sidequest:inline:' + challenge.id) || '[]',
      );
    replayEscape(challenge, saved);
    events = saved;
  } catch {}
  runs[challenge.id] = events;
  render();
  countOpeningOnce();
}
function act(event) {
  try {
    const next = [...events, event];
    const wasWon = replayEscape(challenge, events).won;
    const nextState = replayEscape(challenge, next);
    if (!nextState.won) {
      clearTimeout(celebrationTimer);
      celebrating = false;
    } else if (!wasWon) {
      celebrating = true;
      celebrationTimer = setTimeout(() => {
        celebrating = false;
        const victory = root.querySelector('.board-tray')?.querySelector('#victory');
        if (victory) victory.dataset.celebrating = 'false';
      }, 1500);
    }
    events = next;
    runs[challenge.id] = events;
    hint = null;
    try {
      localStorage.setItem(
        'sidequest:inline:' + challenge.id,
        JSON.stringify(events),
      );
    } catch {
      if (!window.openai?.setWidgetState)
        storageWarning =
          'Browser storage is unavailable. Keep this view open to retain your progress.';
    }
    saveRuns();
    render();
    const state = replayEscape(challenge, events);
    if (state.won && window.__SIDEQUEST_MCP__)
      void mcpBridge
        .record({
          name: 'record_sidequest_result',
          arguments: { puzzleId: challenge.id, events,
            ...(window.__SIDEQUEST_USAGE__ === true && gameOnly() && usageEnabled() ? { browserId: anonymousBrowserId(), countUsage: true } : {}) },
        })
        .catch(() => {});
    return true;
  } catch (error) {
    root.querySelector('.board-instruction').textContent = error.message;
    return false;
  }
}
function render() {
  if (!challenge) return;
  if (drag) {
    drag();
    drag = null;
  }
  const state = replayEscape(challenge, events);
  // Claude's widget host decorates controls. Keep their DOM identity across
  // moves instead of replacing the entire interactive tree after every input.
  if (!root.querySelector('.escape-shell'))
    root.innerHTML = `<main class="escape-shell"><header class="escape-header"><h1 class="wordmark">Sidequest</h1><div class="header-actions"><button id="settings" class="header-help" aria-label="Sidequest settings" title="Settings" aria-haspopup="dialog">⚙</button><button class="header-help" id="help" aria-label="How to solve" title="How to solve" aria-haspopup="dialog">? <span>How to solve</span></button></div></header><section class="escape-heading"><p class="eyebrow"></p><p>Stay sharp while AI works.</p></section><div id="levels" class="difficulty-tabs" role="group" aria-label="Puzzle difficulty"></div><div class="game-stats"><span>Moves <strong id="moves"></strong></span><span id="hints"></span></div><div class="board-tray"><div class="escape-board" role="group" aria-label="Sidequest puzzle"></div><div class="board-exit" aria-hidden="true">➜</div></div><p class="board-instruction" aria-live="polite"></p><div class="game-controls"><button id="undo">Undo</button><button id="reset" aria-haspopup="dialog">Reset</button><button id="hint" aria-haspopup="dialog">Hint</button></div><div id="result"></div><dialog id="game-dialog" aria-labelledby="panel-title" aria-describedby="panel-description"><div class="panel-card"><button id="panel-close" class="panel-close" aria-label="Close dialog">×</button><h2 id="panel-title"></h2><p id="panel-description"></p><div id="panel-body"></div><div id="panel-actions"></div></div></dialog><footer class="escape-footer"><button class="footer-link" id="share" aria-haspopup="dialog">Share</button><a class="footer-link" id="web" href="${live}" target="_blank" rel="noopener">Full puzzle →</a></footer><p class="notice" id="daily-note"></p><button class="footer-link" id="pip" hidden>Picture in picture</button></main>`;
  root.dataset.theme =
    hostContext.theme === 'dark' ||
    (!hostContext.theme && matchMedia('(prefers-color-scheme: dark)').matches)
      ? 'dark'
      : 'light';
  const controlIcons = {
    undo: '<path d="M9 4 4 9l5 5M4 9h10a6 6 0 0 1 0 12"/>',
    reset: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    hint: '<path d="M9 18h6m-5 3h4M9 15c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7z"/>',
  };
  for (const [id, paths] of Object.entries(controlIcons)) {
    const button = root.querySelector('#' + id);
    if (!button.querySelector('svg'))
      button.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        paths +
        '</svg>' +
        id[0].toUpperCase() +
        id.slice(1);
  }
  root.querySelector('#settings').onclick = settingsPanel;
  renderWelcome();
  if (!root.querySelector('#feedback')) {
    const feedback = document.createElement('button');
    feedback.id = 'feedback';
    feedback.className = 'footer-link';
    feedback.textContent = 'Report a problem';
    feedback.setAttribute('aria-haspopup', 'dialog');
    feedback.onclick = feedbackPanel;
    root.querySelector('.escape-footer').append(feedback);
  }
  const levels = root.querySelector('#levels');
  let navigation = root.querySelector('#rounds');
  if (!navigation) {
    navigation = document.createElement('div');
    navigation.id = 'rounds';
    navigation.className = 'round-navigation';
    root.querySelector('.escape-heading').append(navigation);
  }
  navigation.replaceChildren();
  if (challenge.practiceBank) {
    const previous = document.createElement('button'),
      next = document.createElement('button'),
      label = document.createElement('span');
    previous.textContent = '← Previous';
    next.textContent = 'Next puzzle →';
    previous.disabled = !challenge.round;
    next.disabled = !state.won || (challenge.round || 0) >= 999999;
    next.title = state.won ? 'Play the next puzzle' : 'Solve this puzzle to unlock the next one';
    label.textContent = 'Round ' + ((challenge.round || 0) + 1);
    for (const [button, delta] of [
      [previous, -1],
      [next, 1],
    ])
      button.onclick = () => {
        if (button.disabled || (delta > 0 && !replayEscape(challenge, events).won)) return;
        const base = dailyChallenges.find(
          (c) => c.difficulty === challenge.difficulty,
        );
        if (!base) return;
        rounds[challenge.difficulty] = (challenge.round || 0) + delta;
        mount(currentRound(base));
        saveRuns();
      };
    navigation.append(previous, label, next);
  } else if (challenge.difficulty === 'impossible')
    navigation.textContent =
      'One daily challenge. Take your time. Earn your escape.';
  let minimize = root.querySelector('#minimize');
  if (!minimize) {
    minimize = document.createElement('button');
    minimize.id = 'minimize';
    minimize.type = 'button';
    minimize.className = 'footer-link';
    (root.querySelector('.header-actions') || root.querySelector('.escape-header')).append(minimize);
  }
  const collapsible = [
    '.escape-heading',
    '#levels',
    '.game-stats',
    '.board-tray',
    '.board-instruction',
    '.game-controls',
    '#result',
    '.escape-footer',
    '#daily-note',
    '#pip',
  ];
  root.querySelector('#help').hidden = minimized;
  root.querySelector('#settings').hidden = false;
  let pause = root.querySelector('#pause-breaks');
  if (!pause) {
    pause = document.createElement('button');
    pause.id = 'pause-breaks'; pause.type = 'button'; pause.className = 'footer-link';
    pause.innerHTML = '<span class="header-symbol" aria-hidden="true">⏸</span>';
    pause.title = 'Pause automatic breaks';
    pause.setAttribute('aria-haspopup', 'dialog');
    (root.querySelector('.header-actions') || root.querySelector('.escape-header')).append(pause);
  }
  pause.innerHTML = '<span class="header-symbol" aria-hidden="true">⏸</span>';
  pause.setAttribute('aria-label', 'Pause automatic breaks');
  pause.onclick = pausePanel;
  pause.hidden = gameOnly();
  let displayStatus = root.querySelector('#display-status');
  if (!displayStatus) {
    displayStatus = document.createElement('p'); displayStatus.id = 'display-status';
    displayStatus.className = 'copy-status'; displayStatus.setAttribute('role', 'status');
    root.querySelector('.escape-shell').append(displayStatus);
  }
  displayStatus.textContent = displayNotice;
  displayStatus.hidden = !displayNotice;
  root.dataset.displayMode = minimized ? 'compact' : 'expanded';
  minimize.innerHTML = `<span class="header-symbol" aria-hidden="true">${minimized ? '⌃' : '⌄'}</span>`;
  minimize.setAttribute('aria-label', minimized ? 'Open puzzle' : 'Minimize puzzle');
  minimize.title = minimized ? 'Open puzzle' : 'Minimize puzzle';
  minimize.setAttribute('aria-expanded', String(!minimized));
  minimize.onclick = () => {
    closePanel();
    setDisplayMode(minimized ? 'expanded' : 'compact');
  };
  levels.replaceChildren();
  for (const base of dailyChallenges) {
    const c = currentRound(base);
    const button = document.createElement('button');
    button.type = 'button';
    let won = false;
    try {
      won = replayEscape(
        c,
        runs[c.id] ||
          JSON.parse(localStorage.getItem('sidequest:inline:' + c.id) || '[]'),
      ).won;
    } catch {}
    button.textContent =
      c.difficulty[0].toUpperCase() + c.difficulty.slice(1) + (won ? ' ✓' : '');
    button.setAttribute('aria-pressed', String(c.id === challenge.id));
    button.onclick = () => {
      mount(c);
      saveRuns();
    };
    levels.append(button);
  }
  levels.hidden = !dailyChallenges.length;
  root.querySelector('#daily-note').textContent =
    storageWarning ||
    challenge.dateKey + ' · New Impossible daily at midnight, New York time.';
  const puzzleNumber = String(challenge.puzzleNumber).padStart(3, '0');
  root.querySelector('.eyebrow').textContent =
    challenge.difficulty === 'impossible'
      ? 'Daily Impossible · ' + puzzleNumber
      : 'Puzzle ' + puzzleNumber + (challenge.practiceBank ? ' · Round ' + ((challenge.round || 0) + 1) : '');
  root.querySelector('#moves').textContent = state.moves;
  root.querySelector('#hints').textContent = 'Hints: ' + state.hints;
  const instruction = root.querySelector('.board-instruction');
  instruction.textContent = state.won
    ? 'You escaped in ' + state.moves + ' moves.'
    : 'Slide the blue block to the exit →';
  if (hint) {
    const block = challenge.blocks[hint.block],
      delta = hint.to - state.positions[hint.block];
    instruction.textContent =
      'Move the outlined block ' +
      Math.abs(delta) +
      ' ' +
      (Math.abs(delta) === 1 ? 'space ' : 'spaces ') +
      (block.axis === 'h'
        ? delta > 0
          ? 'right.'
          : 'left.'
        : delta > 0
          ? 'down.'
          : 'up.');
  }
  const board = root.querySelector('.escape-board');
  root.querySelector('.board-exit').innerHTML = arrowIcon;
  let victory = root.querySelector('.board-tray').querySelector('#victory');
  if (!victory) {
    victory = document.createElement('div');
    victory.id = 'victory';
    victory.className = 'sq-victory';
    victory.setAttribute('aria-hidden', 'true');
    const badge = document.createElement('div');
    badge.className = 'sq-victory-badge';
    const check = document.createElement('span');
    check.className = 'sq-victory-check';
    check.textContent = '✓';
    badge.append(check, document.createTextNode('Escaped!'));
    victory.append(badge);
    for (let i = 0; i < 6; i++) victory.append(document.createElement('i'));
    root.querySelector('.board-tray').append(victory);
  }
  victory.hidden = !state.won;
  victory.dataset.celebrating = String(celebrating);
  board.onpointerdown = () => {
    dragged = false;
  };
  board.onclick = (event) => {
    if (
      state.won ||
      minimized ||
      drag ||
      dragged ||
      selected === null ||
      event.target !== board
    )
      return;
    const rect = board.getBoundingClientRect();
    const row = Math.floor(((event.clientY - rect.top) / rect.height) * 6);
    const column = Math.floor(((event.clientX - rect.left) / rect.width) * 6);
    const to = clickTarget(
      challenge.blocks,
      state.positions,
      selected,
      row,
      column,
    );
    if (to === null) return;
    const index = selected;
    const from = state.positions[index];
    if (act({ type: 'slide', block: index, to })) {
      const button = board.querySelector('[data-block="' + index + '"]');
      settleBlock(
        button,
        challenge.blocks[index].axis,
        ((from - to - (index === 0 && to === 4 ? EXIT_TRAVEL : 0)) *
          rect.width) /
          6,
      );
    }
  };
  challenge.blocks.forEach((block, i) => {
    const h = block.axis === 'h',
      p = state.positions[i],
      button =
        board.querySelector('[data-block="' + i + '"]') ||
        document.createElement('button');
    button.type = 'button';
    button.dataset.block = String(i);
    button.className =
      'escape-block' +
      (i === 0 ? ' escape-block-blue' : '') +
      (hint?.block === i ? ' is-hint' : '');
    button.disabled = state.won;
    button.setAttribute('aria-pressed', String(!state.won && selected === i));
    button.style.setProperty(
      'outline',
      !state.won && selected === i ? '2px solid #5276e7' : '',
      'important',
    );
    button.style.setProperty('outline-offset', '2px', 'important');
    button.onclick = () => {
      if (state.won || drag) return;
      if (hint && hint.block !== i) hint = null;
      selected = i;
      render();
    };
    // Tile colors carry game meaning, unlike the host's transparent buttons.
    // Inline overrides are required by Claude's native visualization renderer.
    button.style.setProperty(
      'background',
      i === 0 ? '#5276e7' : '#cdd1d6',
      'important',
    );
    button.style.setProperty(
      'color',
      i === 0 ? '#fff' : '#20242d',
      'important',
    );
    button.style.setProperty(
      'border',
      '1px solid ' + (i === 0 ? '#476add' : '#b8bec6'),
      'important',
    );
    button.style.setProperty('box-shadow', 'none', 'important');
    button.style.setProperty('opacity', '1', 'important');
    Object.assign(button.style, {
      left: `calc(${((h ? p + (i === 0 && p === 4 ? EXIT_TRAVEL : 0) : block.fixed) * 100) / 6}% + 4px)`,
      top: `calc(${((h ? block.fixed : p) * 100) / 6}% + 4px)`,
      width: `calc(${((h ? block.size : 1) * 100) / 6}% - 8px)`,
      height: `calc(${((h ? 1 : block.size) * 100) / 6}% - 8px)`,
    });
    button.setAttribute(
      'aria-label',
      (i === 0 ? 'Blue escape block' : 'Block ' + block.id) +
        ', ' +
        (h ? 'horizontal' : 'vertical') +
        ', row ' +
        ((h ? block.fixed : p) + 1) +
        ', column ' +
        ((h ? p : block.fixed) + 1),
    );
    if (i === 0) button.innerHTML = arrowIcon;
    button.onkeydown = (event) => {
      if (event.key === 'Escape') {
        selected = null;
        hint = null;
        render();
        return;
      }
      const delta = h
        ? { ArrowLeft: -1, ArrowRight: 1 }[event.key]
        : { ArrowUp: -1, ArrowDown: 1 }[event.key];
      if (!delta || state.won || drag) return;
      event.preventDefault();
      selected = i;
      if (hint && hint.block !== i) hint = null;
      const range = moveRange(challenge.blocks, state.positions, i);
      const to = event.shiftKey
        ? delta > 0
          ? range.max
          : range.min
        : p + delta;
      if (to >= range.min && to <= range.max && to !== p) {
        const unit = board.clientWidth / 6;
        act({ type: 'slide', block: i, to });
        const landed = root.querySelector('[data-block="' + i + '"]');
        if (landed) {
          settleBlock(
            landed,
            block.axis,
            (p - to - (i === 0 && to === 4 ? EXIT_TRAVEL : 0)) * unit,
          );
          landed.focus();
        }
      } else render();
    };
    button.onpointerdown = (event) => {
      if (state.won || event.button !== 0 || drag) return;
      event.preventDefault();
      if (hint && hint.block !== i) hint = null;
      selected = i;
      render();
      drag = beginBlockDrag({
        element: button,
        eventTarget: window,
        board,
        event,
        axis: block.axis,
        from: p,
        ...moveRange(challenge.blocks, state.positions, i),
        exit: exitTravel(
          i === 0,
          moveRange(challenge.blocks, state.positions, i).max,
        ),
        onEnd: () => {
          drag = null;
        },
        onDrop: (to, offset) => {
          dragged = true;
          act({ type: 'slide', block: i, to });
          const landed = root.querySelector('[data-block="' + i + '"]');
          if (landed) settleBlock(landed, block.axis, offset);
        },
      });
    };
    if (!button.parentNode) board.append(button);
  });
  root.querySelector('#result').replaceChildren();
  root.querySelector('#result').className = '';
  root.querySelector('#help').onclick = () => {
    const { body } = openPanel(
      root.querySelector('#help'),
      'Make room for blue',
      'Slide the blue block through the exit on the right.',
    );
    const rules = document.createElement('ol');
    rules.className = 'help-rules';
    for (const [title, text] of [
      [
        'Slide along the grid',
        'Drag a block along its row or column. Blocks cannot turn or overlap.',
      ],
      [
        'Tap to move',
        'Select a block, then an empty square in its path. Its nearest end slides there.',
      ],
      [
        'Find a shorter path',
        'Each slide is one move. Undo keeps moves counted; reset keeps hints. Take your time.',
      ],
    ]) {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      const copy = document.createElement('p');
      heading.textContent = title;
      copy.textContent = text;
      item.append(heading, copy);
      rules.append(item);
    }
    const keyboard = document.createElement('p');
    keyboard.className = 'keyboard-note';
    keyboard.textContent =
      'Keyboard: Tab to a block, then use arrow keys. Shift + arrow slides to the end. Esc clears selection.';
    body.append(rules, keyboard);
  };
  root.querySelector('#undo').disabled = !state.canUndo || state.won;
  root.querySelector('#undo').onclick = () => act({ type: 'undo' });
  root.querySelector('#reset').disabled = !events.length;
  root.querySelector('#reset').onclick = () =>
    openPanel(
      root.querySelector('#reset'),
      'Start this puzzle over?',
      'Moves and blocks will reset. Any hints you used will still count.',
      'Reset puzzle',
      () => {
        closePanel();
        act({ type: 'reset' });
      },
    );
  root.querySelector('#hint').disabled = state.won;
  root.querySelector('#hint').setAttribute('aria-haspopup', 'false');
  let aboutHints = root.querySelector('#about-hints');
  if (!aboutHints) {
    aboutHints = document.createElement('button');
    aboutHints.id = 'about-hints';
    aboutHints.type = 'button';
    aboutHints.className = 'footer-link';
    aboutHints.textContent = 'About Hints';
    aboutHints.setAttribute('aria-haspopup', 'dialog');
    root.querySelector('.escape-footer').append(aboutHints);
  }
  aboutHints.onclick = () => openPanel(aboutHints, 'About Hints',
    'Hint selects one block and shows a translucent blue destination on the shortest remaining path. Move it to the shadow. Hints count in your shared result, even after reset. Repeating the same visible hint does not add another hint.');
  root.querySelector('#hint').onclick = () => {
    if (state.won || drag || hint) return;
    const next = solveEscape(challenge.blocks, state.positions)?.[0];
    if (next && act({ type: 'hint' })) {
      hint = next;
      selected = next.block;
      render();
    } else root.querySelector('.board-instruction').textContent =
      'No hint is available here. Try undoing a move.';
  };
  let ghost = board.querySelector('#hint-destination');
  if (hint) {
    if (!ghost) {
      ghost = document.createElement('div');
      ghost.id = 'hint-destination';
      ghost.className = 'hint-destination';
      ghost.setAttribute('aria-hidden', 'true');
      board.append(ghost);
    }
    const block = challenge.blocks[hint.block], h = block.axis === 'h';
    const to = hint.to + (hint.block === 0 && hint.to === 4 ? EXIT_TRAVEL : 0);
    Object.assign(ghost.style, {
      left: `calc(${((h ? to : block.fixed) * 100) / 6}% + 4px)`,
      top: `calc(${((h ? block.fixed : to) * 100) / 6}% + 4px)`,
      width: `calc(${((h ? block.size : 1) * 100) / 6}% - 8px)`,
      height: `calc(${((h ? 1 : block.size) * 100) / 6}% - 8px)`,
    });
  }
  if (ghost) ghost.hidden = !hint || state.won;
  if (state.won) {
    const result = root.querySelector('#result');
    result.className = 'result-card';
    const title = document.createElement('h2');
    title.textContent =
      challenge.difficulty === 'impossible'
        ? 'You escaped the Impossible.'
        : state.moves === challenge.par && !state.hints
          ? 'Perfect escape.'
          : 'You found a way.';
    const p = document.createElement('p');
    p.textContent = 'Best possible: ' + challenge.par + ' moves';
    const share = document.createElement('button');
    share.className = 'footer-link';
    share.textContent = 'Copy result';
    share.onclick = () => sharePanel(share, state);
    result.append(title, p, share);
    if (challenge.practiceBank && (challenge.round || 0) < 999999) {
      const another = document.createElement('button');
      another.className = 'footer-link';
      another.textContent = 'Solve another →';
      another.onclick = () => navigation.children[2].onclick();
      result.append(document.createTextNode(' · '), another);
    }
  }
  root.querySelector('#share').onclick = () =>
    sharePanel(root.querySelector('#share'), state);
  root.querySelector('#web').href = puzzleLink(challenge, live);
  root.querySelector('#web').onclick = (event) => {
    if (window.parent !== window && window.__SIDEQUEST_MCP__) {
      event.preventDefault();
      void mcpBridge
        .openLink({ url: puzzleLink(challenge, live) })
        .then((result) => {
          if (result.isError) throw new Error('Link unavailable');
        })
        .catch(() => {
          root.querySelector('.board-instruction').textContent =
            'The full puzzle could not open. Please try again.';
        });
    }
  };
  const pip = root.querySelector('#pip');
  pip.hidden = !(hostContext.availableDisplayModes || []).includes('pip');
  pip.onclick = () =>
    void mcpBridge.displayMode({ mode: 'pip' }).catch(() => {});
  // A game-level collapse works even when the host has no PiP or minimize API.
  // Leave its DOM and run state mounted; do not move or hijack the transcript.
  if (minimized)
    for (const selector of collapsible)
      root.querySelector(selector).hidden = true;
  else
    for (const selector of collapsible.filter(
      (s) => !['#pip', '#levels'].includes(s),
    ))
      root.querySelector(selector).hidden = false;
}
function restoreHost(snapshot) {
  // Welcome dismissal survives host remounts even across daily puzzle changes.
  // It is not a hook-approval or preference flag.
  if (snapshot?.welcomeDismissed === true) welcomeDismissed = true;
  if (
    !snapshot ||
    snapshot.day !== window.sidequestChallenge?.dateKey ||
    !snapshot.runs
  )
    return;
  // Optimistic echoes must not clear the just-revealed hint or interrupt a drag.
  if (JSON.stringify(snapshot) === lastSavedSnapshot) return;
  if (!displayKnown) minimized = snapshot.minimized === true;
  const set = window.sidequestChallenge.dailyChallenges || [
    window.sidequestChallenge,
  ];
  rounds = {};
  for (const c of set) {
    const round = snapshot.rounds?.[c.difficulty];
    if (
      c.practiceBank &&
      Number.isInteger(round) &&
      round >= 0 &&
      round <= 999999
    )
      rounds[c.difficulty] = round;
  }
  for (const [id, saved] of Object.entries(snapshot.runs).slice(0, 1000)) {
    try {
      let c = set.find((c) => c.id === id);
      if (!c) {
        const match =
          /^escape:(easy|medium|hard):v1:([1-9]\d{0,5}):(\d{4}-\d{2}-\d{2})$/.exec(
            id,
          );
        if (!match || match[3] !== snapshot.day) continue;
        c = practiceChallenge(
          set.find((c) => c.difficulty === match[1]),
          Number(match[2]),
        );
      }
      const events = unpackRun(saved);
      replayEscape(c, events);
      runs[c.id] = events;
    } catch {}
  }
  if (challenge) {
    closePanel();
    root.replaceChildren();
    challenge = null;
  }
  mount({
    ...currentRound(set.find((c) => c.difficulty === snapshot.level) || set[0]),
    dailyChallenges: set,
  });
}
function receiveChallenge(next) {
  if (!next || next.gameId !== 'escape' || !Array.isArray(next.blocks)) return;
  // Re-delivery of today's tool result must not switch a player's chosen level
  // back to the default or unmount their active board while the agent works.
  if (
    challenge?.dateKey === next.dateKey &&
    (challenge.id === next.id ||
      dailyChallenges.some((c) => c.id === next.id))
  )
    return;
  // MCP results arrive after startup, unlike the native fragment's initial data.
  // Bind host snapshots to that delivered daily set before trying to restore it.
  window.sidequestChallenge = next;
  applyPuzzleSize(next.puzzleSize);
  applyDisplayMode(next.displayMode);
  if (challenge?.dateKey !== next.dateKey) {
    loadRoundCursors(next.dateKey);
    for (const id of Object.keys(runs))
      if (!id.endsWith(':' + next.dateKey)) delete runs[id];
  }
  restoreHost(window.openai?.widgetState?.privateContent);
  if (challenge?.dateKey !== next.dateKey) mount(initialRound(next));
  void refreshPuzzleSize();
}
if (window.sidequestChallenge) {
  applyPuzzleSize(window.sidequestChallenge.puzzleSize);
  applyDisplayMode(window.sidequestChallenge.displayMode);
  loadRoundCursors(window.sidequestChallenge.dateKey);
  restoreHost(window.openai?.widgetState?.privateContent);
  if (!challenge) mount(initialRound(window.sidequestChallenge));
  void refreshPuzzleSize();
}
window.addEventListener('openai:set_globals', (event) =>
  restoreHost(event.detail?.globals?.widgetState?.privateContent),
);
if (window.__SIDEQUEST_MCP__) {
  mcpBridge = createMcpBridge({
    onResult: (result) => receiveChallenge(result.structuredContent?.challenge),
    onContext: (context) => {
      hostContext = { ...hostContext, ...context };
      if (challenge) render();
    },
    onTeardown: () => {
      if (drag) drag();
      drag = null;
      if (challenge) saveRuns();
    },
  });
  void mcpBridge.connect().then(() => {
    mcpConnected = true;
    countOpeningOnce();
  }).catch(() => {
    if (!challenge)
      root.textContent = 'Open ' + live + ' to solve a Sidequest puzzle.';
  });
}
