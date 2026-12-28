import { graphicsDefaults, normalizeGraphics } from './graphicsProfile.js';
import { readStorageValue, writeStorageValue } from './safeStorage.js';

// Display preferences are deliberately separate from progression and cloud saves.
export const DISPLAY_PREFERENCES_KEY = 'multiverse_breach_display_v1';
export const DISPLAY_PREFERENCES_EVENT = 'multiverse:display-preferences';
export const DEFAULT_DISPLAY_PREFERENCES = Object.freeze({
  version: 1, textScale: 1, hudScale: 1, safeArea: 12,
  contrast: 'standard', motion: 'system', enhanced: false, effects: 15, fpsControls: 'buttons', suitMaterials: true, circuitQuarters: true, fpsQuarters: true, kartCoachwork: true, kartRivals: true, gauntletVolume: true, ...graphicsDefaults
});

const bounded = (value, fallback, min, max) => {
  const number = Number(value);
  return value === null || value === '' || !Number.isFinite(number)
    ? fallback : Math.min(max, Math.max(min, number));
};

export function normalizeDisplayPreferences(input) {
  const value = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  return {
    version: 1,
    textScale: bounded(value.textScale, 1, 1, 1.5),
    hudScale: bounded(value.hudScale, 1, 0.9, 1.4),
    safeArea: Math.round(bounded(value.safeArea, 12, 0, 32)),
    ...normalizeGraphics(value),
    enhanced: value.enhanced === true,
    suitMaterials: value.suitMaterials !== false,
    circuitQuarters: value.circuitQuarters !== false,
    fpsQuarters: value.fpsQuarters !== false,
    kartCoachwork: value.kartCoachwork !== false,
    kartRivals: value.kartRivals !== false,
    gauntletVolume: value.gauntletVolume !== false,
    fpsControls: ['stick','keyboard'].includes(value.fpsControls) ? value.fpsControls : 'buttons',
    effects: Number.isInteger(value.effects) && value.effects > 0 && value.effects <= 15 ? value.effects : 15,
    contrast: value.contrast === 'high' ? 'high' : 'standard',
    motion: ['system', 'reduced'].includes(value.motion) ? value.motion : 'system'
  };
}

// Canvas overlays read the same bounded values that the settings screen writes.
// In particular, a chosen 0 px margin is a value, not a missing CSS property.
export function readSceneHudPreferences(style) {
  const preferences = normalizeDisplayPreferences({
    hudScale: Number.parseFloat(style?.getPropertyValue?.('--game-hud-scale')),
    safeArea: Number.parseFloat(style?.getPropertyValue?.('--game-safe-area'))
  });
  return { hudScale: preferences.hudScale, safeArea: preferences.safeArea };
}

export function readDisplayPreferences(storage) {
  const stored = readStorageValue(DISPLAY_PREFERENCES_KEY, storage);
  try { return normalizeDisplayPreferences(stored.ok ? JSON.parse(stored.value) : null); }
  catch { return { ...DEFAULT_DISPLAY_PREFERENCES }; }
}

export function saveDisplayPreferences(value, storage) {
  return writeStorageValue(DISPLAY_PREFERENCES_KEY, JSON.stringify(normalizeDisplayPreferences(value)), storage);
}

// A local display change still applies when the browser refuses storage.
// A later change from the FPS map must keep the previous session settings.
const current = new WeakMap();
export function activeDisplayPreferences(root = globalThis.document?.documentElement) {
  return current.get(root) ?? readDisplayPreferences();
}

export function applyDisplayPreferences(value, root = globalThis.document?.documentElement) {
  const preferences = normalizeDisplayPreferences(value);
  if (!root) return preferences;
  root.style.setProperty('--game-text-scale', String(preferences.textScale));
  root.style.setProperty('--game-hud-scale', String(preferences.hudScale));
  root.style.setProperty('--game-safe-area', `${preferences.safeArea}px`);
  root.dataset.gameContrast = preferences.contrast;
  root.dataset.gameMotion = preferences.motion;
  root.dataset.gameQuality = preferences.quality;
  root.dataset.gameSky = preferences.sky;
  root.dataset.gameWeather = preferences.weather ? '1' : '0';
  root.dataset.gameFpsControls = preferences.fpsControls;
  root.dataset.gameGauntlets = preferences.gauntletVolume ? '1' : '0';
  root.dataset.gameGridRivals = preferences.kartRivals ? '1' : '0';
  root.dataset.gameCoachwork = preferences.kartCoachwork ? '1' : '0';
  root.dataset.gameFpsQuarters = preferences.fpsQuarters ? '1' : '0';
  root.dataset.gameQuarters = preferences.circuitQuarters ? '1' : '0';
  root.dataset.gameSuits = preferences.suitMaterials ? '1' : '0';
  root.dataset.gameEdges = preferences.edgeSmoothing ? '1' : '0';
  root.dataset.gameEffects = String(preferences.enhanced ? preferences.effects : 0);
  current.set(root, { ...preferences });
  return preferences;
}
