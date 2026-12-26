import { buildKartMesh } from './kartModel.js';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Technical render of the real mesh, not generated concept art or hand-drawn
 * replacement imagery. Every view uses the same geometry, scale and pivot.
 */
export function rasterKartMesh(mesh, view, size = 128) {
  const pixels = new Uint8ClampedArray(size * size * 4), depth = new Float64Array(size * size).fill(-Infinity);
  const angle = view * Math.PI / 4, elevation = 0.56;
  const sa = Math.sin(angle), ca = Math.cos(angle), se = Math.sin(elevation), ce = Math.cos(elevation);
  const right = [ca, 0, -sa], up = [-sa * se, ce, -ca * se], forward = [sa * ce, se, ca * ce];
  const dot = (vector, basis) => vector[0] * basis[0] + vector[1] * basis[1] + vector[2] * basis[2];
  const scale = size * 0.203125, center = [size * 0.5, size * 0.67];
  const project = position => [center[0] + dot(position, right) * scale, center[1] - dot(position, up) * scale, dot(position, forward)];
  const keyLight = [-0.42, 0.82, 0.38];
  // A soft ground shadow remains transparent and does not hide the silhouette.
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    const value = ((x - center[0]) / (size * 0.25)) ** 2 + ((y - center[1]) / (size * 0.13)) ** 2;
    if (value >= 1) continue;
    const index = (y * size + x) * 4;
    pixels[index] = 8; pixels[index + 1] = 13; pixels[index + 2] = 19; pixels[index + 3] = Math.round((1 - value) * 48);
  }
  const edge = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
  for (let triangle = 0; triangle < mesh.positions.length / 9; triangle += 1) {
    const vertex = triangle * 3, normal = mesh.normals.subarray(vertex * 3, vertex * 3 + 3);
    if (dot(normal, forward) <= 0) continue;
    const points = [0, 1, 2].map(corner => project(mesh.positions.subarray((vertex + corner) * 3, (vertex + corner + 1) * 3)));
    const [a, b, c] = points, area = edge(a, b, c[0], c[1]);
    if (Math.abs(area) < 1e-8) continue;
    const minX = clamp(Math.floor(Math.min(a[0], b[0], c[0])), 0, size - 1);
    const maxX = clamp(Math.ceil(Math.max(a[0], b[0], c[0])), 0, size - 1);
    const minY = clamp(Math.floor(Math.min(a[1], b[1], c[1])), 0, size - 1);
    const maxY = clamp(Math.ceil(Math.max(a[1], b[1], c[1])), 0, size - 1);
    const illumination = 0.5 + Math.max(0, dot(normal, keyLight)) * 0.48;
    const color = [0, 1, 2].map(channel => clamp(Math.round(mesh.colors[vertex * 4 + channel] * 255 * illumination), 0, 255));
    for (let y = minY; y <= maxY; y += 1) for (let x = minX; x <= maxX; x += 1) {
      const w0 = edge(b, c, x + 0.5, y + 0.5) / area;
      const w1 = edge(c, a, x + 0.5, y + 0.5) / area;
      const w2 = 1 - w0 - w1;
      if (w0 < -1e-7 || w1 < -1e-7 || w2 < -1e-7) continue;
      const z = w0 * a[2] + w1 * b[2] + w2 * c[2], index = y * size + x;
      if (z <= depth[index]) continue;
      depth[index] = z;
      const pixel = index * 4;
      pixels[pixel] = color[0]; pixels[pixel + 1] = color[1]; pixels[pixel + 2] = color[2]; pixels[pixel + 3] = 255;
    }
  }
  return pixels;
}


export function renderKartFrame(spec,index=1,size=128) {
  return { width:size, height:size, data:rasterKartMesh(buildKartMesh(spec),index,size) };
}

// The race owns the cache and clears it on exit. Only the views actually
// needed by the camera are rasterized. A livery change keeps the geometry.
export function raceKartFrame(spec,index,cache,doc) {
  const key = [spec.id,spec.modelVersion,spec.color,spec.accent,spec.detailColor].join('|');
  let entry=cache.get(key);
  if(!entry){
    entry={mesh:buildKartMesh(spec),views:[]};
    cache.set(key,entry);
  }
  if(entry.views[index])return entry.views[index];
  const canvas=doc?.createElement('canvas') ||
    (typeof OffscreenCanvas==='function'?new OffscreenCanvas(128,128):null);
  if(!canvas)return null;
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  const frame=ctx.createImageData(128,128);
  frame.data.set(rasterKartMesh(entry.mesh,index));
  ctx.putImageData(frame,0,0);
  entry.views[index]=canvas;
  return canvas;
}
