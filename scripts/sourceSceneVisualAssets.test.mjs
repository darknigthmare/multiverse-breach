import assert from 'node:assert/strict';
import { register } from 'node:module';
import { test } from 'node:test';
import { SOURCE_SCENE_STAGES } from '../src/game/sourceSceneStages.js';
import {
  SOURCE_SCENE_VISUAL_ASSETS,
  createSourceSceneVisualRenderer,
  getSourceSceneVisualAsset
} from '../src/game/sourceSceneVisualAssets.js';

const sulaco = SOURCE_SCENE_STAGES.find(stage => stage.id === 50101);
const prey = SOURCE_SCENE_STAGES.find(stage => stage.id === 50106);
const illustratedScenes = SOURCE_SCENE_STAGES.filter(stage => [50101, 50102, 50103, 50106].includes(stage.id));
const canvas = () => {
  const calls = [];
  const ctx = new Proxy({}, { get(target, key) {
    if (key in target) return target[key];
    return (...args) => { calls.push([key, ...args]); };
  } });
  return { ctx, calls };
};
const imageFactory = ({ ready = false, width = 1920, height = 1080 } = {}) => {
  const images = [];
  const create = () => {
    const image = {
      complete: ready,
      naturalWidth: ready ? width : 0,
      naturalHeight: ready ? height : 0,
      load() {
        this.complete = true;
        this.naturalWidth = width;
        this.naturalHeight = height;
        this.onload?.();
      },
      fail() { this.complete = true; this.onerror?.(); }
    };
    images.push(image);
    return image;
  };
  return { create, images };
};

test('only the four exact source scenes resolve their dedicated DLC art', () => {
  assert.equal(getSourceSceneVisualAsset(sulaco), SOURCE_SCENE_VISUAL_ASSETS.sulaco_cargo_airlock_1986);
  assert.equal(getSourceSceneVisualAsset(prey), SOURCE_SCENE_VISUAL_ASSETS.prey_1719_naru_feral_bog);
  assert.equal(illustratedScenes.length, 4);
  for (const stage of illustratedScenes) {
    const asset = getSourceSceneVisualAsset(stage);
    assert.equal(asset.stageId, stage.id);
    assert.equal(asset.universe, stage.universe);
    assert.match(asset.assetPath, /^\/images\/source-scenes\/.+2026-12-14\.png$/);
    assert.equal(asset.canonicalFidelityApproved, false);
    assert.equal(asset.visualReviewStatus, 'pending');
    assert.equal(asset.runtimeReviewStatus, 'REVIEWED_FOR_RUNTIME');
    assert.equal(asset.runtimeReviewMethod, 'native-canvas2d-1040x460');
    assert.equal(Object.isFrozen(asset), true);
  }
  for (const stage of SOURCE_SCENE_STAGES.filter(stage => !illustratedScenes.includes(stage))) {
    assert.equal(getSourceSceneVisualAsset(stage), null);
  }
});

test('custom battles, suppressed DLC and changed scene identities neither load nor draw this art', () => {
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneVisualRenderer(factory.create);
  const { ctx, calls } = canvas();
  for (const stage of illustratedScenes) {
    for (const patch of [
      { customBattle: {} }, { isCustomBattle: true }, { isCustom: true },
      { forceBaseArena: true }, { dlcSuppressedArena: true },
      { id: 44 }, { sourceSceneId: 'other-scene' }, { universe: 'Unrelated universe' },
      { mode: 'Smash' }, { incarnation: 'Another film or year' }
    ]) {
      assert.equal(draw(ctx, { ...stage, ...patch }, 1040, 460), false);
    }
  }
  for (const stage of [null, {}, { universe: 'Aliens', mode: 'Tactics' }]) {
    assert.equal(draw(ctx, stage, 1040, 460), false);
  }
  assert.equal(factory.images.length, 0);
  assert.deepEqual(calls, []);
});

test('loading is non-blocking, uses one request and draws on the next ready frame', () => {
  const factory = imageFactory();
  const draw = createSourceSceneVisualRenderer(factory.create);
  const { ctx, calls } = canvas();
  const before = structuredClone(prey);
  for (let frame = 0; frame < 5; frame++) assert.equal(draw(ctx, prey, 1040, 460), false);
  assert.equal(factory.images.length, 1);
  assert.equal(factory.images[0].src, getSourceSceneVisualAsset(prey).assetPath);
  assert.equal(factory.images[0].decoding, 'async');
  assert.deepEqual(calls, []);
  factory.images[0].load();
  assert.equal(draw(ctx, prey, 1040, 460), true);
  assert.deepEqual(calls.map(call => call[0]), ['save', 'drawImage', 'restore']);
  assert.deepEqual(prey, before, 'loading art cannot mutate mission commands, field or source identity');
});

