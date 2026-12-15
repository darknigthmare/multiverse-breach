import { path, block, site, checkpoint, run, flightDeck, policeQuarter } from './mosaicStreetPlans.js';

import { STREET_ROUTES } from './mosaicStreetRoutes.js';

// Street width and the piers flanking the square depend on construction
// style. The route and its openings are specific to the district.
const courses = {
  orbital: [82, '123'],
  foundry: [84, '0134'],
  lab: [68, '01234'],
  metro: [88, '024'],
  noir: [58, '0134'],
  neon: [80, '134'],
  harbor: [74, '01234'],
  island: [62, '034'],
  forest: [54, '1234'],
  garden: [68, '013'],
  ruins: [64, '0234'],
  citadel: [74, '01234'],
  shrine: [64, '0134'],
  desert: [82, '012'],
  frost: [70, '123'],
  volcanic: [62, '0134'],
  cavern: [54, '01234'],
  meadow: [76, '03'],
  village: [70, '014'],
  dream: [64, '0124'],
  stage: [68, '123'],
  manor: [62, '0134'],
  arena: [88, '01234'],
  highland: [60, '1234']
};
const defaultCourse = ['NMSFN', '024', 'B', 'Tour du quartier', 'District tour'];
const byTerrain = {
  forest: 'forest', industrial: 'foundry', reactor: 'foundry', military: 'orbital',
  hangar: 'orbital', city: 'metro', futureCity: 'neon', lab: 'lab', fog: 'noir',
  ruins: 'ruins', gate: 'shrine', suburb: 'village'
};

// Every northern street fits between collision strips that leave a gap
// around the mission coordinates, even with the player's 14 unit radius.
const plots = [292, 615, 920, 1196, 1624];
const bounds = [180, 453, 811, 1084, 1410, 1740];
const piers = [557, 719, 965, 1218, 1490];
const industries = ['orbital', 'foundry', 'lab', 'metro', 'noir', 'neon', 'harbor'];
const paved = [...industries, 'citadel', 'stage', 'manor', 'arena', 'shrine'];
const greenery = ['garden', 'forest', 'meadow', 'island', 'village', 'highland'];
const labels = {
  hill: ['Sentier haut', 'High trail', 'Pied des collines', 'Foothills'],
  deck: ['Passerelle haute', 'Upper catwalk', 'Quai de service', 'Service dock'],
  arcade: ['Galerie du nord', 'North gallery', 'Porte du sud', 'South gate']
};

