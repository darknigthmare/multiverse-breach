// A public street outside the police station, built for the City's own
// collision plan. Ground is baked once. The depth-sorted façades have their
// own cache so that a person walking behind one can still be seen.
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const TAU = Math.PI * 2;
const ink = '#080f1c';
const roads = new Set(['boulevard', 'main', 'southern', 'east', 'police']);
const facades = new WeakMap();

function sequence(seed) {
  let n = seed;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}

function box(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function stroke(c, color, width, points) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.stroke();
}
function poly(c, color, points) {
  c.fillStyle = color;
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.closePath();
  c.fill();
}
function oval(c, color, x, y, rx, ry) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, TAU);
  c.fillStyle = color;
  c.fill();
}
function bloom(c, color, x, y, rx, ry) {
  c.save();
  c.translate(x, y);
  c.scale(rx, ry);
  const grad = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  grad.addColorStop(0, color);
  grad.addColorStop(1, color.slice(0, 7) + '00');
  c.fillStyle = grad;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}
function label(c, text, x, y, size, width, color) {
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = 'bold ' + size + 'px monospace';
  c.fillStyle = color;
  c.fillText(text, x, y, width);
}

// Broken specular reflections widen towards the viewer. A seeded sequence
// prevents the highlights from jumping when a shortcut opens.
function shine(c, rng, x, y, color, width, length) {
  bloom(c, color + '34', x, y + length * .35, width * 1.65, length * .9);
  for (let i = 0; i < length / 1.8; i++) {
    const spread = rng();
    const u = (rng() - .5) * width * (.72 + spread);
    const v = Math.floor(spread * length / 2) * 2;
    const w = 3 + rng() * width * .54;
    box(c, color + (spread < .3 && i % 3 ? '6b' : '28'), x + u - w / 2, y + v, w, 1 + (i % 3));
  }
}

function paintRoads(c, paths) {
  c.lineJoin = 'round';
  c.lineCap = 'round';
  for (const [extra, color] of [[22, '#0f1d2b'], [18, '#63808e'], [14, '#314557'], [8, '#090e1b'], [0, '#142438']]) {
    for (const path of paths) stroke(c, color, path.width + extra, path.points);
  }
  c.lineCap = 'butt';
  for (const path of paths) {
    c.setLineDash([21, 15]);
    stroke(c, '#eac9819c', 2, path.points);
    c.setLineDash([]);
    for (const sign of [-1, 1]) {
      const horizontal = ['boulevard', 'southern'].includes(path.id);
      const points = path.points.map(([x, y]) => horizontal ? [x, y + sign * (path.width / 2 - 8)]
        : [x + sign * (path.width / 2 - 8), y]);
      stroke(c, '#bcdae085', 2, points);
    }
  }
}

function crossing(c, x, y, w, h) {
  box(c, '#142438', x - w / 2, y - h / 2, w, h);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      box(c, '#b0c1c5b5', x - w / 2 + w * (i + .16) / 7, y + sign * (h / 2 + 19) - 13, w / 12, 26);
      box(c, '#b0c1c5b5', x + sign * (w / 2 + 19) - 13, y - h / 2 + h * (i + .16) / 7, 26, h / 12);
    }
  }
}
function stormDrain(c, x, y) {
  box(c, '#536474', x, y, 34, 12);
  box(c, ink, x + 1, y + 1, 32, 9);
  for (let i = 0; i < 7; i++) box(c, '#405567', x + 4 + i * 4, y + 1, 2, 9);
}
function wetAsphalt(c, rng, w, h) {
  for (let i = 0; i < 170; i++) {
    const x = rng() * w, y = rng() * h, width = 8 + rng() * 67;
    for (let j = -4; j <= 4; j++) {
      const far = Math.abs(j) / 7;
      const r = width * (1 - far) * (.6 + rng() * .4);
      box(c, j === -4 ? '#779bb854' : '#0c1c2f80', x - r, y + j * 2, r * 2, 2);
      if (j % 2 === 0) box(c, '#6887a142', x + (rng() - .65) * r, y + j * 2, r * .8, 1);
    }
  }
  for (let i = 0; i < 11000; i++) {
    box(c, i % 5 ? '#07172754' : '#9abee33f', rng() * w, rng() * h, 1 + rng() * 6, 1 + (i % 2));
  }
  for (let i = 0; i < 44; i++) {
    const points = [[rng() * w, rng() * h]];
    for (let j = 0; j < 5; j++) {
      const [x, y] = points.at(-1);
      points.push([x + rng() * 14, y + rng() * 20 - 10]);
    }
    stroke(c, '#071729ab', 2, points);
  }
  for (let i = 0; i < 64; i++) {
    const x = rng() * w, y = rng() * h;
    box(c, '#070e1abd', x, y, 10, 7);
    box(c, '#a1adb2aa', x + 1, y - 2, 9, 7);
    box(c, '#26344299', x + 2, y, 7, 1);
    box(c, '#627285', x + 3, y + 2, 4, 1);
  }
}

