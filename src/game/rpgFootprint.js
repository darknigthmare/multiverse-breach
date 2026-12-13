// Centers are in combat canvas coordinates. Range limits both the choice of
// anchor and every recipient. A radial action never borrows a target as origin.
export function rpgFootprint(actor, profile, anchor) {
  if (!actor || !profile) return null;
  const { x, y } = actor;
  const { range, shape, areaRadius, lineWidth, coneAngle } = profile;
  if (profile.delivery === 'radial') {
    return { shape: 'area', x, y, radius: Math.min(range, areaRadius) };
  }
  if (!anchor) return null;
  if (shape === 'area') return { shape, x: anchor.x, y: anchor.y, radius: areaRadius };
  if (shape !== 'line' && shape !== 'cone') return null;
  const dx = anchor.x - x, dy = anchor.y - y;
  const angle = dx || dy ? Math.atan2(dy, dx) : actor.facing < 0 ? Math.PI : 0;
  return { shape, x, y, angle, range, halfWidth: lineWidth / 2, halfAngle: coneAngle * Math.PI / 360 };
}

export function inRpgFootprint(zone, target) {
  const dx = target.x - zone.x, dy = target.y - zone.y;
  if (zone.shape === 'area') return Math.hypot(dx, dy) <= zone.radius + 0.001;
  if (Math.hypot(dx, dy) > zone.range + 0.001) return false;
  const along = dx * Math.cos(zone.angle) + dy * Math.sin(zone.angle);
  const across = Math.abs(dx * Math.sin(zone.angle) - dy * Math.cos(zone.angle));
  if (along < -0.001) return false;
  return zone.shape === 'line' ? across <= zone.halfWidth + 0.001
    : Math.atan2(across, Math.max(0, along)) <= zone.halfAngle + 1e-9;
}
