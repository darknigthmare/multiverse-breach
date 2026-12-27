import { meshBuilder, addTriangle, addQuad, addBox, mergePlaced } from './kartMeshPrimitives.js';
export { meshBuilder, addTriangle, addQuad, addBox, addCylinder, addSphere, addDisc } from './kartMeshPrimitives.js';
import { paintStartPanels } from './kartFrontageMesh.js';
import { buildLandmarkMesh,KART_LANDMARK_KINDS } from './kartLandmarkMesh.js';
export { buildLandmarkMesh,KART_LANDMARK_KINDS };
import { addKartLandscaping, addBridge, addTunnel, addDistrictHorizon, trimLandmark } from './kartRoadside.js';
import { clamp, colorRgba, createKartTerrain, cross3, normalize3, tint } from './kart3DMath.js';
import { KART_THEME_LANDMARKS } from './kartTrackDesigns.js';
import { getKartTrackEnvironment } from './kartTracks.js';

export function toMeshData(mesh) {
  return { positions: new Float32Array(mesh.positions), normals: new Float32Array(mesh.normals), colors: new Float32Array(mesh.colors), indices: null };
}

export function getKartEnvironment(track) {
  return {
    sky: '#101a35', fog: '#496278', ground: '#263d41', road: '#26313c', shoulder: '#7cbdb5',
    accent: '#7be5d5', fogNear: 235, fogFar: 1550,
    ...getKartTrackEnvironment(track)
  };
}

// A bevel-free mitered ribbon follows the real centreline. Only the render join
// is clamped at acute corners; no smoothing or new simulation path is invented.
export function buildRoadRibbon(points, width) {
  if (!Array.isArray(points) || points.length < 3) return [];
  return points.map((point, index) => {
    const before = points[(index + points.length - 1) % points.length], after = points[(index + 1) % points.length];
    const aLength = Math.hypot(point.x - before.x, point.y - before.y) || 1;
    const bLength = Math.hypot(after.x - point.x, after.y - point.y) || 1;
    const a = { x: -(point.y - before.y) / aLength, y: (point.x - before.x) / aLength };
    const b = { x: -(after.y - point.y) / bLength, y: (after.x - point.x) / bLength };
    const magnitude = Math.hypot(a.x + b.x, a.y + b.y);
    const nx = magnitude > 0.001 ? (a.x + b.x) / magnitude : b.x;
    const nz = magnitude > 0.001 ? (a.y + b.y) / magnitude : b.y;
    const miter = Math.min(width, width / 2 / Math.max(0.25, nx * b.x + nz * b.y));
    return { left: [point.x + nx * miter, point.y + nz * miter], right: [point.x - nx * miter, point.y - nz * miter] };
  });
}

