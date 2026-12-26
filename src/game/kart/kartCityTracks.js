import cityPlans from './kartCityPlans.json' with { type: 'json' };

// The district's five crossing pins shape the back straight. Both sides of
// each Kart circuit then have a purpose-built return to a common grid tangent.
// Leading gates mark the centre of one straight, never a corner or seam.
const sector = (gate, ...points) => ({ gate, points });
const bends = {
  arcade: sector(3, [315, 438], [189, 394], [119, 307], [119, 187]),
  bridge: sector(3, [315, 438], [195, 438], [109, 355], [109, 201], [178, 122]),
  bank: sector(1, [335, 438], [221, 404], [131, 322], [132, 208]),
  dunes: sector(2, [338, 438], [210, 389], [146, 275], [185, 171]),
  bay: sector(1, [337, 438], [194, 406], [108, 310], [152, 185]),
  ramp: sector(2, [367, 438], [245, 380], [135, 344], [101, 225], [175, 140]),
  pier: sector(3, [358, 438], [213, 433], [130, 365], [130, 218]),
  bastion: sector(2, [310, 438], [196, 410], [117, 332], [117, 213], [193, 139]),
  valley: sector(3, [355, 438], [246, 400], [154, 303], [177, 189]),
  orchard: sector(1, [335, 438], [205, 376], [153, 288], [161, 203]),
  inlet: sector(2, [315, 438], [182, 378], [114, 281], [172, 168]),
  quay: sector(1, [341, 438], [182, 438], [108, 345], [108, 220], [190, 156])
};

// Select side sectors using the outermost local blocks N/S/M/F (north,
// south, middle, fork). Quays replace a bend only where a dock actually opens.
const districts = {
  ruins:      ['ruins', 'bastion arcade valley ramp', 'sand', 'ash'],
  lab:        ['laboratory', 'bridge arcade pier bank', 'steam', 'flux'],
  metro:      ['city', 'bank bridge arcade pier', 'oil', 'rain'],
  arena:      ['stage', 'arcade inlet valley dunes', 'resonance', 'gust'],
  garden:     ['forest', 'orchard bay valley ramp', 'roots', 'mist'],
  manor:      ['castle', 'bastion bank arcade bridge', 'mist', 'resonance'],
  forest:     ['forest', 'valley orchard inlet ramp', 'roots', 'slow'],
  foundry:    ['industrial', 'bridge bank pier ramp', 'gear', 'steam'],
  neon:       ['city', 'arcade bridge quay bay', 'rain', 'flux'],
  village:    ['city', 'bank orchard arcade valley', 'slow', 'rain'],
  orbital:    ['orbital', 'bridge pier bank ramp', 'gravity', 'flux'],
  dream:      ['nexus', 'valley inlet bay dunes', 'flux', 'resonance'],
  desert:     ['desert', 'dunes bay inlet ramp', 'sand', 'gust'],
  harbor:     ['coast', 'bay quay pier inlet', 'rain', 'gust'],
  noir:       ['city', 'pier arcade bank bridge', 'mist', 'rain'],
  citadel:    ['castle', 'bastion bank bridge arcade', 'gust', 'gear'],
  cavern:     ['ruins', 'dunes inlet ramp valley', 'mist', 'sand'],
  meadow:     ['forest', 'valley orchard dunes bank', 'gust', 'roots'],
  highland:   ['ruins', 'ramp dunes valley bay', 'gust', 'mist'],
  frost:      ['snow', 'inlet valley pier bay', 'ice', 'mist'],
  stage:      ['stage', 'bridge inlet arcade bank', 'resonance', 'flux'],
  shrine:     ['ruins', 'arcade orchard valley bastion', 'roots', 'mist'],
  volcanic:   ['infernal', 'valley ramp bay dunes', 'ash', 'steam'],
  island:     ['coast', 'bay inlet orchard quay', 'sand', 'rain'],
  underwater: ['ocean', 'bay dunes quay inlet', 'rain', 'gravity'],
  cloud:      ['city', 'valley bank arcade bay', 'mist', 'ash'],
  board:      ['nexus', 'arcade bridge pier bastion', 'flux', 'gear']
};

const clamp = (x, min, max) => Math.round(Math.min(max, Math.max(min, x)));
const localise = ([fr, en]) => ({ fr, en });
const reference = file => 'https://github.com/darknigthmare/multiverse-breach/blob/master/src/game/' + file + '.js';

function crossing(pins) {
  // Keep the five beats of the walk (including a lateral detour), compressing
  // any vertical backtracking into a chicane rather than a self-intersection.
  return pins.map(([x, y], i) => {
    const centre = 278 + 101 * i;
    const dx = clamp((x - 310 - i * 295) * .19, -15, 15);
    const depth = clamp(97 + (y - 80) * .31, 94, i === 0 || i === 4 ? 141 : 167);
    return [centre + dx, depth];
  });
}

