import { addBox, addQuad, addTriangle } from './kartEnvironment3D.js';
import { transformPoint4 } from './kart3DMath.js';

const postOffset = 1.025;
// Chase cameras can look through one of the timing uprights on a hairpin.
// Test the sightline to the chassis in world space, including sloped roads.
export function timingPostMask(model, eye, kart) {
  const dx = kart[0] - eye[0], dz = kart[2] - eye[2];
  const lengthSquared = dx * dx + dz * dz;
  if (lengthSquared < 1) return 3;
  let visible = 3;
  for (const side of [-1, 1]) {
    const [x, y, z] = transformPoint4(model, [side * postOffset, 0, 0]);
    const t = ((x - eye[0]) * dx + (z - eye[2]) * dz) / lengthSquared;
    if (t <= 0 || t >= 1) continue;
    // The projected silhouette grows from the camera to the kart. Include
    // the width of the post cap and a small margin around the rear wheels.
    const lateral = Math.hypot(x - eye[0] - dx * t, z - eye[2] - dz * t);
    const sightHeight = eye[1] + (kart[1] - eye[1]) * t - y;
    if (lateral < 5 + 17 * t && sightHeight > -5 && sightHeight < 34) {
      visible &= ~(side < 0 ? 1 : 2);
    }
  }
  return visible;
}

// Local X spans the full track width. The timer is the thin stripe at Z=0.
export function addTimingGate(mesh, postMask = 3) {
  addQuad(mesh, [-1, 0, -1.1], [1, 0, -1.1], [1, 0, 1.1], [-1, 0, 1.1], '#bffaff');
  for (const side of [-1, 1]) {
    const x = side * postOffset;
    if (postMask & (side < 0 ? 1 : 2)) {
      addBox(mesh, x, -4, 0, 0.09, 32, 5, '#172a48');
      addBox(mesh, x, 3, 0, 0.055, 21, 5.5, '#5cedff');
      addBox(mesh, x, 25, 0, 0.14, 4, 7, '#d6ffff');
    }
    for (let i = 0; i < 4; i++) {
      const a = side * (i * 0.22 + 0.12), b = a + side * 0.15;
      addQuad(mesh, [a, 0, 3], [b, 0, 3], [b, 0, 5], [a, 0, 5], '#63eaff');
    }
  }
}

export const KART_CHOICE_COLOR = Object.freeze({ boost: '#45ecff', shield: '#ffbb39' });

// Face the camera while still respecting terrain and kart depth.
export function addObjectivePin(mesh) {
  for (const side of [-1, 1]) {
    addQuad(mesh, [0, 0, 0], [side * 11, 6, 0], [side * 11, 13, 0], [0, 7, 0], '#081727');
    addQuad(mesh, [0, 1.5, .15], [side * 10, 7, .15], [side * 10, 10.5, .15], [0, 5, .15]);
  }
}

// The nose points down local -Z. A contrasting edge survives ice and sand.
export function addScoutArrow(mesh) {
  for (const side of [-1, 1]) {
    const x = side * 11;
    addQuad(mesh, [0, 0, -9], [x, 0, 1], [x, 0, 10], [0, 0, 0], '#220d41');
    addQuad(mesh, [0, 0.1, -7], [x, 0.1, 3], [x, 0.1, 8], [0, 0.1, -2], '#efb1ff');
  }
}

// The same + as the lane sign. A dark diamond keeps it legible on snow.
export function addPassageMark(mesh) {
  // Opposed yellow brackets leave room for arrows, jump pads and pickups.
  for (const edge of [1, -1]) for (const direction of [1, -1]) {
    const point = (x, y, z) => [edge * x, y, direction * z];
    for (const [w, y, color] of [[.135, 0, '#12213b'], [.067, .12, '#fff59e']]) {
      addQuad(mesh, point(1 - w, y, 0), point(.53 - w, y, .55),
        point(.53 + w, y, .55), point(1 + w, y, 0), color);
    }
  }
}

export function addLinkLight(mesh) {
  addQuad(mesh, [-10, 0, 0], [0, 0, 10], [10, 0, 0], [0, 0, -10], '#102039');
  for (const [x, z] of [[6.5, 1.65], [1.65, 6.5]]) {
    addQuad(mesh, [-x, 0.1, -z], [-x, 0.1, z], [x, 0.1, z], [x, 0.1, -z], '#ffffff');
  }
}

