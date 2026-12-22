import assert from 'node:assert/strict';
import { createRequire, register } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { createCanvas, Image: NativeImage } = require('@napi-rs/canvas');
const repo = fileURLToPath(new URL('../../../', import.meta.url));
const evidence = dirname(fileURLToPath(import.meta.url));
await mkdir(evidence, { recursive: true });
const files = new Map([
  ['/images/source-scenes/sulaco-cargo-airlock-1986-v1-2026-12-14.png', 'DLC/Aliens/assets/images/source-scenes/sulaco-cargo-airlock-1986-v1-2026-12-14.png'],
  ['/images/source-scenes/prey-1719-naru-feral-bog-v1-2026-12-14.png', 'DLC/Prey/assets/images/source-scenes/prey-1719-naru-feral-bog-v1-2026-12-14.png'],
  ['/sprites/generated/heroes/aliens/ripley-aliens.png', 'DLC/Aliens/assets/sprites/generated/heroes/aliens/ripley-aliens.png'],
  ['/sprites/generated/heroes/prey/naru-prey.png', 'DLC/Prey/assets/sprites/generated/heroes/prey/naru-prey.png'],
  ['/sprites/generated/heroes/prey/naru-prey-v2-fidelity-2026-12-14.png', 'DLC/Prey/assets/sprites/generated/heroes/prey/naru-prey-v2-fidelity-2026-12-14.png'],
  ['/images/characters/sarii-prey-2022-v1-2026-12-14.png', 'DLC/Prey/assets/images/characters/sarii-prey-2022-v1-2026-12-14.png'],
  ['/sprites/generated/bosses/predator/feral-predator.png', 'DLC/Predator/assets/sprites/generated/bosses/predator/feral-predator.png']
]);
const images = [];
globalThis.Image = function Image() {
  const nativeImage = new NativeImage();
  const image = {
    nativeImage,
    decode: () => nativeImage.decode()
  };
  let url = '';
  for (const key of ['complete', 'width', 'height', 'naturalWidth', 'naturalHeight']) {
    Object.defineProperty(image, key, { get: () => nativeImage[key] });
  }
  nativeImage.onload = () => image.onload?.();
  nativeImage.onerror = error => image.onerror?.(error);
  Object.defineProperty(image, 'currentSrc', { get: () => url });
  Object.defineProperty(image, 'src', {
    get: () => url,
    set: value => {
      url = String(value);
      const file = files.get(url);
      if (!file) {
        image.qaMissing = true;
        queueMicrotask(() => image.onerror?.(new Error(`Fixture asset absent: ${url}`)));
        return;
      }
      nativeImage.src = resolve(repo, file);
    }
  });
  images.push(image);
  return image;
};
register('../../../scripts/sourceSceneTestLoader.mjs', import.meta.url);
const [engineModule, heroModule, enemyModule, stageModule, resolverModule, presentationModule, assetModule, spriteModule, encounterModule, companionModule] = await Promise.all([
  import('../../../src/game/engineTactics.js'),
  import('../../../src/game/heroes.js'),
  import('../../../src/game/enemies.js'),
  import('../../../src/game/sourceSceneStages.js'),
  import('../../../src/game/stageEnemyResolver.js'),
  import('../../../src/game/sourceScenePresentation.js'),
  import('../../../src/game/sourceSceneVisualAssets.js'),
  import('../../../src/game/spriteAssets.js'),
  import('../../../src/game/sourceSceneEncounter.js'),
  import('../../../src/game/sourceSceneCompanionVisuals.js')
]);
const { EngineTactics } = engineModule;
const { HEROES_DB } = heroModule;
const { ENEMIES_DB } = enemyModule;
const { SOURCE_SCENE_STAGES } = stageModule;
const { resolveStageEnemyData } = resolverModule;
const { drawSourceSceneBackdrop } = presentationModule;
const { getSourceSceneVisualAsset } = assetModule;
const { getHeroSpriteSheetSrc, getEnemySpriteSheetSrc } = spriteModule;
const { sourceSceneRoute } = encounterModule;
const { SARII_SOURCE_SCENE_VISUAL } = companionModule;