// Fold each relay towards its side of the loop. A high entrance draws the
// outside lane towards the back straight; a central one tightens its radius.
// The grid remains level and the five-pin crossing is untouched.
function flank(sector, x, y) {
  const offset = clamp((x - 250) / 12, -12, 16);
  const rise = clamp((y - 550) / 28, -15, 15);
  return sector.points.map(([px, py]) => [
    px + offset, py === 438 ? 438 : py + (py > 175 ? rise : 0)
  ]);
}

// The stasis installation needs a wider exit from the Titan jungle. The
// castle's eastern wall takes the high line rather than the police boulevard.
const sideOverrides = {
  Flashback: { entry: 'ramp' },
  'Spy Kids': { exit: 'bastion' },
  'Alien 3': { entry: 'bridge', exit: 'ramp' },
  BioShock: { entry: 'arcade', exit: 'quay' },
  'The Thing': { entry: 'pier', exit: 'bridge' },
  'Dark Souls': { entry: 'bastion', exit: 'valley' },
  'Mad Max: Fury Road': { entry: 'ramp', exit: 'dunes' },
  'The Last of Us': { entry: 'bastion', exit: 'arcade' },
  '28 Days Later': { entry: 'quay', exit: 'bridge' }
};

function road(universe, plan) {
  const [blocks, exits, quays] = plan.street;
  const options = districts[plan.biome][1].split(' ');
  const [a, b] = plan.relays;
  const [left, right] = a[2] <= b[2] ? [a, b] : [b, a];
  const entry = sideOverrides[universe]?.entry ??
    ('WB'.includes(quays) && exits.includes('0') ? 'quay' : options['NSMF'.indexOf(blocks[0])]);
  const exit = sideOverrides[universe]?.exit ??
    ('EB'.includes(quays) && exits.includes('4') ? 'pier' : options['NSMF'.indexOf(blocks[4])]);
  const west = bends[entry], east = bends[exit];
  const points = [
    [480, 438], ...flank(west, left[2], left[3]), ...crossing(plan.pins),
    ...flank(east, 1920 - right[2], right[3]).map(([x, y]) => [960 - x, y]).reverse()
  ];
  const gates = [west.gate, points.length - 1 - east.gate];
  const jump = [exits.includes('0') ? -1 : 1, exits.includes('4') ? 1 : -1];
  // A cut on the third bend of the shallow approaches puts the inside
  // pad out of reach. Prefer the exit, with the usual object clearances.
  const approaches = [
    { bank: { segment: 3, along: 46 }, orchard: { segment: 5, along: 54 },
      ramp: { segment: 3, along: 70 } }[entry],
    { bank: { segment: points.length - 3, along: 78 },
      pier: { segment: points.length - 4, along: 66 } }[exit]
  ];
  // Keep the outside choice ahead of the crossing on the wet ridge and
  // before the second pulse of the prismatic slalom.
  if (universe === 'Rambo') approaches[0] = { segment: 4, along: 38 };
  if (universe === 'Nyan Cat') approaches[0] = { segment: 3, along: 54 };
  // Delay the second pair until the last run after the glacial ridge
  // and the cliffside jump, when both lines are reachable again.
  if (universe === 'The Thing' || universe === 'Flashback') {
    approaches[1] = { segment: points.length - 2, along: 54 };
  }
  return { points, gates, jump, approaches, firstRelay: left === a ? 'A' : 'B' };
}

// Local events can differ from the district climate. Specify the surface
// encountered at each fork in driving order, e.g. ice before the thaw.
const localSurfaces = {
  'Alien 3': ['gear', 'steam'], 'Alien: Romulus': ['gravity', 'gear'],
  'Alien Resurrection': ['rain', 'steam'], 'Alien: Covenant': ['ash', 'mist'],
  'Alien vs Predator': ['ice', 'steam'], '28 Days Later': ['oil', 'rain'],
  'Borderlands 2': ['ice', 'steam'], 'The Thing': ['mist', 'ice'],
  'Mad Max': ['sand', 'oil'], 'Mad Max: Fury Road': ['oil', 'gust'],
  'The Last of Us': ['roots', 'mist'], 'Gears of War': ['ash', 'slow'],
  'The Walking Dead — Telltale': ['slow', 'roots'], 'Dark Souls': ['ash', 'mist'],
  'Ghost in the Shell': ['flux', 'rain'], 'Blade Runner': ['rain', 'steam'],
  'The Ring': ['mist', 'rain'], 'Dead Space': ['gravity', 'steam'],
  'Pingu': ['ice', 'gust'], BioShock: ['steam', 'rain'],
  Flashback: ['roots', 'flux'], Rambo: ['rain', 'roots'],
  'Nyan Cat': ['gravity', 'resonance'], 'Spy Kids': ['gear', 'flux'],
  'The Big Bang Theory': ['resonance', 'gravity'], 'The Forest': ['roots', 'mist'],
  'Rammstein': ['ash', 'resonance'], 'Skrillex': ['resonance', 'gear'],
  'Pirates of the Caribbean': ['gust', 'rain'], 'The Mummy': ['sand', 'mist']
};

