import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyDisplayPreferences, DEFAULT_DISPLAY_PREFERENCES, readDisplayPreferences, saveDisplayPreferences
} from '../src/game/displayPreferences.js';
import { sceneEffects, effectUniforms, materialTile, contactMap, RELIEF, REFLECTION, AIR, BLOOM } from '../src/game/sceneOptics.js';

test('lighting is opt-in for existing installations, blocked storage and invalid overrides', () => {
  for (const storage of [
    { getItem() { throw Error('privacy'); } },
    { getItem: () => 'invalid' },
    { getItem: () => JSON.stringify({ textScale: 1.2 }) }
  ]) {
    const prefs = readDisplayPreferences(storage);
    assert.equal(prefs.enhanced, false);
    assert.equal(prefs.effects, 15);
  }
  assert.equal(DEFAULT_DISPLAY_PREFERENCES.enhanced, false);
  for (const gameEffects of [NaN, -1, 16, 1.5, 'on', undefined]) {
    assert.equal(sceneEffects({ dataset: { gameEffects } }), 0);
  }
});

test('each combination round-trips independently of the master switch and drives the four shader inputs', () => {
  const view = { dataset: {}, style: { setProperty() {} } }, map = new Map();
  const storage = { getItem: k => map.get(k), setItem: (k,v) => map.set(k,v) };
  for (let mask = 1; mask <= 15; mask++) {
    saveDisplayPreferences({ effects: mask, enhanced: false }, storage);
    const prefs = applyDisplayPreferences(readDisplayPreferences(storage), view);
    assert.equal(sceneEffects(view), 0);
    saveDisplayPreferences({ ...prefs, enhanced: true }, storage);
    applyDisplayPreferences(readDisplayPreferences(storage), view);
    assert.equal(sceneEffects(view), mask);
    const expected = [RELIEF, REFLECTION, AIR, BLOOM].map(bit => Number(Boolean(bit & mask)));
    let flags;
    effectUniforms({ uniform4f: (_, ...args) => { flags = args; }, uniform1f() {} }, {}, mask, 0);
    assert.deepEqual(flags, expected);
  }
});

test('packed tile is cached and encodes reconstructible normals, occlusion and surface height', () => {
  const { tile, size } = materialTile();
  assert.equal(tile, materialTile().tile);
  assert.equal(tile.length, size * size * 4);
  const channels = Array.from({ length: 4 }, () => new Set());
  for (let i = 0; i < tile.length; i += 4) {
    const x = tile[i] / 127.5 - 1, y = tile[i + 1] / 127.5 - 1;
    assert.ok(x * x + y * y <= 1);
    channels.forEach((c,j) => c.add(tile[i+j]));
  }
  for (const channel of channels) assert.ok(channel.size > 48);
  assert.ok(channels[2].has(255));
});

test('contact occlusion follows active cover without wrapping or persisting after destruction', () => {
  const arena = { minX: -4, maxX: 4, minY: 2, maxY: 6 };
  const block = { x: -4, y: 3, w: 1, h: 2, height: 2 };
  const size = 64, at = (data, col) => data[size * 32 + col];
  const solid = contactMap(arena, [block], size);
  assert.ok(at(solid, 4) < at(solid, 9));
  assert.ok(at(solid, 9) < at(solid, 15));
  assert.equal(at(solid, 63), 255);
  const clear = contactMap(arena, [], size);
  assert.ok(clear.every(x => x === 255));
  assert.deepEqual(contactMap(arena, [{ ...block, height: 0 }], size), clear);
  assert.deepEqual(contactMap(arena, [{ ...block, x: -14 }], size), clear);
});
