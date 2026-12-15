// Original top-down outpost, painted at world scale. The landing deck and
// catwalks share the same centre lines and cut-outs as the walking simulation.
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const TAU = Math.PI * 2;
const rect = (c, x, y, w, h, color) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
function polygon(c, points, fill, edge, weight = 1) {
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (edge) {
    c.strokeStyle = edge;
    c.lineWidth = weight;
    c.stroke();
  }
}
function bevel(c, x, y, w, h, cut, fill, edge, weight) {
  polygon(
    c,
    [x + cut, y, x + w - cut, y, x + w, y + cut, x + w, y + h - cut, x + w - cut, y + h, x + cut, y + h, x, y + h - cut, x, y + cut],
    fill,
    edge,
    weight
  );
}
function ramp(c, y1, y2, ...colors) {
  const gradient = c.createLinearGradient(0, y1, 0, y2);
  colors.forEach((v, i) => gradient.addColorStop(i / (colors.length - 1), v));
  return gradient;
}
function bloom(c, x, y, r, color) {
  const light = c.createRadialGradient(x, y, 0, x, y, r);
  light.addColorStop(0, color);
  light.addColorStop(1, color.slice(0, 7) + '00');
  rect(c, x - r, y - r, 2 * r, 2 * r, light);
}
function stream(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function fir(c, x, y, height, rand) {
  const step = Math.max(2, Math.round(height / 26));
  rect(c, x - step, y - height, step * 2, height, '#283436');
  for (let row = 11; row > 0; row--) {
    const top = y + (0.064 * row - 1) * height;
    const radius = height * (0.028 + 0.017 * row);
    const dx = (rand() - 0.5) * step * 2;
    const light = row > 7 ? '#467453' : row > 4 ? '#749445' : '#9eb651';
    for (let i = 0; i < 5; i++) {
      const w = Math.ceil(((i + 1) * radius) / 5),
        sy = top + i * step;
      rect(c, x - w + dx, sy, 2 * w, step + 1, i < 3 ? '#21544b' : '#113c40');
      rect(c, x - w + dx, sy, w * (0.45 + rand() * 0.45), step + 1, i < 3 ? light : '#457e50');
      if (i === 4) rect(c, x - w + dx, sy, step * 1.5, 2, '#90a549');
    }
  }
}

function mountain(c, w, h, rand, z) {
  const snow = ['#d7f0ed', '#abdddf', '#8abbbf'][z];
  const lit = ['#87c6db', '#508ba1', '#315877'][z];
  const dark = ['#689ec2', '#346782', '#214561'][z];
  const base = h * (0.74 + 0.09 * z),
    size = Math.min(w * 0.33, h * 0.9);
  for (let i = -1; i <= Math.ceil(w / size); i++) {
    const x = i * size + rand() * size * 0.7;
    const y = base - h * ((0.28 - z * 0.062) * rand() + 0.17 - z * 0.034);
    const dx = size * (0.35 + rand() * 0.5),
      mid = (base + y) / 2;
    polygon(c, [x - dx, base, x - dx * 0.32, mid, x - dx * 0.21, mid, x, y, x + dx * 0.33, mid - 3, x + dx * 0.48, mid, x + dx, base], lit);
    polygon(c, [x, y, x + dx * 0.33, mid - 3, x + dx * 0.48, mid, x + dx, base, x + dx * 0.27, base, x, mid, x + dx * 0.08, mid + 4], dark);
    if (z < 2)
      polygon(
        c,
        [x, y, x + dx * 0.23, y + (mid - y) * 0.77, x + dx * 0.04, y + 4, x + dx * 0.04, mid, x - dx * 0.06, y + 6, x - dx * 0.19, mid],
        snow
      );
    rect(c, x - dx, base - 1, dx * 2, h - base + 3, lit);
  }
}

// A view across the valley, with the inhabited face narrowing towards
// the far shore. Atmospheric layers sit at different depths along the curve.
function horizon(c, w, h, rand) {
  rect(c, 0, 0, w, h, ramp(c, 0, h * 0.74, '#2464a2', '#56afdb', '#afebf0', '#ffe2ac'));
  const sx = w * (w > 800 ? 0.577 : 0.72),
    sy = h * 0.41;
  bloom(c, sx, sy, h * 0.68, '#ffe9b284');
  c.beginPath();
  c.arc(sx, sy, h * 0.19, 0, TAU);
  c.fillStyle = ramp(c, sy - 0.19 * h, sy + 0.2 * h, '#fcfff0e8', '#fbecc117');
  c.fill();
  // Sloped terraces and sunlit clouds on the inside of the ring.
  let last;
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const y = h * (0.75 - 0.91 * t);
    const x = w > 800 ? w * (0.39 + 0.024 * t + 0.113 * t * t) : w * (0.22 + 0.042 * t + 0.31 * t * t);
    const width = Math.min(w, h * 3.8) * (0.022 + 0.16 * t);
    if (last) {
      const quad = (l, r, color) =>
        polygon(c, [last.x + last.width * l, last.y + 1, last.x + last.width * r, last.y + 1, x + width * r, y, x + width * l, y], color);
      quad(-0.62, 0.52, ramp(c, 0, h * 0.7, '#184974', '#83d4e5', '#dfecda'));
      quad(-0.62, -0.51, i % 8 < 2 ? '#f5ffffa0' : '#669ac4');
      quad(0.43, 0.5, '#cfffff');
      if (i % 9 === 1) quad(-0.5, 0.43, '#bfdeddbb');
      const ridge = Math.sin(i * 0.27) * 0.19;
      quad(ridge - 0.24 + rand() * 0.14, ridge + 0.09 + rand() * 0.09, i % 4 === 0 ? '#99bba8' : '#74aeb4');
    }
    last = { x, y, width };
  }
  for (let i = 0; i < 16; i++) {
    const x = rand() * w,
      y = (0.06 + rand() * 0.52) * h,
      span = (0.01 + rand() * 0.14) * w;
    for (let n = 0; n < 10; n++) {
      const v = n / 10;
      rect(c, x + span * v, y - Math.sin(v * Math.PI) * rand() * h * 0.04, span * rand() + 3, 1 + rand() * 2, '#fcfff799');
    }
  }
  for (let i = 0; i < 3; i++) mountain(c, w, h, rand, i);
  bloom(c, sx, sy + h * 0.19, h * 0.48, '#ffe6ad7a');
  for (let i = 0; i < w / 8; i++) {
    const x = w * rand(),
      hh = (rand() * 0.13 + 0.04) * h;
    polygon(c, [x - hh * 0.23, h * 0.92, x, h * 0.91 - hh, x + hh * 0.24, h * 0.92], '#164152');
  }
  // Observatory rim and distant monoliths.
  for (const [x, y] of [
    [0.85, 0.56],
    [0.8, 0.7],
    [0.09, 0.49]
  ]) {
    const p = x * w,
      base = y * h;
    polygon(c, [p - 5, h, p - 1, base + 6, p + 4, base, p + 5, h], '#224860');
    rect(c, p, base + 6, 2, h * 0.2, '#91e8f4');
  }
}