// Terrain, paint and roadside details share the same height function. Keep
// road joins along the exact simulation segments even at acute corners.
function addRoad(mesh, track, environment) {
  const points = track.waypoints, half = track.roadWidth / 2;
  const ribbon = buildRoadRibbon(points, track.roadWidth);
  const edge = tint(environment.road, 0.72);
  const paint = colorRgba(environment.road).slice(0, 3).every(n => n > 0.6) ? '#544e47' : '#c9d8dc';
  const lanes = [-half - 7, -half - 5, -half, -half + 2, -half + 3.4, -half + 8,
    ...Array.from({ length: 7 }, (_, i) => (i - 3) * (half - 8) / 4),
    half - 8, half - 3.4, half - 2, half, half + 5, half + 7];
  ribbon.forEach((row, index) => {
    const next = ribbon[(index + 1) % ribbon.length];
    const length = Math.max(...['left', 'right'].map(k => Math.hypot(row[k][0] - next[k][0], row[k][1] - next[k][1])));
    const count = 2 * Math.max(1, Math.ceil(length / 30));
    const point = (t, d, h = 0) => {
      const w = (1 + d / half) / 2;
      const at = (end, axis) => end.left[axis] * w + end.right[axis] * (1 - w);
      return [(1 - t) * at(row, 0) + t * at(next, 0), 0.22 + h,
        (1 - t) * at(row, 1) + t * at(next, 1)];
    };
    for (let i = 0; i < count; i++) {
      const t = i / count, u = (i + 1) / count;
      for (let j = 1; j < lanes.length; j++) {
        const a = lanes[j - 1], b = lanes[j], d = Math.abs((a + b) / 2);
        const elevation = v => Math.abs(v) === half + 5 ? 1.15 : 0;
        const color = d > half + 5 ? '#1d2835' : d > half
          ? i % 2 === 0 ? environment.shoulder : tint(environment.shoulder, 0.38)
          : d > half - 2 ? edge : d > half - 3.4 ? paint : d > half - 8 ? edge : environment.road;
        addQuad(mesh, point(t, a, elevation(a)), point(u, a, elevation(a)),
          point(u, b, elevation(b)), point(t, b, elevation(b)), color);
      }
      if (i % 2 === 0) {
        const end = (i + 0.78) / count;
        addQuad(mesh, point(t, -0.85, 0.16), point(end, -0.85, 0.16),
          point(end, 0.85, 0.16), point(t, 0.85, 0.16), tint(paint, 0.83));
      }
    }
    const turn = track.turns?.find(turn => turn.index === (index + 1) % ribbon.length);
    if (!turn) return;
    // Keep the bars on the same mitred edge as the underlying triangles.
    for (const { start, end, color } of turn.kerbs) {
      const t = 1 + start / turn.length, u = 1 + end / turn.length;
      addQuad(mesh, point(t, turn.inner, .17), point(u, turn.inner, .17),
        point(u, turn.outer, .17), point(t, turn.outer, .17), color);
    }
  });
}

function addRoadDecor(mesh, track) {
  const points = track.waypoints, half = track.roadWidth / 2;
  for (const fork of track.forks || []) {
    for (const { points, color } of fork.quads) {
      addQuad(mesh, ...points.map(p => [p.x, 0.95 + p.h, p.y]), color);
    }
  }
  for (const pad of track.boostPads || []) {
    const road = points.reduce((best, point, index) => {
      const next = points[(index + 1) % points.length], dx = next.x - point.x, dz = next.y - point.y;
      const t = clamp(((pad.x - point.x) * dx + (pad.y - point.y) * dz) / (dx * dx + dz * dz || 1), 0, 1);
      const distance = Math.hypot(pad.x - point.x - dx * t, pad.y - point.y - dz * t);
      return distance < best.distance ? { distance, angle: Math.atan2(dz, dx) } : best;
    }, { distance: Infinity, angle: 0 });
    const local = meshBuilder();
    for (const x of [-14, 14]) addBox(local, x, 0.3, 0, 1.6, 0.25, 41, '#fff2a4');
    for (const z of [-12, 0, 12]) {
      addQuad(local, [-13, 0.48, z - 6], [-13, 0.48, z + 6], [13, 0.48, z + 6], [13, 0.48, z - 6], '#335461');
      for (const side of [-1, 1]) addQuad(local, [0, 0.78, z - 6], [0, 0.78, z - 0.5],
        [side * 11, 0.78, z + 6], [side * 11, 0.78, z + 1], '#fff08a');
    }
    mergePlaced(mesh, local, pad.x, 0, pad.y, -road.angle - Math.PI / 2);
  }
  const start = track.start || points[0], next = points[1], angle = Math.atan2(next.y - points[0].y, next.x - points[0].x);
  const tx = Math.cos(angle), tz = Math.sin(angle), nx = -tz, nz = tx;
  for (let x = 0; x < 12; x += 1) {
    for (let z = 0; z < 2; z += 1) {
      const a = -half + track.roadWidth * x / 12, b = -half + track.roadWidth * (x + 1) / 12;
      const c = (z - 1) * 9, d = c + 9;
      const point = (s, t) => [start.x + nx * s + tx * t, 0.7, start.y + nz * s + tz * t];
      addQuad(mesh, point(a, c), point(a, d), point(b, d), point(b, c), (x + z) % 2 ? '#111827' : '#dce9e7');
    }
  }
}

