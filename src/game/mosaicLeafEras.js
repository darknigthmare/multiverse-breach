// Three different city surfaces on the same street network. Anything outside
// a solid footprint is flush with the road, or a shadow/reflection.
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const rain = 'Naruto Shippuden';
const arena = 'Boruto: Naruto Next Generations';
const scars = 'Boruto: Two Blue Vortex';
const TAU = Math.PI * 2;
const { sin, cos } = Math;
function box(c, x, y, w, h, tone) {
  c.fillStyle = tone;
  c.fillRect(Math.floor(x), Math.floor(y), w, h);
}
function oval(c, x, y, w, h, tone, rim, width = 1) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, TAU);
  if (tone) {
    c.fillStyle = tone;
    c.fill();
  }
  if (rim) {
    c.strokeStyle = rim;
    c.lineWidth = width;
    c.stroke();
  }
}
function polygon(c, points, tone) {
  c.beginPath();
  for (const [x, y] of points) c.lineTo(x, y);
  c.closePath();
  c.fillStyle = tone;
  c.fill();
}
function halo(c, x, y, r, tone) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, tone);
  g.addColorStop(1, tone.slice(0, 7) + '00');
  box(c, x - r, y - r, r * 2, r * 2, g);
}

// Junctions are left open. Details run only between intersections, in the
// last few pixels of a lane, with brackets set into the pavement.
function verges(c, layout, draw, openJunctions = false) {
  for (const { points, width, id } of layout.paths) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [x, y] = points[i],
        d = Math.hypot(x - a, y - b);
      if (d < 155) continue;
      c.save();
      c.translate(a, b);
      c.rotate(Math.atan2(y - b, x - a));
      c.translate(46, -width / 2 + 1);
      if (openJunctions) {
        // Leave the curb unobstructed at every approach to a side street.
        const dx = (x - a) / d,
          dy = (y - b) / d;
        const cuts = [];
        for (const other of layout.paths) {
          if (other.id === id) continue;
          for (const [px, py] of other.points) {
            if (Math.abs((px - a) * dy - (py - b) * dx) > width / 2 + 5) continue;
            const along = (px - a) * dx + (py - b) * dy - 46;
            cuts.push([along - other.width / 2, along + other.width / 2]);
          }
        }
        let start = 0;
        for (const [end, next] of [...cuts.sort((p, q) => p[0] - q[0]), [d - 92, d]]) {
          const len = Math.min(d - 92, end) - start;
          if (len > 44) {
            c.save();
            c.translate(start, 0);
            draw(c, len, id);
            c.restore();
          }
          start = Math.max(start, next);
        }
      } else draw(c, d - 92, id);
      c.restore();
    }
  }
}

function pipes(c, len, id) {
  const copper = id === 'gallery' || id === 'outer-terrace' || id.startsWith('ramp-');
  box(c, 0, -9, len, 18, '#0b172b');
  box(c, 0, -7, len, 13, copper ? '#743d32' : '#224456');
  box(c, 0, -6, len, 9, copper ? '#bf7148' : '#447a87');
  box(c, 0, -5, len, 2, copper ? '#ffd998' : '#a2d0cb');
  box(c, 0, 3, len, 2, '#19223687');
  for (let x = 2; x < len - 6; x += 54) {
    box(c, x, -9, 10, 18, '#101d2f');
    box(c, x + 1, -9, 6, 16, '#637180');
    box(c, x + 1, -7, 6, 4, '#a4b9b7');
    box(c, x + 2, 3, 4, 3, '#334653');
  }
  for (const x of [3, len - 5]) {
    box(c, x - 4, -10, 8, 20, '#657c88');
    box(c, x - 4, -8, 8, 3, '#9cc8ce');
    box(c, x - 4, 2, 8, 7, '#213d55');
  }
  if (len < 190) return;
  for (let k = 112; k < len - 46; k += 288) {
    // Recessed shut-off wheels seen through round inspection covers.
    oval(c, k, 0, 20, 16, '#344e5b', '#12172a', 3);
    oval(c, k, -1, 16, 12, '#0e2634', '#819396', 2);
    oval(c, k, -1, 11, 8, null, '#d2653f', 3);
    box(c, k - 12, -2, 24, 3, '#fc9858');
    box(c, k - 2, -10, 4, 18, '#d45b34');
    box(c, k - 3, -4, 6, 6, '#ffcb78');
  }
}

