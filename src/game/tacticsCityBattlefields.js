import { CUSTOM_CITY_CORES, MOSAIC_DISTRICT_SIZE } from './mosaicCustomCores.js';
import { getUniverseHubPlace } from './mosaicUniversePlaces.js';
import { cityPresentation } from './tacticsCityPresentation.js';

// An interpretation of each district for the combat grid. The upper crossing
// follows its five flow beacons, the south cut follows its gate, and the two
// relays define the encounter. No random seed, asset or roster index is used.
const materials = {
  'cyber-floor': ['Dalles techniques', 'Technical panels'],
  'cyber-metal': ['Plaques métalliques', 'Metal plates'],
  'cyber-grate': ['Caillebotis', 'Grating'],
  'ancient-stone': ['Pierre de taille', 'Dressed stone'],
  'weathered-stone': ['Pavés usés', 'Worn paving'],
  'alpine-rock': ['Roche', 'Rock'],
  'pine-earth': ['Sous-bois', 'Forest floor'],
  'steppe-grass': ['Herbes hautes', 'Tall grass'],
  'shallow-water': ['Gué', 'Ford'],
  'meadow-grass': ['Prairie', 'Meadow'],
  'nexus-floor': ['Dalles de la Cité', 'City tiles'],
  basalt: ['Basalte', 'Basalt'], snow: ['Neige', 'Snow'],
  earth: ['Terre battue', 'Packed earth'], wood: ['Planches', 'Planks'],
  grass: ['Herbe', 'Grass']
};
const districts = {
  // Ground, deck, southern route, relief in storeys, scenery, usual objective.
  arena: ['basalt', 'cyber-metal', 'cyber-grate', 1, 'wooden-crate', 'control'],
  cavern: ['basalt', 'wood', 'alpine-rock', -1.5, 'boulder', 'artifact'],
  citadel: ['weathered-stone', 'ancient-stone', 'wood', 1.5, 'ruin-wall', 'control'],
  desert: ['earth', 'wood', 'ancient-stone', -1, 'boulder', 'extract'],
  dream: ['nexus-floor', 'ancient-stone', 'shallow-water', -1, 'boulder', 'portals'],
  forest: ['grass', 'wood', 'pine-earth', -1.5, 'tree', 'artifact'],
  foundry: ['basalt', 'cyber-grate', 'cyber-metal', -1.5, 'wooden-crate', 'disable'],
  frost: ['snow', 'cyber-metal', 'alpine-rock', 1, 'boulder', 'extract'],
  garden: ['meadow-grass', 'ancient-stone', 'shallow-water', -1, 'tree', 'artifact'],
  harbor: ['weathered-stone', 'wood', 'shallow-water', -1.5, 'wooden-crate', 'extract'],
  highland: ['steppe-grass', 'wood', 'alpine-rock', 1.5, 'boulder', 'control'],
  island: ['grass', 'wood', 'shallow-water', -1, 'tree', 'extract'],
  lab: ['cyber-metal', 'cyber-grate', 'cyber-floor', -1, 'wooden-crate', 'disable'],
  manor: ['wood', 'ancient-stone', 'weathered-stone', 1, 'ruin-wall', 'artifact'],
  meadow: ['steppe-grass', 'wood', 'earth', 1, 'tree', 'control'],
  metro: ['weathered-stone', 'cyber-metal', 'cyber-floor', -1, 'wooden-crate', 'extract'],
  neon: ['cyber-floor', 'cyber-grate', 'nexus-floor', 1.5, 'wooden-crate', 'disable'],
  noir: ['basalt', 'cyber-grate', 'weathered-stone', -1.5, 'ruin-wall', 'extract'],
  orbital: ['cyber-floor', 'cyber-metal', 'cyber-grate', 1, 'wooden-crate', 'disable'],
  ruins: ['earth', 'ancient-stone', 'weathered-stone', 1.5, 'ruin-wall', 'artifact'],
  shrine: ['ancient-stone', 'wood', 'weathered-stone', 1, 'tree', 'portals'],
  stage: ['wood', 'cyber-grate', 'cyber-floor', 1.5, 'wooden-crate', 'control'],
  village: ['earth', 'wood', 'grass', 1, 'tree', 'control'],
  volcanic: ['basalt', 'cyber-grate', 'alpine-rock', -1.5, 'boulder', 'portals']
};

