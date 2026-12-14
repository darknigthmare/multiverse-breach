import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { getCityAtlas, getCityAtlasIndex, discoverCityView, getCityBearing } from '../src/game/mosaicCityAtlas.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicUniverseCatalog, advanceMosaicPlayer, getMosaicSceneObstacles, isMosaicPositionBlocked,
  isMosaicSegmentClear, planMosaicPath } from '../src/game/mosaicCityRuntime.js';

const room = (id, worldW, worldH, x, y, terminals) => ({
  id, worldW, worldH, spawn: { x, y }, portals: [],
  zones: terminals.map(([a, b], i) => ({ id: 'terminal-' + i, action: 'mission', x: a - 25, y: b - 25, w: 50, h: 50 }))
});
const worlds = getMosaicUniverseCatalog(HEROES_DB, HEROES_DB.map(hero => hero.id));
const districts = [
  room('atrium', 1680, 1080, 780, 520, [[1030, 290]]),
  room('archives', 1640, 980, 820, 760, [[500, 270], [1130, 270], [820, 605], [230, 625]]),
  room('forge', 1640, 980, 820, 260, [[455, 595], [1185, 595], [820, 310], [820, 660]]),
  room('threads', 2200, 1260, 220, 700, []),
  ...worlds.map(universe => {
    const place = getUniverseHubPlace(universe, 'fr');
    const id = 'universe-' + (universe.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'nexus');
    return { ...room(id, 1920, 1180, 820, 760,
      [[405, 812.5], [1460, 812.5], [960, 950], [600, 650], [840, 650], [1080, 650]]),
    universe, place, label: place.name };
  })
];

function obstaclesFor(district) {
  return [...getMosaicSceneObstacles(district, district.zones), ...getMosaicLayoutObstacles(getMosaicCityLayout(district))];
}

test('each catalogue lookout has a collision-free walk from spawn with the shortcut sealed', t => {
  assert.equal(new Set(districts.map(d => d.id)).size, districts.length);
  let routes = 0;
  for (const district of districts) {
    const obstacles = obstaclesFor(district);
    const resident = HEROES_DB.find(hero => hero.universe === district.universe);
    const views = getCityAtlas(district, {}, 'fr', resident).views;
    assert.equal(new Set(views.map(v => v.id)).size, 3);
    const en = getCityAtlas(district, {}, 'en', resident).views;
    assert.deepEqual(views.map(v => v.id), en.map(v => v.id));
    if (resident) assert.ok(views[1].note.includes(resident.name));
    for (const point of views) {
      assert.notEqual(point.title, en[point.number - 1].title);
      assert.ok(!isMosaicPositionBlocked(point, obstacles), district.id + ' ' + point.title);
      const path = planMosaicPath(district.spawn, point, district, obstacles);
      let from = district.spawn;
      for (const corner of path) {
        assert.ok(isMosaicSegmentClear(from, corner, obstacles));
        from = corner;
      }
      assert.ok(Math.hypot(from.x - point.x, from.y - point.y) < 1, district.id + ' ' + point.title);
      routes++;
    }
  }
  const index = getCityAtlasIndex(districts, {});
  assert.equal(index.total, routes);
  assert.equal(index.seen, 0);
  t.diagnostic(routes + '/' + districts.length * 3 + ' lookouts across ' + districts.length + ' districts');
});

test('all terrain types support a three-stop walk and save reload without touching quests or economy', t => {
  const samples = new Map(districts.map(d => [d.place?.type || d.id, d]));
  const original = { activeId: 'ongoing', records: {}, cityRelays: { other: { A: true } }, cityAtlas: { unavailable: ['horizon'] } };
  let progress = structuredClone(original);
  for (const district of samples.values()) {
    const obstacles = obstaclesFor(district), state = { player: { ...district.spawn }, obstacles };
    for (const target of getCityAtlas(district, progress).views) {
      const atlas = getCityAtlas(district, progress);
      state.destination = target;
      for (let frame = 0; frame < 1000 && state.destination; frame++) {
        const from = { ...state.player }, distance = advanceMosaicPlayer(state, district, 50);
        const result = discoverCityView(progress, atlas, { districtId: district.id, from, to: state.player, distance, obstacles });
        if (result) progress = result.progress;
      }
      assert.ok(!state.destination);
      const core = sanitizeSaveCore(JSON.parse(JSON.stringify({ activityProgress: { mosaicCharacterMissions: progress },
        gold: 123, inventory: ['retained'] })));
      assert.equal(core.gold, 123);
      assert.deepEqual(core.inventory, ['retained']);
      progress = normalizeMosaicCharacterMissions(core.activityProgress.mosaicCharacterMissions);
      assert.equal(progress.activeId, original.activeId);
      assert.deepEqual(progress.cityRelays, original.cityRelays);
      assert.deepEqual(progress.cityAtlas.unavailable, ['horizon']);
      assert.equal(getCityAtlas(district, progress, 'en').views[target.number - 1].seen, true);
    }
  }
  const index = getCityAtlasIndex(districts, progress);
  assert.equal(index.complete, samples.size);
  assert.equal(index.seen, 3 * samples.size);
  t.diagnostic(index.seen + '/' + 3 * samples.size + ' discoveries and reloads on ' + samples.size + ' terrain types');
});

