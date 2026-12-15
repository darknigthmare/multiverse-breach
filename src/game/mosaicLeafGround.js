// Original reliefs of the Leaf. Geography, shadows and road surfaces are baked
// together once. Water, petals and steam use the same camera as the walker.
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const TAU = Math.PI * 2;
function stream(seed) {
  let x = seed;
  return () => (x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function box(c, x, y, w, h, tone) {
  c.fillStyle = tone;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function shape(c, coords, tone, edge, width = 1) {
  c.beginPath();
  c.moveTo(coords[0], coords[1]);
  for (let i = 2; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1]);
  c.closePath();
  if (tone) {
    c.fillStyle = tone;
    c.fill();
  }
  if (edge) {
    c.strokeStyle = edge;
    c.lineWidth = width;
    c.stroke();
  }
}
function line(c, a, b, x, y, width, tone) {
  c.strokeStyle = tone;
  c.lineWidth = width;
  c.beginPath();
  c.moveTo(a, b);
  c.lineTo(x, y);
  c.stroke();
}
function oval(c, x, y, w, h, tone) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, TAU);
  c.fillStyle = tone;
  c.fill();
}
function gradient(c, a, b, ...colors) {
  const g = c.createLinearGradient(0, a, 0, b);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}

const cedar = ['#243d38', '#245343', '#436f42', '#779849', '#b7c757', '#dde686'];
const maple = ['#562f36', '#7d3640', '#b64130', '#d8692c', '#f89838', '#ffd16e'];
const cherry = ['#733c52', '#b05c6a', '#d97581', '#ec9b9d', '#ffc4bf', '#fff0d6'];
const tea = ['#244636', '#437445', '#748948', '#8aa940', '#c6d453', '#e3e688'];

// Colour clusters are anchored to branches instead of a repeating tree tile.
function leaves(c, x, y, r, rand, palette) {
  const z = r * 0.76;
  oval(c, x + 3, y + 3, r, z, palette[0]);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    oval(c, x + r * 0.82 * Math.cos(a), y + z * 0.8 * Math.sin(a), r * (0.2 + rand() * 0.16), z * (0.28 + rand() * 0.15), palette[1]);
  }
  for (let j = 2; j < 5; j++) {
    const size = r * (1.05 - 0.115 * j);
    const cx = x - r * 0.076 * j,
      cy = y - r * (j - 1) * 0.122;
    oval(c, cx, cy, size, size * 0.74, palette[j]);
    for (let i = 0; i < 12; i++) {
      const a = rand() * TAU;
      const px = cx + Math.cos(a) * size,
        py = cy + Math.sin(a) * size * 0.67;
      box(c, px - 3, py - 2, rand() * 8 + 3, rand() * 5 + 3, palette[j]);
      if (i % 2 === 0) box(c, px - 1, py - 4, 2 + rand() * 5, 3, palette[j + 1]);
    }
  }
}
function tree(c, x, y, r, rand, palette = cedar) {
  oval(c, x + r * 0.43, y + 3, r * 1.25, r * 0.4, '#42332c51');
  shape(
    c,
    [
      x - r * 0.36,
      y,
      x - 5,
      y - r * 0.35,
      x - r * 0.23,
      y - r * 1.5,
      x + r * 0.23,
      y - r * 1.5,
      x + 6,
      y - r * 0.33,
      x + r * 0.38,
      y + 3,
      x,
      y - 1,
      x - 4,
      y + 3
    ],
    '#4b3631'
  );
  line(c, x - 4, y - 8, x - r * 0.16, y - r * 1.2, 5, '#936041');
  line(c, x, y - r * 0.48, x + r * 0.66, y - r, 5, '#4b3631');
  const cy = y - r * 1.47;
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    leaves(c, x + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.52, r * (0.42 + 0.2 * rand()), rand, palette);
  }
  leaves(c, x - r * 0.1, cy - r * 0.23, r * 0.6, rand, palette);
}

function stone(c, x, y, s, r) {
  const h = s * (0.38 + r() * 0.24);
  shape(c, [x - s, y - h * 0.5, x - s * 0.6, y - h, x + s * 0.38, y - h, x + s, y - h * 0.44, x + s * 0.89, y, x - s * 0.48, y + 3], '#796555');
  shape(c, [x - s, y - h * 0.5, x - s * 0.6, y - h, x + s * 0.38, y - h, x + s * 0.87, y - h * 0.55, x - s * 0.42, y - h * 0.25], '#bdad85');
  line(c, x - s * 0.68, y - h, x + s * 0.26, y - h, 2, '#efe0a5');
}