// Special missions and their local stakes. These are City simulations.
const orders = {
  'Thalassa Mnémique': ['artifact', 'Retrouve les deux sondes avant que la marée efface le récif.', 'Recover both probes before the tide erases the reef.'],
  'Méridien Creux': ['disable', 'Brise les deux péages pour rendre leurs minutes aux marchands.', 'Break both toll stations to restore the merchants’ minutes.'],
  'Viridienne Ultime': ['control', 'Garde la pépinière en lumière pendant l’éclipse.', 'Keep the nursery in sunlight during the eclipse.'],
  '28 Days Later': ['extract', 'Passe au-dessus des bus ou longe la Tamise pour quitter Westminster.', 'Cross above the buses or follow the Thames out of Westminster.'],
  'Tomb Raider': ['artifact', 'Retrouve les balises de part et d’autre de la cascade.', 'Recover the beacons on either side of the waterfall.'],
  'The Matrix': ['portals', 'Scelle les boucles du central avant la prochaine réinitialisation.', 'Seal the exchange loops before the next reset.'],
  'Alien': ['disable', 'Coupe les treuils pour immobiliser la cargaison.', 'Shut down the winches to secure the cargo.'],
  'Metal Gear': ['artifact', 'Récupère les deux enregistreurs du quai sous la neige.', 'Recover both recorders on the snowbound dock.'],
  'Star Wars': ['control', 'Tiens les tribunes pour guider les équipes de secours.', 'Hold the stands to guide the rescue crews.'],
  'Stargate': ['portals', 'Isole les deux arrivées parasites de la salle de la Porte.', 'Isolate both stray connections in the gate room.']
};

const point = p => String.fromCharCode(65 + p.x) + (p.y + 1);
const localized = (fr, en) => ({ fr, en });
const clamp = (n, low, high) => Math.min(high, Math.max(low, Math.round(n)));
const address = (x, y) => x + ',' + y;
const freeze = object => {
  if (!object || typeof object !== 'object' || Object.isFrozen(object)) return object;
  Object.values(object).forEach(freeze);
  return Object.freeze(object);
};

function mission(universe, biome, plan) {
  if (Object.hasOwn(orders, universe)) return orders[universe][0];
  const [a, b] = plan.sites;
  const span = Math.abs(b.x - a.x);
  // A pair of close relay pads makes a defensible position. Distant
  // industrial relays call for sabotage, split gates for a sealing mission.
  if (span < 510) return 'control';
  if (Math.abs(b.y - a.y) < 225) return 'portals';
  if (span > 1400 && plan.landmarks.some(item => item.kind === 'turbine')) return 'disable';
  return districts[biome][5];
}

function briefing(universe, objective, goals, plan, target) {
  const positions = goals.map(point).join(' / ');
  const [fr, en] = {
    artifact: ['Collecte les deux balises', 'Collect both beacons'],
    portals: ['Scelle les deux failles', 'Seal both rifts'],
    extract: ['Extrais ton équipe', 'Extract your squad'],
    control: ['Tiens les relais · ' + target + ' pts', 'Hold relays · ' + target + ' pts'],
    disable: ['Détruis les deux verrous', 'Destroy both locks']
  }[objective];
  const directive = localized(fr + ' · ' + positions, en + ' · ' + positions);
  const [a, b] = plan.sites;
  const order = orders[universe];
  const instructions = {
    control: ['Chaque relais occupé en fin de tour rapporte un point.', 'Earn a point per relay held at turn end.'],
    extract: ['Rejoins une sortie avec deux agents, ou un seul en solo.', 'Reach either exit with two agents, or one when solo.'],
    disable: ['Vise les deux verrous depuis une case voisine.', 'Target each lock from an adjacent tile.'],
    artifact: ['Arrête-toi sur chaque balise pour la récupérer.', 'Stop on each beacon to recover it.'],
    portals: ['Arrête-toi sur les deux failles, dans l’ordre de ton choix.', 'Stop on both rifts in either order.']
  }[objective];
  const scenario = {
    fr: [plan.flow.fr + '.', order?.[1], 'A · ' + a.fr + ' (' + point(goals[0]) + '). B · ' + b.fr + ' (' + point(goals[1]) + ').', instructions[0]].filter(Boolean).join(' '),
    en: [plan.flow.en + '.', order?.[2], 'A · ' + a.en + ' (' + point(goals[0]) + '). B · ' + b.en + ' (' + point(goals[1]) + ').', instructions[1]].filter(Boolean).join(' '),
    features: ['raised-crossing', 'underpass', 'south-cut', objective]
  };
  return { objectiveText: { [objective]: directive }, scenario };
}

