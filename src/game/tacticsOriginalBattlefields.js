// Squares, heights and routes authored for the original campaign's Tactics mode.
// The campaign manifest supplies the setting and objective. The board is a
// playable interpretation of that setting with its own geometry and materials.
import { KHIPU_WITNESS_ACTOR, KHIPU_WITNESS_ID } from './tacticsKhipuWitness.js';
import { TACTICS_IRON_ASHLINE_BATTLEFIELD } from './tacticsIronAshlineBattlefield.js';
import { LANTERN_SHIP_ID, LANTERN_SHIP_UNIVERSE } from './tacticsCrownlessSea.js';

const frEn = (fr, en) => ({ fr, en });
const reference = 'src/game/originalUniversesManifest.json';

const materialNames = {
  'crown-grate': frEn('Grilles d’atelier', 'Workshop grate'),
  'crown-brass': frEn('Laiton', 'Brass'),
  'meridian-dial': frEn('Cadran', 'Dial'),
  'meridian-gear': frEn('Engrenage', 'Gear'),
  'helios-deck': frEn('Pont lunaire', 'Lunar deck'),
  'helios-silo': frEn('Paroi du silo', 'Silo shell'),
  'kemet-sandstone': frEn('Grès du jugement', 'Judgment sandstone'),
  'kemet-gold': frEn('Or funéraire', 'Funerary gold'),
  'forum-marble': frEn('Marbre du forum', 'Forum marble'),
  'forum-porphyry': frEn('Porphyre', 'Porphyry'),
  'aegea-marble': frEn('Marbre du dédale', 'Labyrinth marble'),
  'aegea-ring': frEn('Anneau des Moires', 'Ring of the Moirai'),
  'norse-shale': frEn('Schiste bleu', 'Blue shale'),
  'norse-root': frEn('Bois d’Yggdrasil', 'Yggdrasil wood'),
  'magic-slate': frEn('Ardoise runique', 'Runic slate'),
  'magic-crystal': frEn('Cristal des lois', 'Law crystal'),
  'onmyo-floor': frEn('Lames de cèdre', 'Cedar boards'),
  'onmyo-walk': frEn('Coursive laquée', 'Lacquered gallery'),
  'mandate-hall': frEn('Dalles de jade', 'Jade tiles'),
  'mandate-desk': frEn('Estrade du greffe', 'Clerk’s dais'),
  'primordia-block': frEn('Pierre brute', 'Uncut stone'),
  'primordia-clay': frEn('Argile des signes', 'Clay of signs'),
  'ilyr-deck': frEn('Pont orbital', 'Orbital deck'),
  'ilyr-auralith': frEn('Prismes auralith', 'Auralith prisms'),
  'ilyr-draxid': frEn('Carapace draxid', 'Draxid carapace'),
  'ilyr-nym': frEn('Nœud de consensus nym', 'Nym consensus node'),
  'ilyr-velari': frEn('Passerelle velari', 'Velari walkway'),
  'ilyr-kesh': frEn('Membrane kesh', 'Kesh membrane'),
  'helix-floor': frEn('Sol conducteur', 'Conductive floor'),
  'helix-grate': frEn('Passerelle ajourée', 'Service grating'),
  'helix-cooling': frEn('Circuit de refroidissement', 'Cooling circuit'),
  'aevum-aisle': frEn('Parquet des archives', 'Archive parquet'),
  'aevum-gallery': frEn('Galerie de cuivre', 'Copper gallery'),
  'tomb-floor': frEn('Dalles atlantes', 'Atlantean flagstones'),
  'tomb-inlay': frEn('Incrustations du tombeau', 'Tomb inlays'),
  'greywake-causeway': frEn('Dalles de l’Observatoire', 'Observatory flagstones'),
  'greywake-crypt': frEn('Schiste humide de la crypte', 'Wet crypt slate'),
  'greywake-gallery': frEn('Cuivre gravé de la galerie', 'Etched gallery copper'),
  'greywake-amethyst': frEn('Passage d’angle · Améthyste', 'Angle passage · Amethyst'),
  'greywake-verdigris': frEn('Passage d’angle · Vert-de-gris', 'Angle passage · Verdigris'),
  'valedor-commonway': frEn('Pavés de la voie commune', 'Commonway cobbles'),
  'valedor-garden': frEn('Herbe du jardin elfique', 'Elven garden grass'),
  'valedor-forge': frEn('Grès du quartier des forges', 'Forges district sandstone'),
  'valedor-basalt': frEn('Basalte de la place orque', 'Orc square basalt'),
  'valedor-market': frEn('Bois du marché humain', 'Human market timber'),
  'qhapaq-trail': frEn('Terre ocre du sentier bas', 'Ochre soil of the low trail'),
  'qhapaq-wall': frEn('Maçonnerie à sec de la terrasse', 'Dry-stone terrace masonry'),
  'qhapaq-crag': frEn('Roche feuilletée de la corniche', 'Layered ridge rock'),
  'qhapaq-pampa': frEn('Herbe sèche du col', 'Dry pass grass'),
  'infernum-clinker': frEn('Scories du greffe', 'Clinker from the clerk’s floor'),
  'infernum-iron': frEn('Fer riveté des coursives', 'Riveted catwalk iron'),
  'infernum-obsidian': frEn('Obsidienne de la fosse', 'Trench obsidian'),
  'infernum-lava': frEn('Lave du canal fiscal', 'Fiscal channel lava'),
  'dead-calm-channel': frEn('Eau dormante du chenal', 'Still channel water'),
  'dead-calm-silt': frEn('Vase du banc', 'Silt bank'),
  'dead-calm-shingle': frEn('Galets de l’estran', 'Shoreline shingle'),
  'dead-calm-towpath': frEn('Planches du halage', 'Towpath boards'),
  'dead-calm-wreck': frEn('Chêne de l’épave', 'Wreck oak'),
  'dead-calm-reef': frEn('Récif feuilleté', 'Layered reef')
};

function makeBoard(id, cols, rows, baseMaterial, upperLayer = 'gallery') {
  const ground = new Map(), upper = new Map();
  const key = (x, y) => `${x}:${y}`;
  function put(x, y, z, materialId, options = {}) {
    const layerId = options.layerId || 'ground';
    const surface = {
      id: `${id}:${layerId}:${x}:${y}`, x, y, z, cornerZ: [z, z, z, z], layerId,
      materialId, materialLabel: materialNames[materialId], solidBottom: -2.5,
      shape: 'flat', type: 'normal', walkable: true, ...options
    };
    (layerId === upperLayer ? upper : ground).set(key(x, y), surface);
    return surface;
  }
  const area = (x0, y0, x1, y1, z, material, options) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, z, material, options);
  };
  area(0, 0, cols - 1, rows - 1, 0, baseMaterial);
  const get = (x, y, gallery = false) => (gallery ? upper : ground).get(key(x, y));
  return {
    id, cols, rows, put, area, get,
    ref(x, y, gallery = false) {
      const { id: surfaceId, z } = get(x, y, gallery);
      return { x, y, z, surfaceId };
    },
    incline(x, y, low, high, direction, material, shape = 'ramp') {
      const cornerZ = {
        east: [low, high, high, low], west: [high, low, low, high],
        north: [high, high, low, low], south: [low, low, high, high]
      }[direction];
      return put(x, y, (low + high) / 2, material, {
        cornerZ, shape, direction, moveCost: 2,
        ...(shape === 'stairs' ? { stepCount: Math.ceil((high - low) * 2) } : {})
      });
    },
    surfaces: () => [...ground.values(), ...upper.values()]
  };
}

