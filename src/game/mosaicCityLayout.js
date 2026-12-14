// Ground coordinates follow the actor centre. Terrain painters add the same
// 24-unit foot offset as the existing City sprites and scenery.
const path = (id, width, ...points) => ({ id, width, points });
const block = (id, kind, x, y, w, h) => ({ type: 'landmark', id, kind, x, y, w, h });
const site = (label, x, y, fr, en) => ({ id: 'relay-' + label, label, x, y, kind: 'relay', fr, en });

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

// The perimeter stays outside the local arc, prop and cargo coordinates.
// Districts with an industrial skyline use the opposite traversal.
function universeLayout(district) {
  const industrial = ['city', 'reactor', 'industrial', 'military', 'hangar', 'lab'].includes(district.place?.type);
  const x = industrial ? 1740 : 180;
  const opposite = district.worldW - x;
  return {
    paths: [
      path('rim', 88, [180, 245], [180, 1040], [1740, 1040], [1740, 245]),
      path('core', 80, [960, 1040], [960, 650], [600, 650]),
      path('portal', 84, [820, 1040], [820, 760]),
      path('local', 84, [180, 812], [1740, 812])
    ],
    landmarks: [
      block('west', industrial ? 'turbine' : 'planter', x - 96, 580, 78, 74),
      block('pass', 'gate', x, 580, 108, 44),
      block('east', industrial ? 'turbine' : 'planter', x + 96, 580, 78, 74),
      block('lookout', industrial ? 'kiosk' : 'fountain', opposite, 635, 110, 86)
    ],
    sites: [site('A', x, 245, 'Terrasse haute', 'Upper terrace'), site('B', opposite, 1040, 'Promenade basse', 'Lower promenade')]
  };
}

const empty = { paths: [], sites: [], landmarks: [] };

export function getMosaicCityLayout(district, progress) {
  const id = district?.id;
  const source = Object.hasOwn(layouts, id) ? layouts[id]
    : id && district?.universe ? universeLayout(district) : null;
  if (!source) return empty;
  const saved = progress?.cityRelays?.[id];
  const sites = source.sites.map(item => ({ ...item, active: saved?.[item.label] === true }));
  const opened = sites.every(item => item.active);
  const landmarks = source.landmarks.map(item => item.kind === 'gate' ? { ...item, opened } : item);
  return { paths: source.paths, landmarks, sites, gate: landmarks.find(item => item.kind === 'gate') };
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