function lake(c, w, h, rand, kind) {
  rect(c, 0, 0, w, h, ramp(c, 0, h, '#142d46', '#185571', '#1688a2', '#51beb9', '#98d2ae'));
  for (let i = 0; i < (w * h) / 60; i++) {
    const y = rand() * h;
    rect(c, rand() * w, y, rand() * 17 + 3, 2, i % 3 ? '#03364e32' : '#ccffe54f');
  }
  for (let i = 0; i < 13; i++) {
    const x = w * rand(),
      y = h * rand();
    rect(c, x, y, 9, 2, '#c2ffed');
    rect(c, x + 3, y - 3, 3, 8, '#c0f6f1');
  }
  // Foaming white water between rock shelves.
  const x = kind === 'rift-east' ? w * 0.32 : w * 0.5;
  for (let i = 0; i < (kind === 'rift-well' ? 0 : 25); i++) {
    const dx = x + (rand() - 0.5) * w * 0.21;
    const bottom = h * (0.34 + rand() * 0.14);
    rect(c, dx, 0, rand() * 5 + 1, bottom, ramp(c, 0, bottom, '#3994b1', '#b1f8f6dd', '#ebfcfb9c'));
    rect(c, dx - 8, bottom, rand() * 17 + 6, rand() * 4 + 2, '#bbfaffda');
    rect(c, dx - 6, bottom + 9, 8, 2, '#eaffff98');
  }
  bloom(c, x, h * 0.4, w * 0.21, '#caffee89');
  if (kind === 'rift-well') {
    // The channel under the flight deck discharges from two turbine outlets.
    for (const dx of [w * 0.4, w * 0.64]) {
      bevel(c, dx - 26, -9, 52, 36, 6, '#364c5c', '#162c36', 3);
      rect(c, dx - 20, 2, 40, 17, '#162730');
      for (let x = -15; x < 18; x += 9) rect(c, dx + x, 2, 4, 16, '#50656b');
      for (let i = 0; i < 24; i++) {
        const span = rand() * 37;
        rect(c, dx - 19 + span, 16, 2 + rand() * 2, 14 + 15 * rand(), '#9afffe98');
        rect(c, dx - 25 + span, 36 + 14 * rand(), rand() * 20, 2, '#deffffaf');
      }
    }
  }
  for (const side of [-1, 1]) {
    c.save();
    if (side < 0) {
      c.translate(w, 0);
      c.scale(-1, 1);
    }
    for (let i = 0; i < 6; i++) {
      const dx = w * (0.05 + rand() * 0.2),
        y = i * h * 0.15;
      polygon(c, [0, y, dx, y - 6, dx + 7, y + 16, dx - 7, y + 30, 0, y + 35], '#1b3842');
      polygon(c, [0, y, dx - 8, y - 10, dx, y - 6, dx + 3, y + 1, dx - 5, y + 5, 0, y + 8], i % 2 ? '#7b9076' : '#576f64');
      polygon(c, [0, y - 1, dx - 13, y - 12, dx - 4, y - 8, dx - 7, y - 4], '#a5b88a');
      if (i % 2) fir(c, dx * 0.42, y + 5, 26 + rand() * 36, rand);
    }
    c.restore();
  }
}