test('only a real, in-district step within sight of a lookout can record it once', () => {
  const district = districts[0], atlas = getCityAtlas(district, {}), to = atlas.views[0];
  const step = { from: { x: to.x - 3, y: to.y }, to, distance: 3, districtId: district.id, obstacles: [] };
  for (const invalid of [{ from: to }, { from: district.spawn }, { distance: 0 }, { distance: NaN }, { distance: 8 },
    { districtId: 'threads' }, { to: { x: NaN, y: 3 } }, { from: { x: to.x - 43, y: to.y }, to: { x: to.x - 40, y: to.y },
      obstacles: [{ x: to.x - 20, y: to.y - 5, w: 1, h: 10 }] }]) {
    assert.equal(discoverCityView({}, atlas, { ...step, ...invalid }), null);
  }
  const progress = {};
  const result = discoverCityView(progress, atlas, step);
  assert.deepEqual(progress, {});
  assert.deepEqual(result.progress.cityAtlas.atrium, [to.id]);
  assert.equal(discoverCityView(result.progress, atlas, step), null);
  assert.equal(discoverCityView({ cityAtlas: { atrium: 'future' } }, atlas, step), null);
  assert.equal(getCityAtlas(district, { cityAtlas: { atrium: [to.id, to.id, 'unknown'] } }).count, 1);
});

test('the compass points at route bends, then timed runs and active quests before exploration', () => {
  const district = districts[0], atlas = getCityAtlas(district, {});
  const layout = getMosaicCityLayout(district);
  const state = { player: district.spawn, npcs: [{ x: 110, y: 450, hero: { id: 'hero', name: 'Mirelle' } }] };
  const options = { district, atlas, layout, zones: district.zones, lang: 'fr' };
  const read = () => getCityBearing(state, options);
  assert.equal(read().kind, 'vista');
  options.letter = { districtId: 'atrium', type: 'npc', id: 'hero' };
  assert.equal(read().goal.title, 'Mirelle');
  options.objective = { status: 'active', targetId: 'terminal-0', targetType: 'zone' };
  assert.equal(read().kind, 'mission');
  options.lantern = { destination: district.id, marker: { x: 100, y: 110 }, label: 'Lantern' };
  assert.equal(read().kind, 'lantern');
  state.relayRun = { end: 'B' };
  assert.equal(read().goal.x, layout.gate.x);
  state.relayRun.passed = true;
  assert.equal(read().goal.x, layout.sites[1].x);
  state.destination = atlas.views[0];
  state.destinationRoute = { points: [{ x: state.player.x, y: state.player.y + 50 }] };
  assert.equal(read().kind, 'route');
  assert.equal(read().sector, 2);
  assert.equal(read().goal.title, atlas.views[0].title);
});

test('a remote quest can point at its next portal without triggering travel', () => {
  const district = districts[0], atlas = getCityAtlas(district, {});
  const state = { player: { ...district.spawn } };
  const onward = { pendingInteraction: { type: 'portal', journeyTo: 'threads' },
    destination: { x: 1420, y: 520 }, label: 'Gallery' };
  const options = { district, atlas, layout: getMosaicCityLayout(district), zones: [], lang: 'en', onward };
  const bearing = getCityBearing(state, { ...options, lantern: { destination: 'threads' } });
  assert.equal(bearing.kind, 'lantern');
  assert.equal(bearing.goal.title, 'Gallery');
  assert.equal(getCityBearing(state, { ...options, letter: { districtId: 'threads' } }).kind, 'letter');
  assert.deepEqual(state, { player: district.spawn });
});
