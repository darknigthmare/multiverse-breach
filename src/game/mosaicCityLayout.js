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

// The old places, exhibits and cargo keep their coordinates. The upper
// promenade weaves through four new islands, with a second way round each
// one. The southern quays leave a clear walk between the three services.
const styles = [
  ['Jardins suspendus', 'Hanging Gardens', 'planter', 'fountain', [1, 0, 1, 0, 1]],
  ['Machines jumelles', 'Twin Engines', 'turbine', 'plinth', [0, 1, 1, 1, 0]],
  ['Marché des copistes', 'Scribes’ Market', 'stacks', 'kiosk', [1, 1, 0, 0, 1]],
  ['Cour des astres', 'Star Court', 'plinth', 'fountain', [0, 0, 1, 0, 0]],
  ['Passage des brumes', 'Mist Passage', 'fountain', 'planter', [1, 0, 0, 1, 1]],
  ['Faubourg des verrières', 'Glass Quarter', 'kiosk', 'turbine', [0, 1, 0, 1, 0]]
];

const profiles = { forest: 0, reactor: 1, industrial: 1, military: 1, ruins: 2, gate: 3,
  lab: 3, fog: 4, city: 5, futureCity: 5, suburb: 5, hangar: 1 };

// Stable across languages, DLC filtering and roster order. Hand-picked
// themes for the home worlds take precedence over the fallback seed.
const homeProfiles = {
  'Viridienne Ultime': 0, 'The Aether Crown': 0, 'Mandate of Nine Heavens': 0,
  'Helios 56': 1, 'Iron Tempest': 1, 'Meridian Clockwork': 1, 'Infernum: Nine Pits': 1,
  'Valedor: The Shattered Crown': 2, 'Imperium Aeternum': 2, 'Kemet: The Devoured Sun': 2,
  'Aegea: War of the Moirai': 2, 'Tawantinsuyu: The Split Sun': 2,
  'Nexus de Convergence': 3, 'Mythos Primordia': 3, 'Aetherion: Seven Laws of Magic': 3,
  'Aevum Fracture': 3, 'Ilyr Concordat': 3,
  'Thalassa Mnémique': 4, 'The Crownless Sea': 4, 'The Drowned Testament': 4,
  'Nine Realms: Last Twilight': 4, 'Yomi no Kage': 4, 'Méridien Creux': 4, 'Neon Requiem': 5
};
function avenue(district) {
  let seed = 2166136261;
  for (const ch of district.id) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619) >>> 0;
  const profile = Object.hasOwn(homeProfiles, district.universe) ? homeProfiles[district.universe]
    : Object.hasOwn(profiles, district.place?.type) ? profiles[district.place.type] : seed % styles.length;
  const [fr, en, main, accent, lanes] = styles[profile];
  const pins = [280, 635, 930, 1195, 1630].map((x, i) => {
    const offset = ((seed >>> (i * 4)) & 15) - 8;
    return [x + (i ? 3 : 2) * offset, (lanes[i] ? 365 : 111) + offset * 2];
  });
  const islands = [0, 1, 3, 4].map((i, j) => {
    const wide = (seed >>> (20 + j)) & 1;
    return block('island-' + i, j === 0 || j === 3 ? main : accent,
      pins[i][0], lanes[i] ? 207 : 280, wide ? 128 : 96, wide ? 76 : 114);
  });
  // Keep the turn outside the full collision footprint. Each bend leaves
  // room for the avatar to pass on either side, including the widest kiosk.
  const lane = (id, width, ys) => path(id, width, [180, 245], [180, ys[0]],
    ...pins.flatMap(([x], i) => i === 2 ? [[x, ys[i]]] : [[x - 80, ys[i]], [x + 80, ys[i]]]),
    [1740, ys[4]], [1740, 245]);
  return {
    flow: { fr, en, points: pins.map(([x, y]) => ({ x, y })) },
    paths: [
      lane('skyline', 76, pins.map(p => p[1])),
      lane('bypass', 60, lanes.map(side => side ? 100 : 395)),
      path('ramp', 73, [930, 212], [930, 472], [750, 650]),
      path('quays', 68, [405, 812], [405, 940], [650, 1040], [1360, 1040], [1510, 812])
    ],
    landmarks: [
      ...islands,
      block('quay-west', main, 610, 910, 118, 57),
      block('quay-east', accent, 1310, 928, 126, 64)
    ]
  };
}

const promenades = {
  atrium: ['Boucle des sources', 'Spring Loop', [[205, 455], [205, 715], [520, 795], [520, 520], [790, 350]]],
  archives: ['Entre les rayons', 'Between the Stacks', [[375, 760], [505, 545], [610, 265], [762, 256], [1120, 392]]],
  forge: ['Ligne des presses', 'Press Line', [[340, 790], [455, 480], [650, 310], [969, 310], [1195, 496]]],
  threads: ['Orbite basse', 'Low Orbit', [[310, 615], [580, 962], [925, 1040], [1130, 842], [1410, 750]]]
};

function universeLayout(district) {
  const industrial = ['city', 'reactor', 'industrial', 'military', 'hangar', 'lab'].includes(district.place?.type);
  const x = industrial ? 1740 : 180;
  const opposite = district.worldW - x;
  const streets = avenue(district);
  const bend = industrial ? 316 : 1604;
  return {
    flow: streets.flow,
    paths: [
      path('rim', 88, [x, 245], [x, 1040], [opposite, 1040], [opposite, 815],
        [bend, 710], [bend, 542], [opposite, 425], [opposite, 245]),
      path('core', 80, [960, 1040], [960, 650], [600, 650]),
      path('portal', 84, [820, 1040], [820, 760]),
      path('local', 84, [180, 812], [1740, 812]),
      ...streets.paths
    ],
    landmarks: [
      block('west', industrial ? 'turbine' : 'planter', x - 96, 580, 78, 74),
      block('pass', 'gate', x, 580, 108, 44),
      block('east', industrial ? 'turbine' : 'planter', x + 96, 580, 78, 74),
      block('lookout', industrial ? 'kiosk' : 'fountain', opposite, 635, 110, 86),
      ...streets.landmarks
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
  const [fr, en, pins] = promenades[id] || [];
  const flow = source.flow || { fr, en, points: pins.map(([x, y]) => ({ x, y })) };
  return { paths: source.paths, landmarks, sites, flow, gate: landmarks.find(item => item.kind === 'gate') };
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