function ledge(c, x, y, width, rand) {
  const rise = 10 + rand() * width * 0.24;
  polygon(
    c,
    [x, y - rise, x + width * 0.56, y - rise - 5, x + width, y - rise + 4, x + width * 0.74, y, x + 12, y + 5],
    '#324848',
    '#14383c',
    2
  );
  polygon(c, [x, y - rise, x + width * 0.56, y - rise - 5, x + width, y - rise + 4, x + width * 0.36, y - rise + 12], '#8a9881');
  polygon(c, [x, y - rise, x + width * 0.4, y - rise + 9, x + 12, y + 5], '#495556');
  for (let i = 0; i < 5; i++) {
    const dx = x + rand() * width * 0.68,
      dy = y - rise - 3 + rand() * 7;
    rect(c, dx, dy, width * 0.25, 4, rand() < 0.4 ? '#bcb781' : '#6c8c42');
  }
}

// The solid northern edge forms one unbroken view across the valley, with
// a deeper recess between the terraces. These are actual collision extents.
function overlook(c, layout, rand) {
  const lip = layout.landmarks.find((b) => b.id === 'rift-horizon');
  const bay = layout.landmarks.find((b) => b.id === 'rift-north');
  if (!lip || !bay) return;
  const w = lip.w,
    top = lip.y + lip.h / 2,
    bottom = bay.y + bay.h / 2;
  const left = bay.x - bay.w / 2,
    right = left + bay.w;
  c.save();
  c.translate(0, -FOOT);
  horizon(c, w, bottom + FOOT, rand);
  c.restore();
  // Layering grass over the sides of the view is handled by the shared clip.
  for (const [x, y, length] of [
    [0, top, left],
    [left, bottom, right - left],
    [right, top, w - right]
  ]) {
    rect(c, x, y - 9, length, 10, '#2d4d46');
    for (let i = 0; i < length; i += 9 + rand() * 15) {
      const px = x + i;
      const size = rand() * 76 + 18;
      if (rand() < 0.74) fir(c, px, y - 5, size, rand);
      ledge(c, px - 8, y - 4, 17 + rand() * 23, rand);
    }
    for (let i = 0; i < length; i += 96) {
      const size = Math.min(length - i, 96);
      rect(c, x + i, y - 4, size, 8, '#202e30');
      rect(c, x + i, y - 4, size - 2, 2, '#acb19d');
      rect(c, x + i, y - 2, 5, 4, '#ffb84e');
    }
  }
  for (const x of [left, right]) {
    const sign = x === left ? 1 : -1;
    for (let i = 0; i < 8; i++) {
      const y = top + 18 + i * 14;
      ledge(c, x - 25, y, 44, rand);
      fir(c, x + sign * rand() * 20, y, 28 + rand() * 55, rand);
    }
  }
}

function forest(c, w, h, rand, spire) {
  rect(c, 0, 0, w, h, '#274535');
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < w / 26; col++) {
      const x = 6 + col * 26 + rand() * 8,
        y = (row * h) / 6 + rand() * 6;
      ledge(c, x - 8, y + 28, 28 + rand() * 18, rand);
      if (!spire || Math.abs(x - w / 2) > w * 0.18) fir(c, x, y + 20, 28 + rand() * 50, rand);
    }
  }
  if (spire) {
    const mid = w * 0.52;
    polygon(c, [mid - 29, h - 15, mid - 20, 34, mid + 4, -10, mid + 19, 50, mid + 34, h - 7], '#5d777b', '#20333c', 3);
    polygon(c, [mid - 25, h - 16, mid - 19, 34, mid + 4, -10, mid - 8, h - 12], '#9cb2ab');
    polygon(c, [mid + 4, -10, mid + 14, 31, mid + 27, h - 12, mid + 5, h - 12], '#394e55');
    polygon(c, [mid - 5, 53, mid + 2, 24, mid + 7, 51, mid + 4, h - 29, mid - 9, h - 26], '#17343b');
    for (let i = 0; i < 8; i++) rect(c, mid - 2, 56 + i * 11, 5, 7, '#6efeec');
    bloom(c, mid, 95, 34, '#5fefff83');
  }
}

