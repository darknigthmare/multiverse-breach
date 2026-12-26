import test from 'node:test';
import assert from 'node:assert/strict';
import { EQUIP_ITEMS_DB, HEROES_DB } from '../src/game/heroes.js';
import { getMosaicUniverseCatalog } from '../src/game/mosaicCityRuntime.js';
import { accessibleDistricts, getUniverseHubId } from '../src/game/mosaicCityAtlas.js';
import { MOSAIC_CHARACTER_MISSIONS } from '../src/game/mosaicCharacterMissions.js';
import { canOpenCityEntry, createCityStoryReader, getDistrictStories, getMosaicJourneyLeg } from '../src/game/mosaicCityJourneys.js';
import { getLanternBook, nextCityLantern, trackLantern } from '../src/game/mosaicLanterns.js';
import { progressRatio, traceCityProgress } from '../src/game/traceProgress.js';
import { traceCityObjectives } from '../src/game/traceModes.js';

const anchor = { id: 'player_anchor', name: 'Ancre', universe: 'Nexus de Convergence' };
const heroes = [anchor, ...HEROES_DB];
const unlockedHeroes = heroes.map(hero => hero.id);
const districts = accessibleDistricts(getMosaicUniverseCatalog(heroes, unlockedHeroes), 'fr');
const read = (city, overrides) => traceCityProgress({ heroes, unlockedHeroes, cityItems: EQUIP_ITEMS_DB, city, ...overrides }, 'fr');

test('city-wide report lookup matches each terminal after changes to the archive and recruitment', () => {
  const options = { residents: HEROES_DB, unlockedHeroIds: unlockedHeroes, items: EQUIP_ITEMS_DB, lang: 'en' };
  const rooms = Object.values(districts);
  for (const changes of [{}, {
    disabled: EQUIP_ITEMS_DB.filter((_, n) => n % 3 === 1).map(item => item.id),
    unlockedHeroIds: unlockedHeroes.filter((_, n) => n % 4 !== 1),
    residents: HEROES_DB.filter((_, n) => n % 5 !== 2)
  }]) {
    const current = { ...options, ...changes };
    const readAll = createCityStoryReader(current);
    assert.deepEqual(rooms.flatMap(readAll), rooms.flatMap(room => getDistrictStories(room, current)));
  }
});

test('the Journal can isolate any final time trial, including when all the switches are lit', t => {
  const ids = Object.keys(districts);
  const cityRelays = Object.fromEntries(ids.map(id => [id, { A: true, B: true, bestMs: 12500 }]));
  const city = { cityRelays };
  const expected = progressRatio(ids.length - 1, ids.length);
  for (const id of ids) {
    delete cityRelays[id].bestMs;
    const snapshot = read(city);
    const [target] = traceCityObjectives(snapshot);
    assert.deepEqual(target.progress, expected);
    assert.deepEqual([target.kind, target.districtId, target.id], ['trial', id, 'relay-A']);
    assert.equal(cityRelays[id].bestMs, undefined);
    cityRelays[id].bestMs = 12500;
  }
  assert.equal(read(city).trials.percent, 100);
  cityRelays.forge.A = false;
  const locked = read(city);
  assert.deepEqual(locked.trials, expected);
  assert.ok(!locked.nextTrial);
  assert.equal(locked.nextRelay.districtId, 'forge');
  t.diagnostic(ids.length + ' districts each selected as the last untimed gate');
});

test('the local terminal and the Trace agree across all the case files, including paused checkpoints', t => {
  const city = { records: {} };
  const options = { residents: HEROES_DB, unlockedHeroIds: unlockedHeroes, items: EQUIP_ITEMS_DB, lang: 'fr' };
  const missions = Object.values(districts).flatMap(district => getDistrictStories(district, options));
  assert.equal(missions.length, MOSAIC_CHARACTER_MISSIONS.length);
  const choice = m => m.steps.find(step => step.type === 'decision').choices.find(item => item.valid).id;
  for (const mission of missions) {
    const parent = missions.find(row => row.id === mission.requiresMissionId);
    if (parent) {
      const { districtId, heroId, universe, id } = parent;
      city.records[id] = { districtId, heroId, universe, completed: true, choiceId: choice(parent),
        storyRevision: parent.storyRevision, completedStepIds: parent.steps.map(step => step.id) };
      const grandparent = missions.find(row => row.id === parent.requiresMissionId);
      if (grandparent) city.records[id].originChoiceId = choice(grandparent);
    }
    const { districtId, heroId, universe, id } = mission;
    city.records[id] = { districtId, heroId, universe, completed: false,
      originChoiceId: parent ? choice(parent) : null, completedStepIds: [mission.steps[0].id], storyRevision: mission.storyRevision };
    const saved = structuredClone(city);
    const snapshot = read(city);
    const target = traceCityObjectives(snapshot).find(row => row.kind === 'report');
    assert.equal(target.id, id);
    assert.equal(snapshot.nextReport.status, 'paused');
    const props = { missions, progress: city, district: districts[districtId] };
    assert.ok(canOpenCityEntry(target, props));
    assert.ok(!canOpenCityEntry(target, { ...props, district: districts.atrium }));
    assert.ok(!canOpenCityEntry(target, { ...props, missions: [] }));
    assert.deepEqual(city, saved);
    city.records = {};
  }
  t.diagnostic(missions.length + ' paused reports reopenable without acceptance');
});

