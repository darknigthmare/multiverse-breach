import { getMosaicCityLayout } from './mosaicCityLayout.js';
import { drawMosaicArrival } from './mosaicCityTerrain.js';
import { relaySeconds } from './mosaicCityRelays.js';

// The accessible atlas already filters DLC, unknown vista IDs and invalid times.
// Derive each print from that snapshot. Older visits count without a new save key.
export function cityAlbum(entries) {
  const districts = entries.filter(entry => entry.district.place?.biome);
  const cards = districts.filter(entry => entry.complete).map(({district, relay}) => ({
    district, relay, tier: !relay.opened ? 'bronze' : relay.bestMs ? 'gold' : 'silver'
  }));
  return { cards, total: districts.length, gold: cards.filter(card => card.tier === 'gold').length };
}

export const printName = (tier, fr) => ({
  bronze: 'Bronze', silver: fr ? 'Argent' : 'Silver', gold: fr ? 'Or' : 'Gold'
})[tier];

// The postmark traces the same five rings as the playable time trial.
function postmark(ctx, points, ink) {
  const left = Math.min(...points.map(p => p.x)), top = Math.min(...points.map(p => p.y));
  const w = Math.max(...points.map(p => p.x)) - left, h = Math.max(...points.map(p => p.y)) - top;
  const scale = 136 / Math.max(w, h, 1);
  ctx.save();
  ctx.translate(1033, 137);
  ctx.rotate(-0.09);
  ctx.fillStyle = '#091d2a';
  ctx.fillRect(-94, -83, 188, 166);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  ctx.setLineDash([6, 6]);
  ctx.strokeRect(-92, -81, 184, 162);
  ctx.setLineDash([]);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  const dots = points.map(p => [(p.x - left - w/2)*scale, (p.y - top - h/2)*scale*0.8]);
  for (const [x,y] of dots) ctx.lineTo(x,y);
  ctx.stroke();
  for (const [x,y] of dots) {
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI*2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export const PRINT_WIDTH = 1200, PRINT_HEIGHT = 840;
export function drawCityPostcard(ctx, {district, relay, tier}, fr) {
  const layout = getMosaicCityLayout(district, { cityRelays: { [district.id]: relay } });
  const ink = { bronze: '#ffb387', silver: '#c4e6f5', gold: '#ffdb77' }[tier];
  ctx.save();
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT);
  ctx.fillStyle = '#071d2b';
  ctx.fillRect(14, 14, 1172, 812);
  ctx.save();
  ctx.beginPath();
  ctx.rect(26, 26, 1148, 629);
  ctx.clip();
  ctx.scale(1, 700 / PRINT_HEIGHT);
  drawMosaicArrival(ctx, district, layout);
  ctx.restore();
  postmark(ctx, layout.flow.points, ink);
  ctx.fillStyle = ink;
  ctx.font = 'bold 22px monospace';
  ctx.fillText('CITÉ-MOSAÏQUE    /    ' + district.universe.toUpperCase(), 44, 698, 820);
  ctx.fillStyle = '#fffbee';
  ctx.font = 'bold 51px sans-serif';
  ctx.fillText(district.label, 42, 758, 872);
  ctx.fillStyle = '#acd2d4';
  ctx.font = '25px sans-serif';
  ctx.fillText(fr ? layout.flow.fr : layout.flow.en, 44, 798, 870);
  ctx.fillStyle = ink;
  ctx.textAlign = 'right';
  ctx.font = 'bold 31px monospace';
  ctx.fillText(printName(tier, fr).toUpperCase(), 1156, 743);
  ctx.font = 'bold 23px monospace';
  ctx.fillText(relay.bestMs ? relaySeconds(relay.bestMs) : '◆ ◆ ◆', 1156, 782);
  ctx.restore();
}