// Fan-shaped tile bands radiating from a sand circle. Pale radial gaps
// serve as entrances by preserving the broad axis of the street.
function tribune(c, x, y, offset) {
  c.save();
  c.translate(x, y);
  c.scale(1, 0.69);
  c.rotate(offset);
  for (let i = 0; i < 32; i++) {
    c.rotate(TAU / 32);
    if (i % 8 === 0) continue;
    for (let j = 0; j < 3; j++) {
      const v = 112 + 14 * j;
      const r = 9 + j;
      const shade = i % 8 === 1 || i % 8 === 7;
      const fill = shade ? '#c36549' : j === 1 ? '#588cab' : '#396883';
      polygon(
        c,
        [
          [-r, v],
          [r, v],
          [r + 1, v + 12],
          [-r - 1, v + 12]
        ],
        '#192f4c'
      );
      box(c, -r, v, 2 * r, 9, fill);
      box(c, -r, v, 2 * r, 2, shade ? '#ffd18d' : '#83dbe8');
      box(c, -r + 4, v + 5, 3, 2, '#b4d2d7');
    }
  }
  c.restore();
}

// Puddle reflections of a staggered industrial skyline. Short horizontal
// dashes and the tapered outlines keep the reflection below the road level.
function reflection(c, x, y, r) {
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  c.beginPath();
  c.ellipse(0, 0, 81, 39, 0, 0, TAU);
  c.clip();
  box(c, -81, -39, 162, 78, '#31526975');
  for (let i = -3; i < 4; i++) {
    const h = 21 + Math.abs(cos(i * 16.8)) * 42,
      u = 21 * i;
    box(c, u - 9, -34, 19, h, '#142d44ae');
    box(c, u - 7, -34, 3, h, '#5f9cb975');
    box(c, u, -36 + h, 2, 12, '#143246e0');
    for (let j = 0; j < h - 9; j += 8) {
      box(c, u - 2, j - 30, 4, 3, i % 2 ? '#9edae68a' : '#e6aa7180');
    }
  }
  for (let i = 0; i < 21; i++) box(c, 64 * sin(i * 10) - 11, i * 4 - 37, 33 + 12 * cos(i * 7), 2, i % 2 ? '#133045' : '#64b5c452');
  c.restore();
}

// A signed lane has rippled pavement, splinters and pale fresh fractures
// around its deepest ink. Gaps follow different branches on either side.
function fracture(c, x, y, rotation, d) {
  c.save();
  c.translate(x, y);
  c.rotate(rotation);
  for (let j = 0; j < 8; j++) {
    const u = d * (0.37 * cos(j * 15.3)),
      v = j % 2 ? 34 : -34,
      dir = j % 2 ? 1 : -1;
    const px = u + sin(j * 3.58) * 35,
      py = v + (12 + j * 4) * dir;
    polygon(
      c,
      [
        [u, v],
        [px, py],
        [px - j * 2, py + dir * 6],
        [px + j * 0.6, py + dir * 3],
        [u + 3, v]
      ],
      '#1b192a96'
    );
    polygon(
      c,
      [
        [u + 6, v],
        [px + j * 0.6, py + dir * 3],
        [u + 5, v + dir]
      ],
      '#c4a4b5a6'
    );
    box(c, px - 9, py + 6, 3 + (j % 3), 4, '#191a2d87');
    box(c, px - 9, py + 5, 3 + (j % 3), 1, '#d7c7ba76');
  }
  c.restore();
}

