import { kartTopography } from './kartTopography.js';
import { KART_MODEL_SCALE } from './kartModel.js';

// A centreline challenge for ordinary races. It never gives time, speed or
// currency. A miss closes that gate until the next lap, including after a U-turn.
export function makePassages(track) {
  const plan = kartTopography(track);
  if (!plan) return null;
  const gates = [plan.bridge, plan.tunnel].map((span, id) => ({
    ...span, id, y: span.z, angle: Math.atan2(span.tz, span.tx), radius: plan.half * .41
  }));
  return { gates, lap: 0, seen: 0, hits: 0, sum: 0, best: 0, bestLap: 0, notice: null };
}

export function crossPassage(state, x, y, kart, segment, time) {
  if (!state || kart.finished || kart.lap < state.lap) return;
  if (state.lap !== kart.lap) {
    state.lap = kart.lap;
    state.seen = state.sum = state.hits = 0;
  }
  for (const gate of state.gates) {
    if (gate.index !== segment || (state.seen & (1 << gate.id))) continue;
    const dx = kart.x - x, dy = kart.y - y;
    const speed = dx * gate.tx + dy * gate.tz;
    const gap = (gate.x - x) * gate.tx + (gate.y - y) * gate.tz;
    if (!(gap > 0 && speed >= gap) || dx * dx + dy * dy > 32 ** 2) continue;
    const across = (y + dy * gap / speed - gate.y) * gate.tx - (x + dx * gap / speed - gate.x) * gate.tz;
    if (!(Math.abs(across) < gate.radius * 3)) continue;
    state.seen |= 1 << gate.id;
    const hit = Math.abs(across) <= gate.radius;
    const score = hit ? Math.max(1, Math.round(100 * (1 - Math.abs(across) / gate.radius))) : 0;
    if (hit) {
      state.sum += score;
      state.hits++;
      if (state.hits === 2 && Math.round(state.sum / 2) > state.best) {
        state.best = Math.round(state.sum / 2);
        state.bestLap = kart.lap + 1;
      }
    }
    state.notice = { until: time + 1.65, gate, hit, across, score };
  }
}

export function passageHint(state, kart, segment, time, lang, compact = false) {
  if (!state) return '';
  const en = lang === 'en', name = en ? 1 : 0;
  // Keep distance and feedback visible on the narrow race strip. The
  // longer location label remains available in the route book and school.
  const short=gate=>{
    const value=gate.name[name];
    if(!compact||value.length<=26)return value;
    const title=value.split(' · ')[0];
    return title.length>26?title.slice(0,25).trimEnd()+'…':title;
  };
  if (time < state.notice?.until) {
    const { gate, hit } = state.notice;
    return short(gate) + ' · ' + (hit ? state.hits === 2 ? Math.round(state.sum / 2) + '/100'
      : '1/2' : en ? 'Miss' : 'Manqué');
  }
  for (const gate of state.gates) {
    if (gate.index !== segment || (state.seen & (1 << gate.id))) continue;
    const ahead = (gate.x - kart.x) * gate.tx + (gate.y - kart.y) * gate.tz;
    if (ahead > 0) return short(gate) + ' · ' + Math.ceil(ahead / KART_MODEL_SCALE) + ' m';
  }
  return '';
}

export function drawPassage(ctx, x, y, radius, angle, scaleY = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(radius, radius * scaleY);
  ctx.lineWidth = .16;
  ctx.strokeStyle = '#12213b';
  for (const width of [.23, .105]) {
    ctx.beginPath();
    for (const s of [-1, 1]) {
      ctx.moveTo(s * .53, -.55);
      ctx.lineTo(s, 0);
      ctx.lineTo(s * .53, .55);
    }
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.strokeStyle = '#fff59e';
  }
  ctx.restore();
}
