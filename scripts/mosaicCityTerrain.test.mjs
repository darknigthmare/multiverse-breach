import assert from 'node:assert/strict';
import test from 'node:test';
import { getMosaicCityLayout } from '../src/game/mosaicCityLayout.js';
import { MOSAIC_PERSON_FOOT_OFFSET, getMosaicScenery, resolveMosaicInteraction } from '../src/game/mosaicCityRuntime.js';
import {
  drawMosaicCityTerrain, drawMosaicCityLandmark, drawMosaicCitySignage, drawMosaicCityBuilding, drawMosaicNameplate
} from '../src/game/mosaicCityTerrain.js';

const atrium = { id: 'atrium', worldW: 1680, worldH: 1080 };
const archives = { id: 'archives', worldW: 1640, worldH: 980 };
const forge = { id: 'forge', worldW: 1640, worldH: 980 };
const threads = { id: 'threads', worldW: 2200, worldH: 1260 };

// Record the game layer, while rendering cached floors to a separate surface.
function recorder() {
  const calls = [], alphas = [];
  let baked = 0;
  const gradient = { addColorStop() {} };
  const floor = new Proxy({}, { get: () => () => gradient });
  const state = {
    canvas: { ownerDocument: { createElement() {
      baked++;
      return { getContext: () => floor };
    } } },
    globalAlpha: 1,
    save() { alphas.push(this.globalAlpha); },
    restore() { this.globalAlpha = alphas.pop(); },
    measureText(text) { return { width: text.length * 7 }; }
  };
  const ctx = new Proxy(state, {
    get(target, key) {
      return target[key] ?? ((...args) => {
        for (const n of args) if (typeof n === 'number') assert.ok(Number.isFinite(n), key);
        calls.push([key, ...args, target.globalAlpha]);
        return gradient;
      });
    }
  });
  return { ctx, get baked() { return baked; }, read() {
    assert.equal(alphas.length, 0);
    assert.equal(state.globalAlpha, 1);
    return calls.splice(0);
  } };
}

test('opening a passage updates live relays and removes its lock without rebaking the floor', () => {
  const surface = recorder();
  const locked = getMosaicCityLayout(atrium);
  const opened = getMosaicCityLayout(atrium, { cityRelays: { atrium: { A: true, B: true } } });
  const render = layout => {
    drawMosaicCityTerrain(surface.ctx, atrium, layout, 0);
    const terrain = surface.read();
    drawMosaicCityLandmark(surface.ctx, atrium, layout.gate, 0);
    return { terrain, gate: surface.read() };
  };
  const before = render(locked);
  const after = render(opened);
  assert.equal(surface.baked, 1);
  assert.notDeepEqual(before.terrain, after.terrain);
  assert.ok(before.gate.some(([op]) => op === 'ellipse'));
  assert.ok(!after.gate.some(([op]) => op === 'ellipse'));
  for (const d of [archives, forge]) drawMosaicCityTerrain(surface.ctx, d, getMosaicCityLayout(d), 0);
  assert.equal(surface.baked, 3);
});

test('each landmark shares the actor foot offset, and decorative motion freezes on request', () => {
  for (const district of [atrium, archives, forge, threads]) {
    const { ctx, read } = recorder();
    const layout = getMosaicCityLayout(district);
    const frame = (time, reducedMotion) => {
      drawMosaicCityTerrain(ctx, district, layout, time, { reducedMotion });
      const frameCalls = read();
      for (const { x, y } of layout.sites) {
        assert.ok(frameCalls.some(([op, u, v]) => op === 'translate' && u === x && v === y + MOSAIC_PERSON_FOOT_OFFSET));
      }
      for (const landmark of layout.landmarks) {
        drawMosaicCityLandmark(ctx, district, landmark, time, { reducedMotion });
        const commands = read();
        assert.deepEqual(commands[0].slice(0, 3), ['translate', landmark.x, landmark.y + MOSAIC_PERSON_FOOT_OFFSET]);
        frameCalls.push(...commands);
      }
      return frameCalls;
    };
    const base = frame(0, true);
    assert.deepEqual(frame(3, true), base);
    assert.notDeepEqual(frame(3, false), base);
  }
});

test('only the current interaction carries the keyboard prompt, even next to an NPC', () => {
  const { ctx, read } = recorder();
  const portal = { id: 'back', label: 'Retour', x: 130, y: 100, color: '#fff' };
  const zone = { id: 'book', action: 'journal', label: 'Codex', x: 90, y: 90, w: 20, h: 20 };
  const scene = { portals: [portal], zones: [zone], npcs: [{ x: 60, y: 100, hero: { id: 'local' } }] };
  for (const [x, expected] of [[65, []], [96, ['E · Codex']], [145, ['E · Retour']]]) {
    const player = { x, y: 100 };
    const interaction = resolveMosaicInteraction(player, scene);
    drawMosaicCitySignage(ctx, scene, scene.zones, 0, { player, interaction });
    const hints = read().filter(([op, value]) => op === 'fillText' && value.startsWith('E · '));
    assert.deepEqual(hints.map(entry => entry[1]), expected);
  }
});

test('a skyline tower fades behind the player while its solid footing remains visible', () => {
  const { ctx, read } = recorder();
  const [building] = getMosaicScenery({ universe: 'city', place: { type: 'city' } });
  const draw = x => {
    drawMosaicCityBuilding(ctx, building, .5, { x, y: building.y + 30 });
    return read().filter(([op]) => op === 'fillRect');
  };
  const away = draw(0);
  const behind = draw(building.x + building.w / 2);
  assert.ok(behind[0].at(-1) < away[0].at(-1));
  assert.deepEqual(behind.at(-1), away.at(-1));
});

test('city nameplates back text against floor symbols and clear cargo, sprites and prompts', () => {
  for (const options of [{ player: true }, { player: true, cargo: true }, { hint: 'E · Parler' }]) {
    const layer = recorder();
    const rect = drawMosaicNameplate(layer.ctx, 120, 220, 'Raven', options);
    const calls = layer.read();
    assert.deepEqual(calls[0].slice(0,5), ['fillRect', rect.x, rect.y, rect.width, rect.height]);
    const lines = calls.filter(call => call[0] === 'fillText');
    assert.equal(lines.length, options.hint ? 2 : 1);
    assert.ok(rect.y + rect.height < 220 - (options.cargo ? 78 : options.player ? 54 : 44));
    for (const [, label, x, y] of lines) {
      assert.ok(layer.ctx.measureText(label).width < rect.width);
      assert.equal(x, 120);
      assert.ok(y > rect.y && y < rect.y + rect.height);
    }
    if (options.hint) assert.ok(lines[1][3] + 11 < lines[0][3]);
  }
});
