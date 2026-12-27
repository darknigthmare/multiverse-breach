// New A.R.C.A. routes composed from hand-drawn driving sectors.
// The two sections share a tangent at the grid and meet on the back straight.
// Gate indices are local to each section, measured from its first point.
const sector = (gate, points) => ({ gate, points });
const west = {
  plaza: sector(1, [[480, 438], [314, 438], [180, 370], [124, 256], [191, 158], [327, 104]]),
  docks: sector(3, [[480, 438], [296, 438], [184, 400], [117, 309], [117, 169], [227, 104]]),
  ridge: sector(4, [[480, 438], [356, 438], [224, 395], [133, 307], [184, 180], [302, 102], [393, 118]]),
  crescent: sector(2, [[480, 438], [330, 419], [210, 350], [161, 224], [241, 144], [347, 104]]),
  sidings: sector(1, [[480, 438], [338, 438], [188, 438], [116, 349], [115, 210], [209, 132], [336, 104]]),
  terraces: sector(3, [[480, 438], [365, 438], [251, 393], [146, 337], [158, 201], [257, 118], [365, 137]]),
  narrows: sector(4, [[480, 438], [322, 438], [219, 357], [181, 262], [198, 158], [346, 101]]),
  viaduct: sector(3, [[480, 438], [354, 413], [210, 413], [122, 338], [121, 181], [245, 108], [367, 104]]),
  winding: sector(2, [[480, 438], [363, 438], [232, 399], [126, 321], [160, 213], [275, 149], [361, 104]]),
  basin: sector(4, [[480, 438], [296, 438], [178, 381], [118, 276], [191, 167], [318, 153], [397, 103]]),
  shore: sector(1, [[480, 438], [318, 405], [161, 381], [108, 271], [191, 167], [309, 104]]),
  slalom: sector(3, [[480, 438], [382, 438], [277, 390], [153, 365], [125, 228], [222, 119], [332, 92], [402, 141]])
};
const east = {
  square: sector(3, [[480, 104], [634, 104], [769, 141], [836, 202], [836, 350], [737, 438], [632, 438]]),
  hairpin: sector(2, [[480, 104], [656, 104], [775, 173], [810, 305], [729, 410], [609, 438]]),
  arc: sector(3, [[480, 104], [628, 106], [749, 163], [812, 266], [752, 383], [611, 438]]),
  bay: sector(1, [[480, 104], [594, 135], [741, 150], [833, 220], [823, 337], [713, 401], [610, 438]]),
  chicane: sector(2, [[480, 104], [610, 141], [740, 115], [836, 207], [831, 324], [731, 406], [612, 438]]),
  bridge: sector(3, [[480, 104], [650, 104], [777, 104], [843, 197], [843, 354], [729, 425], [624, 438]]),
  dip: sector(1, [[480, 104], [606, 104], [727, 173], [795, 249], [762, 360], [652, 424]]),
  ramparts: sector(4, [[480, 104], [626, 108], [743, 140], [814, 218], [822, 339], [708, 418], [595, 397]]),
  inlet: sector(1, [[480, 104], [575, 152], [714, 104], [823, 176], [833, 303], [728, 402], [628, 438]]),
  winding: sector(4, [[480, 104], [594, 104], [715, 159], [820, 191], [834, 318], [728, 411], [604, 412]]),
  garden: sector(2, [[480, 104], [638, 104], [766, 186], [805, 306], [700, 387], [582, 438]]),
  pier: sector(3, [[480, 104], [597, 104], [718, 139], [806, 208], [800, 347], [675, 427], [566, 437]])
};

// Position and colour the three landmarks independently from the chassis,
// sprites, base terrain, road paint and horizon. No imported DLC is required.
const prop = (kind, label, labelEn, height) => ({ kind, label, labelEn, height });
function circuit({ path, difficulty, theme, colors, forks, rallyRule, source, props, instructions, ...brief }) {
  const [entry, exit] = path;
  const a = west[entry], b = east[exit];
  const [road, shoulder, accent] = colors;
  const [first, second] = forks;
  return {
    ...brief, difficulty, theme, layout: entry + '-' + exit, points: [...a.points, ...b.points],
    roadWidth: [0, 104, 98, 92, 88][difficulty], palette: { road, shoulder, accent },
    rallyRule, rally: [
      { segment: a.gate, jumpSide: first[0], surface: first[1] },
      { segment: a.points.length + b.gate, jumpSide: second[0], surface: second[1] }
    ],
    description: instructions[0], descriptionEn: instructions[1],
    references: ['https://github.com/darknigthmare/multiverse-breach/blob/master/DLC/' + source],
    landmarks: props.map(({ kind, label, labelEn, height }, i) => ({
      kind, label, labelEn, height, x: [310, 480, 650][i], z: [262, 271, 262][i],
      width: i === 1 ? 137 : 87, depth: i === 1 ? 87 : 59,
      color: i === 1 ? shoulder : road, accent, rotation: [0.4, 0, -0.4][i]
    }))
  };
}

