// An original district built around the Academy roll-call investigation.
// All footprints are expressed at the actor centre. The painter adds FOOT.
import { path, block, run, site } from './mosaicStreetPlans.js';

const terrain = (name, x, y, w, h) => block('terrain-' + name, 'planter', x, y, w, h);
const home = (index, x, y, w, h) => block('house-' + index, 'stacks', x, y, w, h);
const shop = (index, x, y, w, h) => block('shop-' + index, 'kiosk', x, y, w, h);

function makeLeafPlan() {
  // Along the five-stage course, alleys at stops 0, 1, 3 and 4 open onto the
  // plaza. The final choice leads to the forest fork or the western quay.
  const landmarks = [
    // The three shelves leave the existing lookout at (790,235) accessible.
    terrain('horizon', 1440, 52, 2880, 104),
    terrain('rock', 958, 152, 816, 96),
    terrain('ridge', 2240, 204, 1280, 200),
    block('office', 'stacks', 820, 454, 306, 132),
    block('ramen', 'kiosk', 542, 457, 180, 126),
    block('academy', 'stacks', 1235, 467, 362, 108),
    shop(0, 577, 920, 246, 104),
    shop(1, 1190, 930, 248, 130),
    home(0, 280, 608, 170, 147),
    home(1, 201, 328, 164, 124),
    home(2, 299, 941, 133, 142),
    terrain('grove', 349, 363, 63, 132),
    terrain('sakura', 489, 643, 57, 48),
    terrain('twin', 702, 644, 52, 48),
    terrain('azalea', 939, 644, 40, 48),
    terrain('maple', 1574, 377, 92, 130),
    terrain('oak', 168, 840, 78, 88),
    // A gate at the head of the middle lane saves the trip around either end.
    block('wall-west', 'stacks', 1572, 580, 136, 58),
    block('pass', 'gate', 1720, 580, 160, 58),
    block('wall-east', 'stacks', 1866, 580, 132, 58),
    shop(2, 1560, 714, 138, 82),
    home(3, 1803, 857, 113, 146),
    home(4, 1581, 1150, 177, 108),
    // The empty spans in the canal are the actual crossings, not overlays.
    terrain('water-a', 2025, 373, 186, 138),
    terrain('water-b', 2025, 786, 186, 412),
    terrain('water-c', 2025, 1292, 186, 356),
    terrain('water-d', 2025, 1706, 186, 188),
    block('bath', 'stacks', 2353, 702, 300, 144),
    home(5, 2682, 650, 155, 110),
    shop(3, 2622, 916, 204, 108),
    home(6, 2320, 938, 152, 105),
    terrain('cedar', 2738, 1207, 147, 203),
    home(7, 2507, 1243, 140, 123),
    home(8, 2281, 1343, 135, 106),
    terrain('willow', 2465, 1661, 180, 93),
    terrain('eastern', 2798, 1604, 135, 222),
    // Southern practice ground, tea terrace and pond beyond the shops.
    block('training', 'plinth', 513, 1370, 182, 91),
    terrain('pond', 1037, 1430, 422, 231),
    terrain('bamboo', 165, 1370, 211, 390),
    terrain('south', 562, 1647, 192, 97),
    home(9, 824, 1204, 154, 111),
    home(10, 1143, 1199, 149, 117),
    shop(4, 1441, 1470, 155, 96),
    home(11, 1696, 1363, 163, 106),
    terrain('tea', 1659, 1665, 192, 112)
  ];
  return {
    landmarks,
    sites: [site('A', 360, 1525, 'Piste des genins', 'Genin trail'), site('B', 2590, 416, 'Terrasse du torrent', 'Torrent terrace')],
    flow: run('Des palissades à Ichiraku', 'Stockade to Ichiraku', [1720, 489], [1470, 490], [1360, 320], [1015, 350], [650, 583]),
    promenades: [
      { id: 'cascade', x: 2225, y: 416, fr: 'Belvédère des cascades', en: 'Waterfall lookout' },
      { id: 'baths', x: 2540, y: 810, fr: 'Sources des bains', en: 'Bath springs' },
      { id: 'lotus', x: 1090, y: 1620, fr: 'Anse des lotus', en: 'Lotus cove' }
    ],
    paths: [
      path('market', 103, [132, 735], [455, 735], [600, 760], [980, 760], [1190, 705], [1460, 705]),
      path('ramp-4', 65, [411, 735], [411, 570], [1150, 570], [1300, 613], [1424, 613]),
      path('ramp-3', 63, [1020, 760], [1015, 350], [958, 290], [510, 290], [410, 313], [410, 570]),
      path('summit', 49, [510, 290], [682, 245], [1190, 245], [1360, 245], [1481, 165], [1481, 481]),
      path('classes', 69, [1015, 350], [1360, 320], [1481, 320]),
      path('sale', 55, [1424, 613], [1460, 628], [1460, 806], [1380, 905], [1380, 1070]),
      path('main', 78, [1470, 486], [1720, 486], [1720, 1048], [1380, 1070], [822, 1068], [822, 760]),
      path('ramp-1', 62, [1481, 481], [1451, 510], [1424, 613]),
      path('ramp-0', 59, [1481, 481], [1670, 481], [1740, 394], [1890, 394], [1890, 514]),
      path('fork-4', 57, [410, 313], [395, 160], [81, 160], [81, 666], [132, 735]),
      path('ramen', 59, [480, 760], [405, 813], [405, 1030], [550, 1030], [822, 1068]),
      path('portal', 59, [980, 760], [960, 946], [960, 1068]),
      path('slip-west', 55, [405, 1030], [161, 1082], [84, 973], [84, 801], [132, 735]),
      path('high-bridge', 104, [1720, 486], [1889, 511], [2230, 511], [2440, 457], [2750, 457]),
      path('middle-bridge', 87, [1720, 1048], [2169, 1053], [2640, 1053], [2780, 996]),
      path('low-bridge', 96, [1508, 1540], [2170, 1540], [2420, 1470], [2640, 1470]),
      path('wharf', 66, [1894, 650], [1894, 1500], [1854, 1540]),
      path('cascade', 51, [2225, 511], [2225, 416], [2590, 416], [2710, 457]),
      path('baths', 70, [2160, 511], [2160, 855], [2370, 810], [2540, 810], [2715, 810], [2780, 910], [2780, 996]),
      path('steep', 62, [2550, 457], [2550, 810], [2460, 838], [2460, 1053]),
      path('canal', 54, [2160, 855], [2160, 1540], [2270, 1636], [2270, 1740], [2665, 1740], [2665, 1470]),
      path('switchback', 67, [2160, 1053], [2300, 1164], [2375, 1200], [2375, 1354], [2520, 1407], [2640, 1470]),
      path('cedars', 48, [2640, 1053], [2620, 1220], [2640, 1470]),
      path('climb', 69, [160, 1082], [320, 1170], [574, 1170], [680, 1298], [680, 1525], [360, 1525], [360, 1170]),
      path('practice', 48, [360, 1525], [360, 1735], [756, 1735], [756, 1376], [680, 1298]),
      path('pier', 58, [822, 1068], [990, 1170], [990, 1287], [680, 1298]),
      path('lotus', 68, [756, 1620], [1090, 1620], [1266, 1600], [1307, 1516], [1307, 1150], [1380, 1070]),
      path('pond', 44, [990, 1287], [1307, 1287], [1550, 1287], [1550, 1540], [1508, 1540]),
      path('tea', 57, [1380, 1070], [1380, 1240], [1550, 1287], [1840, 1287], [1894, 1233]),
      path('return', 61, [1307, 1516], [1357, 1572], [1508, 1572], [1508, 1540])
    ]
  };
}

// A district's geometry stays the same when a player toggles the relays.
// getMosaicCityLayout copies the gate, relay and promenade state per visit.
const village = makeLeafPlan();
export function leafPlan() {
  return village;
}
