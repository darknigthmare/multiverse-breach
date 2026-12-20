import test from 'node:test';
import assert from 'node:assert/strict';
import { getCityAtlasIndex, filterCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { photoRally, takeDistrictPhoto } from '../src/game/mosaicPhotoRally.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { getMosaicSceneObstacles, planMosaicPath } from '../src/game/mosaicCityRuntime.js';
import { districts } from './fixtures/mosaicDistricts.mjs';

const rooms = districts.filter(d => d.place?.biome);
function scene(d, open) {
  const layout = getMosaicCityLayout(d, {cityRelays: {[d.id]: {A:open, B:open}}});
  const obstacles = [...getMosaicLayoutObstacles(layout), ...getMosaicSceneObstacles(d, d.zones)];
  const stops = scenicStops(d, layout, obstacles, open ? 'en' : 'fr');
  return {stops, obstacles};
}

test('525 photo hunts keep three reachable subjects through shortcut changes, language and save reloads', t => {
  let total = 0;
  const seed = {cityAtlas:{old:['horizon']}, cityPhotos:{future:['tower']}, cityPromenades:{other:['later']}};
  let saved = normalizeMosaicCharacterMissions(seed);
  for (const d of rooms) {
    const {stops, obstacles} = scene(d, false);
    const clues = photoRally(stops, d.id, saved, d.spawn, obstacles);
    assert.equal(new Set(clues.map(c => c.prop.id)).size, 3, d.universe);
    assert.ok(clues.every(c => !c.taken));
    for (const clue of clues) assert.doesNotMatch(clue.label, / · Décor \(/, d.universe);
    let player = d.spawn;
    for (const c of clues) {
      const route = planMosaicPath(player, c.point, d, obstacles);
      assert.ok(route.length, d.universe);
      player = route.at(-1);
      const next = takeDistrictPhoto(saved, d.id, stops, player, obstacles, c.prop.id);
      assert.ok(next, d.universe + ' ' + c.key);
      assert.equal(takeDistrictPhoto(next, d.id, stops, player, obstacles, c.prop.id), null);
      saved = next;
      total++;
    }
    const open = scene(d, true);
    const translated = photoRally(open.stops, d.id, saved, player, open.obstacles);
    assert.deepEqual(translated.map(c => c.key), clues.map(c => c.key));
    assert.ok(translated.every(c => c.taken));
    for (const clue of translated) assert.doesNotMatch(clue.label, / · Scenery \(/, d.universe);
  }
  const restored = normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(saved)));
  assert.deepEqual(restored, saved);
  assert.deepEqual(seed.cityPhotos, { future:['tower'] });
  for (const d of rooms) assert.equal(restored.cityPhotos[d.id].length, 3);
  assert.deepEqual(restored.cityPhotos.future, ['tower']);
  assert.deepEqual(restored.cityAtlas, seed.cityAtlas);
  assert.deepEqual(restored.cityPromenades, seed.cityPromenades);
  const atlas = getCityAtlasIndex(districts, restored);
  assert.equal(filterCityAtlas(atlas, { filter: 'triptychs' }).length, 525);
  assert.deepEqual(filterCityAtlas(atlas, { filter: 'hunts' }), []);
  assert.equal(total, 1575);
  t.diagnostic(total + ' photos walked to and restored');
});

test('photo shutter rejects unknown targets, distance, occlusion and malformed records', () => {
  const room = rooms[0];
  const {stops, obstacles} = scene(room, false);
  const old = { cityPhotos: { [room.id]: 'future' } };
  const [subject] = photoRally(stops, room.id, old, room.spawn, obstacles);
  const {point, prop} = subject;
  const snap = (player, walls, id = prop.id) => takeDistrictPhoto(old, room.id, stops, player, walls, id);
  assert.equal(snap(point, [], 'invalid'), null);
  assert.equal(snap({...point, x:point.x+69}, []), null);
  assert.equal(snap({...point, x:point.x+60}, [{x:point.x+27,y:point.y-10,w:6,h:20}]), null);
  assert.deepEqual(snap(point, obstacles).cityPhotos[room.id], [prop.id]);
  assert.deepEqual(photoRally([], 'atrium', old, point, []), []);
});

test('three photos can be taken out of order without duplicating an existing subject', () => {
  const d = rooms[0];
  const {stops, obstacles} = scene(d, false);
  const clues = photoRally(stops, d.id, {}, d.spawn, obstacles);
  let progress = {cityPhotos: 'invalid'};
  for (const i of [2,0,1]) {
    const {prop, point} = clues[i];
    progress = takeDistrictPhoto(progress, d.id, stops, point, obstacles, prop.id);
    assert.ok(progress);
  }
  assert.deepEqual(progress.cityPhotos, {[d.id]: [2,0,1].map(i => clues[i].prop.id)});
  assert.ok(photoRally(stops, d.id, progress, d.spawn, obstacles).every(c => c.taken));
});

test('photo filters prioritise partial visits and ignore locked rooms, duplicates and obsolete scenery', () => {
  const [a,b,c] = rooms;
  const {stops, obstacles} = scene(b, false);
  const ids = photoRally(stops, b.id, {}, b.spawn, obstacles).map(s => s.prop.id);
  const subset = [...districts.filter(d => !d.universe), a, b];
  const saved = {cityPhotos: {[a.id]: ['older'], [b.id]: [ids[1], ids[1], ids[2], 'old'], [c.id]: ids}};
  const index = getCityAtlasIndex(subset, saved);
  assert.deepEqual(filterCityAtlas(index, {filter: 'hunts'}).map(e => [e.district.id, e.photos]),
    [[b.id, 2], [a.id, 0]]);
  assert.deepEqual(filterCityAtlas(index, {filter: 'triptychs'}), []);
  assert.equal(index.seen, 0);
});
