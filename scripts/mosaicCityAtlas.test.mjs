import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { getCityAtlas, getCityAtlasIndex, discoverCityView, getCityBearing, filterCityAtlas, cityRelayProgress,
  filterCityRelays, accessibleDistricts } from '../src/game/mosaicCityAtlas.js';
import { getMosaicAtlasLeg, getMosaicJourneyPage } from '../src/game/mosaicCityJourneys.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles, getMosaicRelayZones } from '../src/game/mosaicCityLayout.js';
import { activateMosaicRelay, advanceMosaicRelay, summarizeCityRelays } from '../src/game/mosaicCityRelays.js';
import { getMosaicUniverseCatalog, getMosaicDestinationView, advanceMosaicPlayer, getMosaicSceneObstacles, isMosaicPositionBlocked, resolveMosaicInteraction,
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

test('all districts support a three-stop walk and save reload without touching quests or economy', t => {
  const terrains = new Set(districts.map(d => d.place?.type || d.id));
  const original = { activeId: 'ongoing', records: {}, cityRelays: { other: { A: true } }, cityAtlas: { unavailable: ['horizon'] } };
  let progress = structuredClone(original);
  for (const district of districts) {
    const obstacles = obstaclesFor(district), state = { player: { ...district.spawn }, obstacles };
    for (const target of getCityAtlas(district, progress).views) {
      const atlas = getCityAtlas(district, progress);
      const request = { from: district.id, to: district.id, vistaId: target.id };
      const leg = getMosaicAtlasLeg({ [district.id]: district }, request, state, progress, 'en');
      assert.equal(leg.destination.vistaId, target.id);
      Object.assign(state, leg);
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
  assert.equal(index.complete, districts.length);
  assert.equal(index.seen, 3 * districts.length);
  assert.deepEqual(filterCityAtlas(index), []);
  t.diagnostic(index.seen + '/' + 3 * districts.length + ' discoveries and reloads on ' + terrains.size + ' terrain types');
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

test('atlas index ranks two discoveries ahead of one, includes unstarted districts, and never leaks notes', () => {
  const saved = { cityAtlas: { atrium: ['watch', 'watch'], archives: ['ink', 'reading', 'future'],
    forge: ['drive', 'copper', 'alloy'], dormant: ['horizon'] } };
  const rooms = districts.slice(0, 4);
  const index = getCityAtlasIndex(rooms, saved, 'fr');
  const ids = options => filterCityAtlas(index, options).map(entry => entry.district.id);
  assert.deepEqual(ids({ currentId: 'atrium' }), ['archives', 'atrium', 'threads']);
  assert.deepEqual(ids({ filter: 'started' }), ['archives', 'atrium']);
  assert.deepEqual(ids({ filter: 'new' }), ['threads']);
  assert.deepEqual(ids({ filter: 'complete' }), ['forge']);
  assert.deepEqual(ids({ filter: 'all', query: ' ENCRIER ' }), ['archives']);
  assert.deepEqual(ids({ filter: 'all', query: 'alleE des' }), ['atrium']);
  assert.deepEqual(ids({ query: 'dormant' }), []);
  const english = getCityAtlasIndex(rooms, saved, 'en');
  assert.equal(filterCityAtlas(english, { query: 'Awning walk' })[0].district.id, 'atrium');
  assert.deepEqual([index.seen, index.total, index.complete, index.entries.length], [6, 12, 1, 4]);
  assert.ok(index.entries.every(entry => entry.views.every(view => !('note' in view))));
});

test('all catalog lookouts have an explicit route through the correct Gallery page, including empty districts', t => {
  const index = getCityAtlasIndex(districts, {});
  const graph = Object.fromEntries(districts.map(d => [d.id, { ...d }]));
  const portal = target => ({ id: 'to-' + target, x: 830, y: 430, label: target, target });
  graph.atrium.portals = ['archives', 'forge', 'threads'].map(portal);
  let count = 0;
  for (const { district, views } of filterCityAtlas(index)) {
    const page = district.universe ? getMosaicJourneyPage(worlds, district.universe) : 0;
    const visible = getMosaicDestinationView(worlds, { page }).items;
    graph.threads.portals = visible.map(name => portal(districts.find(d => d.universe === name).id));
    for (const { id: vistaId } of views) {
      const request = { from: 'atrium', to: district.id, vistaId };
      const state = { player: { ...district.spawn } };
      for (const expected of district.universe ? ['threads', district.id] : district.id === 'atrium' ? [] : [district.id]) {
        const leg = getMosaicAtlasLeg(graph, request, state, {}, 'fr');
        assert.deepEqual(leg.pendingInteraction, { id: 'to-' + expected, type: 'portal', journeyTo: district.id, vistaId });
        request.from = expected;
      }
      const arrival = getMosaicAtlasLeg(graph, request, state, {}, 'fr');
      const target = getCityAtlas(district, {}).views.find(view => view.id === vistaId);
      assert.deepEqual(arrival.destination, { x: target.x, y: target.y, vistaId });
      assert.equal(arrival.pendingInteraction, null);
      assert.deepEqual(state.player, district.spawn);
      count++;
    }
  }
  assert.equal(count, index.total);
  assert.equal(index.entries.length, districts.length);
  t.diagnostic(count + '/' + index.total + ' named routes, ' + districts.length + ' accessible districts');
});

test('a visit at a restored rose requires a clear step and can be overridden before moving', () => {
  const district = districts[0], graph = { atrium: district, archives: districts[1] };
  const request = { from: 'atrium', to: 'atrium', vistaId: 'water' };
  const atlas = getCityAtlas(district, {}), { x, y } = atlas.views[0];
  const state = { player: { x, y }, obstacles: obstaclesFor(district) };
  for (const invalid of [{ vistaId: 'ink' }, { to: '__proto__' }, { to: 'missing' }, { to: 'archives', vistaId: 'ink' }]) {
    assert.equal(getMosaicAtlasLeg(graph, { ...request, ...invalid }, state, {}, 'fr'), null);
  }
  const leg = getMosaicAtlasLeg(graph, request, state, {}, 'fr');
  Object.assign(state, leg);
  assert.equal(advanceMosaicPlayer(state, district, 0), 0);
  const from = { ...state.player };
  const distance = advanceMosaicPlayer(state, district, 30);
  assert.ok(distance > 0);
  const result = discoverCityView({}, atlas, { districtId: 'atrium', from, to: state.player, distance, obstacles: state.obstacles });
  assert.deepEqual(result.progress.cityAtlas, { atrium: ['water'] });
  state.keys = { a: true };
  advanceMosaicPlayer(state, district, 20);
  assert.equal(state.destination, null);
  assert.equal(state.pendingInteraction, null);
});

test('relay index prioritises one remaining switch and keeps inaccessible records out of the totals', () => {
  const saved = { cityRelays: {
    forge: { A: true, B: true, bestMs: 12000 },
    archives: { B: true, bestMs: 1 },
    atrium: { A: true, B: true, bestMs: -5 },
    threads: { A: 'true', B: 1 },
    'universe-inactive': { A: true, B: true, bestMs: 7000 }
  } };
  const rooms = accessibleDistricts([], 'fr');
  const { entries } = getCityAtlasIndex(rooms, saved, 'fr');
  const summary = cityRelayProgress([], saved, 'fr');
  assert.deepEqual(summary, summarizeCityRelays(entries));
  assert.deepEqual(summary, { lit: 5, total: 8, opened: 2, districts: 4, timed: 1,
    next: { districtId: 'archives', relayId: 'relay-A', label: 'Archives A.R.C.A.', universe: null } });
  assert.equal(cityRelayProgress(['Inactive'], saved).timed, 2);
  assert.equal(cityRelayProgress([], saved, 'en').next.label, 'A.R.C.A. Archives');
  const ids = options => filterCityRelays(entries, options).map(entry => entry.district.id);
  assert.deepEqual(ids({ currentId: 'threads' }), ['archives', 'threads']);
  assert.deepEqual(ids({ filter: 'trial' }), ['atrium']);
  assert.deepEqual(ids({ filter: 'timed' }), ['forge']);
  assert.deepEqual(ids({ query: 'gálerie' }), ['threads']);
  assert.equal(saved.cityRelays['universe-inactive'].bestMs, 7000);
});

test('relay targets across all districts require physical interaction and a real gate crossing for a time', t => {
  const graph = Object.fromEntries(districts.map(d => [d.id, { ...d }]));
  const portal = target => ({ id: 'to-' + target, x: 830, y: 430, label: target, target });
  graph.atrium.portals = ['archives', 'forge', 'threads'].map(portal);
  const known = new Map(districts.map(d => [d.universe, d.id]));
  let progress = { cityRelays: { absent: { A: true } }, activeId: 'retained' };
  let walked = 0;
  for (const district of districts) {
    const id = district.id;
    const page = district.universe ? getMosaicJourneyPage(worlds, district.universe) : 0;
    graph.threads.portals = getMosaicDestinationView(worlds, { page }).items.map(name => portal(known.get(name)));
    const state = { player: { ...district.spawn }, obstacles: obstaclesFor(district) };
    const layout = getMosaicCityLayout(district, progress);
    const scene = { zones: getMosaicRelayZones(layout, 'en') };
    let tick = 0;
    function walk(run = null, gate = null) {
      for (let frame = 0; frame < 800 && state.destination; frame++) {
        const moved = advanceMosaicPlayer(state, district, 50);
        assert.ok(moved <= 7.051);
        tick += 3;
        if (run) run = advanceMosaicRelay(run, district, gate, state.player, moved);
      }
      assert.equal(state.destination, null, id);
      return run;
    }
    for (const site of layout.sites) {
      const request = { from: 'atrium', to: id, vistaId: site.id };
      for (const target of district.universe ? ['threads', id] : id === 'atrium' ? [] : [id]) {
        const leg = getMosaicAtlasLeg(graph, request, state, progress, 'en');
        assert.deepEqual(leg.pendingInteraction, { id: 'to-' + target, type: 'portal', journeyTo: id, vistaId: site.id });
        request.from = target;
      }
      const leg = getMosaicAtlasLeg(graph, request, state, progress, 'en');
      assert.equal(leg.pendingInteraction, null);
      assert.match(leg.label, /^Relay [AB]/);
      Object.assign(state, leg);
      walk();
      const hit = resolveMosaicInteraction(state.player, scene);
      assert.equal(hit?.id, site.id);
      assert.equal(progress.cityRelays[id]?.[site.label], undefined);
      progress = activateMosaicRelay(progress, district, hit, null, tick, 'en').progress;
      if (site.label === 'A') {
        const bearing = getCityBearing(state, { district, atlas: getCityAtlas(district, progress),
          layout: getMosaicCityLayout(district, progress), zones: scene.zones, lang: 'en' });
        assert.equal(bearing.kind, 'relay');
        assert.equal(bearing.goal.label, 'B');
      }
      walked++;
    }
    const open = getMosaicCityLayout(district, progress);
    state.obstacles = [...getMosaicSceneObstacles(district, district.zones), ...getMosaicLayoutObstacles(open)];
    const { run } = activateMosaicRelay(progress, district, resolveMosaicInteraction(state.player, scene), null, tick, 'en');
    assert.equal(run.start, 'B');
    state.destination = open.gate;
    const crossed = walk(run, open.gate);
    assert.ok(crossed.passed, id);
    state.destination = open.sites[0];
    const arrival = walk(crossed, open.gate);
    progress = activateMosaicRelay(progress, district, resolveMosaicInteraction(state.player, scene), arrival, tick, 'en').progress;
    assert.ok(progress.cityRelays[id].bestMs > 0);
  }
  const reloaded = normalizeMosaicCharacterMissions(sanitizeSaveCore(JSON.parse(JSON.stringify({
    activityProgress: { mosaicCharacterMissions: progress }
  }))).activityProgress.mosaicCharacterMissions);
  const summary = cityRelayProgress(worlds, reloaded);
  assert.equal(summary.next, null);
  assert.equal(summary.lit, walked);
  assert.equal(summary.total, walked);
  assert.equal(summary.opened, districts.length);
  assert.equal(summary.timed, districts.length);
  assert.equal(reloaded.activeId, 'retained');
  assert.deepEqual(reloaded.cityRelays.absent, { A: true });
  t.diagnostic(walked + ' relay routes, ' + summary.opened + ' gates, ' + summary.timed + ' time trials after reload');
});

test('a manual trial gives collision-free directions in both senses without walking or validating a crossing', t => {
  let routes = 0, bends = 0, direct = 0;
  for (const district of districts) {
    const progress = { cityRelays: { [district.id]: { A: true, B: true } } };
    const layout = getMosaicCityLayout(district, progress);
    const atlas = getCityAtlas(district, progress);
    const obstacles = [...getMosaicSceneObstacles(district, district.zones), ...getMosaicLayoutObstacles(layout)];
    for (const [start, finish] of [layout.sites, [...layout.sites].reverse()]) {
      const state = { player: { x: start.x, y: start.y }, obstacles,
        relayRun: { districtId: district.id, start: start.label, end: finish.label, passed: false, started: 10 } };
      const read = () => getCityBearing(state, { district, atlas, layout, zones: district.zones, lang: 'fr' });
      const clear = isMosaicSegmentClear(start, layout.gate, obstacles)
        && isMosaicSegmentClear(layout.gate, finish, obstacles);
      if (clear) direct++;
      for (const target of [layout.gate, finish]) {
        const before = { ...state.player };
        const passed = state.relayRun.passed;
        const bearing = read();
        assert.equal(bearing.kind, 'race');
        assert.ok(bearing.trail.length, district.id);
        assert.deepEqual(bearing.turn, bearing.trail[0]);
        assert.deepEqual(read().trail, bearing.trail);
        assert.deepEqual(state.player, before);
        assert.equal(state.relayRun.passed, passed);
        assert.equal(state.destination, undefined);
        let from = before;
        for (const point of bearing.trail) {
          assert.ok(isMosaicSegmentClear(from, point, obstacles), district.id);
          from = point;
        }
        bends += bearing.trail.length - 1;
        assert.deepEqual(from, { x: target.x, y: target.y });
        state.player = { ...from };
        state.relayRun = advanceMosaicRelay(state.relayRun, district, layout.gate, state.player, 1);
        assert.ok(state.relayRun.passed);
      }
      state.relayRun = null;
      assert.ok(!read()?.trail);
      assert.equal(progress.cityRelays[district.id].bestMs, undefined);
      routes++;
    }
  }
  assert.equal(routes, districts.length * 2);
  assert.ok(bends > 0);
  t.diagnostic(direct + ' straight paths clear, ' + routes + ' guided paths clear, ' + bends + ' bends');
});
