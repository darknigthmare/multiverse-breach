// Read-only rendering/geometry contracts. No source PNG is changed or exported.
export function inside(point, polygon) {
  if (!Array.isArray(polygon) || polygon.length < 3) return false;
  let result = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [x, y] = polygon[i], [px, py] = polygon[j];
    const cross = (point.x - x) * (py - y) - (point.y - y) * (px - x);
    if (Math.abs(cross) < 1e-8 && point.x >= Math.min(x, px) - 1e-8 && point.x <= Math.max(x, px) + 1e-8 && point.y >= Math.min(y, py) - 1e-8 && point.y <= Math.max(y, py) + 1e-8) return true;
    if ((y > point.y) !== (py > point.y) && point.x < (px - x) * (point.y - y) / (py - y) + x) result = !result;
  }
  return result;
}

export function onSurface(point, surfaces, obstacles = []) {
  return surfaces.some(polygon => inside(point, polygon)) && !obstacles.some(polygon => inside(point, polygon));
}

export function moveFoot(point, delta, surfaces, obstacles = []) {
  let current = { ...point };
  const steps = Math.max(1, Math.ceil(Math.hypot(delta.x, delta.y) / .004));
  let blocked = false;
  for (let i = 0; i < steps; i++) {
    const next = { x: current.x + delta.x / steps, y: current.y + delta.y / steps };
    if (onSurface(next, surfaces, obstacles)) current = next;
    else {
      blocked = true;
      const horizontal = { x: next.x, y: current.y }, vertical = { x: current.x, y: next.y };
      if (onSurface(horizontal, surfaces, obstacles)) current = horizontal;
      else if (onSurface(vertical, surfaces, obstacles)) current = vertical;
    }
  }
  return { ...current, blocked };
}

export function frameAt(time, durations = [160, 100, 100, 180]) {
  if (!durations.length || durations.some(ms => !Number.isFinite(ms) || ms <= 0)) return 0;
  let position = ((time % durations.reduce((a, b) => a + b, 0)) + durations.reduce((a, b) => a + b, 0)) % durations.reduce((a, b) => a + b, 0);
  for (let i = 0; i < durations.length; i++) { if (position < durations[i]) return i; position -= durations[i]; }
  return 0;
}

export function frameTransform(contract, index, bodyHeight = 160) {
  const frame = contract?.frames[index];
  if (!frame) return null;
  const scale = bodyHeight / contract.commonBodyHeight;
  return { source: frame.sourceRect, scale, x: -frame.pivot.x * scale, y: -frame.pivot.y * scale,
    width: frame.sourceRect.width * scale, height: frame.sourceRect.height * scale };
}

export function drawFrame(ctx, image, contract, index, x, y, bodyHeight = 160, facing = 1) {
  const transform = frameTransform(contract, index, bodyHeight);
  if (!transform || !image) return false;
  const r = transform.source;
  ctx.save(); ctx.translate(x, y); ctx.scale(facing < 0 ? -1 : 1, 1);
  ctx.drawImage(image, r.x, r.y, r.width, r.height, transform.x, transform.y, transform.width, transform.height);
  ctx.restore(); return true;
}