const obstacle = (board, name, x, y, sceneryKind, extra = {}) => ({
  ...board.ref(x, y), gridX: x, gridY: y, id: `${board.id}:cover:${x}:${y}`,
  name, sceneryKind, type: 'barrier', hp: 100, maxHp: 100, tacticsHeight: 1.4, ...extra
});
const refs = (board, coordinates) => coordinates.map(point => board.ref(...point));

function finish(board, { objectiveText, ...spec }) {
  const surfaces = board.surfaces();
  return {
    id: board.id, cols: board.cols, rows: board.rows, formatVersion: 2,
    modeExclusive: 'Tactics', layoutId: `${board.id}:v1`,
    scenario: objectiveText, objectiveText: { [spec.objective]: objectiveText },
    surfaces, tiles: surfaces.filter(surface => surface.type !== 'normal')
      .map(({ id: surfaceId, x, y, z, type, label }) => ({ surfaceId, x, y, z, type, label })),
    ...spec
  };
}

// Each delegation owns one seat. The four lower seats can be approached
// around the rim or from the raised Nym rostrum via the four staircases.
function orbitalAssembly() {
  const deck = 'ilyr-deck';
  const b = makeBoard('ilyr_orbital_assembly_tactics', 13, 9, deck);
  for (const [x, y, z, people] of [
    [4, 1, 0, 'Auralith'], [8, 1, 0, 'Draxid'], [6, 4, 1.5, 'Nym'],
    [4, 7, 0, 'Velari'], [8, 7, 0, 'Kesh']
  ]) {
    b.area(x - 1, y - 1, x + 1, y + 1, z, 'ilyr-' + people.toLowerCase());
    Object.assign(b.get(x, y), { type: 'objective', delegation: people.toLowerCase(), label: people });
  }
  for (const [x, y, direction] of [[4, 4, 'east'], [8, 4, 'west'], [6, 2, 'south'], [6, 6, 'north']]) {
    b.incline(x, y, 0, 1.5, direction, deck, 'stairs');
  }
  // The lateral seats protect a delegate from the centre but expose the rim.
  for (const x of [4, 8]) {
    b.get(x, 1).coverEdges = { south: { height: .7, reduction: .25 } };
    b.get(x, 7).coverEdges = { north: { height: .7, reduction: .25 } };
  }
  return finish(b, {
    label: frEn('Assemblée orbitale d’Ilyr', 'Ilyr Orbital Assembly'),
    objective: 'control', objectiveTarget: 6,
    campaignQuorum: { mission: 60160, required: 3 },
    objectiveText: frEn('Obtenez six voix. Chaque siège occupé en fin de tour rapporte une voix. Les quatre escaliers mènent à la tribune nym.',
      'Gather six votes. Each seat held at turn end grants one vote. Four staircases lead to the Nym rostrum.'),
    tags: ['vertical', 'universeSector', 'objective', 'highGround'],
    source: {
      universe: 'Ilyr Concordat', work: 'Multiverse Breach',
      stageKey: 'alien_orbital_concordat', location: 'Assemblée orbitale d’Ilyr',
      sourceReference: reference, source1to1Verified: false
    },
    tacticsPresentation: { biome: 'ilyr-orbit', skyline: 'Ilyr Orbital Assembly' },
    heroSpawns: refs(b, [[0, 4], [0, 2], [0, 6]]),
    monsterSpawns: refs(b, [[10, 4], [10, 2], [10, 6]]),
    bossSpawns: refs(b, [[11, 0], [11, 7]]), worldBossSpawn: b.ref(11, 3),
    pickupSpawns: refs(b, [[2, 4], [6, 0], [6, 8], [5, 4], [7, 4]]),
    obstacles: [[3, 3], [3, 5], [9, 3], [9, 5]].map(([x, y]) =>
      obstacle(b, 'Prisme de résonance', x, y, 'barrier', { color: '#77f2ff' }))
  });
}

function observatory() {
  const stone = 'greywake-causeway', slate = 'greywake-crypt', copper = 'greywake-gallery';
  const b = makeBoard('drowned_observatory_angles_tactics', 11, 9, stone);
  b.area(3, 2, 7, 6, -1, slate);
  b.incline(2, 4, -1, 0, 'west', slate);
  b.incline(8, 4, -1, 0, 'east', slate);
  b.incline(4, 7, -1, 0, 'south', slate);

  const gallery = { layerId: 'gallery', shape: 'slab', solidBottom: 2.16 };
  b.area(4, 4, 7, 4, 2.5, copper, gallery);
  b.area(6, 3, 7, 5, 2.5, copper, gallery);
  b.incline(8, 3, 1.25, 2.5, 'west', copper, 'stairs');
  b.incline(9, 3, 0, 1.25, 'west', stone, 'stairs');

  b.put(1, 4, 0, 'greywake-amethyst', { anglePassage: true });
  b.put(5, 4, 2.5, 'greywake-amethyst', { ...gallery, anglePassage: true });
  b.put(4, 6, -1, 'greywake-verdigris', { anglePassage: true });
  b.put(7, 5, 2.5, 'greywake-verdigris', { ...gallery, anglePassage: true });
  const passage = (from, to) => ({
    kind: 'teleport', cost: 2, from: b.ref(...from).surfaceId, to: b.ref(...to).surfaceId
  });

  for (const [x, y, upper, label] of [
    [6, 4, false, 'Carte de la crypte'],
    [6, 4, true, 'Carte de la galerie'],
    [7, 3, true, 'Carte de la lentille']
  ]) Object.assign(b.get(x, y, upper), { type: 'artifact', label });
  b.get(6, 3, true).coverEdges = { north: { height: 0.65, reduction: 0.24 } };

  return finish(b, {
    label: frEn('Observatoire des Angles Impossibles', 'Observatory of Impossible Angles'),
    objective: 'artifact', objectiveTarget: 3,
    objectiveText: frEn('Récupérer les trois cartes sur leur niveau. Les passages d’angle relient les dalles de même couleur.',
      'Recover the three charts on their own levels. Angle passages connect matching floor markings.'),
    tags: ['vertical', 'universeSector', 'stackedRecovery', 'teleport'],
    source: {
      universe: 'The Drowned Testament', work: 'Multiverse Breach',
      stageKey: 'lovecraft_impossible_observatory', location: 'Observatoire des Angles Impossibles',
      sourceReference: reference, source1to1Verified: false
    },
    tacticsPresentation: { biome: 'greywake-observatory', weather: 'mist', skyline: 'Greywake observatory lenses' },
    links: [passage([1, 4], [5, 4, true]), passage([4, 6], [7, 5, true])],
    heroSpawns: refs(b, [[0, 4], [0, 3], [0, 5]]),
    monsterSpawns: refs(b, [[9, 2], [10, 6], [8, 5]]),
    bossSpawns: refs(b, [[9, 0], [9, 7]]),
    worldBossSpawn: b.ref(9, 4),
    pickupSpawns: refs(b, [[1, 5], [4, 3], [3, 5], [7, 4, true], [8, 6]]),
    obstacles: [
      obstacle(b, 'Contrefort de la crypte', 5, 5, 'boulder', { color: '#465463', tacticsHeight: 1.9 }),
      obstacle(b, 'Socle de l’Observatoire', 8, 1, 'boulder', { color: '#667286' }),
      obstacle(b, 'Bloc du registre', 2, 2, 'boulder', { color: '#4b6370' })
    ]
  });
}