function ame(c, w, h, layout) {
  box(c, 0, -FOOT, w, h, '#092c45a6');
  for (const [x, y, r] of [
    [506, 596, 0.74],
    [941, 565, 1.15],
    [1086, 892, 0.68],
    [261, 993, 0.89],
    [1625, 305, 1],
    [2126, 705, 0.8],
    [2265, 1580, 1.32],
    [1335, 1064, 0.9],
    [800, 1430, 0.72]
  ])
    reflection(c, x, y, r);
  c.save();
  c.globalAlpha = 0.78;
  verges(c, layout, pipes, true);
  c.restore();
  for (let i = 0; i < 176; i++) {
    const x = (i * 449) % w,
      y = (i * i * 11.37) % h;
    const hue = i % 3 ? '#5ea7b8' : '#ec965d';
    oval(c, x, y, 21 + (i % 43), 7 + (i % 9), '#73b5cf1c');
    for (let j = 0; j < 7; j++) box(c, x - 12 + sin(i * j) * 11, y + j * 3 - 9, 11 + cos(i + j) * 7, 2, hue + '4a');
  }
  for (const { x, y, w: width, h: height, kind } of layout.landmarks) {
    if (kind === 'gate') continue;
    const floor = y + height / 2;
    // Rain glimmers under the drains that emerge along the two sides.
    for (const side of [-1, 1]) {
      const u = x + side * (width / 2 - 7);
      box(c, u - 10, floor - 12, 20, 24, '#1b2b3d');
      box(c, u - 8, floor - 11, 16, 20, '#487187');
      for (let i = -6; i < 7; i += 4) box(c, u + i, floor - 8, 2, 14, '#203049');
      halo(c, u, floor + 31, 72, side === 1 ? '#5dc5e24a' : '#fa8e4a36');
      for (let i = 0; i < 17; i++)
        box(c, u - 6 + 8 * cos(i * 21), floor + 15 + 3 * i, 13 + 6 * sin(i * 8), 2, side === 1 ? '#8feaf474' : '#ffb17068');
    }
  }
  // The central plate is a storm-water filter with four parallel slits.
  oval(c, 820, 760, 72, 47, '#132738', '#143041', 4);
  oval(c, 820, 758, 67, 43, '#325269', '#889ba7', 3);
  oval(c, 820, 758, 59, 38, '#123545', '#678595', 2);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    oval(c, 820 + 63 * cos(a), 758 + 40 * sin(a), 2.5, 2, '#a2bfc5');
  }
  for (let x = 791; x < 856; x += 19) {
    box(c, x - 5, 736, 12, 44, '#122333');
    box(c, x - 3, 736, 8, 43, '#4e808c');
    box(c, x - 3, 736, 2, 42, '#afd6dc');
  }
}

function downpour(c, w, h, t) {
  // The native noir layer already carries rain. Windblown drops leave
  // expanding ripples on the wet surface even beyond the lit buildings.
  for (let i = 0; i < 188; i++) {
    const p = (i * 0.397 + t * 0.83) % 1;
    const x = (i * 449) % w,
      y = (i * i * 11.37) % h;
    c.globalAlpha = 0.72 * (1 - p);
    oval(c, x, y, 2 + 14 * p, 1 + 6 * p, null, '#abdef0', 1.5);
    if (p < 0.2) box(c, x + 3, y - p * 23, 2, 4, '#cdf4ff');
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 118; i++) {
    const x = (i * 1111 + t * 172) % w,
      y = (i * 597 + t * 796) % h;
    polygon(
      c,
      [
        [x, y],
        [x + 2, y],
        [x + 7, y + 28]
      ],
      '#b9efff82'
    );
  }
}

