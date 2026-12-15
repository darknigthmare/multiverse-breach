import test from 'node:test';
import assert from 'node:assert/strict';
import worlds from '../src/game/originalUniversesManifest.json' with { type: 'json' };
import { EXTINCTION_OPTIONAL_TERRAINS } from '../src/game/extinctionOptionalTerrains.js';
import { createExtinctionResonance, getExtinctionCircle, getExtinctionLinkHint, tickExtinctionTerrain } from '../src/game/extinctionResonance.js';
import { EXTINCTION_ARENA, EXTINCTION_PASSAGE_TICKS, advanceExtinctionPlayer, advanceExtinctionPursuit, crossExtinctionPassage,
  getExtinctionArena, getExtinctionPassage, getExtinctionSwitch, getExtinctionTravel, getExtinctionWalkingRoute,
  hasExtinctionSight, hasExtinctionWalkPath, openExtinctionShutter, placeExtinctionEntity } from '../src/game/extinctionArena.js';
import { createExtinctionFieldDirective, getExtinctionDirectiveMarkers, getExtinctionFieldDirectiveStatus, getExtinctionHuntLock,
  getExtinctionMargin, markExtinctionHuntTarget, EXTINCTION_HUNT_MARK_TICKS, EXTINCTION_HUNT_MARK_RANGE,
  interactExtinctionFieldDirective, tickExtinctionFieldDirective } from '../src/game/extinctionFieldDirectives.js';
import { getExtinctionHazardAlert, getExtinctionRetreat } from '../src/game/extinctionHazards.js';
import { drawExtinctionGroundTrail, drawExtinctionRouteRadar, extinctionGuidanceChoice, getExtinctionGuidance, getExtinctionPassagePlans,
  selectExtinctionGuidance } from '../src/game/extinctionGuidance.js';

const modes = ['extraction', 'last_signal', 'infestation', 'hunt'];
const allTerrains = modes.flatMap(mode => [
  getExtinctionArena(mode), ...[0, 1, 2, 3].map(mask => getExtinctionArena(mode, 'switches', mask))
]);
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

const worldKeys = ['Nexus de Convergence', ...worlds.universes.map(world => world.universe)];
test('Resonance is optional, never substitutes another world and never replaces doors', () => {
  assert.equal(worldKeys.length, 21);
  for (const mode of modes) {
    assert.equal(createExtinctionResonance(getExtinctionArena(mode), 'unknown'), null);
    assert.equal(createExtinctionResonance(getExtinctionArena(mode, 'switches'), worldKeys[0]), null);
    assert.equal(getExtinctionCircle(run(mode)), null);
  }
});

for (const mode of modes) test(mode + ' · each original world keeps walkable objectives, both gates and the full air circuit', () => {
  const base = getExtinctionArena(mode);
  const before = structuredClone(base);
  const layouts = new Set();
  for (const universe of worldKeys) {
    const arena = createExtinctionResonance(base, universe);
    const state = { ...run(mode), arena };
    assert.equal(arena.universe, universe);
    assert.ok(arena.name.fr && arena.name.en);
    assert.deepEqual(arena.gates, base.gates);
    assert.deepEqual(arena.boostPads, base.boostPads);
    layouts.add(JSON.stringify(arena.obstacles.map(({ x, y, w, h }) => [x, y, w, h])));
    const directive = createExtinctionFieldDirective(state, { mode, enabled: true });
    const goals = mode === 'extraction' ? [
      { wx: -6, wy: .5 }, { wx: -1.7, wy: 6.55 }, { wx: 1.7, wy: 7.9 }, { wx: -1.7, wy: 9.25 }
    ] : directive.markers;
    const floor = reachableFloor(state);
    for (const goal of [...arena.gates, ...arena.circles, ...goals, { wx: 0, wy: 27 }]) {
      assert.deepEqual(placeExtinctionEntity(goal, arena), goal, universe);
      assert.ok(floor.some(([px, py]) => Math.hypot(px - goal.wx, py - goal.wy) < .4
        && hasExtinctionWalkPath({ ...state, px, py }, goal.wx, goal.wy)), universe);
      const route = getExtinctionWalkingRoute(state, goal);
      assert.deepEqual(route.at(-1), goal, universe);
      checkWalk(state, route);
    }
    for (const circle of arena.circles) {
      assert.ok(circle.label.fr && circle.label.en);
      // The visibly marked surface must be fully traversable.
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8;
        assert.ok(hasExtinctionWalkPath({ ...state, px: circle.wx, py: circle.wy },
          circle.wx + Math.cos(a) * circle.radius, circle.wy + Math.sin(a) * circle.radius), universe);
      }
    }
    for (const obstacle of arena.obstacles.slice(base.obstacles.length)) {
      const px = obstacle.x + obstacle.w / 2, py = obstacle.y - .45;
      const travel = getExtinctionTravel({ ...state, px, py }, 0, 3);
      assert.ok(travel.hitY && travel.y < obstacle.y, universe);
      assert.equal(hasExtinctionSight({ ...state, px, py }, { wx: px, wy: py + 3 }), false);
      const target = { ...state, px, py };
      let pursuer = { wx: px, wy: obstacle.y + obstacle.h + .45 };
      for (let tick = 0; tick < 160; tick++) {
        pursuer = advanceExtinctionPursuit(target, pursuer, .055, 0);
        assert.ok(pursuer.wx < obstacle.x || pursuer.wx > obstacle.x + obstacle.w
          || pursuer.wy < obstacle.y || pursuer.wy > obstacle.y + obstacle.h, universe);
      }
      assert.ok(Math.hypot(pursuer.wx - px, pursuer.wy - py) < .05, universe);
    }
    for (const pad of arena.boostPads) {
      Object.assign(state, { px: pad.x + pad.w / 2, py: pad.y - .55, vx: 0, vy: 0 });
      for (let i = 0; i < 42; i++) {
        state.vy = state.vy * .78 + .0508;
        advanceExtinctionPlayer(state);
      }
      assert.equal(state.jumpHeight, 0, universe);
    }
    assert.equal(state.armor, 37, universe);
    Object.assign(state, { px: arena.gates[0].wx, py: arena.gates[0].wy });
    assert.ok(crossExtinctionPassage(state));
    state.t += EXTINCTION_PASSAGE_TICKS;
    assert.ok(crossExtinctionPassage(state));
    assert.equal(state.px, arena.gates[0].wx);
  }
  assert.equal(layouts.size, worldKeys.length);
  assert.deepEqual(base, before);
});

