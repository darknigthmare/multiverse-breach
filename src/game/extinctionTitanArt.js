import { EXTINCTION_TITANS } from './extinctionTitans.js';

const dark = '#090e21', rim = '#202749', ivory = '#fff5d5', tau = Math.PI * 2;
function face(c, fill, points, edge = dark, width = 1.15) {
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (edge) { c.strokeStyle = edge; c.lineWidth = width; c.stroke(); }
}
function oval(c, x, y, w, h, fill, edge = dark, width = 1) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, tau);
  c.fillStyle = fill;
  c.fill();
  if (edge) { c.strokeStyle = edge; c.lineWidth = width; c.stroke(); }
}
function joint(c, x, y, angle, draw) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  draw();
  c.restore();
}
function pair(c, draw) {
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    draw(side);
    c.restore();
  }
}
function metal(c, top, mid, light) {
  const g = c.createLinearGradient(-14, 0, 15, 44);
  for (const [stop, color] of [[0, top], [.36, light], [.39, mid], [.7, top], [1, rim]]) g.addColorStop(stop, color);
  return g;
}

function ray(c, t, glow, open) {
  const enamel = metal(c, '#188aaf', '#1d496d', '#b1ffed');
  // The tail is a chain of joints. The lateral wave travels to the tip.
  c.save();
  c.translate(0, 35);
  for (let i = 0; i < 6; i++) {
    c.rotate(Math.sin(t * .08 - i * .72) * .19);
    const w = 3.6 - i * .5;
    face(c, i % 2 ? glow : '#398aa9', [-w, 0, w, 0, w * .58, 8, 0, 9, -w * .58, 8]);
    c.translate(0, 6);
  }
  c.restore();
  pair(c, side => {
    joint(c, 5, 28, -.17 * open + .14 * Math.sin(t * .065), () => {
      face(c, enamel, [0, -6, 9, -10, 30, -23, 28, -5, 16, 20, 7, 12, 0, 7], dark, 2);
      face(c, side > 0 ? '#244674' : '#408ba6', [8, -5, 29, -21, 21, -1, 15, 16], glow, .7);
      face(c, '#70deed', [12, -6, 29, -21, 17, -3], null);
      face(c, '#cefaff', [17, 0, 22, -9, 15, 12], null);
      face(c, '#222d58', [8, -4, 15, 1, 11, 12], glow, .65);
      for (let j = 0; j < 3; j++) face(c, ivory, [4, j * 2, 8, 2 + j * 2, 4, 1 + j * 2], null);
    });
    face(c, enamel, [0, 13, 9, 6, 7, 20, 14, 24, 11, 39, 3, 49, 0, 42], glow);
    face(c, ivory, [3, 15, 8, 9, 5, 21], null);
    face(c, '#389bb5', [6, 33, 11, 28, 8, 39, 3, 45], dark, .7);
  });
  face(c, '#dffaf6', [0, 5, 4, 16, 0, 25, -4, 16], dark);
  face(c, '#ffb369', [0, 11, 1.9, 16, 0, 21, -1.9, 16], null);
}

function bell(c, t, glow, open) {
  const brass = metal(c, '#c07738', '#794927', '#ffed9d');
  joint(c, 0, 36, Math.sin(t * .058) * .64, () => {
    face(c, '#b99b6f', [-1.6, 0, 1.6, 0, 1, 27, -1, 27]);
    oval(c, 0, 27, 5.2, 6.3, brass);
    oval(c, 0, 27, 2.3, 3.8, glow, dark, .65);
  });
  pair(c, side => {
    const lift = open * 3;
    joint(c, 16 + lift, 15, .12 * Math.sin(t * .08 + side), () => {
      for (let y = -10; y < 9; y += 4) oval(c, 0, y, 1.8, 2.5, dark, '#ffcd70', .64);
      oval(c, 0, 35, 3.2, 4.5, glow);
      face(c, brass, [-3, 6, 3, 6, 8, 14, 9, 25, 14, 33, -14, 33, -9, 25, -8, 14], dark, 1.9);
      face(c, '#371f34', [-7, 16, 7, 16, 9, 25, -9, 25]);
      c.fillStyle = glow;
      for (let i = -1; i < 2; i++) c.fillRect(i * 5 - .7, 17, 1.4, 6);
      oval(c, 0, 33, 13.9, 2.8, dark, glow);
    });
    face(c, brass, [0, 3, 20, 1, 29, 6, 27, 10, 12, 9, 10, 29, 6, 37, 0, 31]);
    face(c, '#5e3241', [2, 5, 18, 3, 22, 6, 3, 9], glow, .7);
  });
  oval(c, 0, 28, 15.4, 16.4, brass, dark, 2.6);
  oval(c, 0, 28, 12, 13.5, '#251e38', ivory, .7);
  joint(c, 0, 28, t * .016, () => {
    for (let j = 0; j < 12; j++) {
      c.rotate(tau / 12);
      c.fillStyle = j % 3 ? '#ffb55b' : ivory;
      c.fillRect(-.8, -12, 1.6, j % 3 ? 2 : 4);
    }
    face(c, ivory, [-1, 0, 0, -11, 1, 0, 0, 6], null);
  });
}