test('a journal route carries only its entry through the right portals and checks changes to the letter on arrival', () => {
  const city = { mirelleJourney: { first: 'forge', visits: ['greeting'] } };
  const entry = traceCityObjectives(read(city)).find(goal => goal.kind === 'letter');
  const graph = { archives: { portals: [{ id: 'start', x: 130, y: 450, target: 'atrium' }], worldH: 600, worldW: 900 },
    atrium: { portals: [{ id: 'end', x: 130, y: 200, target: 'forge' }], worldH: 700, worldW: 900 }, forge: districts.forge };
  const first = getMosaicJourneyLeg(graph, 'archives', 'forge', entry);
  const second = getMosaicJourneyLeg(graph, 'atrium', 'forge', first.pendingInteraction.journalEntry);
  assert.equal(second.pendingInteraction.journalEntry.id, 'mirelle-seal');
  assert.ok(!getMosaicJourneyLeg(graph, 'archives', 'atrium', entry).pendingInteraction.journalEntry);
  assert.ok(canOpenCityEntry(entry, { district: graph.forge, progress: city }));
  city.mirelleJourney.visits.push('forge');
  assert.ok(!canOpenCityEntry(entry, { district: graph.forge, progress: city }));
});

test('any resident can be the last missing lantern and a suspended trail is never silently replaced', t => {
  const byId = new Map(HEROES_DB.map(hero => [hero.id, { record: { installed: true } }]));
  const records = Object.fromEntries([...byId].map(([id, value]) => [id, value.record]));
  const book = { installed: [...byId.values()], byId };
  const progress = { lanterns: { records } };
  for (const hero of HEROES_DB) {
    const item = byId.get(hero.id);
    byId.delete(hero.id);
    book.installed = [...byId.values()];
    delete records[hero.id];
    const lead = nextCityLantern(book, HEROES_DB, districts, progress);
    assert.equal(lead.hero.id, hero.id);
    assert.equal(lead.destination, getUniverseHubId(hero.universe));
    byId.set(hero.id, item);
    book.installed.push(item);
    records[hero.id] = item.record;
  }
  assert.equal(nextCityLantern(book, HEROES_DB, districts, progress), null);
  const resident = HEROES_DB.find(hero => hero.id === 'arca_mirelle');
  const home = districts[getUniverseHubId(resident.universe)];
  const active = trackLantern({}, resident, home);
  const hidden = getLanternBook(active, [], districts, 'fr');
  assert.equal(nextCityLantern(hidden, HEROES_DB, districts, active), null);
  active.lanterns.activeId = null;
  assert.equal(read(active).lantern.id, resident.id);
  assert.equal(active.lanterns.activeId, null);
  t.diagnostic(HEROES_DB.length + ' resident identities checked against their home district');
});

test('finish the return before another neighborhood, filter hidden records and recheck after walking', () => {
  const best = { ms: 6500, chain: 4 };
  const city = { cityFlows: { forge: { out: best }, unknown: { out: best, back: best },
    archives: { out: { ms: 0, chain: 4 } } } };
  const view = read(city);
  assert.equal(view.crossings.done, 1);
  assert.equal(view.perfectCrossings.done, 1);
  assert.equal(view.crossings.total, 2 * Object.keys(districts).length);
  const target = traceCityObjectives(view).find(goal => goal.kind === 'crossing');
  assert.equal(target.districtId, 'forge');
  assert.equal(target.id, 'back');
  const context = { district: districts.forge, progress: city };
  assert.ok(canOpenCityEntry(target, context));
  assert.ok(!canOpenCityEntry({ ...target, id: 'unknown' }, context));
  city.cityFlows.forge.back = { ms: 9000, chain: 2 };
  assert.ok(!canOpenCityEntry(target, context));
  assert.equal(read(city).crossings.done, 2);
  assert.equal(read(city).perfectCrossings.done, 1);
});
