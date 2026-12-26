import { districtVenue } from './fighterDistricts.js';
import manifest from './originalUniversesManifest.json' with { type: 'json' };

// Local designs for Fighter. The venue and colours come from the world bible.
// Each inlay is a seven-pixel tile repeated on the interior launch strips.
// A narrow landing window trades ease of use for a stronger, slower recharge.
const guard = amount => ({ resource: 'guard', amount });
const meter = amount => ({ resource: 'meter', amount });
const field = (id, tile, radius, recharge, short, long) => ({ id, tile, radius, recharge, short, long });
const designs = {
  neon_requiem: {
    id: 'neon-rails', fr: 'Rails de la Ligne-Pluie', en: 'Rainline rails',
    offset: .21, inward: true, lift: 514, speed: 453,
    field: field('rainline', [6, 12, 24, 62, 12, 24, 48], 29, 6, guard(16), meter(14))
  },
  aether_crown: {
    id: 'aether-cranes', fr: 'Grues de cuivre', en: 'Copper cranes',
    offset: .31, inward: true, lift: 604, speed: 287, relay: { lift: 648, speed: 232 },
    field: field('updraft', [8, 28, 42, 73, 8, 8, 8], 40, 5, meter(9), guard(20))
  },
  meridian_clockwork: {
    id: 'meridian-pendulum', fr: 'Balancier de la place', en: 'Piazza pendulum',
    offset: .25, inward: true, lift: 566, speed: 461,
    field: field('counterweight', [62, 65, 73, 77, 65, 65, 62], 25, 7, meter(16), guard(26))
  },
  iron_tempest: {
    id: 'iron-trenches', fr: 'Traversée des tranchées', en: 'Trench crossing',
    offset: .39, inward: false, lift: 522, speed: 305,
    field: field('bunker', [28, 62, 127, 65, 93, 65, 127], 38, 6, meter(10), guard(27))
  },
  helios_56: {
    id: 'helios-reactor', fr: 'Réacteur de Tomorrowville', en: 'Tomorrowville reactor',
    offset: .5, lift: 584, speed: 352,
    field: field('fission', [8, 42, 28, 119, 28, 42, 8], 42, 5, guard(17), meter(10))
  },
  kemet_devoured_sun: {
    id: 'kemet-scales', fr: 'Pesée du cœur', en: 'Weighing of the heart',
    offset: .33, inward: true, lift: 594, speed: 303,
    field: field('feather', [8, 127, 42, 42, 107, 8, 62], 34, 6, guard(23), meter(11))
  },
  imperium_aeternum: {
    id: 'imperium-rostra', fr: 'Tribunes du Forum', en: 'Forum rostra',
    offset: .29, inward: true, lift: 541, speed: 335, relay: { lift: 615, speed: 364 },
    field: field('decree', [8, 28, 127, 0, 42, 42, 127], 31, 6, meter(12), guard(22))
  },
  aegea_moirai: {
    id: 'aegea-rings', fr: 'Anneaux du labyrinthe', en: 'Labyrinth rings',
    offset: .365, inward: false, lift: 575, speed: 264, relay: { lift: 532, speed: 393 },
    field: field('thread', [127, 65, 93, 85, 81, 95, 64], 27, 7, guard(27), meter(15))
  },
  nine_realms_last_twilight: {
    id: 'nine-realms-bridge', fr: 'Fragments du Bifröst', en: 'Bifrost shards',
    offset: .20, inward: true, lift: 596, speed: 412,
    field: field('bifrost', [8, 20, 42, 73, 42, 20, 8], 30, 7, guard(24), meter(16))
  },
  tawantinsuyu_split_sun: {
    id: 'qhapaq-terraces', fr: 'Lacets des falaises', en: 'Cliff switchbacks',
    offset: .235, inward: true, lift: 553, speed: 342, relay: { lift: 634, speed: 211 },
    field: field('khipu', [127, 42, 106, 43, 58, 40, 8], 44, 5, guard(18), meter(9))
  },
  yomi_no_kage: {
    id: 'yomi-gates', fr: 'Passage des torii', en: 'Torii passage',
    offset: .38, inward: true, lift: 588, speed: 366,
    field: field('inversion', [65, 127, 34, 127, 34, 34, 34], 26, 6, meter(14), guard(20))
  },
  mandate_nine_heavens: {
    id: 'mandate-rooftops', fr: 'Toits aux lanternes', en: 'Lantern rooftops',
    offset: .5, lift: 632, speed: 301,
    field: field('lantern', [28, 62, 73, 73, 62, 28, 8], 37, 6, guard(21), meter(12))
  },
  mythos_primordia: {
    id: 'primordia-altars', fr: 'Autels sans nom', en: 'Nameless altars',
    offset: .317, inward: false, lift: 520, speed: 254, relay: { lift: 652, speed: 273 },
    field: field('mask', [127, 65, 107, 65, 42, 34, 28], 30, 6, meter(13), guard(23))
  },
  crownless_sea: {
    id: 'crownless-moorings', fr: 'Amarres du port', en: 'Port moorings',
    offset: .405, inward: false, lift: 562, speed: 301,
    field: field('anchor', [28, 20, 28, 8, 107, 42, 28], 39, 5, meter(10), guard(19))
  },
  aetherion_seven_laws: {
    id: 'aetherion-pages', fr: 'Pages mouvantes', en: 'Shifting pages',
    offset: .252, inward: true, lift: 632, speed: 304, relay: { lift: 538, speed: 362 },
    field: field('grimoire', [0, 119, 73, 73, 73, 119, 8], 34, 7, guard(22), meter(15))
  },
  infernum_nine_pits: {
    id: 'infernum-chains', fr: 'Chaînes du marché', en: 'Market chains',
    offset: .355, inward: true, lift: 509, speed: 431, relay: { lift: 578, speed: 355 },
    field: field('bargain', [4, 12, 26, 59, 119, 119, 62], 24, 8, guard(24), meter(18))
  },
  ilyr_concordat: {
    id: 'ilyr-resonance', fr: 'Voies de résonance', en: 'Resonance lanes',
    offset: .28, inward: true, lift: 530, speed: 412, relay: { lift: 648, speed: 180 },
    field: field('quorum', [8, 0, 73, 20, 8, 0, 34], 45, 5, meter(9), guard(21))
  },
  drowned_testament: {
    id: 'greywake-tide', fr: 'Quais de Greywake', en: 'Greywake docks',
    offset: .413, inward: false, lift: 584, speed: 323,
    field: field('beacon', [8, 93, 28, 8, 28, 28, 62], 31, 6, guard(22), meter(12))
  },
  valedor_shattered_crown: {
    id: 'valedor-gates', fr: 'Portes de la Cité Libre', en: 'Free City gates',
    offset: .22, inward: true, lift: 579, speed: 382, relay: { lift: 535, speed: 306 },
    field: field('crossroads', [73, 107, 127, 62, 62, 0, 62], 42, 5, meter(10), guard(18))
  },
  aevum_fracture: {
    id: 'aevum-midnight', fr: 'Minuits décalés', en: 'Staggered midnights',
    offset: .26, inward: true, lift: 561, speed: 358, relay: { lift: 591, speed: 245 },
    field: field('midnight', [127, 34, 20, 8, 20, 42, 127], 32, 6, guard(23), meter(13))
  }
};

const venues = new Map([
  ['Nexus de Convergence', {
    id: 'nexus-relay', fr: 'Relais A.R.C.A.', en: 'A.R.C.A. relay', color: '#56f7dc',
    offset: .22, inward: true, lift: 554, speed: 264, relay: { lift: 600, speed: 329 },
    field: { ...field('suture', [8, 28, 42, 119, 42, 28, 8], 43, 5, guard(20), meter(10)),
      place: { fr: 'Parvis des Trames', en: 'Thread Plaza' } }
  }]
]);
for (const { key, universe, stages, visual } of manifest.universes) {
  const layout = designs[key];
  if (!layout) continue;
  venues.set(universe, { ...layout, color: key === 'ilyr_concordat' ? visual.colors.accent : visual.colors.grid,
    field: { ...layout.field, place: stages[0].name } });
}

export function fighterVenue(universe) {
  return venues.get(universe) || districtVenue(universe);
}
