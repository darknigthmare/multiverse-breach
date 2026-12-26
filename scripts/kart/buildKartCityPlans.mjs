// Bake just the coordinates, names and measurements we need from the actual
// walking plans. The garage needn't load every walking scene or its painters.
import { readFileSync, writeFileSync } from 'node:fs';
import { HEROES_DB } from '../../src/game/heroes.js';
import { getUniverseHubPlace } from '../../src/game/mosaicUniversePlaces.js';
import { getCustomCityCore, MOSAIC_DISTRICT_SIZE } from '../../src/game/mosaicCustomCores.js';
import { localProfile } from '../../src/game/mosaicCityClimate.js';
import { sceneryNamesEn } from '../../src/game/mosaicSceneryNames.js';
import { STREET_ROUTES } from '../../src/game/mosaicStreetRoutes.js';
import { KART_HISTORIC_TRACK_DESIGNS } from '../../src/game/kart/kartTrackDesigns.js';

const destination = new URL('../../src/game/kart/kartCityPlans.json', import.meta.url);
const worlds = [...new Set(HEROES_DB.map(h => h.universe))].sort();
const names = ({ fr, en }) => [fr, en];

// Choose tall silhouettes across the whole infield, preserving west to east
// order. Small street props (and the checkpoint itself) have lower priority.
function scenery(universe, core, plan, place) {
  const available = plan.landmarks.flatMap(({ id, x, w, h }) => {
    const brief = core.sprites[id];
    const en = sceneryNamesEn[universe]?.[id];
    if (!brief || !en || id === 'pass') return [];
    const fr = brief.split(/[.,]/)[0];
    return [{ id, x, w, h, fr, en }];
  });
  // Some districts have only two individually translated photo sights.
  if (available.length === 2) {
    const [fr, en] = place.lookout;
    const duplicate = available.some(p => p.fr === fr || p.en === en);
    const extra = duplicate ? plan.sites[0] : { id: 'lookout', x: 960, fr, en };
    available.push({ ...extra, w: 154, h: 126 });
  }
  return [960, 440, 1480].map(target => {
    const cost = p => Math.abs(p.x - target) - (p.w + p.h) * 1.15;
    available.sort((a, b) => cost(a) - cost(b));
    return available.shift();
  }).sort((a, b) => a.x - b.x).map(p => [p.id, p.fr, p.en, p.w, p.h]);
}

function extract(universe) {
  const place = getUniverseHubPlace(universe);
  const district = { id: universe, universe, place, ...MOSAIC_DISTRICT_SIZE };
  const core = getCustomCityCore(district);
  const plan = core.plan(district);
  const { family } = localProfile(district);
  const [blocks, exits, quays] = STREET_ROUTES[universe];
  return {
    biome: place.biome, climate: family, district: names(place), route: names(plan.flow),
    relays: plan.sites.map(p => [...names(p), p.x, p.y]), street: [blocks, exits, quays],
    pins: plan.flow.points.map(p => [p.x, p.y]), scenery: scenery(universe, core, plan, place)
  };
}

const rows = worlds.filter(name => !Object.hasOwn(KART_HISTORIC_TRACK_DESIGNS, name))
  .map(name => '  ' + JSON.stringify(name) + ': ' + JSON.stringify(extract(name)));
const contents = '{\n' + rows.join(',\n') + '\n}\n';
if (process.argv.includes('--check')) {
  if (readFileSync(destination, 'utf8') !== contents) throw Error('Run node scripts/kart/buildKartCityPlans.mjs');
} else writeFileSync(destination, contents);
console.log(rows.length, 'district plans for Kart');
