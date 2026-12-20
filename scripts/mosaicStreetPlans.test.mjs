import test from 'node:test';
import assert from 'node:assert/strict';
import { STREET_ROUTES } from '../src/game/mosaicStreetRoutes.js';
import { districts, obstaclesFor } from './fixtures/mosaicDistricts.mjs';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
import { isMosaicSegmentClear, isMosaicPositionBlocked, advanceMosaicPlayer } from '../src/game/mosaicCityRuntime.js';

const local = districts.filter(d => d.universe);
const districtOf = universe => local.find(d => d.universe === universe);

function walk(district, ...waypoints) {
  const state = { player: { ...district.spawn }, obstacles: obstaclesFor(district) };
  for (const [x, y] of waypoints) {
    state.destination = { x, y };
    for (let frame = 0; frame < 600 && state.destination; frame++) {
      const from = { ...state.player };
      advanceMosaicPlayer(state, district, 50);
      assert.ok(isMosaicSegmentClear(from, state.player, state.obstacles));
    }
    assert.ok(Math.hypot(x - state.player.x, y - state.player.y) < 1, JSON.stringify(state.player));
  }
}

test('the outpost has solid fissures, a narrow deck between the piers and a way around the port ramp', () => {
  const district = districtOf('Halo');
  const layout = getMosaicCityLayout(district);
  assert.equal(layout.flow.en, 'Hangar uplink');
  const obstacles = obstaclesFor(district);
  for (const slot of ['rift-bay', 'rift-well', 'rift-spire', 'rift-west', 'rift-east', 'rift-north']) {
    const gap = layout.landmarks.find(x => x.id === slot);
    assert.ok(gap.w >= 140 && isMosaicPositionBlocked(gap, obstacles));
  }
  assert.ok(isMosaicSegmentClear({ x: 830, y: 380 }, { x: 830, y: 604 }, obstacles));
  for (const x of [710, 960]) {
    assert.equal(isMosaicSegmentClear({ x, y: 380 }, { x, y: 604 }, obstacles), false);
  }
  walk(district, [830, 362], [1410, 205], [1370, 580], [1340, 770], [520, 760], [545, 1020], [820, 910]);
});

test('the station separates the boulevard from the back alley, with streets on both sides', () => {
  const district = districtOf('Resident Evil');
  const layout = getMosaicCityLayout(district);
  const obstacles = obstaclesFor(district);
  assert.equal(layout.landmarks.filter(b => b.id.startsWith('car-')).length, 3);
  assert.equal(layout.landmarks.filter(b => b.id.startsWith('shop-')).length, 2);
  assert.equal(isMosaicSegmentClear({x:890,y:610}, {x:890,y:340}, obstacles), false);
  for (const x of [545,1206]) {
    assert.ok(isMosaicSegmentClear({x,y:610}, {x,y:340}, obstacles));
  }
  walk(district, [890,550], [740,330], [505,285], [410,545], [515,775], [550,1000], [1240,825], [1380,570], [820,910]);
});

test('street networks remain identical in both languages and vary beyond decorative tints and place names', t => {
  const patterns = new Set(), districtsByPins = new Set();
  for (const district of local) {
    const layout = getMosaicCityLayout(district);
    const en = { ...district, place: getUniverseHubPlace(district.universe, 'en') };
    assert.deepEqual(getMosaicCityLayout(en), layout);
    const obstacles = getMosaicLayoutObstacles(layout);
    assert.equal(new Set(obstacles.map(o => o.id)).size, obstacles.length);
    assert.equal(new Set(layout.paths.map(p => p.id)).size, layout.paths.length);
    assert.ok(!isMosaicPositionBlocked(district.spawn, obstacles));
    for (const { id, points } of layout.paths) {
      for (let i=1; i<points.length; i++) {
        assert.notDeepEqual(points[i], points[i-1], district.id + ' ' + id);
      }
    }
    // Ignore precise dimensions, coordinates, aliases and palette. A fork,
    // a ramp or a different junction must change to get a new network.
    patterns.add(layout.paths.map(p => p.id).join('/'));
    districtsByPins.add(JSON.stringify(layout.flow.points));
  }
  assert.ok(patterns.size > 24);
  assert.equal(districtsByPins.size, local.length);
  t.diagnostic(patterns.size + ' combinations of forks, ramps and quays, ' + districtsByPins.size + ' distinct ring routes');
});

