// Three independent walks in the Rain and Leaf villages. The tower in Ame
// is approached from the canal, the exam stadium is ringed by tram stops,
// and only the service alleys behind that stadium survive in the last era.
import { path, block, site, run } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround, drawBiomeAir } from './mosaicBiomeGround.js';

// Setting references (also listed in scripts/bibleCite/references.json)
// https://naruto-official.com/en/anime/naruto2/list/01_573 - infiltration of Ame
// https://naruto-official.com/en/anime/boruto - rail network and giant screens
// https://naruto-official.com/en/anime/boruto/list/01_1000 - exam arrivals
const AME = 'Naruto Shippuden';
const EXAM = 'Boruto: Naruto Next Generations';
const VORTEX = 'Boruto: Two Blue Vortex';
const lot = (id, x, y, w, h) => block(id, id === 'pass' ? 'gate' : id.startsWith('pool') ? 'plinth' : 'stacks', x, y, w, h);
const flow = (name, ...pins) => run(...STREET_ROUTES[name].slice(3), ...pins);

function amePlan() {
  return {
    landmarks: [
      lot('sky', 960, 44, 1920, 88),
      lot('pool-inlet', 236, 343, 236, 268),
      lot('pool-cut', 234, 718, 205, 256),
      lot('pool-stairs', 616, 909, 257, 105),
      lot('pool-spill', 1235, 914, 268, 98),
      lot('pool-east', 1614, 477, 137, 262),
      lot('needle', 842, 440, 280, 149),
      lot('pump', 564, 433, 158, 168),
      lot('pass', 426, 445, 116, 72),
      lot('paper', 1180, 466, 251, 103),
      lot('depot', 1297, 216, 175, 118),
      lot('bell', 989, 163, 188, 82),
      lot('cistern', 637, 207, 153, 98),
      lot('lift', 1610, 199, 117, 129),
      lot('crane', 1588, 801, 165, 233),
      lot('shed', 263, 958, 164, 88),
      lot('fan', 1411, 429, 98, 125)
    ],
    paths: [
      path(
        'head',
        63,
        [72, 534],
        [72, 154],
        [402, 154],
        [481, 154],
        [481, 299],
        [793, 299],
        [793, 246],
        [1149, 246],
        [1149, 124],
        [1462, 124],
        [1462, 307],
        [1739, 307]
      ),
      path('toll', 57, [402, 154], [402, 294], [426, 323], [426, 566]),
      path('plaza', 60, [72, 534], [359, 534], [426, 566], [1050, 566], [1272, 566], [1458, 574], [1458, 648], [1740, 648]),
      path('gallery', 65, [397, 739], [719, 739], [820, 760], [979, 760], [1240, 722], [1458, 722], [1458, 648]),
      path('market', 57, [426, 566], [397, 667], [397, 739], [397, 1040]),
      path('service', 49, [793, 299], [990, 299], [1021, 337], [1021, 566], [1021, 760]),
      path('fall', 53, [1021, 337], [1149, 337], [1327, 337], [1462, 307], [1492, 335], [1492, 574]),
      path('drain', 47, [1327, 337], [1332, 566]),
      path('brass', 51, [72, 534], [72, 930], [140, 1040], [397, 1040]),
      path('portal', 60, [820, 760], [820, 1040]),
      path('gutter', 49, [979, 760], [1047, 846], [1047, 1040]),
      path('dock', 53, [1458, 722], [1418, 851], [1418, 980], [1491, 1040]),
      path('quays', 60, [397, 1040], [820, 1040], [1418, 1040], [1740, 1040]),
      path('mooring', 56, [1740, 245], [1740, 648], [1740, 1040])
    ],
    sites: [site('A', 72, 430, 'Vannes de la pluie', 'Rain sluices'), site('B', 1327, 337, 'Comptoir de papier', 'Paper counter')],
    flow: flow(AME, [382, 642], [676, 565], [1021, 566], [1021, 337], [1452, 315])
  };
}

function examPlan() {
  return {
    landmarks: [
      lot('sky', 960, 50, 1920, 100),
      lot('arena', 832, 456, 319, 126),
      lot('grandstand-west', 533, 456, 210, 115),
      lot('grandstand-east', 1199, 453, 237, 117),
      lot('pass', 1380, 460, 118, 65),
      lot('media', 1557, 451, 225, 129),
      lot('hotel', 224, 384, 215, 173),
      lot('canopy', 179, 681, 116, 172),
      lot('tram', 627, 918, 248, 112),
      lot('ramen', 1193, 912, 235, 88),
      lot('office', 242, 924, 199, 138),
      lot('skybox', 619, 223, 174, 120),
      lot('school', 1099, 217, 181, 125),
      lot('kiosk', 1362, 248, 127, 88),
      lot('club', 1603, 240, 136, 135),
      lot('deck', 1596, 810, 156, 216)
    ],
    paths: [
      path('plaza', 88, [379, 710], [675, 710], [820, 710], [1044, 710], [1379, 710], [1471, 710]),
      path('crown', 81, [379, 710], [379, 575], [525, 575], [1044, 575], [1270, 575], [1380, 608], [1380, 710]),
      path('portal', 74, [820, 710], [820, 1040]),
      path('gallery', 73, [379, 710], [435, 821], [628, 821], [820, 852], [1044, 821], [1230, 821], [1379, 782], [1471, 710]),
      path('practice', 59, [960, 852], [960, 1040]),
      path('quays', 83, [76, 1040], [435, 1040], [820, 1040], [1193, 1040], [1471, 1040], [1740, 1040]),
      path('boxes', 66, [435, 821], [435, 1040]),
      path('east', 66, [1471, 710], [1448, 831], [1448, 960], [1500, 1040]),
      path('gates', 74, [1380, 608], [1380, 350], [1574, 350], [1740, 350]),
      path('alley', 60, [1044, 575], [1044, 338], [1380, 350]),
      path('express', 66, [379, 575], [379, 342], [844, 342], [1044, 338]),
      path('tower', 55, [844, 342], [844, 165], [959, 165], [959, 338]),
      path('approach', 68, [379, 342], [379, 161], [460, 161], [460, 340]),
      path('rings', 61, [76, 1040], [76, 540], [76, 164], [379, 161]),
      path('cart', 48, [76, 540], [379, 540]),
      path('radio', 60, [1380, 350], [1480, 350], [1480, 160], [1246, 160], [1246, 340]),
      path('forecourt', 72, [1380, 608], [1740, 608], [1740, 1040]),
      path('step', 62, [1740, 245], [1740, 608])
    ],
    sites: [site('A', 240, 540, 'Couloir des équipes', 'Team corridor'), site('B', 1480, 160, 'Toit du studio', 'Studio roof')],
    flow: flow(EXAM, [435, 821], [379, 575], [844, 575], [1044, 338], [1380, 350])
  };
}

