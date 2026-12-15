import { campaignKind, convoyGoals, proofStatus } from './tacticsCampaignFields.js';

const blue = '#7edfff', mint = '#70ffca', orange = '#ff9d73';

export function drawCampaignPlatform(e, ctx) {
  const corners = e.getBoardPolygon();
  const accent = e.battlefield.campaignAccent;
  const offset = 10 * e.cameraZoom;
  const front = corners.slice(2);
  ctx.save();
  e.tracePolygonPath(ctx, [...front, ...front.slice().reverse().map(p => ({ x:p.x, y:p.y + offset }))]);
  ctx.fillStyle = '#040d18';
  ctx.fill();
  ctx.strokeStyle = accent + '96';
  ctx.lineWidth = 2;
  ctx.stroke();
  const floor = ctx.createLinearGradient(0, corners[0].y, 0, corners[2].y);
  floor.addColorStop(0, '#263b51');
  floor.addColorStop(1, '#0d2034');
  e.tracePolygonPath(ctx, corners);
  ctx.fillStyle = floor;
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.stroke();
  ctx.clip();
  ctx.fillStyle = accent + '0a';
  for (let y = 0; y < e.rows; y++) for (let x = y % 2; x < e.cols; x += 2) {
    e.traceCellPath(ctx, x, y, 4);
    ctx.fill();
  }
  ctx.restore();
}

const route = (e, ctx, points, color, width) => {
  ctx.beginPath();
  for (const [i, [x, y]] of points.entries()) {
    const p = e.gridToScreen(x, y);
    if (i) ctx.lineTo(p.x, p.y);
    else ctx.moveTo(p.x, p.y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
};

export function drawCampaignRoutes(e, ctx) {
  const kind = campaignKind(e);
  const tint = e.battlefield.campaignAccent;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (kind === 'relay') {
    // A crossing before and after the breach makes both detours explicit.
    for (const row of [1, 3]) {
      const track = [[1,2],[1,row],[8,row]];
      route(e, ctx, track, '#032731', 15 * e.cameraZoom);
      route(e, ctx, track, tint + '8a', 5 * e.cameraZoom);
    }
    for (const column of [3, 6]) route(e, ctx, [[column,1],[column,3]], tint + '8a', 3);
  } else if (kind === 'proof') {
    route(e, ctx, [[2,1],[4,2],[2,4],[2,1]], tint + '94', 4 * e.cameraZoom);
  } else if (kind === 'gates') {
    const safe = e.tiles.find(t => t.type === 'heal');
    if (safe) for (const gate of e.tiles.filter(t => t.type === 'portalSpawn')) {
      route(e, ctx, [[safe.x,safe.y],[gate.x,gate.y]], tint + '90', 3 * e.cameraZoom);
    }
  } else if (kind === 'locks') {
    for (const pad of e.tiles.filter(t => t.type === 'objective')) {
      const link = e.tiles.find(t => t.mark === pad.mark.toLowerCase());
      route(e, ctx, [[pad.x,pad.y],[link.x,link.y]], tint, 4 * e.cameraZoom);
    }
  }
  ctx.restore();
}

export function drawCampaignMarkers(e, ctx) {
  const kind = campaignKind(e);
  const accent = e.battlefield.campaignAccent;
  const nextRelay = kind === 'relay' && convoyGoals(e);
  const proof = kind === 'proof' && proofStatus(e, e.heroes.filter(h => h.currentHp > 0));
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const t of e.tiles) {
    const { x, y, type, mark } = t;
    const center = e.gridToScreen(x, y);
    const size = Math.min(e.cellH, e.cellW);
    if (type === 'blocked') {
      const base = e.getCellPolygon(x, y, 5);
      const top = base.map(p => ({ x:p.x, y:p.y - size * .25 }));
      e.tracePolygonPath(ctx, [top[3], top[2], base[2], base[3]]);
      ctx.fillStyle = '#060f1c';
      ctx.fill();
      e.tracePolygonPath(ctx, top);
      ctx.fillStyle = '#304259';
      ctx.fill();
      ctx.strokeStyle = '#92a9bc';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = mark === '#' ? '#a9c1d0' : accent;
      ctx.font = '900 ' + Math.round(size * .4) + 'px monospace';
      ctx.fillText(mark === '#' ? '×' : mark.toUpperCase(), center.x, center.y - size * .25);
      continue;
    }
    const site = type === 'objective';
    const gate = type === 'portalSpawn';
    const relay = mark === '1' || mark === '2' || mark === '>';
    const done = t.activated || (kind === 'gates' && type === 'lightCover' && (mark === '*' || mark === '+'))
      || (relay && Number(mark) <= e.objectiveProgress);
    const aliveEcho = proof && proof.echoes.includes(t);
    const symbol = done || aliveEcho ? '✓' : site ? mark : gate ? '×' : relay ? (mark === '>' ? '→' : 'R' + mark)
      : type === 'heal' ? '+' : type === 'hazard' ? '!' : type === 'high' ? '↑' : '';
    const tint = done || aliveEcho || type === 'heal' ? mint : type === 'hazard' ? orange
      : gate || site || (relay && nextRelay.includes(t)) ? accent : blue;
    if (!symbol) {
      // One or two chevrons distinguish light and heavy cover.
      ctx.strokeStyle = blue;
      ctx.lineWidth = 3 * e.cameraZoom;
      for (let i = 0; i < (type === 'heavyCover' ? 2 : 1); i++) {
        const cy = center.y - size * (.15 - i * .18);
        ctx.beginPath();
        ctx.moveTo(center.x - size * .22, cy - size * .12);
        ctx.lineTo(center.x, cy);
        ctx.lineTo(center.x + size * .22, cy - size * .12);
        ctx.stroke();
      }
      continue;
    }
    const radius = size * (site || gate || relay ? .32 : .25);
    const cy = center.y - size * .06;
    ctx.fillStyle = '#06152a';
    ctx.strokeStyle = tint;
    ctx.lineWidth = 3 * e.cameraZoom;
    ctx.beginPath();
    if (site || relay) ctx.rect(center.x - radius, cy - radius, radius * 2, radius * 2);
    else ctx.arc(center.x, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tint;
    ctx.font = '900 ' + Math.round(radius * (symbol.length > 1 ? 1 : 1.6)) + 'px monospace';
    ctx.fillText(symbol, center.x, cy + 1);
  }
  ctx.restore();
}