// Four carved stone seals mark the old village administration, with distinct
// geometric emblems. They do not depict the likenesses of the office holders.
function seal(c, x, y, r, variant) {
  c.save();
  c.translate(x, y);
  const light = '#ffda91',
    shade = '#944f38',
    stone = '#dda05f',
    deep = '#693d35';
  shape(
    c,
    [
      -r * 0.9,
      -r * 1.12,
      -r * 0.58,
      -r * 1.45,
      r * 0.63,
      -r * 1.4,
      r * 0.96,
      -r * 1.13,
      r * 0.86,
      r,
      r * 0.44,
      r * 1.38,
      -r * 0.46,
      r * 1.32,
      -r * 0.87,
      r
    ],
    deep
  );
  shape(
    c,
    [-r, -r * 1.18, -r * 0.48, -r * 1.5, r * 0.55, -r * 1.5, r * 0.76, -r * 1.08, r * 0.69, r * 0.84, 0, r * 1.29, -r * 0.8, r * 0.85],
    stone
  );
  shape(c, [-r, -r * 1.18, -r * 0.48, -r * 1.5, r * 0.55, -r * 1.5, r * 0.7, -r * 1.35, -r * 0.54, -r * 1.28, -r * 0.89, r * 0.71], light);
  shape(c, [r * 0.76, -r * 1.08, r * 0.69, r * 0.84, 0, r * 1.29, r * 0.31, r * 0.59, r * 0.44, -r * 0.84], shade);
  for (const shift of [5, 0]) {
    c.save();
    c.translate(-r * 0.09, -r * 0.11 + shift);
    const color = shift ? deep : light;
    c.beginPath();
    c.arc(0, 0, r * 0.66, 0, TAU);
    c.lineWidth = r * 0.11;
    c.strokeStyle = color;
    c.stroke();
    for (let n = 0; n < variant + 3; n++) {
      c.rotate(TAU / (variant + 3));
      shape(c, [0, -r * 0.51, r * 0.15, -r * 0.21, 0, -r * 0.1, -r * 0.11, -r * 0.22], color);
    }
    c.restore();
  }
  for (const i of [-1, 1]) {
    line(c, -r * 0.41, i * r * 0.96, r * 0.18, i * r * 0.96, 3, shade);
    box(c, -r * 0.23, i * r * 0.96 + 3, r * 0.4, 2, light);
  }
  c.restore();
}

