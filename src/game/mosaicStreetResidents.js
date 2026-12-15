import { findMosaicResidentSpot, getMosaicZoneAnchor, isMosaicPositionBlocked } from './mosaicCityRuntime.js';

// The city and its physical mission replays must agree on where a resident
// can stand. Reserve every returning neighbour before placing the first new one.
export function mosaicResidentArrivals({
  district, layout, residents, zones, obstacles, player = district.spawn, cache = new Map(), guide = null
}) {
  const homes = zones.filter(zone => zone.action !== 'relay' && zone.action !== 'lantern');
  // A quest may have installed a new solid marker under a previously
  // cached neighbour. Rehome only that resident, including their idle origin.
  const returning = residents.map(hero => {
    const saved = cache.get(hero.id);
    if (!saved || isMosaicPositionBlocked(saved, obstacles)) return null;
    const home = { x: saved.baseX ?? saved.x, y: saved.baseY ?? saved.y };
    return isMosaicPositionBlocked(home, obstacles) ? null : saved;
  });
  const reserved = [
    player, district.spawn, ...district.portals, ...layout.sites,
    ...(layout.promenades || []),
    ...layout.flow.points.map(point => ({ ...point, clearance: 74 })),
    ...zones.filter(zone => zone.action && !['talk', 'relay'].includes(zone.action)).map(getMosaicZoneAnchor),
    ...returning.filter(Boolean)
  ];
  if (guide) reserved.push(guide);
  if (layout.gate) reserved.push({ ...layout.gate, clearance: 135 });
  return returning.map((previous, index) => {
    if (previous) return previous;
    const home = homes.length ? homes[index % homes.length] : null;
    const point = home ? {
      x: home.x + 34 + ((index * 41) % Math.max(60, home.w - 68)),
      y: home.y + 32 + ((index * 29) % Math.max(38, home.h - 54))
    } : district.spawn;
    const position = findMosaicResidentSpot(point, district, obstacles, reserved);
    reserved.push(position);
    return { ...position, zoneId: home?.id || district.id };
  });
}