function vortexPlan() {
  return {
    landmarks: [
      lot('sky', 960, 40, 1920, 80),
      lot('split', 725, 441, 230, 149),
      lot('screen', 1051, 442, 208, 151),
      lot('claws', 453, 445, 170, 130),
      lot('archive', 1375, 466, 233, 100),
      lot('pass', 893, 456, 107, 58),
      lot('garden', 1584, 449, 109, 130),
      lot('roots', 186, 514, 157, 251),
      lot('breach', 645, 183, 181, 105),
      lot('remnant', 1090, 189, 144, 125),
      lot('rubble', 1312, 233, 125, 155),
      lot('tower', 1614, 230, 135, 135),
      lot('refuge', 313, 842, 108, 139),
      lot('signal', 632, 921, 264, 111),
      lot('cafe', 1111, 923, 165, 144),
      lot('fallen', 1319, 926, 111, 123),
      lot('cedar', 1581, 830, 158, 186),
      lot('vine', 194, 219, 206, 125)
    ],
    paths: [
      path('gallery', 74, [204, 683], [400, 683], [659, 752], [820, 760], [975, 760], [1081, 719], [1342, 719], [1470, 690], [1740, 620]),
      path('vines', 51, [400, 683], [368, 573], [320, 523], [320, 327], [563, 327], [603, 281], [869, 281], [893, 317], [1201, 317]),
      path('rift', 53, [893, 317], [893, 565], [929, 655], [929, 760]),
      path('slalom', 61, [659, 752], [659, 630], [574, 566], [574, 347], [563, 327]),
      path('stalls', 53, [368, 573], [574, 566], [893, 565], [1201, 565], [1435, 565], [1470, 690]),
      path('run', 54, [1201, 317], [1201, 565], [1260, 631], [1260, 722]),
      path('slope', 53, [1201, 317], [1201, 127], [1446, 127], [1446, 355], [1201, 355]),
      path('hill', 50, [1446, 355], [1738, 355], [1740, 245]),
      path('hollow', 69, [320, 327], [413, 235], [413, 155], [478, 155], [478, 327]),
      path('outerwalk', 58, [320, 327], [63, 327], [63, 693], [204, 683], [204, 970], [261, 1040]),
      path('portal', 62, [820, 760], [820, 976], [801, 1040]),
      path('gravel', 54, [975, 760], [960, 1040]),
      path('camp', 52, [400, 683], [424, 871], [424, 1040]),
      path('exit', 56, [1470, 690], [1440, 847], [1440, 1010], [1470, 1040]),
      path('quays', 61, [78, 1040], [261, 1040], [801, 1040], [960, 1040], [1470, 1040], [1740, 1040]),
      path('ledge', 58, [1740, 355], [1740, 620], [1740, 1040])
    ],
    sites: [site('A', 204, 683, 'Abri des racines', 'Root shelter'), site('B', 1446, 355, 'Antenne de secours', 'Emergency aerial')],
    flow: flow(VORTEX, [1201, 565], [1201, 317], [893, 317], [574, 347], [574, 566])
  };
}

const TAU = Math.PI * 2;
const ink = '#152038',
  soot = '#252038',
  iron = '#42546a',
  mist = '#7399ab',
  copper = '#c47649';
const ivory = '#ffe1a3',
  teal = '#52dcc9';
function rect(c, x, y, w, h, tone) {
  c.fillStyle = tone;
  c.fillRect(Math.floor(x), Math.floor(y), Math.round(w), Math.round(h));
}
function pathPoints(c, points) {
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
}
function polygon(c, tone, points, edge, width = 2) {
  pathPoints(c, points);
  c.closePath();
  c.fillStyle = tone;
  c.fill();
  if (edge) {
    c.lineWidth = width;
    c.strokeStyle = edge;
    c.stroke();
  }
}
function line(c, tone, width, ...points) {
  pathPoints(c, points);
  c.lineWidth = width;
  c.strokeStyle = tone;
  c.stroke();
}
function oval(c, x, y, w, h, tone, edge, width = 2) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, TAU);
  c.fillStyle = tone;
  c.fill();
  if (edge) {
    c.lineWidth = width;
    c.strokeStyle = edge;
    c.stroke();
  }
}
function glow(c, x, y, r, tone) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, tone);
  g.addColorStop(1, tone.slice(0, 7) + '00');
  rect(c, x - r, y - r, r * 2, r * 2, g);
}
function label(c, text, x, y, size, color) {
  c.fillStyle = color;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '900 ' + size + 'px monospace';
  c.fillText(text, x, y);
}
function beam(c, x, y, w, h, base, light) {
  rect(c, x - 2, y - 2, w + 4, h + 4, ink);
  rect(c, x, y, w, h, base);
  rect(c, x, y, w, 2, light);
  rect(c, x, y + h - 2, w, 2, '#17243f7c');
}
function windows(c, x, y, w, h, step, light, offset = 0) {
  for (let i = 0; i < w - step + 1; i += step) {
    const u = x + i,
      on = Math.sin((i + offset) * 20.35) > 0.04;
    rect(c, u, y, step - 3, h, ink);
    rect(c, u + 1, y + 1, step - 6, h - 3, on ? light : iron);
    rect(c, u + 1, y + 2, step - 6, 2, on ? '#fff5b4' : mist);
    rect(c, u, y + h * 0.45, step - 3, 2, '#1425436a');
  }
}
function random(seed) {
  let n = seed;
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function horizon(c, box, era, rand) {
  const rain = era === AME,
    broken = era === VORTEX;
  const w = box.w,
    h = box.h + FOOT;
  c.save();
  c.translate(0, -FOOT);
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, rain ? '#234b63' : broken ? '#705d91' : '#348eda');
  sky.addColorStop(0.9, rain ? '#78a3b4' : broken ? '#ff9b85' : '#f9f8c5');
  rect(c, 0, 0, w, h, sky);
  for (let i = 0; i < 80; i++) {
    const x = rand() * w,
      y = rand() * h * 0.56;
    oval(c, x, y, 18 + rand() * 53, 3 + rand() * 5, rain ? '#94bfd44b' : '#ffedd582');
  }
  for (let x = 0; x < w; x += 112) {
    const y = h * (0.25 + rand() * 0.32);
    polygon(c, rain ? '#456277' : broken ? '#86678c' : '#88a4a3', [x - 120, h, x - 25, y + 9, x + 22, y, x + 129, h]);
  }
  for (let x = 0; x < w; ) {
    const wide = 21 + Math.floor(rand() * 26),
      y = h * (0.19 + rand() * 0.42);
    const tone = rain ? '#19374c' : broken ? '#4b405b' : '#7b8698';
    rect(c, x, y, wide, h - y, tone);
    rect(c, x, y, wide / 3, h - y, '#ffffff2e');
    rect(c, x + 3, y - 6, 7, 9, tone);
    if (rand() > 0.5) rect(c, x + 7, y - 23, 2, 23, tone);
    for (let j = 0; j < 3; j++) windows(c, x + 4, y + j * 10 + 5, wide - 4, 6, 9, rain ? '#ffa952' : '#9ae2f6', j);
    x += wide + rand() * 11;
  }
  if (rain) {
    for (let x = 0; x < w; x += 120) {
      line(c, ink, 3, x, h - 32, x + 40, h - 14, x + 80, h - 20, x + 120, h - 32);
      rect(c, x, h - 34, 6, 34, ink);
      rect(c, x, h - 36, 6, 5, '#ff8362');
    }
  } else {
    for (let i = 0; i < 2; i++) {
      const x = i ? 1027 : 0;
      const end = i ? w : broken ? 879 : 1027;
      beam(c, x, h - 14, end - x, 11, iron, '#b3d2e0');
      for (let u = x + 28; u < end; u += 103) rect(c, u, h - 13, 5, 11, ink);
    }
  }
  c.restore();
}