// The footprint at ground level spans exactly [-r,+r] across the segment.
// The hovering badge is independent so its pulse cannot move the crossing.
export function addRouteSignal(mesh, kind, floor) {
  const color = KART_CHOICE_COLOR[kind];
  const point = (x, y, depth) => floor ? [x, depth, -y] : [x, y, depth];
  const quad = (a, b, c, d, depth, fill) =>
    addQuad(mesh, ...[a, b, c, d].map(([x, y]) => point(x, y, depth)), fill);
  const edge = floor ? [[-1, -0.65], [1, -0.65], [1, 0.65], [-1, 0.65]]
    : [[-0.92, -0.52], [0, -1.05], [0.92, -0.52], [0.92, 0.52], [0, 1.05], [-0.92, 0.52]];
  const inner = edge.map(([x, y]) => [x * 0.87, y * 0.87]);
  edge.forEach((p, i) => {
    const j = (i + 1) % edge.length;
    quad(p, edge[j], inner[j], inner[i], 0.01, color);
    addTriangle(mesh, point(...inner[i], 0), point(...inner[j], 0), point(0, 0, 0), kind === 'boost' ? '#0a3449' : '#4d2e17');
  });
  if (floor) {
    for (const side of [-1, 1]) {
      const x = side * 0.74;
      quad([x, -0.56], [x + 0.05, -0.56], [x + 0.05, 0.56], [x, 0.56], 0.02, '#fff8e6');
    }
  }
  if (kind === 'boost') {
    for (const y of [0.49, 0.02]) for (const side of [-1, 1]) {
      quad([0, y], [0, y - 0.25], [side * 0.53, y - 0.55], [side * 0.53, y - 0.3], 0.032, '#ccffff');
    }
  } else {
    const shield = [[0, 0.51], [0.51, 0.36], [0.42, -0.21], [0, -0.55], [-0.42, -0.21], [-0.51, 0.36]];
    const inset = shield.map(([x, y]) => [x * 0.65, y * 0.65]);
    shield.forEach((p, i) => {
      const j = (i + 1) % shield.length;
      quad(p, shield[j], inset[j], inset[i], 0.032, '#fff1b4');
    });
    quad([0, 0.26], [0.12, 0], [0, -0.26], [-0.12, 0], 0.032, color);
  }
}

// A feathered contact patch has no sampled image or opaque edge.
export function addContactShadow(mesh) {
  const sides = 22;
  const onCircle = (r, i) => [r * Math.cos(i * 2 * Math.PI / sides), 0, r * Math.sin(i * 2 * Math.PI / sides)];
  for (let i = 0; i < sides; i++) {
    const inside = onCircle(0.55, i), next = onCircle(0.55, i + 1);
    addTriangle(mesh, [0, 0, 0], next, inside);
    addQuad(mesh, inside, next, onCircle(1, i + 1), onCircle(1, i));
    // Quad vertices are a,b,c,a,c,d. Only c and d are on the outer ring.
    for (const offset of [1, 5, 13]) mesh.colors[mesh.colors.length - offset] = 0;
  }
}

export function addItemCrate(mesh) {
  for (let i = 0; i < 4; i++) {
    const c = Math.cos(i * Math.PI / 2), s = Math.sin(i * Math.PI / 2);
    const p = (x, y, z = 1) => [c * x + s * z, y, c * z - s * x];
    addQuad(mesh, p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), '#71f9db');
    addQuad(mesh, p(-0.86, -0.86, 1.02), p(0.86, -0.86, 1.02),
      p(0.86, 0.86, 1.02), p(-0.86, 0.86, 1.02), '#124356');
    addQuad(mesh, p(-0.7, 0, 1.04), p(0, -0.7, 1.04), p(0.7, 0, 1.04), p(0, 0.7, 1.04), '#b2ffe5');
    addQuad(mesh, p(-0.34, 0, 1.06), p(0, -0.34, 1.06), p(0.34, 0, 1.06), p(0, 0.34, 1.06), '#147f93');
    addTriangle(mesh, p(-1, 1), p(1, 1), [0, 1.3, 0], '#a8ffea');
    addTriangle(mesh, p(-1, -1), p(1, -1), [0, -1.3, 0], '#258988');
  }
}

export function addWarningRing(mesh) {
  for (let i = 0; i < 16; i++) {
    const angle = i * Math.PI / 8, end = angle + 0.3;
    const at = (a, r) => [Math.cos(a) * r, 0, Math.sin(a) * r];
    addQuad(mesh, at(angle, 0.83), at(end, 0.83), at(end, 1), at(angle, 1), '#fff');
  }
}

// Exhaust blends from a white core at the nozzle into a tapered blue trail.
export function addBoostJet(mesh) {
  for (let i = 0; i < 8; i++) {
    const p = (n, z, r) => [Math.cos(n * Math.PI / 4) * r, Math.sin(n * Math.PI / 4) * r, z];
    addQuad(mesh, p(i, 0, 0.85), p(i + 1, 0, 0.85), p(i + 1, 0.33, 1), p(i, 0.33, 1), '#66e5ff');
    addTriangle(mesh, p(i, 0.33, 1), p(i + 1, 0.33, 1), [0, 0, 1], '#4bbdff');
    mesh.colors[mesh.colors.length - 1] = 0;
    addTriangle(mesh, p(i, 0.34, 0.64), p(i + 1, 0.34, 0.64), [0, 0, 0.74], '#efffff');
  }
}
