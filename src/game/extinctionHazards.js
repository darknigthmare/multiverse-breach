import { cueFrame } from './extinctionCueLayout.js';
import { EXTINCTION_RADAR_RANGE, getExtinctionRadarPoint } from './extinctionFieldDirectives.js';
import { extinctionFocalLength, extinctionScreenY } from './extinctionPerspective.js';
import { getExtinctionApproachRoute, hasExtinctionWalkPath } from './extinctionArena.js';
import { extinctionRouteLength } from './extinctionGuidance.js';

const TAU = 2 * Math.PI;
const inside = (state, zone) => Math.hypot(state.px - zone.wx, state.py - zone.wy) < zone.r;

// Try the direct way out first. Near a wall the closest point on the blast
// perimeter may be unreachable; check both sides for a path inside the arena.
function exitBearing(state, zone) {
  const outward = Math.atan2(state.px - zone.wx, state.py - zone.wy);
  for (let i = 0; i <= 16; i++) {
    for (const side of [1, -1]) {
      const bearing = outward + side * i * Math.PI / 16;
      const dx = zone.wx + Math.sin(bearing) * (zone.r + 0.1) - state.px;
      const dy = zone.wy + Math.cos(bearing) * (zone.r + 0.1) - state.py;
      if (hasExtinctionWalkPath(state, state.px + dx, state.py + dy)) {
        return Math.atan2(dx, dy) - state.angle;
      }
    }
  }
  return Math.atan2(-state.px, 9.5 - state.py) - state.angle;
}

// Compare walking distances to active shelters, including vents and the
// airlock. The closest circle in a straight line can sit behind a wall.
export function getExtinctionRetreat(state, margin) {
  if (!state.arena || !margin?.gap || state.phase !== 'running' || state.hp <= 0) return null;
  let shortest = null;
  for (const area of margin.areas) {
    const dx = area.wx - state.px, dy = area.wy - state.py;
    const distance = Math.hypot(dx, dy);
    const gap = distance - area.r;
    if (shortest && gap >= shortest.metres) continue;
    // Aim barely inside so arriving at the projected point is actually safe.
    const scale = (gap + .001) / distance;
    const goal = { wx: state.px + dx * scale, wy: state.py + dy * scale };
    const direct = hasExtinctionWalkPath(state, goal.wx, goal.wy);
    const points = direct ? [goal] : getExtinctionApproachRoute(state, area, area.r, { requireSight: false });
    if (!points.length) continue;
    const metres = direct ? gap : extinctionRouteLength(state, { points });
    if (!shortest || metres < shortest.metres) shortest = { points, metres };
  }
  return shortest;
}

/** The arrow rotates with the view, including when the hazard is behind it. */
export function getExtinctionHazardAlert(state, margin, lang) {
  if (state.phase !== 'running') return null;
  const glitch = state.glitchZones?.find(zone => zone.timer > 0 && inside(state, zone));
  if (glitch) {
    const seconds = (Math.ceil(glitch.timer / 6) / 10).toFixed(1);
    // A ground jump clears the pulse from tick 6 through tick 25.
    // The pulse resolves before movement on its final tick.
    const jumpNow = state.arena && !state.jumpVelocity && glitch.timer >= 7 && glitch.timer <= 26;
    return {
      label: lang === 'fr' ? (jumpNow ? 'SAUTE' : 'FAILLE') + ' · ' + seconds.replace('.', ',') + ' s'
        : (jumpNow ? 'JUMP' : 'RIFT') + ' · ' + seconds + ' s',
      angle: exitBearing(state, glitch), color: jumpNow ? '#88faff' : '#ff996d', progress: glitch.timer / 120
    };
  }
  if (!margin?.gap) return null;
  const retreat = getExtinctionRetreat(state, margin);
  const next = retreat?.points[0] || margin.nearest;
  const label = margin.active
    ? (lang === 'fr' ? 'MARGE · ' : 'MARGIN · ')
    : (lang === 'fr' ? 'REPLI · ' : 'RETREAT · ');
  return {
    label: label + Math.ceil(retreat?.metres ?? margin.gap) + ' m',
    angle: Math.atan2(next.wx - state.px, next.wy - state.py) - state.angle,
    color: margin.active ? '#ebfaff' : '#ffe49d'
  };
}

