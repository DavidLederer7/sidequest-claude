// No defaults here: a disconnected preview does not know the saved preferences.
export function settingsChangeRequest({ size, surface, delay, custom }) {
  const patch = {};
  if (size !== 'keep') {
    if (!['small', 'medium', 'large'].includes(size)) throw Error('Choose a valid puzzle size.');
    patch.puzzleSize = size;
  }
  if (surface !== 'keep') {
    if (!['auto', 'transcript', 'side-panel'].includes(surface)) throw Error('Choose a valid opening location.');
    patch.surface = surface;
  }
  if (delay === 'off') patch.enabled = false;
  else if (delay !== 'keep') {
    const seconds = Number(delay === 'custom' ? custom : delay);
    if ((delay === 'custom' && !String(custom).trim()) || !Number.isInteger(seconds) || seconds < 0 || seconds > 3600)
      throw Error('Choose a whole number from 0 to 3,600 seconds.');
    patch.enabled = true;
    patch.waitSeconds = seconds;
  }
  if (!Object.keys(patch).length) throw Error('Choose at least one change. Other preferences will stay unchanged.');
  return 'Update my Sidequest preferences on this device using its settings tool. Apply only these changes: '
    + JSON.stringify(patch) + '. Keep all other preferences unchanged, then read back the saved preferences to confirm. '
    + 'Do not change permissions, approve hooks, or change unrelated settings. Tell me if the settings tool is unavailable; do not claim the changes were saved.';
}