test('each scene keeps its own cached image when switching back and forth', () => {
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneVisualRenderer(factory.create);
  const { ctx, calls } = canvas();
  const sequence = [...illustratedScenes, ...illustratedScenes.toReversed()];
  for (const stage of sequence) assert.equal(draw(ctx, stage, 1040, 460), true);
  assert.equal(factory.images.length, 4);
  assert.deepEqual(calls.filter(call => call[0] === 'drawImage').map(call => call[1].src),
    sequence.map(stage => getSourceSceneVisualAsset(stage).assetPath));
});

test('cover preserves source proportions at the native arena, 16:9 and narrower sizes', () => {
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneVisualRenderer(factory.create);
  for (const [width, height] of [[1040, 460], [960, 540], [480, 360]]) {
    const { ctx, calls } = canvas();
    assert.equal(draw(ctx, sulaco, width, height), true);
    const [, image, sx, sy, sw, sh, dx, dy, dw, dh] = calls.find(call => call[0] === 'drawImage');
    assert.deepEqual([dx, dy, dw, dh], [0, 0, width, height]);
    assert.ok(Math.abs(sw / sh - width / height) < 1e-10, 'image is cropped, never stretched');
    assert.ok(sx >= 0 && sy >= 0 && sx + sw <= image.naturalWidth && sy + sh <= image.naturalHeight);
    assert.equal(sx, (image.naturalWidth - sw) / 2);
    assert.equal(sy, (image.naturalHeight - sh) / 2);
  }
});

test('unavailable browser image support does not poison later loads', () => {
  const factory = imageFactory({ ready: true });
  let enabled = false;
  const draw = createSourceSceneVisualRenderer(() => enabled ? factory.create() : null);
  const { ctx } = canvas();
  assert.equal(draw(ctx, prey, 1040, 460), false);
  enabled = true;
  assert.equal(draw(ctx, prey, 1040, 460), true);
  assert.equal(factory.images.length, 1);
});

test('failed or invalid images retain fallback without requesting again each frame', () => {
  for (const invalidSize of [false, true]) {
    const factory = imageFactory(invalidSize ? { width: 0 } : {});
    const draw = createSourceSceneVisualRenderer(factory.create);
    const { ctx, calls } = canvas();
    assert.equal(draw(ctx, sulaco, 1040, 460), false);
    if (invalidSize) factory.images[0].load();
    else factory.images[0].fail();
    for (let frame = 0; frame < 5; frame++) assert.equal(draw(ctx, sulaco, 1040, 460), false);
    assert.equal(factory.images.length, 1);
    assert.deepEqual(calls, []);
  }
});

test('a draw failure restores the canvas and falls back on subsequent frames', () => {
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneVisualRenderer(factory.create);
  const { ctx, calls } = canvas();
  ctx.drawImage = () => { throw new Error('Image decoding failed'); };
  assert.equal(draw(ctx, prey, 1040, 460), false);
  assert.deepEqual(calls.map(call => call[0]), ['save', 'restore']);
  assert.equal(draw(ctx, prey, 1040, 460), false);
  assert.equal(factory.images.length, 1);
  assert.equal(calls.length, 2);
});

test('invalid arena dimensions do not request art or alter the context', () => {
  const factory = imageFactory({ ready: true });
  const draw = createSourceSceneVisualRenderer(factory.create);
  const { ctx, calls } = canvas();
  for (const dimensions of [[0, 460], [1040, -1], [NaN, 460], [1040, Infinity]]) {
    assert.equal(draw(ctx, prey, ...dimensions), false);
  }
  assert.equal(factory.images.length, 0);
  assert.deepEqual(calls, []);
});

test('native scene presentation retains its schematic until the dedicated image loads', async () => {
  register('./sourceSceneTestLoader.mjs', import.meta.url);
  const { drawSourceSceneBackdrop } = await import('../src/game/sourceScenePresentation.js');
  const originalImage = globalThis.Image;
  const factory = imageFactory();
  globalThis.Image = function () { return factory.create(); };
  try {
    const pending = canvas();
    assert.equal(drawSourceSceneBackdrop(pending.ctx, prey, 1040, 460), true);
    assert.ok(pending.calls.some(call => call[0] === 'fillRect'));
    assert.ok(pending.calls.some(call => call[0] === 'fillText' && call[1] === prey.name));
    assert.ok(!pending.calls.some(call => call[0] === 'drawImage'));
    factory.images[0].load();
    const loaded = canvas();
    assert.equal(drawSourceSceneBackdrop(loaded.ctx, prey, 1040, 460), true);
    assert.deepEqual(loaded.calls.map(call => call[0]), ['save', 'drawImage', 'restore']);
    const unrelated = canvas();
    assert.equal(drawSourceSceneBackdrop(unrelated.ctx, SOURCE_SCENE_STAGES.find(stage => stage.id === 50104), 1040, 460), true);
    assert.ok(unrelated.calls.some(call => call[0] === 'fillRect'));
    assert.equal(factory.images.length, 1);
  } finally {
    if (originalImage === undefined) delete globalThis.Image;
    else globalThis.Image = originalImage;
  }
});