function cutout(c, block, rand) {
  const { w, h, id } = block;
  c.save();
  c.translate(block.x - w / 2, block.y - h / 2);
  c.save();
  bevel(c, 0, 0, w, h, 9, '#061921');
  c.clip();
  if (id === 'rift-bay') horizon(c, w, h, rand);
  else if (id === 'rift-south' || id === 'rift-spire') forest(c, w, h, rand, id === 'rift-spire');
  else lake(c, w, h, rand, id);
  rect(c, 0, 0, w, 12, ramp(c, 0, 12, '#14263280', '#14263200'));
  c.restore();
  for (let x = 0; x < w - 10; x += 20 + rand() * 10) {
    ledge(c, x - 5, h - 1, 24 + rand() * 15, rand);
    if (rand() < 0.46 && (x < w * 0.18 || x > w * 0.74)) fir(c, x + 9, h - 6, 20 + rand() * h * 0.31, rand);
  }
  for (let y = 10; y < h - 16; y += 19) {
    for (const x of [0, w]) {
      const dx = x + (x === 0 ? -8 : -16);
      ledge(c, dx, y + 9, 16 + rand() * 13, rand);
    }
  }
  if (id === 'rift-bay' || id === 'rift-well') {
    rect(c, 0, 0, w, 7, '#273645');
    rect(c, 0, 0, w, 2, '#8a9390');
    for (let x = 15; x < w - 16; x += 45) rect(c, x, 2, 12, 3, '#fdac4b');
  } else {
    for (let x = 0; x < w - 16; x += 24) {
      ledge(c, x - 4, 13, 31, rand);
      if (rand() < 0.57) fir(c, x + 13, 9, rand() * 39 + 32, rand);
    }
  }
  c.restore();
}

// Quantized patches, lichen and short tufts remain traversable. Tall trees
// grow only along the lips of the sunken sections with solid footprints.
function alpine(c, w, h, rand) {
  rect(c, 0, 0, w, h, '#527349');
  const tones = ['#264944', '#335847', '#476b43', '#567b48', '#6a8a4c', '#829c4e', '#96a25a'];
  for (let y = 0; y < h; y += 8) {
    for (let x = 0; x < w; x += 12) {
      const field = Math.sin(0.011 * x + 0.016 * y) + Math.cos(0.036 * y - 0.009 * x) + Math.sin(0.052 * x + 0.017 * y) * 0.45;
      const i = Math.max(0, Math.min(tones.length - 1, Math.floor(3.2 + field * 1.1 + rand() * 1.3)));
      rect(c, x, y, 12, 8, tones[i]);
    }
  }
  for (let n = 0; n < 4600; n++) {
    const x = Math.floor(rand() * w),
      y = Math.floor(rand() * h);
    if (n % 7 === 0) {
      const width = rand() * 11;
      rect(c, x + 2, y, 2 * width, 6, '#1b413b8f');
      rect(c, x, y - 2, width, 4, '#617061');
      rect(c, x + 1, y - 4, width - 2, 2, '#b0b88d');
    } else {
      const pale = rand() > 0.45;
      for (let j = 0; j < 4; j++) {
        const dx = (rand() - 0.5) * 12;
        rect(c, x + dx + 2, y + 2, 7, 2, '#264e404d');
        rect(c, x + dx, y - 1, 2, -rand() * 6, pale ? '#bac65ca8' : '#163b376e');
      }
      if (n % 13 === 0) {
        rect(c, x, y - 9, 3, 3, n % 2 ? '#e1ebbe' : '#eec751');
        rect(c, x + 6, y - 6, 3, 3, '#e1ebbe');
      }
    }
  }
}