function streetDetails(c) {
  // Lane paint stops before intersections. The two western streets and
  // northern avenue lead outside the visible block, under the edge falloff.
  for (const x of [545, 890]) {
    box(c, '#142438', x - 49, 781, 98, 76);
    box(c, '#b9c9cc94', x - 36, 770, 72, 4);
  }
  box(c, '#142438', 1695, 616, 89, 106);
  box(c, '#142438', 1695, 781, 89, 73);
  for (const [x, y] of [[315, 631], [985, 739], [1058, 586], [1632, 991], [945, 128], [447, 1061]]) {
    oval(c, '#5e7786', x, y, 18, 12);
    oval(c, '#080d18', x, y - 1, 17, 12);
    oval(c, '#2b394b', x, y - 2, 14, 9);
    for (let j = -2; j < 3; j++) {
      box(c, '#101f2c', x + j * 4 - 1, y - 8, 2, 12);
    }
    box(c, '#67849b', x - 11, y - 2, 23, 1);
  }
  for (let i = 0; i < 9; i++) {
    box(c, '#8a9da572', 229 + i * 27, 744, 3, 32);
    box(c, '#8a9da572', 1368 + i * 30, 744, 3, 32);
  }
  for (let i = 0; i < 13; i++) {
    box(c, '#d3b1768c', 1148, 390 + i * 14, 116, 3);
    box(c, '#121e2c99', 1148, 393 + i * 14, 116, 6);
  }
  // Old tyre marks from the turn into the emergency bays.
  for (const offset of [0, 27]) {
    stroke(c, '#060f1c81', 6, [[1295 + offset,641], [1232 + offset,646], [1196 + offset,660],
      [1164 + offset,691], [1154 + offset,725]]);
    stroke(c, '#040e1d78', 7, [[509 + offset,451],[506 + offset,524],[524 + offset,578],
      [569 + offset,607],[642 + offset,619]]);
  }
}

