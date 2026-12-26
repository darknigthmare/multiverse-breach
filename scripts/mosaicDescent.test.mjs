import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { descentRoute } from './fixtures/descentRoute.mjs';
import { findGuardianRoute } from './fixtures/mosaicGuardianRoute.mjs';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import {
  advanceMosaicPlayer, getMosaicSceneObstacles, isMosaicPositionBlocked, isMosaicSegmentClear, planMosaicPath
} from '../src/game/mosaicCityRuntime.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import {
  commandCounter, districtTrial, interactDistrictTrial, stepDistrictTrial, trialInReach, trialPoint, trialReading, trialSummary,
  visitCounter, visitDepths
} from '../src/game/mosaicDistrictTrials.js';
import { counterOutfit, counterRecord, guildColors, transactCounter } from '../src/game/mosaicCounter.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import {
  clearedDescent, descentFor, descentMove, enterDescent, equippedSuit, isPulse, nextRune, threat, verifyDescent
} from '../src/game/mosaicDescent.js';

const worlds = districts.filter(d => d.universe);
const district = name => worlds.find(d => d.universe === name);
const win = (room, first = 0, linked = true) => ({
  world: room.world, moves: descentRoute(room, first, linked)
});
const claim = proof => ({ type: 'clearDepths', proof });
const toggle = { type: 'wearSuit' };

function entrance(d, open = false) {
  const progress = { cityRelays: { [d.id]: { A: open, B: open } } };
  const layout = getMosaicCityLayout(d, progress);
  const obstacles = [...getMosaicLayoutObstacles(layout), ...getMosaicSceneObstacles(d, d.zones)];
  const trial = districtTrial(d, layout, scenicStops(d, layout, obstacles, open ? 'en' : 'fr'));
  const run = visitDepths(trial, d.id, progress, layout);
  return { progress, layout, obstacles, trial, run, point: trialPoint(run) };
}

test('525 annexes have 1,050 distinct floors and six winnable rune orders each', t => {
  const floors = new Set(), styles = new Set(), modes = new Set();
  let actions = 0, wins = 0;
  for (const { universe: world } of worlds) {
    const room = interiorFor(world), plan = descentFor(room);
    assert.equal(descentFor(room), plan);
    assert.equal(plan.site.universe, world);
    assert.ok(plan.kit[0] && plan.kit[1], world);
    styles.add(room.style);
    modes.add(room.mode);
    for (const floor of plan.floors) {
      // Count only the walkable geometry, excluding all names, effects and positions.
      const shape = floor.tiles.join('');
      assert.ok(!floors.has(shape), world);
      floors.add(shape);
      assert.equal(shape.length, 13 * 9);
      assert.equal(shape, floor.floor.map(cell => cell ? '.' : '#').join(''), world);
      const points = [floor.door, floor.exit, ...floor.targets];
      assert.equal(new Set(points).size, 5, world);
      assert.ok(points.every(p => shape[p] === '.' && floor.floor[p] && floor.pulse[p] === -1), world);
    }
    const pairs = new Set();
    for (const first of [0, 1, 2]) for (const linked of [true, false]) {
      const proof = win(room, first, linked);
      assert.equal(verifyDescent(room, proof), true, JSON.stringify(proof));
      assert.equal(verifyDescent(room, { world, moves: proof.moves.slice(0, -1) }), false, world);
      assert.equal(verifyDescent(room, { world, moves: proof.moves + 'G' }), false, world);
      let state = enterDescent(plan);
      for (const key of proof.moves) {
        const after = descentMove(plan, state, key);
        if (state.second < 0 && after.second >= 0) {
          const expected = plan.site.nodes[first].next;
          assert.equal(nextRune(plan, state), expected, world);
          assert.equal(after.second === expected, linked, world);
        }
        state = after;
      }
      assert.equal(state.first, first, world);
      assert.notEqual(state.second, first, world);
      assert.equal(state.linked, linked, world);
      assert.equal(state.turn, proof.moves.length, world);
      assert.ok(state.life > 0 && state.level === 2 && state.boss === 0, world);
      assert.equal(threat(plan, state), null);
      assert.equal(descentMove(plan, state, 'E'), state);
      pairs.add(state.first + '/' + state.second);
      actions += state.turn;
      wins++;
    }
    assert.equal(pairs.size, 6, world);
  }
  assert.deepEqual([worlds.length, floors.size, styles.size, modes.size, wins], [525, 1050, 11, 9, 3150]);
  t.diagnostic(wins + ' verified wins, ' + actions + ' moves');
});