function skyline(c, layout, w, rand) {
  // Overlapping shelves form one sky and one sun. Preserve all margins that
  // the old mission route can cross along the base of the cliff.
  c.save();
  c.beginPath();
  for (const b of layout.landmarks.filter((b) => ['terrain-horizon', 'terrain-rock', 'terrain-ridge'].includes(b.id))) {
    c.rect(b.x - b.w / 2, b.y - b.h / 2 - FOOT, b.w, b.h + FOOT + 1);
  }
  c.clip();
  box(c, 0, -FOOT, w, 340, gradient(c, -24, 132, '#609acd', '#8ed8eb', '#f6e5b3'));
  oval(c, 1194, 40, 31, 31, '#fff6d0');
  for (let i = 0; i < 70; i++) {
    const x = rand() * w,
      y = rand() * 55,
      sz = rand() * 55 + 18;
    for (let j = 0; j < 4; j++) oval(c, x + sz * 0.18 * j, y - (j % 2) * 4, sz * 0.5, rand() * 6 + 2, '#fff8dfc7');
  }
  for (let x = 0; x < w; x += 77) {
    const h = 12 + rand() * 34;
    shape(c, [x - 140, 94, x, 92 - h, x + 124, 104], '#93b6a0');
  }
  for (let x = -32; x < w; x += 48) {
    const y = 76 + Math.floor(rand() * 16);
    shape(c, [x, y + 21, x + 13, y, x + 47, y + 1, x + 66, y + 18, x + 64, 310, x, 310], '#a5583c');
    shape(c, [x, y + 22, x + 13, y, x + 37, y + 1, x + 53, y + 19, x + 49, 204, x + 15, 271], '#cd7848');
    shape(c, [x, y + 20, x + 13, y, x + 46, y, x + 44, y + 7, x + 21, y + 12, x + 16, y + 78], '#f3b26d');
    shape(c, [x + 28, y + 42, x + 42, y + 12, x + 31, y + 72, x + 34, y + 112, x + 26, y + 117], '#a3543c');
    box(c, x + 11, y + 2, 37, 5, '#ffd792');
    for (let i = 0; i < 22; i++) {
      const yy = y + rand() * 185;
      box(c, x + rand() * 45, yy, rand() * 16 + 2, 2 + rand() * 3, i % 3 ? '#713c353f' : '#ffc17554');
    }
    leaves(c, x + 27, y - 4, rand() * 10 + 8, rand, cedar);
  }
  // The central frieze is flanked by taller rock pillars at the river source.
  for (let i = 0; i < 4; i++) seal(c, 736 + 143 * i, 137 + (i % 2) * 6, 43, i);
  for (const [x, y, scale] of [
    [1690, 258, 1],
    [2240, 267, 1],
    [2420, 240, 0.79],
    [2650, 266, 1]
  ]) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    shape(c, [-52, 26, -67, -50, -44, -164, -6, -187, 43, -178, 62, -88, 44, 31], '#995237');
    shape(c, [-52, 26, -67, -50, -44, -164, -6, -187, 19, -172, -2, -85, 16, 24], '#db8953');
    shape(c, [-61, -46, -44, -164, -6, -187, 19, -172, -33, -151, -46, -78], '#ffd087');
    for (let j = 0; j < 7; j++) box(c, -32, -140 + j * 21, 57, 3, '#8944378e');
    leaves(c, -4, -185, 33, rand, cedar);
    c.restore();
  }
  for (const b of layout.landmarks) {
    if (!['terrain-horizon', 'terrain-rock', 'terrain-ridge'].includes(b.id)) continue;
    const y = b.y + b.h / 2;
    for (let x = b.x - b.w / 2; x < b.x + b.w / 2; x += 19) {
      if (b.id === 'terrain-horizon' && ((x > 550 && x < 1366) || x > 1600)) continue;
      stone(c, x, y, 15 + rand() * 11, rand);
      if (rand() < 0.69) leaves(c, x, y - 9, 9 + rand() * 14, rand, rand() < 0.25 ? tea : cedar);
    }
  }
  c.restore();
}

// Courtyard stones and bunches of coloured flowers break up the grass near
// each shop. They stay below the feet of actors following a shortcut.
function verge(c, x, y, width, rand) {
  for (let i = 0; i < width; i += 7) {
    const u = x + i,
      v = y + rand() * 11;
    oval(c, u + 2, v + 2, 7, 3, '#49362e57');
    if (i % 5 === 0) stone(c, u, v, 6 + rand() * 4, rand);
    else {
      line(c, u, v, u + 4, v - 8, 3, '#346445');
      line(c, u, v - 1, u - 2, v - 5, 3, '#688438');
      box(c, u + 1, v - 9, 6, 5, i % 2 ? '#fffac7' : '#ffc156');
      box(c, u + 3, v - 8, 3, 3, i % 4 ? '#df7135' : '#e67279');
    }
  }
}

function outskirts(c, w, h, rand) {
  // Only the very edge of the district has a stockade. The river runs out
  // between the two banks and can be crossed by any of the three bridges.
  for (const x of [0, w - 19]) {
    for (let y = 116; y < h; y += 18) {
      box(c, x, y, 20, 20, '#602f2f');
      box(c, x + 2, y, 16, 14, '#a66333');
      oval(c, x + 9, y, 8, 6, '#e4ad61');
      oval(c, x + 9, y, 5, 4, '#a35d2c');
      if (y % 54 === 8) leaves(c, x + 10, y - 7, 17, rand, cedar);
    }
  }
  for (const [a, b] of [
    [0, 1932],
    [2118, w]
  ]) {
    for (let x = a; x < b; x += 16) {
      const top = h - FOOT - 21 - rand() * 6;
      box(c, x, top, 16, 32, '#56312b');
      box(c, x + 1, top, 13, 31, '#b57644');
      box(c, x + 2, top, 4, 22, '#cd9254');
      oval(c, x + 7, top + 1, 8, 5, '#f6cf80');
      oval(c, x + 7, top, 4, 3, '#a77044');
      if (rand() < 0.42) leaves(c, x, h - FOOT, 12 + rand() * 15, rand, cedar);
    }
  }
}