export function drawRainGround(ctx, district, layout) {
  const { worldW: w, worldH: h } = district;
  const rng = sequence(19980929);
  ctx.save();
  box(ctx, '#142437', 0, 0, w, h);
  ctx.translate(0, FOOT);
  // Large cut stone pavers and narrow, older brick pedestrian lanes.
  for (let y = -40; y < h; y += 26) {
    for (let x = -24; x < w; x += 48) {
      const shade = rng();
      box(ctx, shade < .5 ? '#283c50' : shade < .8 ? '#2b4155' : '#304358', x, y, 47, 25);
      box(ctx, '#52687799', x, y, 47, 1);
    }
  }
  for (const path of layout.paths.filter(p => !roads.has(p.id))) {
    stroke(ctx, '#152638', path.width + 6, path.points);
    stroke(ctx, '#42566a', path.width, path.points);
    stroke(ctx, '#233044', path.width - 6, path.points);
    ctx.setLineDash([8, 1]);
    stroke(ctx, '#384558', path.width - 6, path.points);
    ctx.setLineDash([]);
  }
  const roadLines = layout.paths.filter(p => roads.has(p.id)).map(path => {
    if (path.id === 'main') return { ...path, points: [[545, -84], ...path.points] };
    if (path.id === 'east') return { ...path, points: [[1740, -84], ...path.points, [1740, h + 64]] };
    if (path.id === 'boulevard' || path.id === 'southern') {
      return { ...path, points: [[-90, path.points[0][1]], ...path.points] };
    }
    return path;
  });
  paintRoads(ctx, roadLines);
  crossing(ctx, 545, 610, 96, 116);
  box(ctx, '#142438', 843, 530, 94, 146);
  for (let i = 0; i < 7; i++) box(ctx, '#b5c3c4b8', 848 + i * 13, 678, 8, 31);
  for (const x of [679, 1104, 1433]) {
    stormDrain(ctx, x, 659);
    stormDrain(ctx, x + 28, 554);
  }
  for (const x of [638, 1180]) {
    // Marked emergency bays lie directly under the two solid cars.
    box(ctx, '#ced4c674', x - 76, 687, 152, 92);
    box(ctx, '#18283b', x - 73, 690, 146, 86);
    box(ctx, '#101725', x - 65, 722, 129, 44);
  }
  streetDetails(ctx);
  wetAsphalt(ctx, rng, w, h);
  for (const b of layout.landmarks) {
    const { x, y, w: bw, h: bh, id } = b;
    const edge = y + bh / 2;
    if (b.kind === 'gate') continue;
    box(ctx, '#070d1d79', x - bw / 2 - 7, y - bh / 2, bw + 14, bh + 7);
    if (id.startsWith('car-')) {
      for (const sign of [-1, 1]) {
        shine(ctx, rng, x + sign * 16, edge, sign < 0 ? '#f82949' : '#398fff', 34, 98);
      }
    } else if (id === 'station') {
      for (const sign of [-1, 1]) {
        shine(ctx, rng, x + sign * 106, edge - 6, '#fece70', 46, 135);
        shine(ctx, rng, x + sign * 195, edge, '#6dcee9', 66, 94);
      }
      shine(ctx, rng, x, edge, '#ffe4be', 62, 182);
    } else {
      const color = storeType(id)[1];
      shine(ctx, rng, x, edge, color, bw * .56, 125);
      shine(ctx, rng, x - bw * .38, edge, '#ffb346', 35, 91);
    }
  }
  for (const [x, y] of [[447, 520], [1042, 970], [1555, 335], [502, 118], [120, 870]]) {
    bloom(ctx, '#ffbb742f', x, y, 216, 180);
  }
  // A cool haze on the outer streets, with warm reflections under shop awnings.
  for (const [x, y] of [[-90, 254], [1788, 815], [476, 1168], [1098, 245]]) {
    bloom(ctx, '#6382b52f', x, y, 620, 280);
  }
  const shade = ctx.createLinearGradient(0, -FOOT, 0, h - FOOT);
  for (const [t, color] of [[0, '#081125c2'], [.19, '#05172500'], [.84, '#0c162000'], [1, '#030918bc']]) {
    shade.addColorStop(t, color);
  }
  ctx.fillStyle = shade;
  ctx.fillRect(0, -FOOT, w, h);
  ctx.restore();
}

function windowBay(c, x, y, w, h, light) {
  box(c, '#070f1c', x - 4, y - 3, w + 8, h + 8);
  box(c, '#3c5664', x - 2, y - 2, w + 4, h + 4);
  box(c, '#0c1e2c', x, y, w, h);
  box(c, light, x + 2, y + 2, w - 4, h - 4);
  box(c, '#15233266', x + 2, y + 2, w - 4, h * .33);
  for (let i = 1; i < 3; i++) box(c, '#0a1724', x + w * i / 3 - 1, y, 2, h);
  box(c, '#102137', x, y + h * .38, w, 3);
  box(c, '#8398a4', x - 5, y + h + 2, w + 10, 3);
}

function roof(c, w, top, depth) {
  box(c, ink, -w / 2 - 3, top - depth, w + 6, depth + 3);
  box(c, '#607788', -w / 2, top - depth, w, depth - 7);
  box(c, '#283846', -w / 2 + 4, top - depth + 5, w - 8, depth - 15);
  for (let x = -w / 2 + 6; x < w / 2 - 24; x += 22) {
    box(c, '#344758', x, top - depth + 6, 21, depth - 17);
    box(c, '#526776', x, top - depth + 6, 2, depth - 17);
  }
  box(c, '#afbec4', -w / 2 - 2, top - 8, w + 4, 3);
}

function ventilator(c, x, y) {
  box(c, '#0f1d2b', x - 26, y - 12, 56, 32);
  box(c, '#42546a', x - 24, y - 11, 48, 23);
  box(c, '#7b96a2', x - 24, y - 11, 48, 2);
  for (const u of [-12, 11]) {
    oval(c, '#122233', x + u, y, 10, 9);
    oval(c, '#354b59', x + u, y, 6, 6);
    box(c, '#71828a', x + u - 1, y - 8, 2, 17);
    box(c, '#71828a', x + u - 9, y - 1, 18, 2);
  }
  for (let i = 0; i < 7; i++) box(c, '#445e6f', x - 21 + i * 6, y + 13, 3, 4);
}

