import { createFixedStepClock } from './runtime/fixedStepClock.js';
import { createSceneInputs } from './runtime/sceneInputs.js';
import { SCENES, createScene, stepScene, updateCamera, sceneSnapshot } from './runtime/sceneRuntime.js';
import { renderScene } from './runtime/sceneRenderer.js';

const $ = selector => document.querySelector(selector);
const canvas = $('#scene-canvas'), ctx = canvas.getContext('2d');
const clock = createFixedStepClock();
const inputs = createSceneInputs(['left', 'right', 'jump']);
const assets = { manifest: null, images: new Map(), loading: new Map(), failures: [] };
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
$('#parallax-option').checked = !reducedMotion.matches;
const initial = new URL(location.href).searchParams.get('scene');
let state = createScene(initial);
let paused = false, running = false, frameRequest = 0;
let viewWidth = 960, paletteEditor = null, paletteSources = new Map(), hudKey = '';
let paletteModulePromise = null;
let lastVisual = null;
let paletteRequiresStatic = false;

const safeSource = source => typeof source === 'string' && source.startsWith('assets/') && !source.split('/').includes('..') && !source.includes('\\');
async function loadAsset(metadata) {
  if (metadata?.status !== 'generated' || !safeSource(metadata.src) || assets.images.has(metadata.src)) return;
  if (!assets.loading.has(metadata.src)) assets.loading.set(metadata.src, (async () => {
    const image = new Image();
    image.src = new URL(metadata.src, import.meta.url).href;
    try { await image.decode(); assets.images.set(metadata.src, image); }
    catch { assets.failures.push(metadata.src); }
  })());
  await assets.loading.get(metadata.src);
}

function clearInputs() {
  inputs.clear();
  state.player.vx = 0;
  for (const button of document.querySelectorAll('[data-action]')) button.dataset.held = 'false';
  state.jumpHeld = false;
  state.buffer = 0;
}

function announce(message) { $('#scene-live').textContent = message; }
function setPaused(value, reason = 'manual') {
  if (state.complete && !value) return;
  paused = Boolean(value);
  clearInputs(); clock.reset();
  $('#pause-layer').hidden = !paused;
  $('#pause-button').textContent = paused ? 'Reprendre' : 'Pause';
  $('#pause-eyebrow').textContent = reason === 'palette' ? 'PALETTES' : 'PAUSE';
  $('#pause-title').textContent = 'Le parcours vous attend.';
  $('#pause-copy').textContent = reason === 'blur' ? 'La fenêtre a perdu le focus. Reprenez puis pressez une nouvelle touche.' : reason === 'palette' ? 'Le mouvement est arrêté pendant le réglage des couleurs.' : 'La simulation est arrêtée. Un nouvel appui relance le déplacement.';
  $('#resume-button').textContent = 'Reprendre le parcours';
  if (!paused) canvas.focus({ preventScroll: true });
}

function updateHud(force = false) {
  const progress = Math.floor(Math.min(100, state.player.x / (state.definition.width - 100) * 100));
  const key = `${state.definition.id}/${state.visited.size}/${state.respawns}/${progress}/${state.complete}`;
  if (!force && key === hudKey) return;
  hudKey = key;
  $('#checkpoint-counter').textContent = `${state.visited.size} / 3 points`;
  $('#distance-counter').textContent = `${progress} % du parcours`;
  $('#respawn-counter').textContent = state.respawns ? `${state.respawns} réapparition${state.respawns > 1 ? 's' : ''} au dernier point de mesure.` : 'Aucune réapparition.';
  canvas.dataset.currentScene = state.definition.id;
  canvas.dataset.complete = String(state.complete);
}