function crossroads() {
  const common = 'valedor-commonway', grass = 'valedor-garden', sandstone = 'valedor-forge';
  const basalt = 'valedor-basalt', market = 'valedor-market';
  const b = makeBoard('valedor_free_city_crossroads_tactics', 12, 9, common);
  b.area(0, 0, 4, 3, 1.5, grass);
  b.area(7, 0, 11, 3, 2, sandstone);
  b.area(7, 5, 11, 8, -1, basalt);
  b.area(0, 5, 4, 8, 0, market);
  b.incline(5, 2, 0, 1.5, 'west', common, 'stairs');
  b.incline(2, 4, 0, 1.5, 'north', common);
  b.incline(7, 2, 0, 1, 'east', sandstone);
  b.incline(8, 2, 1, 2, 'east', sandstone);
  b.incline(7, 6, -1, 0, 'west', basalt, 'stairs');
  b.incline(10, 4, -1, 2, 'north', sandstone, 'stairs');

  for (const [x, y, label, coverEdges] of [
    [3, 2, 'Place du Jardin elfique', { north: { height: 0.55, reduction: 0.18 } }],
    [9, 2, 'Place des Forges', { north: { height: 0.55, reduction: 0.18 } }],
    [8, 6, 'Place du Serment orque', { south: { height: 0.55, reduction: 0.18 } }],
    [3, 6, 'Place du Marché humain', { south: { height: 0.55, reduction: 0.18 } }]
  ]) Object.assign(b.get(x, y), { type: 'objective', label, coverEdges });

  return finish(b, {
    label: frEn('Carrefour de la Cité Libre', 'Crossroads of the Free City'),
    objective: 'control', objectiveTarget: 8,
    objectiveText: frEn('Tenir les places des quatre quartiers. Chaque place libre de l’adversaire rapporte un ancrage en fin de tour.',
      'Hold the four district squares. Each uncontested square earns an anchor at the end of a turn.'),
    tags: ['vertical', 'universeSector', 'districts', 'control', 'lineOfSight'],
    source: {
      universe: 'Valedor: The Shattered Crown', work: 'Multiverse Breach',
      stageKey: 'fantasy_crossroads_free_city', location: 'Carrefour de la Cité Libre',
      sourceReference: reference, source1to1Verified: false
    },
    tacticsPresentation: { biome: 'valedor-crossroads', skyline: 'Free City walls and district roofs' },
    heroSpawns: refs(b, [[0, 4], [1, 4], [0, 6]]),
    monsterSpawns: refs(b, [[8, 4], [10, 5], [8, 1]]),
    bossSpawns: refs(b, [[10, 0], [10, 6]]),
    worldBossSpawn: b.ref(7, 7),
    pickupSpawns: refs(b, [[2, 5], [1, 2], [5, 3], [9, 1], [9, 8]]),
    obstacles: [
      obstacle(b, 'Arbre du jardin', 2, 2, 'tree', { color: '#617b52', foliageColor: '#7fa46d', treeStyle: 'broadleaf', tacticsHeight: 2.2 }),
      obstacle(b, 'Bloc de la forge', 9, 3, 'boulder', { color: '#9d7963' }),
      obstacle(b, 'Pierre du Serment', 9, 6, 'boulder', { color: '#776454' }),
      obstacle(b, 'Chariot du marché', 4, 6, 'barrier', { color: '#936549' })
    ]
  });
}

function qhapaqNan() {
  const trail = 'qhapaq-trail', wall = 'qhapaq-wall', crag = 'qhapaq-crag', pampa = 'qhapaq-pampa';
  const b = makeBoard('tawantinsuyu_qhapaq_nan_tactics', 12, 9, trail);
  b.area(3, 0, 5, 8, 1, wall);
  b.area(6, 0, 8, 8, 2.5, crag);
  b.area(9, 0, 11, 8, 3.5, pampa);
  for (const y of [6, 7]) b.incline(3, y, 0, 1, 'east', trail);
  for (const y of [2, 3]) b.incline(6, y, 1, 2.5, 'east', wall, 'stairs');
  for (const y of [5, 6]) b.incline(9, y, 2.5, 3.5, 'east', crag);
  b.get(4, 5).coverEdges = { north: { height: 0.55, reduction: 0.16 } };
  b.get(7, 4).coverEdges = { south: { height: 0.58, reduction: 0.18 } };
  const extractionZone = refs(b, [[11, 5], [11, 6]]);
  for (const { x, y } of extractionZone) Object.assign(b.get(x, y), { type: 'objective', label: 'Col de passage du khipu' });
  return finish(b, {
    label: frEn('Qhapaq Ñan des Falaises', 'Cliff Qhapaq Nan'),
    objective: 'escort', objectiveTarget: 1,
    objectiveText: frEn('Restez à portée du témoin du khipu. Suivez les trois lacets jusqu’au passage haut.',
      'Stay alongside the khipu witness. Follow three switchbacks to the high pass.'),
    tags: ['vertical', 'universeSector', 'escort', 'switchbacks', 'cliffs'],
    source: {
      universe: 'Tawantinsuyu: The Split Sun', work: 'Multiverse Breach',
      stageKey: 'inca_qhapaq_nan_cliffs', location: 'Qhapaq Ñan des Falaises',
      sourceReference: reference, source1to1Verified: false
    },
    tacticsPresentation: { biome: 'qhapaq-terraces', skyline: 'Andean cliff terraces' },
    escort: {
      id: KHIPU_WITNESS_ID,
      universe: KHIPU_WITNESS_ACTOR.universe,
      name: frEn('Témoin du khipu', 'Khipu witness'),
      role: frEn('Porte le khipu de mémoire au passage haut', 'Carries the memory khipu to the high pass')
    },
    extractionZone, escortSpawn: b.ref(1, 7),
    heroSpawns: refs(b, [[0, 7], [0, 5], [0, 8]]),
    monsterSpawns: refs(b, [[7, 0], [8, 7], [10, 2]]),
    bossSpawns: refs(b, [[10, 0], [10, 7]]),
    worldBossSpawn: b.ref(10, 3),
    pickupSpawns: refs(b, [[1, 5], [4, 6], [4, 2], [7, 3], [10, 6]]),
    obstacles: [
      obstacle(b, 'Bloc de soutènement du premier lacet', 5, 5, 'boulder', { color: '#97775a', tacticsHeight: 1.8 }),
      obstacle(b, 'Rocher de la corniche', 8, 3, 'boulder', { color: '#77757b', tacticsHeight: 2 }),
      obstacle(b, 'Muret du versant', 9, 4, 'ruin-wall', { color: '#8a7e64' })
    ]
  });
}

