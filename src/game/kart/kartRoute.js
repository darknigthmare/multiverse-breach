// Placement and signage share the race's ordered polyline. Never project a
// choice onto a nearby disconnected arm of an eight.
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const heading = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);

export function buildRouteChoices(track, closestPoint) {
  const { waypoints, roadWidth, pathMetrics } = track;
  const lane = roadWidth * 0.26;
  const r = Math.min(18, roadWidth * 0.18);
  const reserved = [
    ...track.boostPads.map(p => ({ ...p, r: 34 })),
    ...track.itemBoxes.map(p => ({ ...p, r: 32 })),
    ...track.hazards.map(p => ({ ...p, r: p.r + 6 + roadWidth * 0.36 })),
    ...track.surfaceZones, ...track.fragmentPickups, ...(track.objective?.markers || [])
  ];
  // Authored approaches can avoid a landing, a hairpin or a portal bypass.
  // They still need the same clearance and connected-road checks. When a
  // segment changes, fall back to the usual safe candidate on either half.
  const best = [null, null];
  waypoints.forEach((a, roadAnchor) => {
    const b = waypoints[(roadAnchor + 1) % waypoints.length];
    const length = pathMetrics.segmentLengths[roadAnchor];
    const angle = heading(a, b);
    const dx = Math.cos(angle), dy = Math.sin(angle);
    for (let along = r + 12; along <= length - r - 12; along += 8) {
      const progress = (pathMetrics.cumulative[roadAnchor] + along) / pathMetrics.totalLength;
      const pair = progress < 0.5 ? 0 : 1;
      const approach = track.routeApproaches?.[pair];
      const preferred = approach?.segment === roadAnchor && Math.abs(approach.along - along) < 4;
      if (!preferred && (progress < 0.14 || progress > 0.91 || Math.abs(progress - 0.5) < 0.07)) continue;
      const pads = [-1, 1].map(side => ({
        x: a.x + dx * along - dy * side * lane,
        y: a.y + dy * along + dx * side * lane,
        angle, side, roadAnchor, progress, pair, r, along,
        kind: side === (pair === 0 ? -1 : 1) ? 'boost' : 'shield'
      }));
      // Favour long, clear sight lines. Skip crowded sections instead of
      // drawing a pad on top of a collectible, jump, hazard or another road.
      let clearance = Math.min(along, length - along);
      for (const pad of pads) {
        for (const object of reserved) {
          clearance = Math.min(clearance, distance(pad, object) - object.r - r);
          if (clearance < 0) break;
        }
        if (clearance < 0) break;
      }
      if (clearance < 0 || best[pair]?.preferred || (!preferred && clearance <= best[pair]?.clearance)) continue;
      if (pads.some(pad => closestPoint(waypoints, pad.x, pad.y, roadWidth).segment !== roadAnchor)) continue;
      best[pair] = { clearance, pads, preferred };
    }
  });
  return best.flatMap(candidate => candidate?.pads || []);
}

export function crossedChoice(pad, x, y, kart) {
  if (kart.routeSegment !== pad.roadAnchor || kart.speed <= 0 || kart.air > 0 || kart.spin > 0) return false;
  const dx = Math.cos(pad.angle), dy = Math.sin(pad.angle);
  const start = (x - pad.x) * dx + (y - pad.y) * dy;
  const end = (kart.x - pad.x) * dx + (kart.y - pad.y) * dy;
  if (start >= 0 || end < 0) return false;
  const t = -start / (end - start);
  const across = (y + (kart.y - y) * t - pad.y) * dx - (x + (kart.x - x) * t - pad.x) * dy;
  return Math.abs(across) <= pad.r;
}

// Only an actual first crossing primes the matching lane on this lap.
// Both cameras, the HUD and the collision code ask the same question.
export function routeLinkTarget(kart) {
  if (kart.finished || kart.routeChoiceLaps[0] !== kart.lap || kart.routeChoiceLaps[1] === kart.lap) return null;
  return kart.firstRouteKind;
}

// Keep the lights on the same straight as their gate, including at the
// figure-eight crossing. These points are visual only and cannot give boosts.
export function routeLights(pad) {
  const lights = [];
  for (let d = pad.r + 8; d <= Math.min(pad.along - 4, 104); d += 16) {
    lights.push({ x: pad.x - d * Math.cos(pad.angle), y: pad.y - d * Math.sin(pad.angle), angle: pad.angle });
  }
  return lights;
}