function sourceStatus() {
  const family = assets.manifest?.families.find(item => item.id === state.definition.id);
  const loaded = ['far', 'middle', 'ground'].filter(key => family?.layers?.[key]?.status === 'generated' && assets.images.has(family.layers[key].src));
  $('#asset-status').textContent = `${loaded.length} / 3 plans séparés disponibles.${loaded.length < 3 ? ' L’illustration antérieure fournit le fond de repli.' : ' Les images ne sont pas répétées comme des tuiles.'}`;
  const readyAnimation = family?.animation?.runtimePreviewAllowed === true && assets.images.has(family.animation.src);
  const legacyWalk = family?.existing?.sprite?.previewAnimationAllowed === true;
  $('#animation-option').disabled = state.definition.id === 'portal' ? !readyAnimation : !legacyWalk;
  $('#actor-status').textContent = state.definition.id === 'portal' ? !readyAnimation ? 'Chell conserve sa pose fixe, y compris pendant le déplacement et avec une palette. Les études de marche ne forment pas encore un cycle validé.' : !paletteRequiresStatic ? 'Chell, cycle de marche de quatre poses contrôlé pour cette prévisualisation. Sources, échelles et appuis décrits par pose.' : 'Chell conserve sa pose fixe colorée. Le masque de cette palette sur les sources de marche reste à valider.' : legacyWalk ? `${state.definition.actor}. Appuis mesurés. Anciennes animations et proportions à revoir.` : `${state.definition.actor}. Pose fixe conservée. Les cellules de glissade, vol, saut et charge ne sont pas utilisées comme un cycle de marche.`;
}

function selectScene(id, focus = false) {
  state = createScene(id); paused = false; clearInputs(); clock.reset(); paletteSources = new Map();
  paletteRequiresStatic = Boolean(paletteEditor?.getState().pieces?.['portal-chell']?.presetId && paletteEditor.getState().pieces['portal-chell'].presetId !== 'original');
  $('#pause-layer').hidden = true; $('#pause-button').textContent = 'Pause';
  $('#pause-button').disabled = false;
  $('#scene-title').textContent = state.definition.title;
  $('#scene-subtitle').textContent = `${state.definition.universe} · ${state.definition.continuity}`;
  $('#route-description').textContent = state.definition.route;
  for (const button of document.querySelectorAll('[data-scene]')) button.setAttribute('aria-pressed', String(button.dataset.scene === state.definition.id));
  const url = new URL(location.href); url.searchParams.set('scene', state.definition.id); history.replaceState(null, '', url);
  paletteEditor?.setFamily(state.definition.id);
  sourceStatus(); updateHud(true); announce('Trois points de mesure puis la sortie.');
  updateCamera(state, viewWidth, true);
  if (focus) canvas.focus({ preventScroll: true });
}

for (const definition of SCENES) {
  const button = document.createElement('button'); button.type = 'button'; button.className = 'scene-tab'; button.dataset.scene = definition.id;
  const title = document.createElement('strong'); title.textContent = definition.universe;
  const subtitle = document.createElement('span'); subtitle.textContent = definition.continuity;
  button.append(title, subtitle); button.addEventListener('click', () => selectScene(definition.id)); $('#scene-tabs').append(button);
}

const keyActions = new Map([['ArrowLeft', 'left'], ['KeyA', 'left'], ['KeyQ', 'left'], ['ArrowRight', 'right'], ['KeyD', 'right'], ['Space', 'jump'], ['ArrowUp', 'jump'], ['KeyW', 'jump'], ['KeyZ', 'jump']]);
const fieldTarget = target => target instanceof Element && Boolean(target.closest('input,select,textarea,summary,#palette-editor,button:not([data-action])'));
window.addEventListener('keydown', event => {
  const action = keyActions.get(event.code);
  if (event.code === 'Escape' && document.body.classList.contains('focused-mode')) {
    event.preventDefault(); document.body.classList.remove('focused-mode'); $('#fullscreen-button').textContent = 'Agrandir'; clearInputs(); clock.reset(); return;
  }
  const textField = event.target instanceof Element && Boolean(event.target.closest('input,select,textarea,#palette-editor'));
  if ((event.code === 'KeyP' || event.code === 'Escape') && !textField) {
    event.preventDefault(); if (!event.repeat) setPaused(!paused); return;
  }
  if (!action || fieldTarget(event.target)) return;
  event.preventDefault();
  if (event.repeat || paused || state.complete || !running) return;
  inputs.hold(`key:${event.code}`, action);
});
window.addEventListener('keyup', event => { inputs.release(`key:${event.code}`); });
window.addEventListener('blur', () => { if (running && !state.complete) setPaused(true, 'blur'); });
document.addEventListener('visibilitychange', () => { if (document.hidden && running && !state.complete) setPaused(true, 'blur'); clock.reset(); });