function pitOfAuditors() {
  const clinker = 'infernum-clinker', iron = 'infernum-iron', obsidian = 'infernum-obsidian', lava = 'infernum-lava';
  const b = makeBoard('infernum_pit_of_auditors_tactics', 12, 9, clinker, 'catwalk');
  b.area(5, 0, 5, 8, -1.25, lava, { walkable: false, opaque: false, solidBottom: -1.45 });
  b.area(6, 0, 6, 8, -1.25, obsidian);
  b.area(4, 2, 4, 5, 2.5, iron);
  b.area(7, 2, 8, 5, 2.5, iron);
  b.incline(3, 4, 0, 2.5, 'east', obsidian, 'stairs');
  b.incline(9, 4, 0, 2.5, 'west', obsidian, 'stairs');
  b.area(5, 4, 6, 4, 2.5, iron, { layerId: 'catwalk', shape: 'slab', solidBottom: 2.18 });
  b.incline(4, 7, -1.25, 0, 'west', obsidian);
  b.put(5, 7, -1.25, obsidian, { type: 'hazard', moveCost: 2, label: 'Passage chaud de la fosse' });
  b.incline(7, 7, -1.25, 0, 'east', obsidian);
  b.get(5, 4, true).coverEdges = { north: { height: 0.65, reduction: 0.22 } };
  const ledger = (x, y, name) => obstacle(b, name, x, y, 'infernum-ledger', {
    type: 'objective', tacticsHeight: 0.9, hp: 32, maxHp: 32
  });
  return finish(b, {
    label: frEn('Gouffre des Auditeurs', 'Pit of Auditors'),
    objective: 'disable', objectiveTarget: 3, objectiveTurnLimit: 24,
    objectiveText: frEn('Détruisez les trois registres avant la clôture, sur la coursive, dans la fosse et au greffe.',
      'Destroy the three ledgers before closing, on the catwalk, in the trench and at the clerk’s office.'),
    tags: ['vertical', 'universeSector', 'disable', 'hazard', 'ledgerDeadline'],
    source: {
      universe: 'Infernum: Nine Pits', work: 'Multiverse Breach',
      stageKey: 'hell_pit_auditors', location: 'Gouffre des Auditeurs',
      sourceReference: reference, source1to1Verified: false
    },
    tacticsPresentation: { biome: 'infernum-auditors', weather: 'embers', skyline: 'Infernal archive towers' },
    heroSpawns: refs(b, [[0, 4], [0, 3], [0, 5]]),
    monsterSpawns: refs(b, [[8, 3], [9, 2], [9, 7]]),
    bossSpawns: refs(b, [[10, 0], [10, 7]]),
    worldBossSpawn: b.ref(10, 4),
    pickupSpawns: refs(b, [[2, 5], [4, 5], [6, 4, true], [6, 6], [10, 6]]),
    obstacles: [
      ledger(4, 2, 'Registre des Condamnations'),
      ledger(6, 4, 'Registre des Dettes'),
      ledger(9, 6, 'Registre du Greffe'),
      obstacle(b, 'Éperon de scories', 2, 2, 'boulder', { color: '#5d4a51', tacticsHeight: 2 })
    ]
  });
}

function deadCalmGraveyard() {
  const channel = 'dead-calm-channel', silt = 'dead-calm-silt', shingle = 'dead-calm-shingle';
  const towpath = 'dead-calm-towpath', wreck = 'dead-calm-wreck', reef = 'dead-calm-reef';
  const b = makeBoard('crownless_dead_calm_graveyard_tactics', 13, 9, shingle, 'wreck-deck');
  b.area(0, 3, 12, 3, -1, silt, { moveCost: 2 });
  b.area(0, 4, 12, 4, -1, channel, { layerId: 'channel', opaque: false, solidBottom: -1.3 });
  b.area(0, 5, 12, 5, -1, towpath);
  b.area(7, 5, 8, 5, -1, silt, { moveCost: 2 });
  b.area(4, 0, 8, 0, 1.25, reef);
  b.incline(3, 0, 0, 1.25, 'east', reef, 'stairs');

  for (const x of [1, 6, 10]) b.incline(x, 2, -1, 0, 'north', silt);
  for (const x of [0, 2, 9, 11]) b.incline(x, 6, -1, 0, 'south', towpath);
  const deck = { layerId: 'wreck-deck', shape: 'slab', solidBottom: 1.72 };
  b.area(5, 3, 7, 5, 2, wreck, deck);
  for (const x of [5, 7]) b.incline(x, 2, 0, 2, 'south', wreck, 'stairs');
  b.incline(6, 6, 0, 2, 'north', wreck, 'stairs');
  b.get(7, 4, true).coverEdges = { east: { height: 0.62, reduction: 0.23 } };
  b.get(5, 5).coverEdges = { south: { height: 0.5, reduction: 0.15 } };

  const departure = b.get(11, 4);
  Object.assign(departure, { type: 'objective', label: frEn('Sortie des épaves', 'Wrecks exit') });
  return finish(b, {
    label: frEn('Cimetière du Calme Mort', 'Dead Calm Graveyard'),
    objective: 'escort', objectiveTarget: 1,
    objectiveText: frEn('Guidez le navire-lanterne jusqu’à la sortie. En fin de tour, il avance si un allié reste à sa hauteur sur un appui adjacent.',
      'Guide the lantern ship to the exit. At turn end it advances if an ally stands on an adjacent support at its level.'),
    tags: ['vertical', 'universeSector', 'escort', 'shoreline', 'shipwrecks'],
    source: {
      universe: LANTERN_SHIP_UNIVERSE, work: 'Multiverse Breach',
      stageKey: 'pirate_dead_calm_graveyard', location: 'Cimetière du Calme Mort',
      sourceReference: reference, source1to1Verified: false
    },
    tacticsPresentation: { biome: 'dead-calm-graveyard', skyline: 'Dead Calm wrecks', weather: 'clear' },
    escort: {
      id: LANTERN_SHIP_ID, universe: LANTERN_SHIP_UNIVERSE,
      name: frEn('Navire-lanterne', 'Lantern ship'),
      role: frEn('Traverse le chenal du Calme Mort', 'Crosses the Dead Calm channel'),
      terrainLayer: 'channel'
    },
    escortSpawn: b.ref(1, 4), extractionZone: [b.ref(11, 4)],
    heroSpawns: refs(b, [[1, 5], [0, 7], [2, 7]]),
    monsterSpawns: refs(b, [[9, 1], [3, 2], [9, 7]]),
    bossSpawns: refs(b, [[10, 0], [10, 7]]), worldBossSpawn: b.ref(0, 0),
    pickupSpawns: refs(b, [[2, 5], [6, 4, true], [9, 3], [3, 1], [9, 8]]),
    obstacles: [
      obstacle(b, 'Coque échouée du banc ouest', 4, 3, 'dead-calm-wreck', { tacticsHeight: 1.6 }),
      obstacle(b, 'Carcasse du banc est', 8, 3, 'dead-calm-wreck', { tacticsHeight: 1.6 }),
      obstacle(b, 'Débris de proue', 5, 6, 'dead-calm-wreck', { tacticsHeight: 1.3 })
    ]
  });
}