function brick(c, w, h, seed) {
  const rng = sequence(seed);
  box(c, '#101b2c', -w / 2, -h, w, h);
  const palette = ['#313947', '#2a3848', '#393949', '#3e4452', '#243243'];
  for (let i = 0; i < h / 7; i++) {
    for (let x = -w / 2 + i % 2 * 8; x < w / 2 - 16; x += 16) {
      box(c, palette[Math.floor(rng() * palette.length)], x, -h + i * 7, 15, 6);
    }
  }
  box(c, '#131b26', -w / 2, -8, w, 8);
}

function sconce(c, x, y, light = '#ffcb75') {
  box(c, ink, x - 8, y - 18, 16, 22);
  box(c, light, x - 6, y - 14, 12, 13);
  box(c, '#fff3d4', x - 3, y - 13, 6, 11);
  box(c, '#81929a', x - 9, y - 19, 18, 2);
  bloom(c, light + 'a4', x, y - 8, 33, 40);
}

function boarded(c, x, y, width) {
  // Diagonal boards sit on the shopfront, never across a route.
  const span = width * .51;
  for (const side of [-1, 1]) {
    c.save();
    c.translate(x, y);
    c.rotate(side * .32);
    box(c, '#091423', -span - 1, -6, width + 2, 13);
    box(c, '#986d49', -span, -5, width, 9);
    box(c, '#d2a16a', -span, -5, width, 2);
    box(c, '#71402e', -span + 4, 2, width - 18, 1);
    for (const u of [-span + 5, span - 6]) box(c, '#1b2832', u, -1, 2, 2);
    c.restore();
  }
}

function caution(c, x, y, width, tilt) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  box(c, '#071421', -width / 2 - 1, -6, width + 2, 14);
  box(c, '#eab451', -width / 2, -5, width, 11);
  for (let i = 0; i < width / 2 - 22; i += 9) {
    for (const side of [-1, 1]) {
      const u = side * (24 + i);
      poly(c, '#2e2021', [[u - 3, 5], [u + 1, 5], [u + 5, -4], [u + 1, -4]]);
    }
  }
  label(c, 'POLICE', 0, 1, 9, 39, '#1b2431');
  c.restore();
}

