import { EXTINCTION_ARENA } from './extinctionArena.js';

// Same horizontal field as the aim resolver, on every canvas aspect.
export const extinctionFocalLength = width => width * 0.78;

export function extinctionScreenY(depth, altitude, width, height, jump = 0) {
  return height / 2 + (EXTINCTION_ARENA.eyeHeight + jump - altitude) * extinctionFocalLength(width) / depth;
}

// The ray direction has unit forward component. Its intersection parameter
// already measures perpendicular camera depth; no fish-eye correction needed.
export function intersectExtinctionBox(box, px, py, dx, dy, out) {
  if ((!dx && (px <= box.x || px >= box.x + box.w))
    || (!dy && (py <= box.y || py >= box.y + box.h))) return false;
  const x1 = dx ? (box.x - px) / dx : -Infinity;
  const x2 = dx ? (box.x + box.w - px) / dx : Infinity;
  const y1 = dy ? (box.y - py) / dy : -Infinity;
  const y2 = dy ? (box.y + box.h - py) / dy : Infinity;
  const x = Math.min(x1, x2), y = Math.min(y1, y2);
  const entry = Math.max(x, y);
  const exit = Math.min(Math.max(x1, x2), Math.max(y1, y2));
  if (exit <= Math.max(0.01, entry)) return false;
  out.entry = entry;
  out.exit = exit;
  out.side = x > y;
  out.u = out.side ? (py + dy * entry - box.y) / box.h : (px + dx * entry - box.x) / box.w;
  return true;
}