function pavement(c, paths) {
  c.save();
  c.lineJoin = 'bevel';
  c.lineCap = 'square';
  // The seams stop at the edge of the road, clear of the grass verge.
  for (const [extra, color] of [
    [11, '#172a2888'],
    [6, '#203235'],
    [3, '#a4a99b'],
    [0, '#24363b'],
    [-7, '#556364'],
    [-14, '#344950'],
    [-21, '#637275']
  ]) {
    for (const { points, width } of paths) {
      c.beginPath();
      c.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) c.lineTo(...points[i]);
      c.strokeStyle = color;
      c.lineWidth = width + extra;
      c.stroke();
    }
  }
  for (const { points, width, id } of paths) {
    for (let n = 1; n < points.length; n++) {
      const [x, y] = points[n - 1],
        dx = points[n][0] - x,
        dy = points[n][1] - y;
      const length = Math.hypot(dx, dy),
        b = width / 2;
      if (length < 40) continue;
      c.save();
      c.translate(x, y);
      c.rotate(Math.atan2(dy, dx));
      for (let k = 24; k < length - 15; k += 52) {
        const half = b - 11;
        rect(c, k, -half, 2, half * 2, '#35424a');
        rect(c, k + 2, -half, 2, half * 2, '#9baba74a');
        for (const s of [-1, 1]) {
          rect(c, k - 5, s * (half - 4), 3, 3, '#29393e');
          rect(c, k + 7, s * (half - 4), 3, 3, '#364c50');
          if (k + 16 > length - 20) continue;
          rect(c, k + 4, s * (b - 7) - 1, 16, 2, id === 'launch' ? '#ffd06b' : '#9de2ec');
          rect(c, k + 16, s * (half - 4), 12, 2, '#536268');
        }
      }
      if (width > 74) {
        for (const side of [-1, 1]) {
          rect(c, 20, (b - 18) * side - 2, length - 40, 4, '#25323a5c');
          rect(c, 20, (b - 18) * side, length - 40, 2, id === 'launch' ? '#ffcd57' : '#cbd2bd');
        }
        for (let x = 35; x < length - 38; x += 110) rect(c, x, -1, 25, 3, '#e8e7c585');
        // Inset drains and tow lugs. The extract lane has a warm edge.
        for (let x = 57; x < length - 48; x += 104) {
          for (const s of [-1, 1]) {
            const y = (b - 13) * s;
            for (let i = 0; i < 5; i++) rect(c, x + i * 4, y - 2, 2, 4, '#293b45');
          }
        }
        if (id === 'launch' || id === 'spine') {
          for (let x = 86; x < length - 33; x += 136) {
            for (let i = 0; i < 2; i++) {
              const u = x + i * 10;
              const sign = id === 'spine' ? -1 : 1;
              polygon(c, [u, -10, u + 6, -10, u + 6 + sign * 7, 0, u + 6, 10, u, 10, u + sign * 7, 0], sign < 0 ? '#a6d8dd' : '#f7cd73');
            }
          }
        }
      }
      c.restore();
    }
  }
  c.restore();
}

function deck(c, rand) {
  c.save();
  c.translate(820, 760);
  const base = (n, fill, edge, width) => bevel(c, -171 + n, -89 + n, 342 - 2 * n, 178 - 2 * n, 59 - n * 0.42, fill, edge, width);
  base(0, '#202d35', '#121d26', 4);
  base(3, '#545d60', '#a4a493', 3);
  base(10, '#2b363b', '#222d32', 5);
  base(16, ramp(c, -65, 80, '#8e9283', '#66746d', '#4b5c5d'), '#a8b7ae', 2);
  c.save();
  c.clip();
  for (let i = -102; i < 115; i += 34) {
    rect(c, -180, i, 360, 2, '#323f4157');
    rect(c, -180, i + 2, 360, 1, '#ffffff3d');
  }
  for (let x = -132; x < 148; x += 66) {
    rect(c, x - 1, -85, 2, 170, '#3c47476e');
    for (let y = -66; y < 76; y += 34) rect(c, x + 3, y + 1, 3, 3, '#2433334d');
  }
  c.restore();
  // Broken ellipse, notches and vent grills on the deck itself.
  c.save();
  c.scale(1, 0.62);
  for (let i = 0; i < 8; i++) {
    c.rotate(TAU / 8);
    c.beginPath();
    c.arc(0, 0, 78, 0.05, 0.735);
    c.lineWidth = 6;
    c.strokeStyle = '#e2d9a1ce';
    c.stroke();
    rect(c, 75, -2, 15, 4, '#ffe468');
    if (i % 2 === 1) rect(c, 68, -3, 6, 6, '#354041');
  }
  c.restore();
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    bevel(c, 132, -33, 17, 66, 4, '#2b393b', '#a1b0ae', 2);
    for (let y = -26; y < 32; y += 6) rect(c, 134, y, 13, 3, '#6b7b7f');
    for (let y of [-64, 64]) {
      for (let i = 0; i < 8; i++) {
        const x = 53 + i * 6;
        polygon(c, [x, y - 4, x + 4, y - 4, x, y + 4, x - 4, y + 4], i % 2 ? '#25353a' : '#e8b358');
      }
      rect(c, 35, y - 2, 10, 4, '#f9df97');
    }
    for (let y of [-80, 80]) rect(c, 52, y - 2, 47, 5, '#e9c268');
    c.restore();
  }
  c.textAlign = 'center';
  c.fillStyle = '#ffedbd';
  c.font = '900 22px monospace';
  c.fillText('04', -108, 6);
  c.save();
  c.translate(110, 0);
  c.rotate(-Math.PI / 2);
  c.font = '900 21px monospace';
  c.fillText('UNSC', 0, 7);
  c.restore();
  for (let i = 0; i < 340; i++) rect(c, rand() * 250 - 125, rand() * 120 - 60, 1 + rand() * 4, 1 + rand(), i % 3 ? '#1f393435' : '#f4f4ce47');
  c.restore();
}