function canal(c, b, rand) {
  const left = b.x - b.w / 2,
    top = b.y - b.h / 2,
    { w, h } = b;
  const g = c.createLinearGradient(0, top, 0, top + h);
  g.addColorStop(0, '#051128');
  g.addColorStop(0.4, '#0e455f');
  g.addColorStop(1, '#0f2c42');
  rect(c, left, top, w, h, g);
  for (let j = 0; j < (w * h) / 94; j++) {
    const x = left + rand() * (w - 10),
      y = top + rand() * h;
    rect(c, x, y, 4 + rand() * 10, 2, j % 4 ? '#4eafcd56' : '#1228358e');
  }
  for (let j = 0; j < 4; j++) {
    const x = left + (w * (j + 0.5)) / 4;
    for (let k = 0; k < h; k += 5) rect(c, x + rand() * 14 - 8, top + k, rand() * 13 + 2, 2, j % 2 ? '#fbaf5c70' : '#7cdef265');
  }
  for (const v of [top, top + h]) {
    beam(c, left - 3, v - 4, w + 6, 10, iron, mist);
    for (let x = left + 12; x < left + w - 7; x += 23) rect(c, x, v - 3, 10, 3, copper);
  }
  for (const u of [left, left + w]) {
    rect(c, u - 4, top - 5, 10, h + 10, ink);
    rect(c, u - 3, top - 5, 5, h + 10, mist);
    for (let y = top; y < top + h; y += 29) rect(c, u - 4, y, 10, 6, iron);
  }
  for (const side of [-1, 1]) {
    const x = b.x + side * w * 0.32;
    beam(c, x - 12, top - 5, 24, 17, iron, mist);
    rect(c, x - 8, top + 3, 16, 10, ink);
    for (let i = -5; i < 7; i += 3) rect(c, x + i, top + 8, 2, rand() * 13 + 7, '#96edffb6');
    oval(c, x, top + 21, 13, 4, '#96eaff91');
  }
}
function yard(c, b, era, rand) {
  const { x, y, w, h } = b;
  if (b.kind === 'gate') return;
  const broken = era === VORTEX;
  c.save();
  c.translate(x, y);
  const r = w / 2,
    d = h / 2;
  if (era === AME) {
    for (const side of [-1, 1]) {
      const px = side * (r + 4);
      rect(c, px - 8, -d, 15, h + 5, '#0e1a2e');
      rect(c, px - 4, -d, 7, h + 5, '#548591');
      for (let j = -d; j <= d; j += 19) rect(c, px - 6, j, 11, 4, '#122134');
    }
  } else if (!broken) {
    for (let i = -r + 5; i < r - 16; i += 24) {
      rect(c, i, d + 8, 21, 13, '#25445e');
      rect(c, i, d + 8, 21, 10, '#88b8bf');
      rect(c, i + 2, d + 8, 17, 3, '#c5e0dc');
    }
    for (const side of [-1, 1])
      for (let i = -d; i < d; i += 12) {
        oval(c, side * r, i, 14, 9, '#285d55');
        oval(c, side * r - 2, i - 3, 9, 7, '#72ac56');
        rect(c, side * r - 4, i - 4, 5, 4, '#c0d974');
      }
  } else {
    for (let i = 0; i < 44; i++) {
      const side = rand() < 0.5 ? -1 : 1;
      const u = i % 3 ? rand() * w - r : side * (r + rand() * 10),
        v = i % 3 ? d + rand() * 21 : rand() * h - d;
      const s = rand() * 9 + 2;
      polygon(c, '#37323f', [u - s, v, u - s * 0.3, v - s * 0.7, u + s, v - s * 0.3, u + s * 0.5, v + s * 0.3]);
      polygon(c, i % 2 ? '#8f7a76' : '#8c8c96', [u - s, v - 2, u - s * 0.3, v - s * 0.7 - 2, u + s, v - s * 0.3 - 2, u + s * 0.5, v - 2]);
    }
  }
  c.restore();
}
function ground(c, district, layout) {
  drawBiomeGround(c, district, layout);
  const era = district.universe,
    rand = random(139);
  c.save();
  c.translate(0, FOOT);
  for (const b of layout.landmarks) {
    if (b.id.startsWith('outer-')) continue;
    if (b.id === 'sky') horizon(c, b, era, rand);
    else if (b.id.startsWith('pool-')) canal(c, b, rand);
    else yard(c, b, era, rand);
  }
  c.restore();
}

// The compartment windows, inter-car gangways and two end cabs of the
// elevated tram live entirely inside the distant, inaccessible skyline.
function train(c, x, y, stalled) {
  for (let i = 0; i < 3; i++) {
    const u = x + 101 * i;
    rect(c, u - 6, y - 17, 11, 12, ink);
    beam(c, u, y - 25, 96, 24, stalled ? '#918394' : '#eacab0', ivory);
    rect(c, u, y - 9, 96, 5, stalled ? '#683b48' : '#d55236');
    windows(c, u + 5, y - 21, 89, 10, 11, stalled ? '#53657d' : '#62d3f0', i);
    rect(c, u + 20, y - 29, 46, 3, mist);
    for (const v of [9, 82]) rect(c, u + v, y - 2, 8, 4, ink);
  }
  rect(c, x + 293, y - 9, 6, 4, stalled ? '#591b39' : '#fffad3');
}

// The waterworks are wholly contained within the solid bank. The shorter
// southern basins expose both intake housings from the player's first view.
function sluice(c, b, t) {
  const left = b.x - b.w / 2,
    right = b.x + b.w / 2,
    v = b.y + b.h / 2 - 13;
  c.save();
  for (const x of [left + 30, right - 30]) {
    duct(c, x, v, 28, 52, true);
    const oy = v - 39;
    oval(c, x, oy, 26, 23, iron, ink, 3);
    oval(c, x, oy, 21, 18, '#13314b', mist);
    for (let j = 0; j < 8; j++) {
      const a = t * 0.64 + (j * TAU) / 8;
      line(c, j % 2 ? copper : gold, 5, x + Math.cos(a + 0.5) * 7, oy + Math.sin(a + 0.5) * 6, x + Math.cos(a) * 19, oy + Math.sin(a) * 16);
    }
    oval(c, x, oy, 7, 6, copper, ink);
    rect(c, x - 2, oy - 2, 4, 4, ivory);
    beam(c, x - 16, v - 7, 32, 12, iron, mist);
  }
  const w = right - left - 116;
  if (w > 42) {
    catwalk(c, left + 58, v - 12, w);
    for (let i = 0; i < 4; i++) {
      const x = left + 60 + (i * w) / 4;
      rect(c, x, v - 18, 8, 4, teal);
    }
  }
  c.restore();
}

// Flags use the same positions as the ticket offices, including the torn
// remnants that still hang above the route in the ruined arena.
function pennantLine(c, x, y, width, t, broken) {
  const count = Math.floor(width / 33);
  const pitch = width / count;
  const curve = (i) => y + Math.sin((i / count) * Math.PI) * 29;
  for (let i = 1; i <= count; i++) {
    const u = x + i * pitch,
      v = curve(i);
    if (broken && i > count * 0.33 && i < count * 0.75) continue;
    line(c, ink, 3, u - pitch, curve(i - 1), u, v);
    if (i === count || (broken && i % 3 === 0)) continue;
    const shift = 4 * Math.sin(i + t * 2);
    const size = broken ? 13 : 22;
    polygon(c, broken ? '#836274' : [clay, teal, gold][i % 3], [u - 10, v, u + 10, v, u + shift, v + size], ink);
    line(c, ivory, 2, u - 7, v + 2, u + 7, v + 2);
  }
}

function air(c, district, layout, time, { reducedMotion = false, climate } = {}) {
  const t = reducedMotion ? 0 : time,
    era = district.universe;
  if(!climate)drawBiomeAir(c, district, layout, t, { reducedMotion });
  c.save();
  c.translate(0, FOOT);
  if (era === AME) {
    for (const b of layout.landmarks)
      if (b.id.startsWith('pool-')) {
        sluice(c, b, t);
        for (let i = 0; i < 18; i++) {
          const x = b.x + Math.sin(i * 12.3 + t * 0.52) * (b.w / 2 - 18);
          const y = b.y + Math.cos(i * 13 + t * 0.81) * (b.h / 2 - 13);
          rect(c, x, y, 9 + Math.sin(i + t * 2) * 6, 2, '#baffefbd');
        }
      }
  } else {
    if (era === EXAM) {
      pennantLine(c, 511, 505, 331, t, false);
      pennantLine(c, 842, 505, 360, t, false);
    } else {
      pennantLine(c, 479, 494, 252, t, true);
      pennantLine(c, 1065, 506, 325, t, true);
    }
    c.save();
    c.beginPath();
    c.rect(0, -FOOT, 1920, 120);
    c.clip();
    if (era === EXAM) train(c, ((t * 153 + 947) % 2250) - 315, 82, false);
    else train(c, 518, 62, true);
    c.restore();
  }
  c.restore();
}

