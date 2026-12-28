import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { buildKartMesh } from '../../src/game/kart/kartModel.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { KartRenderer3D } from '../../src/game/kart/kartRenderer3D.js';

const originals = KART_ROSTER.filter(coachPlan);

// Clip a triangle to the two planes of the rolling cylinder. The closest
// point of the resulting convex polygon in YZ may lie inside an edge.
function wheelDistance(points, wheel, halfWidth, radius) {
  let poly = points.map(t => t.map((x, i) => x - wheel.pivot[i]));
  for (const sign of [-1, 1]) {
    const next = [];
    for (let j = 0; j < poly.length; j++) {
      const a = poly[j], b = poly[(j+1) % poly.length];
      const da = sign * a[0] - halfWidth, db = sign * b[0] - halfWidth;
      if (da <= 0) next.push(a);
      if ((da <= 0) !== (db <= 0)) next.push(a.map((x, i) => x + (b[i] - x) * da / (da - db)));
    }
    poly = next;
  }
  let near = Infinity, winding = 0;
  for (let j = 0; j < poly.length; j++) {
    const [,u,v] = poly[j], [,y,z] = poly[(j+1) % poly.length];
    const dy = y-u, dz = z-v;
    if ((v > 0) !== (z > 0) && u - v*dy/dz > 0) winding++;
    const t = Math.max(0, Math.min(1, -(u*dy + v*dz) / (dy*dy + dz*dz || 1)));
    near = Math.min(near, Math.hypot(u + t*dy, v + t*dz));
  }
  return (winding % 2 ? 0 : near) - radius;
}

function wheelMargin(mesh) {
  const part = mesh.parts.at(-1), points = mesh.positions;
  let gap = Infinity;
  for (const wheel of mesh.parts) {
    if (wheel.kind !== 'wheel') continue;
    let width = 0, radius = 0;
    for (let j = wheel.start*3; j < (wheel.start + wheel.count)*3; j += 3) {
      width = Math.max(width, Math.abs(points[j] - wheel.pivot[0]));
      radius = Math.max(radius, Math.hypot(points[j+1] - wheel.pivot[1], points[j+2] - wheel.pivot[2]));
    }
    // A front wheel can steer by ±0.4 rad around Y.
    if (wheel.steering) [width, radius] = [width + radius * .4, radius + width * .4];
    for (let i = part.start * 3; i < points.length; i += 9) {
      const tri = [0,3,6].map(j => Array.from(points.subarray(i+j, i+j+3)));
      gap = Math.min(gap, wheelDistance(tri, wheel, width, radius));
    }
  }
  return gap;
}

test('81 named rear plates, 30 measured sockets, no replacement of locked or unrelated entries', () => {
  assert.equal(originals.length, 81);
  const plans = originals.map(coachPlan);
  assert.equal(new Set(plans.map(p => p.model)).size, 30);
  assert.equal(new Set(plans.map(p => p.fin)).size, 11);
  for (const key of ['id', 'mark', 'fr', 'en']) assert.equal(new Set(plans.map(p => String(p[key]))).size, 81);
  for (const spec of originals) {
    const plan = coachPlan(spec);
    assert.equal(plan.mark.length, 5);
    assert.ok(plan.mark.every(n => Number.isInteger(n) && n >= 0 && n < 32));
    const base = {};
    for (const change of [{sourceLocked:true}, {sourceSceneId:'still'}, {universe:''}, {heroId:'constructor'},
      {heroId:'__proto__'}, {vehicleIdentity:null}, {vehicleIdentity:{...spec.vehicleIdentity, model:'unknown'}}]) {
      assert.equal(buildCoachMesh({...spec,...change}, base), base);
    }
  }
});

test('one additional opaque range, no changes to the garage, wheel sweeps or ground', t => {
  let triangles = 0, nearest = Infinity;
  for (const spec of originals) {
    const base = buildKartMesh(spec), mesh = buildCoachMesh(spec, base), part = mesh.parts.at(-1);
    assert.equal(mesh.parts.length, base.parts.length + 1);
    assert.deepEqual(mesh.parts.slice(0, -1), base.parts);
    assert.equal(part.start, base.positions.length / 3);
    assert.equal(part.start + part.count, mesh.positions.length / 3);
    assert.ok(part.count > 0 && part.count <= 600 * 3);
    assert.equal(part.kind, 'body');
    assert.equal(mesh.driverAnchor[0], base.driverAnchor[0]);
    assert.equal(mesh.driverAnchor[2], base.driverAnchor[2]);
    assert.ok(mesh.driverAnchor[1] > .8 && mesh.driverAnchor[1] < 1.14);
    assert.equal(mesh.bounds.min[1], base.bounds.min[1]);
    for (const key of ['positions','normals','colors']) {
      assert.deepEqual(mesh[key].subarray(0, base[key].length), base[key]);
      assert.ok(mesh[key].subarray(base[key].length).every(Number.isFinite));
    }
    const signals = new Set();
    for (let j = part.start; j < part.start + part.count; j++) {
      const n = Math.hypot(...mesh.normals.subarray(j * 3, j * 3 + 3));
      assert.ok(Math.abs(n - 1) < .00001);
      const code = Math.round(mesh.colors[4*j + 3] * 100);
      assert.ok([100, 133, 145].includes(code));
      if (code === 133) signals.add(Math.sign(mesh.positions[3*j]));
      for (let a = 0; a < 3; a++) assert.ok(mesh.positions[3*j+a] >= mesh.bounds.min[a] && mesh.positions[3*j+a] <= mesh.bounds.max[a]);
    }
    assert.equal(signals.size, 2);
    const gap = wheelMargin(mesh);
    assert.ok(gap > .005, spec.heroId + ' clearance ' + gap);
    nearest = Math.min(nearest, gap);
    triangles += part.count / 3;
  }
  t.diagnostic(JSON.stringify({triangles, nearest}));
});

test('the real WebGL draw loop sends idle, boost and brake priority without re-uploading', () => {
  const renderer = Object.create(KartRenderer3D.prototype);
  const lamps = [], anchors = [];
  let builds = 0;
  Object.assign(renderer, {
    gl: { depthMask(){}, uniform1f(){}, uniform2f(location, team, signal){ lamps.push([team,signal]); } },
    options:{ coach: spec => { builds++; return buildCoachMesh(spec); } },
    _uploadMesh: mesh => mesh, _primitive: () => ({}), _drawMesh(){},
    meshProgram: { uniforms:{} }, scene: { terrain: () => 0 },
    camera: { yaw:0, eye:[0,28,90] }, kartMeshes: new Map(), wheelAngles: new Map(), riderSeats: [], canvas: {}
  });
  const spec = {...originals.find(k => k.heroId === 'neris_vale'), crossingDriver:'home'};
  const player = { id:'player', kartSpec:spec, x:0, y:0, speed:110, angle:0 };
  for (const [boost,brakeInput] of [[0,false],[.6,false],[.6,true],[0,true]]) {
    const [driver] = renderer._drawKarts({player:{...player, boost, brakeInput}}, 1/60);
    anchors.push(driver.origin[1]);
  }
  assert.deepEqual(renderer.riderSeats, []);
  assert.equal(builds, 1);
  assert.equal(new Set(anchors).size, 1);
  assert.ok(Number.isFinite(anchors[0]) && anchors[0] > 12);
  assert.deepEqual(lamps, [[0,0],[0,1],[0,-1],[0,-1]]);
});