for (const button of document.querySelectorAll('[data-action]')) {
  const action = button.dataset.action;
  const hold = source => { if (!paused && !state.complete && running) { inputs.hold(source, action); button.dataset.held = 'true'; } };
  const release = source => { inputs.release(source); button.dataset.held = String(Boolean(inputs.snapshot()[action])); };
  button.addEventListener('pointerdown', event => { event.preventDefault(); button.setPointerCapture?.(event.pointerId); hold(`pointer:${event.pointerId}`); });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(name, event => release(`pointer:${event.pointerId}`));
  button.addEventListener('keydown', event => { if (event.code === 'Space' || event.code === 'Enter' || event.code === 'NumpadEnter') { event.preventDefault(); event.stopPropagation(); if (!event.repeat) hold(`button:${action}:${event.code}`); } });
  button.addEventListener('keyup', event => { if (event.code === 'Space' || event.code === 'Enter' || event.code === 'NumpadEnter') { event.preventDefault(); event.stopPropagation(); release(`button:${action}:${event.code}`); } });
  button.addEventListener('blur', () => { for (const code of ['Space', 'Enter', 'NumpadEnter']) release(`button:${action}:${code}`); });
}
window.addEventListener('pointerup', event => inputs.release(`pointer:${event.pointerId}`));
window.addEventListener('pointercancel', event => inputs.release(`pointer:${event.pointerId}`));
$('#pause-button').addEventListener('click', () => setPaused(!paused));
$('#resume-button').addEventListener('click', () => state.complete ? selectScene(state.definition.id, true) : setPaused(false));
$('#reset-button').addEventListener('click', () => selectScene(state.definition.id, true));
for (const element of document.querySelectorAll('.assembly-options input')) element.addEventListener('change', () => { clearInputs(); clock.reset(); });
$('#scene-tabs').addEventListener('focusin', clearInputs);

$('#fullscreen-button').addEventListener('click', async () => {
  clearInputs(); clock.reset();
  if (document.fullscreenElement) { await document.exitFullscreen(); return; }
  if (document.body.classList.contains('focused-mode')) { document.body.classList.remove('focused-mode'); $('#fullscreen-button').textContent = 'Agrandir'; return; }
  try { if (!$('#theatre').requestFullscreen) throw Error('API indisponible'); await $('#theatre').requestFullscreen(); }
  catch { document.body.classList.add('focused-mode'); $('#fullscreen-button').textContent = 'Réduire'; }
});
document.addEventListener('fullscreenchange', () => { clearInputs(); clock.reset(); $('#fullscreen-button').textContent = document.fullscreenElement ? 'Réduire' : 'Agrandir'; });

const observer = new ResizeObserver(() => {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.max(1, Math.round(rect.width * dpr)); canvas.height = Math.max(1, Math.round(rect.height * dpr));
  viewWidth = 540 * Math.max(1, rect.width) / Math.max(1, rect.height);
  updateCamera(state, viewWidth, true);
});
observer.observe(canvas);

$('#palette-panel').addEventListener('toggle', async () => {
  if (!$('#palette-panel').open) return;
  setPaused(true, 'palette');
  if (paletteEditor || paletteModulePromise) return;
  paletteModulePromise = import('./workshopPalette.js');
  try {
    const { mountPaletteEditor } = await paletteModulePromise;
    paletteEditor = await mountPaletteEditor($('#palette-editor'), {
      onInteraction: () => { if (!state.complete) setPaused(true, 'palette'); },
      onChange: updatePaletteSources,
    });
    await paletteEditor.setFamily(state.definition.id);
  } catch { $('#palette-editor').textContent = 'Le module de palettes est indisponible. Les sources et le parcours restent consultables.'; }
});