// The squad shares its finds. A fourth, separate arrival files all three at
// one destination. No pickup, enemy or destructible is a substitute for a site.
function recoverySector(b, { sites, destination, label, universe, stageKey, biome,
  objectiveText, returnText, obstacles, pickups, sourceReference = reference }) {
  const siteRefs = sites.map(([x, y, upper, name], index) => {
    Object.assign(b.get(x, y, upper), { type: 'artifact', label: name, recoveryIndex: index + 1 });
    return b.ref(x, y, upper);
  });
  const [x, y, upper, name] = destination;
  Object.assign(b.get(x, y, upper), { type: 'objective', label: name, recoveryDestination: true });
  const east = b.cols - 2;
  return finish(b, {
    label, objective: 'artifact', objectiveTarget: siteRefs.length + 1, objectiveText,
    recovery: { sites: siteRefs, destination: b.ref(x, y, upper), returnText },
    tags: ['vertical', 'universeSector', 'recovery'],
    source: { universe, work: 'Multiverse Breach', stageKey, location: label.fr, sourceReference, source1to1Verified: false },
    tacticsPresentation: { biome, skyline: label.en, weather: 'clear' },
    heroSpawns: refs(b, [[0, 4], [0, 3], [0, 5]]),
    monsterSpawns: refs(b, [[east - 1, 1], [east - 1, 4], [east - 1, 7]]),
    bossSpawns: refs(b, [[east, 0], [east, 7]]), worldBossSpawn: b.ref(east, 3),
    pickupSpawns: refs(b, pickups), obstacles
  });
}

function onmyoArchive() {
  const cedar = 'onmyo-floor', lacquer = 'onmyo-walk';
  const b = makeBoard('yomi_onmyo_archive_tactics', 12, 9, cedar);
  // Cross the stacks on the gallery, or pass beneath it to reach the
  // southern tablet. The ground passage stays open under the entire bridge.
  b.area(4, 4, 7, 4, 2, lacquer, { layerId: 'gallery', shape: 'slab', solidBottom: 1.8 });
  b.incline(3, 4, 0, 2, 'east', lacquer, 'stairs');
  b.incline(8, 4, 0, 2, 'west', lacquer, 'stairs');
  return recoverySector(b, {
    label: frEn('Archive Onmyō des Cent Noms', 'Onmyo Archive of a Hundred Names'),
    universe: 'Yomi no Kage', stageKey: 'japan_onmyo_archive', biome: 'onmyo-archive',
    objectiveText: frEn('Retrouvez les trois tablettes nominatives. Celle du centre repose sur la coursive au-dessus des rayonnages.',
      'Recover the three name tablets. The middle one lies on the gallery above the stacks.'),
    sites: [[4, 1, false, 'I'], [6, 4, true, 'II'], [7, 7, false, 'III']],
    destination: [1, 5, false, 'Onmyō'],
    returnText: frEn('Replacez les trois noms au registre en B6.', 'Restore the three names to the register at B6.'),
    pickups: [[2, 1], [4, 4, true], [6, 4], [8, 2], [4, 7]],
    obstacles: [[3, 2], [4, 2], [7, 2], [4, 6], [7, 6], [8, 6]].map(([x, y]) =>
      obstacle(b, 'Rayonnage de rouleaux', x, y, 'barrier', { color: '#a84947' }))
  });
}

function scrollBureau() {
  const floor = 'mandate-hall', desk = 'mandate-desk';
  const b = makeBoard('mandate_scroll_bureau_tactics', 13, 9, floor);
  // Opposite entrances to the two desks keep the public aisle open. The
  // rear stairs make it possible to visit both without backtracking.
  for (const y of [1, 6]) {
    b.area(4, y, 7, y + 1, 1.5, desk);
    b.incline(3, y, 0, 1.5, 'east', desk, 'stairs');
    b.incline(8, y + 1, 0, 1.5, 'west', desk, 'stairs');
  }
  return recoverySector(b, {
    label: frEn('Bureau des Dix Mille Rouleaux', 'Bureau of Ten Thousand Scrolls'),
    universe: 'Mandate of Nine Heavens', stageKey: 'china_bureau_scrolls', biome: 'mandate-bureau',
    objectiveText: frEn('Scellez les requêtes des deux estrades et celle de l’allée centrale. Chaque estrade possède deux escaliers.',
      'Seal the petitions on both raised desks and in the central aisle. Each desk has two staircases.'),
    sites: [[5, 1, false, 'I'], [8, 4, false, 'II'], [6, 7, false, 'III']],
    destination: [2, 4, false, 'Greffe'],
    returnText: frEn('Déposez les trois requêtes au greffe en C5.', 'File the three petitions at C5.'),
    pickups: [[1, 6], [6, 2], [5, 4], [4, 6], [9, 5]],
    obstacles: [[3, 3], [6, 3], [6, 5], [3, 5]].map(([x, y]) =>
      obstacle(b, 'Pupitre', x, y, 'barrier', { color: '#b68b4c' }))
  });
}

function firstTemple() {
  const stone = 'primordia-block', clay = 'primordia-clay';
  const b = makeBoard('mythos_first_temple_tactics', 12, 9, stone);
  // A costly sunken pit and two dry paths around it offer a trade between
  // crossing the centre and taking the high rim to the eastern symbol.
  b.area(3, 2, 7, 6, -1, clay, { moveCost: 2 });
  b.incline(2, 4, -1, 0, 'west', clay);
  b.incline(8, 4, -1, 0, 'east', clay);
  b.incline(5, 1, -1, 0, 'north', clay);
  b.incline(5, 7, -1, 0, 'south', clay);
  return recoverySector(b, {
    label: frEn('Temple avant les Dieux', 'Temple Before Gods'),
    universe: 'Mythos Primordia', stageKey: 'primordia_first_temple', biome: 'primordia-temple',
    objectiveText: frEn('Relevez les signes de la rive, du creux et du ciel. L’argile du bassin ralentit la marche.',
      'Trace the signs of the rim, the hollow and the sky. Clay slows movement in the basin.'),
    sites: [[3, 1, false, 'Rive'], [5, 4, false, 'Creux'], [8, 7, false, 'Ciel']],
    destination: [1, 7, false, 'Stèle'],
    returnText: frEn('Gravez les trois sens sur la stèle en B8.', 'Carve the three meanings into the stele at B8.'),
    pickups: [[1, 2], [6, 0], [3, 4], [7, 4], [4, 8]],
    obstacles: [[4, 3], [6, 5], [7, 1], [3, 7]].map(([x, y]) =>
      obstacle(b, 'Pierre inachevée', x, y, 'boulder', { color: '#a19378' }))
  });
}

