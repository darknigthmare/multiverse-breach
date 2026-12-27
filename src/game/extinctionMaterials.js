import { fieldPanel } from './extinctionEnamel.js';
import { EXTINCTION_PASSAGE_RADIUS, EXTINCTION_SWITCH_RADIUS } from './extinctionArena.js';

// Original procedural materials. Bake them once in world space, separately
// from the universe illustration, actors, interactive objects and HUD.
const DENSITY = 48;
const gold = '#d79e58';
const cyan = '#72ecf5';

function surface(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d', { willReadFrequently: true });
}

function material(ctx) {
  const { width, height } = ctx.canvas;
  const data = ctx.getImageData(0, 0, width, height).data;
  return { width, height, pixels: new Uint32Array(data.buffer) };
}

function panel(ctx, x, y, w, h, bevel, base, rim) {
  ctx.beginPath();
  ctx.moveTo(x + bevel, y);
  ctx.lineTo(x + w - bevel, y);
  ctx.lineTo(x + w, y + bevel);
  ctx.lineTo(x + w, y + h - bevel);
  ctx.lineTo(x + w - bevel, y + h);
  ctx.lineTo(x + bevel, y + h);
  ctx.lineTo(x, y + h - bevel);
  ctx.lineTo(x, y + bevel);
  ctx.closePath();
  ctx.fillStyle = base;
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.stroke();
}

function light(ctx, x, y, radius, color) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, radius);
  halo.addColorStop(0, color);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

// Tile joints, brass inlays and worn highlights stay fixed while strafing.
// No Math.random() calls here, including when the user resizes a replay.
function paving() {
  const ctx = surface(192, 192);
  ctx.fillStyle = '#0d1527';
  ctx.fillRect(0, 0, 192, 192);
  for (const x of [0, 96]) for (const y of [0, 96]) {
    const stone = ctx.createLinearGradient(x, y, x + 20, y + 96);
    stone.addColorStop(0, x === y ? '#444960' : '#3c455c');
    stone.addColorStop(1, '#20283e');
    panel(ctx, x + 1, y + 1, 94, 94, 9, stone, '#637287');
    panel(ctx, x + 6, y + 6, 84, 84, 8, stone, '#252d42');
    ctx.fillStyle = '#8990a0';
    ctx.fillRect(x + 11, y + 1, 74, 1);
    ctx.fillStyle = '#121827';
    ctx.fillRect(x + 11, y + 94, 74, 2);
    for (const dx of [9, 83]) for (const dy of [9, 83]) {
      ctx.fillStyle = '#151c2b';
      ctx.fillRect(x + dx, y + dy, 4, 4);
      ctx.fillStyle = '#ad916b';
      ctx.fillRect(x + dx + 1, y + dy + 1, 2, 2);
    }
  }
  for (let i = 0; i < 1900; i++) {
    ctx.fillStyle = i % 2 ? '#e4d3e215' : '#07081d22';
    ctx.fillRect((i * i * 11 + 13 * i) % 191, (i * 29) % 193, 1 + i % 4, 1);
  }
  return ctx.canvas;
}

function floor(arena) {
  const accent = arena.accent || cyan;
  const ctx = surface(Math.ceil((arena.maxX - arena.minX) * DENSITY), Math.ceil((arena.maxY - arena.minY) * DENSITY));
  const { width, height } = ctx.canvas;
  ctx.fillStyle = ctx.createPattern(paving(), 'repeat');
  ctx.fillRect(0, 0, width, height);
  const X = x => (x - arena.minX) * DENSITY;
  const Y = y => (y - arena.minY) * DENSITY;
  for (const x of [-6.8, -2.1, 2.1, 6.8]) {
    const u = Math.round(X(x));
    ctx.fillStyle = '#101829';
    ctx.fillRect(u - 7, 0, 14, height);
    ctx.fillStyle = '#b6804a';
    for (const d of [-7, 6]) ctx.fillRect(u + d, 0, 2, height);
    ctx.fillStyle = '#307a96';
    ctx.fillRect(u - 1, 0, 3, height);
    for (let v = 30; v < height; v += 96) {
      ctx.fillStyle = accent;
      ctx.fillRect(u - 1, v, 3, 36);
      light(ctx, u, v + 18, 35, accent + '55');
    }
  }
  for (let y = Y(5); y < height; y += 8 * DENSITY) {
    const x = X(0);
    light(ctx, x, y, 104, accent + '42');
    ctx.lineWidth = 1.5;
    for (const radius of [44, 58, 63]) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = radius === 58 ? gold : '#788799';
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = i % 2 ? gold : accent;
      ctx.fillRect(-1, 41, 2, 26);
      ctx.beginPath();
      ctx.moveTo(0, 6); ctx.lineTo(6, 15); ctx.lineTo(0, 36); ctx.lineTo(-6, 15);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  for (const circle of arena.circles || []) {
    const x = X(circle.wx), y = Y(circle.wy), radius = DENSITY * circle.radius;
    light(ctx, x, y, radius * 1.5, accent + 'bb');
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#071128ed';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius * .82, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath();
    for (const [dx, dy] of circle.glyph) ctx.lineTo(dx * radius, dy * radius);
    ctx.closePath();
    ctx.fill();
    if (circle.number) {
      ctx.scale(1, -1);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(circle.number), 0, 43);
    }
    ctx.restore();
  }
  for (const box of arena.obstacles) {
    const x = X(box.x), y = Y(box.y), w = box.w * DENSITY, h = box.h * DENSITY;
    ctx.save();
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#050a17';
    ctx.fillStyle = '#070c19bb';
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.restore();
    if (box.kind === 'pylon') light(ctx, x + w / 2, y + h / 2, w * 1.6, accent + '64');
  }
  for (const gate of arena.gates || []) {
    const x = X(gate.wx), y = Y(gate.wy), radius = DENSITY * EXTINCTION_PASSAGE_RADIUS;
    light(ctx, x, y, radius * 2, '#9a4affcd');
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#e4aeff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#fbd7ff';
      ctx.fillRect(-2, radius - 9, 4, 14);
    }
    ctx.restore();
  }
  for (const { wx, wy, color, open, number, wall } of arena.controls || []) {
    const r = EXTINCTION_SWITCH_RADIUS * DENSITY;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    if (open) {
      ctx.setLineDash([8, 7]);
      ctx.strokeRect(X(wall.x), Y(wall.y), wall.w * DENSITY, wall.h * DENSITY);
    }
    ctx.translate(X(wx), Y(wy));
    ctx.scale(1, -1);
    light(ctx, 0, 0, r * 1.55, color + (open ? '55' : 'ce'));
    panel(ctx, -r * .8, -r * .8, r * 1.6, r * 1.6, 10, '#081321dd', color);
    ctx.fillStyle = color;
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(open ? '✓' : String(number), 0, 1);
    ctx.restore();
  }
  return { ...material(ctx), density: DENSITY };
}