// Recessed horizontal ledges support the waterfall at three different depths.
function ledge(c, x, y, span, rand) {
  for (const side of [-1, 1]) {
    c.save();
    c.translate(x + (side * span) / 2, y);
    c.scale(side, 1);
    shape(c, [-4, 3, 0, 66, 21, 59, 28, 35, 46, 15, 51, -4], '#784238');
    shape(c, [0, 3, 5, 44, 19, 32, 28, 32, 41, 3], '#b86841');
    shape(c, [-3, 9, -2, -6, 32, -14, 54, -8, 42, 6], '#ecac67');
    shape(c, [-3, 8, -2, 3, 24, 0, 42, 2, 41, 7], '#ffe39e');
    line(c, 7, 10, 7, 33, 3, '#ef9957');
    leaves(c, 38, -8, 13, rand, cedar);
    c.restore();
  }
}

// Two small planted islands have a stone core, reeds and a shared reflection.
function island(c, x, y, r, rand) {
  oval(c, x + 6, y + 5, r + 12, r * 0.63, '#254f488f');
  oval(c, x, y + 1, r + 5, r * 0.55, '#48443a');
  oval(c, x, y - 4, r, r * 0.49, '#7c9842');
  for (let i = 0; i < 10; i++) {
    const a = (TAU * i) / 10;
    const u = x + Math.cos(a) * r,
      v = y + Math.sin(a) * r * 0.44;
    stone(c, u, v, 5 + rand() * 7, rand);
    if (i % 2 === 0) line(c, u - 2, v - 2, u + rand() * 7, v - 13, 3, '#98b453');
  }
}

function water(c, x, y, w, h, rand) {
  box(c, x, y, w, h, gradient(c, y, y + h, '#275e67', '#318c8c', '#49b1ac', '#306d83'));
  for (let i = 0; i < (w * h) / 85; i++) {
    const u = x + rand() * w,
      v = y + rand() * h;
    box(c, u, v, 3 + rand() * 14, 1 + rand() * 2, i % 3 ? '#11466b47' : '#b4efd464');
    if (i % 18 === 0) box(c, u + 3, v + 4, 7, 2, '#d7f8eab7');
  }
  for (const s of [-1, 1]) {
    const side = s < 0 ? x : x + w;
    for (let n = 0; n < 3; n++) box(c, side - s * 5 * n, y, -s * 5, h, ['#183b41ab', '#264a505c', '#26545a38'][n]);
  }
}

