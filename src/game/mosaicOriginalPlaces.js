import ORIGINAL_UNIVERSE_MANIFEST from './originalUniversesManifest.json' with { type: 'json' };

// The City reconstructs a public corner of each world. Keep the stage identity
// from the bible, without importing campaign progress or changing atlas keys.
// Coordinates are the three paired positions for the horizon, residents and exhibits.
const streets = {
  neon_rainline_bazaar: ['futureCity', [1300, 246, 1440, 685, 565, 1040], 'Auvent Ghostline', 'Ghostline awning',
    'Sous les bâches trouées, les marchands de Nadir-9 vendent le jour à la minute.',
    'Under patched tarps, Nadir-9 merchants sell daylight by the minute.'],
  aether_coppermarket: ['industrial', [570, 390, 1590, 735, 710, 1010], 'Balcon des soupapes', 'Valve balcony',
    'Les quartiers bas disparaissent sous les nuages à chaque purge des chaudières.',
    'The lower quarters vanish under clouds every time the boilers vent.'],
  meridian_thousand_dials: ['ruins', [930, 180, 530, 705, 1370, 1060], 'Loge des remonteurs', 'Winders’ gallery',
    'À Méridiana, les contrepoids descendent d’un cran quand un passant dépense une minute.',
    'In Meridiana the weights drop a notch whenever a passerby spends a minute.'],
  iron_zephyr_airfield: ['hangar', [1485, 205, 1360, 750, 330, 980], 'Verrière des aiguilleurs', 'Dispatchers’ lookout',
    'Les amarres des dirigeables sifflent dans la suie. Une radio récite un ordre vieux de quarante ans.',
    'Airship moorings whistle in the soot. A radio recites a forty-year-old order.'],
  helios_tomorrowville_expo: ['suburb', [770, 230, 405, 660, 1450, 965], 'Terrasse Terre-Lune', 'Earth–Moon terrace',
    'Au-dessus des pavillons pastel, une enseigne promet encore les vacances lunaires de 1956.',
    'Above the pastel pavilions, a sign still promises the lunar holidays of 1956.'],
  kemet_hall_two_truths: ['ruins', [870, 325, 250, 785, 1160, 1040], 'Seuil des scribes', 'Scribes’ threshold',
    'Les noms peints sur les colonnes attendent le premier rayon de la Barque solaire.',
    'The names painted on the columns await the first ray from the Solar Barque.'],
  roman_forum_four_eras: ['ruins', [1060, 235, 460, 695, 1530, 1020], 'Portique des calendriers', 'Portico of calendars',
    'Quatre ombres de la même colonne s’étirent vers quatre entrées du Forum.',
    'Four shadows of the same column stretch towards four entrances to the Forum.'],
  greek_living_labyrinth: ['ruins', [460, 295, 330, 725, 1100, 1000], 'Balcon des navettes', 'Shuttle balcony',
    'Dans les murs qui tournent, le bronze grince au rythme du métier des Moires.',
    'Inside the turning walls, bronze creaks to the rhythm of the Moirai’s loom.'],
  norse_bifrost_ruins: ['ruins', [1435, 345, 475, 750, 1545, 995], 'Dernière travée', 'Last span',
    'Le givre recouvre les traces de pas dès que le même crépuscule revient.',
    'Frost fills the footprints each time the same twilight falls.'],
  inca_qhapaq_nan_cliffs: ['ruins', [520, 385, 765, 700, 1470, 1010], 'Palier des chasquis', 'Chasqui landing',
    'Le Soleil Noir sépare les quatre quartiers. Sur la route haute, on compte encore quatre relais.',
    'The Black Sun divides the four quarters. Four relay posts still stand on the high road.'],
  japan_onmyo_archive: ['fog', [1010, 245, 510, 720, 1420, 1035], 'Galerie des tablettes', 'Tablet gallery',
    'Des silhouettes de la Parade nocturne se penchent sur les tablettes qui blanchissent.',
    'Figures from the Night Parade lean over the fading tablets.'],
  china_bureau_scrolls: ['ruins', [1375, 235, 580, 760, 1220, 1050], 'Quai des pétitions', 'Petition quay',
    'Les requêtes du fleuve s’accumulent au pied des marches du Bureau céleste.',
    'Petitions from the river pile up at the foot of the celestial bureau steps.'],
  primordia_archive_unborn: ['gate', [795, 315, 315, 690, 1380, 1020], 'Chambre des voyelles', 'Vowel chamber',
    'Au milieu des rayonnages vides, chaque son dessine une forme qui tient le temps d’un souffle.',
    'Among the empty shelves, each sound draws a shape that lasts a single breath.'],
  pirate_port_no_flag: ['fog', [1510, 390, 270, 910, 1075, 1040], 'Hune du port libre', 'Free port masthead',
    'Les équipages élisent leurs capitaines sur le quai, à portée de voix des navires sans pavillon.',
    'Crews elect their captains on the quay, within earshot of the flagless ships.'],
  magic_living_library: ['gate', [700, 390, 610, 750, 1620, 1010], 'Tribune des folios', 'Folio gallery',
    'Les sorts sans licence se cachent dans les marges des ouvrages approuvés.',
    'Unlicensed spells shelter in the margins of approved books.'],
  hell_market_contracts: ['industrial', [1110, 390, 1480, 710, 765, 1045], 'Comptoir des regrets', 'Regret counter',
    'Sous les balances de basalte, les reçus brûlent plus vite que les dettes.',
    'Under the basalt scales, receipts burn faster than debts.'],
  alien_orbital_concordat: ['futureCity', [1000, 190, 455, 740, 1490, 1030], 'Tribune du chœur Nym', 'Nym choir gallery',
    'Le chœur laisse une pause entre deux accords. Dans le verre, une colonie lointaine répond.',
    'The choir pauses between chords. A distant colony answers in the glass.'],
  lovecraft_greywake_harbor: ['fog', [470, 200, 300, 755, 1195, 1020], 'Coursive du phare', 'Lighthouse gallery',
    'À chaque tour du faisceau, la côte de Greywake dessine un nouveau cap.',
    'With every sweep of the beam, the Greywake coast grows a new headland.'],
  fantasy_crossroads_free_city: ['ruins', [1400, 325, 440, 710, 1510, 1030], 'Parvis des sept ateliers', 'Seven workshops square',
    'Du port à la forge de la Cité Libre, les marteaux se taisent quand sonne la cloche.',
    'From the harbour to the Free City forge, hammers fall silent when the bell sounds.'],
  uchronia_four_midnights: ['city', [875, 220, 1530, 780, 390, 1015], 'Croisée des quatre gares', 'Four stations crossing',
    'Les horloges des gares annoncent toutes minuit, chacune à une date différente.',
    'The station clocks all strike midnight, each on a different date.']
};

export const ORIGINAL_CITY_PLACES = Object.fromEntries(ORIGINAL_UNIVERSE_MANIFEST.universes.flatMap(world => {
  const stage = world.stages.find(candidate => Object.hasOwn(streets, candidate.id));
  if (!stage) return [];
  const [type, views, fr, en, mood, englishMood] = streets[stage.id];
  return [[world.universe, { ...stage.name, stageId: stage.id, type, views, mood, englishMood, lookout: [fr, en] }]];
}));