// Broad stone façade, iron railings and a clock above the public entrance.
// Everything below the threshold is part of the traversable street.
function station(c, w) {
  brick(c, w, 148, 761);
  roof(c, w, -148, 34);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    for (const x of [153, 217]) {
      box(c, '#142737', x - 27, -194, 54, 18);
      box(c, '#718394', x - 27, -194, 54, 3);
      for (let i = 0; i < 5; i++) box(c, '#425769', x - 26 + i * 11, -191, 8, 10);
    }
    for (const x of [139, 184, 229]) {
      windowBay(c, x - 15, -131, 30, 40, x === 139 ? '#ffd78c' : '#5997b4');
      windowBay(c, x - 15, -65, 30, 38, x === 184 ? '#244057' : '#b0d7dc');
      for (let b = 0; b < 3; b++) box(c, ink, x - 10 + b * 10, -63, 2, 35);
    }
    for (const x of [110, 251]) {
      box(c, '#1a2231', x - 10, -149, 21, 149);
      box(c, '#577284', x - 9, -145, 15, 140);
      box(c, '#96aabd', x - 9, -144, 3, 137);
      box(c, '#374c5b', x - 9, -76, 15, 4);
    }
    for (const y of [-150, -79, -15]) {
      box(c, '#13202d', 99, y, 165, 7);
      box(c, '#7090a0', 99, y, 165, 4);
    }
    sconce(c, 251, -56);
    c.restore();
  }
  for (const x of [-227, 140]) boarded(c, x, -47, 40);
  caution(c, -185, -40, 138, -.14);
  caution(c, 186, -39, 139, .11);
  box(c, '#0b1524', -113, -146, 226, 145);
  box(c, '#304658', -102, -136, 204, 129);
  windowBay(c, -62, -107, 124, 32, '#ffc274');
  box(c, '#0e1722', -46, -65, 92, 63);
  for (const x of [-36, 1]) {
    box(c, '#805439', x, -61, 35, 53);
    windowBay(c, x + 6, -55, 23, 24, '#facc7b');
    box(c, '#ba9560', x + 3, -23, 29, 11);
  }
  for (const x of [-99, -72, 72, 99]) {
    box(c, '#121c2c', x - 10, -116, 20, 112);
    box(c, '#647f8e', x - 8, -112, 16, 100);
    box(c, '#a5b7bf', x - 8, -111, 5, 96);
    box(c, '#405365', x + 5, -112, 4, 101);
    for (const y of [-116, -19]) {
      box(c, '#ccd0bf', x - 11, y, 22, 4);
      box(c, '#496074', x - 11, y + 4, 22, 7);
    }
  }
  for (let i = 0; i < 3; i++) {
    box(c, '#142230', -106 - i * 4, -12 + i * 4, 212 + i * 8, 4);
    box(c, '#80929e', -106 - i * 4, -12 + i * 4, 212 + i * 8, 2);
  }
  for (const x of [-72, 72]) sconce(c, x, -43);
  // Low marquee repeats the street name in the field of view of the player.
  box(c, ink, -96, -81, 192, 28);
  box(c, '#6491a0', -96, -80, 192, 2);
  box(c, '#ceaa69', -94, -57, 188, 2);
  label(c, 'RACCOON CITY POLICE', 0, -67, 15, 182, '#ffe7b0');
  bloom(c, '#ffb45136', 0, -56, 119, 68);
  poly(c, ink, [[-129,-143], [0,-210], [129,-143], [119,-110], [-119,-110]]);
  poly(c, '#8a9eae', [[-122,-144], [0,-204], [122,-144]]);
  poly(c, '#172839', [[-99,-144], [0,-191], [99,-144]]);
  box(c, '#476072', -119, -143, 238, 29);
  box(c, '#90a7b2', -123, -145, 246, 4);
  box(c, '#263644', -120, -139, 240, 2);
  box(c, '#758f9b', -123, -116, 246, 4);
  label(c, 'R . P . D .', 0, -126, 23, 158, '#fff0c3');
  oval(c, ink, 0, -166, 20, 20);
  oval(c, '#cfac6d', 0, -166, 17, 17);
  oval(c, '#efdca1', 0, -166, 14, 14);
  stroke(c, '#141d29', 3, [[-6, -171], [0, -166], [10, -167]]);
  bloom(c, '#fdb9714b', 0, -166, 38, 42);
}

const stores = {
  'shop-west': ['PHARMACY', '#52ffc2'],
  'shop-east': ['LUNA  •  DINER', '#ff7275'],
  'block-west': ['RACCOON   PRESS', '#ffb759'],
  'block-east': ['EAST   24 H', '#69e1f3'],
  'block-library': ['PUBLIC LIBRARY', '#e7cc88'],
  'block-north': ['GRAND HOTEL', '#e093b2'],
  'block-garage': ['AUTO', '#ff9955']
};
const storeType = id => stores[id] || ['EXIT', '#e78358'];