function assetImageFor(metadata) { return metadata?.status === 'generated' ? assets.images.get(metadata.src) : null; }
function updatePaletteSources() {
  paletteSources = new Map();
  const animation = assets.manifest?.families.find(item => item.id === 'portal')?.animation;
  const targets = new Map();
  if (animation?.src) targets.set(animation.src, { metadata: animation, layout: { columns: 4, rows: 1, frames: 4 } });
  for (const frame of animation?.frames || []) {
    const metadata = frame.source || (frame.src && frame.src !== animation.src ? { src: frame.src, status: 'generated' } : null);
    if (metadata) targets.set(metadata.src, { metadata, layout: metadata.layout || { columns: 1, rows: 1, frames: 1 } });
  }
  const ready = targets.size > 0 && [...targets.values()].every(({ metadata, layout }) => {
    const original = assetImageFor(metadata);
    return original && paletteEditor?.canRecolorImage?.(original, 'portal-chell', layout) === true;
  });
  if (ready) for (const [src, { metadata, layout }] of targets) paletteSources.set(src, paletteEditor.recolorImage(assetImageFor(metadata), 'portal-chell', layout));
  const choice = paletteEditor?.getState().pieces?.['portal-chell'];
  paletteRequiresStatic = Boolean(choice && choice.presetId !== 'original' && !ready);
  sourceStatus();
}
function frame(timestamp) {
  const steps = clock.advance(timestamp, { paused: paused || !running || state.complete });
  for (let index = 0; index < steps; index++) {
    const events = stepScene(state, inputs.snapshot()); updateCamera(state, viewWidth, reducedMotion.matches);
    if (events.includes('respawn')) { clearInputs(); clock.reset(); announce('Réapparition au dernier point de mesure.'); }
    if (events.includes('checkpoint')) announce(`Point de mesure ${state.visited.size} activé.`);
    if (events.includes('complete')) {
      clearInputs(); clock.reset(); paused = true; $('#pause-layer').hidden = false;
      $('#pause-eyebrow').textContent = 'PARCOURS TERMINÉ'; $('#pause-title').textContent = 'Assemblage parcouru.';
      $('#pause-copy').textContent = 'Les trois points et la sortie ont été atteints dans ce laboratoire. Cette réussite n’approuve pas la fidélité canonique ni l’intégration au jeu.';
      $('#resume-button').textContent = 'Recommencer ce parcours'; $('#pause-button').textContent = 'Terminé'; announce('Trois points et sortie atteints.');
      $('#pause-button').disabled = true;
    }
    if (events.length) updateHud();
  }
  ctx.setTransform(canvas.width / viewWidth, 0, 0, canvas.height / 540, 0, 0);
  lastVisual = renderScene(ctx, state, assets, viewWidth, {
    parallax: $('#parallax-option').checked, animation: $('#animation-option').checked,
    collision: $('#collision-option').checked, palettePose: paletteEditor?.getAssetCanvas('portal-chell'), paletteSources,
    paletteRequiresStatic,
  });
  frameRequest = requestAnimationFrame(frame);
}

window.artWorkshop = Object.freeze({
  getState: () => ({ ...sceneSnapshot(state), paused, running, controls: inputs.snapshot(), viewWidth,
    actorVisual: lastVisual?.actor ? { ...lastVisual.actor, anchor: { ...lastVisual.actor.anchor } } : null,
    palette: paletteEditor?.getState() || null,
    paletteRequiresStatic,
    paletteSourcePaths: [...paletteSources.keys()],
    layers: ['far', 'middle', 'ground'].filter(key => assets.manifest?.families.find(item => item.id === state.definition.id)?.layers[key]?.status === 'generated'),
    solids: state.definition.solids.map(solid => ({ ...solid })), points: [...state.definition.points] }),
});

try {
  const response = await fetch('./workshop-assets.json');
  if (!response.ok) throw Error('Manifeste indisponible');
  assets.manifest = await response.json();
  if (!Array.isArray(assets.manifest.families)) throw Error('Manifeste invalide');
  const rows = assets.manifest.families.flatMap(family => [
    ...Object.values(family.existing || {}), ...Object.values(family.layers || {}), family.animation,
    ...(family.animation?.sources || []),
    ...(family.animation?.frames || []).map(frame => frame.source || (frame.src ? { src: frame.src, status: frame.sourceStatus || frame.status || (frame.src === family.animation.src || family.animation.runtimePreviewAllowed === true ? 'generated' : 'missing') } : null)),
  ]).filter(Boolean);
  await Promise.all(rows.map(loadAsset));
  running = true; selectScene(state.definition.id); clock.reset();
  if (assets.failures.length) { $('#load-error').hidden = false; $('#load-error').textContent = `${assets.failures.length} source(s) n’ont pas pu être décodées. Les éléments disponibles restent affichés.`; }
} catch {
  $('#load-error').hidden = false; $('#load-error').textContent = 'Le manifeste d’assemblage ne peut pas être chargé. Utilisez un serveur HTTP local et rechargez cette page.';
  setPaused(true); $('#pause-title').textContent = 'Assemblage indisponible.';
}
frameRequest = requestAnimationFrame(frame);
window.addEventListener('pagehide', event => {
  cancelAnimationFrame(frameRequest); clearInputs(); clock.reset(); observer.disconnect();
  if (!event.persisted) paletteEditor?.destroy();
  else if (!state.complete) setPaused(true, 'blur');
});
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  observer.observe(canvas); clock.reset(); frameRequest = requestAnimationFrame(frame);
});