test('each second promenade is walkable with either gate state before any local errand', t => {
  let arrivals = 0, steps = 0;
  for (const d of worlds) for (const open of [false, true]) {
    const { progress, layout, obstacles, run, point } = entrance(d, open);
    const label = d.universe + (open ? ' open' : ' closed');
    assert.equal(layout.gate.opened, open);
    assert.ok(run.depths && run.counter && run.roomOnly && point.interact, label);
    assert.equal(point.number, 2, label);
    const { x, y } = layout.promenades[1];
    assert.deepEqual([point.x, point.y], [x, y], label);
    assert.equal(isMosaicPositionBlocked(point, obstacles), false, label);
    // The path planner may otherwise return a nearby accessible substitute.
    const path = planMosaicPath(d.spawn, point, d, obstacles);
    assert.deepEqual(path.at(-1), { x, y }, label);
    for (const [i, p] of path.entries()) {
      assert.ok(isMosaicSegmentClear(path[i - 1] || d.spawn, p, obstacles), label);
    }
    const state = { player: { ...d.spawn }, keys: {}, npcs: [], obstacles, destination: point };
    for (let frame = 0; frame < 800 && state.destination; frame++) {
      advanceMosaicPlayer(state, d, 50);
      steps++;
    }
    assert.equal(state.destination, null, label);
    assert.ok(trialInReach(run, state.player, obstacles), label);
    assert.match(trialReading(run, state.player, obstacles, open ? 'en' : 'fr').title, /annex/i, label);
    const proof = win(run.trial.interior, open ? 1 : 0, open);
    assert.equal(interactDistrictTrial(run, progress, d.id, point, obstacles, proof), null, label);
    const earned = commandCounter(run, progress, d.id, state.player, obstacles, claim(proof));
    assert.deepEqual(earned?.cityDepths[d.id], { world: d.universe, best: proof.moves.length }, label);
    assert.equal(earned.cityOutfit.suit, d.id);
    assert.equal(equippedSuit(earned), run.trial.interior, label);
    assert.equal(earned.districtTrials, undefined);
    assert.equal(earned.cityCounters, undefined);
    assert.equal(progress.cityDepths, undefined);
    const summary = trialSummary(d, earned, 'fr');
    assert.equal(summary.descent, proof.moves.length);
    assert.equal(summary.counter, false);
    assert.equal(summary.count, 0);
    arrivals++;
  }
  assert.equal(arrivals, 1050);
  t.diagnostic(arrivals + ' arrivals from spawn, ' + steps + ' movement updates');
});

