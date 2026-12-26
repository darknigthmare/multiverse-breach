import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartTrackCoverage, getKartUniverseTracks, getKartUniverseTrackId } from '../../src/game/kart/kartTracks.js';
import { getCustomCityCore, MOSAIC_DISTRICT_SIZE } from '../../src/game/mosaicCustomCores.js';
import { getUniverseHubPlace } from '../../src/game/mosaicUniversePlaces.js';
import { localProfile } from '../../src/game/mosaicCityClimate.js';
import { raceTrackPage, visibleRaceTracks } from '../../src/game/kart/visibleRaceTracks.js';
import { trialStorageKey } from '../../src/game/kart/kartTrialStorage.js';
import { KART_LANDMARK_KINDS } from '../../src/game/kart/kartEnvironment3D.js';
import cityPlans from '../../src/game/kart/kartCityPlans.json' with { type: 'json' };

const all = Object.values(getKartUniverseTracks());
const city = all.filter(t => t.cityCircuit);

test('the 525 universe tracks have individual routes, including former shared courses', () => {
  const coverage = getKartTrackCoverage();
  assert.equal(coverage.authored, 525);
  assert.equal(coverage.distinctRoutes, 525);
  assert.equal(coverage.cityCircuits, 425);
  assert.equal(coverage.prototypes, 0);
  assert.equal(new Set(all.map(t => t.layoutKey)).size, all.length);
  assert.equal(new Set(all.map(trialStorageKey)).size, all.length);
  for (const track of all) {
    const id = getKartUniverseTrackId(track.universe);
    assert.equal(track.id, id);
    assert.equal(trialStorageKey(track), track.layoutRevision === 2 ? id + '/road-2' : id);
  }
  assert.equal(all.filter(t => t.layoutRevision === 2).length, 425 + 14);
  assert.equal(all.filter(t => !t.cityCircuit && !t.layoutRevision).length, 86);
  // Detect near-identical roads at approx. one fifth of a road width.
  const coarse = t => JSON.stringify(t.waypoints.map(({ x, y }) => [Math.round(x / 20), Math.round(y / 20)]));
  assert.equal(new Set(all.map(coarse)).size, all.length);
});

test('each City adaptation follows its own walking route, relays, scenery and climate', () => {
  const signatures = new Set();
  for (const t of city) {
    const { universe, cityCircuit, environment } = t;
    const place = getUniverseHubPlace(universe);
    const district = { id: universe, universe, place, ...MOSAIC_DISTRICT_SIZE };
    const plan = getCustomCityCore(district).plan(district);
    const source = cityPlans[universe];
    assert.deepEqual(source.pins, plan.flow.points.map(p => [p.x, p.y]), universe);
    assert.deepEqual(source.relays, plan.sites.map(p => [p.fr, p.en, p.x, p.y]), universe);
    assert.equal(cityCircuit.biome, place.biome, universe);
    assert.equal(cityCircuit.climate, localProfile(district).family, universe);
    assert.equal(t.sourceLocation, place.name, universe);
    assert.equal(t.rallyProfile.length, 2, universe);
    assert.equal(t.fidelityStatus, 'adaptation-unverified', universe);
    assert.equal(t.fidelityReviewed, false);
    assert.ok(t.tags.includes('city-circuit'));
    const props = environment.landmarks.filter(p => !p.decorative);
    assert.equal(props.length, 3, universe);
    for (const prop of props) {
      assert.ok(prop.x > 0 && prop.x < 960 && prop.z > 0 && prop.z < 540, universe);
      assert.ok(KART_LANDMARK_KINDS.includes(prop.kind), universe);
      assert.ok(prop.label && prop.labelEn && !prop.label.includes('à détailler'), universe);
    }
    signatures.add(JSON.stringify(props.map(p => [p.kind, p.width, p.height, p.depth])));
    for (const lang of ['fr', 'en']) {
      assert.equal(t.name[lang], plan.flow[lang], universe);
      assert.equal(cityCircuit.district[lang], place[lang], universe);
      for (const site of plan.sites) {
        assert.equal(cityCircuit['relay' + site.label][lang], site[lang], universe);
        assert.ok(t.description[lang].includes(site[lang]), universe);
      }
    }
  }
  assert.equal(signatures.size, city.length);
  assert.equal(new Set(city.map(t => t.name.fr)).size, city.length);
  assert.equal(new Set(city.map(t => t.name.en)).size, city.length);
});

test('the garage finds local districts and relay names, respecting visibility before pagination', () => {
  const catalog = visibleRaceTracks(all, new Set());
  const byCity = query => raceTrackPage(catalog, { series: 'city', query }).matches;
  assert.equal(byCity('').length, 425);
  for (const query of ['extremite du pont', 'Escalier des quais', 'Empty Westminster', '28 Days Later']) {
    assert.deepEqual(byCity(query).map(t => t.universe), ['28 Days Later']);
  }
  const visible = visibleRaceTracks(all, new Set(['28 Days Later']));
  assert.equal(raceTrackPage(visible, { series: 'city', query: 'Embankment steps' }).matches.length, 0);
});