// An outward arrow board sits beyond the rumble strip. Cut the inside of a
// turn and the board stays on the opposite side of the road.
function addTrackSigns(mesh, track, environment, terrain,fronts) {
  const points = track.waypoints, half = track.roadWidth / 2;
  for (const fork of track.forks || []) {
    for (const { color, points: panel } of fork.signs) {
      addQuad(mesh, ...panel.map(p => [p.x, terrain(p.x, p.y) + p.h, p.y]), color);
    }
  }
  const sign = meshBuilder();
  addBox(sign, 0, 6, 0, 34, 15, 2, '#10202c');
  addBox(sign, 0, 20, 0, 34, 1, 2.2, environment.shoulder);
  for (const side of [-1, 1]) addBox(sign, side * 12, -2, 0, 1.6, 8, 1.6, '#34465b');
  for (const x of [-11, 0, 11]) {
    for (const z of [-1.2, 1.2]) for (const dy of [-6, 6]) addQuad(sign, [x + 1, 13, z], [x - 5, 13 + dy, z],
      [x - 1, 13 + dy, z], [x + 5, 13, z], '#ffe67e');
  }
  const ribbon = buildRoadRibbon(points, track.roadWidth + 36);
  const post = meshBuilder();
  addBox(post, 0, -1, 0, 2.2, 8.5, 2.2, '#253747');
  addBox(post, 0, 5, 0, 2.4, 2.6, 2.4, environment.accent);
  points.forEach((p, index) => {
    const a = points[(index + points.length - 1) % points.length], b = points[(index + 1) % points.length];
    const incoming = Math.atan2(p.y - a.y, p.x - a.x), outgoing = Math.atan2(b.y - p.y, b.x - p.x);
    const turn = Math.atan2(Math.sin(outgoing - incoming), Math.cos(outgoing - incoming));
    if (Math.abs(turn) >= 0.42) {
      const [x, z] = turn > 0 ? ribbon[index].right : ribbon[index].left;
      mergePlaced(mesh, sign, x, terrain(x, z), z, -incoming - Math.PI / 2 + (turn < 0 ? Math.PI : 0));
    }
    if (Math.hypot(b.x - p.x, b.y - p.y) > 72) {
      for (const side of [-1, 1]) {
        const x = (p.x + b.x) / 2 - Math.sin(outgoing) * (half + 9) * side;
        const z = (p.y + b.y) / 2 + Math.cos(outgoing) * (half + 9) * side;
        mergePlaced(mesh, post, x, terrain(x, z), z, -outgoing);
      }
    }
  });
  const start = track.start || points[0], angle = Math.atan2(points[1].y - points[0].y, points[1].x - points[0].x);
  const gate = meshBuilder();
  for (const side of [-1, 1]) {
    const x = side * (half + 10);
    addBox(gate, x, -14, 0, 9, 75, 8, '#273a53');
    addBox(gate, x, 0, 0, 12, 12, 10, '#344a60');
    addBox(gate, x - side * 4.5, 10, 0, 1.8, 43, 8, environment.shoulder);
  }
  addBox(gate, 0, 55, 0, track.roadWidth + 30, 10, 8, '#25374b');
  for (const y of [55, 64]) addBox(gate, 0, y, 0, track.roadWidth + 30, 1.3, 8.4, environment.shoulder);
  for (let i = -6; i <= 6; i++) {
    for (let j = 0; j < 2; j++) {
      addBox(gate, i * 3.6, 56.5 + j * 3.5, 0, 3.6, 3.5, 8.4, (i + j) % 2 ? '#162332' : '#edfaff');
    }
  }
  if(terrain.plan){
    const {frame,stone,tip}=terrain.plan;
    const signs=meshBuilder();
    paintStartPanels(signs,half);
    mergePlaced(fronts,signs,start.x,terrain(start.x,start.y),start.y,-angle-Math.PI/2);
    for(const sign of [-1,1]){
      const x=sign*(half+10);
      addBox(gate,x,11,0,10,3,11,frame);
      addBox(gate,x,44,0,11,5,11,frame);
      addBox(gate,x,65,0,14,4,10,stone);
      addBox(gate,x,69,0,7,3,7,environment.accent);
      const flag=x+sign*24;
      addBox(gate,x+sign*11.5,60,0,26,2,2,frame);
      for(const z of [-1,1]){
        addQuad(gate,[x+sign*9,59,z],[flag,59,z],[flag,36,z],[x+sign*9,28,z],stone);
        addQuad(gate,[x+sign*9,41,z*1.1],[flag,49,z*1.1],[flag,44,z*1.1],[x+sign*9,36,z*1.1],tip);
      }
      for(let j=0;j<3;j++){
        const pad=sign*(29+j*7);
        addQuad(gate,[pad,61,4.2],[pad+sign*4,61,4.2],[pad+sign*1,57,4.2],[pad-sign*3,57,4.2],environment.accent);
      }
    }
  }
  mergePlaced(mesh, gate, start.x, terrain(start.x, start.y), start.y, -angle - Math.PI / 2);
}