function foundation(district, biome) {
  // IDs are independent of current language, optional packs and party order.
  let seed = 2166136261;
  for (const ch of district.id) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619) >>> 0;
  const shifted = i => (seed >>> i) & 7;
  const [width, abutments] = courses[biome];
  const [blocks, bridges, quays, fr, en] = Object.hasOwn(STREET_ROUTES, district.universe)
    ? STREET_ROUTES[district.universe] : defaultCourse;
  const mechanical = industries.includes(biome);
  const organic = greenery.includes(biome);
  const square = paved.includes(biome);
  const main = mechanical ? 'turbine' : organic ? 'planter' : 'stacks';
  const accent = square ? 'kiosk' : 'fountain';
  const [upperFr, upperEn, lowerFr, lowerEn] = labels[mechanical ? 'deck' : organic ? 'hill' : 'arcade'];
  const x = mechanical ? 1740 : 180;
  const opposite = 1920 - x;
  const paths = [], pins = [], landmarks = [
    ...checkpoint(x, main),
    block('lookout', accent, opposite, 635, 110, 86)
  ];
  // Some older districts have their own three authored points of interest.
  // Leave their exact coordinates accessible, even if an extra wing must go.
  const views = district.place?.views || [];
  const overlaps = (x, y, w, h) => {
    for (let i = 0; i < views.length; i += 2) {
      if (Math.abs(views[i] - x) < w/2 + 23 && Math.abs(views[i+1] - y) < h/2 + 23) return true;
    }
    return false;
  };
  function add(id, kind, cx, cy, w, h) {
    if (!overlaps(cx, cy, w, h)) landmarks.push(block(id, kind, cx, cy, w, h));
  }

  const skyline = [[180, 245]];
  const bends = square ? 0 : 25;
  const layers = [...blocks];
  for (const [i, form] of layers.entries()) {
    const left = bounds[i], right = bounds[i+1];
    const cx = plots[i] + shifted(i*3) * 2 - 7;
    const w = [100, 118, 56, 114, 94][i] + shifted(i*3 + 5) * 3;
    const offset = shifted(i * 5) * 2 - 7;
    const extent = 102 + shifted(i*4) * 9;
    const kind = i % 2 ? accent : main;
    const south = form === 'S' || (form === 'F' && ((seed >>> i) & 1));
    const y = (south ? 398 : form === 'M' ? 254 : 103) + offset;
    const id = 'island-' + i;
    if (form === 'M') {
      add(id, kind, cx, 143, w, 82 + shifted(i+5) * 3);
      if (i !== 2) add(id + '-lower', accent, cx, 344, w, 68 + shifted(i+3) * 4);
    } else if (i === 2) {
      // The central skyline overlooks a protected vista at (960,212).
      add(id, kind, cx, south && form !== 'F' ? 125 : 320, w, 92);
    } else {
      add(id, kind, cx, form === 'F' ? 250 : south ? 212 : 270, w, extent);
    }
    skyline.push([left, y], [cx, y], [right, y]);
    pins.push([cx, y]);
    if (form === 'F') {
      const via = south ? 96 : 407;
      paths.push(path('fork-' + i, width - 12, [left, y], [left, via], [right, via], [right, y]));
    }
    if (bridges.includes(String(i))) {
      // Each junction has a route to the common street. At the two edges
      // the ramps start outside the gate's wings and turn into the plaza.
      const turnX = [393, 815, 1084, 1410, 1570][i];
      const lead = i === 0 ? left : right;
      const corner = Math.min(bends, Math.abs(turnX - lead), 420 - y);
      paths.push(path('ramp-' + i, width - 10, [lead, y], [lead, 420 - corner],
        [lead + Math.sign(turnX - lead) * corner, 420], [turnX, 420], [turnX, 711]));
    }
    if (abutments.includes(String(i))) {
      const deep = i === 1 || i === 2;
      const base = deep ? 519 : 478;
      const length = deep ? 120 + shifted(3*i)*5 : 64 + shifted(3*i)*2;
      add('post-' + i, main, piers[i], base, i === 4 ? 94 : 92 + shifted(i*4)*6, length);
    }
  }
  skyline.push([1740, 245]);
  paths.push(path('skyline', width, ...skyline));

  // The atlas, terminal row and portal are common to every universe. A road
  // leads behind each terminal so a player can approach from either side.
  const shoulder = x === 180 ? 1570 : 340;
  paths.push(
    path('gate-road', width, [x, 245], [x, 1040]),
    path('lookout', width - 12, [opposite, 245], [opposite, 420], [shoulder, 420], [shoulder, 711], [opposite, 711], [opposite, 1040]),
    path('plaza', width, [180, 711], [1740, 711]),
    path('portal', 68, [820, 711], [820, 1040]),
    path('gallery', width - 8, [180, 752], [1740, 752]),
    path('quays', width, [180, 1040], [1740, 1040])
  );
  for (const [side, tx, sx] of [['west', 405, 588], ['east', 1460, 1320]]) {
    const j = side === 'west' ? 9 : 12;
    const split = quays === 'B' || quays === (side === 'west' ? 'W' : 'E');
    const foot = tx + (side === 'west' ? -1 : 1) * (split ? 88 : 0);
    const depth = 60 + shifted(j) * 5;
    if (split) {
      // A second descent goes through a pair of solid wings. The same
      // shortcut is unavailable in the single-building variant.
      const channel = side === 'west' ? 588 : 1290;
      add('quay-' + side, accent, channel - 92, 909, 94, depth);
      add('quay-' + side + '-wing', main, channel + 92, 909, 94, depth);
      paths.push(path('slip-' + side, width - 18, [channel, 752], [channel, 1040]));
    } else {
      add('quay-' + side, accent, sx, 909, 144 + shifted(j+3) * 13, depth);
    }
    paths.push(path('pier-' + side, width - 10,
      [tx, 752], [tx, 840], [foot, 873], [foot, 1040]));
  }
  return {
    paths, landmarks, flow: run(fr, en, ...pins),
    sites: [site('A', x, 245, upperFr, upperEn), site('B', opposite, 1040, lowerFr, lowerEn)]
  };
}

export function universeLayout(district) {
  if (district.universe === 'Halo') return flightDeck();
  if (district.universe === 'Resident Evil' || district.universe === 'Resident Evil 2') return policeQuarter();
  const biome = district.place?.biome;
  const type = district.place?.type;
  return foundation(district, Object.hasOwn(courses, biome) ? biome
    : Object.hasOwn(byTerrain, type) ? byTerrain[type] : 'village');
}
