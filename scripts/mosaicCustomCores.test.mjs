import test from 'node:test';
import assert from 'node:assert/strict';
import { CUSTOM_CITY_CORES, getCustomCityCore } from '../src/game/mosaicCustomCores.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { filterCityAtlas, getCityAtlasIndex } from '../src/game/mosaicCityAtlas.js';
import { isMosaicSegmentClear, isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { districts } from './fixtures/mosaicDistricts.mjs';

const worlds = districts.filter(getCustomCityCore);
const original = new Set(['Naruto', 'Halo', 'Resident Evil']);

test('the compass limits custom districts to accessible worlds, including completed ones', () => {
  const full = getCityAtlasIndex(districts, {});
  const listed = (index, query) => filterCityAtlas(index, { filter: 'custom', query }).map(x => x.district.universe);
  assert.ok(worlds.length >= 37);
  assert.deepEqual(new Set(listed(full)), new Set(Object.keys(CUSTOM_CITY_CORES)));
  assert.deepEqual(listed(full, 'poudlard'), ['Harry Potter']);
  assert.deepEqual(listed(full, 'konoha').sort(), ['Boruto: Naruto Next Generations', 'Boruto: Two Blue Vortex', 'Naruto']);
  const only = worlds.find(d => d.universe === 'Neon Requiem');
  const party = getCityAtlasIndex([districts[0], only], {
    cityAtlas: { [only.id]: ['horizon', 'residents', 'showcase'] }
  });
  assert.equal(party.complete, 1);
  assert.deepEqual(listed(party), [only.universe]);
  assert.equal(party.total, 6);
  assert.equal(getCustomCityCore({ universe:'constructor', worldW:2880, worldH:1800 }), null);
});

test('each centre owns its geometry, five stops and artwork in the playable room', t => {
  const names = new Set(), geometry = new Set(), streets = new Set();
  for (const district of worlds) {
    const key = district.universe;
    const asset = getCustomCityCore(district);
    for (const method of ['plan', 'ground', 'prop', 'air']) assert.equal(typeof asset[method], 'function', key + ' ' + method);
    const plan = asset.plan(district);
    const closed = getMosaicCityLayout(district);
    const core = closed.landmarks.filter(item => !item.id.startsWith('outer-'));
    assert.ok(core.length >= 10, key);
    assert.deepEqual(closed.paths.slice(0,plan.paths.length), plan.paths, key);
    assert.equal(closed.flow.points.length, 5, key);
    assert.equal(closed.gate.id, 'pass', key);
    assert.deepEqual(closed.sites.map(s => s.label), ['A', 'B'], key);
    const locked = getMosaicLayoutObstacles(closed);
    const open = getMosaicCityLayout(district, { cityRelays: { [district.id]: { A: true, B: true } } });
    assert.ok(isMosaicPositionBlocked(closed.gate, locked), key);
    const unlocked = getMosaicLayoutObstacles(open);
    assert.ok(!isMosaicPositionBlocked(closed.gate, unlocked), key);
    for (const { id, points } of open.paths) {
      for (let i=1; i<points.length; i++) {
        const [x,y] = points[i-1], [u,v] = points[i];
        assert.ok(isMosaicSegmentClear({ x,y }, { x:u,y:v }, unlocked), key + ' ' + id + ' segment ' + i);
      }
    }
    assert.ok(plan.paths.some(({points}) => points.slice(1).some(([x, y], i) =>
      !isMosaicSegmentClear({ x: points[i][0], y: points[i][1] }, { x,y }, locked))), key + ' shortcut');
    names.add(plan.flow.fr);
    streets.add(JSON.stringify(plan.paths.map(p=>p.points)));
    geometry.add(JSON.stringify(core.map(b=>[b.x,b.y,b.w,b.h])));
    if (original.has(key)) continue;
    const preview = { ...district, worldW: 1920, worldH: 1180 };
    assert.equal(getCustomCityCore(preview), null, key);
    assert.notDeepEqual(plan.paths, getMosaicCityLayout(preview).paths, key);
    assert.ok(asset.brief.length > 65, key);
    assert.ok(asset.sprites.pass && Object.keys(asset.sprites).length >= 4, key);
    for (const [id, brief] of Object.entries(asset.sprites)) {
      assert.ok(core.some(prop => prop.id === id), key + ' ' + id);
      assert.ok(brief.length > 30, key + ' ' + id);
    }
    t.diagnostic(key + ' · ' + core.length + ' footprints · ' + plan.paths.length + ' streets');
  }
  for(const set of [geometry, streets, names]) assert.equal(set.size, worlds.length);
});