function aprons(c) {
  for (const [x, y] of [
    [405, 812],
    [1460, 812],
    [960, 950]
  ]) {
    c.save();
    c.translate(x, y);
    bevel(c, -62, -46, 124, 92, 22, '#202e39', '#80877f', 3);
    bevel(c, -53, -39, 106, 78, 20, '#536064', '#0c1929', 2);
    for (const s of [-1, 1]) {
      rect(c, -22, s * 37 - 2, 44, 4, '#d7e5d7');
      rect(c, s * 52 - 2, -12, 4, 24, '#7acdde');
    }
    c.restore();
  }
}

// Tracks embedded in the heath point to the launch site. This is wear on
// the walkable surface, so it never introduces a second collision footprint.
function groundWear(c, rand) {
  for (const [x, y, a, count] of [
    [439, 710, 0.18, 25],
    [1165, 837, -0.35, 31],
    [375, 521, -1.02, 16],
    [1385, 765, -2.36, 20],
    [1548, 961, -0.37, 36]
  ]) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    for (let i = 0; i < count; i++) {
      const opacity = Math.sin((i / count) * Math.PI);
      c.save();
      c.globalAlpha *= opacity;
      for (const side of [-1, 1]) {
        const v = side * 16;
        rect(c, i * 9, v - 9, 11, 19, '#d7be7954');
        for (let j = 0; j < 4; j++) rect(c, i * 9 + rand() * 7 - 2, v + rand() * 30 - 14, 4, 2, '#59422b57');
        polygon(c, [i * 9, v + 6, i * 9 + 3, v, i * 9, v - 6, i * 9 + 4, v - 6, i * 9 + 7, v, i * 9 + 4, v + 6], '#302e267d');
      }
      c.restore();
    }
    c.restore();
  }
}

function decorate(c, district, layout) {
  const rand = stream(11704);
  const { worldW: w, worldH: h } = district;
  alpine(c, w, h, rand);
  c.save();
  c.translate(0, FOOT);
  groundWear(c, stream(5068));
  pavement(c, layout.paths);
  aprons(c);
  deck(c, rand);
  c.save();
  c.beginPath();
  const bounds = ['rift-north', 'rift-horizon'];
  for (const b of layout.landmarks) {
    if (bounds.includes(b.id)) {
      const extension = b.id === 'rift-horizon' ? FOOT : 0;
      c.rect(b.x - b.w / 2, b.y - b.h / 2 - extension, b.w, b.h + extension);
    }
  }
  c.clip();
  overlook(c, layout, rand);
  c.restore();
  for (const b of layout.landmarks) {
    if (bounds.includes(b.id)) continue;
    if (b.id.startsWith('rift-')) {
      cutout(c, b, rand);
      continue;
    }
    if (b.kind === 'gate') continue;
    const rise = b.id.startsWith('pier-') ? 66 : 30;
    c.save();
    c.translate(b.x, b.y);
    polygon(
      c,
      [
        -b.w / 2,
        0,
        b.w / 2,
        -b.h / 2,
        b.w / 2 + rise,
        -b.h / 2 + rise * 0.6,
        b.w / 2 + rise,
        b.h / 2 + rise * 0.6,
        -b.w / 2 + rise,
        b.h / 2 + rise * 0.6,
        -b.w / 2,
        b.h / 2
      ],
      '#09182764'
    );
    c.restore();
  }
  c.restore();

  rect(c, 0, h - 82, w, 82, ramp(c, h - 82, h, '#061e2a00', '#082531b9'));
}

