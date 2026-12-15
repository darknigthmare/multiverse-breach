import test from 'node:test';
import assert from 'node:assert/strict';
import { UNIVERSE_HUB_PLACES, getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
for(const [name,source] of Object.entries(UNIVERSE_HUB_PLACES)) test(`city ambience localized without changing geometry: ${name}`,()=>{
 const fr=getUniverseHubPlace(name,'fr'),en=getUniverseHubPlace(name,'en');
 assert.equal(fr.name,source.fr);assert.equal(en.name,source.en);
 assert.equal(fr.type,en.type);assert.equal(fr.mood,source.mood);assert.notEqual(fr.mood,en.mood);
});
test('family fallback moods follow the language while preserving the current names',()=>{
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
