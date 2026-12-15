import { MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';
import { cityFlowPoint } from './mosaicCityFlow.js';

const tau = Math.PI * 2;
const ink = '#06182a', violet = '#d4afff', mint = '#75fddd';

export function drawCityFlow(ctx, state, flow, time) {
  const run = state.flowRun;
  if (!run) return;
  const focus = cityFlowPoint(flow, run);
  ctx.save();
  ctx.translate(0, MOSAIC_PERSON_FOOT_OFFSET);
  // Numbered enamel inlays stay on the ground below actors and nameplates.
  for (let i = 0; i < flow.points.length; i++) {
    const point = cityFlowPoint(flow, run, i);
    const active = point === focus;
    const tint = i < run.next ? mint : active ? '#ffdf9a' : violet;
    ctx.save();
    ctx.translate(point.x, point.y);
    ctx.globalAlpha = active ? 1 : .65;
    ctx.scale(1, .68);
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, tau);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.strokeStyle = tint;
    ctx.lineWidth = 3;
    ctx.stroke();
    if (active) {
      const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 59);
      glow.addColorStop(0, '#ffb54c88'); glow.addColorStop(1, '#ffb54c00');
      ctx.fillStyle = glow; ctx.fillRect(-60, -60, 120, 120);
      ctx.save();
      ctx.rotate(time * .65);
      for (let j = 0; j < 4; j++) {
        ctx.beginPath(); ctx.arc(0, 0, 44, 0, 1.12); ctx.stroke(); ctx.rotate(tau / 4);
      }
      ctx.restore();
    }
    ctx.scale(1, 1 / .68);
    ctx.font = 'bold 21px monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = tint; ctx.fillText(i < run.next ? '✓' : String(i + 1), 0, 1);
    ctx.restore();
  }
  if (run.until > state.t) {
    const left = Math.min(1, (run.until - state.t) / run.window);
    ctx.translate(state.player.x, state.player.y);
    ctx.scale(1, .54);
    ctx.beginPath(); ctx.arc(0, 0, 27, 0, tau);
    ctx.lineWidth = 6; ctx.strokeStyle = ink; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 27, -tau / 4, tau * (left - .25));
    ctx.lineWidth = 4; ctx.strokeStyle = left < .25 ? '#ffb770' : mint; ctx.stroke();
  }
  ctx.restore();
}

export function drawFlowMap(ctx, state, flow, x, y, sx, sy) {
  const run = state.flowRun;
  if (!run) return;
  ctx.save();
  ctx.beginPath();
  for (const p of flow.points) ctx.lineTo(x + p.x * sx, y + p.y * sy);
  ctx.strokeStyle = violet; ctx.lineWidth = 1; ctx.stroke();
  for (let i = 0; i < flow.points.length; i++) {
    const p = cityFlowPoint(flow, run, i);
    ctx.beginPath(); ctx.arc(x + p.x * sx, y + p.y * sy, run.next === i ? 4 : 2.5, 0, tau);
    ctx.fillStyle = run.next === i ? '#ffdf9a' : run.next > i ? mint : violet;
    ctx.fill(); ctx.strokeStyle = ink; ctx.stroke();
  }
  ctx.restore();
}
