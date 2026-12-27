// Orthographic chase camera in model metres. The same floor origin and
// angle convention are used by the race, the layered plates and their JSON.
export function coachCamera(mesh, direction, size, mirror = false) {
  const angle = direction * Math.PI / 4;
  const ca = Math.cos(angle), sa = Math.sin(angle), ce = Math.cos(.425), se = Math.sin(mirror ? -.425 : .425);
  const mid = size / 2, base = size * .6375, scale = size * .234375;
  const project = (x, y, z) => {
    const run = sa*x + ca*z;
    return [mid + scale*(ca*x - sa*z), base - scale*(ce*y - se*run), ce*run + se*y];
  };
  const seat = project(...mesh.driverAnchor);
  const cut = sa * mesh.driverAnchor[0] + ca * mesh.driverAnchor[2];
  return { ca, sa, ce, se, scale, mid, base, project, cut, seat,
    pin: [mid, base + scale * .444] };
}

// Retain the winning triangle instead of painting a flat bitmap. At each
// sample the projected seat plane separates the body behind the pilot from
// the rim, seat back and bodywork that must occlude the pilot.
export function projectCoach(mesh, direction, size = 256, mirror = false) {
  const camera = coachCamera(mesh, direction, size, mirror);
  const { ca, sa, ce, se, project } = camera;
  const z = new Float32Array(size * size).fill(-Infinity);
  const face = new Int32Array(z.length).fill(-1);
  const p = mesh.positions, n = mesh.normals;
  for (let i = 0; i < p.length; i += 9) {
    if ((sa*n[i] + ca*n[i+2])*ce + n[i+1]*se <= 0) continue;
    const a = project(p[i], p[i+1], p[i+2]);
    const b = project(p[i+3], p[i+4], p[i+5]);
    const c = project(p[i+6], p[i+7], p[i+8]);
    const du = b[0]-a[0], dv = b[1]-a[1], dx = c[0]-a[0], dy = c[1]-a[1];
    const area = du*dy - dv*dx;
    if (Math.abs(area) < 1e-7) continue;
    const x0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]) - .50001));
    const x1 = Math.min(size-1, Math.floor(Math.max(a[0], b[0], c[0]) - .49999));
    const y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]) - .50001));
    const y1 = Math.min(size-1, Math.floor(Math.max(a[1], b[1], c[1]) - .49999));
    for (let y = y0; y <= y1; y++) {
      let u = (dy*(x0+.5-a[0]) - dx*(y+.5-a[1]))/area;
      let v = (du*(y+.5-a[1]) - dv*(x0+.5-a[0]))/area;
      for (let x = x0; x <= x1; x++, u += dy/area, v -= dv/area) {
        if (u < -1e-6 || v < -1e-6 || u+v > 1.000001) continue;
        const h = a[2] + u*(b[2]-a[2]) + v*(c[2]-a[2]), k = y*size+x;
        if (h > z[k]) { z[k] = h; face[k] = i / 9; }
      }
    }
  }
  return { mesh, direction, size, camera, z, face };
}