function store(c, w, h, id) {
  const [name, color] = storeType(id);
  const height = Math.round(h * .83);
  const depot = id === 'block-garage';
  const low = h < 100;
  const top = low ? -68 : -80;
  const half = w / 2;
  brick(c, w, height, w);
  roof(c, w, -height, h - height + (low ? 20 : 28));
  if (id === 'block-north' || id === 'block-west') {
    for (const side of [-1, 1]) ventilator(c, side * half * .67, -h - (low ? 5 : 12));
  }
  if (id === 'shop-west') ventilator(c, -half * .61, -h - 10);
  if (id === 'shop-east') {
    box(c, '#290e1b', -half + 6, -h - 23, w - 12, 21);
    for (let j = 0; j < 11; j++) box(c, '#b65058', -half + 11 + j * 23, -h - 20, 17, 15);
    box(c, '#ffb193', -half + 8, -h - 22, w - 16, 2);
  }
  if (id === 'block-library') {
    poly(c, '#192837', [[-half,-h-14],[0,-h-57],[half,-h-14]]);
    poly(c, '#87766f', [[-half+20,-h-17],[0,-h-51],[half-20,-h-17]]);
    poly(c, '#372e35', [[-half+41,-h-20],[0,-h-46],[half-41,-h-20]]);
    box(c, '#eacc8e', -12, -h - 35, 11, 12);
    box(c, '#eacc8e', 1, -h - 35, 11, 12);
  }
  if (!low) {
    for (let x = -half + 24; x < half - 12; x += 38) {
      windowBay(c, x - 12, -height + 5, 24, height + top - 8, x % 6 ? '#234457' : '#f6bc77');
    }
  }
  for (const side of [-1, 1]) {
    const x = side < 0 ? -half + 12 : 29;
    const sideWidth = half - 41;
    if (depot || (side === 1 && low)) {
      box(c, '#071422', x, top + 23, sideWidth, -top - 23);
      for (let i = top + 28; i < -8; i += 5) box(c, '#586574', x + 3, i, sideWidth - 6, 4);
      box(c, '#ecba5d', x + 3, -6, sideWidth - 6, 3);
    } else {
      windowBay(c, x, top + 32, sideWidth, -top - 48, '#214252');
      for (let i = 8; i < sideWidth - 7; i += 13) {
        box(c, color + 'c0', x + i, top + 40 + (i % 5), 5, 8);
        box(c, '#cdd2cb', x + i + 2, top + 39 + (i % 5), 2, 4);
      }
      box(c, color, x, -18, sideWidth, 2);
    }
    const post = side * (half - 5);
    box(c, ink, post - 5, -height, 10, height);
    box(c, '#416780', post - 4, -height, 3, height);
    sconce(c, post, -26);
  }
  // Door lintel and striped canvas awning.
  box(c, ink, -24, top + 22, 48, -top - 22);
  windowBay(c, -16, top + 32, 32, -top - 45, '#a78c67');
  box(c, color, -12, -16, 5, 3);
  box(c, '#121d29', -half + 3, top, w - 6, 30);
  box(c, color, -half + 7, top + 2, w - 14, 2);
  box(c, color, -half + 7, top + 24, w - 14, 2);
  for (let x = -half + 5; x < half - 11; x += 16) {
    box(c, '#354b59', x, top + 28, 15, 5);
    box(c, color + 'a4', x, top + 28, 8, 6);
  }
  label(c, name, 0, top + 14, low ? 17 : 19, w - 58, color);
  bloom(c, color + '4e', 0, top + 17, w * .55, 60);
  if (id === 'block-north') {
    box(c, '#1e1632', -half + 11, -h - 33, 39, 134);
    box(c, '#ce7b9d', -half + 14, -h - 31, 33, 130);
    box(c, '#2e1433', -half + 16, -h - 29, 29, 126);
    for (const [i, letter] of [...'HOTEL'].entries()) {
      label(c, letter, -half + 30, -h - 16 + i * 25, 23, 25, '#ffb7bd');
    }
    bloom(c, '#fe6d9744', -half + 30, -h + 36, 60, 110);
  }
  if (id === 'block-west' || id === 'block-north' || id === 'shop-east') {
    boarded(c, -half / 2 - 10, -31, Math.min(87, half - 50));
    caution(c, -half / 2 - 10, -19, half - 33, .09);
  }
  if (id === 'block-library') {
    for (const x of [-half + 22, -53, 55, half - 22]) {
      box(c, '#111827', x - 10, -h + 26, 20, h - 26);
      box(c, '#657381', x - 6, -h + 26, 13, h - 26);
      box(c, '#929794', x - 6, -h + 26, 3, h - 26);
      for (const y of [-h + 22, -22]) {
        box(c, '#45576a', x - 11, y, 22, 18);
        box(c, '#858b85', x - 12, y, 24, 4);
      }
    }
  }
  if (id === 'shop-west') {
    // The hanging neon cross is also the visual cue for the pharmacy detour.
    box(c, ink, half - 18, -123, 27, 80);
    box(c, '#384d58', half - 16, -114, 28, 7);
    box(c, '#364851', half - 16, -61, 28, 7);
    box(c, '#041c25', half - 27, -104, 51, 39);
    box(c, color, half - 19, -90, 35, 10);
    box(c, color, half - 7, -101, 11, 33);
    box(c, '#deffdd', half - 15, -87, 27, 4);
    box(c, '#deffdd', half - 3, -98, 3, 26);
    bloom(c, '#20ff997b', half, -84, 76, 80);
  }
  if (id === 'shop-east') {
    for (let i = 0; i < 6; i++) {
      box(c, '#fa8474', -half + 11 + i * 6, top + 8, 3, 13 - i);
      box(c, '#fa8474', half - 14 - i * 6, top + 8, 3, 13 - i);
    }
  }
}

