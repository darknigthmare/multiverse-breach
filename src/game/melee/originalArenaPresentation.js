const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

export function drawOriginalArenaCue(ctx, e) {
  const flow = e.realmFlow;
  const { rule, focus, hidden, active, warning } = flow;
  const { accent, secondary, danger } = e.arena.theme;
  const capturing = e.arena.objective === 'capture' && !e.isFixedCustomRoster;
  if (!flow.enabled && !capturing) return;
  ctx.save();
  const stripe = (p, color, dim = false) => {
    ctx.fillStyle = color;
    ctx.globalAlpha = dim ? .2 : .85;
    for (let x = p.x1; x < p.x2 - 6; x += 12) ctx.fillRect(x, p.y - 5, 6, 4);
    ctx.globalAlpha = 1;
  };
  if (focus && hidden !== focus) {
    const broken = ['torii', 'bifrost', 'song', 'breath', 'sand'].includes(rule);
    const color = broken && warning ? danger : capturing ? '#ffdf75' : accent;
    stripe(focus, color);
    const x = (focus.x1 + focus.x2) / 2;
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.font = 'bold 17px monospace';
    ctx.fillText(capturing ? '◆' : broken ? warning ? '!' : '◇' : '↑', x, focus.y - 13);
  }
  if (hidden) stripe(hidden, secondary, true);
  if (flow.enabled && rule === 'midnight') {
    const era = flow.cycle % 4;
    ctx.fillStyle = [accent, secondary, '#d5c2ff', '#ffd770'][era];
    ctx.globalAlpha = .18;
    for (let i = 0; i < 24; i++) {
      const h = e.height * (.03 + ((i * (3 + era) + era) % 7) * .02);
      ctx.fillRect(i * e.width / 24, e.groundY - h, e.width / 26, h);
    }
    ctx.globalAlpha = 1;
  }
  if (flow.enabled && (warning || active || rule === 'lighthouse')) {
    ctx.fillStyle = danger;
    const x = e.width * flow.lane;
    if (['siren', 'steam', 'lighthouse', 'janus'].includes(rule)) {
      const half = e.width * (rule === 'janus' ? .23 : .105);
      const y = rule === 'steam' ? e.groundY - 22 : 75;
      ctx.fillStyle = rule === 'janus' ? secondary : danger;
      ctx.globalAlpha = active ? .24 : .12;
      ctx.fillRect(x - half, y, half * 2, e.groundY - y);
      stripe({ x1: x - half, x2: x + half, y: e.groundY }, rule === 'janus' ? secondary : danger);
      if (rule === 'lighthouse' && active) {
        ctx.fillStyle = accent; ctx.globalAlpha = .32; ctx.fillRect(0, e.groundY - 22, e.width, 24);
      }
    } else if (rule === 'gaze') {
      ctx.font = 'bold 22px monospace';
      ctx.fillText(flow.lane < .5 ? '◉ →' : '← ◉', x - 17, e.height * .42);
    } else if (rule === 'acid') {
      ctx.globalAlpha = active ? .66 : .32;
      for (let i = 20; i < e.width; i += 13) {
        const bottom = Math.min(...e.platforms.filter(p => p.x1 < i && p.x2 > i).map(p => p.y), e.groundY);
        const y = 73 + (flow.phase * .19 + i * 5) % Math.max(1, bottom - 85);
        ctx.fillRect(i, y, 2, 9);
      }
    } else if (rule === 'consensus') {
      e.platforms.slice(1).forEach(p => stripe(p, secondary));
    }
  }
  ctx.restore();
}

export function drawOriginalArenaHud(ctx, e, lang) {
  const f = e.realmFlow;
  if (!f.enabled) return;
  const text = e.arena.realm.hint[lang === 'en' ? 'en' : 'fr'];
  const width = clamp(e.width - 40, 140, 590);
  const left = (e.width - width) / 2;
  ctx.save();
  ctx.fillStyle = 'rgba(5,11,24,.85)'; ctx.fillRect(left, 56, width, 20);
  ctx.fillStyle = '#edf4fc'; ctx.textAlign = 'center';
  ctx.font = 'bold 11px monospace'; ctx.fillText(text, e.width / 2, 70, width - 14);
  ctx.fillStyle = f.warning || f.active ? '#ffd777' : e.arena.theme.accent;
  ctx.fillRect(left, 75, width * f.phase / f.period, 2);
  ctx.restore();
}
