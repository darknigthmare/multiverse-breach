import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { universeLayout } from '../src/game/mosaicStreetDistricts.js';
import { extendMosaicDistrict } from '../src/game/mosaicOuterDistrict.js';
import {
  isMosaicPositionBlocked, isMosaicSegmentClear, getMosaicSceneObstacles, planMosaicPath
} from '../src/game/mosaicCityRuntime.js';

const towns = districts.filter(d => d.universe && d.universe !== 'Naruto');
const rectsOverlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const coord = ([x, y]) => ({ x, y });

test('outer streets preserve every old landmark and have real entrances on both sides of the sealed relay', t => {
  const shapes = new Set(), networks = new Set(), labels = [new Set(), new Set()];
  let streetCount = 0;
  for (const room of towns) {
    const core = universeLayout(room);
    const layout = extendMosaicDistrict(room, core);
    const english = { ...room, place: getUniverseHubPlace(room.universe, 'en') };
    assert.deepEqual(extendMosaicDistrict(english, universeLayout(english)), layout);
    assert.deepEqual(layout.landmarks.slice(0, core.landmarks.length), core.landmarks);
    assert.deepEqual(layout.paths.slice(0, core.paths.length), core.paths);
    assert.deepEqual(layout.sites, core.sites);
    assert.deepEqual(layout.flow, core.flow);
    const keys = [...layout.paths, ...layout.landmarks, ...layout.sites, ...layout.promenades].map(item => item.id);
    // Streets and buildings may share an original name, e.g. the lookout.
    for (const item of [...layout.paths.slice(core.paths.length), ...layout.landmarks.slice(core.landmarks.length), ...layout.promenades]) {
      assert.ok(item.id.startsWith('outer-'), item.id);
      assert.equal(keys.filter(key => key === item.id).length, 1, item.id);
    }
    const solid = getMosaicLayoutObstacles(layout);
    const added = solid.slice(core.landmarks.length);
    assert.ok(added.length >= 16, room.universe);
    for (const box of added) {
      assert.ok(box.x >= 1920 || box.y >= 1180, box.id);
      assert.ok(box.x >= 0 && box.x + box.w <= 2880 && box.y >= 0 && box.y + box.h <= 1800);
      assert.ok(isMosaicPositionBlocked({ x: box.x + box.w / 2, y: box.y + box.h / 2 }, solid));
      assert.ok(!solid.some(other => other !== box && rectsOverlap(box, other)), box.id);
    }
    const open = solid.filter(item => item.id !== 'landmark-pass');
    const streets = layout.paths.slice(core.paths.length);
    for (const street of layout.paths) {
      const blocks = street.id.startsWith('outer-') ? solid : open;
      const points = street.points.map(coord);
      assert.ok(points.length > 1, street.id);
      for (let i = 1; i < points.length; i++) {
        assert.ok(isMosaicSegmentClear(points[i - 1], points[i], blocks), room.universe + ' ' + street.id);
      }
    }
    streetCount += streets.length;
    shapes.add(JSON.stringify(added));
    networks.add(streets.map(item => item.id).join('/'));
    assert.equal(layout.promenades.length, 3);
    for (const { fr, en } of layout.promenades) {
      assert.ok(fr && en);
      labels[0].add(fr);
      labels[1].add(en);
    }
  }
  assert.equal(shapes.size, towns.length);
  assert.ok(networks.size > towns.length * 0.75);
  for (const lang of labels) assert.equal(lang.size, 3 * towns.length);
  t.diagnostic(shapes.size + ' extensions, ' + networks.size + ' street networks, ' + streetCount + ' new streets');
});

test('each new destination lies on the streets and can be reached from the old spawn with the relay shut', t => {
  let total = 0;
  for (const district of towns) {
    assert.equal(district.worldW, 2880);
    assert.equal(district.worldH, 1800);
    const layout = getMosaicCityLayout(district);
    assert.equal(layout.promenades.length, 3);
    const solid = [...getMosaicLayoutObstacles(layout), ...getMosaicSceneObstacles(district, district.zones)];
    for (const { id, x, y } of layout.promenades) {
      const target = { x, y };
      const label = district.universe + ' ' + id;
      assert.ok(x > 1950 || y > 1220, label);
      assert.ok(!isMosaicPositionBlocked(target, solid), label);
      assert.ok(layout.paths.some(p => p.points.some(([a, b]) => a === x && b === y)), label);
      const route = planMosaicPath(district.spawn, target, district, solid);
      assert.deepEqual(route.at(-1), target, label);
      for (const [i, step] of route.entries()) {
        assert.ok(isMosaicSegmentClear(route[i - 1] || district.spawn, step, solid), label);
      }
      total++;
    }
  }
  t.diagnostic(total + ' destination routes with locked gates');
});