function memoryVault() {
  const floor = 'helix-floor', grate = 'helix-grate', coolant = 'helix-cooling';
  const b = makeBoard('neon_helix_memory_vault_tactics', 12, 9, floor);
  b.area(3, 3, 7, 5, -1, coolant, { moveCost: 2 });
  b.incline(2, 4, -1, 0, 'west', coolant);
  b.incline(8, 4, -1, 0, 'east', coolant);
  b.incline(5, 6, -1, 0, 'south', coolant);
  b.area(4, 2, 6, 5, 2, grate, { layerId: 'gallery', shape: 'slab', solidBottom: 1.74 });
  b.incline(4, 1, 0, 2, 'south', grate, 'stairs');
  b.incline(6, 6, 0, 2, 'north', grate, 'stairs');
  return recoverySector(b, {
    label: frEn('Coffre mémoriel Helix', 'Helix Memory Vault'),
    universe: 'Neon Requiem', stageKey: 'neon_helix_memory_vault', biome: 'helix-vault',
    objectiveText: frEn('Copiez les trois souvenirs civils. F5 contient deux serveurs, un sous la passerelle et un dessus.',
      'Copy the three civilian memories. F5 has two servers, one beneath the walkway and one above.'),
    sites: [[2, 2, false, '01'], [5, 4, false, '02'], [5, 4, true, '03']],
    destination: [2, 7, false, 'Helix'],
    returnText: frEn('Transmettez les souvenirs en C8.', 'Upload the memories at C8.'),
    pickups: [[1, 1], [4, 4, true], [7, 5], [3, 7], [8, 2]],
    obstacles: [[3, 1], [7, 2], [3, 6], [7, 7]].map(([x, y]) =>
      obstacle(b, 'Baie Helix', x, y, 'helix-rack', { tacticsHeight: 1.8 }))
  });
}

function historyMinistry() {
  const wood = 'aevum-aisle', copper = 'aevum-gallery';
  const b = makeBoard('aevum_history_ministry_tactics', 13, 9, wood);
  // Alternate openings between the stacks. The overhead reading room links
  // the two ends of the long aisle without removing the route at floor level.
  b.area(4, 2, 8, 2, 2, copper, { layerId: 'gallery', shape: 'slab', solidBottom: 1.75 });
  b.incline(3, 2, 0, 2, 'east', copper, 'stairs');
  b.incline(9, 2, 0, 2, 'west', copper, 'stairs');
  const stacks = [[2, 3], [2, 4], [2, 5], [4, 0], [4, 1], [4, 6], [4, 7],
    [6, 4], [6, 5], [6, 6], [8, 3], [8, 4], [8, 5]];
  return recoverySector(b, {
    label: frEn('Ministère de l’Histoire Correcte', 'Ministry of Correct History'),
    universe: 'Aevum Fracture', stageKey: 'uchronia_ministry_correct_history', biome: 'aevum-ministry',
    objectiveText: frEn('Retrouvez les trois versions des faits dans les rayonnages et sur la galerie.',
      'Find all three conflicting accounts in the stacks and on the gallery.'),
    sites: [[3, 6, false, 'I'], [6, 2, true, 'II'], [9, 5, false, 'III']],
    destination: [5, 4, false, 'Acta'],
    returnText: frEn('Réunissez les trois sources en F5.', 'File all three accounts together at F5.'),
    pickups: [[1, 2], [3, 4], [7, 2, true], [5, 7], [8, 6]],
    obstacles: stacks.map(([x, y]) => obstacle(b, 'Rayonnage', x, y, 'aevum-stack', { tacticsHeight: 1.7 }))
  });
}

function relicInvestigation() {
  const floor = 'tomb-floor', inlay = 'tomb-inlay';
  const b = makeBoard('fusion_three_relics_tactics', 12, 9, floor);
  b.area(3, 0, 7, 2, 1.5, inlay);
  b.incline(2, 1, 0, 1.5, 'east', inlay, 'stairs');
  b.incline(6, 3, 0, 1.5, 'north', inlay);
  b.area(3, 6, 7, 8, -1, inlay);
  b.incline(2, 7, -1, 0, 'west', inlay, 'stairs');
  b.incline(6, 5, -1, 0, 'north', inlay);
  b.incline(8, 7, -1, 0, 'east', inlay, 'stairs');
  return recoverySector(b, {
    label: frEn('Ligne des Trois Reliques', 'Three-Relic Line'),
    universe: 'Tomb Raider', stageKey: 'relic_investigation_route', biome: 'relic-vault',
    sourceReference: 'src/game/narrativeSystems.js#relic_investigation_route',
    objectiveText: frEn('Retrouvez le Scion sur la terrasse, la Licorne dans la crypte et le Cryptex dans la nef.',
      'Recover the Scion on the terrace, the Unicorn in the crypt and the Cryptex in the nave.'),
    sites: [[4, 1, false, 'Scion'], [5, 7, false, 'Licorne'], [7, 4, false, 'Cryptex']],
    destination: [2, 4, false, 'Louvre'],
    returnText: frEn('Rapportez les reliques en C5.', 'Return the relics to C5.'),
    pickups: [[1, 3], [3, 2], [5, 4], [7, 6], [8, 3]],
    obstacles: [[4, 3], [4, 5], [7, 1], [3, 7]].map(([x, y]) =>
      obstacle(b, 'Pilier de la tombe', x, y, 'ruin-wall', { color: '#906747' }))
  });
}

// The eastern strip remains flat for two independent 2×2 leaders and a
// world boss. Sector rules live on numbered surfaces, never on XY alone.
function sectorField(b, spec) {
  const { universe, stageKey, label, biome, rule, sites, names, pickups, covers, scenery, accent, ...options } = spec;
  sites.forEach(([x, y, upper], index) => {
    Object.assign(b.get(x, y, upper), {
      type: options.objective === 'protect' ? 'artifact' : 'objective',
      sectorSite: index + 1, label: names[index]
    });
  });
  return finish(b, {
    ...options, label, sectorRule: rule,
    tags: ['vertical', 'universeSector', options.objective, rule],
    source: { universe, work: 'Multiverse Breach', stageKey, location: label.fr,
      sourceReference: reference, source1to1Verified: false },
    tacticsPresentation: { biome, skyline: label.en },
    heroSpawns: refs(b, [[0, 4], [0, 2], [0, 6]]),
    monsterSpawns: refs(b, [[10, 4], [10, 2], [10, 6]]),
    bossSpawns: refs(b, [[11, 0], [11, 7]]), worldBossSpawn: b.ref(11, 3),
    pickupSpawns: refs(b, pickups),
    obstacles: covers.map(([x, y]) => obstacle(b, scenery, x, y, 'barrier', { color: accent }))
  });
}