export function drawRingGround(ctx, district, layout) {
  // Snap the painted surface to a two-unit pixel grid once, at cache bake.
  // Raised props and live beacons remain at native map resolution.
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

function pier(c, w, h, t, east) {
  // A pair of tall silver basalt fins hold the flight bridge. Axis depth
  // is deliberately exaggerated, so the buttress reads from the south too.
  c.save();
  c.scale(w / 100, h / 170);
  bevel(c, -50, -85, 100, 170, 15, '#152438', '#232f39', 2);
  bevel(c, -46, -82, 92, 155, 14, '#536075', '#87969c', 2);
  bevel(c, -43, -75, 86, 139, 14, '#22364a', '#112632', 3);
  for (const s of [-1, 1]) {
    c.save();
    c.scale(s, 1);
    polygon(c, [23, 65, 24, -64, 36, -106, 48, -94, 48, 35, 40, 68], s > 0 ? '#364459' : '#6e8799', '#132c3e', 2);
    polygon(c, [38, 48, 39, -78, 47, -93, 46, 35], s > 0 ? '#63747e' : '#c3d4d0');
    polygon(c, [25, 45, 28, -31, 35, -62, 34, 30], '#172941', '#607d94', 1);
    rect(c, 30, -21, 2, 47, '#59f2ff');
    for (let i = 0; i < 5; i++) rect(c, 37, 8 - i * 13, 8, 2, '#19283a');
    polygon(c, [12, -35, 25, -137, 34, -151, 34, -53, 24, 12], s > 0 ? '#6a7683' : '#9aaab0', '#2a4357', 2);
    polygon(c, [27, -37, 28, -135, 32, -148, 32, -55], '#cbd3cc');
    c.restore();
  }
  polygon(c, [-24, 47, -24, -82, -10, -134, 4, -164, 23, -119, 23, 36, 0, 64], '#536b87', '#192c3f', 3);
  polygon(c, [-23, -84, 3, -162, 4, -90, -16, -51, -20, 17], '#bcc8c6');
  polygon(c, [3, -162, 22, -118, 20, 16, 6, -74], '#718290');
  polygon(c, [-21, 34, 0, 9, 23, 34, 0, 61], '#274b66', '#8aaac0', 1);
  polygon(c, [-18, 23, -16, -49, 3, -87, 17, -47, 17, 28, 0, 6], '#122835', '#84a4b9', 2);
  polygon(c, [-11, 4, -10, -42, 2, -69, 10, -44, 11, 4, 0, -13], '#286883', '#3dcfe9', 2);
  rect(c, -1, -50, 3, 33, '#b4ffff');
  polygon(c, [-27, 54, -7, 44, 0, 55, 7, 44, 27, 54, 24, 76, -24, 76], '#486078', '#112533', 2);
  for (const x of [-18, 18]) {
    rect(c, x - 4, 56, 8, 13, '#192d40');
    rect(c, x - 2, 58, 4, 8, '#8eeefc');
  }
  c.save();
  c.globalAlpha *= 0.7 + 0.23 * Math.sin(t * 1.6 + (east ? Math.PI : 0));
  bloom(c, 0, -28, 43, '#14cdffb8');
  polygon(c, [0, 4, 12, 23, 0, 40, -12, 23], '#6ceafa', '#bbffff', 2);
  polygon(c, [0, 9, 7, 23, 0, 31, -7, 23], '#1d4e6d');
  bloom(c, 0, 24, 32, '#35d9edc9');
  rect(c, -18, 72, 36, 2, '#a4ffff');
  c.restore();
  c.restore();
}

function shelter(c, w, h, time) {
  c.save();
  c.scale(w / 110, h / 86);
  bevel(c, -55, -43, 110, 86, 8, '#192832', '#122632', 3);
  bevel(c, -53, -44, 106, 82, 9, '#667257', '#4f564a', 2);
  for (const side of [-1, 1]) {
    const x = side * 43;
    rect(c, x - 9, -34, 18, 59, '#263b3b');
    for (let i = 0; i < 5; i++) rect(c, x - 6, -30 + i * 11, 12, 5, '#849065');
    rect(c, x - 7, 29, 14, 4, '#c6da9a');
  }
  bevel(c, -28, -27, 56, 66, 8, '#192329', '#9da582', 2);
  rect(c, -21, -14, 42, 45, '#0e202d');
  for (let i = 0; i < 4; i++) rect(c, -20, -12 + i * 11, 40, 4, '#34414a');
  bevel(c, -47, -70, 94, 58, 7, '#41494a', '#25302d', 2);
  bevel(c, -44, -72, 88, 45, 4, '#828972', '#a9b898', 2);
  for (let i = 0; i < 3; i++) rect(c, -40 + i * 34, -69, 9, 22, '#616950');
  rect(c, -40, -41, 80, 10, '#202d2d');
  rect(c, -35, -40, 70, 6, '#89b9c3');
  rect(c, -22, -40, 29, 5, '#5d8190');
  rect(c, -4, -41, 3, 10, '#253632');
  rect(c, -15, -19, 30, 4, '#ffffb3');
  rect(c, 22, -111, 3, 45, '#24353f');
  rect(c, 21, -118, 5, 10, '#b5bfb3');
  rect(c, 17, -99, 13, 3, '#334239');
  bloom(c, 23, -117, 16, Math.sin(time * 3) > 0.1 ? '#ff8b38f0' : '#ff603849');
  c.restore();
}

function barrier(c, w, h, t, open) {
  const edge = open ? '#92ffec' : '#ffb945';
  if (!open) {
    bevel(c, -w / 2, -h / 2 - 9, w, h + 9, 6, '#2a342c', '#132536', 3);
    bevel(c, -w / 2 + 8, -h / 2 - 6, w - 16, h - 1, 4, '#485245', '#c29556', 2);
    for (let x = -w / 2 + 16; x < w / 2 - 12; x += 13) polygon(c, [x, -11, x + 7, -11, x - 1, 4, x - 8, 4], edge);
    rect(c, -w / 2 + 9, h / 2 - 6, w - 18, 3, '#151c2d');
    for (let x = -24; x <= 24; x += 12) rect(c, x - 4, h / 2 - 6, 7, 3, '#e57538');
  } else {
    for (let y = -13; y < 20; y += 13) polygon(c, [-14, y + 3, 0, y - 4, 14, y + 3, 14, y + 7, 0, y, -14, y + 7], edge);
  }
  for (const x of [-w / 2 + 5, w / 2 - 5]) {
    bevel(c, x - 6, -h / 2 - 30, 12, h + 30, 3, '#26404b', '#6d8267', 2);
    rect(c, x - 3, -h / 2 - 26, 6, 16, edge);
    bloom(c, x, -h / 2 - 22, 18, edge + (Math.sin(t * 4) > 0 ? 'b9' : '76'));
  }
}

export function drawRingLandmark(ctx, district, landmark, time, { player, reducedMotion = false } = {}) {
  const { id, x, y, w, h, kind, opened } = landmark;
  if (id.startsWith('rift-')) return; // the sunken areas are entirely below the walking plane
  const t = reducedMotion ? 0 : time;
  ctx.save();
  ctx.translate(x, y + FOOT);
  const pierBase = id.startsWith('pier-');
  const top = y - h / 2 - (kind === 'gate' ? 30 : 80);
  if (player && Math.abs(player.x - x) < w / 2 + 15 && player.y > top && player.y < y) ctx.globalAlpha *= 0.43;
  if (kind === 'gate') barrier(ctx, w, h, t, opened);
  else if (pierBase) pier(ctx, w, h, t, id === 'pier-east');
  else shelter(ctx, w, h, t);
  ctx.restore();
}

export function drawRingAir(ctx, district, layout, time, { reducedMotion = false } = {}) {
  const t = reducedMotion ? 0 : time;
  ctx.save();
  ctx.translate(0, FOOT);
  for (const { id, x, y, w, h } of layout.landmarks) {
    if (id !== 'rift-west' && id !== 'rift-well' && id !== 'rift-east') continue;
    for (let i = 0; i < 14; i++) {
      const phase = (i * 0.67 + t * 0.38) % 1;
      const shimmer = Math.sin(phase * Math.PI);
      const u = x + w * 0.29 * Math.sin(5.6 * i),
        v = y + h * (0.07 + ((i * 3) % 13) / 45);
      rect(ctx, u, v + phase * 6, Math.round(shimmer * 13), 1, '#c7ffffa8');
    }
  }
  // Three distant cargo shuttles, visible only above the northern rim.
  // Time is supplied by the game clock so a session pause also stops the flight.
  const orbit = (t * 64 + 990) % (district.worldW + 550);
  for (let i = 0; i < 3; i++) {
    const x = orbit - i * 46;
    const y = 39 + (i === 0 ? 0 : i === 1 ? 10 : -8) + Math.sin(t * 0.8 + i) * 5;
    rect(ctx, x - 124, y - 1, 107, 1, '#e5ffff55');
    polygon(
      ctx,
      [
        x - 18,
        y - 5,
        x - 8,
        y - 4,
        x - 2,
        y - 2,
        x + 7,
        y - 2,
        x + 11,
        y + 2,
        x + 3,
        y + 3,
        x,
        y + 5,
        x - 10,
        y + 5,
        x - 13,
        y + 1,
        x - 18,
        y + 1
      ],
      '#2d516a'
    );
    rect(ctx, x - 20, y - 1, 3, 2, '#b3ffff');
    rect(ctx, x + 3, y - 1, 3, 1, '#bce3ed');
  }
  for (let i = 0; i < 4; i++) {
    const s = i % 2 ? -1 : 1;
    const y = 760 + (i < 2 ? 80 : -80);
    bloom(ctx, 820 + s * (54 + ((t * 24) % 43)), y, 13, '#ffb73b9a');
  }
  ctx.restore();
}
