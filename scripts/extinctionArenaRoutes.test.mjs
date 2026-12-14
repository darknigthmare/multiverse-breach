import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA, EXTINCTION_PASSAGE_TICKS, advanceExtinctionPlayer, crossExtinctionPassage,
  getExtinctionArena, getExtinctionPassage, getExtinctionWalkingRoute, hasExtinctionWalkPath, placeExtinctionEntity } from '../src/game/extinctionArena.js';
import { createExtinctionFieldDirective, getExtinctionDirectiveMarkers, getExtinctionFieldDirectiveStatus, getExtinctionMargin,
  interactExtinctionFieldDirective, tickExtinctionFieldDirective } from '../src/game/extinctionFieldDirectives.js';
import { drawExtinctionGroundTrail, drawExtinctionRouteRadar, extinctionGuidanceChoice, getExtinctionGuidance,
  selectExtinctionGuidance } from '../src/game/extinctionGuidance.js';

const modes = ['extraction', 'last_signal', 'infestation', 'hunt'];
const run = mode => ({
  phase: 'running', arena: getExtinctionArena(mode), runMode: mode, heroId: 'anchor', runId: 'test',
  px: 0, py: 0, vx: 0, vy: 0, angle: 0, turnVel: 0, hp: 100, armor: 12, t: 70,
  jumpHeight: 0, jumpVelocity: 0, clearedPads: [], moveKeys: {}
});

test('Four mode-specific layouts retain the original extraction fallback', () => {
  assert.equal(getExtinctionArena('unknown'), EXTINCTION_ARENA);
  assert.equal(new Set(modes.map(mode => JSON.stringify(getExtinctionArena(mode).obstacles))).size, 4);
  assert.equal(new Set(modes.map(mode => getExtinctionArena(mode).accent)).size, 4);
});

test('A passage reports hazards at the destination and leaves the decision to the player', () => {
  const state = run('last_signal');
  const [a, b] = state.arena.gates;
  Object.assign(state, { px: a.wx, py: a.wy, zone: .22 });
  const margin = getExtinctionMargin(state);
  const prompt = () => getExtinctionPassage(state, margin);
  assert.equal(prompt().risk, 'margin');
  state.glitchZones = [{ ...b, r: 2.2, timer: 4 }];
  assert.equal(prompt().risk, 'rift');
  state.glitchZones[0].timer = 0;
  state.enemies = [{ ...b, hp: 10 }];
  assert.equal(getExtinctionPassage(state).risk, 'hostile');
  state.enemies[0].hp = 0;
  assert.equal(getExtinctionPassage(state).risk, null);
  assert.equal(crossExtinctionPassage(state), true);
});

test('Radar and paused map reveal only open objectives and retain secured markers', () => {
  const state = run('infestation');
  state.fieldDirective = createExtinctionFieldDirective(state, { mode: state.runMode, enabled: true });
  assert.deepEqual(getExtinctionDirectiveMarkers(state), []);
  state.t = 600;
  assert.deepEqual(getExtinctionDirectiveMarkers(state).map(m => m.index), [1]);
  state.fieldDirective.markers[0].status = 'secured';
  state.t = 1500;
  assert.deepEqual(getExtinctionDirectiveMarkers(state).map(m => m.index), [1, 2]);
});

// Flood the reachable area with the actual player clearance, without any
// jumps, special abilities or portals. A shortcut must never be mandatory.
function reachableFloor(state) {
  const queue = [[0, 0]];
  const seen = new Set(['0/0']);
  for (let index = 0; index < queue.length; index++) {
    const [px, py] = queue[index];
    const point = { px, py, arena: state.arena };
    for (const [x, y] of [[px - .5, py], [px + .5, py], [px, py - .5], [px, py + .5]]) {
      const key = x + '/' + y;
      if (seen.has(key) || !hasExtinctionWalkPath(point, x, y)) continue;
      seen.add(key);
      queue.push([x, y]);
    }
  }
  return queue;
}