function crownFoundry() {
  const grate = 'crown-grate', brass = 'crown-brass';
  const b = makeBoard('aether_crown_foundry_tactics', 13, 9, grate);
  // Two raised workshops look across molten conduits at the central boiler.
  for (const y of [1, 7]) {
    b.area(3, y - 1, 6, y + 1, 1, brass);
    b.incline(2, y, 0, 1, 'east', grate);
    b.incline(7, y, 0, 1, 'west', grate);
    b.incline(5, y === 1 ? 3 : 5, 0, 1, y === 1 ? 'north' : 'south', brass, 'stairs');
  }
  b.area(7, 3, 9, 5, 0, brass);
  for (const y of [3, 5]) b.area(6, y, 8, y, 0, grate, { type: 'hazard', label: 'Vapeur' });
  return sectorField(b, {
    universe: 'The Aether Crown', stageKey: 'aether_crown_foundry', biome: 'crown-foundry',
    label: frEn('Fonderie de la Couronne', 'Crown Foundry'),
    objective: 'control', objectiveTarget: 3, rule: 'boilers',
    objectiveText: frEn('Terminez un tour sur chacune des trois chaudières. Les conduites de vapeur brûlent.',
      'End a turn at each of the three boilers. Steam pipes burn.'),
    sites: [[4, 1], [8, 4], [4, 7]], names: ['Chaudière nord', 'Chaudière centrale', 'Chaudière sud'],
    pickups: [[2, 4], [6, 1], [6, 7], [9, 2], [9, 6]],
    covers: [[3, 3], [3, 5], [8, 1], [8, 7]], scenery: 'Presse à vapeur', accent: '#e7b85a'
  });
}

function astrarium() {
  const floor = 'meridian-dial', brass = 'meridian-gear';
  const b = makeBoard('meridian_astrarium_tactics', 13, 9, floor);
  // Clockwise outer escapement, then descend into the spindle for lock VI.
  b.area(3, 1, 8, 7, 1.25, brass);
  b.area(5, 3, 6, 5, 0, floor);
  for (const y of [2, 6]) {
    b.incline(2, y, 0, 1.25, 'east', brass, 'stairs');
    b.incline(9, y, 0, 1.25, 'west', brass, 'stairs');
  }
  b.incline(4, 4, 0, 1.25, 'west', floor);
  b.incline(7, 4, 0, 1.25, 'east', floor);
  return sectorField(b, {
    universe: 'Meridian Clockwork', stageKey: 'meridian_astrarium', biome: 'meridian-astrarium',
    label: frEn('Atelier de l’Astrarium', 'Astrarium Workshop'),
    objective: 'disable', objectiveTarget: 6, rule: 'locks',
    objectiveText: frEn('Marchez dans l’ordre sur les verrous 1 à 6. Le dernier se trouve au fond de l’axe.',
      'Step on locks 1 to 6 in order. The last lock lies at the foot of the spindle.'),
    sites: [[3, 2], [6, 1], [8, 3], [7, 6], [4, 6], [5, 4]],
    names: ['Verrou I', 'Verrou II', 'Verrou III', 'Verrou IV', 'Verrou V', 'Verrou VI'],
    pickups: [[1, 4], [4, 1], [8, 5], [5, 7], [6, 5]],
    covers: [[4, 3], [7, 5], [1, 1], [9, 7]], scenery: 'Balancier', accent: '#f6d68a'
  });
}

function lunarSilo() {
  const floor = 'helios-deck', hull = 'helios-silo';
  const b = makeBoard('helios_lunar_silo_7_tactics', 13, 9, floor);
  // The vehicle has its own pressure conduit. Troops use either walkway.
  b.area(1, 4, 9, 4, 0, hull, { layerId: 'airlock' });
  for (const y of [1, 7]) {
    b.area(4, y - 1, 7, y + 1, 1.5, hull);
    b.incline(3, y, 0, 1.5, 'east', floor, 'stairs');
    b.incline(8, y, 0, 1.5, 'west', floor, 'stairs');
  }
  for (const [x, y] of [[3, 3], [6, 5], [8, 3]]) {
    Object.assign(b.get(x, y), { type: 'hazard', label: 'Vide' });
  }
  return sectorField(b, {
    universe: 'Helios 56', stageKey: 'helios_lunar_silo_7', biome: 'helios-lunar',
    label: frEn('Silo lunaire 7', 'Lunar Silo 7'),
    objective: 'escort', objectiveTarget: 1, rule: 'airlock',
    objectiveText: frEn('Longez le sas jusqu’en J5. Une unité à côté du rover fait avancer les civils. Évitez les brèches sous vide.',
      'Follow the airlock to J5. Stay next to the rover to move the civilians forward. Avoid vacuum breaches.'),
    sites: [[9, 4]], names: ['Sas de sortie'],
    escort: { id: 'helios_civilian_rover', universe: 'Helios 56', terrainLayer: 'airlock',
      name: frEn('Rover civil', 'Civilian rover'), role: frEn('Évacuation du silo', 'Silo evacuation') },
    escortSpawn: b.ref(1, 4), extractionZone: [b.ref(9, 4)],
    pickups: [[1, 3], [5, 1], [4, 5], [6, 7], [8, 5]],
    covers: [[2, 2], [2, 6], [9, 2], [9, 6]], scenery: 'Réservoir d’air', accent: '#23a9b0'
  });
}

function twoTruths() {
  const floor = 'kemet-sandstone', inlay = 'kemet-gold';
  const b = makeBoard('kemet_hall_two_truths_tactics', 13, 9, floor);
  // The scales flank the judge's recessed aisle, open towards the west.
  b.area(0, 3, 7, 5, 0, inlay);
  for (const y of [1, 7]) {
    b.area(3, y - 1, 5, y + 1, 1, inlay);
    for (const x of [2, 6]) b.incline(x, y, 0, 1, x === 2 ? 'east' : 'west', floor, 'stairs');
    b.incline(4, y === 1 ? 3 : 5, 0, 1, y === 1 ? 'north' : 'south', inlay, 'stairs');
  }
  b.area(8, 2, 9, 6, -1, floor);
  b.incline(7, 4, -1, 0, 'west', floor);
  b.incline(8, 1, -1, 0, 'north', floor);
  b.incline(8, 7, -1, 0, 'south', floor);
  return sectorField(b, {
    universe: 'Kemet: The Devoured Sun', stageKey: 'kemet_hall_two_truths', biome: 'kemet-scales',
    label: frEn('Salle des Deux Vérités', 'Hall of Two Truths'),
    objective: 'protect', objectiveTarget: 18, rule: 'scales',
    objectiveText: frEn('Préservez la plume, le cœur et le registre pendant 18 tours de combattant. La perte d’une relique interrompt le jugement.',
      'Defend the feather, heart and ledger for 18 unit turns. The loss of any one relic ends the judgment.'),
    sites: [[4, 1], [4, 7], [3, 4]], names: ['Plume', 'Cœur', 'Registre'],
    pickups: [[1, 4], [4, 2], [4, 6], [6, 4], [9, 4]],
    covers: [[6, 2], [6, 6], [8, 3], [8, 5]], scenery: 'Pilier du jugement', accent: '#f4d35e'
  });
}