// Amegakure. Stacked pressure shells, valve gear and porcelain enamel sit
// against the dark faces of the towers. The larger ribs carry floodlights.
function duct(c, x, base, w, h, warm = false) {
  const r = w / 2,
    y = base - h;
  const tones = warm ? ['#612f39', '#9d5141', '#e18c54', '#ffcc7b'] : ['#243146', '#325068', '#6895a7', '#b2d8d1'];
  rect(c, x - r - 2, y - 2, w + 4, h + 4, ink);
  rect(c, x - r, y, w, h, tones[0]);
  rect(c, x - r, y, w * 0.76, h, tones[1]);
  rect(c, x - r * 0.66, y, w * 0.36, h, tones[2]);
  rect(c, x - r * 0.64, y, w * 0.12, h, tones[3]);
  for (let v = base - 8; v > y + 8; v -= 38) {
    beam(c, x - r - 2, v, w + 4, 5, tones[1], tones[2]);
    rect(c, x - r, v, 3, 4, tones[3]);
  }
  oval(c, x, y, w * 0.57, w * 0.21, tones[2], ink);
  oval(c, x, y, w * 0.39, w * 0.14, ink);
}
function gear(c, x, y, r) {
  oval(c, x, y, r + 3, r + 3, ink);
  oval(c, x, y, r, r, iron, mist);
  oval(c, x, y, r * 0.79, r * 0.79, '#101d2c', copper);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8;
    line(
      c,
      iron,
      r * 0.19,
      x + Math.cos(a + 0.46) * r * 0.16,
      y + Math.sin(a + 0.46) * r * 0.16,
      x + Math.cos(a) * r * 0.7,
      y + Math.sin(a) * r * 0.7
    );
    rect(c, x + r * 0.91 * Math.cos(a) - 1, y + r * 0.91 * Math.sin(a) - 1, 3, 3, ivory);
  }
  oval(c, x, y, r * 0.23, r * 0.23, copper, ink);
}
function catwalk(c, x, y, w) {
  for (let u = x; u < x + w; u += 19) rect(c, u, y - 13, 3, 15, ink);
  rect(c, x, y - 14, w, 3, mist);
  beam(c, x - 4, y, w + 8, 7, '#40556e', '#a6c2c9');
  for (let i = 3; i < w - 11; i += 18) rect(c, x + i, y + 4, 6, 3, '#10162a');
}
function steelDoor(c, x, y, w, h, light) {
  const u = x - w / 2;
  beam(c, u - 4, y - h - 5, w + 8, h + 4, iron, mist);
  rect(c, u, y - h, w, h, ink);
  for (let i = 4; i < w - 8; i += 8) {
    rect(c, u + i, y - h + 5, 6, h - 10, '#425166');
    rect(c, u + i, y - h + 6, 3, h - 10, '#344353');
  }
  rect(c, x - 2, y - h, 4, h, ink);
  rect(c, x - w * 0.23, y - h - 4, w * 0.46, 3, light);
  for (const side of [-1, 1]) {
    rect(c, x + side * 7 - 1, y - h * 0.51, 3, 9, ivory);
    rect(c, x + side * (w * 0.5 + 4), y - h + 9, 3, 9, light);
  }
}
function rainSpire(c, b) {
  const r = b.w / 2;
  // Four concave shoulders frame a tall steeple, its core never projects
  // beyond the neighbouring crosswalk at ground level.
  polygon(c, '#374c62', [-r, 0, -r, -108, -115, -124, -79, -124, -64, -219, 64, -219, 79, -124, 115, -124, r, -108, r, 0], ink, 4);
  for (const s of [-1, 1]) {
    duct(c, s * 121, -25, 19, 141, true);
    duct(c, s * 98, -10, 20, 115);
    duct(c, s * 76, -8, 17, 185);
    for (let j = 0; j < 3; j++) {
      const x = s * 110,
        y = -19 - 29 * j;
      beam(c, x - 24, y - 18, 48, 21, iron, mist);
      windows(c, x - 20, y - 16, 42, 15, 10, ivory, j);
    }
    rect(c, s * 125, -199, 2, 34, mist);
    rect(c, s * 125 - 2, -199, 6, 4, '#ff8368');
    catwalk(c, s * 107 - 28, -100, 56);
  }
  duct(c, 0, -5, 115, 209);
  for (const s of [-1, 1]) {
    duct(c, s * 46, -10, 14, 205, true);
    duct(c, s * 31, -178, 16, 75);
    duct(c, s * 19, -180, 10, 92, true);
  }
  duct(c, 0, -198, 20, 96);
  rect(c, -2, -320, 4, 26, mist);
  rect(c, -4, -322, 8, 6, '#ed7052');
  // Chamfered bell chamber with a luminous four-slit rain mark.
  polygon(c, iron, [-78, -138, -78, -180, -48, -224, -30, -239, 30, -239, 48, -224, 78, -180, 78, -138, 58, -117, -58, -117], ink, 5);
  polygon(c, mist, [-76, -161, -76, -180, -43, -224, -27, -236, 30, -236, 19, -221, -42, -214, -62, -172]);
  polygon(c, '#233348', [76, -161, 76, -180, 43, -224, 27, -236, 24, -220, 49, -185, 60, -129]);
  beam(c, -56, -203, 112, 62, '#1b2b42', copper);
  for (const i of [-3, -1, 1, 3]) {
    const x = i * 11;
    rect(c, x - 6, -194, 12, 43, '#294c67');
    rect(c, x - 4, -193, 8, 40, '#55ccde');
    rect(c, x - 2, -191, 3, 36, '#d7ffff');
    rect(c, x - 5, -177, 10, 2, ink);
  }
  for (const s of [-1, 1]) windows(c, s * 51 - 14, -131, 30, 15, 10, ivory);
  catwalk(c, -84, -143, 168);
  catwalk(c, -70, -107, 140);
  gear(c, 0, -92, 25);
  steelDoor(c, 0, 0, 68, 50, teal);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = s * (52 + j * 11);
      line(c, ink, 11, x, -8, x, -72 - j * 7, s * 58, -88 - j * 7);
      line(c, j === 1 ? copper : mist, 6, x, -8, x, -72 - j * 7, s * 58, -88 - j * 7);
    }
  }
}
function rainStore(c, b) {
  const r = b.w / 2,
    paper = b.id === 'paper',
    base = paper ? '#973e43' : '#386173',
    dark = paper ? '#5e2a36' : '#253e50';
  const h = b.h + 54;
  rect(c, -r + 2, -h, b.w - 4, h, ink);
  rect(c, -r + 7, -h, b.w - 14, h - 3, base);
  for (const s of [-1, 1]) {
    duct(c, s * (r - 15), -4, 17, h + 12, s > 0);
    windows(c, s * r * 0.55 - r * 0.19, -42, r * 0.42, 29, 11, ivory);
  }
  steelDoor(c, 0, 0, 38, 51, ivory);
  beam(c, -r + 22, -h + 6, b.w - 44, h - 76, dark, copper);
  windows(c, -r + 28, -h + 10, b.w - 55, h - 92, 16, ivory);
  for (let i = -r + 22; i < r - 28; i += 16) {
    polygon(c, i % 3 ? base : dark, [i, -95, i + 16, -95, i + 20, -67, i - 4, -67], ink);
    rect(c, i - 2, -66, 17, 4, copper);
    rect(c, i, -62, 13, 9, i % 3 ? ivory : mist);
  }
  for (let x = -r + 33; x < r - 22; x += 37) {
    oval(c, x, -49, 7, 10, '#f36837', ink);
    rect(c, x - 3, -56, 4, 14, '#ffd16a');
  }
  catwalk(c, -r, -h, b.w);
  const w = paper ? 85 : 63;
  beam(c, -w / 2, -h - 22, w, 24, base, ivory);
  label(c, paper ? '紙 • 雨' : '港', 0, -h - 11, 16, ivory);
}
function rainWorks(c, b) {
  const r = b.w / 2,
    high = ['pump', 'crane', 'lift'].includes(b.id);
  const h = Math.min(b.h + 66, 226),
    port = b.id === 'crane';
  for (let i = -r + 14; i < r - 7; i += 24) duct(c, i, -4, 19, h - 13 + 31 * Math.cos(i), i % 3 === 0);
  beam(c, -r + 9, -h + 44, b.w - 18, h - 46, '#30445b', mist);
  if (port) {
    line(c, ink, 17, -r + 16, -135, -r + 16, -h - 16, r - 4, -h + 12);
    line(c, copper, 9, -r + 16, -135, -r + 16, -h - 16, r - 4, -h + 12);
    line(c, ink, 3, r - 11, -h + 12, r - 11, -h + 55);
    rect(c, r - 22, -h + 48, 20, 12, copper);
  }
  for (const s of [-1, 1]) duct(c, s * (r - 12), -3, 15, h - (s > 0 ? 32 : 8), s > 0);
  const y = -h + 46;
  windows(c, -r + 21, y + 7, b.w - 42, 20, 12, ivory);
  catwalk(c, -r + 2, y + 36, b.w - 4);
  if (high) {
    gear(c, 0, y + 77, Math.min(31, r * 0.59));
    steelDoor(c, 0, 0, 39, 34, teal);
  } else {
    gear(c, 0, -35, Math.min(24, r * 0.54));
  }
}

