import assert from 'node:assert/strict';
import test from 'node:test';
import { HEROES_DB } from '../src/game/heroes.js';
import { getUniverseHubPlace, UNIVERSE_HUB_PLACES } from '../src/game/mosaicUniversePlaces.js';
import { CITY_SATELLITES, MISSION_BIOMES } from '../src/game/mosaicPlaceProfiles.js';

const worlds = new Set(HEROES_DB.map(hero => hero.universe));

test('every installed world has its own translated district, landmark and ambience', () => {
  assert.equal(worlds.size, 525);
  assert.equal(Object.keys(CITY_SATELLITES).length, 464);
  assert.deepEqual(new Set(Object.keys(MISSION_BIOMES)), new Set(Object.keys(UNIVERSE_HUB_PLACES)));
  assert.deepEqual(new Set([...Object.keys(CITY_SATELLITES), ...Object.keys(MISSION_BIOMES)]), worlds);
  for (const lang of ['fr', 'en']) {
    const places = [...worlds].map(world => getUniverseHubPlace(world, lang));
    assert.equal(new Set(places.map(p => p.biome)).size, 24);
    for (const key of ['name', 'landmark', 'mood']) {
      assert.ok(places.every(p => p[key]?.trim()), key);
      assert.equal(new Set(places.map(p => p[key])).size, worlds.size, lang + ' ' + key);
    }
    for (const p of places) {
      assert.equal(p.landmark, p.lookout[lang === 'fr' ? 0 : 1]);
      assert.ok(p.biome);
      assert.doesNotMatch(p.mood, /undefined|Thread-built scenery|reconstruit par la Trame/);
    }
  }
});

test('changing language preserves terrain, atlas coordinates and episode-specific locations', () => {
  for (const world of worlds) {
    const fr = getUniverseHubPlace(world);
    const en = getUniverseHubPlace(world, 'en');
    assert.equal(fr.biome, en.biome);
    assert.deepEqual(fr.views, en.views);
    assert.notEqual(fr.mood, en.mood);
  }
  assert.equal(getUniverseHubPlace('Halo').biome, 'orbital');
  assert.equal(getUniverseHubPlace('Resident Evil 2').biome, 'noir');
  assert.equal(getUniverseHubPlace('Resident Evil 2').name, 'Raccoon City');
  assert.equal(getUniverseHubPlace('Prey').biome, 'meadow');
  assert.equal(getUniverseHubPlace('Prey (2006)').biome, 'orbital');
  assert.equal(getUniverseHubPlace('Silent Hill f').name, 'Ruelles d’Ebisugaoka');
  assert.equal(getUniverseHubPlace('Marathon').landmark, 'Terminal de l’UESC');
});