export function buildRouteTurns({ waypoints, pathMetrics, roadWidth }) {
  const turns = [];
  waypoints.forEach((point, index) => {
    const before = waypoints[(index + waypoints.length - 1) % waypoints.length];
    const after = waypoints[(index + 1) % waypoints.length];
    const delta = heading(point, after) - heading(before, point);
    const angle = Math.atan2(Math.sin(delta), Math.cos(delta));
    if (Math.abs(angle) < 0.42) return;
    // Paint the inside edge before the apex. A sharp bend has two extra
    // bars, so the warning remains legible even without colour perception.
    const length = Math.hypot(point.x - before.x, point.y - before.y);
    const sharp = Math.abs(angle) >= 1.35;
    const count = sharp ? 7 : 5;
    const step = Math.min(12, length * .82 / count);
    const sign = Math.sign(angle);
    const inner = sign * (roadWidth / 2 - 8), outer = sign * (roadWidth / 2 - 3.4);
    const kerbs = Array.from({ length: count }, (_, i) => ({
      start: (i - count) * step, end: (i + 1 - count) * step,
      color: i % 2 ? '#f5f8ec' : sharp ? '#ed4d3e' : '#f9aa3b'
    }));
    turns.push({ index, angle, length, inner, outer, kerbs,
      progress: pathMetrics.cumulative[index] / pathMetrics.totalLength });
  });
  return turns;
}

export function routeLabels(signal, lang) {
  if (!signal) return [];
  const en = lang === 'en';
  if (signal.type === 'rally') return signal.fork.lanes.map(lane => ({
    text: (lane.jump ? (en ? 'JUMP' : 'SAUT') : (en ? 'GRIP' : 'APPUI'))
      + (signal.bonusLane === lane.id ? ' +' : '') + (signal.seen[lane.id] ? ' ✓' : ''),
    color: lane.color
  }));
  if (signal.type === 'choice') {
    const turbo = { text: 'TURBO' + (signal.link === 'boost' ? ' +' : ''), color: '#65f6ff' };
    const shield = { text: (en ? 'SHIELD' : 'BOUCLIER') + (signal.link === 'shield' ? ' +' : ''), color: '#ffcd70' };
    return signal.left === 'boost' ? [turbo, shield] : [shield, turbo];
  }
  if (signal.type === 'bend') {
    const name = Math.abs(signal.angle) >= 1.35 ? (en ? 'SHARP TURN' : 'VIRAGE SERRÉ') : (en ? 'TURN' : 'VIRAGE');
    return [{ text: signal.angle < 0 ? '← ' + name : name + ' →', color: '#e9faff' }];
  }
  const warnings = {
    offroad: en ? 'OFF TRACK' : 'HORS PISTE',
    wrongWay: en ? 'WRONG WAY' : 'CONTRESENS',
    hazard: en ? 'HAZARD' : 'DANGER'
  };
  return [{ text: '!  ' + warnings[signal.type], color: '#ff9f84' }];
}

export function drawRouteSign(ctx, signal, lang, x, y, width) {
  if (!signal) return;
  const labels = routeLabels(signal, lang);
  const pair = labels.length === 2;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 14px sans-serif';
  const block = width / labels.length;
  labels.forEach(({ text, color }, i) => {
    const left = x + block * i;
    ctx.fillStyle = '#03121df0';
    ctx.fillRect(left, y, block - 2, 35);
    ctx.fillStyle = color;
    const label = pair ? (i ? text + ' →' : '← ' + text) : text;
    ctx.fillText(label, left + block / 2, y + 15, block - 12);
    const progress = signal.horizon ? 1 - signal.gap / signal.horizon : 1;
    ctx.fillRect(left, y + 32, (block - 2) * progress, 3);
  });
  ctx.restore();
}

// Separate ground markings for the 2D rear camera. The same radius and
// lateral offset as the simulation determine the width and pad centre.
export function drawRoutePad(ctx, pad, projection, radius) {
  ctx.save();
  ctx.translate(projection.x, projection.y);
  ctx.scale(radius, radius * 0.54);
  const boost = pad.kind === 'boost';
  ctx.strokeStyle = boost ? '#65f6ff' : '#ffcd70';
  ctx.fillStyle = boost ? '#064759' : '#653719';
  ctx.lineWidth = 0.10;
  ctx.beginPath();
  ctx.roundRect(-1, -1, 2, 2, 0.24);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 0.18;
  ctx.beginPath();
  if (boost) {
    for (const y of [-0.32, 0.4]) {
      ctx.moveTo(-0.56, y + 0.18);
      ctx.lineTo(0, y - 0.22);
      ctx.lineTo(0.56, y + 0.18);
    }
  } else {
    ctx.moveTo(0, -0.66);
    ctx.lineTo(0.56, -0.44);
    ctx.quadraticCurveTo(0.56, 0.36, 0, 0.66);
    ctx.quadraticCurveTo(-0.56, 0.36, -0.56, -0.44);
    ctx.closePath();
  }
  ctx.stroke();
  ctx.restore();
}
