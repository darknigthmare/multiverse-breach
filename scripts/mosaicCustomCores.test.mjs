import test from 'node:test';
import assert from 'node:assert/strict';
import { CUSTOM_CITY_CORES, getCustomCityCore } from '../src/game/mosaicCustomCores.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { CITY_STORIES, getCityStory } from '../src/game/mosaicCityStories.js';
import { cityAlbum } from '../src/game/mosaicPostcards.js';
import { filterCityAtlas, getCityAtlas, getCityAtlasIndex } from '../src/game/mosaicCityAtlas.js';
import { getMosaicSceneObstacles, getMosaicZoneAnchor, isMosaicSegmentClear, isMosaicPositionBlocked, planMosaicPath } from '../src/game/mosaicCityRuntime.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { DLC_PACK_MANIFESTS } from '../DLC/index.js';

const worlds = districts.filter(getCustomCityCore);
test('each DLC with a dedicated place profile has a playable custom centre', () => {
  const dedicated = DLC_PACK_MANIFESTS.filter(p => p.modules.some(m => m.path === 'data/mosaicUniversePlaces.js'));
  assert.ok(dedicated.length >= 40);
  const names = new Set(worlds.map(d => d.universe));
  assert.deepEqual(dedicated.filter(p => !names.has(p.universe)).map(p => p.universe), []);
});

const original = new Set(['Naruto', 'Halo', 'Resident Evil']);

