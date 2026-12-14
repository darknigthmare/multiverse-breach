import assert from 'node:assert/strict';
import { register } from 'node:module';
import { test } from 'node:test';
import { SOURCE_SCENE_STAGES, getSourceSceneCompanionCell } from '../src/game/sourceSceneStages.js';
import {
  SARII_SOURCE_SCENE_VISUAL,
  SARII_SOURCE_SCENE_ANIMATION,
  SARII_WALK_TICKS_PER_CELL,
  getSourceSceneCompanionVisualAsset,
  createSourceSceneCompanionMotionSampler,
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

const makeScene = () => ({ definition: prey, done: new Set(), actor: { gridX: 0, gridY: 3 } });
const follow = (scene, x, y) => {
  scene.done.add('sarii_hatchet');
  scene.actor.gridX = x;
  scene.actor.gridY = y;
};

test('Sarii keeps the authored position until the hatchet return, then walks to Naru without mutating the encounter', () => {
  const scene = makeScene(), sample = createSourceSceneCompanionMotionSampler();
  assert.deepEqual(sample(scene, sarii, 100), { cell: { x: 1, y: 4 }, moving: false, facing: 1, animationTick: 0 });
  scene.actor.gridX = 7;
  assert.deepEqual(sample(scene, sarii, 112).cell, { x: 1, y: 4 });
  follow(scene, 6, 4);
  const before = structuredClone(scene);
  const started = sample(scene, sarii, 120);
  assert.deepEqual(started.cell, { x: 1, y: 4 }, 'requesting follow movement does not teleport the dog');
  assert.equal(started.moving, true);
  assert.deepEqual(sample(scene, sarii, 120 + SARII_WALK_TICKS_PER_CELL / 2).cell, { x: 1.5, y: 4 });
  assert.deepEqual(sample(scene, sarii, 120 + SARII_WALK_TICKS_PER_CELL).cell, { x: 2, y: 4 });
  const arrived = sample(scene, sarii, 120 + SARII_WALK_TICKS_PER_CELL * 4);
  assert.deepEqual(arrived.cell, getSourceSceneCompanionCell(scene, sarii));
  assert.equal(arrived.moving, false);
  assert.equal(arrived.animationTick, 0, 'idle animation starts on arrival');
  assert.deepEqual(scene, before, 'movement is presentation state, not actor or mission state');
});

test('follow target and every route edge stay out of the bog and blocked terrain', () => {
  const scene = makeScene(), sample = createSourceSceneCompanionMotionSampler();
  follow(scene, 6, 4);
  assert.deepEqual(sample(scene, sarii, 0).cell, { x: 5, y: 4 });
  follow(scene, 7, 4);
  assert.deepEqual(getSourceSceneCompanionCell(scene, sarii), { x: 7, y: 5 }, 'the dog chooses the bank instead of the bog at 6,4');
  follow(scene, 8, 4);
  sample(scene, sarii, 0);
  const forbidden = new Set([...prey.field.blocked, [6, 4]].map(([x, y]) => `${x},${y}`));
  const positions = [];
  for (let tick = 0; tick <= SARII_WALK_TICKS_PER_CELL * 5; tick++) {
    const pose = sample(scene, sarii, tick), p = pose.cell;
    positions.push(p);
    assert.ok(Number.isInteger(p.x) || Number.isInteger(p.y), 'movement follows orthogonal cell edges');
    assert.ok(!forbidden.has(`${Math.round(p.x)},${Math.round(p.y)}`), `blocked route at ${p.x},${p.y}`);
    assert.ok(p.x >= 0 && p.x < prey.field.cols && p.y >= 0 && p.y < prey.field.rows);
  }
  assert.ok(positions.some(p => p.y !== 4), 'the route detours around the bog');
  assert.deepEqual(positions.at(-1), { x: 7, y: 4 });
});

test('mid-step retargeting finishes an orthogonal edge before taking the new route', () => {
  const scene = makeScene(), sample = createSourceSceneCompanionMotionSampler();
  sample(scene, sarii, 0);
  follow(scene, 6, 4);
  sample(scene, sarii, 0);
  const halfTick = SARII_WALK_TICKS_PER_CELL / 2;
  const before = sample(scene, sarii, halfTick);
  follow(scene, 0, 2);
  assert.deepEqual(sample(scene, sarii, halfTick).cell, before.cell);
  assert.deepEqual(sample(scene, sarii, SARII_WALK_TICKS_PER_CELL).cell, { x: 2, y: 4 });
  const headingBack = sample(scene, sarii, SARII_WALK_TICKS_PER_CELL + halfTick);
  assert.deepEqual(headingBack.cell, { x: 1.5, y: 4 });
  assert.equal(headingBack.facing, -1);
  const arrived = sample(scene, sarii, SARII_WALK_TICKS_PER_CELL * 8);
  assert.deepEqual(arrived.cell, getSourceSceneCompanionCell(scene, sarii));
  assert.equal(arrived.moving, false);
});

test('fixed-tick motion is repeatable across render rates, pause-safe and isolated per encounter', () => {
  const first = makeScene(), second = makeScene();
  const sampleA = createSourceSceneCompanionMotionSampler(), sampleB = createSourceSceneCompanionMotionSampler();
  sampleA(first, sarii, 0); sampleB(second, sarii, 0);
  follow(first, 6, 4); follow(second, 6, 4);
  sampleA(first, sarii, 0); sampleB(second, sarii, 0);
  for (let tick = 1; tick <= 37; tick++) sampleA(first, sarii, tick);
  assert.deepEqual(sampleA(first, sarii, 37), sampleB(second, sarii, 37));
  const frozen = sampleA(first, sarii, 37);
  assert.deepEqual(sampleA(first, sarii, 500, { paused: true }), frozen);
  assert.deepEqual(sampleA(first, sarii, 900, { paused: true }), frozen);
  assert.deepEqual(sampleA(first, sarii, 1200), frozen, 'resuming does not catch up time spent paused');
  assert.notDeepEqual(sampleA(first, sarii, 1212).cell, frozen.cell);
  assert.deepEqual(sampleA(makeScene(), sarii, 5000).cell, { x: 1, y: 4 }, 'a new encounter cannot inherit another dog position');
  const reset = sampleA(first, sarii, 0);
  assert.deepEqual(reset.cell, getSourceSceneCompanionCell(first, sarii));
  assert.equal(reset.moving, false, 'clock rewind discards the obsolete route');
  assert.equal(sampleA(null, sarii, 0), null);
  assert.equal(sampleA(first, { ...sarii, kind: 'hero' }, 0), null);
  assert.equal(sampleA({ ...first, definition: { ...prey, universe: 'Predator' } }, sarii, 0), null);
});

test('reviewed still remains visible until a valid 4 by 4 locomotion sheet is ready', () => {
  const factory = imageFactory({ width: 1024, height: 1024 });
  const draw = createSourceSceneCompanionRenderer(factory.create);
  const { ctx, calls } = canvas();
  const at = { x: 333, y: 255 }, motion = { moving: false, facing: 1, animationTick: 0 };
  assert.equal(draw(ctx, prey, sarii, at, motion), false);
  assert.equal(factory.images.length, 2);
  const atlas = factory.images.find(image => image.src === SARII_SOURCE_SCENE_ANIMATION.assetPath);
  const still = factory.images.find(image => image.src === SARII_SOURCE_SCENE_VISUAL.assetPath);
  still.load();
  assert.equal(draw(ctx, prey, sarii, at, motion), true);
  assert.equal(calls.find(call => call[0] === 'drawImage')[1], still);
  calls.length = 0;
  atlas.load();
  assert.equal(draw(ctx, prey, sarii, at, motion), true);
  const [, image, sx, sy, sw, sh, dx, dy, dw, dh] = calls.find(call => call[0] === 'drawImage');
  assert.equal(image, atlas);
  assert.deepEqual([sx, sy, sw, sh], [0, 0, 256, 256]);
  assert.ok(Math.abs(dx + dw / 2 - at.x) < 1e-10);
  assert.ok(Math.abs(dy + dh * SARII_SOURCE_SCENE_ANIMATION.feetY - (at.y - 3)) < 1e-10);
  assert.equal(dw, dh);
  assert.ok(Math.abs(dh * SARII_SOURCE_SCENE_ANIMATION.referenceHeight / 256 - 32) < 1e-10);
  assert.equal(factory.images.length, 2, 'at most one request per art version');
});

test('idle and walking use distinct authored frames at one scale, mirroring around the same paw anchor', () => {
  const factory = imageFactory({ ready: true, width: 1024, height: 1024 });
  const draw = createSourceSceneCompanionRenderer(factory.create);
  const { ctx, calls } = canvas(), at = { x: 333, y: 255 };
  const frames = [];
  for (let frame = 0; frame < 4; frame++) {
    draw(ctx, prey, sarii, at, { moving: false, facing: 1, animationTick: frame * 12 });
  }
  for (let frame = 0; frame < 8; frame++) {
    draw(ctx, prey, sarii, at, { moving: true, facing: 1, animationTick: frame * 4 });
  }
  for (const [, , sx, sy, sw, sh, , , dw, dh] of calls.filter(call => call[0] === 'drawImage')) {
    assert.deepEqual([sw, sh], [256, 256]);
    assert.equal(dw, dh);
    frames.push(sy / 256 * 4 + sx / 256);
  }
  assert.deepEqual(frames, Array.from({ length: 12 }, (_, frame) => frame));
  assert.equal(new Set(calls.filter(call => call[0] === 'drawImage').map(call => call[8])).size, 1);
  calls.length = 0;
  draw(ctx, prey, sarii, at, { moving: true, facing: -1, animationTick: 8 });
  assert.ok(calls.some(([kind, x, y]) => kind === 'translate' && x === at.x && y === 0));
  assert.ok(calls.some(([kind, x, y]) => kind === 'scale' && x === -1 && y === 1));
  const [, , , , , , dx, dy, dw, dh] = calls.find(call => call[0] === 'drawImage');
  assert.equal(dx + dw / 2, 0, 'the transformed horizontal anchor remains at the dog position');
  assert.ok(Math.abs(dy + dh * 240 / 256 - (at.y - 3)) < 1e-10);
  assert.equal(calls.at(-1)[0], 'restore');
});

test('a failed or malformed atlas falls back once without losing canvas state', () => {
  for (const malformed of [false, true]) {
    const factory = imageFactory({ ready: true, width: malformed ? 1023 : 1024, height: 1024 });
    const draw = createSourceSceneCompanionRenderer(factory.create);
    const { ctx, calls } = canvas();
    const painted = [];
    ctx.drawImage = image => {
      if (image.src === SARII_SOURCE_SCENE_ANIMATION.assetPath) throw new Error('Rejected atlas');
      painted.push(image.src);
    };
    const motion = { moving: true, facing: -1, animationTick: 9 };
    for (let frame = 0; frame < 3; frame++) assert.equal(draw(ctx, prey, sarii, { x: 1, y: 2 }, motion), true);
    assert.deepEqual(painted, Array(3).fill(SARII_SOURCE_SCENE_VISUAL.assetPath));
    assert.equal(factory.images.length, 2);
    assert.equal(calls.filter(call => call[0] === 'save').length, calls.filter(call => call[0] === 'restore').length);
  }
});

test('native board keeps the SARII label with the moving dog and never adds a fighter', async () => {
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
    factory.images.find(image => image.src === SARII_SOURCE_SCENE_VISUAL.assetPath).load();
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
    assert.ok(Math.abs(dx + dw * SARII_SOURCE_SCENE_VISUAL.centerX - initialAt.x) < 1e-10);
    assert.ok(Math.abs(dy + dh * SARII_SOURCE_SCENE_VISUAL.feetY - (initialAt.y - 3)) < 1e-10);
    assert.ok(loaded.calls.some(([kind, text, x, y]) => kind === 'fillText' && text === 'SARII' && x === initialAt.x && y === initialAt.y + 5));
    const arrived = canvas();
    drawSourceSceneBoard(arrived.ctx, engine, SARII_WALK_TICKS_PER_CELL * prey.field.rows * prey.field.cols, () => {});
    const [, , , , , , arrivedX, arrivedY, arrivedW, arrivedH] = arrived.calls.find(([kind]) => kind === 'drawImage');
    assert.ok(Math.abs(arrivedX + arrivedW * SARII_SOURCE_SCENE_VISUAL.centerX - followAt.x) < 1e-10);
    assert.ok(Math.abs(arrivedY + arrivedH * SARII_SOURCE_SCENE_VISUAL.feetY - (followAt.y - 3)) < 1e-10);
    assert.ok(arrived.calls.some(([kind, text, x, y]) => kind === 'fillText' && text === 'SARII' && x === followAt.x && y === followAt.y + 5));
    assert.equal(arrived.calls.some(([kind, x, y, rx, ry]) => kind === 'ellipse' && x === followAt.x - 2 && y === followAt.y - 11 && rx === 10 && ry === 5), false);
    assert.equal(engine.heroes.length, 1);
    assert.equal(engine.heroes[0].id, prey.sceneLead.id);
    assert.deepEqual(prey, before, 'drawing art never edits authored command targets or source props');
  } finally {
    engine.dispose();
    if (originalImage === undefined) delete globalThis.Image;
    else globalThis.Image = originalImage;
  }
});
