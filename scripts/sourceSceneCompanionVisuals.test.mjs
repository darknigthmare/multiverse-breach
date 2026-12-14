import assert from 'node:assert/strict';
import { register } from 'node:module';
import { test } from 'node:test';
import { SOURCE_SCENE_STAGES, getSourceSceneCompanionCell } from '../src/game/sourceSceneStages.js';
import {
  SARII_SOURCE_SCENE_VISUAL,
  getSourceSceneCompanionVisualAsset,
  createSourceSceneCompanionRenderer
} from '../src/game/sourceSceneCompanionVisuals.js';

const prey = SOURCE_SCENE_STAGES.find(stage => stage.id === 50106);
const sarii = prey.field.props.find(prop => prop.id === 'sarii');
const canvas = () => {
  const calls = [];
  const ctx = new Proxy({}, { get(target, key) {
    if (key in target) return target[key];
    return (...args) => { calls.push([key, ...args]); };
  } });
  return { ctx, calls };
};
const imageFactory = ({ ready = false, width = 1254, height = 1254 } = {}) => {
  const images = [];
  const create = () => {
    const image = {
      complete: ready,
      naturalWidth: ready ? width : 0,
      naturalHeight: ready ? height : 0,
      load() { this.complete = true; this.naturalWidth = width; this.naturalHeight = height; this.onload?.(); },
      fail() { this.complete = true; this.onerror?.(); }
    };
    images.push(image);
    return image;
  };
  return { create, images };
};

test('Sarii image is confined to the native Prey scene and its noncombat companion prop', () => {
  assert.equal(getSourceSceneCompanionVisualAsset(prey, sarii), SARII_SOURCE_SCENE_VISUAL);
  assert.equal(SARII_SOURCE_SCENE_VISUAL.canonicalFidelityApproved, false);
  assert.equal(SARII_SOURCE_SCENE_VISUAL.visualReviewStatus, 'close-to-reference');
  assert.ok(Object.isFrozen(SARII_SOURCE_SCENE_VISUAL));
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneCompanionRenderer(factory.create);
  const { ctx, calls } = canvas();
  for (const stage of [null, {}, ...SOURCE_SCENE_STAGES.filter(stage => stage.id !== 50106),
    ...[
      { customBattle: {} }, { isCustomBattle: true }, { isCustom: true },
      { forceBaseArena: true }, { dlcSuppressedArena: true },
      { id: 50104 }, { sourceSceneId: 'other-scene' }, { universe: 'Predator' },
      { mode: 'Smash' }, { incarnation: 'Another film' }
    ].map(patch => ({ ...prey, ...patch }))]) {
    assert.equal(draw(ctx, stage, sarii, { x: 300, y: 200 }), false);
  }
  for (const prop of [null, {}, { ...sarii, id: 'another-dog' }, { ...sarii, kind: 'hero' }, ...prey.field.props.filter(prop => prop.id !== 'sarii')]) {
    assert.equal(draw(ctx, prey, prop, { x: 300, y: 200 }), false);
  }
  assert.equal(factory.images.length, 0);
  assert.deepEqual(calls, []);
});

test('loading is nonblocking and the ready image keeps its paw anchor and natural proportions', () => {
  const factory = imageFactory();
  const draw = createSourceSceneCompanionRenderer(factory.create);
  const { ctx, calls } = canvas();
  const at = { x: 333, y: 255 };
  for (let frame = 0; frame < 5; frame++) assert.equal(draw(ctx, prey, sarii, at), false);
  assert.equal(factory.images.length, 1);
  assert.equal(factory.images[0].src, SARII_SOURCE_SCENE_VISUAL.assetPath);
  assert.deepEqual(calls, []);
  factory.images[0].load();
  assert.equal(draw(ctx, prey, sarii, at), true);
  const [, image, sx, sy, sw, sh, dx, dy, dw, dh] = calls.find(call => call[0] === 'drawImage');
  assert.deepEqual([sx, sy, sw, sh], [0, 0, image.naturalWidth, image.naturalHeight]);
  assert.ok(Math.abs(dw / dh - image.naturalWidth / image.naturalHeight) < 1e-12);
  assert.ok(Math.abs(dx + dw * SARII_SOURCE_SCENE_VISUAL.centerX - at.x) < 1e-10);
  assert.ok(Math.abs(dy + dh * SARII_SOURCE_SCENE_VISUAL.feetY - (at.y - 3)) < 1e-10);
  const visibleHeight = dh * (SARII_SOURCE_SCENE_VISUAL.feetY - SARII_SOURCE_SCENE_VISUAL.topY);
  assert.ok(visibleHeight >= 28 && visibleHeight <= 36, 'Sarii stays about 60% of Naru’s visible tactical height');
  assert.deepEqual(calls.map(call => call[0]), ['save', 'drawImage', 'restore']);
});