function threshold(c, b, era) {
  const r = b.w / 2,
    modern = era === EXAM,
    wet = era === AME;
  const light = b.opened ? '#7bfff2' : '#ffb04e';
  if (!b.opened) {
    if (wet) steelDoor(c, 0, 0, b.w - 19, 64, light);
    else {
      const w = b.w - 18;
      beam(c, -w / 2, -64, w, 63, modern ? '#435677' : '#554254', mist);
      for (let y = -55; y < -5; y += 9) rect(c, -w / 2, y, w, 4, ink);
      rect(c, -4, -64, 8, 62, soot);
      for (let i = -3; i <= 3; i++) polygon(c, ivory, [i * 11 - 6, -19, i * 11, -25, i * 11 + 5, -25, i * 11, -19]);
    }
  } else {
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) rect(c, s * (r - 9) - 3, -21 - 7 * i, 7, 4, light);
  }
  for (const s of [-1, 1]) {
    const x = s * (r - 8);
    if (wet) duct(c, x, 0, 14, 95, true);
    else {
      beam(c, x - 7, -87, 14, 87, modern ? '#cc5036' : iron, ivory);
      rect(c, x - 5, -73, 4, 61, modern ? '#ff8b52' : '#a49393');
    }
    beam(c, x - 9, -14, 18, 14, iron, mist);
    rect(c, x - 4, -56, 8, 21, light);
  }
  beam(c, -r - 6, -98, b.w + 12, 27, wet ? iron : modern ? '#bd412e' : '#553447', ivory);
  rect(c, -r, -94, b.w, 19, ink);
  label(c, wet ? '水 門' : modern ? '入 口' : '避 難', 0, -84, 14, light);
  rect(c, -r + 4, -71, b.w - 8, 3, light);
  if (wet) {
    catwalk(c, -r, -100, b.w);
    gear(c, 0, -113, 10);
  } else {
    const edge = modern ? '#2b8a99' : '#51384f';
    polygon(c, edge, [-r - 14, -98, -r, -106, -r + 12, -118, r - 12, -118, r, -106, r + 14, -98], ink);
    line(c, ivory, 3, -r - 9, -99, 0, -102, r + 9, -99);
  }
}

// Exam-day colour keys. The old timber trusses carry modern LED boards
// while the spectator decks use sweeping concrete bands.
const clay = '#c74830',
  roof = '#17647c',
  gold = '#ffc05a',
  plaster = '#f6d796';
