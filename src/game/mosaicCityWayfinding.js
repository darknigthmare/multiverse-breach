import { localMapInk } from './mosaicLocalMap.js';
import { getMosaicZoneAnchor, MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';

const circle = Math.PI * 2;

function diamond(ctx, x, y, r, fill, outline) {
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = outline; ctx.stroke();
}

function drawRose(ctx, view, lit, time) {
  const ink = '#06192c', bronze = '#cfa66c';
  const light = lit ? '#ffda88' : view.seen ? '#7ef7da' : '#d9efff';
  ctx.save();
  ctx.translate(view.x, view.y + MOSAIC_PERSON_FOOT_OFFSET);
  ctx.scale(1, .64);
  ctx.lineWidth = 2;
  ctx.fillStyle = ink;
  ctx.strokeStyle = bronze;
  ctx.beginPath(); ctx.arc(0, 0, 36, 0, circle); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#39576e';
  ctx.beginPath(); ctx.arc(0, 0, 29, 0, circle); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    const length = i % 2 ? 34 : 25;
    ctx.fillStyle = view.seen ? light : bronze;
    ctx.beginPath(); ctx.moveTo(-7, -8); ctx.lineTo(0, -length); ctx.lineTo(0, -7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = view.seen ? '#137269' : '#485877';
    ctx.beginPath(); ctx.moveTo(7, -8); ctx.lineTo(0, -length); ctx.lineTo(0, -7); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(view.x, view.y + MOSAIC_PERSON_FOOT_OFFSET);
  ctx.lineWidth = 1.5;
  if (!view.seen) {
    const y = -34 + Math.sin(time * 1.8 + view.number) * 2;
    const glow = ctx.createRadialGradient(0, y, 1, 0, y, 36);
    glow.addColorStop(0, '#e6be5e88'); glow.addColorStop(1, '#e6be5e00');
    ctx.fillStyle = glow;
    ctx.fillRect(-36, y - 36, 72, 72);
    ctx.strokeStyle = bronze;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(0, -3); ctx.stroke();
    diamond(ctx, 0, y, 15, ink, light);
    ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = light; ctx.fillText(String(view.number), 0, y + .5);
  }
  diamond(ctx, 0, 0, 6, view.seen ? light : ink, light);
  ctx.restore();
}

function drawFootpath(ctx, state, time, bearing) {
  const points = bearing?.trail || (state.destination && state.destinationRoute?.points);
  if (!points?.length) return;
  let from = state.player;
  let gap = 10 + (time * 30) % 24;
  const guiding = Boolean(bearing?.vistaId || bearing?.relayId || bearing?.trail);
  const tint = bearing?.crossing ? '#debeff'
    : bearing?.relayId || (bearing?.trail && !state.relayRun?.passed) ? '#ffdb86' : '#a2ffdb';
  ctx.save();
  if (guiding) {
    ctx.beginPath();
    ctx.moveTo(from.x, from.y + MOSAIC_PERSON_FOOT_OFFSET);
    for (const point of points) ctx.lineTo(point.x, point.y + MOSAIC_PERSON_FOOT_OFFSET);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#061927bb';
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = tint + '88';
    ctx.stroke();
  }
  ctx.lineWidth = 1;
  for (const point of points) {
    const dx = point.x - from.x, dy = point.y - from.y;
    const length = Math.hypot(dx, dy);
    for (; gap < length; gap += 24) {
      const x = from.x + dx * gap / length;
      const y = from.y + dy * gap / length + MOSAIC_PERSON_FOOT_OFFSET;
      if (guiding) {
        ctx.save();
        ctx.translate(x, y); ctx.rotate(Math.atan2(dy, dx));
        ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(4, 0); ctx.lineTo(-4, 5); ctx.lineTo(-1, 0);
        ctx.closePath(); ctx.fillStyle = tint; ctx.fill(); ctx.strokeStyle = '#071528'; ctx.stroke();
        ctx.restore();
      } else diamond(ctx, x, y, 3, '#b4fff0', '#09313d');
    }
    gap -= length;
    from = point;
  }
  ctx.restore();
}

// Draw directions under people and all nameplates. Walking points use the
// same foot offset as the street art, even when the player's sprite bobs.
export function drawCityBearings(ctx, state, atlas, bearing, time) {
  drawFootpath(ctx, state, time, bearing);
  for (const view of atlas.views) {
    const goal = !bearing?.crossing && bearing?.vistaId === view.id;
    const justMapped = state.vistaNotice && state.vistaNotice.districtId === atlas.districtId
      && state.vistaNotice.id === view.id && state.vistaNotice.until > state.t;
    if (goal || justMapped) {
      const tint = justMapped && atlas.complete ? '#ffdb86' : '#a2ffdb';
      ctx.save();
      ctx.translate(view.x, view.y + MOSAIC_PERSON_FOOT_OFFSET);
      ctx.scale(1, .64);
      ctx.beginPath(); ctx.arc(0, 0, 46 + Math.sin(time * 2) * 2, 0, circle);
      ctx.strokeStyle = '#082334'; ctx.lineWidth = 6; ctx.stroke();
      ctx.strokeStyle = tint; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        diamond(ctx, 48, 0, 5, tint, '#082334');
      }
      ctx.restore();
    }
    drawRose(ctx, view, atlas.complete || goal, time);
  }
  if (!bearing || bearing.nearby) return;
  ctx.save();
  ctx.translate(state.player.x, state.player.y + MOSAIC_PERSON_FOOT_OFFSET);
  ctx.scale(1, .8);
  ctx.rotate(bearing.angle);
  ctx.translate(31 + 2 * Math.sin(time * 3.2), 0);
  ctx.fillStyle = bearing.kind === 'route' ? '#a2ffdb' : '#ffdb86';
  ctx.strokeStyle = '#071528'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(12, 0); ctx.lineTo(0, 7); ctx.lineTo(3, 0); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawCityMiniStreets(ctx, layout, atlas, zones, rect) {
  const { x, y, w, h, sx, sy } = rect;
  const ink = localMapInk(rect.district);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = ink?.paper || '#061225ed'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = ink?.accent || '#83bfc6'; ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, w, h);
  ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = ink?.street || '#285065';
  for (const path of layout.paths) {
    ctx.lineWidth = Math.max(2, path.width * Math.min(sx, sy) * (ink ? 1 : .72));
    ctx.beginPath();
    for (const [px, py] of path.points) ctx.lineTo(px * sx, py * sy);
    ctx.stroke();
  }
  for (const obj of layout.landmarks) {
    if (obj.kind === 'gate') continue;
    const left = (obj.x - obj.w / 2) * sx, top = (obj.y - obj.h / 2) * sy;
    ctx.fillStyle = ink?.structure || '#3b5264';
    ctx.fillRect(left, top, obj.w * sx, obj.h * sy);
    if (ink) {
      ctx.lineWidth = .75;
      ctx.strokeStyle = ink.accent;
      ctx.strokeRect(left, top, obj.w * sx, obj.h * sy);
    }
  }
  for (const zone of zones) {
    if (!zone.action || ['talk', 'relay', 'lantern'].includes(zone.action)) continue;
    const anchor = getMosaicZoneAnchor(zone);
    const size = ink ? Math.max(3, Math.min(5, w * .035)) : 3;
    const ax = anchor.x * sx - size / 2, ay = anchor.y * sy - size / 2;
    if (ink) {
      ctx.fillStyle = '#051e2a';
      ctx.fillRect(ax - 1, ay - 1, size + 2, size + 2);
    }
    ctx.fillStyle = '#bdefff';
    ctx.fillRect(ax, ay, size, size);
  }
  ctx.lineWidth = 1;
  for (const p of layout.promenades || []) {
    ctx.fillStyle = p.seen ? '#80ffcb' : '#ffda82';
    ctx.beginPath();
    ctx.arc(p.x * sx, p.y * sy, 2.4, 0, circle);
    ctx.fill();
  }
  for (const view of atlas.views) {
    diamond(ctx, view.x * sx, view.y * sy, Math.min(4.5, w * .035),
      view.seen ? '#6cf5d1' : '#171b2e', view.seen ? '#122937' : '#ffd583');
  }
  ctx.restore();
}