test('a full street group clears portals, the sealed shortcut, rings, services and every other resident', async t => {
  const { mosaicResidentArrivals } = await import('../src/game/mosaicStreetResidents.js');
  const { getMosaicZoneAnchor, getMosaicSceneObstacles } = await import('../src/game/mosaicCityRuntime.js');
  const { MOSAIC_RESIDENT_GROUP_SIZE } = await import('../src/game/mosaicResidents.js');
  const residents = Array.from({ length: MOSAIC_RESIDENT_GROUP_SIZE }, (_, id) => ({ id: 'guest-' + id }));
  const zones = [
    { id: 'plaza', action: 'talk', x: 610, y: 280, w: 640, h: 280 },
    { id: 'memory', action: 'codex', x: 190, y: 710, w: 430, h: 205 },
    { id: 'breach', action: 'mission', x: 1245, y: 710, w: 430, h: 205 },
    { id: 'core', action: 'anchor', x: 760, y: 875, w: 400, h: 150 },
    ...[568,808,1048].map(x => ({ id: 'case-' + x, action: 'exhibit', x, y: 618, w: 64, h: 64 }))
  ];
  let count = 0;
  for (const room of local) {
    const district = { ...room, portals: [{ x: 820, y: 910 }] };
    const layout = getMosaicCityLayout(district);
    const obstacles = [...getMosaicSceneObstacles(district, zones), ...getMosaicLayoutObstacles(layout)];
    const incoming = mosaicResidentArrivals({ district, layout, residents, zones, obstacles });
    assert.equal(incoming.length, residents.length);
    const free = [district.spawn, ...district.portals, ...layout.sites, ...zones.slice(1).map(getMosaicZoneAnchor)];
    const gap = (a,b) => Math.hypot(a.x - b.x, a.y - b.y);
    for (const point of incoming) {
      assert.equal(isMosaicPositionBlocked(point, obstacles), false, room.id);
      assert.ok(free.every(item => gap(item, point) >= 100), room.id);
      assert.ok(layout.flow.points.every(item => gap(item, point) >= 74), room.id);
      assert.ok(gap(layout.gate, point) >= 135, room.id);
      free.push(point);
      count++;
    }
  }
  t.diagnostic(count + ' arrival spots clear across ' + local.length + ' local districts');
});

test('new mission scenery repositions a cached resident only if the solid covers their feet or home', async () => {
  const { mosaicResidentArrivals } = await import('../src/game/mosaicStreetResidents.js');
  const district = districtOf('Nexus de Convergence');
  const layout = getMosaicCityLayout(district);
  const scene = {
    district, layout, residents: [{ id: 'a' }, { id: 'b' }],
    zones: [{ id: 'plaza', action: 'talk', x: 610, y: 280, w: 640, h: 280 }],
    obstacles: obstaclesFor(district)
  };
  const [a, b] = mosaicResidentArrivals(scene);
  for (const blocked of [a, { ...a, baseX: a.x, baseY: a.y, y: a.y + 32 }]) {
    const cache = new Map([['a', blocked], ['b', b]]);
    const obstacles = [...scene.obstacles, { id: 'new-marker', x: a.x - 22, y: a.y - 16, w: 44, h: 10 }];
    const [moved, unchanged] = mosaicResidentArrivals({ ...scene, cache, obstacles });
    assert.notEqual(moved, blocked);
    assert.ok(!isMosaicPositionBlocked(moved, obstacles));
    assert.equal(unchanged, b);
    assert.equal(cache.get('a'), blocked);
  }
});

test('each street direction describes a local crossing, with its own intersections and bilingual title', () => {
  const ordinary = local.filter(d => !['Resident Evil','Halo'].includes(d.universe));
  assert.deepEqual(new Set(Object.keys(STREET_ROUTES)), new Set(ordinary.map(d => d.universe)));
  const routes = new Set(), titles = new Set(), names = new Set();
  for (const district of ordinary) {
    const [blocks, exits, quays, fr, en] = STREET_ROUTES[district.universe];
    assert.match(blocks, /^[NSMF]{5}$/);
    assert.match(exits, /^[01234]{2,5}$/);
    assert.equal([...new Set(exits)].sort().join(''), exits);
    assert.match(quays, /^[EWB-]$/);
    const layout = getMosaicCityLayout(district);
    assert.deepEqual([layout.flow.fr, layout.flow.en], [fr,en]);
    // Keep checking the original intersections in compact campaign previews.
    const preview = getMosaicCityLayout({ ...district, worldW:1920, worldH:1180 });
    assert.deepEqual([preview.flow.fr, preview.flow.en], [fr,en]);
    const sections = preview.paths.map(p=>p.id);
    for (let n = 0; n < 5; n++) {
      assert.equal(sections.includes('ramp-' + n), exits.includes(String(n)));
      assert.equal(sections.includes('fork-' + n), blocks[n] === 'F');
    }
    assert.equal(sections.includes('slip-west'), 'WB'.includes(quays));
    assert.equal(sections.includes('slip-east'), 'EB'.includes(quays));
    routes.add([blocks,exits,quays].join('/'));
    titles.add(fr);
    names.add(en);
  }
  for (const values of [routes, titles, names]) assert.equal(values.size, ordinary.length);
});
