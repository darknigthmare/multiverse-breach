// Plan in signed road coordinates. Looking at Euclidean distance alone sends
// traffic on one branch of a figure eight swerving away from the other branch.
const styles = {
  bastion: { reaction: .13, clearance: 18, brakeAt: 178, apex: .34 },
  loom: { reaction: .10, clearance: 12, brakeAt: 193, apex: .26 },
  sable: { reaction: .16, clearance: 9, brakeAt: 202, apex: .12 }
};
const clamp = (x, limit) => Math.max(-limit, Math.min(limit, x));
const lateral = (point, road) => Math.cos(road.angle) * (point.y - road.y) - Math.sin(road.angle) * (point.x - road.x);

export function hazardOffset(hazard, time, width) {
  const phase = hazard.phase || 0;
  return Math.sin(time * (2.2 + phase * .42) + phase) * width * .36;
}

export function rivalPlan(race, kart, road, bend) {
  const { track, hazardTime } = race;
  const style = styles[kart.id] || styles.bastion;
  const length = track.pathMetrics.totalLength;
  const start = race.getRouteProgress(road);
  const ahead = progress => ((1 + progress - start) % 1) * length;
  const speed = Math.max(100, kart.speed);
  const limit = Math.min(42, track.roadWidth * .31);
  const lane = kart.racingLane ?? kart.laneOffset;
  const current = lateral(kart, road);
  // Aiming directly at a distant inside edge cuts corners. Bias towards the
  // outside on tight approaches and ease back to the driver's preferred line.
  const preferred = clamp(kart.laneOffset - clamp(bend, 1) * limit * style.apex, limit);
  const obstacles = [];
  let danger = false;
  for (const h of track.hazards) {
    const gap = ahead(h.progress);
    const eta = gap / speed;
    if (!Number.isFinite(gap) || eta > .86 || h.temporary <= eta || kart.hitCooldown > eta || kart.air > eta) continue;
    const time = hazardTime + eta;
    const center = h.lateralBase + hazardOffset(h, time, track.roadWidth);
    const radius = h.r + Math.sin(time * 3.2 + (h.phase || 0)) * 6 + style.clearance;
    if (Math.abs(current - center) < radius && eta < .58) danger = true;
    if (kart.shield < eta) obstacles.push({ center, radius, cost: 160 - 65 * eta });
  }
  for (const other of [race.player, ...race.opponents]) {
    if (other === kart || other.finished || other.speed >= kart.speed) continue;
    const gap = ahead(other.routeProgress);
    if (gap > 32 + (kart.speed - other.speed) * .66) continue;
    // Read the previous connected anchor without changing another kart's
    // checkpoint history. Ignore the grid until each pilot has moved.
    if (!other.routeInitialized || !other._roadAnchor) continue;
    obstacles.push({ center: lateral(other, other._roadAnchor), radius: 34, cost: 50 });
  }
  let best = Infinity, target = preferred;
  const choices = [preferred, 0, -limit, limit];
  for (const { center, radius } of obstacles) {
    for (const edge of [center - radius, center + radius]) {
      if (Math.abs(edge) < limit) choices.push(edge);
    }
  }
  for (const candidate of choices) {
    let score = Math.abs(candidate - preferred) * .43 + Math.abs(candidate - lane) * .28;
    for (const { center, radius, cost } of obstacles) {
      score += cost * Math.max(0, 1 - Math.abs(candidate - center) / radius);
    }
    if (score < best) {
      best = score;
      target = candidate;
    }
  }
  return { target, danger, reaction: style.reaction, brakeAt: style.brakeAt };
}

export function rivalItem(race, kart, delta, bend) {
  if (!kart.item || kart.itemCooldown > 0 || race.countdown > 0) return false;
  if (kart.item === 'anchor' && kart.spin > 0) return true;
  if (kart.spin > 0) return false;
  const danger = kart.rivalPlan?.danger;
  if (kart.item === 'boost') return !danger && !kart.boost && Math.abs(delta) < .44 && Math.abs(bend) < .88;
  if (kart.item === 'shield' || kart.item === 'anchor') {
    return kart.shield < .15 && (danger || race.projectiles.some(p =>
      p.ownerId !== kart.id && Math.hypot(p.x - kart.x, p.y - kart.y) < 126 &&
      (kart.x - p.x) * p.vx + (kart.y - p.y) * p.vy > 0));
  }
  if (kart.item === 'mirror') {
    const next = race.findMirrorSwapTarget(kart);
    return Boolean(next && next.progress > kart.progress + .03 && !kart.portalCooldown);
  }
  const cos = Math.cos(kart.angle), sin = Math.sin(kart.angle);
  return [race.player, ...race.opponents].some(other => {
    if (other === kart || other.finished) return false;
    const x = other.x - kart.x, y = other.y - kart.y;
    if (kart.item === 'pulse') return Math.hypot(x, y) < 150;
    const forward = x * cos + y * sin, side = y * cos - x * sin;
    if (kart.item === 'trap') return forward < -28 && forward > -160 && Math.abs(side) < 44;
    return forward >= 20 && forward < 228 && Math.abs(side) < 25 && other.hitCooldown <= 0;
  });
}