function cruiser(c, w, h, id) {
  c.save();
  c.scale(w / 112, h / 50);
  // A low-slung late-nineties sedan, seen from above its passenger side.
  oval(c, '#030916c0', 0, -9, 56, 13);
  box(c, '#111827', -53, -28, 106, 19);
  box(c, '#516876', -52, -30, 104, 5);
  poly(c, '#070f1a', [[-56, -15], [-54, -36], [-32,-38], [-16,-54], [16,-54], [33,-38], [55,-35], [55,-11], [-55,-11]]);
  poly(c, '#54697d', [[-53,-30], [-50,-34], [-31,-35], [-14,-50], [15,-50], [32,-35], [52,-33], [54,-30]]);
  box(c, '#93b4bd', -17, -48, 34, 6);
  box(c, '#bac9c4', -14, -47, 28, 3);
  poly(c, '#122437', [[-27,-29], [-16,-40], [13,-40], [27,-29]]);
  poly(c, '#6199b0', [[-24,-31], [-15,-39], [-8,-39], [-19,-31]]);
  poly(c, '#3a607b', [[5,-31], [11,-39], [13,-39], [20,-31]]);
  box(c, ink, -3, -41, 5, 12);
  box(c, '#d4dae0', -24, -27, 47, 15);
  box(c, '#1d3451', -23, -25, 45, 10);
  label(c, 'POLICE', 0, -19, 9, 40, '#eceddf');
  box(c, '#849aac', -51, -12, 103, 2);
  box(c, '#262f3e', -15, -45, 28, 2);
  for (const x of [-52, 33]) box(c, '#778292', x, -34, 20, 2);
  box(c, '#f2cb68', -49, -28, 24, 2);
  box(c, '#f2cb68', 25, -28, 24, 2);
  for (const x of [-35, 34]) {
    oval(c, '#060912', x, -10, 11, 10);
    oval(c, '#495565', x, -10, 7, 7);
    oval(c, '#0f1b28', x, -10, 5, 5);
    box(c, '#7f99a2', x - 1, -12, 3, 4);
  }
  const front = id === 'car-east' ? -1 : 1;
  box(c, '#ffefad', front * 51 - 4, -28, 8, 6);
  bloom(c, '#ffd9777a', front * 54, -24, 36, 22);
  box(c, '#f04645', -front * 52 - 3, -27, 6, 7);
  box(c, ink, -16, -55, 32, 7);
  box(c, '#fa324c', -14, -54, 13, 5);
  box(c, '#338dff', 1, -54, 13, 5);
  c.restore();
}

function barrier(c, w, h, opened) {
  if (!opened) {
    // Tapered concrete base. The warning tape disappears with the collision.
    box(c, ink, -w / 2 + 5, -h, w - 10, h);
    box(c, '#343944', -w / 2 + 8, -h + 5, w - 16, h - 9);
    for (let i = -w / 2 + 3; i < w / 2 - 24; i += 18) {
      poly(c, '#edb543', [[i, -7], [i+10, -7], [i+24,-32], [i+14,-32]]);
    }
    box(c, '#070f1d', -29, -h - 14, 58, 18);
    label(c, 'CLOSED', 0, -h - 4, 12, 50, '#ffae6e');
  }
  for (const sign of [-1, 1]) {
    const x = sign * (w / 2 - 7);
    box(c, '#172733', x - 7, -h - 4, 14, h + 4);
    box(c, '#8296a3', x - 6, -h, 3, h - 4);
    const color = opened ? '#62f8c5' : '#ff6740';
    box(c, '#111827', x - 4, -h - 38, 8, 44);
    box(c, '#839ca8', x - 3, -h - 38, 2, 41);
    box(c, ink, x - 12, -h - 70, 24, 55);
    for (let i = 0; i < 3; i++) oval(c, '#273848', x, -h - 58 + i * 16, 7, 7);
    const y = -h - (opened ? 26 : 58);
    oval(c, color, x, y, 7, 7);
    bloom(c, color + 'ad', x, y, 34, 34);
    box(c, color, x - 6, -h - 8, 12, 8);
  }
}

