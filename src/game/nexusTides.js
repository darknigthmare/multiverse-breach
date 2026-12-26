// Original full-body field art. Each SVG uses the same 80 x 100 grid as
// the first Nexus edition. The glow follows a physical motif on that grid.
function trio(universe, designs) {
  return designs.map(([heroId, heroName, fr, en, storyFr, storyEn, glow]) => Object.freeze({
    id: 'nexus-outfit-v1:tides-' + heroId, key: heroId, heroId, heroName, universe,
    name: { fr, en }, story: { fr: storyFr, en: storyEn },
    collection: 'field', src: '/visuals/nexus/tides/' + heroId + '.svg',
    nature: 'generated-static-costume', provenance: 'original', category: 'other',
    equippable: true, canonical: false, glow
  }));
}

export const NEXUS_TIDES = Object.freeze([
  ...trio('Thalassa Mnémique', [
    ['neris_vale', 'Neris Vale', 'Carte des noms engloutis', 'Chart of Drowned Names',
      'À la ceinture de Neris, les courbes de profondeur traversent les cases que l’Amirauté a laissées vides. Son sonar retrouve le nom gravé au dos de chaque écaille.',
      'On Neris’s belt, contour lines cross the squares the Admiralty left blank. Her sonar retrieves the name etched on the back of each scale.',
      ['#69ffdc', [12, 77], [16, 73], [20, 72], [26, 65]]],
    ['oryn_pell', 'Oryn Pell', 'Deux souffles pour la Neuvième', 'Two Breaths for the Ninth',
      'Oryn a monté sur son scaphandre deux réserves reliées au même détendeur. Quand le hublot s’éclaire, les deux plongeurs savent que le partage fonctionne.',
      'Oryn fitted two tanks to the same regulator on his pressure rig. When the port lights up, both divers know they are sharing air.',
      ['#ccffff', [33, 23], [42, 23], [42, 15], [42, 23], [51, 23]]],
    ['sio_lume', 'Sio Lume', 'Diapason du silence brisé', 'Fork of Broken Silence',
      'Sio a cousu la membrane d’un écouteur des Archives de Sel dans sa capuche. Le diapason se met à vibrer quand une note manque au registre.',
      'Sio stitched a Salt Archive earpiece into her hood. Her fork starts vibrating wherever the record skips a note.',
      ['#79fff7', [64, 18], [61, 34], [66, 42], [72, 38], [74, 29]]]
  ]),
  ...trio('Méridien Creux', [
    ['kael_venn', 'Kael Venn', 'Poche de la minute franche', 'Free Minute Pocket',
      'Kael laisse une poche vide sur son revers. Une lame y dépose le temps soustrait au contrat, l’autre le rend aux ouvriers du quartier.',
      'Kael keeps an empty pocket on his lapel. One blade deposits time stolen from a contract, the other returns it to the district workers.',
      ['#ffda82', [59, 43], [69, 30], [73, 16]]],
    ['ysolde_quarz', 'Ysolde Quarz', 'Blouse du temps rendu', 'Coat of Restored Time',
      'Le pendule de quartz d’Ysolde se fige à chaque année volée aux maternités. Elle ne referme la suture qu’au premier battement régulier.',
      'Ysolde’s quartz pendulum stalls for every year stolen from the maternity wards. She waits for a steady beat before closing the suture.',
      ['#6bffff', [12, 40], [12, 59], [8, 65], [12, 73], [16, 65]]],
    ['bramm_treize', 'Bramm Treize', 'Rempart des arriérés', 'Bulwark of Arrears',
      'Le bouclier de Bramm porte treize crans de bronze. Il a scellé sous le cadran la facture envoyée à sa fille pour des heures qu’elle n’avait pas vécues.',
      'Bramm’s shield has thirteen bronze teeth. Beneath the dial he sealed the bill sent to his daughter for hours she had never lived.',
      ['#ffbd68', [70, 38], [72, 54], [70, 70], [72, 86]]]
  ]),
  ...trio('Viridienne Ultime', [
    ['eira_solenne', 'Eira Solenne', 'Herbier des soleils éteints', 'Herbarium of Spent Suns',
      'Eira a brodé sur sa robe les branches des constellations abandonnées. Chaque fois que son bâton se rallume, une graine reçoit sa part de lumière.',
      'Eira embroidered the branches of neglected constellations on her dress. Each time her staff lights up a seed receives its share of light.',
      ['#ffe896', [63, 9], [63, 17], [56, 17], [63, 17], [63, 25]]],
    ['cael_rhizome', 'Cael Rhizome', 'Écorce des greffes alliées', 'Bark of Allied Grafts',
      'Cael porte les écailles rouges de la forêt contre le bois vert des jeunes greffes. Deux sèves montent ensemble jusqu’aux pointes de sa garde.',
      'Cael wears red forest scales against green graftwood. Two streams of sap rise together to the tips of the guard.',
      ['#cbff66', [62, 47], [65, 34], [61, 27], [66, 41], [73, 37]]],
    ['mousse_noeud', 'Mousse-Nœud', 'Jardin à deux voix', 'Two-Voice Garden',
      'Sur le plastron horticole, un témoin vert donne le vote de la mousse et un témoin bleu celui de l’automate. La pince ne se ferme qu’après leur accord.',
      'A green lamp on the gardening harness records the vote of the moss and a blue one records the machine’s. The claw closes only when they agree.',
      ['#d5ff7c', [34, 50], [34, 46], [46, 46], [46, 54]]]
  ])
]);
