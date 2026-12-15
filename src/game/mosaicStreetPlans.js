// Coordinates designate the moving actor's centre. Drawn roads and minimap
// share these lines, while each raised feature has exactly one solid base.
export const path = (id, width, ...points) => ({
  id, width, points: points.filter(([x, y], i) => !i || points[i-1][0] !== x || points[i-1][1] !== y)
});
export const block = (id, kind, x, y, w, h) => ({ type: 'landmark', id, kind, x, y, w, h });
export const site = (label, x, y, fr, en) => ({ id: 'relay-' + label, label, x, y, kind: 'relay', fr, en });
export const run = (fr, en, ...points) => ({ fr, en, points: points.map(([x, y]) => ({ x, y })) });

export function checkpoint(x, kind) {
  return [
    block('west', kind, x - 96, 580, 78, 74),
    block('pass', 'gate', x, 580, 108, 44),
    block('east', kind, x + 96, 580, 78, 74)
  ];
}

// Two original City districts. Anchor coordinates of the existing resident
// missions and of the Gallery return must stay clear even with the gate shut.
export function flightDeck() {
  const catwalk = [[124, 245], [124, 154], [417, 154], [545, 282], [692, 282],
    [768, 358], [946, 358], [1030, 274], [1328, 274], [1410, 192], [1650, 192], [1740, 282]];
  return {
    flow: run('Liaison des hangars', 'Hangar uplink', catwalk[2], catwalk[4], catwalk[6], catwalk[8], catwalk[10]),
    sites: [site('A', 1740, 245, 'Pont de relève', 'Watch deck'),
      site('B', 180, 1040, 'Rampe d’extraction', 'Extraction ramp')],
    paths: [
      path('catwalk', 62, ...catwalk),
      path('spine', 102, [830, 358], [830, 652], [820, 662], [820, 1040]),
      path('launch', 94, [820, 746], [1080, 746], [1200, 626], [1410, 626], [1518, 734], [1740, 734]),
      path('service', 70, [1740, 812], [405, 812], [318, 725], [318, 558], [525, 558], [622, 655], [830, 655]),
      path('west', 78, [124, 154], [124, 464], [218, 558], [318, 558]),
      path('rim', 86, [1740, 245], [1740, 949], [1649, 1040], [180, 1040], [180, 867], [318, 729]),
      path('hangar', 64, [1740, 734], [1510, 734], [1510, 956], [1426, 1040]),
      path('anchor', 68, [960, 1040], [960, 812]),
      path('updraft', 48, [1270, 274], [1270, 626])
    ],
    landmarks: [
      ...checkpoint(1740, 'turbine'),
      block('lookout', 'kiosk', 180, 635, 110, 86),
      block('rift-west', 'plinth', 295, 315, 220, 210),
      block('rift-horizon', 'plinth', 960, 47.5, 1920, 95),
      block('rift-north', 'plinth', 945, 160.5, 710, 131),
      block('rift-east', 'plinth', 1470, 412, 300, 120),
      block('rift-south', 'plinth', 535, 444.5, 210, 139),
      block('rift-spire', 'plinth', 1160, 410, 160, 200),
      block('rift-bay', 'plinth', 533, 906.5, 366, 109),
      block('rift-well', 'plinth', 1210, 906, 400, 88),
      block('pier-west', 'turbine', 710, 500, 98, 170),
      block('pier-east', 'turbine', 965, 500, 130, 170)
    ]
  };
}

export function policeQuarter() {
  const alley = [[130, 355], [538, 355], [538, 307], [1034, 307], [1034, 355], [1560, 355], [1560, 245], [1740, 245]];
  return {
    flow: run('Détour par la pharmacie', 'Pharmacy detour',
      [190, 355], [545, 307], [928, 307], [1206, 355], [1560, 245]),
    sites: [site('A', 1740, 245, 'Cour du garage', 'Garage yard'),
      site('B', 180, 1040, 'Quai des ambulances', 'Ambulance bay')],
    paths: [
      path('boulevard', 116, [130, 610], [1515, 610], [1570, 665], [1740, 665]),
      path('main', 96, [545, 75], [545, 820]),
      path('southern', 74, [130, 820], [1740, 820]),
      path('police', 94, [890, 540], [890, 820]),
      path('east', 91, [1740, 245], [1740, 1040]),
      path('alley', 56, ...alley),
      path('west', 72, [130, 85], [130, 1040], [1740, 1040]),
      path('repair', 66, [130, 85], [545, 85]),
      path('stair', 60, [1206, 355], [1206, 610]),
      path('station', 63, [1560, 355], [1560, 590], [1515, 610]),
      path('cross', 68, [820, 820], [820, 1040]),
      path('return', 56, [960, 820], [960, 1040]),
      path('tunnel', 82, [1740, 245], [1740, 98], [1048, 98], [1048, 307])
    ],
    landmarks: [
      ...checkpoint(1740, 'plinth'),
      block('station', 'stacks', 894, 460, 530, 126),
      block('shop-west', 'kiosk', 345, 455, 250, 130),
      block('shop-east', 'kiosk', 1390, 467, 270, 120),
      block('block-west', 'stacks', 484, 910, 410, 92),
      block('block-east', 'stacks', 1360, 915, 424, 86),
      block('block-north', 'stacks', 790, 164, 420, 146),
      block('block-library', 'stacks', 1260, 228, 300, 172),
      block('block-garage', 'stacks', 284, 240, 180, 148),
      block('car-west', 'plinth', 638, 734, 112, 50),
      block('car-east', 'plinth', 1180, 730, 112, 50),
      block('car-north', 'plinth', 465, 198, 112, 50)
    ]
  };
}