function barricade(c, w, h, id) {
  box(c, '#0e1725', -w / 2, -h, w, h);
  box(c, '#405360', -w / 2 + 3, -h + 3, w - 6, h - 15);
  for (let i = 0; i < 4; i++) {
    box(c, '#9ca7a9', -w / 2 + 6, -h + 5 + i * 12, w - 12, 1);
    box(c, '#293747', -w / 2 + 5, -h + 6 + i * 12, w - 10, 6);
  }
  for (const x of [-25, 25]) {
    box(c, '#273340', x - 10, -h - 3, 20, 9);
    poly(c, '#e46941', [[x - 8, -h + 1], [x - 2, -h - 25], [x + 2, -h - 25], [x + 8, -h + 1]]);
    box(c, '#ddd1ab', x - 5, -h - 13, 10, 5);
  }
  label(c, id === 'east' ? 'EAST' : 'WEST', 0, -18, 12, w - 11, '#dae3d7');
}

function paintFacade(c, b) {
  const { w, h, id } = b;
  if (id === 'station') station(c, w);
  else if (id.startsWith('car-')) cruiser(c, w, h, id);
  else if (id === 'east' || id === 'west') barricade(c, w, h, id);
  else store(c, w, h, id);
}

// Cached façades follow the lifetime of their individual landmark objects.
// The movable traffic barrier is drawn separately from the fixed buildings.
function drawFacade(c, b, rise) {
  let image = facades.get(b);
  const ox = b.w / 2 + 74, oy = rise + 32;
  if (!image) {
    const canvas = c.canvas?.ownerDocument?.createElement('canvas');
    if (!canvas) return paintFacade(c, b);
    canvas.width = Math.ceil(ox * 2);
    canvas.height = Math.ceil(oy + 38);
    const layer = canvas.getContext('2d');
    layer.translate(ox, oy);
    paintFacade(layer, b);
    facades.set(b, canvas);
    image = canvas;
  }
  c.drawImage(image, -ox, -oy);
}

export function drawRainLandmark(ctx, district, landmark, time, { player, reducedMotion } = {}) {
  const { x, y, w, h, id, kind, opened } = landmark;
  const car = id.startsWith('car-');
  const rise = car ? 56 : id === 'station' ? 210 : (id === 'block-library' || kind === 'gate') ? h + 72 : h + 34;
  ctx.save();
  ctx.translate(x, y + FOOT);
  ctx.translate(0, h / 2);
  if (player && Math.abs(player.x - x) <= w / 2 + 20
    && player.y < y && player.y > y + h / 2 - rise - 20) ctx.globalAlpha *= .4;
  if (kind === 'gate') barrier(ctx, w, h, opened);
  else drawFacade(ctx, landmark, rise);
  if (car) {
    const pulse = reducedMotion ? .6 : .5 + .5 * Math.sin(time * 4.6 + x);
    for (const sign of [-1, 1]) {
      const strength = sign < 0 ? 1 - pulse : pulse;
      const color = sign < 0 ? '#fc224c' : '#1689ff';
      ctx.save();
      ctx.globalAlpha *= .24 + strength * .76;
      bloom(ctx, color + 'ce', sign * 9, -53, 65, 50);
      box(ctx, '#fff3dc', sign * 9 - 5, -53, 10, 3);
      ctx.restore();
    }
  }
  ctx.restore();
}

export function drawRainAir(ctx, district, layout, time, { reducedMotion } = {}) {
  const { worldW: w, worldH: h } = district;
  const tick = reducedMotion ? 0 : time;
  ctx.save();
  // Batch droplets and ringlets into three paths, even on a wide display.
  for (let k = 0; k < 2; k++) {
    ctx.strokeStyle = k ? '#aac9df48' : '#afcfdb28';
    ctx.lineWidth = k ? 1.4 : 1;
    ctx.beginPath();
    for (let i = 0; i < (k ? 240 : 500); i++) {
      const y = ((i * 911 + tick * (k ? 466 : 302)) % (h + 36)) - 18;
      const x = ((i * 467 + i * i * 61 + k * 415 + h * .21 - y * .21) % (w + 18)) - 9;
      ctx.moveTo(x, y);
      ctx.lineTo(x - (k ? 4 : 2), y + (k ? 18 : 10));
    }
    ctx.stroke();
  }
  ctx.strokeStyle = '#b2daed4e';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 115; i++) {
    const phase = tick * 1.72 + i * .629;
    const radius = 1 + (phase % 1) * 7;
    const x = (i * 613 + Math.floor(phase) * 137 + 41) % w;
    const y = (i * 73 + Math.floor(phase) * 403 + 592) % h;
    ctx.moveTo(x + radius, y);
    ctx.ellipse(x, y, radius, radius * .4, 0, 0, TAU);
  }
  ctx.stroke();
  ctx.restore();
}
