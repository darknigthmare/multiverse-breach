import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { getCustomCityCore, MOSAIC_DISTRICT_SIZE } from '../src/game/mosaicCustomCores.js';
import { getCityStory } from '../src/game/mosaicCityStories.js';
import { STREET_ROUTES } from '../src/game/mosaicStreetRoutes.js';
import { getExtinctionArena, advanceExtinctionPlayer, advanceExtinctionPursuit, crossExtinctionPassage, getExtinctionWalkingRoute,
  hasExtinctionSight, hasExtinctionWalkPath, jumpExtinction, placeExtinctionEntity } from '../src/game/extinctionArena.js';
import { createExtinctionResonance, getExtinctionCircle, getExtinctionLinkTarget,
  getExtinctionLinkHint, tickExtinctionTerrain } from '../src/game/extinctionResonance.js';
import { createExtinctionFieldDirective } from '../src/game/extinctionFieldDirectives.js';
import { getExtinctionGuidance, selectExtinctionGuidance } from '../src/game/extinctionGuidance.js';

const worlds = Object.keys(interiorPlans);
const modes = ['extraction', 'last_signal', 'infestation', 'hunt'];
const run = arena => ({
  phase: 'running', arena, runMode: arena.id, heroId: 'player_anchor', runId: 'district', lang: 'fr',
  hp: 80, maxHp: 120, armor: 0, t: 0, px: 0, py: 0, vx: 0, vy: 0, angle: 0,
  jumpHeight: 0, jumpVelocity: 0, clearedPads: [], loot: [], enemies: [], skillCooldown: 3000, gateReadyAt: 3000
});
const localized = pair => assert.ok(pair.fr?.trim() && pair.en?.trim());

function checkAccess(arena) {
  const state = run(arena);
  const markers = arena.id === 'extraction'
    ? [{ wx: -6, wy: .5 }, { wx: -1.7, wy: 6.55 }, { wx: 1.7, wy: 7.9 }, { wx: -1.7, wy: 9.25 }]
    : createExtinctionFieldDirective(state, { mode: arena.id, enabled: true }).markers;
  for (const goal of [...arena.gates, ...markers, ...arena.circles, { wx: 0, wy: 27 }]) {
    const route = getExtinctionWalkingRoute(state, goal);
    assert.deepEqual(route.at(-1), goal, arena.universe);
    const walker = { ...state };
    for (const { wx, wy } of route) {
      assert.ok(hasExtinctionWalkPath(walker, wx, wy), arena.universe);
      walker.px = wx;
      walker.py = wy;
    }
  }
  for (const gate of arena.gates) {
    assert.ok(crossExtinctionPassage({ ...state, gateReadyAt: 0, px: gate.wx, py: gate.wy }));
  }
  // With the ordinary approach speed, all three actual pads still launch,
  // clear their rails and grant the circuit bonus once.
  for (const pad of arena.boostPads) {
    Object.assign(state, { px: pad.x + pad.w / 2, py: pad.y - .55, vx: 0, vy: 0 });
    for (let k = 0; k < 42; k++) {
      state.vy = state.vy * .78 + .0508;
      advanceExtinctionPlayer(state);
    }
    assert.equal(state.jumpHeight, 0, arena.universe);
  }
  assert.equal(state.armor, 25, arena.universe);
}

function tick(state) {
  state.t++;
  tickExtinctionTerrain(state);
}

// Follow the HUD's individual waypoints. Prescribe only velocity, never a
// new position, role, damage or pickup. No jump assistance on walking legs.
function walk(state, end) {
  const guidance = getExtinctionGuidance(state);
  assert.equal(guidance?.id, 'link-' + end.number, state.arena.universe);
  for (const point of guidance.points) {
    // Re-aim after each step. An axis can slide along the face of a
    // corner for one tick before clearing it on the next step.
    for (let k = 0; k < 100; k++) {
      const dx = point.wx - state.px, dy = point.wy - state.py;
      const distance = Math.hypot(dx, dy);
      if (distance < .001) break;
      const scale = Math.min(1, .16 / distance);
      state.vx = dx * scale;
      state.vy = dy * scale;
      advanceExtinctionPlayer(state);
      tick(state);
    }
    assert.ok(Math.hypot(state.px - point.wx, state.py - point.wy) < .001, state.arena.universe);
  }
  assert.equal(getExtinctionCircle(state), end, state.arena.universe);
  state.vx = state.vy = 0;
}

