import { hasExtinctionSight, projectExtinctionPoint } from './extinctionArena.js';
import { extinctionFocalLength, extinctionScreenY } from './extinctionPerspective.js';
import { traceExtinctionAnchor, ANCHOR_HP } from './extinctionBreach.js';

// Material and collision volumes live in the main mesh. Overlay only the
// small HP gauges and ejected cores, just like actors in the same scene.
export function drawExtinctionBreach(ctx, state, width, height, lang) {
  if (!state.breach && !state.siege) return;
  const focal = extinctionFocalLength(width);
  const aim = traceExtinctionAnchor(state, state.px, state.py, Math.sin(state.angle) * 24, Math.cos(state.angle) * 24);
  for (const n of [...(state.breach?.nodes || []), ...(state.siege?.nodes || [])]) {
    if (n.taken || (n.prism && !n.hp && state.t - n.brokenAt > 42)) continue;
    const dx = n.wx - state.px, dy = n.wy - state.py;
    const first = n.hp > 0 && traceExtinctionAnchor(state, state.px, state.py, dx, dy, false);
    if (n.hp > 0 ? first?.node !== n : !hasExtinctionSight(state, n)) continue;
    const point = projectExtinctionPoint(first || n, state);
    if (point.camZ < .22 || Math.abs(point.aim) > .86) continue;
    const at = z => extinctionScreenY(point.camZ, z, width, height, state.jumpHeight);
    const x = width / 2 + point.aim * focal;
    const scale = Math.min(1.7, Math.max(.68, focal / (56 * point.camZ)));
    ctx.save();
    if (n.hp) {
      const locked = aim?.node === n;
      const active = state.assault.pending?.anchor === n.id;
      const glow = active ? '#f590ff' : locked ? '#ffebaf' : n.prism ? '#69f9ff' : '#ffa059';
      const y = Math.max(12, Math.min(height - 16, at(n.height) - 6));
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.fillStyle = '#09111de6';
      ctx.fillRect(-21, -6, 42, 6);
      ctx.fillStyle = state.t - n.hit < 7 ? '#ffffff' : glow;
      ctx.fillRect(-20, -5, 40 * n.hp / (n.maxHp || ANCHOR_HP), 4);
      if (locked || active) {
        ctx.fillStyle = '#101728ed';
        ctx.fillRect(-24, -19, 48, 13);
        ctx.fillStyle = glow;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText((n.prism ? '△ ' : '◇ ') + (n.side > 0 ? 'E' : lang === 'fr' ? 'O' : 'W') + ' ' + n.hp, 0, -9);
      }
    } else {
      const t = (state.t - n.brokenAt) / 42;
      const r = Math.min(80, focal * .29 / point.camZ);
      if (t <= 1) {
        // Heavy pieces drop sooner. The effect consumes no combat randomness.
        for (let i = 0; i < 17; i++) {
          const altitude = n.height * (.36 + .36 * Math.sin(i * 5)) + t * (2 + i % 4) - 7 * t * t;
          if (altitude <= 0) continue;
          const size = r * (.22 + .06 * (i % 3));
          ctx.fillStyle = ['#ffc675', '#ff8337', '#d2f6ff'][i % 3];
          ctx.fillRect(x + Math.cos(i * 2.4) * r * (1 + t * 7), at(altitude), size, size * 1.5);
        }
      }
      if (n.prism) {
        ctx.restore();
        continue;
      }
      const y = at(.68 + .086 * Math.sin(state.t * .07));
      ctx.translate(x, y);
      ctx.scale(r, r);
      const glow = ctx.createRadialGradient(0, 0, .3, 0, 0, 2.35);
      glow.addColorStop(0, '#ffb754c4');
      glow.addColorStop(1, '#ff873600');
      ctx.fillStyle = glow;
      ctx.fillRect(-2.35, -2.35, 4.7, 4.7);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#311936';
      ctx.strokeStyle = '#ffaf61';
      ctx.lineWidth = .16;
      ctx.fillRect(-.72, -.72, 1.44, 1.44);
      ctx.strokeRect(-.72, -.72, 1.44, 1.44);
      ctx.fillStyle = '#fff5db';
      ctx.fillRect(-.37, -.37, .74, .74);
    }
    ctx.restore();
  }
}