function measureSpriteSilhouette(frame, src) {
  const event = frame.events.find(event => event.type === 'image' && event.src === src);
  const image = images.find(image => image.src === src);
  const [sx, sy, sw, sh, , , , drawHeight] = event.args;
  const sample = createCanvas(sw, sh), ctx = sample.getContext('2d');
  ctx.drawImage(image.nativeImage, sx, sy, sw, sh, 0, 0, sw, sh);
  const pixels = ctx.getImageData(0, 0, sw, sh).data;
  let left = sw, right = -1, top = sh, bottom = -1;
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    if (pixels[(y * sw + x) * 4 + 3] <= 12) continue;
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  return {
    alphaThreshold: 12,
    sourceBounds: { left, top, right: right + 1, bottom: bottom + 1 },
    sourceFrameHeight: sh,
    runtimeQuadHeight: drawHeight,
    visibleHeight: (bottom - top + 1) * drawHeight / sh
  };
}

const report = {
  date: '2026-12-14',
  renderer: '@napi-rs/canvas Canvas2D',
  browserTested: false,
  browserBlocker: 'Playwright Chromium binary absent; /usr/bin/chromium launcher points to missing /usr/lib/chromium/chromium.',
  logicalCanvas: '1040x460',
  scope: 'Real drawSourceSceneBackdrop and EngineTactics.draw; native source commands. No browser, React HUD, CSS responsiveness, or user input playthrough.',
  scenes: []
};
for (const [id, label] of [[50101, 'sulaco'], [50106, 'prey']]) {
  const stage = SOURCE_SCENE_STAGES.find(value => value.id === id);
  const hero = HEROES_DB.find(value => value.id === stage.sceneLead.id);
  const enemyData = resolveStageEnemyData({ stage, ...ENEMIES_DB[stage.universe] });
  const canvas = createCanvas(1040, 460);
  const ctx = canvas.getContext('2d');
  const engine = new EngineTactics(1040, 460, [hero], enemyData, { add() {} }, () => {}, () => {}, { ...stage });
  const expectedPaths = [getSourceSceneVisualAsset(stage).assetPath, getHeroSpriteSheetSrc(hero, 'tactics'), getEnemySpriteSheetSrc(engine.sourceScene.threat)];
  if (id === 50106) expectedPaths.push('/images/characters/sarii-prey-2022-v1-2026-12-14.png');
  const nativeDraw = ctx.drawImage.bind(ctx);
  const nativeText = ctx.fillText.bind(ctx);
  let events = [];
  ctx.drawImage = (image, ...args) => { events.push({ type: 'image', src: image.currentSrc || image.src, args }); return nativeDraw(image.nativeImage || image, ...args); };
  ctx.fillText = (...args) => { events.push({ type: 'text', text: String(args[0]), x: args[1], y: args[2] }); return nativeText(...args); };

  function render() {
    events = [];
    drawSourceSceneBackdrop(ctx, stage, canvas.width, canvas.height);
    engine.draw(ctx, 0);
    return {
      events,
      canvas: { width: canvas.width, height: canvas.height },
      board: engine.getBoardBounds(),
      actor: { id: engine.sourceScene.actor.id, x: engine.sourceScene.actor.x, y: engine.sourceScene.actor.y },
      sourceSceneId: stage.sourceSceneId,
      props: stage.field.props.map(prop => ({ id: prop.id, kind: prop.kind, ...engine.gridToScreen(prop.x, prop.y) })),
      completedCommands: [...engine.sourceScene.done],
      beforeGrid: events[0]?.type === 'image' && events[0]?.src === expectedPaths[0],
      backgroundReady: events.some(event => event.type === 'image' && event.src === expectedPaths[0]),
      heroReady: events.some(event => event.type === 'image' && event.src === expectedPaths[1]),
      companionReady: id === 50106 ? events.some(event => event.type === 'image' && event.src === expectedPaths[3]) : null
    };
  }
  async function loadAndRender() {
    render();
    await Promise.all(images.filter(image => !image.qaMissing).map(image => image.decode()));
    await new Promise(resolve => setImmediate(resolve));
    return render();
  }
  function settle() { for (let count = 0; count < 200 && !engine.gameOver && !engine.canCommandActiveUnit(); count++) engine.update(); }
  function walkTo(cell) {
    for (let count = 0; count < 50 && !engine.gameOver; count++) {
      settle();
      const actor = engine.sourceScene.actor;
      if (actor.gridX === cell.x && actor.gridY === cell.y) return;
      if (engine.actionPhase === 'action') engine.cancelSelectedAction();
      const route = sourceSceneRoute(engine, cell);
      const next = route.filter(value => value.cost <= engine.movementBudget - engine.movementSpent).at(-1);
      if (next) engine.handleCellClick(next.x, next.y);
      if (actor.gridX === cell.x && actor.gridY === cell.y) return;
      engine.skipActiveTurn();
    }
    throw new Error('Native route did not reach command');
  }
  function command(id) {
    settle();
    const command = stage.commands.find(value => value.id === id);
    assert.ok(command);
    if (!command.anywhere) walkTo(command.cell);
    assert.equal(engine.triggerSourceSceneAction(id, engine.turnSerial), true, `Native command refused: ${id}`);
    settle();
  }

  try {
    const initial = await loadAndRender();
    assert.equal(initial.beforeGrid, true);
    assert.equal(initial.backgroundReady, true);
    assert.equal(initial.heroReady, true);
    if (id === 50106) assert.equal(initial.companionReady, true);
    await writeFile(`${evidence}/${label}-initial-1040x460.png`, await canvas.encode('png'));
    if (id === 50101) command('loader');
    else {
      for (const id of ['herb', 'bait', 'flintlock', 'take_mask', 'set_mask']) command(id);
      settle();
      assert.equal(engine.aimSourceSceneMask(6, 4, engine.turnSerial), true);
      settle();
      for (const id of ['sarii_hatchet', 'bog']) command(id);
    }
    const active = await loadAndRender();
    assert.ok(active.completedCommands.includes(id === 50101 ? 'loader' : 'bog'));
    assert.ok(active.events.some(event => event.type === 'text' && event.text === (id === 50101 ? 'AIRLOCK' : 'AIMING MASK')));
    assert.equal(active.beforeGrid, true);
    if (id === 50106) assert.equal(active.companionReady, true);
    await writeFile(`${evidence}/${label}-active-1040x460.png`, await canvas.encode('png'));
    const resources = expectedPaths.map(src => {
      const image = images.find(image => image.src === src);
      return { src, loaded: !!image && !image.qaMissing && image.complete, width: image?.naturalWidth || 0, height: image?.naturalHeight || 0 };
    });
    const renderScale = id === 50106 ? {
      naru: measureSpriteSilhouette(initial, expectedPaths[1]),
      sariiVisibleHeight: SARII_SOURCE_SCENE_VISUAL.targetHeight
    } : null;
    if (renderScale) renderScale.companionToHeroHeight = renderScale.sariiVisibleHeight / renderScale.naru.visibleHeight;
    report.scenes.push({ id, label, initial, active, resources, renderScale, canonicalFidelityApproved: false });
  } finally { engine.dispose(); }
}
await writeFile(`${evidence}/runtime-review.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ evidence, renderer: report.renderer, browserTested: report.browserTested, scenes: report.scenes.map(s => ({ id: s.id, backdrop: s.initial.backgroundReady, hero: s.initial.heroReady, nativeCommands: s.active.completedCommands, resources: s.resources })) }, null, 2));