function deliver(arena, reverse) {
  const state = run(arena);
  const [start, finish] = reverse ? [...arena.circles].reverse() : arena.circles;
  const mode = arena.district.mode;
  assert.ok(selectExtinctionGuidance(state, reverse ? 'link-reverse' : 'link'));
  walk(state, start);
  assert.ok(state.linkArmed && !state.arena.link.open);
  assert.equal(state.linkReverse, reverse);
  assert.equal(getExtinctionLinkTarget(state), finish);
  for (const lang of ['fr', 'en']) assert.ok(getExtinctionLinkHint(state, lang).includes(String(finish.number)));
  if (mode === 'ascent') {
    assert.ok(jumpExtinction(state));
    for (let i = 0; i < 36; i++) {
      advanceExtinctionPlayer(state);
      tick(state);
    }
    assert.ok(state.delivery.jumped && !state.jumpHeight);
  }
  walk(state, finish);
  if (mode === 'signal') {
    assert.ok(!state.arena.link.open && state.delivery.returning);
    walk(state, start);
  }
  if (mode === 'duel') state.angle = Math.atan2(start.wx - state.px, start.wy - state.py);
  for (let i = 0; i < 210 && !state.arena.link.open; i++) tick(state);
  const expected = reverse ? arena.link.reverseReward : arena.link.reward;
  assert.equal(state.arena.link.open, true, arena.universe + ' · ' + mode);
  assert.equal(state.arena.link.reward, expected);
  assert.ok(!arena.link.open && !state.arena.obstacles.includes(arena.link.wall));
  assert.equal(state.routeChoice, 'mission');
  assert.equal(state.armor, expected === 'armor' ? 15 : 0);
  assert.equal(state.hp, expected === 'heal' ? 104 : 80);
  assert.equal(Boolean(state.scan), expected === 'scan');
  assert.equal(Boolean(state.sprintUntil), expected === 'sprint');
  assert.equal(Boolean(state.riftGuardUntil), expected === 'cleanse');
  assert.equal(state.skillCooldown === 0 && state.gateReadyAt <= state.t, expected === 'refresh');
  const snapshot = [state.armor, state.hp, state.arena.link.expires];
  for (let i = 0; i < 120; i++) tick(state);
  assert.deepEqual([state.armor, state.hp, state.arena.link.expires], snapshot);
  return state.arena;
}

for (const mode of modes) test(mode + ' · 525 routes and both choices on all 418 district deliveries', t => {
  const base = getExtinctionArena(mode);
  const original = structuredClone(base);
  const layouts = new Set(), tasks = {}, names = new Set();
  for (const universe of worlds) {
    const arena = createExtinctionResonance(base, universe);
    assert.equal(arena.universe, universe);
    localized(arena.name);
    checkAccess(arena);
    if (!arena.district) continue;
    const { district, circles, link, obstacles } = arena;
    const source = { universe, ...MOSAIC_DISTRICT_SIZE };
    const plan = getCustomCityCore(source).plan(source);
    assert.deepEqual([district.blocks, district.exits, district.quays], STREET_ROUTES[universe].slice(0, 3));
    assert.equal(district.mode, interiorPlans[universe][1]);
    assert.equal(district.story.fr, getCityStory(universe).fr);
    for (const pair of [district.room, district.title, district.rule, district.story, link.benefit, link.reverseBenefit]) localized(pair);
    assert.notEqual(link.reward, link.reverseReward);
    assert.equal(new Set(circles.map(c => c.effect)).size, 2);
    for (const [i, c] of circles.entries()) {
      localized(c.label);
      assert.deepEqual(c.call, { fr: plan.sites[i].fr, en: plan.sites[i].en });
      for (let k = 0; k < 32; k++) {
        const a = k * Math.PI / 16;
        assert.ok(hasExtinctionWalkPath({ ...run(arena), px: c.wx, py: c.wy },
          c.wx + c.radius * Math.cos(a), c.wy + c.radius * Math.sin(a)), universe);
      }
    }
    for (const [i, b] of obstacles.entries()) {
      for (const c of obstacles.slice(0, i)) {
        assert.ok(b.x + b.w + .44 <= c.x || c.x + c.w + .44 <= b.x
          || b.y + b.h + .44 <= c.y || c.y + c.h + .44 <= b.y, universe + ' · ' + b.id + '/' + c.id);
      }
      if (i < base.obstacles.length) continue;
      const loot = placeExtinctionEntity({ type: 'normal', wx: b.x + b.w / 2, wy: b.y + b.h / 2 }, arena);
      assert.ok(getExtinctionWalkingRoute(run(arena), loot).length, universe);
    }
    const { x, y, w, h } = link.wall;
    const before = { ...run(arena), px: x + w / 2, py: y - .4 };
    const after = { wx: before.px, wy: y + h + .4 };
    assert.ok(!hasExtinctionSight(before, after) && !hasExtinctionWalkPath(before, after.wx, after.wy));
    const opened = deliver(arena, false);
    const clear = { ...before, arena: opened };
    assert.ok(hasExtinctionSight(clear, after) && hasExtinctionWalkPath(clear, after.wx, after.wy));
    checkAccess(opened);
    deliver(arena, true);
    tasks[district.mode] = (tasks[district.mode] || 0) + 1;
    names.add(arena.name.fr);
    layouts.add(JSON.stringify(obstacles.map(b => [b.x, b.y, b.w, b.h, b.height])));
  }
  assert.deepEqual(base, original);
  assert.equal(worlds.length, 525);
  assert.equal(names.size, 418);
  assert.equal(layouts.size, 418);
  assert.equal(Object.keys(tasks).length, 9);
  t.diagnostic(JSON.stringify(tasks));
});

