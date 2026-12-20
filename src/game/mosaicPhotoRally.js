import { getMosaicCityLayout } from './mosaicCityLayout.js';
import { districtScenery } from './mosaicLocalMap.js';
import { isMosaicSegmentClear } from './mosaicCityRuntime.js';

// Start at a prominent building near the arrival, then spread the other two
// clues across the neighbourhood. Use the fixed footprints so opening the gate
// or moving a mission stand never changes which subjects the player collected.
function subjects(stops) {
  const centre = stops.filter(s => !s.prop.id.startsWith('outer-'));
  const distance = (a,b) => Math.hypot(a.x - b.x, a.y - b.y);
  const score = ({prop}) => distance(prop, {x: 820, y: 430}) - Math.min(200, prop.w / 2);
  const first = centre.sort((a,b) => score(a) - score(b))[0];
  if (!first || stops.length < 3) return [];
  const selected = [first];
  const spread = stop => Math.min(...selected.map(s => distance(s.prop, stop.prop)));
  for (const pool of [centre.length > 1 ? centre : stops, stops]) {
    const rest = pool.filter(s => !selected.includes(s));
    selected.push(rest.reduce((best, s) => spread(s) > spread(best) ? s : best));
  }
  return selected;
}

// Count only current subjects from unlocked districts. Older saves can contain
// shots of scenery that was replaced when a centre received its own street plan.
// Building the atlas should not trigger pathfinding for hundreds of districts.
const photoIds = new WeakMap();
export function districtPhotoCount(district, progress) {
  if (!district.universe || !district.place?.biome) return null;
  const saved = progress?.cityPhotos?.[district.id];
  if (!Array.isArray(saved) || !saved.length) return 0;
  if (!photoIds.has(district)) {
    const layout = getMosaicCityLayout(district);
    const props = districtScenery(district, layout).filter(p => p.id !== layout.gate.id);
    photoIds.set(district, subjects(props.map(prop => ({prop}))).map(s => s.prop.id));
  }
  return photoIds.get(district).filter(id => saved.includes(id)).length;
}

export function photoRally(stops, districtId, progress, player, obstacles) {
  const saved = progress?.cityPhotos?.[districtId];
  return subjects(stops).map(({ prop, point, key, label }, i) => ({
    prop, point, key, label, number: i + 1,
    taken: Array.isArray(saved) && saved.includes(prop.id),
    inRange: Math.hypot(point.x - player.x, point.y - player.y) <= 68
      && isMosaicSegmentClear(player, point, obstacles)
  }));
}

// Recheck the live player and district when the shutter is pressed. Markers
// on the map, a route preview and a walk past the spot grant nothing.
export function takeDistrictPhoto(progress, districtId, stops, player, obstacles, subjectId) {
  const photo = photoRally(stops, districtId, progress, player, obstacles)
    .find(p => p.prop.id === subjectId);
  if (!photo?.inRange || photo.taken) return null;
  const records = progress.cityPhotos && typeof progress.cityPhotos === 'object'
    && !Array.isArray(progress.cityPhotos) ? progress.cityPhotos : {};
  const old = records?.[districtId];
  const keep = Array.isArray(old) ? old.filter(id => typeof id === 'string') : [];
  return { ...progress, cityPhotos: {
    ...records, [districtId]: [...new Set([...keep, subjectId])]
  } };
}
