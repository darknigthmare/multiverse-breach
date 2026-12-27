import { KART_CURATED_TRACK_DESIGNS } from './kartTrackDesigns.js';

export const stableHash = value => {
  let hash = 2166136261;
  for (const char of String(value)) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

/** Stable even if a universe is inserted, hidden, or removed from a distribution. */
export const getKartUniverseTrackId = universe => {
  const slug = String(universe).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 74) || 'universe';
  return `kart-${slug}-${stableHash(universe).toString(16).padStart(8, '0')}`;
};

// Four extra world units at each shoulder, without moving the centreline.
// Keep the original width to recognize laps recorded on this same path.
export const kartRoadWidth = previousRoadWidth => ({
  previousRoadWidth, roadWidth: previousRoadWidth + 8
});

// All coordinates belong to EngineRace's 960 x 540 simulation. Renderers must use
// these segments as-is; visually smoothing a corner would move the actual road.
const sharedLayouts = Object.freeze({
  atrium: [[480, 432], [325, 423], [210, 365], [153, 272], [205, 174], [320, 116], [480, 101], [642, 120], [755, 181], [812, 278], [747, 377], [624, 428]],
  coast: [[480, 435], [308, 420], [181, 359], [126, 268], [172, 161], [305, 109], [465, 102], [642, 116], [782, 178], [833, 286], [746, 398], [611, 440]],
  canyon: [[480, 440], [332, 435], [191, 387], [128, 293], [178, 183], [275, 115], [405, 105], [526, 149], [650, 112], [787, 163], [832, 266], [765, 365], [666, 426], [566, 403]],
  freighter: [[480, 442], [323, 442], [208, 385], [145, 299], [145, 190], [249, 115], [420, 104], [571, 104], [725, 146], [815, 232], [815, 339], [704, 428], [599, 442]],
  service: [[480, 440], [338, 440], [207, 389], [139, 289], [174, 175], [286, 111], [434, 112], [562, 144], [706, 125], [808, 218], [813, 340], [697, 418], [585, 437]],
  lagoon: [[480, 435], [343, 410], [202, 373], [134, 280], [181, 169], [308, 112], [438, 140], [571, 109], [728, 137], [816, 228], [808, 338], [684, 422], [585, 443]],
  dial: [[480, 442], [325, 418], [209, 346], [169, 231], [260, 147], [410, 101], [553, 101], [697, 159], [788, 263], [742, 372], [622, 431]],
  grove: [[480, 440], [352, 418], [237, 389], [145, 304], [158, 207], [252, 129], [384, 104], [513, 130], [649, 109], [775, 177], [820, 280], [749, 383], [626, 431]],
  temple: [[480, 435], [313, 435], [211, 382], [151, 284], [208, 182], [313, 122], [480, 102], [647, 123], [753, 205], [812, 315], [730, 414], [611, 437]],
  harbor: [[480, 442], [332, 442], [195, 388], [132, 293], [167, 197], [267, 120], [394, 107], [490, 164], [588, 161], [687, 112], [804, 171], [831, 275], [751, 363], [635, 430]],
  fortress: [[480, 440], [345, 440], [224, 402], [148, 321], [145, 214], [229, 133], [354, 103], [508, 103], [658, 105], [779, 166], [815, 279], [777, 389], [636, 437]],
  reactor: [[480, 441], [342, 423], [227, 370], [168, 272], [222, 168], [342, 111], [480, 109], [617, 130], [754, 180], [810, 283], [746, 379], [619, 423]],
  quarry: [[480, 440], [340, 440], [205, 390], [132, 288], [182, 178], [295, 113], [443, 111], [583, 118], [725, 146], [809, 236], [813, 340], [704, 408], [590, 437]],
  laboratory: [[480, 440], [344, 440], [224, 394], [148, 315], [146, 211], [222, 134], [351, 104], [490, 104], [633, 111], [762, 159], [815, 260], [795, 367], [680, 426], [586, 440]],
  village: [[480, 439], [346, 425], [220, 387], [147, 292], [173, 191], [284, 118], [429, 106], [562, 121], [701, 145], [799, 221], [818, 332], [722, 408], [603, 437]]
});

// Keep the prototype pool stable when adding a bespoke route.
export const sharedLayoutKeys = Object.keys(sharedLayouts);
export const KART_COURSE_LAYOUTS = Object.freeze({
  ...sharedLayouts,
  ...Object.fromEntries(Object.values(KART_CURATED_TRACK_DESIGNS)
    .filter(d => d.points).map(d => [d.layout, d.points]))
});
