// Original A.R.C.A. simulations. Keep names, palette and stage attribution tied
// to the world manifest. Points and fork segments use EngineRace coordinates.
import manifest from '../originalUniversesManifest.json' with { type: 'json' };

const fork = (segment, jumpSide, surface) => ({ segment, jumpSide, surface });
const prop = (kind, label, x, z, width, height, depth, color, rotation = 0) =>
  ({ kind, label, x, z, width, height, depth, color, rotation });

const courses = {
  neon_requiem: {
    name: ['Nadir-9 · Rails de la Ligne-Pluie', 'Nadir-9 · Rainline Rails'],
    difficulty: 3, roadWidth: 92, road: '#4a4a69',
    points: [[480, 440], [328, 440], [192, 391], [130, 290], [151, 174], [279, 103], [402, 103], [535, 157], [678, 157], [794, 203], [824, 326], [735, 413], [602, 440]],
    rally: [fork(4, 1, 'rain'), fork(7, -1, 'flux')],
    description: 'Longe le bazar sous la pluie acide. Après le coude des rails, vise le coffre Helix pour entrer dans le flux.',
    descriptionEn: 'Skirt the bazaar in acid rain. Past the kink in the rails, aim for the Helix vault to enter the stream.',
    landmarks: [
      prop('tower', 'Bazar de la Ligne-Pluie', 302, 264, 74, 184, 67, '#283875'),
      prop('bulkhead', 'Coffre mémoriel Helix', 480, 282, 140, 102, 46, '#71467f'),
      prop('spire', 'Cathédrale OMNIA', 655, 285, 79, 234, 65, '#564276')
    ]
  },
  aether_crown: {
    name: ['Aerolith · Ponts de cuivre', 'Aerolith · Copper Bridges'],
    difficulty: 2, roadWidth: 98, road: '#93775e',
    points: [[480, 444], [315, 444], [207, 388], [137, 310], [137, 174], [241, 109], [417, 109], [565, 131], [739, 131], [828, 224], [828, 337], [714, 400], [584, 420]],
    rally: [fork(3, -1, 'gust'), fork(7, 1, 'steam')],
    description: 'Garde le cap sur le pont suspendu. À la sortie de la fonderie, les conduites de vapeur annoncent le retour aux quais.',
    descriptionEn: 'Hold your line on the suspension bridge. Steam pipes mark the way from the foundry back to the docks.',
    landmarks: [
      prop('arch', 'Pont du Marché de Cuivre', 306, 269, 104, 110, 28, '#b27248'),
      prop('industrial', 'Fonderie de la Couronne', 464, 253, 108, 149, 94, '#9f6743'),
      prop('frigate', 'Quai du Moteur-Léviathan', 641, 269, 132, 97, 60, '#af9360')
    ]
  },
  meridian_clockwork: {
    name: ['Méridiana · Balancier de l’Astrarium', 'Meridiana · Astrarium Pendulum'],
    difficulty: 2, roadWidth: 96, road: '#94745b',
    points: [[480, 444], [328, 413], [215, 344], [174, 218], [255, 132], [389, 94], [557, 94], [688, 133], [788, 226], [786, 338], [665, 410]],
    rally: [fork(2, 1, 'oil'), fork(9, 1, 'gear')],
    description: 'Entre par le cadran ouest puis suis le grand arc de l’Astrarium. Les deux tremplins sont à droite.',
    descriptionEn: 'Enter at the west dial and follow the long Astrarium arc. Both ramps are on the right.',
    landmarks: [
      prop('clock-tower', 'Grande Horloge', 475, 260, 110, 219, 91, '#b48f5d'),
      prop('ring', 'Roue de l’Astrarium', 309, 254, 90, 112, 22, '#ccb16b'),
      prop('pipe', 'Contrepoids de la place', 631, 255, 58, 126, 59, '#917248')
    ]
  },
  iron_tempest: {
    name: ['Arken · Relais de la Ligne-Cendre', 'Arken · Ash Line Relay'],
    difficulty: 3, roadWidth: 92, road: '#817360',
    points: [[480, 442], [336, 442], [202, 399], [125, 299], [172, 177], [296, 106], [462, 106], [590, 145], [733, 137], [825, 226], [809, 361], [696, 425], [594, 400]],
    rally: [fork(4, -1, 'slow'), fork(9, -1, 'ash')],
    description: 'Sors de la boue avant les hangars de Zephyr. Après les cendres, garde de la place pour la chicane du retour.',
    descriptionEn: 'Clear the mud before the Zephyr hangars. Leave room for the home chicane after the ash.',
    landmarks: [
      prop('block', 'Bunker de la Ligne-Cendre', 310, 265, 91, 52, 74, '#665844'),
      prop('antenna', 'Relais radio d’Arken', 452, 272, 64, 184, 54, '#ae845d'),
      prop('hangar', 'Aérodrome Zephyr', 626, 274, 144, 82, 92, '#887364')
    ]
  },
  helios_56: {
    name: ['Tomorrowville · Parade lunaire', 'Tomorrowville · Lunar Parade'],
    difficulty: 1, roadWidth: 106, road: '#978878',
    points: [[480, 436], [316, 421], [195, 364], [136, 251], [208, 146], [347, 101], [509, 99], [659, 116], [787, 184], [825, 306], [745, 402], [613, 436]],
    rally: [fork(1, 1, 'flux'), fork(8, -1, 'steam')],
    description: 'Les pavillons ouvrent sur une longue courbe. Change de côté près du silo lunaire pour sauter la vapeur.',
    descriptionEn: 'The pavilions lead into a long sweep. Switch sides by the lunar silo to jump the steam.',
    landmarks: [
      prop('dish', 'Pavillon lunaire', 317, 258, 100, 98, 72, '#e88052'),
      prop('reactor', 'Cœur de HELIO-1', 489, 257, 137, 146, 97, '#c4ae87'),
      prop('tower', 'Silo lunaire 7', 661, 266, 68, 162, 66, '#e8cba0')
    ]
  },
  kemet_devoured_sun: {
    name: ['Kemet · Balance des Deux Vérités', 'Kemet · Scales of Two Truths'],
    difficulty: 2, roadWidth: 96, road: '#bb854c',
    points: [[480, 438], [301, 438], [193, 367], [153, 256], [223, 159], [374, 102], [543, 102], [674, 135], [764, 223], [814, 334], [724, 414], [603, 438]],
    rally: [fork(4, 1, 'sand'), fork(8, -1, 'ash')],
    description: 'Contourne le registre sans couper la pesée. Après la ligne droite, le temple rouge annonce les cendres.',
    descriptionEn: 'Circle the ledger without cutting through the weighing hall. Watch for ash beyond the red temple.',
    landmarks: [
      prop('sandstone-terrace', 'Salle des Deux Vérités', 302, 266, 94, 84, 70, '#c59966'),
      prop('pyramid', 'Temple de l’Éclipse Rouge', 481, 255, 152, 139, 115, '#c77138'),
      prop('ship', 'Barque solaire', 650, 268, 108, 80, 52, '#e9ad46')
    ]
  },
  imperium_aeternum: {
    name: ['Forum · Tour des Quatre Époques', 'Forum · Four Ages Circuit'],
    difficulty: 2, roadWidth: 98, road: '#b9a58b',
    points: [[480, 442], [351, 442], [221, 416], [137, 332], [137, 191], [221, 112], [373, 100], [560, 100], [710, 112], [811, 189], [811, 338], [712, 424], [586, 442]],
    rally: [fork(3, -1, 'rain'), fork(9, 1, 'ash')],
    description: 'Reste parallèle aux colonnades. Après le Feu Vestal, prends la contre-allée de la porte Bifrons.',
    descriptionEn: 'Run parallel to the colonnades. After the Vestal fire, take the service lane by the Bifrons gate.',
    landmarks: [
      prop('temple', 'Tribune du Forum', 298, 264, 127, 99, 89, '#c7ad8a'),
      prop('spire', 'Feu Vestal', 472, 263, 69, 118, 61, '#e89041'),
      prop('arch', 'Porte Bifrons', 650, 269, 137, 148, 39, '#bfa583')
    ]
  },
  aegea_moirai: {
    name: ['Aegea · Fil du Labyrinthe', 'Aegea · Labyrinth Thread'],
    difficulty: 3, roadWidth: 92, road: '#877961',
    points: [[480, 442], [337, 421], [204, 398], [135, 310], [156, 190], [258, 118], [389, 106], [501, 160], [633, 115], [766, 154], [822, 259], [771, 371], [650, 418], [562, 394]],
    rally: [fork(5, 1, 'gear'), fork(8, -1, 'gust')],
    description: 'Les anneaux du labyrinthe mènent au double coude. Redresse-toi avant les rafales de la falaise.',
    descriptionEn: 'Follow the labyrinth rings to the double bend. Straighten up before the cliff gusts.',
    landmarks: [
      prop('ruins', 'Anneau du Labyrinthe Vivant', 304, 270, 111, 97, 84, '#a18056'),
      prop('ring', 'Métier des Moires', 479, 291, 118, 129, 32, '#a6764b'),
      prop('crystal', 'Falaise des Reflets', 639, 270, 86, 155, 64, '#5c9dbb')
    ]
  },
  nine_realms_last_twilight: {
    name: ['Bifröst · Arches du Crépuscule', 'Bifröst · Twilight Arches'],
    difficulty: 3, roadWidth: 94, road: '#657690',
    points: [[480, 441], [329, 415], [210, 364], [141, 276], [177, 167], [296, 109], [437, 124], [560, 99], [698, 110], [796, 187], [826, 316], [729, 402], [596, 439]],
    rally: [fork(4, -1, 'ice'), fork(9, 1, 'roots')],
    description: 'Survole le pont gelé puis serre les racines d’Yggdrasil. La Mer-Anneau indique le dernier virage.',
    descriptionEn: 'Jump the frozen bridge, then hug the roots of Yggdrasil. The Ring Sea marks the final bend.',
    landmarks: [
      prop('arch', 'Arche brisée du Bifröst', 301, 259, 101, 109, 33, '#8aa6c6'),
      prop('tree', 'Yggdrasil', 465, 270, 160, 216, 103, '#598678'),
      prop('ring', 'Mer-Anneau de Midgard', 654, 265, 127, 107, 29, '#608ea6')
    ]
  },
  tawantinsuyu_split_sun: {
    name: ['Qhapaq Ñan · Lacets du Soleil Fendu', 'Qhapaq Ñan · Split Sun Switchbacks'],
    difficulty: 4, roadWidth: 90, road: '#c19265',
    points: [[480, 446], [342, 439], [215, 396], [126, 302], [171, 187], [283, 105], [396, 103], [499, 163], [607, 125], [714, 105], [821, 183], [826, 306], [728, 402], [607, 430]],
    rally: [fork(4, 1, 'gust'), fork(11, -1, 'sand')],
    description: 'Garde une marge sur la corniche. Laisse filer le premier lacet et ressors droit vers les terrasses.',
    descriptionEn: 'Leave room on the cliff road. Run wide on the first switchback and exit straight towards the terraces.',
    landmarks: [
      prop('sandstone-terrace', 'Terrasses du Qhapaq Ñan', 304, 262, 115, 80, 84, '#c29568'),
      prop('temple', 'Temple du Soleil Fendu', 487, 285, 136, 125, 73, '#ae7a43'),
      prop('canyon', 'Puits solaire d’Uku Pacha', 660, 265, 107, 150, 73, '#805137')
    ]
  },
  yomi_no_kage: {
    name: ['Yomi · Sentier des Torii inversés', 'Yomi · Inverted Torii Trail'],
    difficulty: 3, roadWidth: 94, road: '#705267',
    points: [[480, 438], [332, 440], [208, 384], [145, 294], [168, 182], [279, 112], [407, 97], [540, 142], [688, 119], [792, 183], [815, 302], [721, 387], [615, 420]],
    rally: [fork(4, -1, 'roots'), fork(7, -1, 'mist')],
    description: 'Suis les lanternes entre les racines. Dans la brume de l’archive, garde la gauche pour retrouver le tremplin.',
    descriptionEn: 'Follow the lanterns through the roots. In the archive mist, keep left to reach the next ramp.',
    landmarks: [
      prop('tree', 'Bois du sanctuaire', 309, 267, 94, 143, 68, '#5c335f'),
      prop('gate', 'Torii inversé', 477, 273, 157, 128, 30, '#b23952'),
      prop('house', 'Archive Onmyō des Cent Noms', 638, 266, 98, 86, 80, '#744665')
    ]
  },
  mandate_nine_heavens: {
    name: ['Neuf Cieux · Ponts des Lanternes', 'Nine Heavens · Lantern Bridges'],
    difficulty: 2, roadWidth: 100, road: '#a77857',
    points: [[480, 444], [350, 419], [218, 384], [149, 278], [182, 164], [303, 110], [435, 104], [582, 126], [710, 143], [810, 232], [797, 353], [688, 421], [580, 440]],
    rally: [fork(1, 1, 'mist'), fork(8, -1, 'rain')],
    description: 'Les lanternes jalonnent la courbe du canal. Place-toi tôt pour franchir le pont de la Porte-dragon.',
    descriptionEn: 'Lanterns trace the canal bend. Pick a lane early on the bridge to the Dragon Gate.',
    landmarks: [
      prop('house', 'Cité des Lanternes', 305, 259, 95, 90, 77, '#aa7459'),
      prop('castle', 'Bureau des Dix Mille Rouleaux', 463, 270, 131, 147, 93, '#a58558'),
      prop('gate', 'Porte-dragon', 642, 267, 128, 128, 35, '#b65b33')
    ]
  },
  mythos_primordia: {
    name: ['Primordia · Orbite des trois signes', 'Primordia · Orbit of Three Signs'],
    difficulty: 1, roadWidth: 104, road: '#897664',
    points: [[480, 438], [307, 420], [188, 341], [157, 217], [255, 137], [407, 98], [563, 98], [708, 143], [803, 246], [770, 355], [652, 416]],
    rally: [fork(3, -1, 'gravity'), fork(7, 1, 'mist')],
    description: 'Une grande ellipse relie trois signes. Prends ton élan devant le temple et vise l’arche dans la brume.',
    descriptionEn: 'A broad ellipse links three signs. Build speed by the temple and aim for the arch in the mist.',
    landmarks: [
      prop('ruins', 'Temple avant les Dieux', 307, 267, 106, 112, 81, '#877462'),
      prop('crystal', 'Premier signe', 478, 260, 109, 193, 87, '#62aeb8'),
      prop('portal', 'Archive des Mythes à Naître', 645, 270, 105, 111, 27, '#937590')
    ]
  },
  crownless_sea: {
    name: ['Port Sans Pavillon · Détour des amarres', 'Flagless Port · Mooring Run'],
    difficulty: 3, roadWidth: 94, road: '#a77c58',
    points: [[480, 442], [321, 443], [190, 378], [122, 276], [175, 163], [294, 109], [398, 116], [493, 173], [605, 152], [716, 103], [820, 192], [827, 306], [738, 392], [609, 427]],
    rally: [fork(1, -1, 'rain'), fork(9, 1, 'gust')],
    description: 'Longe les quais mouillés puis contourne la cale en deux temps. Les mâts indiquent la sortie du port.',
    descriptionEn: 'Follow the wet docks, then take the slipway bend in two stages. The masts mark the harbour exit.',
    landmarks: [
      prop('ship', 'Navire du Port Sans Pavillon', 307, 261, 138, 121, 69, '#8c6345'),
      prop('tower', 'Clocher des amarres', 479, 282, 65, 127, 54, '#ab854e'),
      prop('frigate', 'Cimetière du Calme Mort', 651, 267, 129, 98, 67, '#577885')
    ]
  },
  aetherion_seven_laws: {
    name: ['Aetherion · Allée des Sept Lois', 'Aetherion · Seven Laws Gallery'],
    difficulty: 2, roadWidth: 96, road: '#74668e',
    points: [[480, 442], [350, 442], [218, 405], [143, 317], [155, 192], [258, 114], [391, 97], [522, 119], [662, 102], [785, 173], [817, 300], [751, 403], [613, 439]],
    rally: [fork(3, 1, 'flux'), fork(8, 1, 'gravity')],
    description: 'Sors des rayonnages par le tremplin droit. La faible gravité du Cercle Blanc favorise un second saut.',
    descriptionEn: 'Take the right ramp out of the stacks. Low gravity at the White Circle favours another jump.',
    landmarks: [
      prop('tower', 'Bibliothèque des Sorts Vivants', 304, 268, 87, 156, 76, '#675188'),
      prop('castle', 'Académie des Sept Lois', 480, 256, 153, 171, 93, '#8174ab'),
      prop('ring', 'Cercle Blanc de l’Exception', 653, 264, 113, 106, 24, '#f1ecff')
    ]
  },
  infernum_nine_pits: {
    name: ['Infernum · Péage des Auditeurs', 'Infernum · Auditors’ Toll'],
    difficulty: 4, roadWidth: 90, road: '#995146',
    points: [[480, 441], [326, 441], [201, 399], [132, 295], [176, 185], [289, 114], [400, 95], [536, 149], [676, 113], [805, 170], [823, 304], [739, 406], [616, 430]],
    rallyRule: 'toll',
    rally: [fork(4, 1, 'ash'), fork(9, -1, 'toll')],
    description: 'Après les échoppes, vise les trois registres suspendus. Le péage des Auditeurs se trouve dans la descente.',
    descriptionEn: 'Look for three hanging ledgers beyond the stalls. The Auditors’ toll lies on the descent.',
    landmarks: [
      prop('house', 'Échoppes du Marché des Contrats', 307, 261, 104, 84, 76, '#a85232'),
      prop('castle', 'Salle du Trône Rouge', 467, 274, 130, 176, 87, '#7c3330'),
      prop('toll-gate', 'Trois registres des Auditeurs', 674, 260, 130, 126, 38, '#a1402e', -1.38)
    ]
  },
  ilyr_concordat: {
    name: ['Ilyr · Anneau des cinq voix', 'Ilyr · Ring of Five Voices'],
    difficulty: 2, roadWidth: 100, road: '#556c8a',
    points: [[480, 443], [333, 443], [206, 380], [134, 274], [183, 161], [311, 101], [459, 101], [594, 132], [727, 132], [822, 226], [808, 354], [687, 416], [580, 443]],
    rallyRule: 'quorum',
    rally: [fork(1, -1, 'gravity'), fork(7, 1, 'resonance')],
    description: 'Simulation A.R.C.A. Suis les cinq flèches de l’Assemblée orbitale. À la sortie du coude de Nym, rejoins le Treillis.',
    descriptionEn: 'A.R.C.A. simulation. Follow the five Assembly spires. Exit the Nym bend towards the Lattice.',
    landmarks: [
      prop('crystal', 'Lune vivante Nym', 298, 261, 85, 118, 78, '#6bcac9'),
      prop('quorum', 'Cinq secteurs de l’Assemblée', 470, 272, 161, 174, 111, '#468aa6'),
      prop('ring', 'Treillis de l’Architecte Pâle', 649, 273, 119, 123, 29, '#b5cede')
    ]
  },
  drowned_testament: {
    name: ['Greywake · Quai de basse mer', 'Greywake · Low Tide Quay'],
    difficulty: 3, roadWidth: 94, road: '#53747b',
    points: [[480, 441], [345, 411], [196, 382], [139, 268], [190, 162], [307, 110], [429, 151], [560, 102], [710, 125], [801, 204], [823, 333], [700, 422], [589, 439]],
    rally: [fork(1, 1, 'rain'), fork(10, -1, 'mist')],
    description: 'La marée couvre déjà le premier quai. Après l’observatoire, garde le phare en vue pour sortir de la brume.',
    descriptionEn: 'The tide is over the first quay. Keep the beacon in sight beyond the observatory to escape the mist.',
    landmarks: [
      prop('tower', 'Phare de Greywake', 297, 261, 68, 171, 66, '#86aeb1'),
      prop('dish', 'Observatoire des Angles Impossibles', 463, 286, 125, 111, 79, '#68678b'),
      prop('castle', 'Basilique sous la Marée', 636, 261, 121, 150, 88, '#426877')
    ]
  },
  valedor_shattered_crown: {
    name: ['Valedor · Tour de la Cité Libre', 'Valedor · Free City Circuit'],
    difficulty: 1, roadWidth: 104, road: '#918569',
    points: [[480, 439], [336, 424], [211, 376], [151, 264], [194, 158], [322, 107], [458, 105], [606, 115], [739, 163], [809, 268], [766, 378], [637, 429]],
    rally: [fork(4, -1, 'roots'), fork(10, 1, 'sand')],
    description: 'La forêt borde le carrefour. Après le Pic Creux, prends au large la dernière courbe sablonneuse.',
    descriptionEn: 'The forest borders the crossroads. Beyond Hollow Peak, take a wide line into the sandy final curve.',
    landmarks: [
      prop('house', 'Carrefour de la Cité Libre', 306, 263, 95, 85, 74, '#ae7957'),
      prop('mountain', 'Pic Creux du Dragon', 469, 256, 150, 183, 95, '#737478'),
      prop('castle', 'Trône aux Sept Fragments', 640, 264, 120, 141, 86, '#9d9077')
    ]
  },
  aevum_fracture: {
    name: ['Aevum · Les Quatre Minuits', 'Aevum · Four Midnights'],
    difficulty: 3, roadWidth: 92, road: '#76698d',
    points: [[480, 443], [341, 443], [202, 389], [147, 279], [181, 176], [299, 109], [425, 99], [555, 154], [695, 123], [791, 185], [820, 313], [733, 393], [608, 435]],
    rally: [fork(1, 1, 'gear'), fork(7, -1, 'flux')],
    description: 'Entre au premier minuit par la place des cadrans. Le décalage des avenues annonce le flux chronal.',
    descriptionEn: 'Enter the first midnight by the clock square. The offset avenues lead into the time stream.',
    landmarks: [
      prop('clock-tower', 'Premier Minuit', 297, 259, 74, 147, 63, '#a18769'),
      prop('clock-tower', 'Deuxième Minuit', 405, 281, 73, 178, 61, '#746787'),
      prop('clock-tower', 'Troisième Minuit', 543, 267, 71, 194, 65, '#51768e'),
      prop('clock-tower', 'Quatrième Minuit', 656, 274, 70, 119, 65, '#86614e')
    ]
  }
};

const authored = manifest.universes.filter(world => Object.hasOwn(courses, world.key));
export const ORIGINAL_KART_TRACKS = Object.freeze(Object.fromEntries(authored.map(world => {
  const { road, landmarks, ...course } = courses[world.key];
  return [world.universe, {
    ...course, original: true, layout: world.key, place: world.stages[0].name.fr,
    palette: { road }, landmarks: landmarks.map(p => ({ ...p, accent: world.visual.colors.accent }))
  }];
})));
