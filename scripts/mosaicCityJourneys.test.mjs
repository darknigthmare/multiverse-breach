import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeMosaicCharacterMissions, getMosaicCharacterMissionCatalog, startMosaicCharacterMission } from '../src/game/mosaicCharacterMissions.js';
import { advanceMosaicPlayer, getMosaicDestinationView, getMosaicSceneObstacles, getMosaicZoneAnchor, resolveMosaicInteraction } from '../src/game/mosaicCityRuntime.js';
import { startMirelleJourney, getMirelleJourney, getMirelleJourneyZones, advanceMirelleJourney,
  getMosaicJourneyLeg, getMosaicJourneyPage, getMosaicStoryDestinations, drawMosaicJourney } from '../src/game/mosaicCityJourneys.js';
import { HEROES_DB, EQUIP_ITEMS_DB } from '../src/game/heroes.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';

const guide = { hero: { id: 'arca_mirelle' }, x: 910, y: 520, isGuide: true };
const district = { worldW: 1640, worldH: 980 };
const interact = { type: 'npc', id: guide.hero.id, target: guide, distance: 20 };
const clean = () => normalizeMosaicCharacterMissions({ activeId: 'elsewhere',
  records: { elsewhere: { districtId: 'away', heroId: 'absent', universe: 'Retained', completedStepIds: [], choiceId: null, completed: false } } });

for (const first of ['archives', 'forge']) test(`Mirelle’s letter, ${first} first, requires four physical visits, survives remounts and leaves the active contract intact`, () => {
  let progress = startMirelleJourney(clean(), first);
  assert.deepEqual(progress.mirelleJourney.visits, []);
  assert.equal(startMirelleJourney(progress, 'forge'), progress);
  const places = ['atrium', first, first === 'forge' ? 'archives' : 'forge', 'atrium'];
  for (const [index, room] of places.entries()) {
    const journey = getMirelleJourney(progress);
    assert.equal(journey.stop.districtId, room);
    assert.equal(journey.index, index);
    assert.notEqual(journey.text, getMirelleJourney(progress, 'en').text);
    assert.deepEqual(getMirelleJourneyZones(journey, 'elsewhere', 'fr'), []);
    const zones = getMirelleJourneyZones(journey, room, 'fr');
    const scene = { zones, npcs: room === 'atrium' ? [guide] : [] };
    const target = zones.length ? getMosaicZoneAnchor(zones[0]) : guide;
    const state = { ...scene, player: { x: 780, y: 520 }, destination: { x: target.x, y: target.y },
      obstacles: getMosaicSceneObstacles(district, zones), pendingInteraction: { type: journey.stop.type, id: journey.stop.id } };
    let hit = null;
    for (let tick = 0; tick < 300 && !hit; tick++) {
      const moved = advanceMosaicPlayer(state, district, 20);
      assert.ok(moved <= 2.35 * 60 * 0.02 + 1e-6);
      hit = resolveMosaicInteraction(state.player, scene, state.pendingInteraction);
    }
    assert.ok(hit);
    for (const wrong of [{ ...hit, distance: 73 }, { ...hit, distance: NaN }, { ...hit, id: 'other' },
      { ...hit, target: {} }, { ...hit, distance: -1 }]) assert.equal(advanceMirelleJourney(progress, room, wrong), progress);
    assert.equal(advanceMirelleJourney(progress, 'threads', hit), progress);
    const next = advanceMirelleJourney(progress, room, hit);
    assert.equal(advanceMirelleJourney(next, room, hit), next, 'no double credit');
    const save = sanitizeSaveCore(JSON.parse(JSON.stringify({ activityProgress: { mosaicCharacterMissions: next },
      unlockedHeroes: ['player_anchor'], inventory: ['retained'], gold: 100 })));
    assert.deepEqual(save.inventory, ['retained']); assert.equal(save.gold, 100);
    progress = normalizeMosaicCharacterMissions(save.activityProgress.mosaicCharacterMissions);
    assert.equal(progress.activeId, 'elsewhere');
    assert.deepEqual(progress.records, clean().records);
  }
  assert.equal(getMirelleJourney(progress).stop, null);
  assert.match(getMirelleJourney(progress, 'en').text, first === 'archives' ? /separately/ : /diptych/);
  assert.equal(advanceMirelleJourney(progress, 'atrium', interact), progress);
});

test('wrong visit order, an impostor and an alternate guide cannot finish the letter', () => {
  const data = startMirelleJourney(clean(), 'forge');
  assert.equal(advanceMirelleJourney(data, 'atrium', { ...interact, target: { ...guide, isGuide: false } }), data);
  assert.equal(advanceMirelleJourney(data, 'atrium', { ...interact, target: { ...guide, hero: { id: 'other' } } }), data);
  for (const saved of [{ first: 'forge', visits: ['greeting', 'archives'] }, { first: '__proto__', visits: [] }, { first: 'archives', visits: 'greeting' }]) {
    const progress = { ...data, mirelleJourney: saved };
    assert.equal(getMirelleJourney(progress), null);
    assert.equal(advanceMirelleJourney(progress, 'atrium', interact), progress);
  }
});