function concrete(c, w, h, body, shadow) {
  const r = w / 2;
  rect(c, -r, -h, w, h, ink);
  rect(c, -r + 3, -h + 4, w - 6, h - 7, body);
  rect(c, r * 0.61, -h + 5, r * 0.36, h - 9, shadow);
  rect(c, -r + 6, -h + 5, r * 0.13, h - 8, '#fffada8b');
  for (let i = 11; i < h - 8; i += 27) rect(c, -r + 4, -i, w - 8, 2, '#43253738');
  beam(c, -r, -12, w, 10, iron, mist);
}
function tiles(c, w, y, h, base, light) {
  const r = w / 2;
  polygon(c, base, [-r - 9, y + 7, -r + 10, y - 7, -r + 19, y - h, r - 19, y - h, r - 10, y - 7, r + 9, y + 7, 0, y + 11], ink, 3);
  for (let u = -r + 22; u < r - 14; u += 10) {
    const x = u + (u / r) * 13;
    line(c, ink, 3, u, y - h, x, y + 5);
    line(c, light, 2, u - 2, y - h + 1, x - 2, y + 5);
  }
  line(c, ink, 7, -r - 6, y + 6, 0, y + 9, r + 6, y + 6);
  line(c, light, 2, -r - 6, y + 5, 0, y + 8, r + 6, y + 5);
  beam(c, -r + 14, y - h - 3, w - 28, 6, base, light);
  for (const side of [-1, 1]) oval(c, side * (r + 4), y + 5, 6, 6, base, ink);
}
function shutter(c, x, y, w, h, frame) {
  beam(c, x - w / 2 - 3, y - h, w + 6, h, frame, ivory);
  rect(c, x - w / 2, y - h + 4, w, h - 6, ink);
  const g = c.createLinearGradient(0, y - h, 0, y);
  g.addColorStop(0, '#2b536e');
  g.addColorStop(1, '#64a4aa');
  for (const s of [-1, 1]) {
    const u = s === -1 ? x - w / 2 + 3 : x + 1;
    const d = w / 2 - 4;
    rect(c, u, y - h + 5, d, h - 10, g);
    polygon(c, '#b3f6e343', [u, y - 8, u + d, y - h + 9, u + d, y - h + 22, u + 4, y - 8]);
    rect(c, u, y - h + 6, d, 4, teal);
    rect(c, x + s * 5 - 1, y - h * 0.51, 3, 11, ivory);
  }
}
function pennant(c, x, y, h, color) {
  line(c, ink, 4, x, y, x, y - h - 14);
  line(c, ivory, 2, x - 1, y, x - 1, y - h - 14);
  const u = x - 11,
    v = y - h;
  rect(c, u - 3, v - 4, 28, 5, ink);
  polygon(c, color, [u, v, u + 22, v, u + 22, y, u + 11, y - 8, u, y], ink, 2);
  rect(c, u + 3, v + 4, 16, 2, ivory);
  polygon(c, ivory, [x, v + 12, x + 6, v + 21, x, v + 28, x - 6, v + 21]);
}
function flood(c, x, y) {
  rect(c, x - 4, y - 45, 8, 47, ink);
  rect(c, x - 2, y - 45, 2, 46, mist);
  beam(c, x - 26, y - 52, 52, 21, iron, mist);
  for (let n = 0; n < 12; n++) rect(c, x - 23 + (n % 6) * 8, y - 49 + Math.floor(n / 6) * 9, 6, 6, ivory);
}
function banner(c, w, y, text) {
  beam(c, -w / 2, y, w, 28, clay, ivory);
  rect(c, -w / 2 + 4, y + 3, w - 8, 22, '#752d35');
  label(c, text, 0, y + 14, 17, '#ffe398');
}
function stand(c, b) {
  const r = b.w / 2;
  concrete(c, b.w, b.h + 20, '#d3b797', '#a58873');
  for (let i = 0; i < 5; i++) {
    const w = b.w - 12 - i * 4;
    const y = -73 - i * 22;
    beam(c, -w / 2, y, w, 18, '#354459', '#96a1a1');
    for (let x = -w / 2 + 7; x < w / 2 - 18; x += 16) {
      const shade = i % 2 ? '#21859a' : '#d55236';
      rect(c, x, y + 3, 13, 9, shade);
      rect(c, x + 1, y + 3, 11, 3, i % 2 ? teal : gold);
      rect(c, x - 1, y + 13, 15, 2, plaster);
    }
    for (let j = -1; j < 2; j++) {
      const x = j * (w * 0.33);
      beam(c, x - 3, y, 9, 20, iron, mist);
    }
  }
  for (const s of [-1, 1]) {
    flood(c, s * r * 0.61, -165);
    windows(c, s * r * 0.68 - r * 0.2, -45, r * 0.41, 22, 10, gold);
    pennant(c, s * (r - 20), -61, 70, s > 0 ? clay : roof);
  }
  shutter(c, 0, -1, 48, 51, clay);
  tiles(c, b.w, -154, 24, roof, teal);
  beam(c, -r, -63, b.w, 8, clay, ivory);
  banner(c, 88, -73, b.id.endsWith('west') ? '西 • A' : '東 • B');
}
function scoreboard(c, w, y, damaged = false) {
  const r = w / 2;
  beam(c, -r, y, w, 94, iron, mist);
  rect(c, -r + 5, y + 5, w - 10, 84, ink);
  const g = c.createLinearGradient(-r, y, r, y);
  g.addColorStop(0, damaged ? '#383448' : '#2779a3');
  g.addColorStop(0.48, '#18273c');
  g.addColorStop(1, damaged ? '#412836' : '#cf4d36');
  rect(c, -r + 8, y + 8, w - 16, 78, g);
  for (let i = 0; i < 16; i++) rect(c, -r + 7, y + i * 5 + 9, w - 14, 1, '#10203e70');
  for (let s of [-1, 1]) {
    const x = s * w * 0.29;
    const tone = s > 0 ? gold : teal;
    line(c, tone, 3, x - s * 15, y + 25, x + s * 8, y + 25, x + s * 21, y + 44, x + s * 8, y + 65, x - s * 15, y + 65);
    if (!damaged || s < 0) label(c, s < 0 ? 'A' : 'B', x, y + 46, 27, ivory);
    for (let i = -2; i < 3; i++) rect(c, x + i * 9 - 3, y + 75, 7, 3, tone);
  }
  if (!damaged) {
    oval(c, 0, y + 45, 25, 25, ink, ivory);
    label(c, 'VS', 0, y + 45, 21, ivory);
  }
}
function stadium(c, b) {
  const r = b.w / 2;
  concrete(c, b.w - 12, 166, '#eed0a6', '#a57053');
  for (const s of [-1, 1]) {
    const x = s * (r - 36);
    concretePier(c, x, 48, 163);
    windows(c, x - 16, -53, 37, 29, 12, ivory);
    pennant(c, x, -74, 74, s > 0 ? clay : roof);
    flood(c, x, -173);
  }
  tiles(c, b.w - 3, -158, 31, roof, teal);
  for (let i = 0; i < 3; i++) {
    beam(c, -94, -158 + i * 24, 188, 23, clay, ivory);
    windows(c, -88, -154 + i * 24, 180, 15, 10, ivory);
  }
  scoreboard(c, 181, -199);
  tiles(c, 206, -201, 32, clay, gold);
  // The roofline and its lamp form a single silhouette in the north stand.
  oval(c, 0, -229, 26, 26, ivory, ink, 4);
  label(c, '火', 0, -228, 29, clay);
  shutter(c, 0, -1, 70, 72, clay);
  for (const x of [-75, 75]) {
    beam(c, x - 21, -68, 42, 60, roof, mist);
    windows(c, x - 17, -62, 36, 26, 12, ivory);
    rect(c, x - 18, -26, 36, 7, '#162a45');
  }
  banner(c, 180, -98, '中 忍 試 験');
  for (const s of [-1, 1]) {
    rect(c, s * 53 - 5, -70, 10, 70, ink);
    rect(c, s * 53 - 3, -69, 5, 67, clay);
  }
}
function concretePier(c, x, w, h) {
  const r = w / 2;
  rect(c, x - r, -h, w, h, ink);
  rect(c, x - r + 4, -h, w - 8, h - 4, '#c7c5a5');
  rect(c, x - 5, -h, w * 0.32, h - 4, '#fff1c8');
  for (let i = 14; i < h - 4; i += 44) beam(c, x - r, -i, w, 8, clay, gold);
}
function market(c, b, broken) {
  const r = b.w / 2,
    h = b.h + 49,
    w = b.w;
  const base = broken ? '#75414a' : b.id === 'ramen' ? clay : roof;
  concrete(c, w, h, broken ? '#917676' : plaster, broken ? '#5c5260' : '#b9895f');
  windows(c, -r + 12, -h + 13, w - 19, 34, 13, ivory);
  tiles(c, w, -h, 22, base, broken ? mist : gold);
  rect(c, -r + 10, -71, w - 20, 61, ink);
  for (let i = 0; i < 10; i++) rect(c, -r + 15 + (i * (w - 30)) / 10, -64, 9, 18, broken ? mist : gold);
  for (let i = -r + 8; i < r - 12; i += 18) {
    rect(c, i, -70, 16, 19, base);
    rect(c, i + 4, -68, 7, 12, ivory);
    rect(c, i + 2, -12, 13, 9, ink);
    oval(c, i + 9, -15, 8, 4, clay, ink);
  }
  beam(c, -r + 7, -36, w - 14, 9, base, gold);
  tiles(c, w, -78, 18, base, broken ? mist : gold);
  banner(c, Math.min(w - 25, 126), -101, b.id === 'ramen' ? 'ラーメン' : b.id === 'cafe' ? '茶 房' : '売 店');
}
function station(c, b, broken) {
  const r = b.w / 2,
    h = b.h + 54;
  concrete(c, b.w, h, broken ? '#62657a' : '#b5c6be', '#527285');
  beam(c, -r, -h - 8, b.w, 19, roof, teal);
  for (const s of [-1, 1]) rect(c, s * (r - 25), -h - 34, 6, 40, ink);
  line(c, ink, 3, -r + 12, -h - 34, r - 12, -h - 34);
  if (!broken) {
    c.save();
    c.beginPath();
    c.rect(-r + 6, -h + 13, b.w - 12, 55);
    c.clip();
    train(c, -r + 16, -h + 55, false);
    c.restore();
  } else windows(c, -r + 8, -h + 16, b.w - 12, 32, 18, mist);
  beam(c, -r, -h + 55, b.w, 14, iron, mist);
  shutter(c, 0, -1, 58, 56, iron);
  for (const s of [-1, 1]) windows(c, s * r * 0.6 - r * 0.21, -45, r * 0.46, 28, 12, broken ? mist : teal);
  banner(c, 115, -90, broken ? '待 合 室' : '木 ノ 葉 駅');
}
function towerBlock(c, b, broken) {
  const r = b.w / 2,
    media = b.id === 'media' || b.id === 'screen' || b.id === 'tower';
  const h = Math.min(b.h + 88, 236);
  concrete(c, b.w - 6, h, broken ? '#887c8a' : '#92b4bd', broken ? '#594f5c' : '#516e8b');
  for (let j = 0; j < h - 65; j += 37) {
    windows(c, -r + 10, -h + 10 + j, b.w - 16, 23, 14, broken ? '#cf8760' : teal, j);
    beam(c, -r + 5, -h + 34 + j, b.w - 10, 5, broken ? iron : roof, mist);
  }
  for (const s of [-1, 1]) concretePier(c, s * (r - 9), 16, h);
  shutter(c, 0, 0, Math.min(49, r), 43, iron);
  const bright = broken ? '#985964' : clay;
  beam(c, -r, -h - 5, b.w, 11, bright, gold);
  beam(c, -r * 0.55, -h - 26, b.w * 0.38, 19, iron, mist);
  duct(c, r * 0.58, -h, 15, 43);
  if (media) scoreboard(c, b.w - 31, -h + 14, broken);
  else if (b.id === 'school' || b.id === 'office') {
    tiles(c, b.w, -h, 23, roof, teal);
    banner(c, Math.min(b.w - 28, 100), -80, b.id === 'school' ? '学 校' : '会 館');
  }
}