// Only the ground floor fits on the retracting door. Reuse the actual
// room grid, with its entry in white and destinations in brass.
function roomInlay(ctx, district, color) {
  panel(ctx, 19, 83, 122, 91, 6, '#050e23', color);
  for (const [j, row] of district.plan.entries()) {
    for (const [i, tile] of [...row].entries()) {
      ctx.fillStyle = tile === '#' ? color : tile === 'E' ? '#fff' : /[1-4]/.test(tile) ? '#ffd06e' : '#203251';
      ctx.fillRect(28 + i * 8, 92 + j * 8, 7, 7);
    }
  }
}

function shutterFace({ number, color, district }) {
  const ctx = surface(160, 192);
  ctx.fillStyle = '#10192f';
  ctx.fillRect(0, 0, 160, 192);
  for (let y = 4; y < 188; y += 16) {
    ctx.fillStyle = '#384568';
    ctx.fillRect(4, y, 152, 13);
    ctx.fillStyle = color;
    ctx.fillRect(6, y, 148, 2);
  }
  ctx.lineWidth = 3;
  panel(ctx, 49, 12, 62, 63, 10, '#101d32', color);
  light(ctx, 80, 42, 58, color + '55');
  ctx.fillStyle = color;
  ctx.font = 'bold 44px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(String(number), 80, 59);
  ctx.lineWidth = 5;
  if (district) roomInlay(ctx, district, color);
  else for (const direction of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(80 + direction * 35, 100);
    ctx.lineTo(80 + direction * 56, 120);
    ctx.lineTo(80 + direction * 35, 140);
    ctx.stroke();
  }
  for (const x of [4, 150]) ctx.fillRect(x, 0, 6, 192);
  return material(ctx);
}