export const KART_EXPANSION_TRACKS = Object.freeze({
  'A Nightmare on Elm Street': circuit({
    name: ['Springwood · Rondes de minuit', 'Springwood · Midnight Rounds'], place: 'Elm Street, Springwood',
    source: 'ANightmareOnElmStreet/data/stageLoreProfiles.js',
    path: ['narrows', 'ramparts'], difficulty: 3, theme: 'city', colors: ['#594852', '#a86255', '#f4c58b'],
    forks: [[-1, 'mist'], [1, 'steam']], rallyRule: 'relay',
    props: [prop('house', 'Façade du 1428', 'Front of No. 1428', 82), prop('tower', 'Aile de Westin Hills', 'Westin Hills wing', 165), prop('pipe', 'Chaufferie', 'Boiler room', 107)],
    instructions: ['Attends la sortie du passage étroit avant de viser les conduites.', 'Wait until the narrow lane opens before lining up with the pipes.']
  }),
  'Back to the Future': circuit({
    name: ['Hill Valley · Minute de trop', 'Hill Valley · Extra Minute'], place: 'Hill Valley 1955, place de l’horloge',
    source: 'BackToTheFuture/data/canonRosterWavePartE.js',
    path: ['plaza', 'square'], difficulty: 1, theme: 'city', colors: ['#766764', '#d5986a', '#80e4fc'],
    forks: [[1, 'rain'], [-1, 'flux']], rallyRule: 'echo',
    props: [prop('house', 'Café de la place', 'Town square café', 75), prop('clock-tower', 'Horloge municipale', 'Town clock', 191), prop('arch', 'Passage des lignes temporelles', 'Timeline crossing', 106)],
    instructions: ['Passe sous la pluie côté café puis accélère face à la grande horloge.', 'Clear the rain by the café and build speed facing the clock.']
  }),
  'Beat Banger — Safe Rhythm Studio': circuit({
    name: ['Studio · Retour de scène', 'Studio · Stage Return'], place: 'Studio de percussion',
    source: 'BeatBangerSafeRhythmStudio/data/canonRosterWavePartG.js',
    path: ['sidings', 'arc'], difficulty: 1, theme: 'stage', colors: ['#744d72', '#d082a3', '#ffe977'],
    forks: [[1, 'gear'], [-1, 'resonance']], rallyRule: 'relay',
    props: [prop('block', 'Cabine de percussion', 'Percussion booth', 71), prop('dish', 'Console de mixage', 'Mixing desk', 126), prop('tower', 'Colonne de scène', 'Stage column', 100)],
    instructions: ['Prends le rythme sur la ligne droite et relâche le virage en suivant la scène.', 'Find the beat on the straight and unwind the turn past the stage.']
  }),
  'Bible Black': circuit({
    name: ['Archives · Ronde de fermeture', 'Archives · Closing Round'], place: 'Sous-sol des archives de l’école',
    source: 'BibleBlack/data/canonRosterWavePartE.js',
    path: ['terraces', 'square'], difficulty: 2, theme: 'castle', colors: ['#685a67', '#ac9479', '#e6bd8d'],
    forks: [[-1, 'mist'], [-1, 'gear']], rallyRule: 'echo',
    props: [prop('gate', 'Grille de l’école', 'School gates', 79), prop('tower', 'Archives de la chronologie', 'Timeline archives', 151), prop('house', 'Annexe des dossiers', 'Records annex', 87)],
    instructions: ['Garde une marge le long des archives, puis redresse avant les engrenages.', 'Leave room by the archives, then straighten before the gears.']
  }),
  'BIT.TRIP': circuit({
    name: ['Grille · Contretemps', 'Grid · Offbeat'], place: 'Grille de pulsation BEAT',
    source: 'BITTRIP/data/canonRosterWavePartI.js',
    path: ['viaduct', 'pier'], difficulty: 2, theme: 'voxel', colors: ['#485570', '#fd815d', '#68fff1'],
    forks: [[-1, 'flux'], [1, 'resonance']], rallyRule: 'relay',
    props: [prop('block', 'Première impulsion', 'First pulse', 70), prop('ring', 'Boucle de rythme', 'Rhythm loop', 139), prop('crystal', 'Signal de fin', 'End signal', 101)],
    instructions: ['Laisse filer la première ligne de pulsations et prépare ton retour au cristal.', 'Follow the pulse straight and set up your return at the crystal.']
  }),
  'Buckshot Roulette': circuit({
    name: ['Salle des probabilités', 'Probability Room'], place: 'Galerie des indices',
    source: 'BuckshotRoulette/data/canonRosterWavePartH.js',
    path: ['narrows', 'dip'], difficulty: 2, theme: 'industrial', colors: ['#655453', '#b77852', '#f7d792'],
    forks: [[1, 'oil'], [1, 'gear']], rallyRule: 'relay',
    props: [prop('pipe', 'Conduites du lavabo', 'Sink pipes', 63), prop('block', 'Table de probabilités', 'Probability table', 94), prop('bulkhead', 'Issue des indices', 'Clue exit', 106)],
    instructions: ['Ralentis dans le passage huilé pour reprendre de la vitesse à la table.', 'Ease through the slick passage and pick up speed by the table.']
  }),
  'Dead by Daylight': circuit({
    name: ['MacMillan · Relais de la tour', 'MacMillan · Tower Relay'], place: 'Domaine MacMillan, tour à charbon',
    source: 'DeadByDaylight/data/canonRosterWavePartD.js',
    path: ['viaduct', 'ramparts'], difficulty: 3, theme: 'industrial', colors: ['#5f5751', '#aa8652', '#f2c375'],
    forks: [[1, 'ash'], [-1, 'mist']], rallyRule: 'echo',
    props: [prop('hangar', 'Dépôt du domaine', 'Estate depot', 82), prop('tower', 'Tour à charbon', 'Coal tower', 215), prop('industrial', 'Groupe des générateurs', 'Generator bank', 112)],
    instructions: ['Quitte les cendres sur la droite. Dans la brume, suis le contour des générateurs.', 'Leave the ash on the right. Follow the generators through the mist.']
  }),
  'Deponia': circuit({
    name: ['KuVaq · Cour des rebuts', 'KuVaq · Scrap Yard'], place: 'KuVaq, marché et décharge',
    source: 'Deponia/data/canonRosterWavePartH.js',
    path: ['basin', 'bay'], difficulty: 2, theme: 'desert', colors: ['#a57144', '#ebad59', '#94dab0'],
    forks: [[-1, 'sand'], [1, 'oil']], rallyRule: 'relay',
    props: [prop('block', 'Ferraille du marché', 'Market scrap heap', 67), prop('hangar', 'Atelier de récupération', 'Salvage workshop', 118), prop('ship', 'Croiseur de l’Organon', 'Organon cruiser', 139)],
    instructions: ['À la sortie du creux, vise le croiseur pour contourner la nappe d’huile.', 'Aim at the cruiser when leaving the hollow to clear the oil slick.']
  }),
  'Discipline: The Record of a Crusade': circuit({
    name: ['Saint Arcadia · Aile des registres', 'Saint Arcadia · Records Wing'], place: 'Saint Arcadia, archives administratives',
    source: 'DisciplineTheRecordOfACrusade/data/canonRosterWavePartE.js',
    path: ['sidings', 'hairpin'], difficulty: 2, theme: 'castle', colors: ['#745f54', '#c5a377', '#9ad5e9'],
    forks: [[1, 'gear'], [-1, 'flux']], rallyRule: 'echo',
    props: [prop('house', 'Bureau des dossiers', 'Records office', 87), prop('tower', 'Aile scellée', 'Sealed wing', 179), prop('gate', 'Porte de la salle d’audience', 'Courtroom door', 114)],
    instructions: ['Reste parallèle à la façade. Place-toi avant le retour de courant près de la porte.', 'Follow the façade. Pick a lane before power returns at the gate.']
  }),
  'Final Fantasy VIII': circuit({
    name: ['Balamb · Promenade des passerelles', 'Balamb · Walkway Circuit'], place: 'Hall de Balamb Garden',
    source: 'FinalFantasyVIII/data/stageLoreProfiles.js',
    path: ['crescent', 'garden'], difficulty: 2, theme: 'laboratory', colors: ['#819599', '#d0b474', '#89ebff'],
    forks: [[-1, 'gust'], [1, 'rain']], rallyRule: 'relay',
    props: [prop('arch', 'Passerelle de Balamb', 'Balamb walkway', 99), prop('ring', 'Anneau du hall', 'Lobby ring', 162), prop('tree', 'Jardin intérieur', 'Indoor garden', 113)],
    instructions: ['Enroule la courbe du hall et prends appui devant le jardin intérieur.', 'Sweep around the hall and use grip by the inner garden.']
  }),
  'Final Fantasy XIII': circuit({
    name: ['Hanging Edge · Quais suspendus', 'Hanging Edge · Suspended Platforms'], place: 'Voies de la Purge à Hanging Edge',
    source: 'FinalFantasyXIII/data/stageLoreProfiles.js',
    path: ['viaduct', 'bridge'], difficulty: 3, theme: 'orbital', colors: ['#685c7c', '#dc98c4', '#c1f6ff'],
    forks: [[1, 'flux'], [-1, 'gravity']], rallyRule: 'echo',
    props: [prop('bulkhead', 'Quai de départ', 'Departure platform', 89), prop('arch', 'Voies suspendues', 'Suspended tracks', 159), prop('spire', 'Structure des fal’Cie', 'Fal’Cie structure', 146)],
    instructions: ['Aborde les deux viaducs bien droit. Les voies s’inversent après la grande arche.', 'Line up straight for both viaducts. The lanes swap after the arch.']
  }),
  'Final Fantasy XV': circuit({
    name: ['Insomnia · Tour du parvis', 'Insomnia · Citadel Lap'], place: 'Parvis de la Citadelle d’Insomnia',
    source: 'FinalFantasyXV/data/stageLoreProfiles.js',
    path: ['plaza', 'ramparts'], difficulty: 3, theme: 'city', colors: ['#555d73', '#9286ad', '#f3bd83'],
    forks: [[-1, 'rain'], [-1, 'ash']], rallyRule: 'relay',
    props: [prop('gate', 'Porte du parvis', 'Forecourt gate', 97), prop('castle', 'Citadelle d’Insomnia', 'Insomnia Citadel', 194), prop('tower', 'Tour du rempart', 'Rampart tower', 156)],
    instructions: ['Remonte l’avenue humide et garde une réserve pour le retour en décalé.', 'Climb the wet avenue and save some speed for the offset return.']
  }),
  'Finding Frankie': circuit({
    name: ['Palais · Piste des projecteurs', 'Palace · Spotlight Run'], place: 'Galeries du Parkour Palace',
    source: 'FindingFrankie/data/canonRosterWavePartI.js',
    path: ['slalom', 'hairpin'], difficulty: 3, theme: 'stage', colors: ['#745279', '#e9717a', '#bbf78c'],
    forks: [[1, 'gear'], [1, 'flux']], rallyRule: 'relay',
    props: [prop('arch', 'Gradins du palais', 'Palace stands', 98), prop('dish', 'Relais de diffusion', 'Broadcast relay', 148), prop('block', 'Régie du direct', 'Live control room', 74)],
    instructions: ['Anticipe le double coude du palais avant la grande courbe de la régie.', 'Set up for the double kink before the long bend by the control booth.']
  }),
  'Freddi Fish': circuit({
    name: ['Récif · Courant des semences', 'Reef · Seed Current'], place: 'Récif corallien et jardin de varech',
    source: 'FreddiFish/data/canonRosterWavePartI.js',
    path: ['shore', 'arc'], difficulty: 1, theme: 'ocean', colors: ['#557b83', '#7fcfc7', '#fbe679'],
    forks: [[-1, 'rain'], [1, 'mist']], rallyRule: 'echo',
    props: [prop('crystal', 'Jardin de varech', 'Kelp garden', 70), prop('house', 'École du récif', 'Reef school', 100), prop('rock', 'Massif de corail', 'Coral outcrop', 85)],
    instructions: ['Suis le récif sans couper la courbe. L’école marque la moitié du parcours.', 'Follow the reef without cutting the bend. The school marks halfway.']
  }),
  'Friday the 13th': circuit({
    name: ['Crystal Lake · Dernier embarcadère', 'Crystal Lake · Last Landing'], place: 'Chalets du camp de Crystal Lake',
    source: 'FridayThe13th/data/canonRosterWavePartM.js',
    path: ['shore', 'winding'], difficulty: 2, theme: 'forest', colors: ['#6f7258', '#a99462', '#cce7ad'],
    forks: [[1, 'roots'], [-1, 'mist']], rallyRule: 'relay',
    props: [prop('house', 'Chalets du camp', 'Camp cabins', 72), prop('tree', 'Pinède du lac', 'Lakeside pines', 165), prop('ship', 'Barque de l’embarcadère', 'Boat by the jetty', 64)],
    instructions: ['Quitte les chalets par la clairière et cherche la barque derrière les pins.', 'Leave the cabins through the clearing and watch for the boat beyond the pines.']
  }),
  'Futurama': circuit({
    name: ['New New York · Livraison express', 'New New York · Express Delivery'], place: 'New New York, quai de Planet Express',
    source: 'Futurama/data/stageLoreProfiles.js',
    path: ['docks', 'bridge'], difficulty: 2, theme: 'city', colors: ['#586778', '#50dbb9', '#faba56'],
    forks: [[-1, 'flux'], [1, 'gust']], rallyRule: 'relay',
    props: [prop('hangar', 'Dépôt de Planet Express', 'Planet Express depot', 87), prop('tower', 'Jetée de New New York', 'New New York pier', 208), prop('ship', 'Aire des livraisons', 'Delivery apron', 112)],
    instructions: ['Entre au dépôt par la grande courbe, puis traverse le pont exposé au vent.', 'Sweep into the depot, then cross the windswept bridge.']
  }),
  'Halloween': circuit({
    name: ['Haddonfield · Ronde des porches', 'Haddonfield · Porch Patrol'], place: 'Rue des maisons de Haddonfield',
    source: 'Halloween/data/canonRosterWavePartK.js',
    path: ['plaza', 'winding'], difficulty: 2, theme: 'city', colors: ['#665857', '#ba6f46', '#fbaa45'],
    forks: [[-1, 'mist'], [1, 'rain']], rallyRule: 'echo',
    props: [prop('house', 'Maison de la rue principale', 'Main Street house', 77), prop('tree', 'Arbre du lotissement', 'Neighbourhood tree', 137), prop('pipe', 'Canalisation du quartier', 'District water main', 63)],
    instructions: ['Vise l’arbre à la sortie de la brume et redresse au niveau des conduites.', 'Aim at the tree beyond the mist and straighten by the pipes.']
  }),
  'Hello Neighbor': circuit({
    name: ['Maison Peterson · Tour du jardin', 'Peterson House · Garden Lap'], place: 'Jardin de la maison Peterson',
    source: 'HelloNeighbor/data/canonRosterWavePartI.js',
    path: ['winding', 'garden'], difficulty: 2, theme: 'forest', colors: ['#888157', '#d99357', '#94dbda'],
    forks: [[1, 'roots'], [1, 'oil']], rallyRule: 'relay',
    props: [prop('tree', 'Bosquet du jardin', 'Garden grove', 94), prop('house', 'Maison Peterson', 'Peterson house', 164), prop('gate', 'Porte de la cave', 'Cellar door', 82)],
    instructions: ['Prends large au bosquet et laisse de la place avant l’entrée de la cave.', 'Swing wide around the grove and leave space by the cellar gate.']
  }),
  'Italian Brainrot': circuit({
    name: ['Piazza · Passerelles du remix', 'Piazza · Remix Walkways'], place: 'Piazza del Remix',
    source: 'ItalianBrainrot/data/canonRosterWavePartD.js',
    path: ['plaza', 'inlet'], difficulty: 3, theme: 'stage', colors: ['#915e70', '#fca87e', '#74efd8'],
    forks: [[1, 'resonance'], [-1, 'gust']], rallyRule: 'echo',
    props: [prop('house', 'Maison de la piazza', 'House on the piazza', 87), prop('ring', 'Boucle du remix', 'Remix loop', 164), prop('arch', 'Tunnel du refrain', 'Chorus tunnel', 109)],
    instructions: ['Après la place, change d’angle deux fois pour viser le tunnel du refrain.', 'After the square, change direction twice to line up with the chorus tunnel.']
  }),
  'Jet Set Radio': circuit({
    name: ['Shibuya · Boucle du terminal', 'Shibuya · Terminal Loop'], place: 'Terminal de bus de Shibuya-cho',
    source: 'JetSetRadio/data/stageLoreProfiles.js',
    path: ['sidings', 'chicane'], difficulty: 3, theme: 'city', colors: ['#65667b', '#e89d3e', '#81f796'],
    forks: [[1, 'rain'], [-1, 'gear']], rallyRule: 'relay',
    props: [prop('hangar', 'Terminal des bus', 'Bus terminal', 76), prop('tower', 'Toits de Shibuya', 'Shibuya rooftops', 183), prop('antenna', 'Antenne de diffusion', 'Broadcast antenna', 134)],
    instructions: ['Choisis ta voie le long des bus puis négocie la chicane sous l’antenne.', 'Pick a lane beside the buses, then thread the chicane below the aerial.']
  }),
  'La Petite Histoire de France': circuit({
    name: ['Taverne · Trois siècles en boucle', 'Tavern · Three Centuries Circuit'], place: 'La taverne de 1430',
    source: 'LaPetiteHistoireDeFrance/data/canonRosterWavePartJ.js',
    path: ['terraces', 'garden'], difficulty: 1, theme: 'castle', colors: ['#a47a51', '#bda16d', '#f5d591'],
    forks: [[-1, 'slow'], [1, 'sand']], rallyRule: 'echo',
    props: [prop('house', 'Taverne de 1430', 'Tavern of 1430', 67), prop('castle', 'Salon de 1695', 'Salon of 1695', 142), prop('clock-tower', 'Horloge de l’auberge', 'Inn clock', 126)],
    instructions: ['Contourne le salon après les pavés boueux et longe le jardin de l’auberge.', 'Circle the salon beyond the muddy stones and follow the inn garden.']
  }),
  'Les Aventuriers du Survivaure': circuit({
    name: ['Survivaure · Détour par la passerelle', 'Survivaure · Bridge Detour'], place: 'NHL2987 Survivaure — pont principal',
    source: 'LesAventuriersDuSurvivaure/data/canonRosterWavePartC.js',
    path: ['sidings', 'pier'], difficulty: 3, theme: 'orbital', colors: ['#5b7088', '#e6a752', '#8bedff'],
    forks: [[-1, 'oil'], [-1, 'steam']], rallyRule: 'relay',
    props: [prop('bulkhead', 'Cloison du pont', 'Deck bulkhead', 94), prop('dish', 'Antenne du Survivaure', 'Survivaure dish', 163), prop('pipe', 'Soupapes de bord', 'Onboard valves', 99)],
    instructions: ['Longe la cloison sans couper le coude. Les soupapes annoncent la vapeur.', 'Follow the bulkhead without cutting the corner. The valves warn of steam.']
  }),
  'Les Kassos': circuit({
    name: ['Médiation · Tour des dossiers', 'Mediation · Files Circuit'], place: 'Salle d’attente du bureau de médiation',
    source: 'LesKassos/data/canonRosterWavePartL.js',
    path: ['crescent', 'square'], difficulty: 1, theme: 'city', colors: ['#817070', '#daa268', '#96ddd7'],
    forks: [[1, 'gear'], [-1, 'mist']], rallyRule: 'echo',
    props: [prop('house', 'Salle d’attente', 'Waiting room', 68), prop('tower', 'Archives du bureau', 'Office archives', 133), prop('block', 'Comptoir de médiation', 'Mediation desk', 56)],
    instructions: ['Aborde le grand arc avec de l’élan puis redresse à l’approche du comptoir.', 'Carry speed through the arc, then straighten before the counter.']
  }),
  'Les Zinzins de l’espace': circuit({
    name: ['Grenier · Orbite domestique', 'Attic · Household Orbit'], place: 'Maison des Zinzins et grenier du vaisseau',
    source: 'LesZinzinsDeLespace/data/canonRosterWavePartL.js',
    path: ['winding', 'arc'], difficulty: 2, theme: 'orbital', colors: ['#69638c', '#b3ea74', '#f5aadc'],
    forks: [[-1, 'gravity'], [1, 'flux']], rallyRule: 'relay',
    props: [prop('house', 'Maison des Zinzins', 'The aliens’ house', 113), prop('dish', 'Relais du grenier', 'Attic relay', 152), prop('ring', 'Orbite du vaisseau', 'Ship orbit', 103)],
    instructions: ['Profite de la gravité faible près de la maison pour atteindre la grande courbe.', 'Use low gravity by the house to reach the sweeping turn.']
  }),
  'Mirror\'s Edge': circuit({
    name: ['Toits · Ligne de fuite', 'Rooftops · Vanishing Line'], place: 'Terrasses de livraison des Messagers',
    source: 'MirrorsEdge/data/canonRosterWavePartJ.js',
    path: ['viaduct', 'chicane'], difficulty: 3, theme: 'city', colors: ['#929ca2', '#e65640', '#72dafa'],
    forks: [[-1, 'gust'], [1, 'rain']], rallyRule: 'echo',
    props: [prop('tower', 'Toits de départ', 'Starting rooftops', 130), prop('arch', 'Passerelle de livraison', 'Delivery walkway', 142), prop('antenna', 'Antenne du relais', 'Relay antenna', 184)],
    instructions: ['Prépare la chicane avant la pluie. La passerelle marque la fin des rafales.', 'Set up for the chicane before the rain. The bridge marks the end of the gusts.']
  }),
  'No Man\'s Sky': circuit({
    name: ['Planète-jardin · Relais de l’Atlas', 'Garden World · Atlas Relay'], place: 'Site de relevé de la planète paradisiaque',
    source: 'NoMansSky/data/canonRosterWavePartG.js',
    path: ['ridge', 'arc'], difficulty: 2, theme: 'orbital', colors: ['#647b68', '#88ddaa', '#fe9557'],
    forks: [[1, 'sand'], [-1, 'gravity']], rallyRule: 'echo',
    props: [prop('crystal', 'Cristal de prospection', 'Survey crystal', 110), prop('spire', 'Pilier des Sentinelles', 'Sentinel pillar', 183), prop('ring', 'Signal de l’Atlas', 'Atlas signal', 117)],
    instructions: ['Suis la crête au-dessus des cristaux puis laisse porter le kart vers le signal.', 'Follow the ridge above the crystals, then coast towards the signal.']
  }),
  'Peepoodo — Safe Educational Adaptation': circuit({
    name: ['Jardin · Sentier des émotions', 'Garden · Feelings Trail'], place: 'Jardin de l’espace personnel',
    source: 'PeepoodoSafeEducationalAdaptation/data/canonRosterWavePartL.js',
    path: ['crescent', 'arc'], difficulty: 1, theme: 'forest', colors: ['#829070', '#f9c68d', '#e99bb3'],
    forks: [[-1, 'roots'], [1, 'mist']], rallyRule: 'relay',
    props: [prop('tree', 'Bosquet de repos', 'Resting grove', 90), prop('house', 'Salle des émotions', 'Feelings room', 112), prop('arch', 'Portique du jardin', 'Garden archway', 75)],
    instructions: ['Contourne le bosquet en douceur puis rejoins l’arche dans la brume.', 'Ease around the grove and head for the arch through the mist.']
  }),
  'Phantasmagoria': circuit({
    name: ['Manoir · Galerie des secrets', 'Manor · Hidden Gallery'], place: 'Manoir Carnovasch',
    source: 'Phantasmagoria/data/canonRosterWavePartJ.js',
    path: ['narrows', 'square'], difficulty: 2, theme: 'castle', colors: ['#624b52', '#ae8d69', '#d0ba93'],
    forks: [[1, 'mist'], [1, 'gear']], rallyRule: 'echo',
    props: [prop('gate', 'Portail du manoir', 'Manor gates', 104), prop('castle', 'Manoir Carnovasch', 'Carnovasch mansion', 172), prop('tower', 'Aile des chambres secrètes', 'Secret chambers wing', 146)],
    instructions: ['Garde le cap sur la grille dans la brume. La tour annonce la dernière ligne droite.', 'Aim for the entrance in the mist. The tower marks the final straight.']
  }),
  'PUBG': circuit({
    name: ['Erangel · Piste d’exercice', 'Erangel · Practice Circuit'], place: 'Piste de conduite d’Erangel',
    source: 'PUBG/data/canonRosterWavePartJ.js',
    path: ['basin', 'bridge'], difficulty: 2, theme: 'industrial', colors: ['#817459', '#c4a361', '#e2c658'],
    forks: [[-1, 'slow'], [1, 'sand']], rallyRule: 'relay',
    props: [prop('hangar', 'Garage de la piste', 'Track garage', 71), prop('antenna', 'Relais du terrain', 'Field relay', 152), prop('block', 'Aire de contrôle', 'Checkpoint', 54)],
    instructions: ['Reste sur l’anneau extérieur dans la boue puis redresse sur la section surélevée.', 'Keep to the outer arc on mud and straighten on the raised section.']
  }),
  'Putt-Putt': circuit({
    name: ['Cartown · Détour lunaire', 'Cartown · Moon Detour'], place: 'Cartown et carrefour du zoo',
    source: 'PuttPutt/data/canonRosterWavePartH.js',
    path: ['plaza', 'arc'], difficulty: 1, theme: 'city', colors: ['#70848d', '#eab45e', '#8de6cf'],
    forks: [[1, 'gear'], [-1, 'gravity']], rallyRule: 'relay',
    props: [prop('house', 'Garage de Cartown', 'Cartown garage', 89), prop('gate', 'Entrée du zoo', 'Zoo entrance', 128), prop('rock', 'Cavernes lunaires', 'Lunar caverns', 92)],
    instructions: ['Fais le tour de la place et profite de la faible gravité après le zoo.', 'Circle the square and use the low gravity beyond the zoo.']
  }),
  'R.E.P.O.': circuit({
    name: ['Station · Quai des caisses', 'Station · Crate Quay'], place: 'Station de service et entrepôt du musée',
    source: 'REPO/data/canonRosterWavePartK.js',
    path: ['docks', 'square'], difficulty: 2, theme: 'industrial', colors: ['#63738a', '#c5a476', '#85e8bb'],
    forks: [[1, 'oil'], [-1, 'ice']], rallyRule: 'echo',
    props: [prop('pipe', 'Pompe de la station', 'Station pump', 90), prop('hangar', 'Entrepôt du musée', 'Museum warehouse', 122), prop('block', 'Caisse de manutention', 'Handling crate', 68)],
    instructions: ['Repère la pompe à la sortie du quai et anticipe la glace du hangar.', 'Look for the pump beyond the quay and prepare for ice at the warehouse.']
  }),
  'Rock of Ages': circuit({
    name: ['Marbre · Rampe des siècles', 'Marble · Ramp of Ages'], place: 'Route des blocs de marbre',
    source: 'RockOfAges/data/canonRosterWavePartK.js',
    path: ['ridge', 'ramparts'], difficulty: 3, theme: 'ruins', colors: ['#a58868', '#decc9e', '#a4d8db'],
    forks: [[-1, 'sand'], [-1, 'gear']], rallyRule: 'relay',
    props: [prop('rock', 'Bloc de la carrière', 'Quarry block', 97), prop('temple', 'Terrasse antique', 'Ancient terrace', 143), prop('gate', 'Porte céleste', 'Heavenly gate', 129)],
    instructions: ['Reste sur la crête sablonneuse avant les marches. Freine tôt pour le retour.', 'Hold the sandy ridge before the steps. Brake early for the return.']
  }),
  'Spider: The Video Game': circuit({
    name: ['Laboratoires · Piste du cuivre', 'Laboratories · Copper Trace'], place: 'Laboratoires maléfiques, cartes électroniques',
    source: 'SpiderTheVideoGame/data/stageLoreProfiles.js',
    path: ['sidings', 'square'], difficulty: 3, theme: 'laboratory', colors: ['#53776d', '#75c993', '#a7ff75'],
    forks: [[1, 'flux'], [1, 'gear']], rallyRule: 'relay',
    props: [prop('block', 'Carte de contrôle', 'Control board', 65), prop('bulkhead', 'Laboratoires maléfiques', 'Evil laboratories', 155), prop('pipe', 'Faisceau de cuivre', 'Copper harness', 109)],
    instructions: ['Longe la piste conductrice, puis serre le dernier angle près du faisceau.', 'Follow the conducting strip, then hug the final corner by the cables.']
  }),
  'Spy Fox': circuit({
    name: ['Laiterie · Opération détour', 'Dairy · Operation Detour'], place: 'Quai de la laiterie',
    source: 'SpyFox/data/canonRosterWavePartK.js',
    path: ['docks', 'arc'], difficulty: 1, theme: 'industrial', colors: ['#738492', '#b8d6de', '#f6c553'],
    forks: [[-1, 'steam'], [1, 'rain']], rallyRule: 'echo',
    props: [prop('pipe', 'Collecteur de lait', 'Milk manifold', 103), prop('hangar', 'Chaîne de montage', 'Assembly line', 123), prop('dish', 'Relais météo', 'Weather relay', 112)],
    instructions: ['Quitte le quai dans la vapeur et garde de la vitesse sous la pluie.', 'Leave the dock through the steam and carry speed through the rain.']
  }),
  'Squirrel with a Gun': circuit({
    name: ['Parc · Tour des réserves', 'Park · Acorn Run'], place: 'Parc des glands',
    source: 'SquirrelWithAGun/data/canonRosterWavePartK.js',
    path: ['winding', 'pier'], difficulty: 2, theme: 'forest', colors: ['#847558', '#aac776', '#f8bd59'],
    forks: [[1, 'roots'], [-1, 'sand']], rallyRule: 'relay',
    props: [prop('tree', 'Chêne du parc', 'Park oak', 107), prop('house', 'Maison du casse-tête', 'Puzzle house', 96), prop('block', 'Réserve de glands', 'Acorn store', 67)],
    instructions: ['Enroule le premier lacet près du chêne puis redresse sur le sable.', 'Sweep around the oak on the first bend, then straighten on the sand.']
  }),
  'Stargate Infinity': circuit({
    name: ['SGC · Sortie de secours', 'SGC · Evacuation Run'], place: 'Salle d’évacuation du SGC',
    source: 'StargateInfinity/data/stageLoreProfiles.js',
    path: ['narrows', 'bridge'], difficulty: 2, theme: 'industrial', colors: ['#687c81', '#b19a73', '#65cbef'],
    forks: [[-1, 'steam'], [-1, 'flux']], rallyRule: 'relay',
    props: [prop('bulkhead', 'Sas d’évacuation', 'Evacuation airlock', 87), prop('ring', 'Anneau du SGC', 'SGC ring', 149), prop('hangar', 'Aire de rassemblement', 'Assembly area', 105)],
    instructions: ['Suis le couloir étroit vers l’anneau. Traverse le dernier pont sans quitter ta voie.', 'Follow the narrow corridor to the ring. Hold a steady line over the final bridge.']
  }),
  'Stellar Dream — Safe Colony Mission': circuit({
    name: ['Hope-1 · Orbite de relève', 'Hope-1 · Relief Orbit'], place: 'Route de prospection Hope-1',
    source: 'StellarDreamSafeColonyMission/data/canonRosterWavePartG.js',
    path: ['crescent', 'bay'], difficulty: 1, theme: 'orbital', colors: ['#63758f', '#77d8e6', '#e4cb84'],
    forks: [[1, 'gravity'], [-1, 'resonance']], rallyRule: 'echo',
    props: [prop('dish', 'Sonde Hope-1', 'Hope-1 probe', 110), prop('ring', 'Balise du premier contact', 'First contact beacon', 148), prop('ship', 'Vaisseau de la colonie', 'Colony ship', 116)],
    instructions: ['Suis le grand arc de prospection puis vise la balise pour rejoindre le vaisseau.', 'Follow the survey arc and aim for the beacon to rejoin the ship.']
  }),
  'Super Meat Boy': circuit({
    name: ['Clairière · Contre-allée', 'Clearing · Side Lane'], place: 'Lisière de la forêt',
    source: 'SuperMeatBoy/data/canonRosterWavePartI.js',
    path: ['slalom', 'dip'], difficulty: 3, theme: 'forest', colors: ['#875c52', '#99c961', '#f59c72'],
    forks: [[-1, 'roots'], [-1, 'slow']], rallyRule: 'echo',
    props: [prop('tree', 'Bosquet de départ', 'Starting grove', 113), prop('house', 'Pavillon de l’hôpital', 'Hospital wing', 98), prop('arch', 'Issue de la clairière', 'Clearing exit', 93)],
    instructions: ['Garde une marge à la lisière. La descente après le pavillon est boueuse.', 'Leave room by the forest edge. The descent after the pavilion is muddy.']
  }),
  'SUPERHOT': circuit({
    name: ['Noyau · Décalage rouge', 'Core · Red Shift'], place: 'Couloir de routage du noyau',
    source: 'SUPERHOT/data/canonRosterWavePartK.js',
    path: ['terraces', 'bridge'], difficulty: 3, theme: 'laboratory', colors: ['#868e98', '#e74e44', '#ffb49a'],
    forks: [[1, 'flux'], [-1, 'gear']], rallyRule: 'relay',
    props: [prop('block', 'Premier signal', 'First signal', 80), prop('crystal', 'Noyau de routage', 'Routing core', 176), prop('bulkhead', 'Sortie du couloir', 'Corridor exit', 92)],
    instructions: ['Après le coude rouge, redresse pour franchir les engrenages de la passerelle.', 'After the red kink, line up for the gears on the walkway.']
  }),
  'Tekken': circuit({
    name: ['Hon-Maru · Parvis des lanternes', 'Hon-Maru · Lantern Court'], place: 'Cour du dojo Hon-Maru',
    source: 'Tekken/data/stageLoreProfiles.js',
    path: ['plaza', 'hairpin'], difficulty: 2, theme: 'castle', colors: ['#8b6853', '#b74732', '#f2be69'],
    forks: [[-1, 'rain'], [1, 'roots']], rallyRule: 'echo',
    props: [prop('gate', 'Porte de la cour', 'Courtyard gate', 112), prop('temple', 'Dojo Hon-Maru', 'Hon-Maru dojo', 131), prop('tree', 'Pin du parvis', 'Forecourt pine', 140)],
    instructions: ['Longe les dalles humides et ralentis au pin pour aborder le retour serré.', 'Follow the wet paving and ease off by the pine before the tight return.']
  }),
  'The Amazing Patate Show': circuit({
    name: ['Répétition · La grande ronde', 'Rehearsal · Grand Circle'], place: 'Scène de répétition du spectacle',
    source: 'TheAmazingPatateShow/data/canonRosterWavePartL.js',
    path: ['crescent', 'pier'], difficulty: 1, theme: 'stage', colors: ['#87476f', '#ec9881', '#f7d36c'],
    forks: [[-1, 'resonance'], [1, 'gear']], rallyRule: 'relay',
    props: [prop('block', 'Estrade de répétition', 'Rehearsal platform', 63), prop('arch', 'Portique du spectacle', 'Show archway', 128), prop('dish', 'Réflecteur de scène', 'Stage reflector', 91)],
    instructions: ['Garde le rythme le long du grand arc puis vise le réflecteur de scène.', 'Keep the beat around the long arc, then head for the spotlight.']
  }),
  'The Backrooms — Kane Pixels': circuit({
    name: ['Seuil · Couloirs jaunes', 'Threshold · Yellow Halls'], place: 'Couloirs jaunes et laboratoire du Seuil',
    source: 'TheBackroomsKanePixels/data/canonRosterWavePartH.js',
    path: ['sidings', 'inlet'], difficulty: 3, theme: 'laboratory', colors: ['#96895a', '#e3cf70', '#e8f983'],
    forks: [[-1, 'mist'], [1, 'flux']], rallyRule: 'relay',
    props: [prop('block', 'Cloison jaune', 'Yellow partition', 104), prop('bulkhead', 'Laboratoire du Seuil', 'Threshold laboratory', 126), prop('tower', 'Puits des couloirs', 'Corridor shaft', 150)],
    instructions: ['Reste parallèle aux cloisons. Le puits jaune annonce une double inflexion.', 'Run parallel to the partitions. The yellow shaft marks a double kink.']
  }),
  'The Ball': circuit({
    name: ['Pehua · Défilé des contrepoids', 'Pehua · Counterweight Pass'], place: 'Cavernes de Pehua et salle d’Oztoc',
    source: 'TheBall/data/canonRosterWavePartK.js',
    path: ['terraces', 'inlet'], difficulty: 3, theme: 'ruins', colors: ['#91754f', '#c99745', '#5ed9d1'],
    forks: [[1, 'sand'], [1, 'gear']], rallyRule: 'echo',
    props: [prop('canyon', 'Cavernes de Pehua', 'Pehua caverns', 108), prop('ruins', 'Salle des contrepoids', 'Counterweight chamber', 155), prop('rock', 'Rocher d’Oztoc', 'Oztoc boulder', 97)],
    instructions: ['Monte par les terrasses puis prépare la double courbe après les contrepoids.', 'Take the terraces up and set up the double bend beyond the weights.']
  }),
  'The Simpsons': circuit({
    name: ['Springfield · Relève au secteur 7-G', 'Springfield · Sector 7-G Shift'], place: 'Rue de Springfield et centrale du secteur 7-G',
    source: 'TheSimpsons/data/stageLoreProfiles.js',
    path: ['plaza', 'bay'], difficulty: 2, theme: 'city', colors: ['#6b798c', '#eac15a', '#9af560'],
    forks: [[1, 'steam'], [-1, 'oil']], rallyRule: 'relay',
    props: [prop('house', 'Rue de Springfield', 'Springfield street', 76), prop('reactor', 'Centrale du secteur 7-G', 'Sector 7-G power plant', 161), prop('pipe', 'Conduite de la centrale', 'Power station pipe', 90)],
    instructions: ['Contourne la vapeur du quartier puis évite l’huile à la sortie de la centrale.', 'Skirt the street steam and avoid the oil on the way out of the plant.']
  }),
  'The Texas Chain Saw Massacre': circuit({
    name: ['Texas · Route de l’aube', 'Texas · Dawn Back Road'], place: 'Chemin de la ferme texane',
    source: 'TheTexasChainSawMassacre/data/canonRosterWavePartM.js',
    path: ['basin', 'winding'], difficulty: 2, theme: 'desert', colors: ['#a28059', '#da9b56', '#e7bd6d'],
    forks: [[1, 'sand'], [-1, 'slow']], rallyRule: 'echo',
    props: [prop('rock', 'Talus du chemin', 'Road embankment', 70), prop('house', 'Ferme du Texas', 'Texas farm', 112), prop('tower', 'Château d’eau', 'Water tower', 131)],
    instructions: ['Prends large dans la cuvette sablonneuse avant le virage boueux de la ferme.', 'Go wide in the sandy dip before the muddy turn at the farm.']
  }),
  'The Truman Show': circuit({
    name: ['Seahaven · Tour des caméras', 'Seahaven · Camera Loop'], place: 'Seahaven, frontière du studio maritime',
    source: 'TheTrumanShow/data/canonRosterWavePartM.js',
    path: ['shore', 'bay'], difficulty: 1, theme: 'coast', colors: ['#978b71', '#79c6db', '#f6dc91'],
    forks: [[-1, 'gust'], [1, 'rain']], rallyRule: 'relay',
    props: [prop('house', 'Rue de Seahaven', 'Seahaven street', 82), prop('dish', 'Régie du studio', 'Studio control room', 143), prop('ship', 'Ponton du bassin', 'Pool jetty', 87)],
    instructions: ['Longe le rivage malgré les rafales puis vise le ponton depuis la régie.', 'Hold the shore line in the gusts, then aim for the jetty from the studio.']
  }),
  'Tomb Raider': circuit({
    name: ['Vallée perdue · Détour des cascades', 'Lost Valley · Waterfall Detour'], place: 'Crypte de la Relique et cascade de la vallée perdue',
    source: 'TombRaider/data/stageLoreProfiles.js',
    path: ['ridge', 'inlet'], difficulty: 3, theme: 'ruins', colors: ['#88775d', '#bba15f', '#70d0c1'],
    forks: [[1, 'roots'], [-1, 'rain']], rallyRule: 'relay',
    props: [prop('mountain', 'Escarpement de la cascade', 'Waterfall escarpment', 174), prop('temple', 'Crypte de la Relique', 'Relic crypt', 125), prop('ruins', 'Vestiges de la vallée', 'Valley ruins', 93)],
    instructions: ['Suis les racines sur la crête puis redresse dans les embruns de la cascade.', 'Follow the ridge roots and straighten through the waterfall spray.']
  }),
  'Torbahead': circuit({
    name: ['Bobine · Relais du générique', 'Reel · Credits Relay'], place: 'Plateau du générique quotidien',
    source: 'Torbahead/data/canonRosterWavePartM.js',
    path: ['plaza', 'pier'], difficulty: 1, theme: 'stage', colors: ['#685386', '#e596be', '#f8d876'],
    forks: [[1, 'resonance'], [1, 'flux']], rallyRule: 'echo',
    props: [prop('block', 'Plateau d’accueil', 'Welcome stage', 83), prop('ring', 'Bobine du générique', 'Opening credits reel', 144), prop('antenna', 'Relais de diffusion', 'Broadcast relay', 98)],
    instructions: ['Prends le premier rythme sur la place puis vise le relais de diffusion.', 'Pick up the beat in the square and aim for the broadcast relay.']
  }),
  'Vocaloid': circuit({
    name: ['Shibuya · Pont des projections', 'Shibuya · Projection Bridge'], place: 'Scène de projection de Shibuya',
    source: 'Vocaloid/data/stageLoreProfiles.js',
    path: ['viaduct', 'inlet'], difficulty: 3, theme: 'stage', colors: ['#61548b', '#54d8cf', '#ff78ad'],
    forks: [[-1, 'resonance'], [1, 'rain']], rallyRule: 'echo',
    props: [prop('antenna', 'Faisceau de projection', 'Projection beam', 124), prop('arch', 'Scène de Shibuya', 'Shibuya stage', 162), prop('tower', 'Colonne de lumière', 'Light column', 136)],
    instructions: ['Garde le tempo sur le viaduc. Les projecteurs marquent le double coude.', 'Stay on beat across the viaduct. The spotlights mark a double kink.']
  }),
  'Wallace & Gromit': circuit({
    name: ['West Wallaby · Livraison au jardin', 'West Wallaby · Garden Delivery'], place: '62 West Wallaby Street, usine et jardin de Tottington Hall',
    source: 'WallaceGromit/data/canonRosterWavePartL.js',
    path: ['terraces', 'arc'], difficulty: 2, theme: 'forest', colors: ['#896f59', '#c5a572', '#9de19c'],
    forks: [[1, 'gear'], [-1, 'roots']], rallyRule: 'relay',
    props: [prop('house', 'Maison du 62', 'House at No. 62', 87), prop('hangar', 'Atelier de tricot', 'Knitting workshop', 117), prop('tree', 'Jardin de Tottington Hall', 'Tottington Hall garden', 138)],
    instructions: ['Passe devant l’atelier de tricot avant de suivre les racines vers le jardin.', 'Pass the knitting workshop and follow the roots into the garden.']
  })
});