function addLandscape(mesh, environment, terrain) {
  const kinds = KART_THEME_LANDMARKS[environment.theme];
  if (!kinds) return;
  // Two independent depths give the skyline parallax. Keep it entirely
  // outside the simulation rectangle, including the legacy wide layouts.
  for (let i = 0; i < 56; i++) {
    const angle = i * 2 * Math.PI / 56;
    const radius = 900 + (i % 2) * 430 + 68 * Math.cos(i * 17);
    const x = 480 + radius * Math.cos(angle), z = 270 + radius * Math.sin(angle);
    const height = 89 + 122 * (0.5 + Math.cos(15 * i) * 0.5) + (i % 2) * 90;
    const kind = environment.theme === 'nexus' && i % 3 !== 0 ? 'tower' : kinds[(i * 7 + Math.floor(i / 3)) % kinds.length];
    const width = kind === 'tree' ? 72 : 80 + (i % 5) * 16;
    const silhouette = buildLandmarkMesh({ kind, width, height, depth: width * 0.82,
      color: tint(environment.ground, 1.18), accent: tint(i % 4 ? environment.shoulder : environment.accent, 0.95) });
    mergePlaced(mesh, silhouette, x, terrain(x, z) - 28, z, -angle + Math.PI / 2);
  }
}

export function buildKartEnvironmentMesh(track) {
  if (!track?.waypoints?.length) throw new Error('A 3D race needs the simulation track waypoints.');
  const mesh = meshBuilder(), environment = getKartEnvironment(track);
  const terrain = createKartTerrain(track), layers = [];
  let first = 0;
  const finishLayer = material => {
    const last = mesh.positions.length / 3;
    layers.push({ material, start: first, count: last - first });
    first = last;
  };
  const xs = [-2800, -900, ...Array.from({ length: 49 }, (_, i) => i * 25 - 120), 1700, 3700];
  const zs = [-2900, -850, ...Array.from({ length: 33 }, (_, i) => i * 25 - 130), 1350, 3400];
  const bed=terrain.bed || ((x,z)=>terrain(x,z)-.7);
  const heightRows=zs.map(z=>xs.map(x=>[x,bed(x,z),z]));
  for (let i = 1; i < xs.length; i++) {
    for (let j = 1; j < zs.length; j++) {
      const a=heightRows[j-1],b=heightRows[j];
      const dry=terrain.plan?.coastal;
      const shade=dry ? tint(environment.theme==='ocean'?'#457779':'#cfac75',.9+.08*Math.sin(i+j))
        : terrain.plan ? tint(environment.ground,.9+.14*Math.sin(i*.68)*Math.cos(j*.81)) : environment.ground;
      addQuad(mesh,a[i-1],b[i-1],b[i],a[i],shade);
    }
  }
  finishLayer('ground');
  if(terrain.plan?.coastal){
    addQuad(mesh,[-2800,0,-2900],[-2800,0,3400],[3700,0,3400],[3700,0,-2900],
      environment.theme==='ocean'?'#0c617c':'#168f9b');
    finishLayer('water');
  }
  addRoad(mesh, track, environment);
  addRoadDecor(mesh, track);
  // Recompute facet normals only for the deformed road. Geometry intended to
  // remain upright (signs, gantries, buildings) is placed after this pass.
  for (let i = first * 3; i < mesh.positions.length; i += 9) {
    const v = mesh.positions;
    for (let j = i; j < i + 9; j += 3) v[j + 1] += terrain(v[j], v[j + 2]);
    const edge = j => [v[j] - v[i], v[j + 1] - v[i + 1], v[j + 2] - v[i + 2]];
    const normal = normalize3(cross3(edge(i + 3), edge(i + 6)));
    if (normal[1] < 0) normal.forEach((n, k) => { normal[k] = -n; });
    for (let j = 0; j < 9; j++) mesh.normals[i + j] = normal[j % 3];
  }
  finishLayer('road');
  if(terrain.plan)addDistrictHorizon(mesh,terrain,environment);
  else addLandscape(mesh, environment, terrain);
  finishLayer('horizon');
  const fronts=meshBuilder();
  addTrackSigns(mesh, track, environment, terrain,fronts);
  const landmarks = environment.landmarks || [];
  const unhandledLandmarks = [];
  for (const landmark of landmarks) {
    if (!KART_LANDMARK_KINDS.includes(landmark.kind)) { unhandledLandmarks.push(landmark.kind); continue; }
    const x = Number(landmark.x) || 0, z = Number(landmark.z) || 0;
    const support = terrain(x, z) + (Number(landmark.y) || 0);
    if(terrain.plan&&!landmark.y)trimLandmark(mesh,terrain,landmark,x,z,support);
    const radius = Math.min(36, landmark.width * 0.92);
    if (radius > 2 && !landmark.y) {
      for (let i = 0; i < 14; i++) {
        const rim = a => {
          const px = x + radius * Math.cos(a), pz = z + radius * 0.85 * Math.sin(a);
          return [px, terrain(px, pz) + 0.05, pz];
        };
        addTriangle(mesh, [x, support + 0.05, z], rim((i + 1) * Math.PI / 7), rim(i * Math.PI / 7), [0, 0.02, 0.05, 0.88]);
        mesh.colors[mesh.colors.length - 1] = 0;
        mesh.colors[mesh.colors.length - 5] = 0;
      }
    }
    const plan=terrain.plan;
    const art=plan&&landmark.decorative ? {...landmark,
      color:['palm','tree','voxel-tree'].includes(landmark.kind)?plan.leaf:
        ['crystal','spire'].includes(landmark.kind)?tint(environment.accent,.75):plan.frame,
      accent:environment.accent}:landmark;
    const prop=buildLandmarkMesh(art,plan?track.universe:null,plan);
    const placement=[x,support-1.2,z,Number(landmark.rotation)||0,Number(landmark.scale)||1];
    if(prop.faceColorStart!=null){
      const offset=prop.faceColorStart;
      mergePlaced(fronts,{positions:prop.positions.splice(offset*3/4),
        normals:prop.normals.splice(offset*3/4),colors:prop.colors.splice(offset)},...placement);
    }
    mergePlaced(mesh,prop,...placement);
  }
  const plants=terrain.plan?addKartLandscaping(mesh,terrain,environment):[];
  if(terrain.plan)addBridge(mesh,terrain,environment);
  finishLayer('scenery');
  if(terrain.plan){
    if(fronts.positions.length){
      mergePlaced(mesh,fronts,0,0,0);
      finishLayer('frontage');
    }
    addTunnel(mesh,terrain,environment);
    finishLayer('tunnel');
  }
  return { ...toMeshData(mesh), terrain, layers, environment, plants,
    landmarkCount: landmarks.length - unhandledLandmarks.length, unhandledLandmarks };
}
