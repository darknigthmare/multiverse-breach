import { cueFrame } from './extinctionCueLayout.js';
import { EXTINCTION_TITANS } from './extinctionTitans.js';
import { EXTINCTION_WARDENS } from './extinctionWardens.js';
import { CHAMPION, EXTINCTION_PATTERNS, inExtinctionStrike } from './extinctionAssault.js';
import { projectExtinctionPoint } from './extinctionArena.js';
import { extinctionFocalLength, extinctionScreenY } from './extinctionPerspective.js';

export function extinctionFootprint(p) {
  const { shape, range, size } = EXTINCTION_PATTERNS[p.key];
  const rect = (x, y, dx, dy, length) => [[0, -size], [length, -size], [length, size], [0, size]]
    .map(([u, v]) => ({ wx: x + dx * u + dy * v, wy: y + dy * u - dx * v }));
  if (p.zones) return p.zones.flatMap(zone => {
    const { x, y, dx, dy, length, r, inner } = zone;
    if (zone.kind === 'lane') return [rect(x, y, dx, dy, length)];
    const rim = circle(x, y, r);
    if (!inner) return [rim];
    const hub = circle(x, y, inner);
    return rim.map((v, i) => [v, rim[(i + 1) % rim.length], hub[(i + 1) % rim.length], hub[i]]);
  });
  if (shape === 'lane') return [rect(p.wx, p.wy, p.dx, p.dy, range)];
  if (shape === 'cross') return [rect(p.x - 8, p.y, 1, 0, 16), rect(p.x, p.y - 8, 0, 1, 16)];
  return [circle(shape === 'ring' ? p.wx : p.x, shape === 'ring' ? p.wy : p.y, size)];
}

function circle(x, y, radius) {
  return Array.from({ length: 40 }, (_, i) => ({
    wx: x + radius * Math.cos(i * Math.PI / 20), wy: y + radius * Math.sin(i * Math.PI / 20)
  }));
}

