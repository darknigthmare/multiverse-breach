const gold = '#ffdb8d';
const dark = '#09111e';
const glyphs = {
  defense: '⬡', stealth: '↓', glide: '↘', ascent: '↑', duel: '◆',
  signal: '↔', outage: '!', surge: '»', freight: '■'
};

function padStatus(f, i) {
  if (f.lit !== null && f.lit !== i) return 'off';
  return f.realm.window && !f.active ? 'wait' : 'on';
}

// A strip cut into the deck and a letter below the feet remain readable
// even while a fighter covers the beacon. A dashed strip means standby.
export function drawDistrictCue(ctx, flow) {
  if (!flow.enabled) return;
  const { accent, mode } = flow.realm;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 13px monospace';
  flow.marks.forEach(({ x, y, half }, i) => {
    const status = padStatus(flow, i);
    const color = status === 'off' ? '#95a5b6' : status === 'wait' ? gold : accent;
    ctx.fillStyle = dark;
    ctx.fillRect(x - half - 2, y - 4, half * 2 + 4, 10);
    ctx.fillRect(x - 18, y + 4, 36, 16);
    ctx.fillStyle = color;
    if (status === 'on') ctx.fillRect(x - half, y - 2, half * 2, 5);
    else for (let l = -half; l < half; l += 8) ctx.fillRect(x + l, y, 4, 2);
    ctx.fillText('AB'[i] + ' ' + (status === 'off' ? '×' : status === 'wait' ? '…' : glyphs[mode]), x, y + 16);
    if (status === 'off') return;
    for (const dir of [-1, 1]) {
      const col = x + dir * (half - 2);
      ctx.fillRect(col - 2, y - 12, 4, 12);
      ctx.fillRect(col - (dir > 0 ? 9 : 2), y - 14, 11, 3);
    }
    ctx.globalAlpha = status === 'on' ? .14 : .05;
    ctx.fillRect(x - half, y - 32, half * 2, 28);
    ctx.globalAlpha = 1;
  });
  ctx.restore();
}

function progress(flow, actor) {
  if (flow.hits.has(actor)) return '✓';
  const state = flow.attempts.get(actor);
  if (flow.realm.hold) return Math.floor(100 * (state?.held || 0) / flow.realm.hold) + '%';
  if (flow.realm.count > 1) return state?.next != null ? '→ ' + 'AB'[state.next] : 'A/B';
  if (flow.realm.window && !flow.active) return '…';
  return '→ ' + 'AB'[flow.lit];
}

// The upper strip is reserved for the arena objective and stage alerts. The
// lower ribbon sits below the grip markers, never over the travelling actors.
export function drawDistrictHud(ctx, e, lang) {
  const f = e.realmFlow;
  if (!f.enabled || e.gameOver || e.isPreMatchLocked() || e.preMatchReleaseCueMs > 0) return;
  const l = lang === 'en' ? 'en' : 'fr', fr = l === 'fr';
  const { accent, task, bonus, charge } = f.realm;
  const name = f.lit === null ? f.realm.title[l] : 'AB'[f.lit] + ' · ' + f.marks[f.lit].label[l];
  const w = Math.min(e.width - 22, 748), x = (e.width - w) / 2, y = e.height - 44;
  const player = fr ? 'J' : 'P';
  const status = player + '1 ' + progress(f, e.getActiveHero()) +
    (e.isLocalP2 ? '  ' + player + '2 ' + progress(f, e.getActiveOpponent()) : '');
  const duration = Math.ceil(f.remaining / 100) / 10;
  const timer = (fr ? duration.toFixed(1).replace('.', ',') : duration.toFixed(1)) + ' s';
  const gain = '+' + charge * f.scale + (fr ? ' spécial · ' : ' special · ') + bonus[l];
  ctx.save();
  ctx.fillStyle = 'rgba(5,13,25,.94)';
  ctx.fillRect(x, y, w, 41);
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, 4, 41);
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(name, x + 12, y + 15, w * .56);
  ctx.fillStyle = '#fcfcff';
  ctx.fillText(task[l], x + 12, y + 33, w * .65);
  ctx.textAlign = 'right';
  ctx.fillStyle = gold;
  ctx.fillText(status + '    ' + timer, x + w - 10, y + 15, w * .37);
  ctx.fillStyle = accent;
  ctx.fillText(gain, x + w - 10, y + 33, w * .29);
  ctx.fillStyle = f.active || f.remaining <= 1200 ? gold : accent;
  ctx.fillRect(x, y + 39, w * f.remaining / f.period, 3);
  ctx.restore();
}
