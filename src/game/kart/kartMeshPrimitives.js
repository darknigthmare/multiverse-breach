import { colorRgba, cross3, normalize3 } from './kart3DMath.js';

export function meshBuilder() {
  return { positions: [], normals: [], colors: [] };
}

export function addTriangle(mesh, a, b, c, value = '#ffffff') {
  const cross = cross3(b.map((n, i) => n - a[i]), c.map((n, i) => n - a[i]));
  if (Math.hypot(...cross) < 0.000001) return;
  const normal = normalize3(cross), color = colorRgba(value);
  mesh.positions.push(...a, ...b, ...c);
  for (let i = 0; i < 3; i += 1) { mesh.normals.push(...normal); mesh.colors.push(...color); }
}

export function addQuad(mesh, a, b, c, d, color) {
  addTriangle(mesh, a, b, c, color); addTriangle(mesh, a, c, d, color);
}

export function addBox(mesh, x, y, z, width, height, depth, color) {
  const a = x - width / 2, b = x + width / 2, c = z - depth / 2, d = z + depth / 2, top = y + height;
  addQuad(mesh, [a, top, c], [a, top, d], [b, top, d], [b, top, c], color);
  addQuad(mesh, [a, y, d], [a, y, c], [b, y, c], [b, y, d], color);
  addQuad(mesh, [a, y, c], [a, top, c], [b, top, c], [b, y, c], color);
  addQuad(mesh, [b, y, d], [b, top, d], [a, top, d], [a, y, d], color);
  addQuad(mesh, [a, y, d], [a, top, d], [a, top, c], [a, y, c], color);
  addQuad(mesh, [b, y, c], [b, top, c], [b, top, d], [b, y, d], color);
}

export function addCylinder(mesh, x, y, z, radius, height, color, sides = 12, topRadius = radius) {
  for (let index = 0; index < sides; index += 1) {
    const a = index / sides * Math.PI * 2, b = (index + 1) / sides * Math.PI * 2;
    const lowA = [x + Math.cos(a) * radius, y, z + Math.sin(a) * radius];
    const lowB = [x + Math.cos(b) * radius, y, z + Math.sin(b) * radius];
    const topA = [x + Math.cos(a) * topRadius, y + height, z + Math.sin(a) * topRadius];
    const topB = [x + Math.cos(b) * topRadius, y + height, z + Math.sin(b) * topRadius];
    addQuad(mesh, lowA, topA, topB, lowB, color);
    addTriangle(mesh, [x, y + height, z], topB, topA, color);
    addTriangle(mesh, [x, y, z], lowA, lowB, color);
  }
}

export function addSphere(mesh, x, y, z, rx, ry, rz, color, sides = 10, bands = 6) {
  const point = (longitude, latitude) => [
    x + Math.cos(longitude) * Math.sin(latitude) * rx,
    y + Math.cos(latitude) * ry,
    z + Math.sin(longitude) * Math.sin(latitude) * rz
  ];
  for (let row = 0; row < bands; row += 1) {
    for (let column = 0; column < sides; column += 1) {
      const a = column / sides * Math.PI * 2, b = (column + 1) / sides * Math.PI * 2;
      const c = row / bands * Math.PI, d = (row + 1) / bands * Math.PI;
      addQuad(mesh, point(a, c), point(a, d), point(b, d), point(b, c), color);
    }
  }
}

export function addDisc(mesh, x, y, z, radius, color, sides = 24) {
  for (let index = 0; index < sides; index += 1) {
    const a = index / sides * Math.PI * 2, b = (index + 1) / sides * Math.PI * 2;
    addTriangle(mesh, [x, y, z], [x + Math.cos(b) * radius, y, z + Math.sin(b) * radius],
      [x + Math.cos(a) * radius, y, z + Math.sin(a) * radius], color);
  }
}

export function addTaperedBlock(mesh, x, y, z, width, height, depth, taper, color) {
  const a = [x - width / 2, y, z - depth / 2], b = [x + width / 2, y, z - depth / 2];
  const c = [x + width / 2, y, z + depth / 2], d = [x - width / 2, y, z + depth / 2];
  const p = [x - width * taper / 2, y + height, z - depth * taper / 2];
  const q = [x + width * taper / 2, y + height, z - depth * taper / 2];
  const r = [x + width * taper / 2, y + height, z + depth * taper / 2];
  const s = [x - width * taper / 2, y + height, z + depth * taper / 2];
  addQuad(mesh, a, p, q, b, color); addQuad(mesh, b, q, r, c, color);
  addQuad(mesh, c, r, s, d, color); addQuad(mesh, d, s, p, a, color);
  addQuad(mesh, p, s, r, q, color); addQuad(mesh, a, b, c, d, color);
}

export function mergePlaced(destination, source, x, y, z, yaw = 0, scale = 1) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  for (let i = 0; i < source.positions.length; i += 3) {
    const a = source.positions[i], b = source.positions[i + 1], d = source.positions[i + 2];
    destination.positions.push(x + (a * c + d * s) * scale, y + b * scale, z + (-a * s + d * c) * scale);
    const nx = source.normals[i], ny = source.normals[i + 1], nz = source.normals[i + 2];
    destination.normals.push(nx * c + nz * s, ny, -nx * s + nz * c);
  }
  // The meshes are small but the full scenery may exceed the spread call limit.
  for (const component of source.colors) destination.colors.push(component);
}

// Closed rectangular beam with a pair of facets oriented to the light.
export function beam(mesh,a,b,r,color) {
  const d=normalize3(b.map((v,i)=>v-a[i]));
  const x=normalize3(cross3(d,Math.abs(d[1])>.9?[0,0,1]:[0,1,0]));
  const z=cross3(d,x);
  const corners=p=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>p.map((n,i)=>n+r*(u*x[i]+v*z[i])));
  const near=corners(a),far=corners(b);
  for(let i=0;i<4;i++)addQuad(mesh,near[i],near[(i+1)%4],far[(i+1)%4],far[i],color);
  addQuad(mesh,...near.reverse(),color);
  addQuad(mesh,...far,color);
}
