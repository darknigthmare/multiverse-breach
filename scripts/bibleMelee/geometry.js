// Shared by the offline atlas and the comparison tests against the live engine.
export function referenceFrame(pool, config, sequence, time) {
  const events = pool[config.events] || [];
  let layout = 0, effect = null;
  for (const [at, index, third, map] of sequence) {
    const event = events[index];
    if (time >= at) layout = map;
    if (time >= at - event.telegraphMs && time < at + event.activeMs)
      effect = { event, third, warning: time < at };
  }
  const realm = pool[config.realm];
  const phase = realm ? time % realm.period : 0;
  const active = realm && phase >= realm.period - 1050;
  const warning = realm && !active && phase >= realm.period - 2300;
  const cycle = realm ? Math.floor(time / realm.period) : 0;
  const state = realm?.cycles[cycle % realm.cycles.length];
  const hidden = active ? state?.activeHidden : state?.hidden;
  const lane = realm?.rule === 'lighthouse' ? .16 + .68 * phase / realm.period : state?.lane;
  const decks = pool[config.maps[layout]].map((p, i) => {
    const m = p.motion;
    // Hidden decks stop moving. The engine restores them after the movement
    // update at the next cycle boundary, then advances them on the following tick.
    const returning = cycle > 0 && phase < 1000 / 60 && realm.cycles[(cycle - 1) % realm.cycles.length].activeHidden === i;
    const sample = returning ? cycle * realm.period - 1050 : hidden === i && active ? (cycle + 1) * realm.period - 1050 : time;
    const wave = m ? Math.sin(sample / Math.max(2800, m.periodMs || 4600) * 2 * Math.PI + (m.phase || 0)) * Math.max(8, m.range || 24) : 0;
    return { ...p, index: i, hidden: i === hidden,
      x1: m?.axis === 'x' ? p.baseX1 + wave : p.x1,
      x2: m?.axis === 'x' ? p.baseX2 + wave : p.x2,
      y: m?.axis === 'y' ? p.baseY + wave : state?.y[i] ?? p.y };
  });
  return { layout, effect, decks, focus: decks[state?.focus], lane, active, warning, cycle };
}

export function jumpTrace(width, height, config, field, decks, support, direction) {
  let x = (support.x1 + support.x2) / 2, y = support.y, vy = config.jump;
  const trial = config.trial != null;
  const edge = trial ? 24 : 20;
  const points = [[x, y]];
  const pad = support.kind === 'main' && field?.pads.some(r => Math.abs(x - width * r) <= width * .04);
  if (pad) vy = -Math.sqrt(2 * config.gravity * (support.y - height * (field.type === 'line' ? .22 : .33))) - config.gravity * .5;
  for (let n = 0; n < 180; n++) {
    const old = y;
    vy += config.gravity;
    y += vy;
    x = Math.max(edge, Math.min(width - edge, x + direction * (trial ? 2.8 : 4)));
    const land = decks.find(p => !p.hidden && x >= p.x1 && x <= p.x2 && vy >= 0
      && (trial ? y >= p.y : old <= p.y + 5 && y >= p.y - 2));
    points.push([x, land?.y ?? y]);
    if (land || y > height + 72) return { points, land, pad };
  }
  return { points, pad };
}