function stag(c, t, glow, open) {
  const iron = metal(c, '#a63b38', '#642938', '#ffd888');
  pair(c, side => {
    joint(c, 10, 39, side * Math.sin(t * .12) * .18, () => {
      face(c, iron, [-2, 0, 7, 0, 11, 12, 8, 22, 13, 30, 4, 30, 2, 21, 3, 15, -3, 7], dark, 1.8);
      face(c, glow, [2, 5, 8, 11, 5, 14], null);
      face(c, '#11192d', [4, 24, 10, 26, 13, 31, 4, 31]);
    });
    face(c, iron, [1, 32, 13, 23, 28, 29, 26, 41, 18, 50, 8, 47, 0, 61], dark, 1.8);
    face(c, '#ef7d45', [13, 28, 25, 31, 13, 34, 24, 38, 12, 39], null);
    joint(c, 6, 24, open * .14, () => {
      face(c, '#ffa458', [-1, 1, 1, -6, 9, -10, 5, -24, 12, -13, 17, -13, 18, -24,
        21, -14, 26, -17, 31, -23, 29, -10, 24, -4, 13, -3, 28, 0, 18, 3, 7, 0, 2, 5], dark, 1.85);
      face(c, '#fff0b6', [2, -1, 12, -10, 22, -11, 28, -17, 25, -9, 14, -8], null);
    });
    face(c, '#eab592', [0, 12, 12, 18, 11, 27, 5, 42, 0, 46], dark, 1.6);
    face(c, '#481d36', [4, 29, 12, 20, 9, 32, 3, 37]);
    face(c, glow, [4, 29, 10, 25, 8, 29], null);
  });
  face(c, '#120f27', [-4, 38, 4, 38, 2, 43, -2, 43]);
}

function orchid(c, t, glow, open) {
  const purple = metal(c, '#802873', '#4b1f5d', '#ffadf6');
  pair(c, side => {
    joint(c, 6, 40, .18 * Math.sin(t * .04 + side), () => {
      face(c, '#417774', [-3, -9, 10, 0, 13, 14, 3, 25, 12, 34, 0, 31, -2, 23, 5, 11, -7, 5], dark, 1.8);
      face(c, '#b2ffb6', [5, 5, 9, 14, 0, 24, 6, 14], null);
      oval(c, 14, 17, 3, 4, '#93ffb3');
    });
  });
  joint(c, 0, 28, .15 * Math.sin(t * .036), () => {
    for (let j = 0; j < 8; j++) {
      c.rotate(tau / 8);
      const end = (j % 2 ? 31 : 25) + 2.3 * open + 1.2 * Math.sin(t * .09 + j);
      face(c, purple, [-3, 1, -10, -13, -9, -end + 4, 0, -end, 9, -end + 4, 10, -13, 3, 1], dark, 1.9);
      face(c, j % 2 ? '#f0a2ce' : '#c975ca', [-7, -15, 0, -end + 3, 6, -17, 0, -8], null);
      face(c, '#5e205e', [0, -21, 3, -15, 0, -9, -3, -15], null);
      oval(c, 0, -16, 1.2, 2, glow, null);
    }
  });
  oval(c, 0, 28, 12, 12, '#244341', '#c4fca0');
  for (let j = 0; j < 9; j++) oval(c, Math.sin(j * tau / 9) * 9, 28 + Math.cos(j * tau / 9) * 9, 1.45, 1.45, '#beff6d', null);
}

const bodies = { extraction: ray, last_signal: bell, hunt: stag, infestation: orchid };

export function drawTitan(ctx, enemy, frame, tick, still=false) {
  const form = EXTINCTION_TITANS[enemy.titan];
  const open = Number(enemy.bossShieldTriggered && !enemy.shieldActive);
  const flash = enemy.exposedUntil > tick;
  if(still)tick=0;
  const glow = enemy.shieldActive ? '#80ddff' : flash ? '#ffffdb' : form.color;
  ctx.save();
  ctx.translate(frame.x, frame.y);
  ctx.scale(frame.scale, frame.scale);
  ctx.lineJoin = 'round';
  bodies[enemy.titan](ctx, tick, glow, open);
  const pulse = 1 + .11 * Math.sin(tick * .1);
  oval(ctx, 0, 28, 7.7, 7.7, dark, glow, 1.25);
  oval(ctx, 0, 28, 5.3 * pulse, 5.3 * pulse, glow, null);
  face(ctx, '#14243e', [0, 23, 2.5, 28, 0, 33, -2.5, 28], null);
  oval(ctx, -2.2, 25.8, 1.3, 1.3, '#fff', null);
  if (enemy.shieldActive || flash) joint(ctx, 0, 28, tick * .07, () => {
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      face(ctx, glow, [-2.7, 12, 0, 8, 2.7, 12], dark, .8);
    }
  });
  ctx.restore();
}