test('a stale visit, the regular counter and a distant player cannot claim an annex', () => {
  for (const world of ['Aliens', 'GTFO', 'Hexen', 'Gunnm', 'The Ball']) {
    const d = district(world), { id } = d;
    const { trial, obstacles, run, point } = entrance(d);
    const record = { id: trial.id, complete: true, bestTurns: 47, splits: [12, 27, 38] };
    const progress = { districtTrials: { [id]: record }, streetEvents: { [id]: 3 } };
    const counter = visitCounter(trial, id, progress);
    const proof = win(run.trial.interior), command = claim(proof);
    const attempt = (visit, player = point) => commandCounter(visit, progress, id, player, obstacles, command);
    assert.equal(attempt(null), null);
    assert.equal(attempt({ ...run, next: 0 }), null);
    assert.equal(attempt({ ...run, counter: false }), null);
    assert.equal(attempt({ ...run, depths: false }), null);
    assert.equal(attempt({ ...run, districtId: 'stale' }), null);
    assert.equal(attempt(run, d.spawn), null);
    assert.equal(attempt(counter, trialPoint(counter)), null);
    assert.equal(commandCounter(counter, progress, id, trialPoint(counter), obstacles, toggle), null);
    assert.equal(commandCounter(run, progress, id, point, obstacles, { type: 'buy', slot: 'scarf' }), null);
    assert.equal(commandCounter(run, progress, id, point, obstacles, toggle), null);
    // Standing on the other side of a wall is still within the interaction radius.
    const wall = { x: point.x + 21, y: point.y - 20, w: 2, h: 40 };
    const across = { x: point.x + 44, y: point.y };
    assert.equal(commandCounter(run, progress, id, across, [...obstacles, wall], command), null);
    assert.equal(interactDistrictTrial(run, progress, id, point, obstacles, proof), null);
    assert.equal(stepDistrictTrial(run, progress, {
      districtId: id, obstacles, from: point, to: point, elapsedMs: 50
    }), null);
    const earned = attempt(run);
    assert.equal(earned.cityDepths[id].best, proof.moves.length, world);
    assert.deepEqual(earned.districtTrials, progress.districtTrials);
    assert.deepEqual(earned.streetEvents, progress.streetEvents);
    assert.equal(progress.cityOutfit, undefined);
  }
});

test('wrong-world, relabelled, malformed and incomplete proofs cannot change progress', () => {
  const d = district('Aliens');
  const { run, point, obstacles, progress } = entrance(d);
  const room = run.trial.interior, plan = descentFor(room);
  const proof = win(room), other = win(interiorFor('Halo'));
  assert.equal(verifyDescent(null, proof), false);
  // A changed street survey keeps the same world label. Require the exact
  // move sequence to work on the current floor before crediting any result.
  const stale = win({ ...room, seed: room.seed + 1 });
  const start = enterDescent(plan);
  for (const key of ['D', '?', 'E', 'F', 'G', 'constructor']) {
    assert.equal(descentMove(plan, start, key), start);
  }
  for (const invalid of [
    null, undefined, {}, stale, other, { ...other, world: room.world }, { ...proof, world: other.world },
    ...[[], 7, '', 'E', 'W', null, '?' + proof.moves, 'D' + proof.moves,
      proof.moves.slice(0, -1), proof.moves + 'W'].map(moves => ({ world: room.world, moves }))
  ]) {
    assert.equal(verifyDescent(room, invalid), false);
    assert.equal(commandCounter(run, progress, d.id, point, obstacles, claim(invalid)), null);
  }
  assert.equal(progress.cityDepths, undefined);
});

test('waiting avoids a pulse, a special needs energy, and death ends the replay', () => {
  const d = district('Aliens'), room = interiorFor(d.universe), plan = descentFor(room);
  const { moves } = win(room);
  let state = enterDescent(plan), prefix = '', waited = false;
  while (state.level !== 2 && prefix.length < moves.length) {
    const key = moves[prefix.length];
    if (key === 'W') {
      const direction = moves[prefix.length + 1];
      const hit = descentMove(plan, state, direction);
      assert.ok(isPulse(plan.floors[state.level], state.turn, hit.at));
      assert.equal(hit.life, state.life - 2);
      const safe = descentMove(plan, descentMove(plan, state, 'W'), direction);
      assert.equal(safe.at, hit.at);
      assert.equal(safe.life, state.life);
      waited = true;
    }
    prefix += key;
    state = descentMove(plan, state, key);
  }
  assert.ok(waited && state.level === 2);
  assert.ok(state.energy < 3);
  assert.equal(descentMove(plan, state, 'F'), state);
  const guarded = descentMove(plan, state, 'G');
  assert.equal(guarded.energy, state.energy + 1);
  const special = descentMove(plan, guarded, 'F');
  assert.equal(special.life, guarded.life);
  assert.equal(special.energy, guarded.energy - 3);
  assert.equal(special.boss, guarded.boss - 8 - guarded.attack);
  // Replay only real inputs from the entrance through a reckless final fight.
  while (state.life && state.boss && state.round < 30) {
    prefix += 'E';
    state = descentMove(plan, state, 'E');
  }
  assert.ok(!state.life && state.boss > 0);
  assert.equal(descentMove(plan, state, 'G'), state);
  for (const failed of [prefix, prefix + moves]) {
    const proof = { world: room.world, moves: failed };
    assert.equal(verifyDescent(room, proof), false);
    assert.equal(transactCounter({}, d.id, room, claim(proof)), null);
  }
});