// These are tram rails embedded into wide ceramic avenues. A dark track
// bed and closely spaced sleepers distinguish them from curb decoration.
const tracks = new Set(['plaza', 'quays', 'outer-terrace', 'outer-crown', 'outer-market-road', 'outer-jetty', 'outer-procession']);
function tram(c, len, id) {
  if (!tracks.has(id)) return;
  c.translate(0, 11);
  box(c, 0, -15, len, 30, '#25334f');
  for (let i = 0; i < len - 7; i += 18) {
    box(c, i, -14, 8, 28, '#556986');
    box(c, i + 1, -14, 2, 28, '#7186a1');
  }
  for (const v of [-10, 10]) {
    box(c, 0, v - 3, len, 6, '#102941');
    box(c, 0, v - 3, len, 4, '#bdd6d7');
    box(c, 0, v - 3, len, 1, '#edffff');
    for (let i = 2; i < len; i += 18) box(c, i, v - 2, 3, 3, '#667989');
  }
  for (let x = 8; x < len - 16; x += 24) box(c, x, 17, 14, 3, '#f8c45b');
}
function sand(c, x, y, r) {
  c.save();
  c.translate(x, y);
  c.scale(r / 120, r / 174);
  for (const [size, tone] of [
    [121, '#243b59'],
    [117, '#f7d999'],
    [113, '#bb5a37'],
    [108, '#e89e58'],
    [102, '#edc683']
  ])
    oval(c, 0, 0, size, size, tone);
  for (let i = 0; i < 290; i++) {
    const a = i * 24.91,
      d = 100 * Math.sqrt((i * 0.726) % 1);
    box(c, d * cos(a), d * sin(a), 2 + (i % 4), 2, i % 3 ? '#9a58383d' : '#fff6bb87');
  }
  oval(c, 0, 0, 83, 83, null, '#fff0c1', 4);
  oval(c, 0, 0, 45, 45, null, '#cf8c57', 3);
  for (let j = 0; j < 8; j++) {
    c.rotate(TAU / 8);
    box(c, -3, -111, 6, 23, '#fff1c8');
    polygon(
      c,
      [
        [-8, -67],
        [0, -76],
        [8, -67],
        [0, -55]
      ],
      j % 2 ? '#cf754d' : '#fff2cd'
    );
  }
  for (const side of [-1, 1]) {
    box(c, side * 27 - 3, -21, 6, 42, '#e9824c');
    box(c, side * 27 - 3, -21, 3, 42, '#fff2cc');
  }
  c.restore();
}
function modern(c, w, h, layout) {
  box(c, 0, -FOOT, w, h, '#6dcff91c');
  // Tapered shadows of the rebuilt village's inhabited towers fall
  // southeast from existing footprints. Narrow aerials crown the tips.
  for (const b of layout.landmarks) {
    if (b.kind === 'gate') continue;
    const { x, y, w: width, h: height } = b;
    const top = y + height / 2,
      z = width * 0.48;
    polygon(
      c,
      [
        [x - z, top],
        [x + z, top],
        [x + z + 44, top + 54],
        [x + z * 0.55 + 44, top + 71],
        [x + 44, top + 79],
        [x - z + 44, top + 60]
      ],
      '#1227504d'
    );
    polygon(
      c,
      [
        [x + 59, top + 66],
        [x + 64, top + 66],
        [x + 89, top + 99],
        [x + 86, top + 99]
      ],
      '#12275059'
    );
    box(c, x - z, top + 4, z * 2, 4, '#50cbd284');
    for (let i = -z; i < z; i += 24) box(c, x + i, top + 6, 10, 3, '#f8fcd5');
  }
  verges(c, layout, tram);
  tribune(c, 820, 760, -TAU / 32);
  sand(c, 820, 760, 104);
  sand(c, 2363, 812, 70);
  sand(c, 1180, 1164, 62);
  for (let x = 234; x < 1720; x += 111) {
    if (Math.abs(x - 820) < 175) continue;
    for (const side of [-1, 1]) {
      const u = x + side * 9;
      polygon(
        c,
        [
          [u - 9, 767],
          [u, 757],
          [u + 9, 767],
          [u, 765]
        ],
        '#ffda83'
      );
    }
  }
}
function trainShadow(c, layout, t) {
  // Only a passing shadow from the elevated service and the signal lights
  // move over the plaza. The entire surface stays available to pedestrians.
  for (const lane of layout.paths) {
    if (!tracks.has(lane.id)) continue;
    const [x, y] = lane.points[0],
      [u, v] = lane.points.at(-1);
    if (y !== v || u - x < 500) continue;
    const py = y - lane.width / 2 + 12;
    const px = x + ((t * 160 + y * 9) % (u - x + 436)) - 365;
    c.save();
    c.beginPath();
    c.rect(x + 46, py - 26, u - x - 92, 65);
    c.clip();
    for (let i = 0; i < 3; i++) {
      const left = px + i * 100;
      box(c, left, py - 16, 95, 34, '#0e224156');
      for (let k = 3; k < 91; k += 15) box(c, left + k, py + 5, 9, 10, '#b8e4ff39');
      box(c, left + 13, py - 22, 32, 6, '#102c464a');
    }
    halo(c, px + 300, py + 1, 36, '#fff7ad63');
    c.restore();
  }
}