for (const mode of modes) {
  test(mode + ' has two accessible gates, a continuous route and reachable objectives', () => {
    const state = run(mode);
    const floor = reachableFloor(state);
    const directive = createExtinctionFieldDirective(state, { mode, enabled: true });
    const goals = mode === 'extraction' ? [
      { wx: -6, wy: .5 }, { wx: -1.7, wy: 6.55 }, { wx: 1.7, wy: 7.9 }, { wx: -1.7, wy: 9.25 }
    ] : directive?.markers || [];
    assert.equal(goals.length, { extraction: 4, last_signal: 4, infestation: 3, hunt: 0 }[mode]);
    assert.equal(state.arena.gates.length, 2);
    for (const point of [...state.arena.gates, ...goals, { wx: 0, wy: 27 }]) {
      assert.deepEqual(placeExtinctionEntity(point, state.arena), point);
      assert.ok(floor.some(([px, py]) => Math.hypot(px - point.wx, py - point.wy) < .4
        && hasExtinctionWalkPath({ ...state, px, py }, point.wx, point.wy)), JSON.stringify(point));
    }
  });

  test(mode + ' permits three distinct assisted jumps and one circuit bonus', () => {
    const state = run(mode);
    for (const pad of state.arena.boostPads) {
      Object.assign(state, { px: pad.x + pad.w / 2, py: pad.y - .55, vx: 0, vy: 0 });
      for (let i = 0; i < 42; i++) {
        state.vy = state.vy * .78 + .0508;
        advanceExtinctionPlayer(state);
      }
      assert.ok(state.clearedPads.includes(pad.id), pad.id);
      assert.equal(state.jumpHeight, 0);
    }
    assert.equal(state.armor, 37);
  });

  test(mode + ' passage is deliberate, bidirectional and governed solely by active ticks', () => {
    const state = run(mode);
    const [a, b] = state.arena.gates;
    assert.equal(getExtinctionPassage(state), null);
    Object.assign(state, { px: a.wx, py: a.wy, vx: .2, vy: -.1, turnVel: .05 });
    for (const blocked of [{ phase: 'ended' }, { hp: 0 }, { paused: true }, { jumpHeight: .5 }, { jumpVelocity: .115 }]) {
      const copy = { ...state, ...blocked }, before = structuredClone(copy);
      assert.equal(crossExtinctionPassage(copy), false);
      assert.deepEqual(copy, before);
    }
    assert.equal(getExtinctionPassage(state).to.id, 'B');
    assert.equal(crossExtinctionPassage(state), true);
    assert.deepEqual([state.px, state.py, state.vx, state.vy, state.turnVel], [b.wx, b.wy, 0, 0, 0]);
    assert.equal(state.angle, Math.atan2(-b.wx, 9.5 - b.wy));
    assert.equal(getExtinctionPassage(state).ticks, EXTINCTION_PASSAGE_TICKS);
    state.t += EXTINCTION_PASSAGE_TICKS - 1;
    assert.equal(crossExtinctionPassage(state), false);
    state.t++;
    assert.equal(crossExtinctionPassage(state), true);
    assert.deepEqual([state.px, state.py, state.crossings], [a.wx, a.wy, 2]);
    assert.deepEqual([state.hp, state.armor, state.clearedPads], [100, 12, []]);
  });
}

function checkWalk(state, points) {
  const walker = { arena: state.arena, px: state.px, py: state.py };
  for (const { wx, wy } of points) {
    assert.ok(hasExtinctionWalkPath(walker, wx, wy), JSON.stringify([state.runMode, walker.px, walker.py, wx, wy]));
    walker.px = wx;
    walker.py = wy;
  }
}