// Project the real circle on the same ground plane as pickups. The boundary
// remains visible from inside a rift, even with its centre behind the player.
export function drawExtinctionHazardGround(ctx, state, margin, width, height, projectWorld) {
  if (state.phase !== 'running') return;
  const ring = (area, color) => {
    ctx.strokeStyle = color;
    ctx.beginPath();
    let connected = false;
    for (let i = 0; i <= 64; i++) {
      const theta = TAU * i / 64;
      const p = projectWorld({ wx: area.wx + Math.cos(theta) * area.r, wy: area.wy + Math.sin(theta) * area.r }, state);
      if (p.camZ <= 0.25) { connected = false; continue; }
      const x = width / 2 + p.aim * extinctionFocalLength(width);
      const y = extinctionScreenY(p.camZ, 0, width, height, state.jumpHeight);
      if (connected) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      connected = true;
    }
    ctx.stroke();
  };
  ctx.save();
  ctx.lineWidth = 2;
  for (const area of margin?.areas || []) ring(area, margin.active ? '#aff8ff' : '#ffe49d');
  ctx.lineWidth = 3;
  for (const zone of state.glitchZones || []) ring(zone, inside(state, zone) ? '#ff996d' : '#fb5d55');
  ctx.restore();
}

/** Called inside the radar's frame, under the player, enemy and objective pips. */
export function drawExtinctionHazardRadar(ctx, state, margin, radar) {
  if (state.phase !== 'running' || radar.radius <= 7) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(radar.x, radar.y, radar.radius, 0, TAU);
  ctx.clip();
  if (state.arena) {
    // World units stay exact at the rim. Clipping handles distant structures.
    const scale = (radar.radius - 7) / EXTINCTION_RADAR_RANGE;
    ctx.save();
    ctx.translate(radar.x, radar.y);
    ctx.rotate(-state.angle);
    ctx.scale(scale, -scale);
    ctx.translate(-state.px, -state.py);
    const { minX, minY, maxX, maxY, obstacles, boostPads } = state.arena;
    ctx.strokeStyle = '#638597';
    ctx.lineWidth = 1 / scale;
    ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
    for (const box of obstacles) {
      ctx.fillStyle = box.shutter ? box.color : box.kind === 'pylon' ? '#a9b3cf' : '#dfaa58';
      ctx.fillRect(box.x, box.y, box.w, box.h);
    }
    for (const pad of boostPads) {
      ctx.fillStyle = state.clearedPads?.includes(pad.id) ? '#55ff97' : '#44ebff';
      ctx.fillRect(pad.x, pad.y, pad.w, pad.h);
    }
    ctx.restore();
  }
  const plot = (area, stroke, fill) => {
    const p = getExtinctionRadarPoint(state, area, radar.radius);
    if (!p) return;
    // A circle must clip at the rim, not slide into range like a marker.
    const factor = p.clamped ? p.distance / EXTINCTION_RADAR_RANGE : 1;
    ctx.beginPath();
    ctx.arc(radar.x + p.x * factor, radar.y + p.y * factor, area.r * (radar.radius - 7) / EXTINCTION_RADAR_RANGE, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  };
  for (const area of margin?.areas || []) plot(area, margin.active ? '#aff8ff' : '#ffe49d', 'rgba(78,228,243,0.18)');
  for (const zone of state.glitchZones || []) plot(zone, '#ff996d', 'rgba(251,93,85,0.55)');
  for (const control of state.arena?.controls || []) {
    const p = getExtinctionRadarPoint(state, control, radar.radius);
    if (!p || control.open) continue;
    ctx.fillStyle = control.color;
    ctx.strokeStyle = '#06101f';
    ctx.lineWidth = 1;
    ctx.fillRect(radar.x + p.x - 3, radar.y + p.y - 3, 6, 6);
    ctx.strokeRect(radar.x + p.x - 3, radar.y + p.y - 3, 6, 6);
  }
  for (const gate of state.arena?.gates || []) {
    const p = getExtinctionRadarPoint(state, gate, radar.radius);
    if (!p) continue;
    ctx.strokeStyle = state.gateReadyAt > state.t ? '#a795b1' : '#edb2ff';
    ctx.fillStyle = '#590394';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(radar.x + p.x, radar.y + p.y, 3.5, 0, TAU);
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawExtinctionHazardAlert(ctx, alert, width, height, unitsPerCssPixel = 1) {
  if (!alert) return;
  const scale = Math.min(width / 150, Math.max(0.8, Math.min(1.35, unitsPerCssPixel)));
  ctx.save();
  const b = cueFrame(ctx.canvas, true, false)?.alert;
  if (b) ctx.setTransform(b.sx, 0, 0, b.scale, b.x + b.w/2, b.y + b.h/2);
  else ctx.setTransform(scale, 0, 0, scale, width / 2, height / 2 - 22 - 14 * scale);
  ctx.fillStyle = '#071422';
  ctx.fillRect(-64, -11, 128, 22);
  ctx.strokeStyle = ctx.fillStyle = alert.color;
  ctx.lineWidth = 1;
  ctx.strokeRect(-64, -11, 128, 22);
  if (alert.progress) ctx.fillRect(-64, 9, 128 * alert.progress, 2);
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(alert.label, 9, 4, 100);
  ctx.translate(-51, 0);
  ctx.rotate(alert.angle);
  ctx.beginPath();
  ctx.moveTo(0, -8); ctx.lineTo(6, 6); ctx.lineTo(0, 3); ctx.lineTo(-6, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