function streamBridge(c, x, y, w, h, index) {
  // Raised dark sides are trimmed flush to the two neighbouring banks.
  const red = index === 0,
    stone = index === 1;
  box(c, x - 4, y + 12, w + 8, h + 11, '#172d385e');
  const fill = stone ? '#bfb29b' : red ? '#b95331' : '#a86d3e';
  box(c, x - 5, y, w + 10, h, fill);
  for (let u = 0; u < w; u += stone ? 31 : 12) {
    const d = y - Math.sin((u / w) * Math.PI) * 6;
    box(c, x + u, d, 2, h, stone ? '#685f56' : '#502f2c');
    box(c, x + u + 2, d, 2, h, stone ? '#e7d6b3' : '#e9ad67');
    if (stone) box(c, x + u, y + h * (u % 2 ? 0.42 : 0.58), 31, 2, '#6e655f');
    else for (const z of [-1, 1]) box(c, x + u + 4, y + h / 2 + z * h * 0.29, 3, 3, '#493031');
  }
  for (const v of [y + 3, y + h - 5]) {
    const unit = w / 6;
    for (let i = 0; i <= 6; i++) {
      const u = x + unit * i,
        top = v - Math.sin((i / 6) * Math.PI) * 6;
      box(c, u - 5, top - 16, 10, 26, stone ? '#7b695a' : '#5c3229');
      box(c, u - 4, top - 16, 5, 21, red ? '#ee7344' : stone ? '#b7b2a1' : '#bb7c3d');
      box(c, u - 6, top - 20, 12, 6, '#283e48');
      box(c, u - 5, top - 22, 10, 3, '#ffe491');
      if (i < 6) {
        const next = v - Math.sin(((i + 1) / 6) * Math.PI) * 6;
        line(c, u, top - 9, u + unit, next - 9, 7, '#523438');
        line(c, u, top - 12, u + unit, next - 12, 5, red ? '#e15128' : stone ? '#a69882' : '#b47237');
        line(c, u, top - 15, u + unit, next - 15, 2, '#ffde87');
      }
    }
  }
}
function canal(c, layout, rand) {
  const cuts = layout.landmarks.filter((b) => b.id.startsWith('terrain-water-')).sort((a, b) => a.y - b.y);
  for (let i = 0; i < cuts.length; i++) {
    const { x, y, w, h } = cuts[i],
      v = y - h / 2,
      u = x - w / 2;
    water(c, u, v, w, h, rand);
    for (const side of [-1, 1])
      for (let n = 0; n < h - 12; n += 18) {
        const offset = x + (side * w) / 2;
        stone(c, offset, v + n + 8, 15 + rand() * 7, rand);
        if (rand() < 0.38) leaves(c, offset + side * 7, v + n, 8 + rand() * 6, rand, tea);
      }
    if (i === 0) {
      // A three-step fall pours from the escarpment into the east canal.
      const bottom = v + 59;
      for (let j = 0; j < 3; j++) {
        const span = 90 + j * 13,
          top = 119 + 73 * j;
        box(c, x - span / 2, top, span, bottom - top, gradient(c, top, bottom, '#a6f1e7', '#4398ae', '#fbfff8'));
        for (let k = 0; k < 23; k++) {
          const px = x + (rand() - 0.5) * span;
          box(c, px, top, rand() * 6 + 2, 42 + rand() * 68, k % 2 ? '#ffffff7c' : '#307c9d43');
          oval(c, px, top - 3, rand() * 12 + 3, rand() * 5 + 3, '#e1fff4');
        }
        ledge(c, x, top, span, rand);
      }
      for (let j = 0; j < 68; j++)
        oval(c, x + (rand() - 0.5) * 142, bottom + rand() * 21, 4 + rand() * 14, 4 + rand() * 7, j % 2 ? '#def6f3a5' : '#eefffcad');
    }
    if (i < cuts.length - 1) {
      const next = cuts[i + 1];
      streamBridge(c, u, v + h, w, next.y - next.h / 2 - v - h, i);
    }
  }
}
function lotus(c, b, rand) {
  const x = b.x - b.w / 2,
    y = b.y - b.h / 2;
  water(c, x, y, b.w, b.h, rand);
  for (let i = 0; i < 54; i++) {
    const u = x + 14 + rand() * (b.w - 28),
      v = y + 8 + rand() * (b.h - 18);
    // Keep an open oval of water at the centre for the koi shoal.
    if (((u - b.x) / 123) ** 2 + ((v - b.y) / 58) ** 2 < 1) continue;
    oval(c, u + 1, v + 2, 14, 8, '#143c4b8c');
    oval(c, u, v, 12, 7, '#44783e');
    oval(c, u - 2, v - 2, 9, 5, '#8fb143');
    if (i % 5 === 0) {
      shape(c, [u, v, u - 10, v - 7, u - 4, v - 6, u, v - 14, u + 4, v - 6, u + 10, v - 7], '#ffe7e0', '#c56770');
      box(c, u - 2, v - 7, 4, 4, '#ffbd42');
    }
  }
  for (const v of [y, y + b.h]) for (let i = 0; i < b.w; i += 24) stone(c, x + i + 9, v + 6, 15 + rand() * 8, rand);
  for (const u of [x, x + b.w]) for (let i = 0; i < b.h; i += 16) stone(c, u, y + i + 5, 9 + rand() * 10, rand);
  island(c, x + 37, y + 57, 40, rand);
  island(c, x + b.w - 26, y + 142, 27, rand);
  for (const [u, v] of [
    [x + 22, y + 54],
    [x + 52, y + 61],
    [x + b.w - 26, y + 142]
  ])
    tree(c, u, v, 52, rand, cherry);
}

function heath(c, w, h, rand) {
  box(c, 0, 0, w, h, '#90a34c');
  const colors = ['#4a8250', '#639044', '#80a248', '#95af54', '#a4b758', '#aec362'];
  // Irregular moss fields and small clearings blend the urban core into
  // the wooded training areas. The turf remains walkable off-road.
  for (let y = 0; y < h; y += 12)
    for (let x = 0; x < w; x += 16) {
      const a =
        2.9 + Math.sin(0.007 * x - 0.005 * y) + Math.cos(0.016 * y + 0.002 * x) + 0.54 * Math.sin(0.024 * x + y * 0.035) + rand() * 0.31;
      const shade = colors[Math.max(0, Math.min(5, Math.floor(a)))];
      box(c, x, y, 16, 12, shade);
    }
  for (let i = 0; i < 8100; i++) {
    const x = rand() * w,
      y = rand() * h;
    box(c, x, y, 10 + rand() * 13, 4, '#5b7d3b5f');
    box(c, x + 2, y, 2, 7, '#d6d96f');
    box(c, x + 7, y - 4, 3, 7, '#3c723e');
    if (i % 8 === 0) box(c, x + 7, y - 4, 4, 4, i % 3 ? '#fff5b0' : '#ffb588');
  }
}