function buildSector({ id, label, universe }, place) {
  const plan = CUSTOM_CITY_CORES[universe].plan({ universe, place, ...MOSAIC_DISTRICT_SIZE });
  const { paths, landmarks, sites, flow } = plan;
  const [base, deck, south, rise, scenery] = districts[place.biome];
  const objective = mission(universe, place.biome, plan);
  const objectiveTarget = objective === 'control' ? 5 : 2;
  const widest = paths.reduce((a, b) => a.width > b.width ? a : b);
  const cols = clamp(13 + (widest.width - 72) / 11, 13, 16);
  const rows = clamp(10 + (paths.length - 11) / 3, 10, 12);
  const width = Math.max(...paths.flatMap(path => path.points.map(([x]) => x))) > 2100 ? 2880 : 1920;
  const height = width * .625;
  const surfaces = new Map(), bridge = new Map(), obstacles = [], protectedCells = new Set();
  const reserve = ({ x, y }) => protectedCells.add(address(x, y));
  const free = (x, y) => !protectedCells.has(address(x, y));
  function put(x, y, z, materialId, extra = {}) {
    const layerId = extra.layerId || 'ground';
    const surface = {
      id: id + ':' + layerId + ':' + x + ':' + y, x, y, z, layerId,
      materialId, materialLabel: localized(...materials[materialId]), cornerZ: [z, z, z, z],
      shape: 'flat', type: 'normal', walkable: true, solidBottom: -2, ...extra
    };
    (layerId === 'bridge' ? bridge : surfaces).set(address(x, y), surface);
    return surface;
  }
  const ground = (x, y) => surfaces.get(address(x, y));
  const ref = s => ({ x: s.x, y: s.y, z: s.z, surfaceId: s.id });
  function slope(x, y, west, east, material, shape) {
    reserve(put(x, y, (west + east) / 2, material, {
      shape, cornerZ: [west, east, east, west], stepCount: 5,
      direction: west < east ? 'east' : 'west', moveCost: 2
    }));
  }
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) put(x, y, 0, base);

  // The five landmarks of the local run are quantised west to east. An
  // orthogonal elbow connects each bend so a diagonal never becomes a jump.
  const sorted = [...flow.points].sort((a, b) => a.x - b.x);
  const high = 2.5;
  const north = sorted.map(({ y }) => clamp(2 + y * 10 / height, 2, 5));
  // The stairs land north of all nine deployment cells. This way neither
  // side can occupy an entrance before the first turn.
  const west = Math.min(3, north[0]), east = Math.min(3, north.at(-1)), last = cols - 6;
  slope(1, west, 0, high / 2, deck, 'stairs');
  slope(2, west, high / 2, high, deck, 'stairs');
  slope(last + 1, east, high, high / 2, deck, 'stairs');
  slope(last + 2, east, high / 2, 0, deck, 'stairs');
  let previousY = west;
  for (let x = 3; x <= last; x++) {
    const index = Math.round((x - 3) * 4 / (last - 3));
    const y = north[index];
    for (let k = Math.min(previousY, y, x === last ? east : y); k <= Math.max(previousY, y); k++) {
      reserve(put(x, k, high, deck, { layerId: 'bridge', shape: 'slab', solidBottom: high - .28 }));
    }
    previousY = y;
  }

  // At the gate the south lane dips to a ford or climbs to a terrace.
  // Keep the ford on the near edge so the front lip of the ground cannot
  // hide a submerged relay. Each approach has a parallel flat bypass.
  const gate = landmarks.find(item => item.kind === 'gate');
  const laneWidth = widest.width >= 90 ? 4 : widest.width >= 77 ? 3 : 2;
  const start = clamp(gate.x / width * cols - laneWidth / 2, 3, cols - laneWidth - 5);
  const southY = rows - (rise < 0 ? 1 : gate.y / height > .65 ? 2 : 3);
  const end = start + laneWidth - 1;
  slope(start - 1, southY, 0, rise, south, 'ramp');
  slope(end + 1, southY, rise, 0, south, 'ramp');
  const terrace = [];
  for (let x = start; x <= end; x++) {
    const s = put(x, southY, rise, south, { moveCost: south === 'shallow-water' ? 2 : 1 });
    reserve(s);
    terrace.push(s);
  }

  // Two unshared 2×2 pads and one central 2×2 pad behind three vanguards.
  const middle = rows - 4;
  const heroSpawns = [middle, middle - 2, middle + 2].map(y => ref(ground(0, y)));
  const monsterSpawns = [middle, middle - 2, middle + 2].map(y => ref(ground(cols - 3, y)));
  const bossSpawns = [middle - 3, middle + 2].map(y => ref(ground(cols - 2, y)));
  const worldBossSpawn = ref(ground(cols - 2, middle));
  [...heroSpawns, ...monsterSpawns].forEach(reserve);
  for (const { x, y } of [...bossSpawns, worldBossSpawn]) {
    for (const dx of [0, 1]) for (const dy of [0, 1]) reserve({ x: x + dx, y: y + dy });
  }

  const fieldCells = [...surfaces.values()].filter(s => s.x >= 2 && s.x <= cols - 5 && s.y >= 1 && s.y < rows - 1);
  function nearest(x, y, candidates = fieldCells) {
    const distance = s => Math.abs(s.x - x) + Math.abs(s.y - y);
    const chosen = candidates.filter(s => free(s.x, s.y)).reduce((a, b) => !a || distance(b) < distance(a) ? b : a, null);
    if (!chosen) throw new Error('No available city tile in ' + universe);
    reserve(chosen);
    return chosen;
  }
  const project = landmark => [landmark.x * (cols - 1) / width, landmark.y * (rows - 1) / height];
  const devices = objective === 'disable';
  const byRelay = (cells, site) => {
    const preferred = clamp(site.x / width * cols, 4, cols - 7);
    return cells.reduce((a, b) => Math.abs(a.x - preferred) <= Math.abs(b.x - preferred) ? a : b);
  };
  // Put the elevated lock on a spur facing the camera. It can be targeted
  // from the deck without blocking either staircase or hiding behind the slab.
  let upperGoal = byRelay([...bridge.values()], sites[0]);
  if (devices) {
    const x = upperGoal.x;
    const y = Math.max(...[...bridge.values()].filter(s => s.x === x).map(s => s.y)) + 1;
    upperGoal = put(x, y, high, deck, { layerId: 'bridge', shape: 'slab', solidBottom: high - .28 });
    reserve(upperGoal);
  }
  const goals = [upperGoal, byRelay(terrace, sites[1])];
  const extractionZone = objective === 'extract' ? goals.map(ref) : [];
  function obstacle(s, name, kind, isDevice, h) {
    const hp = isDevice ? 75 : 95;
    obstacles.push({ ...ref(s), id: id + ':object:' + obstacles.length, gridX: s.x, gridY: s.y,
      name, type: isDevice ? 'objective' : 'barrier', cityMark: s.cityMark, sceneryKind: kind, hp, maxHp: hp,
      tacticsHeight: h, color: isDevice ? '#ffca61' : '#82786b' });
  }
  goals.forEach((s, i) => {
    s.cityMark = i ? 'B' : 'A';
    s.label = sites[i].fr;
    if (devices) obstacle(s, sites[i].fr, 'city-lock', true, 1.45);
    else s.type = { artifact: 'artifact', control: 'objective', portals: 'portalSpawn', extract: 'normal' }[objective];
  });

  // Preserve the passage to either end of each inclined surface. Sight
  // blockers are placed at the largest footprints in the local street plan.
  const approach = [
    ground(0, west), ground(cols - 3, east),
    ground(start - 2, southY), ground(end + 2, southY)
  ];
  approach.forEach(reserve);
  const mass = item => item.w * item.h;
  const features = landmarks.filter(l => l !== gate && l.w < width / 3).sort((a, b) => mass(b) - mass(a));
  const blockers = features.slice(0, devices ? 1 : 3);
  const solid = [...obstacles];
  for (const item of blockers) {
    const candidates = fieldCells.filter(s => approach.every(a => Math.abs(a.x - s.x) + Math.abs(a.y - s.y) > 1)
      && !solid.some(({ x, y }) => Math.abs(x - s.x) + Math.abs(y - s.y) < 3));
    const s = nearest(...project(item), candidates);
    solid.push(s);
    obstacle(s, place.landmark, item.kind === 'planter' ? 'tree' : scenery, false, item.h >= 160 ? 2 : 1.5);
  }
  features.slice(3, 8).forEach((item, index) => {
    const s = nearest(...project(item));
    // Raised sills are genuine half steps. They can be crossed by foot,
    // obstruct low trajectories and expose a target above the surrounding lane.
    s.z = item.h >= 120 ? .5 : .25;
    s.cornerZ = [s.z, s.z, s.z, s.z];
    s.type = index < 2 ? 'heavyCover' : 'lightCover';
  });
  const bends = widest.points;
  for (const i of [.33, .67]) {
    const [x, y] = bends[Math.round(i * (bends.length - 1))];
    nearest(x / width * cols, y / height * rows).type = 'hazard';
  }
  nearest(2, middle).type = 'heal';
  const upperSupply = [...bridge.values()].find(s => !s.cityMark);
  const pickupSpawns = [ground(1, rows - 2), upperSupply, nearest(cols / 2, middle),
    nearest(cols - 5, middle), ground(cols - 4, rows - 1)].map(ref);
  const all = [...surfaces.values(), ...bridge.values()];
  return freeze({
    id, label, formatVersion: 2, modeExclusive: 'Tactics', layoutId: id + ':district-v1',
    cols, rows, links: [], tiles: all.filter(s => s.type !== 'normal').map(s => ({ ...ref(s), type: s.type, label: s.label })),
    tags: ['vertical', 'universeSector', 'citySector', 'hazard', place.biome],
    sourceUniverse: universe,
    source: { universe, work: 'Cité', location: place.fr, reference: 'docs/bible/cite.html',
      source1to1Verified: false, canonicalLayoutVerified: false, networkVerified: false,
      adaptation: 'Original tactical layout derived from the local district, its crossing and its two relays.' },
    objective, objectiveTarget, ...briefing(universe, objective, goals, plan, objectiveTarget),
    citySector: { biome: place.biome, flow: localized(flow.fr, flow.en), goals: goals.map(ref),
      relays: sites.map(site => localized(site.fr, site.en)), landmark: localized(...place.lookout) },
    tacticsPresentation: cityPresentation(id, place, landmarks, width),
    surfaces: all, obstacles, extractionZone, heroSpawns, monsterSpawns, bossSpawns, worldBossSpawn, pickupSpawns
  });
}

// Keep the catalogue lightweight. Browsing, validating a save and loading a
// different game mode do not instantiate tens of thousands of surfaces.
export function registerCitySectors(catalog, authored) {
  const byUniverse = new Map();
  for (const universe of Object.keys(CUSTOM_CITY_CORES).sort()) {
    if (authored.has(universe)) continue;
    const place = getUniverseHubPlace(universe);
    if (!districts[place.biome]) continue;
    const key = universe.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const id = 'city_' + key + '_tactics';
    const label = localized(universe + ' — ' + place.fr, universe + ' — ' + place.en);
    const option = { id, label, universe, formatVersion: 2 };
    byUniverse.set(universe, option);
    let field;
    Object.defineProperty(catalog, id, {
      enumerable: true, get: () => field ??= buildSector(option, place)
    });
  }
  return byUniverse;
}
