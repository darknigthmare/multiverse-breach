import { HEROES_DB } from '../../src/game/heroes.js';
import { getUniverseHubPlace } from '../../src/game/mosaicUniversePlaces.js';
import { MOSAIC_DISTRICT_SIZE, getMosaicCityLayout, getMosaicLayoutObstacles } from '../../src/game/mosaicCityLayout.js';
import { getMosaicUniverseCatalog, getMosaicSceneObstacles } from '../../src/game/mosaicCityRuntime.js';
import { getUniverseHubId } from '../../src/game/mosaicCityAtlas.js';

const room = (id, worldW, worldH, x, y, terminals) => ({
  id, worldW, worldH, spawn: { x, y }, portals: [],
  zones: terminals.map(([a, b], i) => ({ id: 'terminal-' + i, action: 'mission', x: a - 25, y: b - 25, w: 50, h: 50 }))
});
export const worlds = getMosaicUniverseCatalog(HEROES_DB, HEROES_DB.map(hero => hero.id));
export const districts = [
  room('atrium', 1680, 1080, 780, 520, [[1030, 290]]),
  room('archives', 1640, 980, 820, 760, [[500, 270], [1130, 270], [820, 605], [230, 625]]),
  room('forge', 1640, 980, 820, 260, [[455, 595], [1185, 595], [820, 310], [820, 660]]),
  room('threads', 2200, 1260, 220, 700, []),
  ...worlds.map(universe => {
    const place = getUniverseHubPlace(universe, 'fr');
    const id = getUniverseHubId(universe);
    return { ...room(id, MOSAIC_DISTRICT_SIZE.worldW, MOSAIC_DISTRICT_SIZE.worldH, 820, 760,
      [[405, 812.5], [1460, 812.5], [960, 950], [600, 650], [840, 650], [1080, 650]]),
    universe, place, label: place.name };
  })
];

export function obstaclesFor(district) {
  return [...getMosaicSceneObstacles(district, district.zones), ...getMosaicLayoutObstacles(getMosaicCityLayout(district))];
}