function face(kind, side, accent = cyan) {
  const tower = kind === 'pylon';
  const wall = kind === 'wall';
  const height = tower ? 192 : 64;
  const ctx = surface(96, height);
  const stone = ctx.createLinearGradient(0, 0, 96, 0);
  for (const [t, color] of [[0, '#141d30'], [0.12, '#52617c'], [0.46, '#2f3954'], [1, '#10192e']]) stone.addColorStop(t, color);
  ctx.fillStyle = stone;
  ctx.fillRect(0, 0, 96, height);
  for (const y of [0, height - 16]) {
    ctx.fillStyle = '#0e162c'; ctx.fillRect(0, y, 96, 16);
    ctx.fillStyle = '#58657d'; ctx.fillRect(1, y + 3, 94, 9);
    ctx.fillStyle = gold; ctx.fillRect(0, y + 3, 96, 2);
    ctx.fillStyle = '#242439'; ctx.fillRect(0, y + 7, 96, 3);
  }
  panel(ctx, 12, 13, 72, height - 26, 7, '#1d2a43', '#8994b0');
  panel(ctx, 17, 18, 62, height - 36, 5, stone, '#0d1626');
  if (tower) {
    for (const x of [9, 85]) {
      ctx.fillStyle = gold; ctx.fillRect(x, 21, 2, 150);
      ctx.fillStyle = '#ffdda2'; ctx.fillRect(x, 22, 1, 85);
    }
    for (let y = 26; y < height - 20; y += 26) {
      ctx.fillStyle = '#111c2a'; ctx.fillRect(19, y, 58, 2);
      ctx.fillStyle = '#62738b'; ctx.fillRect(19, y + 2, 58, 1);
    }
    panel(ctx, 31, 14, 34, height - 28, 16, '#152139', gold);
    ctx.fillStyle = accent; ctx.fillRect(44, 30, 8, height - 60);
    ctx.fillStyle = '#d4feff'; ctx.fillRect(46, 34, 4, height - 68);
    panel(ctx, 24, 51, 48, 48, 24, '#162b41', '#ffcc80');
    panel(ctx, 34, 61, 28, 28, 14, '#24345b', accent);
    panel(ctx, 40, 67, 16, 16, 8, '#edffff', accent);
    light(ctx, 48, 75, 45, accent + 'aa');
  } else {
    ctx.fillStyle = '#0d172d'; ctx.fillRect(20, 25, 56, 14);
    ctx.fillStyle = wall ? accent : '#ffcb64';
    for (let x = 24; x < 72; x += 8) ctx.fillRect(x, 28, 5, 8);
    light(ctx, 48, 32, 32, wall ? accent + '55' : '#ffad3f77');
  }
  if (side) {
    ctx.fillStyle = '#03092150';
    ctx.fillRect(0, 0, 96, height);
  }
  return material(ctx);
}

// Separate orange fracture seams from gates, loot and the local accent.
// This texture is consumed by both Classic faces and the WebGL batch.
function anchorFace(accent, side) {
  const ctx = surface(96, 192);
  const edge = side ? '#c46333' : '#ff9950';
  ctx.fillStyle = '#161828';
  ctx.fillRect(0, 0, 96, 192);
  ctx.lineWidth = 2;
  panel(ctx, 3, 3, 90, 186, 12, '#432436', edge);
  panel(ctx, 11, 10, 74, 172, 12, '#14243a', '#8e5162');
  for (const offset of [16, 69]) {
    ctx.fillStyle = '#ffb667';
    for (let y = 16; y < 180; y += 14) ctx.fillRect(offset, y, 11, 6);
  }
  ctx.fillStyle = accent;
  ctx.fillRect(43, 13, 10, 166);
  ctx.shadowColor = '#ff6b22';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(44, 0);
  for (const [x, y] of [[45, 37], [70, 52], [50, 79], [58, 107], [27, 128], [54, 158], [40, 192]]) ctx.lineTo(x, y);
  ctx.strokeStyle = '#ffcc84';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.translate(48, 96);
  ctx.scale(1, 1.28);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#1a1b30';
  ctx.fillRect(-26, -26, 52, 52);
  ctx.strokeRect(-26, -26, 52, 52);
  ctx.fillStyle = '#fff0be';
  ctx.fillRect(-12, -12, 24, 24);
  return material(ctx);
}

function prismFace(side) {
  const ctx = surface(96, 128);
  const cyan = '#76fcff';
  ctx.fillStyle = side ? '#142040' : '#113b53';
  ctx.fillRect(0, 0, 96, 128);
  ctx.lineWidth = 2;
  panel(ctx, 3, 3, 90, 122, 8, '#163850', cyan);
  panel(ctx, 12, 8, 72, 112, 14, '#12233f', '#3b8196');
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? '#0d192e' : '#92efff';
    ctx.fillRect(6, i * 10 + 16, 5, 6);
    ctx.fillRect(85, i * 10 + 16, 5, 6);
  }
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#24ffe7';
  ctx.lineWidth = 4;
  ctx.strokeStyle = cyan;
  for (const inset of [0, 12]) {
    ctx.beginPath();
    ctx.moveTo(48, 23 + inset * 1.65);
    ctx.lineTo(79 - inset, 92 - inset);
    ctx.lineTo(17 + inset, 92 - inset);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.fillStyle = '#feffff';
  ctx.fillRect(45, 59, 6, 12);
  return material(ctx);
}

export function createExtinctionMaterials(arena) {
  const panel=fieldPanel(arena);
  const pylon=[face('pylon', false, arena.accent),face('pylon', true, arena.accent)];
  const shutters = Object.fromEntries((arena.controls || []).filter(item => !item.open).map(item => [item.number, shutterFace(item)]));
  if (arena.link && !arena.link.open) shutters.link = shutterFace({ number: '↔', color: arena.accent, district: arena.district });
  return {
    floor: floor(arena),
    shutters,
    ...(arena.obstacles.some(b => b.prism) ? { prism: [prismFace(false), prismFace(true)] } : {}),
    ...(arena.obstacles.some(b => b.anchor) ? { anchor: [anchorFace(arena.accent, false), anchorFace(arena.accent, true)] } : {}),
    panel,
    pylon,
    enamel:panel?.faces||pylon,
    barrier: [face('barrier', false), face('barrier', true)],
    wall: [face('wall', false, arena.accent), face('wall', true, arena.accent)]
  };
}
