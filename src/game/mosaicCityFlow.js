// A run is local to the current visit. Only a full crossing is recorded.
// Frames are the city's simulation ticks, so opening the map stops the clock.
const stride = 2.35;
const radius = 34;
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export function startCityFlow(district, reverse = false) {
  return { districtId: district.id, reverse, next: 0, chain: 0, longest: 0, start: null, until: null };
}

export function cityFlowPoint(flow, run, index = run.next) {
  return flow.points[run.reverse ? flow.points.length - index - 1 : index];
}

export function cityFlowSpeed(run, tick) {
  if (!run?.next || (run.until != null && tick > run.until)) return stride;
  return 2.85 + run.chain * 0.25;
}

export function cityFlowBest(progress, districtId, reverse) {
  const best = progress?.cityFlows?.[districtId]?.[reverse ? 'back' : 'out'];
  return Number.isSafeInteger(best?.ms) && best.ms > 0 && Number.isInteger(best.chain)
    && best.chain >= 0 && best.chain <= 4 ? best : null;
}

// More time on long diagonals. Each ring restores the current, so missing
// the beat costs the chain but never forces a restart or erases a record.
function allowance(flow, run) {
  const gap = distance(cityFlowPoint(flow, run, run.next - 1), cityFlowPoint(flow, run));
  return 55 + Math.ceil(gap / (2.85 + run.chain * 0.25));
}

export function advanceCityFlow(run, flow, progress, { districtId, tick, elapsedMs, from, to }) {
  if (!run || run.districtId !== districtId || !Number.isFinite(tick) || tick < 0
    || !Number.isFinite(elapsedMs) || elapsedMs <= 0 || elapsedMs > 50) return null;
  const step = distance(from, to);
  if (!(step > 0 && step <= cityFlowSpeed(run, tick) * 60 * elapsedMs / 1000 + 0.001)) return null;
  if (run.next === 1 && run.start == null) {
    const window = allowance(flow, run);
    return { run: { ...run, start: tick, until: tick + window, window } };
  }
  if (distance(to, cityFlowPoint(flow, run)) > radius) return null;
  if (!run.next) return { run: { ...run, next: 1 }, event: 'ready' };
  if (!(tick > run.start)) return null;
  const chain = tick <= run.until ? run.chain + 1 : 0;
  const longest = Math.max(run.longest, chain);
  const next = { ...run, next: run.next + 1, chain, longest };
  if (next.next < flow.points.length) {
    const window = allowance(flow, next);
    return { run: { ...next, window, until: tick + window }, event: chain ? 'linked' : 'restart' };
  }
  const ms = Math.round((tick - run.start) * 1000 / 60);
  if (!Number.isSafeInteger(ms) || ms <= 0) return null;
  const previous = cityFlowBest(progress, districtId, run.reverse);
  const best = { ms: Math.min(previous?.ms ?? ms, ms), chain: Math.max(previous?.chain || 0, longest) };
  const key = run.reverse ? 'back' : 'out';
  const record = !previous || previous.ms > ms || previous.chain < longest;
  return { run: null, event: 'finish', ms, longest, record, progress: record ? { ...progress,
    cityFlows: { ...progress.cityFlows, [districtId]: { ...progress.cityFlows?.[districtId], [key]: best } }
  } : progress };
}

export function cityFlowMessage(result, lang) {
  const fr = lang === 'fr';
  switch (result.event) {
    case 'ready': return fr ? 'Prêt ! Avance pour lancer la traversée.' : 'Ready! Move to start the crossing.';
    case 'linked': return (fr ? 'Élan ×' : 'Flow ×') + result.run.chain;
    case 'restart': return fr ? 'Élan repris. Enchaîne le prochain anneau !' : 'Flow restored. Link the next ring!';
    case 'finish': return [
      result.longest === 4 ? (fr ? 'Traversée parfaite' : 'Perfect crossing') : (fr ? 'Arrivée' : 'Finish'),
      (result.ms / 1000).toFixed(2) + ' s', (fr ? 'Série ' : 'Chain ') + result.longest + '/4',
      result.record && (fr ? 'Record !' : 'Best!')
    ].filter(Boolean).join(' · ');
    default: return fr ? 'Rejoins le premier anneau.' : 'Reach the first ring.';
  }
}

export function cityFlowReading(flow, run, tick, lang) {
  const fr = lang === 'fr';
  const left = run.until == null ? null : Math.max(0, Math.ceil((run.until - tick) / 60));
  const title = !run.next ? (fr ? 'Départ' : 'Start') : left == null ? (fr ? 'Avance !' : 'Move!')
    : left ? (fr ? 'Élan' : 'Flow') + ' ×' + (run.chain + 1) + ' · ' + left + ' s'
      : (fr ? 'Relance' : 'Recharge');
  return { ...cityFlowPoint(flow, run), title, next: run.next };
}

// Finish a pair before suggesting a new district. Hidden destinations have
// no influence on either the total or the suggested route.
export function summarizeCityFlows(entries, progress) {
  let done = 0, perfect = 0, next = null;
  for (const { district } of entries) {
    const out = cityFlowBest(progress, district.id, false);
    const back = cityFlowBest(progress, district.id, true);
    done += Number(Boolean(out)) + Number(Boolean(back));
    perfect += Number(out?.chain === 4) + Number(back?.chain === 4);
    if (out && back) continue;
    const partial = Boolean(out || back);
    if (!next || (partial && !next.partial)) next = { district, id: out ? 'back' : 'out', partial };
  }
  return { done, perfect, total: entries.length * 2, next };
}