// Curved black marks are enamel-like stains. Rings catch the light but
// nothing projects above the floor, even where the marks cross a street.
const rents = [
  [541, 721, -0.72, 160],
  [1052, 737, 0.66, 203],
  [816, 616, -0.44, 91],
  [322, 364, -0.39, 124],
  [1268, 297, 0.52, 157],
  [1625, 851, -0.89, 163],
  [858, 1041, -0.28, 176],
  [2216, 397, 0.92, 192],
  [2692, 740, -0.49, 161],
  [2277, 1159, -0.31, 211],
  [441, 1328, -0.52, 196],
  [1530, 1534, 0.48, 169],
  [2424, 1590, 0.42, 167],
  [996, 1427, -1.2, 110]
];
function claw(c, x, y, angle, d) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  const k = d / 160;
  c.scale(k, k);
  for (const j of [-1, 0, 1]) {
    c.save();
    c.translate(j * 6, 0);
    c.rotate(j * 0.077);
    const v = j * 32;
    polygon(
      c,
      [
        [-106, v + 23],
        [-57, v],
        [42, v - 8],
        [100, v - 25],
        [48, v + 1],
        [18, v + 9],
        [-41, v + 8]
      ],
      '#161323'
    );
    polygon(
      c,
      [
        [-97, v + 19],
        [-52, v - 3],
        [41, v - 11],
        [88, v - 19],
        [31, v - 6],
        [-46, v + 1]
      ],
      '#453d5b'
    );
    polygon(
      c,
      [
        [-111, v + 25],
        [-57, v + 8],
        [22, v + 6],
        [9, v + 10],
        [-58, v + 11]
      ],
      '#a98196'
    );
    polygon(
      c,
      [
        [-44, v + 4],
        [29, v],
        [2, v + 5]
      ],
      '#436188'
    );
    for (let i = -2; i < 3; i++) {
      const u = i * 19 + 5 * j,
        b = v + 2 - u * 0.098;
      oval(c, u, b, 4, 4, '#161225', '#9b96a0', 1.6);
      box(c, u - 2, b - 2, 2, 2, '#cfdbd7');
    }
    c.restore();
  }
  c.restore();
}
function marked(c, w, h) {
  box(c, 0, -FOOT, w, h, '#272b5472');
  for (let i = 0; i < 148; i++) {
    const x = (i * 1139) % w,
      y = (i * i * 4.85) % h;
    polygon(
      c,
      [
        [x, y],
        [x + 33, y - 11],
        [x + 55, y - 7],
        [x + 77, y - 21],
        [x + 54, y - 4],
        [x + 33, y - 7]
      ],
      '#1b1a2e78'
    );
    box(c, x + 20, y + 4, 10, 3, '#ccac995e');
  }
  sand(c, 820, 760, 93);
  oval(c, 820, 760, 94, 66, '#31314579');
  for (const item of rents) {
    fracture(c, ...item);
    claw(c, ...item);
  }
  claw(c, 815, 754, -0.66, 110);
}

function vortex(c, t) {
  for (const [x, y, a, d] of rents) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    for (let i = 0; i < 7; i++) {
      const u = d * (((i * 0.493 + t * 0.28) % 1) - 0.5);
      const v = d * ((i % 3) - 1) * 0.2 - u * 0.095;
      const color = i % 3 ? '#69c2fe' : '#ff77a5';
      box(c, u, v, 8, 2, color + 'b4');
      box(c, u + 3, v - 8 - 7 * sin(i + t), 3, 3, color + 'cf');
    }
    c.restore();
  }
}

export function drawLeafEraFloor(ctx, district, layout) {
  const { universe, worldW: w, worldH: h } = district;
  if (universe !== rain && universe !== arena && universe !== scars) return;
  ctx.save();
  ctx.translate(0, FOOT);
  if (universe === rain) ame(ctx, w, h, layout);
  else if (universe === arena) modern(ctx, w, h, layout);
  else marked(ctx, w, h);
  ctx.restore();
}

export function drawLeafEraAir(ctx, district, layout, time = 0, { reducedMotion = false } = {}) {
  const { universe, worldW: w, worldH: h } = district;
  if (universe !== rain && universe !== arena && universe !== scars) return;
  const t = reducedMotion ? 0 : time;
  ctx.save();
  ctx.translate(0, FOOT);
  if (universe === rain) downpour(ctx, w, h, t);
  else if (universe === arena) trainShadow(ctx, layout, t);
  else vortex(ctx, t);
  ctx.restore();
}