// Three years later. Keep the concrete piers, station silhouette and roof
// trims legible under the broken glass and new growth.
function scar(c, x, y, rotation, width) {
  c.save();
  c.translate(x, y);
  c.rotate(rotation);
  for (const j of [-1, 0, 1]) {
    const v = j * 17,
      r = width * 0.43;
    polygon(c, '#191327', [-r, v + 10, -r * 0.63, v - 2, r * 0.46, v - 7, r, v - 15, r * 0.57, v - 2, -r * 0.48, v + 8], '#be84a5', 1);
    line(c, '#546084', 2, -r * 0.5, v + 3, r * 0.63, v - 6);
    for (let i = -1; i <= 1; i++) oval(c, r * i * 0.33, v - 3 * i, 3, 3, ink, '#bbb2b4', 1);
  }
  c.restore();
}
function branches(c, x, y, w, h, rand, leaves = true) {
  const trunk = '#33263a',
    stone = '#746472';
  for (const side of [-1, 1]) {
    const u = x + side * w * 0.17;
    line(c, trunk, 23, x, y - 5, u, y - h * 0.33, x - side * w * 0.11, y - h * 0.7, x + side * w * 0.08, y - h);
    line(c, stone, 11, x, y - 4, u, y - h * 0.33, x - side * w * 0.11, y - h * 0.7, x + side * w * 0.08, y - h);
    line(c, trunk, 12, u, y - h * 0.32, x + side * w * 0.34, y - h * 0.48, x + side * w * 0.42, y - h * 0.78);
    line(c, '#a17e70', 4, u, y - h * 0.32, x + side * w * 0.34, y - h * 0.48, x + side * w * 0.42, y - h * 0.78);
    for (let j = 0; j < 4; j++) {
      const a = x + side * (0.14 + rand() * 0.28) * w,
        b = y - h * (0.45 + rand() * 0.35);
      line(c, trunk, 6, u, y - h * 0.42, a, b, a + side * 6, b - 18);
      line(c, trunk, 10, x, y - 28, a, y - 9, a + side * 12, y);
      line(c, stone, 4, x, y - 31, a, y - 11, a + side * 12, y - 3);
    }
  }
  if (!leaves) return;
  for (let j = 0; j < 16; j++) {
    const u = x + (rand() - 0.5) * w * 0.83,
      v = y - h * (0.72 + rand() * 0.31);
    const r = rand() * 11 + 15;
    oval(c, u, v, r, r * 0.79, '#272d43');
    oval(c, u - 2, v - 5, r * 0.86, r * 0.67, '#335451');
    oval(c, u - 5, v - 9, r * 0.69, r * 0.49, '#62805b');
    for (let i = 0; i < 6; i++) rect(c, u - r + rand() * r * 1.35, v - r * 0.84 + rand() * 12, 6, 5, '#9b9f61');
  }
}
function fracture(c, b, rand) {
  const r = b.w / 2;
  for (let i = 0; i < 3; i++) {
    const x = (rand() - 0.5) * r,
      y = -b.h + rand() * 61;
    line(c, '#372835', 4, x, y, x + 13, y + 11, x + 4, y + 35, x + 22, y + 58);
    line(c, '#372835', 2, x + 4, y + 35, x - 10, y + 41);
  }
  for (let i = 0; i < 10; i++) {
    const u = (rand() < 0.5 ? -1 : 1) * (0.35 + rand() * 0.57) * r;
    const h = 7 + rand() * 19;
    polygon(c, '#6e6070', [u - 13, -1, u - 6, -h, u + 2, -h, u + 12, 0], ink);
    line(c, '#b49983', 3, u - 12, -4, u - 5, -h, u + 1, -h);
  }
}
function fallen(c, b) {
  const r = b.w / 2;
  for (const s of [-1, 1]) {
    const x = s * (r - 21);
    concretePier(c, x, 30, b.h + 7 + s * 28);
    for (let i = 0; i < 3; i++) rect(c, x - 11 + i * 8, -b.h - 7 - s * 28 - 9 * i, 4, 26, ink);
  }
  polygon(c, '#6f6571', [-r, 0, -r, -23, -r * 0.65, -69, 0, -55, r * 0.54, -90, r, -24, r, 0], ink);
  line(c, ink, 18, -r + 6, -16, r - 4, -75);
  line(c, '#a48e86', 8, -r + 6, -19, r - 4, -78);
  for (const s of [-1, 1]) line(c, iron, 5, s * 27, -13, s * 35, -46);
}
function breached(c, b) {
  const w = b.w;
  concrete(c, w - 9, 127, '#ab8477', '#714e4f');
  windows(c, -w / 2 + 19, -103, w - 28, 32, 14, '#867d80');
  shutter(c, -36, 0, 57, 51, iron);
  c.save();
  c.rotate(0.06);
  tiles(c, w - 18, -114, 26, '#2c5064', '#83a7a5');
  banner(c, 135, -77, '中 忍 試 験');
  c.restore();
  for (const x of [-85, -41, -21, 5, 46]) concretePier(c, x, 22, x < -50 ? 198 : x > 0 ? 159 : 181);
  c.save();
  c.translate(-41, -22);
  c.rotate(-0.11);
  scoreboard(c, 117, -157, true);
  c.restore();
  branches(c, 65, -5, 93, 207, random(144), false);
  scar(c, 2, -109, -0.68, 189);
}

function facade(c, b, era) {
  if (b.id === 'pass') return threshold(c, b, era);
  if (era === AME) {
    if (b.id === 'needle') return rainSpire(c, b);
    if (b.id === 'paper' || b.id === 'shed') return rainStore(c, b);
    return rainWorks(c, b);
  }
  if (era === EXAM) {
    if (b.id === 'arena') return stadium(c, b);
    if (b.id.startsWith('grandstand')) return stand(c, b);
    if (b.id === 'ramen' || b.id === 'kiosk') return market(c, b, false);
    if (b.id === 'tram') return station(c, b, false);
    return towerBlock(c, b, false);
  }
  const rand = random(b.x + b.y);
  if (b.id === 'split') breached(c, b);
  else if (['garden', 'cedar', 'vine', 'roots'].includes(b.id)) {
    branches(c, 0, -3, b.w - 15, b.h + 46, rand, b.id !== 'roots');
  } else {
    if (b.id === 'signal') station(c, b, true);
    else if (b.id === 'cafe' || b.id === 'refuge') market(c, b, true);
    else if (['rubble', 'fallen', 'breach'].includes(b.id)) fallen(c, b);
    else towerBlock(c, b, true);
    if (b.id === 'claws') branches(c, -b.w * 0.23, -1, b.w * 0.54, b.h + 43, rand, false);
    if (!['refuge', 'cafe'].includes(b.id)) scar(c, 0, -b.h * 0.58, -0.54, b.w * 0.89);
  }
  fracture(c, b, rand);
}