function lanes(c, paths, rand) {
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const paving = ['market', 'main', 'high-bridge', 'middle-bridge', 'ramp-4', 'ramp-3'];
  for (const [extra, tone] of [
    [16, '#55693699'],
    [8, '#a67f49'],
    [4, '#d29558'],
    [0, '#e3b678']
  ]) {
    for (const { points, width } of paths) {
      c.beginPath();
      c.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) c.lineTo(...points[i]);
      c.strokeStyle = tone;
      c.lineWidth = width + extra;
      c.stroke();
    }
  }
  for (const { points, width, id } of paths) {
    const paved = paving.includes(id);
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        dx = points[i][0] - x,
        dy = points[i][1] - y,
        len = Math.hypot(dx, dy),
        b = width * 0.5;
      c.save();
      c.translate(x, y);
      c.rotate(Math.atan2(dy, dx));
      for (let u = 0; u < len; u += 9) {
        const sign = rand() > 0.5 ? -1 : 1,
          v = (b + 1 + rand() * 5) * sign;
        box(c, u, v, 4 + rand() * 9, 3 + rand() * 3, '#83633672');
        box(c, u + 3, v + sign * 7, 6, 3, '#b1c05f93');
        box(c, u, rand() * width - b, 5 + rand() * 10, 3, '#bb7f4952');
        box(c, u + 4, rand() * width - b, 3 + rand() * 5, 2, '#ffe2a650');
      }
      for (const s of [-1, 1]) {
        if (paved) {
          for (let u = 6; u < len - 28; u += 26) {
            const v = (b - 7) * s;
            box(c, u, v - 5, 24, 11, '#9b7955');
            box(c, u + 2, v - 5, 21, 8, rand() > 0.5 ? '#c3ac86' : '#d6bb92');
            box(c, u + 2, v - 6, 21, 2, '#f3d9aa');
          }
        } else {
          for (let u = 10; u < len - 24; u += 16 + rand() * 12) {
            const v = (b - 7) * s;
            box(c, u, v, rand() * 7 + 4, 4, '#a4764b8a');
            box(c, u, v - 1, 4, 2, '#ffda98');
          }
        }
      }
      if (paved && len > 60) {
        for (let u = 15; u < len - 30; u += 32) {
          const v = rand() * 4 - 2;
          const long = 28 + rand() * 2;
          box(c, u, v - 12, long, 26, '#ab865a');
          box(c, u, v - 12, long, 22, rand() < 0.52 ? '#d5b888' : '#cfad7f');
          box(c, u, v - 12, long - 4, 2, '#ead3ae');
        }
      }
      c.restore();
    }
  }
  c.restore();
}

function grove(c, b, rand) {
  const { x, y, w, h, id } = b;
  const left = x - w / 2,
    bottom = y + h / 2;
  const palette = id === 'terrain-maple' ? maple : ['terrain-sakura', 'terrain-twin', 'terrain-south'].includes(id) ? cherry : cedar;
  oval(c, x + 3, y + 5, w * 0.66, h * 0.56, '#384a305f');
  for (let i = 0; i < 24; i++) {
    const a = (TAU * i) / 24;
    const u = x + w * 0.49 * Math.cos(a),
      v = y + h * 0.5 * Math.sin(a);
    stone(c, u, v, 6 + rand() * 6, rand);
    if (i % 3 === 0) leaves(c, u, v - 6, 9, rand, tea);
  }
  if (id === 'terrain-bamboo') {
    for (let j = 20; j < h; j += 35)
      for (let i = 7; i < w; i += 16) {
        const u = left + i,
          v = bottom - h + j,
          top = v - 64 - rand() * 64;
        box(c, u, v - 5, 8, 7, '#424b2a');
        box(c, u, top, 9, v - top - 3, '#225543');
        box(c, u, top, 5, v - top - 3, '#a5c43f');
        for (let z = top; z < v; z += 21) box(c, u - 1, z, 11, 3, '#4e7737');
        leaves(c, u + 3, top, 11 + rand() * 15, rand, cedar);
      }
  } else if (id === 'terrain-tea') {
    for (let j = 19; j < h; j += 35) for (let i = 6; i < w; i += 18) leaves(c, left + i, bottom - h + j, 16, rand, tea);
  } else {
    for (let j = 0; j < h; j += 73)
      for (let i = 0; i < w; i += 80) {
        const u = left + ((i + 40) * w) / (80 * Math.ceil(w / 80));
        const v = bottom - h + ((j + 55) * h) / (73 * Math.ceil(h / 73));
        leaves(c, u + 11, v, 15, rand, id === 'terrain-azalea' ? cherry : tea);
        tree(c, u, v, 35 + rand() * 14, rand, palette);
      }
    if (palette === cherry || palette === maple)
      for (let j = 0; j < 68; j++) {
        const a = rand() * TAU,
          d = rand() * 85;
        box(c, x + d * Math.cos(a), bottom + d * 0.52 * Math.sin(a), 5, 3, palette[(j % 3) + 3]);
      }
  }
}