// Clip against the near plane before division, including when the player is
// standing inside the marked footprint. Both terrain paths draw these decals.
function polygon(ctx, state, width, height, points) {
  const vertices = points.map(point => projectExtinctionPoint(point, state));
  const focal = extinctionFocalLength(width), near = .35;
  let previous = vertices.at(-1);
  const emit = (x, z) => ctx.lineTo(width / 2 + x * focal / z,
    extinctionScreenY(z, 0, width, height, state.jumpHeight));
  ctx.beginPath();
  for (const point of vertices) {
    if ((point.camZ < near) !== (previous.camZ < near)) {
      const t = (near - previous.camZ) / (point.camZ - previous.camZ);
      emit(previous.camX + t * (point.camX - previous.camX), near);
    }
    if (point.camZ >= near) emit(point.camX, point.camZ);
    previous = point;
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function drawAssaultGround(ctx, state, width, height) {
  const a = state.assault;
  if (!a || state.phase !== 'running') return;
  const p = a.pending || a.after;
  if (!p && !a.slam && !state.siege?.fissures.length) return;
  ctx.save();
  ctx.lineWidth = 2.5;
  for (const f of state.siege?.fissures || []) {
    const age = Math.max(0, state.t - f.start);
    ctx.strokeStyle = '#91faff';
    ctx.fillStyle = '#34ebfa33';
    polygon(ctx, state, width, height, circle(f.wx, f.wy, f.radius));
    ctx.fillStyle = '#75fff338';
    polygon(ctx, state, width, height, circle(f.wx, f.wy, f.radius * ((age % 30) + 1) / 30));
  }
  if (p) {
    const color = EXTINCTION_PATTERNS[p.key].color;
    const power = Math.min(1, (state.t - p.started) / (p.impact - p.started));
    ctx.strokeStyle = color;
    ctx.fillStyle = color + (power > .76 ? '62' : '33');
    if (!a.pending) ctx.globalAlpha = Math.max(0, 1 - (state.t - p.impact) / 22);
    for (const poly of extinctionFootprint(p)) polygon(ctx, state, width, height, poly);
  }
  if (a.slam) {
    const age = (state.t - a.slam.time) / 18;
    ctx.globalAlpha = Math.max(0, 1 - age);
    ctx.strokeStyle = '#b7fff8';
    ctx.fillStyle = '#40e7f43d';
    polygon(ctx, state, width, height, circle(a.slam.wx, a.slam.wy, 3 * Math.sqrt(age)));
  }
  ctx.restore();
}

export function drawAssaultHud(ctx, state, width, height, lang, alert, units = 1) {
  const a = state.assault;
  if (!a || state.phase !== 'running') return;
  const boss = a.phase && state.enemies.find(e => e.kind === CHAMPION && e.hp > 0);
  const p = a.pending || a.after;
  if (!p && !boss) return;
  const board = cueFrame(ctx.canvas, alert, p);
  const fr = lang === 'fr', scale = Math.min(width / 234, Math.max(.74, Math.min(1.4, units)));
  const y = height / 2 - 24 - (alert ? 52 : 20) * scale;
  ctx.save();
  ctx.setTransform(scale, 0, 0, scale, width / 2, y);
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  if (boss) {
    const offset = p ? -42 : -12;
    if (board?.boss) {
      const b = board.boss;
      ctx.setTransform(b.sx, 0, 0, b.scale, b.x + b.w/2, b.y - offset*b.scale);
    }
    const form = EXTINCTION_TITANS[boss.titan] || EXTINCTION_WARDENS[boss.warden];
    const name = form?.[lang]?.toUpperCase() || 'CHAMPION';
    const phase = a.phase === 1 ? '' : a.phase === 2 ? ' · DRONES ×' + a.drones : fr ? ' · RUPTURE' : ' · BREACH';
    ctx.fillStyle = '#081328ee';
    ctx.fillRect(-104, offset, 208, 25);
    ctx.fillStyle = boss.shieldActive ? '#82e7ff' : '#ffb37d';
    ctx.fillRect(-102, offset + 19, 204 * boss.hp / boss.maxHp, 4);
    ctx.fillText(name + ' ' + ['','I','II','III'][a.phase] + phase + ' · ' + Math.ceil(boss.hp), 0, offset + 14, 198);
  }
  if (p) {
    if (board?.strike) {
      const b = board.strike;
      ctx.setTransform(b.sx, 0, 0, b.scale, b.x + b.w/2, b.y + 14*b.scale);
    } else ctx.setTransform(scale, 0, 0, scale, width / 2, y);
    const spec = EXTINCTION_PATTERNS[p.key], danger = inExtinctionStrike(state, p);
    const color = (a.pending ? danger : p.hit) ? spec.color : '#79f8ce';
    const safe = fr ? 'À L’ABRI' : 'CLEAR';
    const cue = !danger ? safe : spec.cueFr ? (fr ? spec.cueFr : spec.cueEn)
      : spec.shape === 'ring' ? (fr ? 'J · SAUTE' : 'J · JUMP')
      : spec.shape === 'cross' ? (fr ? 'DIAGONALE' : 'DIAGONAL')
      : spec.shape === 'pincer' || spec.shape === 'spores' ? (fr ? 'RECULE' : 'BACK UP')
      : spec.shape === 'crown' ? (fr ? 'SORS' : 'GET OUT') : (fr ? 'DÉCALE' : 'STRAFE');
    const seconds = ((p.impact - state.t) / 60).toFixed(1);
    const label = a.pending ? cue + ' · ' + (fr ? seconds.replace('.', ',') : seconds) + ' s'
      : p.hit ? (fr ? 'IMPACT' : 'HIT') : (fr ? 'ESQUIVE' : 'DODGE');
    ctx.fillStyle = '#081328ee';
    ctx.fillRect(-104, -14, 208, 27);
    ctx.fillStyle = color;
    ctx.fillText((fr ? spec.fr : spec.en).toUpperCase() + ' · ' + label, 0, 3, 198);
    ctx.fillRect(-102, 8, 204 * Math.min(1, (state.t - p.started) / (p.impact - p.started)), 3);
    const heading = Math.atan2(p.wx - state.px, p.wy - state.py) - state.angle;
    ctx.setTransform(1, 0, 0, 1, width / 2, height / 2);
    ctx.rotate(heading);
    ctx.beginPath();
    ctx.moveTo(-5, -19); ctx.lineTo(0, -26); ctx.lineTo(5, -19);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