test('Nym’s two voices affect the role timer and rift damage independently, only while grounded', () => {
  const state = run('extraction');
  state.arena = createExtinctionResonance(state.arena, 'Ilyr Concordat');
  const enter = circle => Object.assign(state, { px: circle.wx, py: circle.wy });
  const [choir, voice] = state.arena.circles;
  assert.equal(choir.call.fr, 'Chœur Nym');
  assert.equal(voice.call.en, 'Late voice');
  enter(choir);
  state.skillCooldown = 3;
  state.paused = true;
  tickExtinctionTerrain(state);
  assert.equal(state.skillCooldown, 3);
  state.paused = false;
  assert.equal(tickExtinctionTerrain(state).riftDamage, 22);
  assert.equal(state.skillCooldown, 1);
  state.t++;
  tickExtinctionTerrain(state);
  assert.equal(state.skillCooldown, 0);
  assert.equal(state.roleReadyAt, state.t);
  enter(voice);
  state.skillCooldown = 5;
  assert.equal(tickExtinctionTerrain(state).riftDamage, 11);
  assert.equal(state.skillCooldown, 4);
  state.jumpVelocity = .115;
  assert.equal(tickExtinctionTerrain(state).riftDamage, 22);
  state.jumpVelocity = 0;
  state.arena = createExtinctionResonance(EXTINCTION_ARENA, 'Nexus de Convergence');
  enter(state.arena.circles[0]);
  assert.equal(tickExtinctionTerrain(state).speed, 1.25);
  state.py = 0;
  assert.equal(tickExtinctionTerrain(state).speed, 1);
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

test('The four alternate maps change geometry even with both shutters removed', () => {
  const layouts = modes.flatMap(mode => [getExtinctionArena(mode), getExtinctionArena(mode, 'switches', 3)]);
  const signature = map => JSON.stringify(map.obstacles.map(({ x, y, w, h }) => [x, y, w, h]));
  assert.equal(new Set(layouts.map(signature)).size, 8);
  assert.equal(new Set(layouts.map(map => map.name.fr)).size, 8);
  assert.equal(getExtinctionArena('unknown', 'switches'), EXTINCTION_ARENA);
  assert.equal(getExtinctionArena('extraction', 'unknown'), EXTINCTION_ARENA);
});

for (const mode of modes) {
  for (const mask of [0, 1, 2, 3]) {
    test(mode + ' · doors ' + mask + ' · objectives, core, gates, switches and three launches stay accessible', () => {
      const arena = getExtinctionArena(mode, 'switches', mask);
      const state = { ...run(mode), arena, wave: 1, loot: [] };
      const floor = reachableFloor(state);
      const directive = createExtinctionFieldDirective(state, { mode, enabled: true });
      const goals = mode === 'extraction' ? [
        { wx: -6, wy: .5 }, { wx: -1.7, wy: 6.55 }, { wx: 1.7, wy: 7.9 }, { wx: -1.7, wy: 9.25 }
      ] : directive.markers;
      const launches = arena.boostPads.map(box => ({ wx: box.x + box.w / 2, wy: box.y - .55 }));
      for (const point of [...arena.gates, ...arena.controls, ...goals, ...launches, { wx: 0, wy: 9.5 }, { wx: 0, wy: 27 }]) {
        assert.ok(floor.some(([x, y]) => Math.hypot(x - point.wx, y - point.wy) < .4
          && hasExtinctionWalkPath({ arena, px: x, py: y }, point.wx, point.wy)), JSON.stringify(point));
        for (const from of [{ wx: 0, wy: 0 }, ...arena.gates]) {
          const walker = { ...state, px: from.wx, py: from.wy };
          const path = getExtinctionWalkingRoute(walker, point);
          assert.equal(path.at(-1), point);
          checkWalk(walker, path);
        }
      }
      for (const { wx, wy } of launches) {
        Object.assign(state, { px: wx, py: wy, vx: 0, vy: 0 });
        for (let i = 0; i < 42; i++) {
          state.vy = state.vy * .78 + .0508;
          advanceExtinctionPlayer(state);
        }
        assert.equal(state.jumpHeight, 0);
      }
      assert.equal(state.armor, 37);
      assert.deepEqual(state.clearedPads, ['west', 'east', 'bridge']);
      for (let wave = 1; wave <= 4; wave++) {
        for (const [wx, wy] of [[-2.8, 3.8 + wave * .6], [2.6, 4.8 + wave * .55]]) {
          const cache = placeExtinctionEntity({ type: 'normal', wx, wy }, arena);
          assert.equal(getExtinctionWalkingRoute(state, cache).at(-1), cache);
        }
      }
    });
  }

  for (const order of [[1, 2], [2, 1]]) {
    test(mode + ' · order ' + order.join('→') + ' · physical shortcut and sight change only on activation', () => {
      const initial = getExtinctionArena(mode, 'switches');
      const state = { ...run(mode), arena: initial, loot: [] };
      assert.equal(openExtinctionShutter(state), false);
      for (const number of order) {
        const control = state.arena.controls[number - 1];
        assert.ok(selectExtinctionGuidance(state, control.id));
        const plans = getExtinctionPassagePlans(state, 'fr');
        assert.equal(plans.length, 3);
        assert.equal(plans[0].route.id, control.id);
        checkWalk(state, plans[0].route.points);
        for (const plan of plans.slice(1)) assert.equal(plan.after.id, control.id);
        const { x, y, w, h } = control.wall;
        const dx = w < h ? .8 : 0, dy = h < w ? .8 : 0;
        const walker = { ...state, px: x + w / 2 - dx, py: y + h / 2 - dy };
        const destination = { wx: walker.px + 2 * dx, wy: walker.py + 2 * dy };
        const walk = () => getExtinctionTravel(walker, 2 * dx, 2 * dy);
        assert.ok(walk().hitX || walk().hitY);
        assert.equal(hasExtinctionSight(walker, destination), false);
        assert.ok(getExtinctionWalkingRoute(walker, destination).length > 1);
        Object.assign(state, { px: control.wx, py: control.wy });
        for (const blocked of [{ paused: true }, { phase: 'ready' }, { jumpHeight: .2 }, { jumpVelocity: .1 }, { hp: 0 }]) {
          assert.equal(openExtinctionShutter({ ...state, ...blocked }), false);
        }
        assert.equal(getExtinctionSwitch(state), control);
        assert.equal(getExtinctionGuidance(state).reached, true);
        assert.equal(openExtinctionShutter(state), true);
        assert.equal(openExtinctionShutter(state), false);
        assert.equal(selectExtinctionGuidance(state, control.id), false);
        assert.equal(extinctionGuidanceChoice(state), 'mission');
        walker.arena = state.arena;
        assert.equal(walk().hitX || walk().hitY, false);
        assert.equal(hasExtinctionSight(walker, destination), true);
        assert.deepEqual(getExtinctionWalkingRoute(walker, destination), [destination]);
      }
      assert.equal(state.arena.mask, 3);
      assert.deepEqual([state.t, state.hp, state.armor, state.clearedPads, state.loot], [70, 100, 12, [], []]);
      assert.equal(getExtinctionArena(mode, 'switches'), initial);
      assert.ok(initial.controls.every(item => !item.open));
    });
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

for (const mode of modes) {
  for (const entrance of ['A', 'B']) {
    test(mode + ' via ' + entrance + ' previews two separate walking legs, then resumes the pinned target only after crossing', () => {
      const state = { ...run(mode), enemies: [], loot: [{ id: 'cache', effect: 'heal', wx: -2.8, wy: 4.4 }] };
      assert.equal(selectExtinctionGuidance(state, 'aid'), true);
      const direct = getExtinctionGuidance(state);
      const before = structuredClone(state);
      const plans = getExtinctionPassagePlans(state, 'en');
      assert.deepEqual(plans.map(plan => plan.id), ['direct', 'gate-A', 'gate-B']);
      assert.deepEqual(state, before);
      const plan = plans.find(option => option.id === 'gate-' + entrance);
      const gate = state.arena.gates.find(g => g.id === entrance);
      const exit = state.arena.gates.find(g => g.id !== entrance);
      assert.equal(plan.route.points.at(-1), gate);
      assert.equal(plan.route.passage.to, exit);
      assert.equal(plan.after.id, direct.id);
      checkWalk(state, plan.route.points);
      checkWalk({ ...state, px: exit.wx, py: exit.wy }, plan.after.points);
      const steps = points => points.slice(1).reduce((sum, p, i) =>
        sum + Math.hypot(p.wx - points[i].wx, p.wy - points[i].wy), 0);
      assert.equal(plan.metres, steps([{ wx: 0, wy: 0 }, ...plan.route.points]) + steps([exit, ...plan.after.points]));
      assert.equal(selectExtinctionGuidance(state, plan.id), true);
      assert.deepEqual(getExtinctionGuidance(state, 'en'), plan.route);
      assert.match(getExtinctionGuidance(state, 'fr').name, /^Passage /);
      assert.equal(crossExtinctionPassage(state), false, 'a pin does not authorize travel');
      assert.equal(getExtinctionGuidance(state).reached, false);
      Object.assign(state, { px: gate.wx, py: gate.wy, jumpVelocity: .1 });
      assert.equal(getExtinctionGuidance(state).reached, false);
      assert.equal(crossExtinctionPassage(state), false);
      state.jumpVelocity = 0;
      state.gateReadyAt = state.t + 30;
      assert.equal(getExtinctionGuidance(state).reached, true);
      assert.equal(getExtinctionGuidance(state).passage.ticks, 30);
      assert.equal(crossExtinctionPassage(state), false);
      assert.equal(state.guideGateId, gate.id);
      state.t += 30;
      assert.equal(crossExtinctionPassage(state), true);
      assert.deepEqual(getExtinctionGuidance(state, 'en'), plan.after);
      assert.equal(getExtinctionPassagePlans(state)[1].route.passage.ticks, EXTINCTION_PASSAGE_TICKS);
      assert.equal(state.guideGateId, null);
      assert.equal(state.loot[0].used, undefined);
      assert.deepEqual([state.hp, state.armor, state.clearedPads], [100, 12, []]);
    });
  }
}

test('Remote exit warnings match the active gate and update without reselecting a route', () => {
  const state = { ...run('hunt'), zone: .22, loot: [] };
  const [a, b] = state.arena.gates;
  const preview = () => getExtinctionPassagePlans(state)[1].route;
  assert.equal(getExtinctionPassage(state), null);
  assert.equal(preview().passage.risk, 'margin');
  assert.equal(selectExtinctionGuidance(state, 'gate-A'), true);
  state.glitchZones = [{ ...b, timer: 4, r: 2 }];
  const danger = getExtinctionGuidance(state);
  assert.equal(danger.passage.risk, 'rift');
  assert.equal(danger.color, preview().color);
  state.zone = 1;
  state.glitchZones[0].timer = 0;
  state.enemies = [{ ...b, hp: 100 }];
  assert.equal(getExtinctionGuidance(state).passage.risk, 'hostile');
  Object.assign(state, { px: a.wx, py: a.wy });
  assert.deepEqual(getExtinctionGuidance(state).passage, getExtinctionPassage(state, getExtinctionMargin(state)));
  state.enemies[0].hp = 0;
  assert.equal(getExtinctionGuidance(state).passage.risk, null);
  assert.notEqual(getExtinctionGuidance(state).color, danger.color);
});

test('Direct, off and new targets clear the stopover without entering it', () => {
  const state = { ...run('extraction'), loot: [], wave: 1 };
  assert.equal(selectExtinctionGuidance(state, 'gate-X'), false);
  assert.equal(selectExtinctionGuidance(state, 'gate-B'), true);
  assert.equal(selectExtinctionGuidance(state, 'direct'), true);
  assert.equal(getExtinctionGuidance(state), null);
  assert.equal(selectExtinctionGuidance(state, 'gate-B'), true);
  assert.equal(selectExtinctionGuidance(state, 'west'), true);
  assert.equal(getExtinctionGuidance(state).id, 'west');
  assert.equal(selectExtinctionGuidance(state, 'gate-A'), true);
  assert.equal(selectExtinctionGuidance(state, 'off'), true);
  assert.deepEqual(getExtinctionPassagePlans(state), []);
  assert.equal(selectExtinctionGuidance(state, 'gate-B'), false);
  assert.equal(getExtinctionGuidance(state), null);
  state.phase = 'ended';
  assert.equal(selectExtinctionGuidance(state, 'gate-B'), false);
  assert.deepEqual(getExtinctionPassagePlans(state), []);
  assert.deepEqual([state.px, state.py, state.t], [0, 0, 70]);
});

test('The preview shows the actual nearest active vent from the exit and ignores secured ones', () => {
  const state = { ...run('infestation'), loot: [], enemies: [], t: 2400 };
  state.fieldDirective = createExtinctionFieldDirective(state, { mode: state.runMode, enabled: true });
  const plans = getExtinctionPassagePlans(state, 'fr');
  assert.equal(plans[0].route.name, 'Évent 1');
  assert.equal(plans[1].after.name, 'Évent 3');
  state.fieldDirective.markers[2].status = 'secured';
  assert.notEqual(getExtinctionPassagePlans(state, 'en')[1].after.name, 'Vent 3');
});

function huntState() {
  const state = { ...run('hunt'), enemies: [], loot: [] };
  state.fieldDirective = createExtinctionFieldDirective(state, { enabled: true, mode: 'hunt' });
  return state;
}

const champion = (wx, wy) => ({ wx, wy, id: 'core', kind: 'Champion de Trame', hp: 100 });

for (const arena of allTerrains.filter(map => map.id === 'hunt')) test(
  'Hunt · ' + (arena.mask ?? 'classic') + ' · marking point from spawn, both gates and the north end with a wall-hugging core', t => {
  const state = { ...huntState(), arena };
  let checked = 0, detours = 0;
  for (const start of [{ wx: 0, wy: 0 }, ...arena.gates, { wx: 0, wy: 27 }]) {
    state.px = start.wx;
    state.py = start.wy;
    for (let x = arena.minX; x <= arena.maxX; x += .5) {
      for (let y = -1; y <= arena.maxY; y += .5) {
        const boss = placeExtinctionEntity(champion(x, y), arena);
        state.enemies = [boss];
        if (boss.wx === state.px && boss.wy === state.py) {
          assert.equal(getExtinctionHuntLock(state).cue, 'overlap');
          assert.equal(getExtinctionGuidance(state), null);
          continue;
        }
        const route = getExtinctionGuidance(state);
        assert.equal(route.id, 'hunt-core');
        checkWalk(state, route.points);
        const end = route.points.at(-1);
        const gap = Math.hypot(boss.wx - end.wx, boss.wy - end.wy);
        assert.ok(gap > 0 && gap <= EXTINCTION_HUNT_MARK_RANGE);
        const aligned = { ...state, px: end.wx, py: end.wy, angle: Math.atan2(boss.wx - end.wx, boss.wy - end.wy),
          fieldDirective: { ...state.fieldDirective } };
        assert.equal(getExtinctionHuntLock(aligned).cue, 'ready');
        assert.equal(markExtinctionHuntTarget(aligned).activated, true);
        assert.equal(state.fieldDirective.marks, 0);
        if (route.points.length > 1) detours++;
        checked++;
      }
    }
  }
  assert.ok(detours > 0);
  t.diagnostic(checked + ' non-overlapping start/core checks, ' + detours + ' multi-segment routes');
});

test('Hunt follows a moving core, shares the turn cue with the button, suspends while marked and respects disabled guidance', () => {
  const state = huntState();
  const status = () => getExtinctionFieldDirectiveStatus(state);
  const guide = () => getExtinctionGuidance(state);
  assert.equal(guide(), null);
  state.enemies = [champion(0, 20)];
  assert.equal(status().markCue, 'far');
  assert.equal(status().canMark, false);
  const before = structuredClone(state);
  for (const plan of getExtinctionPassagePlans(state).slice(1)) {
    assert.equal(plan.after.id, 'hunt-core');
    const { wx, wy } = plan.route.passage.to;
    checkWalk({ ...state, px: wx, py: wy }, plan.after.points);
  }
  assert.deepEqual(state, before);
  state.enemies[0] = champion(0, 9.5);
  for (const plan of getExtinctionPassagePlans(state).slice(1)) {
    const gate = plan.route.points.at(-1);
    const crossing = { ...state, px: gate.wx, py: gate.wy };
    assert.equal(crossExtinctionPassage(crossing), true);
    assert.deepEqual(plan.after, getExtinctionGuidance(crossing));
  }
  Object.assign(state.enemies[0], { wx: 5, wy: 10 });
  assert.equal(status().markCue, 'blocked');
  assert.equal(guide().reached, false);
  state.enemies[0].wx = -4;
  state.enemies[0].wy = 4;
  assert.equal(guide().reached, true);
  assert.equal(status().markCue, 'left');
  const ctx = new Proxy({ rotations: [], rotate(n) { this.rotations.push(n); } },
    { get: (object, key) => object[key] ?? (() => {}) });
  const draw = () => drawExtinctionRouteRadar(ctx, state, guide(), { x: 38, y: 40, radius: 28 });
  draw();
  assert.ok(ctx.rotations[0] < -Math.PI / 2);
  state.enemies[0].wx = 4;
  assert.equal(status().markCue, 'right');
  assert.equal(markExtinctionHuntTarget(state).reason, 'aim_required');
  state.angle = Math.PI / 4;
  assert.equal(status().canMark, true);
  assert.equal(guide().aligned, true);
  draw();
  assert.equal(ctx.rotations.length, 1, 'a ready ring needs no turn arrow');
  assert.equal(markExtinctionHuntTarget(state).activated, true);
  assert.equal(guide(), null);
  assert.equal(status().markCue, 'marked');
  state.paused = true;
  state.t++;
  tickExtinctionFieldDirective(state);
  assert.equal(state.fieldDirective.markTicks, EXTINCTION_HUNT_MARK_TICKS);
  state.paused = false;
  for (let tick = 0; tick < EXTINCTION_HUNT_MARK_TICKS; tick++) {
    state.t++;
    tickExtinctionFieldDirective(state);
  }
  assert.equal(guide().aligned, true);
  assert.equal(selectExtinctionGuidance(state, 'off'), true);
  assert.equal(guide(), null);
  assert.equal(selectExtinctionGuidance(state, 'mission'), true);
  state.fieldDirective.heroId = 'stale';
  assert.equal(guide(), null);
  assert.equal(getExtinctionHuntLock(state), null);
});

test('Retreat points to the first reachable turn toward the safe circle on every walkable half-metre grid point', t => {
  let routed = 0, straight = 0;
  for (const arena of allTerrains) {
    const state = { ...run(arena.id), arena, loot: [], angle: .65, zone: .22 };
    for (const [px, py] of reachableFloor(state)) {
      Object.assign(state, { px, py });
      const margin = getExtinctionMargin(state);
      if (!margin.gap) {
        assert.equal(getExtinctionRetreat(state, margin), null);
        continue;
      }
      const scale = margin.gap / (margin.gap + margin.nearest.r);
      const direct = hasExtinctionWalkPath(state, px + (margin.nearest.wx - px) * scale,
        py + (margin.nearest.wy - py) * scale);
      if (direct) straight++;
      const route = getExtinctionRetreat(state, margin);
      assert.ok(route?.points.length);
      checkWalk(state, route.points);
      const end = route.points.at(-1);
      assert.equal(getExtinctionMargin({ ...state, px: end.wx, py: end.wy }).damage, 0);
      const next = route.points[0], alert = getExtinctionHazardAlert(state, margin, 'en');
      assert.equal(alert.angle, Math.atan2(next.wx - px, next.wy - py) - state.angle);
      assert.equal(alert.label, 'MARGIN · ' + Math.ceil(route.metres) + ' m');
      routed++;
    }
  }
  assert.ok(routed > straight);
  t.diagnostic(straight + '/' + routed + ' unobstructed straight approaches, ' + routed + ' verified walks to shelter');
});

test('Dynamic retreat can be followed with the movement engine as active terminals and vents add shelter', t => {
  let rescued = 0, outsideCore = 0;
  for (const arena of allTerrains) {
    const mode = arena.id;
    for (let x = -7; x <= 7; x++) for (let y = -1; y <= 28; y++) {
      const state = { ...run(mode), arena, loot: [], px: x, py: y, wave: 4, t: 4900, zone: .22 };
      state.fieldDirective = createExtinctionFieldDirective(state, { enabled: true, mode });
      if (!hasExtinctionWalkPath(state, x, y) || !getExtinctionMargin(state).gap) continue;
      for (let i = 0; i < 160; i++) {
        const margin = getExtinctionMargin(state);
        if (!margin.gap) break;
        const point = getExtinctionRetreat(state, margin).points[0];
        const dx = point.wx - state.px, dy = point.wy - state.py;
        // Prescribe velocity only. Re-read guidance after each real step,
        // including any automatic pad launches, rail crossings and landings.
        const step = Math.min(1, .2 / Math.hypot(dx, dy));
        state.vx = dx * step;
        state.vy = dy * step;
        advanceExtinctionPlayer(state);
      }
      const refuge = getExtinctionMargin(state);
      assert.equal(refuge.damage, 0, JSON.stringify([mode, arena.mask, x, y]));
      if (refuge.nearest !== refuge.areas[0]) outsideCore++;
      rescued++;
    }
  }
  assert.ok(outsideCore > 0);
  t.diagnostic(rescued + ' approaches using real movement, including ' + outsideCore + ' to temporary shelters');
});


for (const mode of modes) test(mode + ' · optional worlds have playable paths before and after their two-ring shortcut', () => {
  const layouts = new Set();
  assert.equal([...EXTINCTION_OPTIONAL_TERRAINS.values()].filter(x => !x.reverseReward).length, 40);
  assert.equal(EXTINCTION_OPTIONAL_TERRAINS.size, 86);
  for (const [universe] of EXTINCTION_OPTIONAL_TERRAINS) {
    const preview = createExtinctionResonance(getExtinctionArena(mode), universe);
    const state = { ...run(mode), arena: preview, maxHp: 140, loot: [], enemies: [], lang: 'en' };
    assert.ok(preview.name.fr && preview.name.en && preview.link.benefit.fr && preview.link.benefit.en);
    layouts.add(JSON.stringify(preview.obstacles.map(({ x, y, w, h }) => [x, y, w, h])));
    const [first, second] = preview.circles;
    const { wall, reward } = preview.link;
    const markers = mode === 'extraction' ? [
      { wx: -6, wy: .5 }, { wx: -1.7, wy: 6.55 }, { wx: 1.7, wy: 7.9 }, { wx: -1.7, wy: 9.25 }
    ] : createExtinctionFieldDirective(state, { mode, enabled: true }).markers;
    const checkPath = () => {
      const origin = { ...state, px: 0, py: 0 };
      const floor = reachableFloor(origin);
      for (const target of [...preview.gates, first, second, ...markers, { wx: 0, wy: 27 }]) {
        assert.deepEqual(placeExtinctionEntity(target, state.arena), target, universe);
        const route = getExtinctionWalkingRoute(origin, target);
        assert.deepEqual(route.at(-1), target, universe);
        checkWalk(origin, route);
        assert.ok(floor.some(([px, py]) => Math.hypot(px - target.wx, py - target.wy) < .4
          && hasExtinctionWalkPath({ ...origin, px, py }, target.wx, target.wy)), universe);
      }
      const flight = { ...origin, clearedPads: [], armor: 0 };
      for (const pad of preview.boostPads) {
        Object.assign(flight, { px: pad.x + pad.w / 2, py: pad.y - .55, vx: 0, vy: 0 });
        for (let i = 0; i < 42; i++) {
          flight.vy = flight.vy * .78 + .0508;
          advanceExtinctionPlayer(flight);
        }
        assert.equal(flight.jumpHeight, 0);
      }
      assert.equal(flight.armor, 25, universe);
      for (const gate of preview.gates) {
        assert.equal(crossExtinctionPassage({ ...origin, px: gate.wx, py: gate.wy }), true, universe);
      }
    };
    checkPath();
    for (const c of preview.circles) {
      assert.ok(c.call.fr && c.call.en && c.label.fr && c.label.en);
      for (let i = 0; i < 24; i++) {
        const angle = i * Math.PI / 12;
        assert.ok(hasExtinctionWalkPath({ ...state, px: c.wx, py: c.wy },
          c.wx + Math.cos(angle) * c.radius, c.wy + Math.sin(angle) * c.radius), universe);
      }
    }
    const blocked = () => getExtinctionTravel({ ...state, px: wall.x + wall.w / 2, py: wall.y - .4 }, 0, wall.h + .8).hitY;
    assert.equal(blocked(), true, universe);
    assert.equal(selectExtinctionGuidance(state, 'link'), true);
    const enter = circle => {
      Object.assign(state, { px: circle.wx, py: circle.wy, t: state.t + 1 });
      tickExtinctionTerrain(state);
    };
    if (!preview.link.reverseReward) {
      assert.equal(selectExtinctionGuidance(state, 'link-reverse'), false);
      enter(second);
    }
    assert.equal(getExtinctionGuidance(state).id, 'link-1');
    assert.ok(getExtinctionLinkHint(state, 'fr').includes(first.call.fr));
    state.paused = true;
    enter(first);
    assert.ok(!state.linkArmed);
    state.paused = false;
    state.jumpHeight = .4;
    enter(first);
    assert.ok(!state.linkArmed);
    state.jumpHeight = 0;
    enter(first);
    assert.equal(state.arena.link.open, false);
    assert.equal(getExtinctionGuidance(state).id, 'link-2');
    assert.ok(getExtinctionLinkHint(state, 'en').includes(second.call.en));
    checkWalk(state, getExtinctionGuidance(state).points);
    enter(second);
    assert.equal(state.arena.link.open, true);
    assert.equal(preview.link.open, false);
    assert.equal(blocked(), false, universe);
    assert.equal(state.routeChoice, 'mission');
    assert.equal(selectExtinctionGuidance(state, 'link'), false);
    const rewardState = () => [state.armor, state.scan, state.sprintUntil, state.hp, state.riftGuardUntil, state.roleReadyAt];
    const before = rewardState();
    assert.equal(state.armor, reward === 'armor' ? 27 : 12);
    if (reward === 'scan') assert.equal(state.scan, 300);
    if (reward === 'sprint') assert.equal(state.sprintUntil, state.t + 240);
    enter(first);
    enter(second);
    assert.deepEqual(rewardState(), before);
    checkPath();
  }
  assert.equal(layouts.size, EXTINCTION_OPTIONAL_TERRAINS.size);
});

test('A/B recharge expires on an active tick and never moves the player or extends a ready gate', () => {
  const state = run('extraction');
  state.arena = createExtinctionResonance(state.arena, 'Méridien Creux');
  const entry = state.arena.circles.find(c => c.effect === 'gate');
  Object.assign(state, { px: entry.wx, py: entry.wy, gateReadyAt: state.t + 5 });
  tickExtinctionTerrain(state);
  assert.equal(state.gateReadyAt, state.t + 2);
  state.t++;
  tickExtinctionTerrain(state);
  assert.equal(state.gateReadyAt, state.t);
  state.t++;
  tickExtinctionTerrain(state);
  assert.ok(state.gateReadyAt < state.t);
  assert.equal(state.px, entry.wx);
});

// Follow every leg through the same wall collision and ring checks used in play.
// Looking at a route does not spend the choice. Only the first landing commits it.
function walkLink(state, number) {
  let openedAt;
  const route = getExtinctionGuidance(state);
  assert.equal(route.id, 'link-' + number);
  checkWalk(state, route.points);
  for (const point of route.points) {
    const dx = point.wx - state.px, dy = point.wy - state.py;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / .14));
    for (let n = 0; n < steps; n++) {
      const travel = getExtinctionTravel(state, dx / steps, dy / steps);
      state.px = travel.x;
      state.py = travel.y;
      state.t++;
      tickExtinctionTerrain(state);
      if (state.arena.link.open) openedAt ??= state.t;
    }
  }
  assert.equal(getExtinctionCircle(state)?.number, number, state.arena.universe);
  return openedAt;
}

for (const mode of modes) test(mode + ' · both relay directions are walkable and grant only the chosen benefit', () => {
  const rewards = new Set();
  for (const [universe, site] of EXTINCTION_OPTIONAL_TERRAINS) {
    if (!site.reverseReward) continue;
    const arena = createExtinctionResonance(getExtinctionArena(mode), universe);
    assert.notEqual(site.reverseReward, site.reward);
    for (const lang of ['fr', 'en']) assert.ok(arena.link.reverseBenefit[lang]);
    for (const reverse of [false, true]) {
      const state = { ...run(mode), arena, loot: [], enemies: [], lang: 'fr', maxHp: 110, skillCooldown: 900, gateReadyAt: 900 };
      const start = reverse ? 2 : 1, finish = 3 - start;
      const pin = reverse ? 'link-reverse' : 'link';
      assert.ok(selectExtinctionGuidance(state, pin));
      assert.equal(extinctionGuidanceChoice(state), pin);
      assert.equal(getExtinctionPassagePlans(state)[0].route.id, 'link-' + start);
      assert.ok(!state.linkArmed);
      walkLink(state, start);
      assert.ok(state.linkArmed && !state.arena.link.open);
      assert.equal(state.linkReverse, reverse);
      assert.equal(selectExtinctionGuidance(state, 'link-reverse'), false);
      assert.ok(getExtinctionLinkHint(state, 'en').includes(arena.circles[finish - 1].call.en));
      const openedAt = walkLink(state, finish);
      const reward = reverse ? site.reverseReward : site.reward;
      rewards.add(reward);
      assert.equal(state.arena.link.reward, reward);
      assert.ok(state.arena.link.open && !arena.link.open);
      assert.equal(state.routeChoice, 'mission');
      assert.equal(state.hp, reward === 'heal' ? 110 : 100);
      assert.equal(state.armor, reward === 'armor' ? 27 : reward === 'heal' ? 19 : 12);
      assert.equal(!!state.scan, reward === 'scan');
      assert.equal(!!state.sprintUntil, reward === 'sprint');
      assert.equal(state.skillCooldown === 0 && state.gateReadyAt <= state.t, reward === 'refresh');
      assert.equal(tickExtinctionTerrain(state).riftDamage === 0, reward === 'cleanse');
      const duration = { cleanse: 360, sprint: 240, scan: 300 }[reward] || 0;
      assert.equal(state.arena.link.expires, openedAt + duration);
      if (duration) {
        const beforeExpiry = { ...state, t: state.arena.link.expires - 1 };
        assert.match(getExtinctionLinkHint(beforeExpiry, 'fr'), /1 s$/);
        assert.equal(getExtinctionLinkHint({ ...beforeExpiry, t: beforeExpiry.t + 1 }, 'en'), 'Shortcut open');
      }
      if (reward === 'cleanse') {
        assert.match(getExtinctionLinkHint(state, 'en'), /Rift shield/);
        state.t = state.riftGuardUntil;
        assert.ok(tickExtinctionTerrain(state).riftDamage > 0);
      }
    }
  }
  assert.deepEqual(rewards, new Set(['heal', 'armor', 'refresh', 'cleanse', 'scan', 'sprint']));
});

test('a different first landing overrides a planned direction and respects unrelated pins', () => {
  const arena = createExtinctionResonance(getExtinctionArena('hunt'), 'Vocaloid');
  for (const routeChoice of ['off', 'mission', 'link-reverse']) {
    const state = { ...run('hunt'), arena, routeChoice, lang: 'en' };
    const [first, second] = arena.circles;
    Object.assign(state, { px: first.wx, py: first.wy });
    tickExtinctionTerrain(state);
    assert.equal(state.linkReverse, false);
    if (routeChoice === 'link-reverse') assert.equal(getExtinctionGuidance(state).id, 'link-2');
    Object.assign(state, { px: second.wx, py: second.wy });
    tickExtinctionTerrain(state);
    assert.equal(state.arena.link.reward, 'refresh');
    assert.equal(state.routeChoice, routeChoice === 'off' ? 'off' : 'mission');
  }
});