function plaza(c, x, y, rand) {
  c.save();
  c.translate(x, y);
  c.scale(1, 0.74);
  oval(c, 2, 4, 110, 110, '#74562d82');
  oval(c, 0, 0, 109, 109, '#935837');
  for (let i = 0; i < 24; i++) {
    c.rotate(TAU / 24);
    shape(c, [1, -106, 26, -103, 21, -86, 1, -89], i % 3 ? '#ddb984' : '#f1cd99');
    line(c, 2, -105, 24, -102, 3, '#ffeaba');
  }
  oval(c, 0, 0, 86, 86, '#e1b076');
  oval(c, 0, 0, 79, 79, '#c67e53');
  oval(c, 0, 0, 75, 75, '#eec78f');
  for (let i = 0; i < 5; i++) {
    c.rotate(TAU / 5);
    shape(c, [0, -17, -18, -42, -14, -62, 0, -52, 14, -62, 18, -42], '#d39362', '#aa6649', 3);
    shape(c, [0, -17, -18, -42, -13, -57, -11, -42, 0, -27], '#ffe1a3');
    line(c, 0, -27, 0, -43, 3, '#ad6246');
  }
  oval(c, 0, 0, 13, 13, '#b67b50');
  oval(c, 0, -1, 9, 9, '#ffde98');
  for (let j = 0; j < 120; j++) {
    const a = rand() * TAU,
      d = rand() * 103;
    box(c, d * Math.cos(a), d * Math.sin(a), 3 + rand() * 5, 3, j % 2 ? '#eecc9f75' : '#7b573a33');
  }
  c.restore();
}

function garland(c, x, y, w) {
  const n = Math.floor(w / 44);
  const curve = (i) => y + Math.sin((Math.PI * i) / n) * 25;
  for (let i = 1; i <= n; i++) {
    const u = x + (w * i) / n,
      v = curve(i);
    line(c, u - w / n, curve(i - 1), u, v, 2, '#432f2b');
    if (i === n) continue;
    line(c, u, v, u, v + 20, 3, '#462d30');
    box(c, u - 6, v + 5, 12, 24, '#402934');
    oval(c, u, v + 17, 10, 10, '#7f302e');
    oval(c, u - 1, v + 16, 8, 9, i % 2 ? '#e3522c' : '#f6ba62');
    box(c, u - 5, v + 10, 5, 11, i % 2 ? '#ff9b43' : '#fff6bb');
    for (let d = 0; d < 3; d++) box(c, u - 8, v + 11 + 5 * d, 16, 1, '#812c2866');
    box(c, u - 2, v + 28, 4, 5, '#c33820');
  }
}

