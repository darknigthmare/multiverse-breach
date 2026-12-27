import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA, getExtinctionArena, projectExtinctionPoint } from '../src/game/extinctionArena.js';
import { extinctionScreenY } from '../src/game/extinctionPerspective.js';
import { extinctionRamparts } from '../src/game/extinctionWorld.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { transformPoint4 } from '../src/game/kart/kart3DMath.js';
import { ExtinctionWebGL } from '../src/game/extinctionWebGL.js';
import {
  billboardClipTop, extinctionCamera, extinctionGeometry, extinctionLightProjection, extinctionLights
} from '../src/game/extinctionGeometry.js';

const modes = ['extraction', 'last_signal', 'infestation', 'hunt'];
const spawn = { arena: EXTINCTION_ARENA, px: 0, py: 0, angle: 0 };
const close = (a, b) => assert.ok(Math.abs(a - b) < .002, a + ' vs ' + b);

test('camera matches HUD, sight and ground across viewports, strafes, turns and jumps', () => {
  for (const [width, height] of [[840, 430], [390, 844], [844, 390], [1920, 1080]]) {
    for (const angle of [0, .35, -1.2, Math.PI / 2, Math.PI]) {
      for (const jumpHeight of [0, .44, 1.07]) {
        const state = { ...spawn, angle, jumpHeight, px: -2.35, py: 12.12 };
        const { projection, focal, dx, dy } = extinctionCamera(state, width, height);
        for (const altitude of [0, .45, 1.55, 2.8]) {
          const wx = state.px + dx * 3.8 - dy * .85;
          const wy = state.py + dy * 3.8 + dx * .85;
          const { aim, camZ } = projectExtinctionPoint({ wx, wy }, state);
          const [x, y, z] = transformPoint4(projection, [wx, wy, altitude]);
          const w = projection[3] * wx + projection[7] * wy + projection[15];
          close(w, camZ);
          close((1 + x / w) * width / 2, width / 2 + aim * focal);
          close((1 - y / w) * height / 2, extinctionScreenY(camZ, altitude, width, height, jumpHeight));
          assert.ok(Math.abs(z / w) < 1);
        }
      }
    }
  }
});

test('billboards clip behind cover and reappear on jumps, never behind the camera', () => {
  const box = { x: -1, w: 2, y: 5, h: 1, height: .45 };
  const top = (height, jumpHeight = 0) => billboardClipTop([{ ...box, height }],
    extinctionCamera({ ...spawn, jumpHeight }, 841, 430), 841, 430);
  assert.equal(top(.45)(420, 4), 430);
  assert.equal(top(2.8)(20, 10), 430);
  assert.equal(top(.45)(420, 10), Math.round(extinctionScreenY(6, .45, 841, 430)));
  assert.equal(top(2.8)(420, 10), Math.round(extinctionScreenY(5, 2.8, 841, 430)));
  assert.ok(top(2.8, 1)(420, 10) > top(2.8)(420, 10));
  assert.equal(billboardClipTop([{ ...box, y: -7 }], extinctionCamera(spawn, 841, 430), 841, 430)(420, 10), 430);
});

test('geometry follows all four arenas, sixteen switch states and 525 × 4 resonance layouts', () => {
  const universes = Object.keys(interiorPlans);
  assert.equal(universes.length, 525);
  for (const mode of modes) {
    const base = getExtinctionArena(mode);
    const variants = [base, ...[0, 1, 2, 3].map(mask => getExtinctionArena(mode, 'switches', mask)),
      ...universes.map(universe => createExtinctionResonance(base, universe))];
    for (const arena of variants) {
      assert.ok(arena && arena.id === mode);
      const boxes = [...arena.obstacles, ...extinctionRamparts(arena)];
      const { data, ranges } = extinctionGeometry(arena, boxes);
      assert.equal(data.length % 24, 0);
      assert.equal(ranges.reduce((n, item) => n + item.count, 0), data.length / 8);
      assert.equal(ranges[0].key, 'floor');
      assert.deepEqual([...data.slice(0, 3)], [arena.minX, arena.maxY, 0]);
      close(data[16], arena.maxX);
      close(data[17], arena.minY);
      assert.equal(data[18], 0);
      for (let i = 0; i < data.length; i++) {
        if (!Number.isFinite(data[i])) assert.fail(mode + ' invalid mesh at ' + i);
      }
      const shutters = ranges.filter(r => r.key.startsWith('shutter:')).map(r => r.key);
      assert.deepEqual(shutters, boxes.filter(b => b.shutter).map(b => 'shutter:' + b.shutter));
      const shadow = extinctionLightProjection(arena);
      for (const box of boxes) {
        const point = [box.x + box.w, box.y + box.h, box.height];
        assert.ok(transformPoint4(shadow, point).every(value => Math.abs(value) < 1));
      }
    }
  }
});

test('dynamic lights ignore dead threats and spent beacons, respect reduced motion and leave gameplay untouched', () => {
  const state = { ...spawn, t: 11,
    loot: [{ type: 'beacon', wx: 0, wy: .3, used: true }, { type: 'beacon', wx: -1, wy: 7 }],
    enemies: [{ hp: 0, wx: 1, wy: .5 }, { hp: 1, wx: 1, wy: 8 }, { hp: 5, wx: 0, wy: 4, shieldActive: true }],
    glitchZones: [{ wx: 3, wy: 8, r: 1 }] };
  const before = structuredClone(state);
  const camera = extinctionCamera(state, 840, 430);
  const normal = extinctionLights(state, camera);
  assert.deepEqual([...normal.points.slice(4, 6)], [-1, 7]);
  assert.deepEqual([...normal.points.slice(8, 10)], [0, 4]);
  assert.deepEqual([...normal.points.slice(12, 14)], [3, 8]);
  const shot = { ...state, muzzle: 8, t: 55 };
  assert.ok(extinctionLights(shot, camera).colors[0] > normal.colors[0]);
  assert.deepEqual(extinctionLights(state, camera, true), extinctionLights(shot, camera, true));
  assert.deepEqual(state, before);
});

test('without a DOM, WebGL fails once, returns control to classic and tolerates repeated cleanup', () => {
  const statuses = [];
  const renderer = new ExtinctionWebGL(status => statuses.push(status));
  for (let i = 0; i < 10; i++) assert.equal(renderer.render({}, spawn), null);
  assert.deepEqual(statuses, ['failed']);
  renderer.dispose();
  renderer.dispose();
  assert.equal(renderer.status, 'disposed');
  assert.equal(renderer.render({}, spawn), null);
});
