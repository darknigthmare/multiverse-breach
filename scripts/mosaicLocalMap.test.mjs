import test from 'node:test';
import assert from 'node:assert/strict';
import { localHatches, localMapDestinations, localMapInk, localMapRoute, scenicStops } from '../src/game/mosaicLocalMap.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles, getMosaicZoneAnchor, isMosaicSegmentClear, isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { getCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { drawCityMiniStreets } from '../src/game/mosaicCityWayfinding.js';
import { districts } from './fixtures/mosaicDistricts.mjs';

const worlds = districts.filter(d => d.universe);
test('the 24 ground legends each define their own survey colours, leaving the central halls alone', () => {
  const styles = new Set();
  assert.equal(worlds.length, 525);
  for (const district of worlds) {
    const ink = localMapInk(district);
    assert.ok(ink && district.place.landmark, district.universe);
    assert.ok(localHatches[ink.hatch].startsWith('M'));
    for (const key of ['street', 'structure', 'paper', 'accent']) assert.match(ink[key], /^#[a-f0-9]{6}$/i);
    styles.add(ink.paper + ink.street);
  }
  assert.equal(styles.size, 24);
  for (const district of districts.filter(d => !d.universe)) assert.equal(localMapInk(district), null);
  assert.equal(localMapInk({ universe: 'Test', place: { biome: 'constructor' } }), null);
});

test('both local languages preserve every live service and vista, and reverse crossings number their rings in walking order', () => {
  for (const district of worlds) {
    const layout = getMosaicCityLayout(district);
    const atlas = getCityAtlas(district, {});
    const station = { ...district, portals: [{ id: 'exit', label: 'Exit', x: 820, y: 910 }] };
    const services = district.zones.map(z => ({ ...z, ...getMosaicZoneAnchor(z) }));
    const normal = localMapDestinations(station, layout, atlas, services, 'fr');
    const reversed = localMapDestinations(station, layout, atlas, services, 'en', { reverse: true });
    assert.deepEqual(normal.map(s => s.key), reversed.map(s => s.key));
    assert.equal(new Set(normal.map(s => s.key)).size, normal.length);
    assert.deepEqual(normal.map(s => s.point), [...services, ...station.portals, ...layout.sites, ...layout.promenades, ...atlas.views, ...layout.flow.points]);
    assert.deepEqual(reversed.slice(-5).map(s => s.point), [...layout.flow.points].reverse());
    assert.ok(!normal.some(s => s.key === 'gate'));
    const opened = getMosaicCityLayout(district, { cityRelays: { [district.id]: { A: true, B: true } } });
    assert.equal(localMapDestinations(station, opened, atlas, services, 'en').find(s => s.key === 'gate').point, opened.gate);
  }
});

test('paths shown at the spawn bend round real closed gates and reach every service and lookout', t => {
  let total = 0, bent = 0;
  for (const d of worlds) {
    const layout = getMosaicCityLayout(d);
    const obstacles = [...getMosaicSceneObstacles(d, d.zones), ...getMosaicLayoutObstacles(layout)];
    const points = [...d.zones.map(getMosaicZoneAnchor), ...getCityAtlas(d, {}).views, ...layout.sites, ...layout.promenades, ...layout.flow.points, { x: 820, y: 910 }];
    for (const dest of points) {
      const route = localMapRoute(d.spawn, dest, d, obstacles);
      assert.ok(route, d.universe);
      const walk = route.path.split(' ').map(pair => {
        const [x, y] = pair.split(',').map(Number);
        return { x, y };
      });
      if (walk.length > 2) bent++;
      assert.ok(Math.hypot(walk.at(-1).x - dest.x, walk.at(-1).y - dest.y) <= 34, d.universe + ' ' + dest.x + ',' + dest.y);
      let distance = 0;
      for (let i = 1; i < walk.length; i++) {
        assert.ok(!isMosaicPositionBlocked(walk[i], obstacles), d.universe);
        assert.ok(isMosaicSegmentClear(walk[i-1], walk[i], obstacles), d.universe);
        distance += Math.hypot(walk[i-1].x - walk[i].x, walk[i-1].y - walk[i].y);
      }
      assert.equal(Math.round(distance), route.length);
      total++;
    }
  }
  assert.equal(total, worlds.length * 20);
  assert.ok(bent > 0);
  assert.equal(localMapRoute({ x: 55, y: 100 }, { x: 345, y: 100 }, { worldW: 400, worldH: 200 },
    [{ x: 160, y: 0, w: 80, h: 200 }]), null);
  t.diagnostic(JSON.stringify({ worlds: worlds.length, total, bent }));
});

test('the HUD paints solid footprints to scale, while the gate is reserved for its live overlay', () => {
  const district = worlds.find(d => d.universe === 'Halo');
  const layout = getMosaicCityLayout(district);
  let balance = 0;
  const strokes = [], floors = [];
  const ctx = new Proxy({
    save() { balance++; }, restore() { balance--; },
    strokeRect(...rect) { strokes.push(rect); },
    fillRect(...rect) { floors.push([this.fillStyle, rect]); }
  }, { get: (t, key) => t[key] ?? (() => {}) });
  const sx = .1, sy = .08;
  drawCityMiniStreets(ctx, layout, getCityAtlas(district, {}), district.zones, { x: 40, y: 25, w: 192, h: 94.4, sx, sy, district });
  assert.equal(balance, 0);
  assert.equal(floors[0][0], localMapInk(district).paper);
  assert.deepEqual(strokes.slice(1), layout.landmarks.filter(item => item.kind !== 'gate').map(b =>
    [(b.x - b.w/2) * sx, (b.y - b.h/2) * sy, b.w * sx, b.h * sy]));
});

test('scenery visits stop on a free approach beside a real prop in every district', t => {
  let total = 0;
  for (const d of worlds) {
    const layout = getMosaicCityLayout(d);
    const obstacles = [...getMosaicSceneObstacles(d, d.zones), ...getMosaicLayoutObstacles(layout)];
    const stops = scenicStops(d, layout, obstacles, 'fr');
    assert.ok(stops.length, d.universe);
    assert.deepEqual(stops.map(s => s.key), scenicStops(d, layout, obstacles, 'en').map(s => s.key));
    assert.equal(new Set(stops.map(s => s.key)).size, stops.length);
    for (const {key, point, prop} of stops) {
      const title = d.universe + ' ' + key;
      assert.notEqual(prop.id, layout.gate.id);
      const gap = Math.hypot(Math.max(0, Math.abs(point.x - prop.x) - prop.w / 2), Math.max(0, Math.abs(point.y - prop.y) - prop.h / 2));
      assert.ok(gap <= 72, title + ' approach too far ' + gap);
      assert.ok(!isMosaicPositionBlocked(point, obstacles), title);
      const route = localMapRoute(d.spawn, point, d, obstacles);
      assert.ok(route, title);
      assert.equal(route.path.split(' ').at(-1), point.x + ',' + point.y, title);
      total++;
    }
  }
  t.diagnostic(total + ' scenic approaches with the gate closed');
});

test('matching scenery IDs retain the local meaning of their labels', () => {
  function name(universe, id) {
    const d = worlds.find(room => room.universe === universe);
    const layout = getMosaicCityLayout(d);
    return scenicStops(d, layout, getMosaicLayoutObstacles(layout), 'en').find(s => s.prop.id === id).label;
  }
  assert.match(name('Resident Evil', 'station'), /Police station/);
  assert.match(name('Final Fantasy VII', 'station'), /Elevated station/);
  assert.match(name('Naruto', 'ramen'), /Ichiraku/);
  assert.match(name('Cyberpunk', 'ramen'), /Noodle stall/);
});