test('the compass limits custom districts to accessible worlds, including completed ones', () => {
  const full = getCityAtlasIndex(districts, {});
  const listed = (index, query) => filterCityAtlas(index, { filter: 'custom', query }).map(x => x.district.universe);
  assert.ok(worlds.length === 525);
  assert.deepEqual(new Set(listed(full)), new Set(Object.keys(CUSTOM_CITY_CORES)));
  assert.deepEqual(listed(full, 'poudlard'), ['Harry Potter']);
  assert.deepEqual(listed(full, 'konoha').sort(), ['Boruto: Naruto Next Generations', 'Boruto: Two Blue Vortex', 'Naruto']);
  const adapted = filterCityAtlas(full, { filter: 'adapted' });
  assert.equal(adapted.length, worlds.length - 24);
  assert.deepEqual(listed(full, 'ile melee monkey'), ['Secret of Monkey Island']);
  assert.deepEqual(listed(full, 'destiny stargate'), ['Stargate Universe']);
  const only = worlds.find(d => d.universe === 'Neon Requiem');
  const party = getCityAtlasIndex([districts[0], only], {
    cityAtlas: { [only.id]: ['horizon', 'residents', 'showcase'] }
  });
  assert.equal(party.complete, 1);
  assert.deepEqual(listed(party), [only.universe]);
  assert.equal(party.total, 6);
  assert.deepEqual(filterCityAtlas(party, { filter: 'adapted' }), []);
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
    for (const zone of district.zones) {
      assert.ok(!isMosaicPositionBlocked(getMosaicZoneAnchor(zone), locked), key + ' ' + zone.id);
    }
    const open = getMosaicCityLayout(district, { cityRelays: { [district.id]: { A: true, B: true } } });
    assert.ok(isMosaicPositionBlocked(closed.gate, locked), key);
    const unlocked = getMosaicLayoutObstacles(open);
    assert.ok(!isMosaicPositionBlocked(closed.gate, unlocked), key);
    // Both approaches must be standable with the gate still down. Include
    // service desks so the detour is one that a player can actually follow.
    const scenery = getMosaicSceneObstacles(district, district.zones);
    const solid = [...scenery, ...locked];
    const gate = closed.gate;
    const north = { x: gate.x, y: gate.y - gate.h / 2 - 24 };
    const south = { x: gate.x, y: gate.y + gate.h / 2 + 24 };
    assert.ok(!isMosaicPositionBlocked(north, solid) && !isMosaicPositionBlocked(south, solid), key);
    assert.ok(!isMosaicSegmentClear(north, south, solid), key);
    const detour = planMosaicPath(north, south, district, solid);
    assert.ok(detour.length > 1, key);
    assert.deepEqual(detour.at(-1), south, key);
    assert.ok(isMosaicSegmentClear(north, south, [...scenery, ...unlocked]), key);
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

test('all 24 original districts have their own centre and 72 bilingual notes keyed to existing promenade stamps', () => {
  const full = getCityAtlasIndex(districts, {});
  const originals = filterCityAtlas(full, {filter:'original'});
  assert.equal(originals.length, 24);
  const notes = new Set();
  for (const {district} of originals) {
    assert.ok(getCustomCityCore(district),district.universe);
    const old = {cityPromenades:{[district.id]:['outer-landing','outer-vista']}};
    const {promenades} = getMosaicCityLayout(district,old);
    assert.deepEqual(promenades.map(p=>p.id),['outer-vista','outer-square','outer-landing']);
    assert.deepEqual(promenades.map(p=>p.seen),[true,false,true]);
    for (const {noteFr,noteEn} of promenades) {
      for(const note of [noteFr,noteEn]) {
        assert.ok(note.length>28,district.universe);
        notes.add(note);
      }
    }
  }
  assert.equal(notes.size,144);
  assert.deepEqual(filterCityAtlas(full, {filter:'original', query:'Konoha'}),[]);
  assert.equal(filterCityAtlas(full, {filter:'original', query:'meridien creux'}).length,1);
});

test('local lookout stories keep saved discovery keys and remain searchable in both languages', () => {
  const keys = ['horizon', 'residents', 'showcase'];
  const names = new Set(), stories = new Set();
  const byName = new Map(worlds.map(d => [d.universe, d]));
  for (const universe of Object.keys(CITY_STORIES)) {
    const district = byName.get(universe);
    assert.ok(district, universe);
    const saved = { cityAtlas: { [district.id]: keys } };
    for (const lang of ['fr','en']) {
      const atlas = getCityAtlas(district, saved, lang, { name:'R1', universe }, { name:'E1' });
      assert.deepEqual(atlas.views.map(v=>v.id), keys);
      assert.equal(atlas.complete, true);
      const [horizon, lane, collection] = atlas.views;
      assert.ok(horizon.note.length > 40);
      assert.ok(lane.note.includes('R1') && collection.note.includes('E1'));
      names.add(lane.title);
      names.add(collection.title);
      stories.add(horizon.note);
    }
  }
  assert.equal(names.size, 4 * Object.keys(CITY_STORIES).length);
  assert.equal(stories.size, 2 * Object.keys(CITY_STORIES).length);
  assert.ok(stories.size === 1002);
  const index = getCityAtlasIndex(worlds, {}, 'fr');
  const narrated = filterCityAtlas(index, { filter:'stories' });
  assert.deepEqual(new Set(narrated.map(e => e.district.universe)), new Set(Object.keys(CITY_STORIES)));
  for (const [lang, query] of [['fr','registRe ponte'], ['en','laying ledger']]) {
    const matches = filterCityAtlas(getCityAtlasIndex(worlds, {}, lang), { filter:'stories', query });
    assert.deepEqual(matches.map(e => e.district.universe), ['Chicken Run']);
  }
  assert.equal(getCityStory('constructor'), null);
  for (const [lang,query] of [['fr','allee domestiques'],['en','household walk']]) {
    const index = getCityAtlasIndex(worlds, {}, lang);
    const matches = filterCityAtlas(index, { filter:'adapted', query });
    assert.deepEqual(matches.map(item=>item.district.universe), ['Tintin']);
  }
});

test('postcards follow accessible districts and earned panoramas, even after reloading older saves', () => {
  const keys = ['horizon', 'residents', 'showcase'];
  const mapped = Object.fromEntries(districts.map(d => [d.id, keys]));
  const album = (rooms, cityAtlas, cityRelays) => cityAlbum(getCityAtlasIndex(rooms, {cityAtlas, cityRelays}).entries);
  const all = album(districts, mapped);
  assert.equal(all.cards.length, 525);
  assert.equal(all.total, 525);
  assert.ok(all.cards.every(c => c.tier === 'bronze'));
  const [a,b,c] = all.cards.map(card => card.district);
  const records = {
    [a.id]: { A: true, bestMs: 1200 },
    [b.id]: { A: true, B: true, bestMs: -1 },
    [c.id]: { A: true, B: true, bestMs: 7200 }
  };
  const rooms = [a,b,c];
  const initial = album(rooms, { ...mapped, [c.id]: ['horizon','residents','residents','old'] }, records);
  assert.equal(initial.total, 3);
  assert.equal(initial.gold, 0);
  assert.deepEqual(initial.cards.map(c => c.tier), ['bronze','silver']);
  const loaded = album(rooms, mapped, JSON.parse(JSON.stringify(records)));
  assert.equal(loaded.gold, 1);
  assert.deepEqual(loaded.cards.map(c => c.tier), ['bronze','silver','gold']);
  assert.equal(album([b], mapped, records).cards.length, 1);
});
