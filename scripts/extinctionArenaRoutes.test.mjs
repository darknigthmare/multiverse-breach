import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA, EXTINCTION_PASSAGE_TICKS, advanceExtinctionPlayer, crossExtinctionPassage,
  getExtinctionArena, getExtinctionPassage, hasExtinctionWalkPath, placeExtinctionEntity } from '../src/game/extinctionArena.js';
import { createExtinctionFieldDirective, getExtinctionDirectiveMarkers, getExtinctionMargin } from '../src/game/extinctionFieldDirectives.js';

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