test('unavailable image support recovers, while failed and invalid bitmaps keep the procedural fallback', () => {
  const factory = imageFactory({ ready: true });
  let enabled = false;
  const draw = createSourceSceneCompanionRenderer(() => enabled ? factory.create() : null);
  const { ctx } = canvas();
  assert.equal(draw(ctx, prey, sarii, { x: 1, y: 2 }), false);
  enabled = true;
  assert.equal(draw(ctx, prey, sarii, { x: 1, y: 2 }), true);
  for (const invalid of [false, true]) {
    const failedFactory = imageFactory(invalid ? { width: 0 } : {});
    const failedDraw = createSourceSceneCompanionRenderer(failedFactory.create);
    assert.equal(failedDraw(ctx, prey, sarii, { x: 1, y: 2 }), false);
    if (invalid) failedFactory.images[0].load();
    else failedFactory.images[0].fail();
    for (let frame = 0; frame < 5; frame++) assert.equal(failedDraw(ctx, prey, sarii, { x: 1, y: 2 }), false);
    assert.equal(failedFactory.images.length, 1);
  }
});

test('invalid anchors and draw failures do not leak canvas state or repeatedly request art', () => {
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneCompanionRenderer(factory.create);
  const { ctx, calls } = canvas();
  for (const at of [null, {}, { x: NaN, y: 2 }, { x: 1, y: Infinity }]) assert.equal(draw(ctx, prey, sarii, at), false);
  assert.equal(factory.images.length, 0);
  ctx.drawImage = () => { throw new Error('Decode failure'); };
  assert.equal(draw(ctx, prey, sarii, { x: 1, y: 2 }), false);
  assert.deepEqual(calls.map(call => call[0]), ['save', 'restore']);
  assert.equal(draw(ctx, prey, sarii, { x: 1, y: 2 }), false);
  assert.equal(factory.images.length, 1);
});

test('native board keeps the SARII label, dog fallback and existing follow position without adding a fighter', async () => {
  register('./sourceSceneTestLoader.mjs', import.meta.url);
  const [{ EngineTactics }, { HEROES_DB }, { ENEMIES_DB }, { resolveStageEnemyData }, { drawSourceSceneBoard }] = await Promise.all([
    import('../src/game/engineTactics.js'), import('../src/game/heroes.js'), import('../src/game/enemies.js'),
    import('../src/game/stageEnemyResolver.js'), import('../src/game/sourceScenePresentation.js')
  ]);
  const hero = HEROES_DB.find(hero => hero.id === prey.sceneLead.id);
  const pool = resolveStageEnemyData({ stage: prey, ...ENEMIES_DB[prey.universe] });
  const engine = new EngineTactics(1040, 460, [hero], pool, { add() {} }, () => {}, () => {}, { ...prey });
  const originalImage = globalThis.Image;
  const factory = imageFactory();
  globalThis.Image = function () { return factory.create(); };
  const before = structuredClone(prey);
  try {
    const initialAt = engine.gridToScreen(sarii.x, sarii.y);
    const pending = canvas();
    drawSourceSceneBoard(pending.ctx, engine, 0, () => {});
    assert.ok(pending.calls.some(([kind, value]) => kind === 'fillText' && value === 'SARII'));
    assert.ok(pending.calls.some(([kind, x, y, rx, ry]) => kind === 'ellipse' && x === initialAt.x - 2 && y === initialAt.y - 11 && rx === 10 && ry === 5));
    assert.equal(pending.calls.some(([kind]) => kind === 'drawImage'), false);
    factory.images[0].load();
    engine.sourceScene.done.add('sarii_hatchet');
    engine.sourceScene.actor.gridX = 6;
    engine.sourceScene.actor.gridY = 4;
    const followCell = getSourceSceneCompanionCell(engine.sourceScene, sarii);
    const followAt = engine.gridToScreen(followCell.x, followCell.y);
    const loaded = canvas();
    drawSourceSceneBoard(loaded.ctx, engine, 0, () => {});
    const images = loaded.calls.filter(([kind]) => kind === 'drawImage');
    assert.equal(images.length, 1);
    const [, , , , , , dx, dy, dw, dh] = images[0];
    assert.ok(Math.abs(dx + dw * SARII_SOURCE_SCENE_VISUAL.centerX - followAt.x) < 1e-10);
    assert.ok(Math.abs(dy + dh * SARII_SOURCE_SCENE_VISUAL.feetY - (followAt.y - 3)) < 1e-10);
    assert.ok(loaded.calls.some(([kind, text, x, y]) => kind === 'fillText' && text === 'SARII' && x === followAt.x && y === followAt.y + 5));
    assert.equal(loaded.calls.some(([kind, x, y, rx, ry]) => kind === 'ellipse' && x === followAt.x - 2 && y === followAt.y - 11 && rx === 10 && ry === 5), false);
    assert.equal(engine.heroes.length, 1);
    assert.equal(engine.heroes[0].id, prey.sceneLead.id);
    assert.deepEqual(prey, before, 'drawing art never edits authored command targets or source props');
  } finally {
    engine.dispose();
    if (originalImage === undefined) delete globalThis.Image;
    else globalThis.Image = originalImage;
  }
});