const silhouettes = [
  ['clock-tower', /clock|horloge|pendulum/], ['palm', /palm/], ['mushroom', /mushroom/],
  ['tree', /tree|grove|pine|forest|bouquet|orchard|bush|roots|garden|woods|leaves|oak|willow|fir\b/],
  ['ship', /ship|boat|raft|barge|sail/], ['dish', /dish|radar/], ['antenna', /aerial|antenna|mast|beacon/],
  ['crystal', /crystal|prism|gem|shard|diamond|lightning/], ['ring', /wheel|circle|planet|orb|ring\b|disc/],
  ['pipe', /pipe|duct|tub[eé]|stack|valve|chimney/], ['reactor', /reactor|turbine|generator|tank|cell|vat/],
  ['industrial', /engine|pump|plant|machine|factory|crane|vent|boiler|fan/],
  ['castle', /castle|fort|keep|chapel|palace|church|cathedral|citadel/], ['tower', /tower|lighthouse|watch|building/],
  ['temple', /shrine|temple|rotunda|altar|column/], ['gate', /gate|door|fence|entrance|grille/],
  ['arch', /arch|bridge|portal|span|gallery/], ['house', /house|home|shop|inn\b|cabin|hut|shed|barn|villa|booth/],
  ['hangar', /hangar|depot|station|garage|warehouse|lab\b/], ['rock', /rock|stone|boulder|slab/],
  ['mountain', /hill|cliff|mount|peak|iceberg/], ['block', /box|crate|cube|screen|bus|train|van\b|car\b|truck/]
];

function circuit(universe, plan, palettes, props) {
  const { points, gates, jump, approaches, firstRelay } = road(universe, plan);
  const [theme, , first, second] = districts[plan.climate];
  const { biome, climate, district, route, scenery, relays, street } = plan;
  const [relayA, relayB] = relays.map(localise);
  const [start, end] = firstRelay === 'A' ? [relayA, relayB] : [relayB, relayA];
  const palette = palettes[theme];
  const variation = points.slice(1).reduce((sum, p, i) => sum + Math.abs(p[1] - points[i][1]), 0);
  const difficulty = variation < 717 ? 1 : variation < 776 ? 2 : variation < 831 ? 3 : 4;
  const surfaces = localSurfaces[universe] ?? (street[0][2] === 'N' || street[0][2] === 'F' ? [first, second] : [second, first]);
  const rallyRule = street[0].includes('F') ? 'relay' : 'echo';
  return {
    name: route, revision: 2, approaches, layout: 'city/' + universe, points, theme, difficulty,
    roadWidth: [0, 104, 98, 94, 90][difficulty],
    place: district[0], cityCircuit: { biome, climate, district: localise(district), relayA, relayB, firstRelay },
    description: district[0] + ' · ' + start.fr + ' → ' + end.fr,
    descriptionEn: district[1] + ' · ' + start.en + ' → ' + end.en,
    rallyRule, rally: gates.map((segment, i) => ({ segment, jumpSide: jump[i], surface: surfaces[i] })),
    references: ['mosaicStreetRoutes', 'mosaicCustomCores', 'mosaicCityClimate', 'mosaicSceneryNames'].map(reference),
    landmarks: scenery.map(([id, label, labelEn, w, h], i) => ({
      kind: silhouettes.find(([, match]) => match.test(id + ' ' + labelEn.toLowerCase()))?.[0] || props[theme][i],
      id, label, labelEn, x: [334, 480, 626][i], z: [278, 282, 278][i],
      width: clamp(w * .47, 42, 112), height: clamp(h * .88, 52, 164), depth: clamp(h * .38, 34, 65),
      color: i === 1 ? palette.shoulder : palette.road, accent: palette.accent, rotation: 0
    }))
  };
}

export function buildKartCityTracks(palettes, props) {
  return Object.fromEntries(Object.entries(cityPlans).map(([universe, plan]) =>
    [universe, circuit(universe, plan, palettes, props)]));
}