function decorate(c, district, layout) {
  const { worldW: w, worldH: h } = district,
    rand = stream(117);
  heath(c, w, h, rand);
  c.save();
  c.translate(0, FOOT);
  lanes(c, layout.paths, rand);
  plaza(c, 820, 760, rand);
  for (const [x, y, width] of [
    [469, 687, 72],
    [639, 685, 84],
    [864, 683, 64],
    [446, 981, 64],
    [598, 985, 88],
    [1091, 1002, 42],
    [1236, 1002, 61],
    [1541, 618, 55],
    [2205, 783, 76],
    [2439, 779, 61],
    [2464, 1321, 86],
    [816, 1560, 78],
    [1186, 1553, 66],
    [672, 1651, 32],
    [209, 698, 65],
    [234, 1024, 84],
    [2226, 1009, 144],
    [2462, 350, 55],
    [2654, 335, 91]
  ])
    verge(c, x, y, width, rand);
  outskirts(c, w, h, rand);
  skyline(c, layout, w, rand);
  canal(c, layout, rand);
  for (const b of layout.landmarks) {
    if (b.id === 'terrain-pond') lotus(c, b, rand);
    else if (b.id.startsWith('terrain-') && !/^terrain-(water-|rock|ridge|horizon)/.test(b.id)) grove(c, b, rand);
  }
  // Shops shelter small gardens along the verge.
  for (const [x, y, r, palette] of [
    [455, 932, 33, cedar],
    [689, 937, 32, maple],
    [1068, 933, 42, cherry],
    [1310, 918, 34, cedar],
    [2213, 721, 38, maple],
    [1408, 497, 32, cedar]
  ])
    tree(c, x, y, r, rand, palette);
  garland(c, 493, 505, 205);
  garland(c, 933, 504, 307);
  garland(c, 697, 889, 368);
  garland(c, 2180, 752, 327);
  c.restore();
}

export function drawLeafGround(ctx, district, layout) {
  const canvas = ctx.canvas?.ownerDocument?.createElement('canvas');
  if (!canvas) return decorate(ctx, district, layout);
  canvas.width = Math.ceil(district.worldW / 2);
  canvas.height = Math.ceil(district.worldH / 2);
  const brush = canvas.getContext('2d');
  if (!brush) return decorate(ctx, district, layout);
  brush.scale(0.5, 0.5);
  decorate(brush, district, layout);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(canvas, 0, 0, canvas.width * 2, canvas.height * 2);
  ctx.restore();
}

function koi(c, b, t) {
  for (let i = 0; i < 4; i++) {
    const a = t * (0.22 + i * 0.021) + i * 1.63;
    const dx = Math.cos(a),
      dy = Math.sin(a);
    const length = 76 + i * 6,
      reach = 21 + i * 4;
    c.save();
    c.translate(b.x + dx * length, b.y + dy * reach);
    c.rotate(Math.atan2(dx * reach, -dy * length));
    const tail = Math.sin(t * 5 + i) * 3;
    oval(c, 0, 4, 11, 5, '#153f456b');
    shape(c, [-6, 0, -15, tail - 5, -14, tail + 5], '#ffd27b');
    oval(c, 0, 0, 9, 4, '#fff1c8');
    oval(c, 4, -1, 5, 3, i % 2 ? '#e76a32' : '#ef9938');
    box(c, -5, -3, 4, 3, '#c4442e');
    box(c, 5, -2, 2, 2, '#633432');
    c.restore();
  }
}

export function drawLeafAir(ctx, district, layout, time = 0, { reducedMotion = false } = {}) {
  const t = reducedMotion ? 0 : time;
  ctx.save();
  ctx.translate(0, FOOT);
  for (let i = 0; i < 48; i++) {
    const x = 2025 + Math.cos(i * 16.36) * 41;
    const y = 119 + ((i * 18 + t * 109) % 238);
    box(ctx, x, y, 3, 11 + (i % 6), '#efffff91');
    oval(ctx, x * 1.001, 367 + Math.sin(i + t * 2) * 9, 5 + (i % 6), 4, '#e3fffbb0');
  }
  for (const b of layout.landmarks)
    if (b.id.startsWith('terrain-water-') || b.id === 'terrain-pond') {
      if (b.id === 'terrain-pond') koi(ctx, b, t);
      for (let j = 0; j < 11; j++) {
        const x = b.x + Math.sin(j * 883 + t * 0.4) * (b.w * 0.44 - 16),
          y = b.y + Math.cos(j * 16 + t * 0.31) * b.h * 0.44;
        box(ctx, x, y, 6 + Math.sin(t * 2 + j) * 4, 2, '#e2ffffbe');
      }
    }
  for (let i = 0; i < 186; i++) {
    const x = ((i * 313.53 + t * 22) % district.worldW) + Math.sin(t * 1.5 + i) * 9;
    const y = ((i * i * 11.54 + t * 15) % district.worldH) + Math.cos(t + i) * 8;
    box(ctx, x, y, 5, 3, i % 4 ? '#ffe9decb' : '#b0c954');
    box(ctx, x + 3, y + Math.sin(t * 3 + i) * 3, 3, 2, i % 4 ? '#ffafbd' : '#6a933c');
  }
  ctx.restore();
}