for (const mode of modes) {
  test(mode + ' guides all three jump approaches and grants no free circuit credit', () => {
    const state = { ...run(mode), loot: [{ id: 'cache', effect: 'heal', wx: -2.8, wy: 4.4 }] };
    assert.equal(selectExtinctionGuidance(state, 'aid'), true);
    assert.equal(getExtinctionGuidance(state, 'en').name, 'Aid');
    assert.equal(getExtinctionGuidance(state, 'fr').name, 'Soins');
    state.loot[0].used = true;
    assert.equal(extinctionGuidanceChoice(state), 'mission');
    assert.equal(selectExtinctionGuidance(state, 'aid'), false);
    state.loot.push({ id: 'later', effect: 'heal', wx: -2.8, wy: 5 });
    assert.equal(extinctionGuidanceChoice(state), 'mission', 'a later wave must not reactivate an old pin');
    assert.equal(selectExtinctionGuidance(state, 'unknown'), false);
    assert.equal(selectExtinctionGuidance(state, 'west'), true);
    for (const pad of state.arena.boostPads) {
      assert.equal(extinctionGuidanceChoice(state), pad.id);
      for (const start of [{ wx: 0, wy: 0 }, ...state.arena.gates, { wx: 0, wy: 27 }]) {
        Object.assign(state, { px: start.wx, py: start.wy });
        const before = structuredClone(state);
        const route = getExtinctionGuidance(state);
        assert.equal(route.id, pad.id);
        checkWalk(state, route.points.slice(0, -1));
        assert.equal(route.points.at(-1).wx, pad.x + pad.w / 2);
        assert.ok(route.points.at(-1).wy > pad.y + pad.h);
        assert.deepEqual(state, before);
      }
      Object.assign(state, { px: pad.x + pad.w / 2, py: pad.y - 0.55, vx: 0, vy: 0 });
      assert.equal(getExtinctionGuidance(state).points.length, 1);
      for (let i = 0; i < 42; i++) {
        state.vy = state.vy * .78 + .0508;
        advanceExtinctionPlayer(state);
      }
      assert.equal(selectExtinctionGuidance(state, pad.id), false);
    }
    assert.equal(extinctionGuidanceChoice(state), 'mission');
    assert.equal(state.armor, 37);
    state.phase = 'ended';
    assert.equal(selectExtinctionGuidance(state, 'off'), false);
    assert.equal(getExtinctionGuidance(state), null);
  });
}

test('Walking guidance connects the eleven fixed mission points from either passage and from spawn', () => {
  let total = 0;
  for (const mode of modes) {
    const state = { ...run(mode), wave: 1, t: 0, loot: [] };
    state.fieldDirective = createExtinctionFieldDirective(state, { mode, enabled: true });
    const checkGoal = target => {
      for (const start of [{ wx: 0, wy: 0 }, ...state.arena.gates]) {
        Object.assign(state, { px: start.wx, py: start.wy });
        const route = getExtinctionGuidance(state);
        assert.equal(route.id, target.id);
        checkWalk(state, route.points);
        assert.equal(route.points.at(-1), target);
      }
      total++;
    };
    if (mode === 'extraction') {
      for (let wave = 1; wave <= 3; wave++) {
        state.wave = wave;
        const beacon = { id: 'beacon-' + wave, type: 'beacon', wave,
          wx: wave === 2 ? 1.7 : -1.7, wy: 5.2 + wave * 1.35 };
        state.loot.push(beacon);
        checkGoal(beacon);
        beacon.used = true;
      }
      const exit = { type: 'field-return', wx: -6, wy: .5, id: 'airlock' };
      state.loot.push(exit);
      state.fieldOperation = { runId: state.runId, markerId: exit.id, status: 'combat' };
      assert.equal(getExtinctionGuidance(state), null);
      state.fieldOperation.status = 'return';
      checkGoal(exit);
    } else {
      for (const point of state.fieldDirective.markers) {
        if (point.opensAt) {
          state.t = point.opensAt - 1;
          assert.equal(getExtinctionGuidance(state), null);
        }
        state.t = point.opensAt;
        state.wave = point.wave || 1;
        checkGoal(point);
        point.status = 'secured';
      }
      assert.equal(getExtinctionGuidance(state), null);
    }
  }
  assert.equal(total, 11);
});