test('best scores and global suits survive reload alongside accessories from other guilds', () => {
  const a = district('Halo'), b = district('Aliens'), c = district('Gunnm');
  const roomA = interiorFor(a.universe), roomB = interiorFor(b.universe), roomC = interiorFor(c.universe);
  let progress = normalizeMosaicCharacterMissions({});
  function act(d, command) {
    progress = transactCounter(progress, d.id, interiorFor(d.universe), command);
    assert.ok(progress, d.universe);
  }
  act(c, { type: 'buy', slot: 'scarf' });
  act(b, { type: 'victory', proof: {
    world: b.universe, expert: false, stance: 'ward', moves: findGuardianRoute(roomB)
  } });
  act(b, { type: 'buy', slot: 'coat' });
  const accessories = counterOutfit(progress), ledger = counterRecord(progress, b.id, roomB);
  assert.equal(accessories.scarf, guildColors(roomC).scarf);
  assert.equal(accessories.coat, guildColors(roomB).coat);
  const proof = win(roomA, 2, false);
  const slower = { ...proof, moves: 'WWWW' + proof.moves };
  act(a, claim(slower));
  assert.equal(clearedDescent(progress, a.id, roomA), slower.moves.length);
  act(a, claim(proof));
  act(a, claim(slower));
  assert.equal(clearedDescent(progress, a.id, roomA), proof.moves.length);
  assert.equal(equippedSuit(progress), roomA);
  act(b, claim(win(roomB)));
  assert.equal(equippedSuit(progress), roomB);
  act(a, toggle);
  progress = normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(progress)));
  assert.deepEqual(counterOutfit(progress), {
    ...accessories, suit: { ...guildColors(roomA), style: roomA.style, seed: roomA.seed }
  });
  assert.equal(clearedDescent(progress, a.id, roomA), proof.moves.length);
  assert.equal(clearedDescent(progress, a.id, roomB), null);
  assert.deepEqual(counterRecord(progress, b.id, roomB), ledger);
  assert.equal(transactCounter(progress, c.id, roomC, toggle), null);
  act(a, toggle);
  assert.equal(equippedSuit(progress), null);
  assert.deepEqual(counterOutfit(progress), accessories);
  act(b, toggle);
  assert.equal(equippedSuit(progress), roomB);
});

test('invalid saved records never unlock a suit or a district best', () => {
  const { id, universe } = district('Halo'), room = interiorFor(universe);
  // Offline practice keys use the actual universe instead of the hub ID.
  const practice = transactCounter({}, universe, room, claim(win(room)));
  assert.equal(equippedSuit(practice), room);
  assert.equal(equippedSuit({ ...practice, cityOutfit: { suit: [universe] } }), null);
  for (const entry of [
    // This is a real neighbouring world with a valid score, filed under Halo's ID.
    { world: 'Aliens', best: 12 }, null, {}, { world: 'removed-world', best: 15 },
    ...[false, '9', 0, -1, 0.1, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity].map(best => ({ world: universe, best }))
  ]) {
    const save = normalizeMosaicCharacterMissions({ cityDepths: { [id]: entry }, cityOutfit: { suit: id } });
    assert.equal(clearedDescent(save, id, room), null);
    assert.equal(equippedSuit(save), null);
    assert.deepEqual(counterOutfit(save), {});
    assert.equal(transactCounter(save, id, room, toggle), null);
  }
});