test('a distant destination requires the correct gallery page and a path through open portals', () => {
  const names = Array.from({ length: 40 }, (_, i) => `World ${i}`);
  assert.equal(getMosaicJourneyPage(names, 'Locked'), null);
  const page = getMosaicJourneyPage(names, 'World 39');
  assert.equal(page, 4);
  const worlds = getMosaicDestinationView(names, { page }).items;
  const room = targets => ({ ...district, portals: targets.map((target, i) => ({ id: 'to-' + target, target, x: 700 + i * 90, y: 400 })) });
  const graph = { archives: room(['atrium']), atrium: room(['archives', 'threads']), threads: room(['atrium', ...worlds]),
    'World 39': room(['threads']), 'World 22': room(['threads']) };
  assert.equal(getMosaicJourneyLeg(graph, 'archives', 'World 22'), null);
  assert.equal(getMosaicJourneyLeg(graph, 'archives', 'toString'), null);
  assert.equal(getMosaicJourneyLeg(graph, 'archives', 'archives'), null);
  for (const [from, to] of [['archives', 'atrium'], ['atrium', 'threads'], ['threads', 'World 39']]) {
    const leg = getMosaicJourneyLeg(graph, from, 'World 39');
    assert.deepEqual(leg.pendingInteraction, { type: 'portal', id: 'to-' + to, journeyTo: 'World 39' });
    const state = { player: { x: 200, y: 700 }, ...leg };
    assert.equal(resolveMosaicInteraction(state.player, graph[from], leg.pendingInteraction), null);
    advanceMosaicPlayer(state, graph[from], 20);
    assert.ok(state.destinationRoute.points.length);
    state.keys = { d: true };
    advanceMosaicPlayer(state, graph[from], 20);
    assert.equal(state.destination, null);
    assert.equal(state.pendingInteraction, null);
    assert.equal(state.destinationRoute, null);
  }
});

test('the mini-map follows the planned walk around corners and hides cancelled routes', () => {
  const points = [];
  const ctx = { save() {}, restore() {}, beginPath() {}, moveTo: (...p) => points.push(p),
    lineTo: (...p) => points.push(p), stroke() {}, arc: (x, y) => points.push([x, y]) };
  const state = { player: { x: 100, y: 100 }, destination: { x: 400, y: 200 },
    destinationRoute: { points: [{ x: 100, y: 200 }, { x: 400, y: 200 }] } };
  drawMosaicJourney(ctx, state, 10, 20, .1, .2);
  assert.deepEqual(points, [[20, 40], [20, 60], [50, 60], [50, 60]]);
  state.destination = null;
  drawMosaicJourney(ctx, state, 10, 20, .1, .2);
  assert.equal(points.length, 4);
});

test('the remote journal matches the local contract catalog and never starts the tracked story', () => {
  const universe = 'Nexus de Convergence';
  const target = { id: 'universe-nexus-de-convergence', universe, label: 'Nexus' };
  const districts = { [target.id]: target, elsewhere: { id: 'elsewhere', universe: 'Unknown' } };
  const residents = HEROES_DB.filter(hero => hero.universe === universe);
  const unlockedHeroIds = ['player_anchor', ...residents.map(hero => hero.id)];
  const props = { districts, residents, unlockedHeroIds, items: EQUIP_ITEMS_DB, currentDistrict: 'atrium', progress: clean(), lang: 'fr' };
  const catalog = getMosaicCharacterMissionCatalog({ district: target, residents, unlockedHeroIds, exhibits: EQUIP_ITEMS_DB,
    anchor: { action: 'anchor', id: target.id + '-core', universe } });
  const [entry] = getMosaicStoryDestinations(props);
  assert.equal(entry.count, catalog.filter(item => !item.requiresMissionId).length);
  assert.equal(entry.tracked, undefined);
  assert.deepEqual(getMosaicStoryDestinations({ ...props, currentDistrict: target.id }), []);
  assert.deepEqual(getMosaicStoryDestinations({ ...props, unlockedHeroIds: [] }), []);
  const mission = catalog.find(item => !item.requiresMissionId);
  const progress = startMosaicCharacterMission(props.progress, mission).progress;
  const saved = structuredClone(progress);
  assert.equal(getMosaicStoryDestinations({ ...props, progress })[0].tracked, mission.title.fr);
  assert.deepEqual(progress, saved);
});
