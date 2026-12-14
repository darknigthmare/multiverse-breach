// Shared with the lobby. Keep this list independent from the combat asset catalogs
// so save validation and the Journal can read it before the hub loads.
export const CUSTOM_BATTLE_MODES = Object.freeze(['RPG', 'Tactics', 'Smash', 'Fighter']);

export function customBattleHistory(activityProgress) {
  const stored = activityProgress?.customBattleFormats;
  // An older Trace only remembers a preset, which defaults to RPG even if unused.
  const formats = Array.isArray(stored) ? CUSTOM_BATTLE_MODES.filter(mode => stored.includes(mode)) : [];
  const known = formats.length > 0 || (Array.isArray(stored) && stored.length === 0);
  return { known, formats, done: formats.length, total: CUSTOM_BATTLE_MODES.length };
}

export function recordCustomBattleResult(activityProgress, session) {
  if (session?.reason !== 'completed') return activityProgress;
  // Fighter reports a match summary. GameCanvas passes a flat result and RPG
  // can finish without producing any summary at all.
  const { mode, result } = session.report ?? session;
  if (!CUSTOM_BATTLE_MODES.includes(mode) || !['victory', 'defeat'].includes(result)) return activityProgress;
  const { formats } = customBattleHistory(activityProgress);
  if (formats.includes(mode)) return activityProgress;
  return {
    ...activityProgress,
    customBattleFormats: CUSTOM_BATTLE_MODES.filter(id => id === mode || formats.includes(id))
  };
}