test('Completing vents out of order follows the actual interaction and its timer, then selects the next one', () => {
  const state = { ...run('infestation'), loot: [], enemies: [], t: 2400 };
  state.fieldDirective = createExtinctionFieldDirective(state, { mode: state.runMode, enabled: true });
  const third = state.fieldDirective.markers[2];
  Object.assign(state, { px: third.wx, py: third.wy });
  assert.equal(getExtinctionGuidance(state).reached, true);
  assert.equal(interactExtinctionFieldDirective(state).reason, 'started');
  for (let i = 1; i <= 120; i++) {
    state.t++;
    tickExtinctionFieldDirective(state);
    const status = getExtinctionFieldDirectiveStatus(state, 'en');
    assert.match(status.text, /^Vent 3/);
    assert.equal(status.progress, i / 120);
    assert.equal(status.completed, 0);
  }
  assert.equal(interactExtinctionFieldDirective(state).reason, 'secured');
  assert.equal(getExtinctionFieldDirectiveStatus(state).completed, 1);
  assert.notEqual(getExtinctionGuidance(state).id, third.id);
  state.fieldDirective.heroId = 'previous';
  assert.equal(getExtinctionGuidance(state), null);
});

test('Projection follows the camera, respects cover, handles blocked goals and supports a clear HUD', () => {
  const state = { ...run('extraction'), wave: 1, loot: [{ id: 'test', type: 'beacon', wave: 1, wx: 0, wy: 10 }] };
  const ctx = new Proxy({ rotations: [], fills: 0, rotate(value) { this.rotations.push(value); }, fill() { this.fills++; } },
    { get: (object, key) => object[key] ?? (() => {}) });
  const before = structuredClone(state);
  const route = getExtinctionGuidance(state);
  drawExtinctionGroundTrail(ctx, state, route, 840, 430);
  assert.ok(ctx.fills > 0);
  const radar = { x: 54, y: 80, radius: 42 };
  drawExtinctionRouteRadar(ctx, state, route, radar);
  assert.equal(ctx.rotations[0], -Math.PI / 2);
  assert.deepEqual(state, before);
  state.angle = Math.PI;
  const count = ctx.fills;
  drawExtinctionGroundTrail(ctx, state, route, 840, 430);
  assert.equal(ctx.fills, count);
  drawExtinctionRouteRadar(ctx, state, route, radar);
  assert.ok(Math.abs(ctx.rotations[1] - Math.PI / 2) < 1e-8);
  assert.deepEqual(getExtinctionWalkingRoute(state, { wx: -6, wy: 7.7 }), []);
  assert.deepEqual(getExtinctionWalkingRoute(state, { wx: 99, wy: 2 }), []);
  assert.equal(selectExtinctionGuidance(state, 'off'), true);
  assert.equal(getExtinctionGuidance(state), null);
});

test('A stalled terminal prompt recovers without another press and asks for confirmation only in reach', () => {
  const state = { ...run('last_signal'), wave: 1, loot: [] };
  state.fieldDirective = createExtinctionFieldDirective(state, { mode: state.runMode, enabled: true });
  const point = state.fieldDirective.markers[0];
  Object.assign(state, { px: point.wx, py: point.wy });
  state.enemies = [{ wx: point.wx, wy: point.wy, hp: 1 }];
  assert.equal(interactExtinctionFieldDirective(state).reason, 'contested');
  assert.match(getExtinctionFieldDirectiveStatus(state, 'en').text, /JAMMED/);
  state.enemies[0].hp = 0;
  assert.match(getExtinctionFieldDirectiveStatus(state, 'en').text, /ACTIVATE/);
  point.status = 'ready';
  state.px += 2;
  assert.match(getExtinctionFieldDirectiveStatus(state).text, /REJOINS/);
  state.px = point.wx;
  assert.match(getExtinctionFieldDirectiveStatus(state).text, /CONFIRME/);
});