function setup(mode) {
  const base = getExtinctionArena('extraction');
  const arena = worlds.filter(u => interiorPlans[u][1] === mode)
    .map(u => createExtinctionResonance(base, u)).find(a => a.district);
  const state = run(arena);
  selectExtinctionGuidance(state, 'link-reverse');
  walk(state, arena.circles[1]);
  return state;
}

test('A lost crate or missed deadline allows a fresh choice, without claiming either reward', () => {
  for (const cause of ['jump', 'gate', 'outage']) {
    const state = setup(cause === 'outage' ? 'outage' : 'freight');
    if (cause === 'jump') assert.ok(jumpExtinction(state));
    if (cause === 'gate') {
      const { wx, wy } = state.arena.gates[0];
      Object.assign(state, { px: wx, py: wy, gateReadyAt: 0 });
      assert.ok(crossExtinctionPassage(state));
    }
    if (cause === 'outage') state.t = state.delivery.start + state.arena.district.seconds * 60;
    tick(state);
    assert.ok(!state.linkArmed && !state.delivery && !state.arena.link.open);
    assert.equal(state.routeChoice, 'link-reverse');
    assert.ok(selectExtinctionGuidance(state, 'link'));
    assert.equal(state.armor, 0);
    assert.equal(state.hp, 80);
  }
});

test('Interrupted holds, a missed jump, low speed and a wrong facing do not open a seal', () => {
  for (const mode of ['defense', 'stealth', 'ascent', 'duel', 'glide', 'surge']) {
    const state = setup(mode);
    const target = getExtinctionLinkTarget(state);
    const start = state.arena.circles[1];
    const arrive = () => Object.assign(state, { px: target.wx, py: target.wy, vx: 0, vy: 0 });
    arrive();
    state.angle = Math.atan2(target.wx - start.wx, target.wy - start.wy);
    if (mode === 'surge') state.t = 70;
    tick(state);
    assert.ok(!state.arena.link.open, mode);
    if (!['defense', 'stealth'].includes(mode)) continue;
    assert.equal(state.delivery.held, 1);
    tickExtinctionTerrain(state);
    assert.equal(state.delivery.held, 1);
    state.paused = true;
    tick(state);
    assert.equal(state.delivery.held, 1);
    state.paused = false;
    if (mode === 'stealth') state.muzzle = 2;
    else state.px = 0;
    tick(state);
    assert.equal(state.delivery.held, 0);
    arrive();
    state.muzzle = 0;
    for (let i = 1; i < (mode === 'defense' ? 60 : 30); i++) tick(state);
    assert.ok(!state.arena.link.open);
    tick(state);
    assert.ok(state.arena.link.open);
  }
});

// Test the first-wave formation separately from the player's route. Fix the
// pursuit speed and suppress orbit, shooting and damage to isolate navigation.
test('all eight opening positions can engage a stationary player in every world and mode', t => {
  let total = 0, hidden = 0;
  for (const mode of modes) for (const universe of worlds) {
    const arena = createExtinctionResonance(getExtinctionArena(mode), universe);
    const state = run(arena);
    for (let i = 0; i < 8; i++) {
      let enemy = placeExtinctionEntity({
        wx: (i - 4) * 1.25 + Math.sin(i * 1.7) * .65, wy: 4.2 + (i % 5) * 2.15 + .35
      }, arena);
      if (!hasExtinctionSight(state, enemy)) hidden++;
      for (let k = 0; k < 1000 && Math.hypot(enemy.wx, enemy.wy) > 1; k++) {
        enemy = advanceExtinctionPursuit(state, enemy, .04, 0);
      }
      assert.ok(Math.hypot(enemy.wx, enemy.wy) <= 1, mode + ' · ' + universe + ' · ' + i);
      total++;
    }
  }
  assert.equal(total, 16800);
  assert.ok(hidden > 0);
  t.diagnostic(total + ' pursuits including ' + hidden + ' without initial line of sight');
});
