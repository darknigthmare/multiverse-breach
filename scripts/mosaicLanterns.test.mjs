import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { advanceMosaicPlayer, getMosaicSceneObstacles, resolveMosaicInteraction, isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { chooseLanternRoute, getLanternBook, getLanternCircuit, getLanternHint, getLanternZones,
  isLanternBench, operateLantern, pauseLantern, trackLantern, visitLanternStop } from '../src/game/mosaicLanterns.js';
import { getLanternDisplays } from '../src/game/mosaicLanternArt.js';

const hero = HEROES_DB.find(h => h.id === 'arca_bastion');
const crew = HEROES_DB.filter(h => h.universe === hero.universe);
const home = { id: 'universe-nexus-de-convergence', universe: hero.universe, worldW: 1920, worldH: 1180, place: { type: 'city' } };
const rooms = {
  [home.id]: home,
  archives: { id: 'archives', worldW: 1640, worldH: 980 },
  forge: { id: 'forge', worldW: 1640, worldH: 980 }
};
const initial = {
  activeId: 'ongoing', records: {}, mirelleJourney: { first: 'archives', visits: ['greeting'] },
  cityRelays: { atrium: { A: true, B: true, bestMs: 17890 } }
};
const scene = { npcs: [{ hero, x: 870, y: 760 }] };
const meeting = resolveMosaicInteraction({ x: 820, y: 760 }, scene);
const book = progress => getLanternBook(progress, crew, rooms, 'fr');
const read = progress => book(progress).active;
const plan = () => trackLantern(initial, hero, home);
const begin = route => {
  const progress = plan();
  const met = visitLanternStop(progress, read(progress), home, meeting);
  return chooseLanternRoute(met, read(met), route);
};

function reload(progress) {
  const save = sanitizeSaveCore(JSON.parse(JSON.stringify({
    activityProgress: { mosaicCharacterMissions: progress }, gold: 123, inventory: ['kept']
  })));
  assert.equal(save.gold, 123);
  assert.deepEqual(save.inventory, ['kept']);
  const next = normalizeMosaicCharacterMissions(save.activityProgress.mosaicCharacterMissions);
  assert.equal(next.activeId, initial.activeId);
  assert.deepEqual(next.mirelleJourney, initial.mirelleJourney);
  assert.deepEqual(next.cityRelays, initial.cityRelays);
  return next;
}

function approach(quest, district, from) {
  const zones = getLanternZones(quest, district, 'fr');
  const obstacles = [...getMosaicSceneObstacles(district, zones), ...getMosaicLayoutObstacles(getMosaicCityLayout(district))];
  const state = { player: { ...from }, obstacles, destination: quest.marker, pendingInteraction: { id: quest.targetId, type: 'zone' } };
  const hit = () => resolveMosaicInteraction(state.player, { zones }, state.pendingInteraction);
  let travelled = 0;
  for (let i = 0; i < 600 && !hit(); i++) {
    const step = advanceMosaicPlayer(state, district, 50);
    assert.ok(step <= 7.051);
    travelled += step;
    assert.ok(!isMosaicPositionBlocked(state.player, obstacles));
  }
  assert.ok(hit(), quest.targetId + ' must be reachable');
  assert.ok(travelled > 0);
  return { hit: hit(), player: state.player };
}

test('directory tracking, a non-native district, a distant resident or an impostor cannot prove contact', () => {
  const progress = plan(), quest = read(progress);
  assert.equal(quest.stage, 'meet');
  assert.equal(trackLantern(initial, hero, { ...home, universe: 'elsewhere' }), initial);
  assert.equal(trackLantern(initial, { ...hero, id: 'player_anchor' }, home), initial);
  assert.equal(chooseLanternRoute(progress, quest, 'forge'), progress);
  assert.equal(getLanternZones(quest, home, 'fr').length, 0);
  for (const hit of [null, { ...meeting, distance: NaN }, { ...meeting, distance: -1 }, { ...meeting, distance: 59 },
    { ...meeting, type: 'zone' }, { ...meeting, target: { hero: crew.find(h => h.id !== hero.id) } }]) {
    assert.equal(visitLanternStop(progress, quest, home, hit), progress);
  }
  assert.equal(visitLanternStop(progress, quest, rooms.archives, meeting), progress);
  const next = visitLanternStop(progress, quest, home, meeting);
  assert.equal(read(next).stage, 'choose');
  assert.equal(visitLanternStop(next, quest, home, meeting), next, 'stale action');
  assert.equal(chooseLanternRoute(next, read(next), '__proto__'), next);
});

test('the two commissions follow distinct colour trails and reject out-of-order or borrowed markers', () => {
  const save = begin('archives'), quest = read(save);
  assert.notDeepEqual(quest.order, read(begin('forge')).order);
  const zones = getLanternZones(quest, home, 'fr');
  assert.equal(zones.length, 3);
  assert.deepEqual(getLanternZones(quest, rooms.archives, 'fr'), []);
  const hit = resolveMosaicInteraction(quest.marker, { zones });
  for (const bad of [resolveMosaicInteraction(quest.order[1], { zones }), { ...hit, distance: 73 },
    { ...hit, target: { ...hit.target, x: 234 } }, { ...hit, target: { ...hit.target, heroId: 'other' } }]) {
    assert.equal(visitLanternStop(save, quest, home, bad), save);
  }
  const next = visitLanternStop(save, quest, home, hit);
  assert.equal(visitLanternStop(next, read(next), home, hit), next);
  assert.equal(getLanternZones(read(next), home, 'en').length, 2);
  const paused = pauseLantern(next);
  assert.equal(read(paused), null);
  const another = trackLantern(paused, crew.find(h => h.id !== hero.id), home);
  const resumed = trackLantern(reload(another), hero, home);
  assert.deepEqual(read(resumed).record, read(next).record);
});

for (const route of ['archives', 'forge']) test(route + ' · walking trail, local circuit, reload and permanent installations in both places', () => {
  let progress = begin(route), from = { x: 820, y: 760 };
  for (let i = 0; i < 3; i++) {
    const quest = read(progress);
    const { hit, player } = approach(quest, home, from);
    from = player;
    progress = reload(visitLanternStop(progress, quest, home, hit));
  }
  const room = rooms[route], other = rooms[route === 'forge' ? 'archives' : 'forge'];
  const assembly = read(progress);
  assert.equal(assembly.stage, 'assemble');
  assert.equal(assembly.destination, room.id);
  const { hit } = approach(assembly, room, { x: 820, y: route === 'forge' ? 260 : 760 });
  assert.ok(isLanternBench(assembly, room, hit));
  assert.ok(!isLanternBench(assembly, other, hit));
  assert.equal(operateLantern(progress, assembly, room, hit, 'install'), progress);
  for (const action of [NaN, -1, 12, {}, 1.5, '0']) assert.equal(operateLantern(progress, assembly, room, hit, action), progress);
  for (const invalid of [null, { ...hit, distance: 80 }, { ...hit, target: {} }]) {
    assert.equal(operateLantern(progress, assembly, room, invalid, 0), progress);
  }
  let moves = 0, hint;
  while ((hint = getLanternHint(read(progress).record)) && moves < 48) {
    progress = reload(operateLantern(progress, read(progress), room, hit, hint.index));
    moves++;
  }
  assert.ok(moves > 0 && moves < 48);
  assert.equal(getLanternCircuit(read(progress).record).solved, true);
  assert.equal(operateLantern(progress, read(progress), other, hit, 'install'), progress);
  const reset = operateLantern(progress, read(progress), room, hit, 'reset');
  assert.equal(getLanternCircuit(read(reset).record).solved, false);
  const installed = reload(operateLantern(progress, read(progress), room, hit, 'install'));
  assert.equal(read(installed), null);
  assert.equal(trackLantern(installed, hero, home), installed);
  const journal = book(installed);
  assert.equal(journal.installed.length, 1);
  assert.equal(getLanternDisplays(journal, home)[0].local, true);
  assert.equal(getLanternDisplays(journal, room)[0].route, route);
  assert.equal(getLanternDisplays(journal, other).length, 0);
  assert.equal(getLanternDisplays(journal, { ...home, id: 'other' }).length, 0);
});

test('unavailable worlds and future records stay intact, malformed completions grant no displays', () => {
  const save = begin('forge');
  for (const [owned, districts] of [[[], rooms], [crew, {}], [crew, { [home.id]: { ...home, universe: 'other' } }]]) {
    const result = getLanternBook(save, owned, districts, 'en');
    assert.equal(result.active, null);
    assert.equal(result.unavailable, true);
  }
  for (const patch of [{ version: 2 }, { installed: true }, { turns: [0] }, { collected: ['south', 'south'] },
    { route: 'elsewhere' }, { met: 1 }, { heroId: 'other' }]) {
    const invalid = structuredClone(save);
    Object.assign(invalid.lanterns.records[hero.id], patch);
    assert.equal(read(invalid), null);
    assert.equal(book(invalid).installed.length, 0);
    assert.equal(trackLantern(invalid, hero, home), invalid);
  }
});

test('each roster identity has two initially dark, solvable circuits with no unreachable hint', () => {
  for (const resident of HEROES_DB) for (const route of ['forge', 'archives']) {
    const record = { heroId: resident.id, route, turns: Array(12).fill(0) };
    assert.equal(getLanternCircuit(record).solved, false);
    for (let n = 0; n < 48; n++) {
      const hint = getLanternHint(record);
      if (!hint) break;
      record.turns[hint.index] = (record.turns[hint.index] + 1) % 4;
    }
    assert.equal(getLanternCircuit(record).solved, true, resident.id + ' / ' + route);
  }
});
