import { KART_MODEL_SCALE } from './kartModel.js';

// The dot on the map tracks the objective, independently of the adjacent
// racer in the lap bar. All gaps follow the road, including completed laps.
export function kartObjectiveGuide(race) {
  const { objective, player, opponents, track, lang, time } = race;
  if (!objective || race.raceState !== 'running' || player.finished || objective.complete || objective.failed) return null;
  const fr = lang === 'fr';
  const length = track.pathMetrics.totalLength;
  const metres = gap => Math.round(Math.abs(gap) * length / KART_MODEL_SCALE);
  if (objective.type === 'podium' || objective.type === 'beatRival') {
    const cut = objective.targetRank || 3;
    const rival = objective.type === 'beatRival'
      ? opponents.find(kart => kart.id === objective.rivalId)
      : opponents.find(kart => kart.rank === (player.rank <= cut ? cut + 1 : cut));
    if (!rival) return null;
    const ahead = player.rank < rival.rank;
    const gap = metres(player.progress - rival.progress);
    const action = ahead ? (fr ? 'Marge' : 'Lead') : (fr ? 'Retard' : 'Gap');
    const name = objective.rivalName || rival.name;
    const title = 'P' + rival.rank + ' · ' + name;
    return { title, point: rival.finished ? null : rival,
      text: rival.finished ? (fr ? 'Déjà arrivé' : 'Finished') : action + ' ' + gap + ' m',
      color: ahead ? '#79ffdc' : '#ffb881' };
  }
  if (objective.type === 'timeLimit') {
    // Compare against an even pace over the whole race, not a prediction.
    const pace = time / objective.seconds * track.laps;
    const margin = (player.progress - pace) * objective.seconds / track.laps;
    const seconds = Math.abs(margin).toFixed(1);
    return {
      title: fr ? 'Rythme cible' : 'Target pace',
      text: (margin >= 0 ? (fr ? 'Avance ' : 'Ahead ') : (fr ? 'Retard ' : 'Behind '))
        + (fr ? seconds.replace('.', ',') : seconds) + ' s',
      point: race.getTrackPointAhead({ segment: 0, t: 0 }, pace % 1 * length),
      color: margin >= 0 ? '#79ffdc' : '#ffb881'
    };
  }
  let next = null;
  for (const marker of objective.markers || []) {
    if (marker.collected) continue;
    const road = race.getClosestRoadPoint(marker.x, marker.y);
    const delta = race.getRouteProgress(road) - player.routeProgress;
    const gap = delta < 0 ? delta + 1 : delta;
    if (delta < 0 && player.lap + 1 >= track.laps) continue;
    if (next && gap >= next.gap) continue;
    const offset = (marker.y - road.y) * Math.cos(road.angle) - (marker.x - road.x) * Math.sin(road.angle);
    const side = Math.abs(offset) < marker.r / 2 ? (fr ? 'Centre' : 'Center')
      : offset > 0 ? (fr ? 'Droite' : 'Right') : (fr ? 'Gauche' : 'Left');
    const title = objective.type === 'closePortals' ? (fr ? 'Portail' : 'Portal') : 'Fragment';
    next = { point: marker, gap, color: '#fff1a0',
      title: delta < 0 ? (fr ? 'Tour suivant' : 'Next lap') : title,
      text: side + ' · ' + metres(gap) + ' m' };
  }
  return next || { title: fr ? 'Dernier tour' : 'Final lap', text: fr ? 'Cibles dépassées' : 'Targets passed', color: '#ffb881' };
}

export function drawObjectivePin(ctx, x, y, size, color) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - size, y - size * .55);
  ctx.lineTo(x, y);
  ctx.lineTo(x + size, y - size * .55);
  ctx.strokeStyle = '#081727';
  ctx.lineWidth = size * .68;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = size * .35;
  ctx.stroke();
  ctx.restore();
}

export function drawObjectiveReadout(ctx, target, bounds, width, height, compact) {
  const { x, y } = bounds;
  const center = x + bounds.width * .5;
  const bottom = y + bounds.height;
  ctx.save();
  if (target.point) {
    const px = x + target.point.x * bounds.width / width;
    const py = y + target.point.y * bounds.height / height;
    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#081727';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = target.color;
    ctx.stroke();
    drawObjectivePin(ctx, px, py - 8, 5, target.color);
  }
  ctx.fillStyle = '#061323ed';
  ctx.fillRect(x, bottom, bounds.width, compact ? 20 : 38);
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#eef9ff';
  if (!compact) ctx.fillText(target.title, center, bottom + 11, bounds.width - 8);
  ctx.fillStyle = target.color;
  const shortTitle = target.title.startsWith('P') ? target.title.split(' · ')[0] : target.title;
  ctx.fillText(compact ? shortTitle + ' · ' + target.text : target.text, center, bottom + (compact ? 10 : 27), bounds.width - 8);
  ctx.restore();
}