// The offscreen surface belongs to this play session. A gate switch is the
// only event requiring a second raster for any one static structure.
const cache = new WeakMap();
function sprite(c, b, era) {
  const owner = c.canvas?.ownerDocument;
  if (!owner) return facade(c, b, era);
  let memo = cache.get(c);
  if (!memo) {
    memo = new Map();
    cache.set(c, memo);
  }
  const key = era + '/' + b.id + (b.opened ? '/raised' : '');
  let image = memo.get(key);
  if (!image) {
    image = owner.createElement('canvas');
    image.width = Math.ceil((b.w + 68) / 2) * 2;
    image.height = b.id === 'needle' ? 349 : 309;
    const layer = image.getContext('2d');
    layer.translate(image.width / 2, image.height - 10);
    facade(layer, b, era);
    memo.set(key, image);
  }
  c.drawImage(image, -image.width / 2, 10 - image.height);
}
function prop(c, district, b, time = 0, { player, reducedMotion = false } = {}) {
  if (b.id === 'sky' || b.id.startsWith('pool-')) return;
  const era = district.universe,
    t = reducedMotion ? 0 : time;
  c.save();
  c.translate(b.x, b.y + FOOT + b.h / 2);
  const r = b.w / 2;
  if (!b.opened) {
    polygon(c, '#1c112b5a', [-r, 0, -r, -b.h, r, -b.h, r + 20, -b.h + 32, r + 22, 16, -r + 21, 16]);
    rect(c, -r, -b.h, b.w, b.h, '#14153363');
  }
  const top = b.id === 'needle' ? 325 : b.id === 'pass' ? 119 : Math.max(b.h + 112, 198);
  if (player && Math.abs(player.x - b.x) < r + 16 && player.y < b.y && player.y > b.y + b.h / 2 - top - 10) c.globalAlpha *= 0.38;
  sprite(c, b, era);
  if (b.id === 'pass') {
    glow(c, 0, -73, 42, b.opened ? '#7bfff23b' : '#ffa55c26');
  } else if (era === AME) {
    if (b.id === 'needle') {
      glow(c, 0, -173, 73, '#42d9ff40');
      if (Math.cos(t * 2) > 0.15) glow(c, 0, -319, 22, '#ff553766');
    }
    for (const s of [-1, 1]) {
      glow(c, s * (r - 19), -29, 45, '#f08b4750');
      for (let j = 0; j < 3; j++) {
        const p = (t * 1.7 + j * 0.32) % 1;
        rect(c, s * (r - 12), -b.h + p * b.h, 2, 9, '#b9e8ff80');
      }
    }
  } else if (era === EXAM && (b.id === 'arena' || b.id === 'media')) {
    const y = b.id === 'arena' ? -199 : -Math.min(b.h + 88, 236) + 14;
    rect(c, -74, y + 8 + ((t * 22) % 74), 147, 3, '#ecffff46');
    if (b.id === 'arena') for (const s of [-1, 1]) glow(c, s * (r - 36), -213, 49, '#ffed8980');
  } else if (era === VORTEX && ['split', 'signal', 'screen'].includes(b.id)) {
    for (let i = 0; i < 5; i++) {
      const phase = i * 19 + t * 1.7;
      rect(c, Math.cos(phase) * 28, -79 + Math.sin(phase * 1.1) * 34, 3, 4, i % 2 ? teal : '#ffa1bc');
    }
  }
  c.restore();
}

export default {
  [AME]: {
    plan: amePlan,
    ground,
    prop,
    air,
    sprites: {
      needle:
        'Tour des pluies. Quatre fentes de verre bleu sur une chambre rivetée, haute flèche cerclée de cuivre et coursives à claire-voie.',
      pump: 'Station de collecte. Conduites verticales en acier bleu, roue de ventilation et hublots ambrés sous un balcon de maintenance.',
      paper: 'Comptoir du papier. De minces descentes métalliques encadrent des lanternes écarlates sous un auvent de tôle pliée.',
      crane: 'Grue des bassins. Potence de cuivre inclinée, câble suspendu et nacelle sur une batterie de tuyaux bleuis.',
      pass: 'Vanne de péage. Deux montants de bronze et un volant au-dessus du linteau. Vantaux cannelés jointifs et feu ambre en position fermée, ouverture libre sous le bandeau turquoise en position ouverte.'
    },
    brief:
      'Les canaux de la Pluie séparent la vanne ouest de la tour aux quatre verrières. Une coursive remonte derrière le comptoir de papier pour rejoindre les écluses est. Au sud, le pont de la Galerie passe entre deux bassins à reflets de cuivre.'
  },
  [EXAM]: {
    plan: examPlan,
    ground,
    prop,
    air,
    sprites: {
      arena:
        'Tribune arbitrale. Un toit de tuiles rouges à faîtière dorée coiffe un écran bicolore. Deux faisceaux de projecteurs éclairent les bannières d’équipe.',
      'grandstand-west':
        'Gradins ouest. Bancs ocre et turquoise en cinq rangs, baies de contrôle et pavillons de sélection sous la toiture cintrée.',
      'grandstand-east': 'Gradins est. Les bancs prolongent la tribune de l’autre côté du terrain.',
      hotel: 'Hôtel de la Feuille. La façade donne sur la voie qui longe le stade à l’ouest.',
      school: 'École du stade. Le panneau 学 校 se lit au-dessus de l’entrée de la terrasse haute.',
      media: 'Studio de retransmission. Écran géant à diodes, antennes, piliers de béton crème et baie vitrée sur le parvis.',
      tram: 'Gare de la Feuille. Une rame claire traverse la baie sous la caténaire. Au niveau de la rue, verre bleuté et enseigne laquée rouge.',
      pass: 'Portique des épreuves. Toit turquoise et piliers de laque. Rideau rayé et feux ambre en position fermée, passage sous feux verts après levée du rideau.'
    },
    brief:
      'Autour du cercle de sable, les équipes se répartissent entre les tribunes nord et la gare du sud. Les accès latéraux rejoignent les tours et le studio par la terrasse haute, ou traversent directement la porte des examens.'
  },
  [VORTEX]: {
    plan: vortexPlan,
    ground,
    prop,
    air,
    sprites: {
      split:
        'Tribune éventrée. Les tuiles ont glissé derrière des piliers de béton nu. Un tronc sans feuillage écarte les assises du panneau fendu.',
      archive: 'Archives du stade. L’aile orientale jouxte l’écran détruit.',
      tower: 'Tour du nord. La silhouette domine les décombres de la terrasse.',
      refuge: 'Refuge de la Feuille. L’abri de la ruelle basse se trouve à l’ouest de la gare.',
      screen: 'Écran hors service. Un demi-tableau à diodes demeure lisible au-dessus des griffures noires bordées de métal.',
      signal: 'Gare désaffectée. Poutres ternies et verre fêlé, anneaux argentés incrustés dans les marques obliques sur les portes.',
      claws: 'Mur du nord-ouest. Plusieurs griffures effilées mordent les bandeaux de verre, des racines soulèvent la plinthe.',
      pass: 'Porte de secours. Linteau pourpre et tuiles mates. Rideau abaissé à balisage jaune en position fermée, sous-face dégagée à diodes vertes en position ouverte.'
    },
    brief:
      'Les marques noires coupent la place des anciens examens. Le public contourne le panneau brisé par une ruelle en lacets ou rejoint le passage central entre les piliers. Les abris du couchant communiquent avec les restes de la gare par le quai sud.'
  }
};
