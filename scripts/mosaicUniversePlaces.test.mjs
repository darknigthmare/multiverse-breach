import test from 'node:test';
import assert from 'node:assert/strict';
import { UNIVERSE_HUB_PLACES, getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
for(const [name,source] of Object.entries(UNIVERSE_HUB_PLACES)) test(`city ambience localized without changing geometry: ${name}`,()=>{
 const fr=getUniverseHubPlace(name,'fr'),en=getUniverseHubPlace(name,'en');
 assert.equal(fr.name,source.fr);assert.equal(en.name,source.en);
 assert.equal(fr.type,en.type);assert.equal(fr.mood,source.mood);assert.notEqual(fr.mood,en.mood);
});
test('direct and legacy family labels keep the same terrain across languages',()=>{
 for(const name of ['Stargate Atlantis','Final Fantasy VIII','Resident Evil 2']){
  const fr=getUniverseHubPlace(name,'fr'),en=getUniverseHubPlace(name,'en');assert.notEqual(fr.mood,en.mood);assert.equal(fr.type,en.type);
 }
});
test('unknown names stay generic and never inherit object prototype entries',()=>{
 for(const name of [null,'Unknown Thread','__proto__','constructor']) assert.equal(getUniverseHubPlace(name,'en').type,'generic');
});

test('the twenty reconstructed original districts have distinct atlas routes and keep existing discovery keys', async () => {
  const { ORIGINAL_CAMPAIGN_UNIVERSES } = await import('../src/game/originalUniverseWave.js');
  const { getCityAtlas, getUniverseHubId } = await import('../src/game/mosaicCityAtlas.js');
  const routes = new Set();
  for (const universe of ORIGINAL_CAMPAIGN_UNIVERSES) {
    const id = getUniverseHubId(universe);
    const saved = { cityAtlas: { [id]: ['horizon', 'showcase'] } };
    const itinerary = lang => {
      const place = getUniverseHubPlace(universe, lang);
      const { views } = getCityAtlas({ id, universe, place, label: place.name, worldW: 1920 }, saved, lang);
      assert.deepEqual(views.map(view => [view.id, view.seen]), [['horizon', true], ['residents', false], ['showcase', true]]);
      assert.equal(views[0].title, place.lookout[lang === 'fr' ? 0 : 1]);
      return views.map(({ x, y }) => [x, y]);
    };
    const route = itinerary('fr');
    assert.deepEqual(itinerary('en'), route);
    routes.add(JSON.stringify(route));
  }
  assert.equal(routes.size, 20);
});

test('expansion districts retain independent landmarks and do not borrow another episode’s scenery', async () => {
  const { DLC_PACK_MANIFESTS } = await import('../DLC/index.js');
  const keys = DLC_PACK_MANIFESTS.filter(pack => pack.modules.some(m => m.path === 'data/mosaicUniversePlaces.js'));
  const routes = new Set();
  for (const { universe } of keys) {
    const fr = getUniverseHubPlace(universe, 'fr'), en = getUniverseHubPlace(universe, 'en');
    assert.ok(fr.views.length === 6 && fr.views.every(Number.isFinite));
    assert.deepEqual(fr.views, en.views);
    assert.notEqual(fr.lookout[0], fr.lookout[1]);
    routes.add(JSON.stringify(fr.views));
  }
  assert.equal(keys.length, 23);
  assert.equal(routes.size, keys.length);
  for (const [universe, name] of [
    ['Final Fantasy VII', 'Mako'], ['Final Fantasy VIII', 'Balamb'],
    ['Final Fantasy XIII', 'Hanging Edge'], ['Final Fantasy XV', 'Insomnia'],
    ['Stargate Atlantis', 'Atlantis'], ['Stargate Universe', 'Destiny'], ['Stargate Infinity', 'SGC']
  ]) for (const lang of ['fr', 'en']) {
    const place = getUniverseHubPlace(universe, lang);
    assert.ok(place.name.includes(name));
    if (name !== 'Mako') assert.doesNotMatch(place.mood, /Mako|Midgar/);
  }
});