function fourEras() {
  const floor = 'forum-marble', paving = 'forum-porphyry';
  const b = makeBoard('roman_forum_four_eras_tactics', 13, 9, floor);
  b.area(3, 3, 8, 5, 2, paving, { layerId: 'gallery', shape: 'slab', solidBottom: 1.7 });
  for (const x of [3, 8]) {
    b.incline(x, 2, 0, 2, 'south', paving, 'stairs');
    b.incline(x, 6, 0, 2, 'north', paving, 'stairs');
  }
  b.area(3, 4, 8, 4, 0, paving);
  return sectorField(b, {
    universe: 'Imperium Aeternum', stageKey: 'roman_forum_four_eras', biome: 'forum-eras',
    label: frEn('Forum des Quatre Époques', 'Forum of Four Eras'),
    objective: 'control', objectiveTarget: 4, rule: 'decrees',
    objectiveText: frEn('Terminez votre tour sur le point contesté. Chaque décret rend le suivant à la faction adverse. Les points 2 et 3 dominent le forum.',
      'End your turn on the contested site. Each decree hands the next site to the opposition. Sites 2 and 3 overlook the forum.'),
    sites: [[2, 4], [4, 3, true], [7, 5, true], [9, 4]], names: ['Voie', 'Rostres', 'Curie', 'Basilique'],
    pickups: [[1, 2], [5, 4], [5, 4, true], [8, 3, true], [9, 7]],
    covers: [[4, 2], [7, 6], [4, 5], [7, 3]], scenery: 'Colonne du forum', accent: '#d4af37'
  });
}

function livingLabyrinth() {
  const floor = 'aegea-marble', ring = 'aegea-ring';
  const b = makeBoard('greek_living_labyrinth_tactics', 13, 9, floor);
  b.area(4, 2, 6, 6, 1.5, ring);
  b.incline(3, 4, 0, 1.5, 'east', ring, 'stairs');
  b.incline(7, 4, 0, 1.5, 'west', ring, 'stairs');
  b.incline(5, 1, 0, 1.5, 'south', ring, 'stairs');
  b.incline(5, 7, 0, 1.5, 'north', ring, 'stairs');
  // The four gates of the outer ring rotate in opposite pairs. A closed
  // gate costs more AP but never traps a carrier in a disconnected cell.
  const extractionZone = refs(b, [[2, 4], [4, 1], [8, 4], [6, 7]]);
  extractionZone.forEach(({ x, y }, gateIndex) => {
    Object.assign(b.get(x, y), { type: 'objective', gateIndex, label: 'Porte des Moires' });
  });
  return sectorField(b, {
    universe: 'Aegea: War of the Moirai', stageKey: 'greek_living_labyrinth', biome: 'aegea-labyrinth',
    label: frEn('Labyrinthe Vivant', 'Living Labyrinth'),
    objective: 'extract', objectiveTarget: 2, rule: 'witnesses', extractionZone, objectiveTurnLimit: 30,
    objectiveText: frEn('Rejoignez chaque témoin, puis conduisez-le à une porte ouverte. Les portes pivotent tous les trois tours alliés. Sauvez les deux en 30 tours alliés.',
      'Reach each witness and take them to an open gate. The gates rotate every three allied turns. Save both within 30 allied turns.'),
    sites: [[3, 1], [7, 7]], names: ['Témoin nord', 'Témoin sud'],
    pickups: [[1, 4], [4, 3], [6, 5], [8, 1], [8, 7]],
    covers: [[2, 2], [2, 6], [8, 2], [8, 6], [5, 4]], scenery: 'Mur du dédale', accent: '#54a0ff'
  });
}

function gnawedRoots() {
  const bed = 'norse-shale', root = 'norse-root';
  const b = makeBoard('norse_yggdrasil_roots_tactics', 13, 9, bed);
  b.area(2, 0, 7, 2, 2, root);
  b.area(3, 3, 6, 5, 1, root);
  b.area(2, 6, 8, 8, -1, root);
  for (const [x, y, low, high, dir] of [[1, 1, 0, 2, 'east'], [8, 1, 0, 2, 'west'],
    [4, 3, 1, 2, 'north'], [2, 4, 0, 1, 'east'], [7, 4, 0, 1, 'west'],
    [5, 5, -1, 1, 'north'], [1, 7, -1, 0, 'west'], [9, 7, -1, 0, 'east']]) {
    b.incline(x, y, low, high, dir, root);
  }
  return sectorField(b, {
    universe: 'Nine Realms: Last Twilight', stageKey: 'norse_yggdrasil_roots', biome: 'norse-roots',
    label: frEn('Racines rongées d’Yggdrasil', 'Gnawed Roots of Yggdrasil'),
    objective: 'protect', objectiveTarget: 21, rule: 'roots',
    objectiveText: frEn('Interceptez les rejetons de Níðhöggr sur les trois niveaux. Préservez toutes les racines pendant 21 tours de combattant.',
      'Intercept Níðhöggr’s brood across three levels. Keep all three roots alive for 21 unit turns.'),
    sites: [[5, 1], [4, 4], [5, 7]], names: ['Cime', 'Tronc', 'Souche'],
    pickups: [[2, 1], [6, 4], [2, 7], [8, 7], [9, 4]],
    covers: [[6, 2], [6, 6], [8, 3], [8, 5]], scenery: 'Écorce fossile', accent: '#8ecae6'
  });
}

function sevenLaws() {
  const floor = 'magic-slate', prism = 'magic-crystal';
  const b = makeBoard('magic_seven_law_academy_tactics', 13, 9, floor);
  // Six satellite wings and a seventh central lecture hall.
  for (const y of [1, 7]) for (const x of [2, 5, 8]) {
    b.area(x, y - 1, x + 1, y + 1, 1, prism);
    b.incline(x - 1, y, 0, 1, 'east', floor);
    b.incline(x, y === 1 ? 3 : 5, 0, 1, y === 1 ? 'north' : 'south', prism, 'stairs');
  }
  b.area(4, 4, 6, 4, 0, prism);
  return sectorField(b, {
    universe: 'Aetherion: Seven Laws of Magic', stageKey: 'magic_seven_law_academy', biome: 'magic-academy',
    label: frEn('Académie des Sept Lois', 'Academy of Seven Laws'),
    objective: 'disable', objectiveTarget: 3, rule: 'glyphs',
    objectiveText: frEn('Marchez sur trois glyphes distincts parmi les sept ailes pour libérer les écoles. L’ordre est libre.',
      'Step on three different glyphs in any of the seven wings to free the schools, in any order.'),
    sites: [[2, 1], [5, 1], [8, 1], [5, 4], [2, 7], [5, 7], [8, 7]],
    names: ['Glyphe I', 'Glyphe II', 'Glyphe III', 'Glyphe IV', 'Glyphe V', 'Glyphe VI', 'Glyphe VII'],
    pickups: [[1, 4], [3, 0], [6, 8], [9, 0], [9, 8]],
    covers: [[3, 3], [3, 5], [7, 3], [7, 5]], scenery: 'Folio scellé', accent: '#b56dff'
  });
}

export const TACTICS_RELIC_INVESTIGATION = relicInvestigation();

export const TACTICS_ORIGINAL_BATTLEFIELDS = Object.freeze(Object.fromEntries(
  [observatory(), crossroads(), qhapaqNan(), pitOfAuditors(), TACTICS_IRON_ASHLINE_BATTLEFIELD,
    deadCalmGraveyard(), memoryVault(), historyMinistry(), orbitalAssembly(),
    onmyoArchive(), scrollBureau(), firstTemple(), crownFoundry(), astrarium(), lunarSilo(),
    twoTruths(), fourEras(), livingLabyrinth(), gnawedRoots(), sevenLaws()].map(field => [field.id, field])
));
