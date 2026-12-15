import { path, block, site } from './mosaicStreetPlans.js';
import { universeLayout } from './mosaicStreetDistricts.js';
import { extendMosaicDistrict } from './mosaicOuterDistrict.js';
import { leafPlan } from './mosaicLeafPlan.js';

export const MOSAIC_DISTRICT_SIZE = Object.freeze({ worldW: 2880, worldH: 1800 });

function streets(district) {
  // Smaller rooms are used by old previews and by independent campaign tools.
  if (district.worldW < MOSAIC_DISTRICT_SIZE.worldW || district.worldH < MOSAIC_DISTRICT_SIZE.worldH) return universeLayout(district);
  if (district.universe === 'Naruto') return leafPlan();
  return extendMosaicDistrict(district, universeLayout(district));
}

// Each shortcut cuts across a longer, always open loop. Keep portal spawns,
// service counters and Mirelle's route clear even when the shutters are down.
const layouts = {
  atrium: {
    paths: [
      path('crossing', 118, [780, 115], [780, 945]),
      path('gallery', 112, [165, 520], [1500, 520]),
      path('gardens', 84, [780, 245], [205, 245], [205, 800], [780, 800]),
      path('canopy', 83, [520, 245], [520, 800]),
      path('mission', 76, [780, 290], [1030, 290], [1150, 410], [1150, 520]),
      path('market', 90, [1420, 520], [1420, 845], [780, 845])
    ],
    landmarks: [
      block('springs', 'fountain', 355, 360, 150, 112),
      block('canopy', 'gate', 520, 360, 140, 44),
      block('bamboo', 'planter', 650, 360, 82, 112),
      block('stairs', 'planter', 355, 674, 180, 55),
      block('flowers', 'kiosk', 640, 675, 128, 70),
      block('tower', 'plinth', 1290, 260, 128, 104),
      block('market', 'kiosk', 1070, 680, 165, 74),
      block('well', 'fountain', 1280, 685, 120, 86)
    ],
    sites: [site('A', 205, 245, 'Jardin des sources', 'Spring garden'),
      site('B', 1420, 845, 'Marché des verrières', 'Glass market')]
  },
  archives: {
    paths: [
      path('stacks', 100, [200, 270], [1440, 270]),
      path('reading', 108, [820, 140], [820, 900]),
      path('returns', 92, [200, 270], [200, 620], [400, 760], [1450, 760], [1450, 270]),
      path('passage', 74, [500, 270], [500, 605], [1130, 605], [1130, 270])
    ],
    landmarks: [
      block('chronicle', 'stacks', 350, 438, 130, 126),
      block('folios', 'stacks', 640, 438, 160, 126),
      block('reading', 'gate', 820, 438, 150, 42),
      block('scrolls', 'stacks', 995, 438, 150, 126),
      block('lending', 'kiosk', 1315, 438, 118, 76),
      block('codex', 'plinth', 645, 142, 98, 52),
      block('atrium', 'plinth', 995, 142, 98, 52),
      block('courtyard', 'fountain', 1270, 630, 142, 88)
    ],
    sites: [site('A', 200, 270, 'Réserve des manuscrits', 'Manuscript vault'),
      site('B', 1450, 760, 'Cour des copistes', 'Scribes’ court')]
  },
  forge: {
    paths: [
      path('spine', 94, [820, 105], [820, 850]),
      path('assembly', 98, [210, 310], [1430, 310], [1430, 795], [210, 795], [210, 310]),
      path('repairs', 90, [455, 310], [455, 595], [1195, 595], [1195, 310])
    ],
    landmarks: [
      block('press', 'turbine', 330, 455, 112, 112),
      block('battery', 'turbine', 625, 455, 190, 100),
      block('assembly', 'gate', 820, 455, 144, 46),
      block('engine', 'turbine', 1015, 455, 190, 100),
      block('boiler', 'turbine', 1315, 455, 100, 112),
      block('copper', 'kiosk', 590, 710, 174, 58),
      block('nickel', 'kiosk', 1050, 710, 174, 58)
    ],
    sites: [site('A', 210, 310, 'Fonderie de cuivre', 'Copper foundry'),
      site('B', 1430, 795, 'Quai de chargement', 'Loading dock')]
  },
  threads: {
    paths: [
      path('access', 94, [105, 700], [310, 700], [370, 760], [1980, 760]),
      path('north', 92, [310, 250], [1970, 250]),
      path('south', 78, [310, 1040], [1970, 1040], [1970, 250]),
      path('west', 88, [310, 250], [310, 1040]),
      path('middle', 94, [310, 505], [1970, 505]),
      ...[570, 1130, 1690].map((x, i) => path('aisle-' + i, 86, [x, 250], [x, 1040]))
    ],
    landmarks: [
      ...[850, 1410].flatMap(x => [378, 634, 902].map(y => block(x + '-' + y, 'plinth', x, y, 158, 82))),
      block('crossing', 'gate', 1130, 634, 166, 46),
      block('orbits', 'fountain', 1820, 905, 145, 90),
      block('leaves', 'planter', 440, 905, 144, 70)
    ],
    sites: [site('A', 310, 250, 'Belvédère des Trames', 'Thread lookout'),
      site('B', 1970, 1040, 'Quai des départs', 'Departure platform')]
  }
};

const centralCrossings = {
  atrium: ['Boucle des sources', 'Spring Loop', [[205, 455], [205, 715], [520, 795], [520, 520], [790, 350]]],
  archives: ['Entre les rayons', 'Between the Stacks', [[375, 760], [505, 545], [610, 265], [762, 256], [1120, 392]]],
  forge: ['Ligne des presses', 'Press Line', [[340, 790], [455, 480], [650, 310], [969, 310], [1195, 496]]],
  threads: ['Orbite basse', 'Low Orbit', [[310, 615], [580, 962], [925, 1040], [1130, 842], [1410, 750]]]
};

const empty = { paths: [], sites: [], landmarks: [] };

export function getMosaicCityLayout(district, progress) {
  const id = district?.id;
  const source = Object.hasOwn(layouts, id) ? layouts[id]
    : id && district?.universe ? streets(district) : null;
  if (!source) return empty;
  const saved = progress?.cityRelays?.[id];
  const sites = source.sites.map(item => ({ ...item, active: saved?.[item.label] === true }));
  const opened = sites.every(item => item.active);
  const landmarks = source.landmarks.map(item => item.kind === 'gate' ? { ...item, opened } : item);
  const [fr, en, pins] = centralCrossings[id] || [];
  const flow = source.flow || { fr, en, points: pins.map(([x, y]) => ({ x, y })) };
  const visited = progress?.cityPromenades?.[id];
  const promenades = (source.promenades || []).map((p,i) => ({
    ...p, number: i + 1, seen: Array.isArray(visited) && visited.includes(p.id)
  }));
  return { paths: source.paths, landmarks, sites, flow, promenades, gate: landmarks.find(item => item.kind === 'gate') };
}

export function getMosaicLayoutObstacles(layout) {
  return layout.landmarks.filter(item => !item.opened).map(({ id, x, y, w, h }) => ({
    id: 'landmark-' + id, x: x - w / 2, y: y - h / 2, w, h
  }));
}

export function getMosaicRelayZones(layout, lang) {
  return layout.sites.map(site => ({
    id: site.id, label: site.label + ' · ' + (lang === 'fr' ? site.fr : site.en), action: 'relay',
    x: site.x - 26, y: site.y - 26, w: 52, h: 52, color: site.active ? '#80ffcb' : '#ffcf72'
  }));
}
