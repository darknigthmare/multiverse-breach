import assert from 'node:assert/strict';
import test from 'node:test';
import { KartRenderer3D, getKartDriverCandidates3D, getKartDriverCrop, getKartRenderSize } from '../../src/game/kart/kartRenderer3D.js';
import {
  KART_LANDMARK_KINDS, buildLandmarkMesh, buildRoadRibbon, buildKartEnvironmentMesh, meshBuilder
} from '../../src/game/kart/kartEnvironment3D.js';
import { createKartTerrain, kartSurfaceMatrix, kartWorldMatrix, lookAt4, multiply4, scale4, transformPoint4 } from '../../src/game/kart/kart3DMath.js';
import { addTimingGate, timingPostMask } from '../../src/game/kart/kartSignals3D.js';
import { makeKartSurfaceGrain } from '../../src/game/kart/kartMaterials3D.js';
import { getKartForHero } from '../../src/game/kart/kartRoster.js';
import { BalconyLap } from '../../src/game/kart/balconyLap.js';
import { BalconyRenderer, balconyMesh } from '../../src/game/kart/balconyArch.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { raceQuarter } from '../../src/game/kart/kartQuarter.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';

const close = (actual, expected, tolerance = 0.0001) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);
const basicTrack = () => ({
  id: 'renderer-lifecycle', roadWidth: 70, start: { x: 400, y: 420 },
  waypoints: [{ x: 400, y: 420 }, { x: 150, y: 280 }, { x: 400, y: 100 }, { x: 760, y: 280 }],
  boostPads: [{ x: 320, y: 375 }], itemBoxes: [{ x: 400, y: 100, respawn: 0 }],
  hazards: [{ x: 200, y: 300, r: 20 }], fragmentPickups: [{ x: 350, y: 120 }],
  surfaceZones: [{ x: 380, y: 410, r: 22, type: 'ice' }],
  environment: { sky: '#123456', ground: '#345678', road: '#345678', fog: '#123456', shoulder: '#47a8a1', landmarks: [] }
});
const raceFixture = (driver = false) => ({
  time: 4, track: basicTrack(), projectiles: [], particles: [], opponents: [],
  player: { id: 'test-racer', x: 400, y: 420, angle: 3.65, speed: 180, air: 0, boost: 0, shield: 0,
    kartSpec: { id: 'kart-test', heroId: 'hero-test', color: '#d28b43', accent: '#80d7c8',
      ...(driver ? { driverSprite: { candidates: [{ src: '/same-hero/source-a.png', columns: 4, rows: 8 }, { src: '/same-hero/source-b.png', columns: 1, rows: 1 }] } } : {}) } }
});

// A GL call recorder exercises allocation, real draw dispatch, restoration and
// cleanup. It does not claim to compile GLSL or to replace the native browser run.
function fakeSurface({ failProgramAt = -1 } = {}) {
  let id = 0, programCount = 0;
  const liveBuffers = new Set(), livePrograms = new Set(), liveTextures = new Set(), liveShaders = new Set();
  const enabledAttributes = new Set(), attributeBuffers = new Map();
  const calls = [], listeners = new Map(), images = [];
  const allocated = (kind, live) => { const object = { kind, id: ++id }; live.add(object); return object; };
  const deleted = (object, live) => { if (object) { assert.ok(live.has(object), `double-delete ${object.kind} ${object.id}`); live.delete(object); } };
  const gl = {
    ARRAY_BUFFER: 1, STATIC_DRAW: 2, VERTEX_SHADER: 3, FRAGMENT_SHADER: 4, COMPILE_STATUS: 5, LINK_STATUS: 6,
    DEPTH_TEST: 7, CULL_FACE: 8, LEQUAL: 9, BLEND: 10, SRC_ALPHA: 11, ONE_MINUS_SRC_ALPHA: 12,
    FLOAT: 13, TRIANGLES: 14, TRIANGLE_STRIP: 15, COLOR_BUFFER_BIT: 16, DEPTH_BUFFER_BIT: 32,
    TEXTURE_2D: 40, TEXTURE_WRAP_S: 41, TEXTURE_WRAP_T: 42, TEXTURE_MIN_FILTER: 43, TEXTURE_MAG_FILTER: 44,
    CLAMP_TO_EDGE: 45, LINEAR: 46, RGBA: 47, UNSIGNED_BYTE: 48, TEXTURE0: 49,
    UNPACK_FLIP_Y_WEBGL: 50, UNPACK_PREMULTIPLY_ALPHA_WEBGL: 51,
    INVALID_OPERATION: 0x0502, error: 0,
    lost: false, viewport() {}, enable() {}, disable() {}, depthFunc() {}, depthMask() {}, blendFunc() {}, clear() {},
    shaderSource() {}, compileShader() {}, attachShader() {}, linkProgram() {},
    createShader() { return allocated('shader', liveShaders); },
    deleteShader(shader) { deleted(shader, liveShaders); },
    getShaderParameter() { return true; }, getShaderInfoLog() { return ''; },
    createProgram() { const program = allocated('program', livePrograms); program.ordinal = ++programCount; return program; },
    getProgramParameter(program) { return program.ordinal !== failProgramAt; }, getProgramInfoLog() { return 'injected link failure'; },
    deleteProgram(program) { deleted(program, livePrograms); },
    getAttribLocation(program, name) { return ({ aPosition: 0, aNormal: 1, aColor: 2, aUv: 1 })[name]; },
    getUniformLocation(program, name) { return { program, name }; },
    createBuffer() { return allocated('buffer', liveBuffers); },
    deleteBuffer(buffer) {
      deleted(buffer, liveBuffers);
      if (this.boundBuffer === buffer) this.boundBuffer = null;
      // WebGL detaches a deleted buffer, but leaves the attribute enabled.
      for (const [index, bound] of attributeBuffers) if (bound === buffer) attributeBuffers.set(index, null);
    },
    bindBuffer(target, buffer) { this.boundBuffer = buffer; },
    bufferData(target, data) { assert.ok(data.every(Number.isFinite)); this.boundBuffer.length = data.length; },
    enableVertexAttribArray(index) { enabledAttributes.add(index); },
    disableVertexAttribArray(index) { enabledAttributes.delete(index); },
    vertexAttribPointer(index) { attributeBuffers.set(index, this.boundBuffer); },
    uniformMatrix4fv(location, transpose, values) { assert.equal(transpose, false); assert.ok([...values].every(Number.isFinite)); },
    uniform1f() {}, uniform1i() {}, uniform2f() {}, uniform3fv() {}, uniform4fv() {},
    useProgram(program) { assert.ok(livePrograms.has(program)); this.currentProgram = program; },
    drawArrays(mode, start, count) {
      // The no-client-arrays rule applies even to enabled attributes unused
      // by the current shader, e.g. normals left behind when drawing the sky.
      if ([...enabledAttributes].some(index => !liveBuffers.has(attributeBuffers.get(index)))) {
        this.error ||= this.INVALID_OPERATION;
        return;
      }
      calls.push({ mode, start, count, program: this.currentProgram });
    },
    getError() { const error = this.error; this.error = 0; return error; },
    isContextLost() { return this.lost; },
    createTexture() { return allocated('texture', liveTextures); },
    deleteTexture(texture) { deleted(texture, liveTextures); },
    REPEAT: 51, LINEAR_MIPMAP_LINEAR: 52, generateMipmap() {},
    bindTexture() {}, pixelStorei() {}, texParameteri() {}, texImage2D() {}, activeTexture() {}
  };
  const canvas = {
    width: 960, height: 540,
    getContext(kind) { assert.equal(kind, 'webgl', '3D must not masquerade as a 2D canvas'); return gl; },
    getBoundingClientRect: () => ({ width: 960, height: 540 }),
    addEventListener(name, fn) { listeners.set(name, fn); },
    removeEventListener(name, fn) { assert.equal(listeners.get(name), fn); listeners.delete(name); }
  };
  const imageFactory = () => { const image = {}; images.push(image); return image; };
  return { canvas, gl, liveBuffers, livePrograms, liveTextures, liveShaders, enabledAttributes, calls, listeners, images, imageFactory,
    lose() { gl.lost = true; let prevented = false; listeners.get('webglcontextlost')({ preventDefault() { prevented = true; } });
      assert.equal(prevented, true); liveBuffers.clear(); livePrograms.clear(); liveTextures.clear(); },
    restore() {
      gl.lost = false; gl.error = 0; gl.boundBuffer = null; gl.currentProgram = null;
      enabledAttributes.clear(); attributeBuffers.clear();
      listeners.get('webglcontextrestored')();
    } };
}

test('kart model forward matches simulation movement at every cardinal heading', () => {
  for (const angle of [0, Math.PI / 2, Math.PI, -Math.PI / 2, 0.83]) {
    const matrix = kartWorldMatrix({ x: 321, y: 123, angle }, 12, 8);
    const forward = transformPoint4(matrix, [0, 0, -1]);
    close(forward[0], 321 + Math.cos(angle) * 12); close(forward[2], 123 + Math.sin(angle) * 12); close(forward[1], 8);
    close(transformPoint4(matrix, [0, 1, 0])[1], 20);
  }
});

test('look-at centers the target and handles a vertical overview without NaN', () => {
  for (const [eye, target] of [[[10, 30, 100], [10, 0, 0]], [[0, 200, 0], [0, 0, 0]]]) {
    const matrix = lookAt4(eye, target);
    assert.ok([...matrix].every(Number.isFinite));
    const projected = transformPoint4(matrix, target);
    close(projected[0], 0); close(projected[1], 0); assert.ok(projected[2] < 0);
  }
});

test('road ribbon closes on the exact simulation centerline instead of smoothing corners', () => {
  const points = [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }];
  const unchanged = structuredClone(points), ribbon = buildRoadRibbon(points, 20);
  assert.deepEqual(points, unchanged); assert.equal(ribbon.length, points.length);
  for (const [index, row] of ribbon.entries()) {
    close((row.left[0] + row.right[0]) / 2, points[index].x);
    close((row.left[1] + row.right[1]) / 2, points[index].y);
    close(Math.abs(row.left[0] - points[index].x), 10);
    close(Math.abs(row.left[1] - points[index].y), 10);
  }
});

test('the road, wheelbase and crossing line share one continuous surface without changing the course', () => {
  const track = basicTrack(), terrain = createKartTerrain(track);
  const scene = buildKartEnvironmentMesh(track);
  const road = scene.layers.find(layer => layer.material === 'road');
  let min = Infinity, max = -Infinity;
  for (let i = road.start; i < road.start + road.count; i++) {
    const [x, altitude, z] = scene.positions.subarray(i * 3, i * 3 + 3);
    const y = terrain(x, z);
    min = Math.min(min, y);
    max = Math.max(max, y);
    assert.ok(altitude >= y && altitude <= y + 1.4);
  }
  assert.ok(max - min > 10);
  for (const angle of [0, 0.6, -2.1, Math.PI]) {
    const kart = { x: 359, y: 233, angle };
    const pose = kartWorldMatrix(kart, 12, 0.7, terrain);
    const crossing = kartSurfaceMatrix(terrain, kart.x, kart.y, angle, 0.7);
    for (const lateral of [-1, 1]) {
      const [x, y, z] = transformPoint4(pose, [lateral, 0, 0]);
      const gate = transformPoint4(crossing, [lateral * 12, 0, 0]);
      close(x, gate[0]); close(y, gate[1]); close(z, gate[2]);
      close(y - terrain(x, z), 0.7, 0.25);
    }
  }
});

test('a timing post between the chase camera and the kart clears only that side of the gate', () => {
  // Atrium, third timing gate, 390px chase view while approaching the linked boost.
  const track = getKartUniverseTracks()['kart-nexus-de-convergence-e545983a'];
  const terrain = createKartTerrain(track);
  const base = kartSurfaceMatrix(terrain, 810.646, 275.696, 1.03952, 0.72);
  const model = multiply4(base, scale4(track.roadWidth / 2, 1, 1));
  const eye = [839.64, 99.78, 206.85], target = [752.94, terrain(752.94, 322.68) + 4, 322.68];
  assert.equal(timingPostMask(model, eye, target), 1);
  assert.equal(timingPostMask(model, eye, [target[0], target[1] + 45, target[2]]), 3);
  assert.equal(timingPostMask(model, eye, [800, 32, 262]), 3);
  assert.equal(timingPostMask(scale4(40, 1, 1), [-41, 84, -120], [-41, 4, 20]), 2);
  const floor = meshBuilder();
  addTimingGate(floor, 0);
  assert.ok(floor.positions.length > 0);
  for (const mask of [1, 2, 3]) {
    const gate = meshBuilder();
    addTimingGate(gate, mask);
    const ground = [];
    for (let i = 0; i < gate.positions.length; i += 3) {
      const [x, y, z] = gate.positions.slice(i, i + 3);
      if (y === 0) ground.push(x, y, z);
      else assert.ok(mask & (x < 0 ? 1 : 2));
    }
    assert.deepEqual(ground, floor.positions);
  }
});

test('the rear-facing Mirelle bust is cropped above the kart, with only same-pilot fallbacks', () => {
  const mirelle = getKartForHero('arca_mirelle'), original = mirelle.driverSprite.candidates;
  const [rear, ...fallbacks] = getKartDriverCandidates3D(mirelle);
  assert.match(rear.src, /arca-mirelle-kart-directions.png$/);
  const crop = getKartDriverCrop(1254, 1254, rear);
  assert.ok(crop.x >= 101 && crop.y >= 330 && crop.x + crop.width < 230 && crop.y + crop.height <= 471);
  assert.deepEqual(fallbacks, original);
  const other = getKartForHero('arca_loom');
  assert.deepEqual(getKartDriverCandidates3D(other), other.driverSprite.candidates);
});

test('reusable material texture and lane signals survive a context restore and clear after a lap choice', () => {
  const grain = makeKartSurfaceGrain();
  assert.equal(grain.length, 128 * 128 * 4);
  assert.deepEqual(grain, makeKartSurfaceGrain());
  const surface = fakeSurface(), renderer = new KartRenderer3D(surface.canvas), engine = raceFixture();
  engine.track.routeChoices = ['boost', 'shield'].map((kind, i) => ({ x: 320, y: 370 + 40 * i, angle: -2.64, r: 17, kind }));
  let open = true;
  engine.isRouteChoiceOpen = () => open;
  renderer.draw(engine);
  const before = renderer.getTelemetry();
  assert.equal(before.routeChoices, 2);
  assert.equal(surface.liveTextures.size, 1);
  assert.deepEqual(before.layers, ['ground', 'road', 'horizon', 'scenery']);
  open = false;
  renderer.draw(engine);
  assert.equal(renderer.getTelemetry().routeChoices, 0);
  assert.equal(before.drawCalls - renderer.getTelemetry().drawCalls, 4);
  open = true;
  surface.lose(); surface.restore(); renderer.draw(engine);
  assert.equal(renderer.getTelemetry().routeChoices, 2);
  assert.equal(surface.liveTextures.size, 1);
  renderer.dispose();
  assert.equal(surface.liveTextures.size, 0);
});

test('all landmark meshes stay inside their declared corridor clearance footprints', () => {
  for (const kind of KART_LANDMARK_KINDS) {
    const mesh = buildLandmarkMesh({ kind, width: 43, height: 119, depth: 27, color: '#577c5a', accent: '#cc9d67' });
    assert.ok(mesh.positions.length > 0, kind); assert.equal(mesh.positions.length % 9, 0, kind);
    for (let index = 0; index < mesh.positions.length; index += 3) {
      assert.ok(Math.abs(mesh.positions[index]) <= 21.50001, `${kind} width`);
      assert.ok(mesh.positions[index + 1] >= -0.00001 && mesh.positions[index + 1] <= 119.00001, `${kind} height`);
      assert.ok(Math.abs(mesh.positions[index + 2]) <= 13.50001, `${kind} depth`);
      close(Math.hypot(...mesh.normals.slice(index, index + 3)), 1);
    }
  }
});

test('the complete circuit catalogue only requests implemented 3D landmark kinds', () => {
  for (const track of Object.values(getKartUniverseTracks())) {
    for (const landmark of track.environment.landmarks) assert.ok(KART_LANDMARK_KINDS.includes(landmark.kind), `${track.universe}: ${landmark.kind}`);
  }
});

test('Nexus, Halo, Alien, Sonic and Minecraft scenery produces real finite triangles', () => {
  const selected = new Set(['Nexus de Convergence', 'Halo', 'Alien', 'Sonic', 'Minecraft']);
  const tracks = Object.values(getKartUniverseTracks()).filter(track => selected.has(track.universe));
  assert.equal(tracks.length, selected.size);
  for (const track of tracks) {
    const before = JSON.stringify(track), mesh = buildKartEnvironmentMesh(track);
    assert.ok(mesh.positions.length > 1000); assert.ok(mesh.positions.every(Number.isFinite));
    assert.equal(mesh.normals.length, mesh.positions.length); assert.equal(mesh.colors.length, mesh.positions.length / 3 * 4);
    assert.deepEqual(mesh.unhandledLandmarks, []); assert.equal(JSON.stringify(track), before);
  }
});

test('driver atlas crops use the source frame and pixel trims, including a different fallback grid', () => {
  assert.deepEqual(getKartDriverCrop(480, 640, { columns: 4, rows: 8, col: 2, row: 3, trim: { left: 10, right: 20, top: 2, bottom: 8 } }),
    { x: 250, y: 242, width: 90, height: 70 });
  assert.deepEqual(getKartDriverCrop(256, 512, { columns: 1, rows: 1 }), { x: 0, y: 0, width: 256, height: 512 });
  assert.equal(getKartDriverCrop(0, 100), null);
});

test('mobile and very large canvases respect the actual pixel budget', () => {
  assert.deepEqual(getKartRenderSize(320, 180, 3), { width: 480, height: 270, pixelRatio: 1.5 });
  assert.deepEqual(getKartRenderSize(2560, 1440, 2), { width: 1920, height: 1080, pixelRatio: 0.75 });
  const portrait = getKartRenderSize(1400, 3000, 3);
  assert.ok(portrait.height <= 1440); assert.ok(portrait.width <= 1920);
});

function assertOverviewContains(renderer, point, label) {
  const matrix = renderer.viewProjection;
  const w = matrix[3] * point[0] + matrix[7] * point[1] + matrix[11] * point[2] + matrix[15];
  assert.ok(w > 0, `${label}: behind the overview camera`);
  const ndc = transformPoint4(matrix, point).map(component => component / w);
  assert.ok(Math.abs(ndc[0]) <= 0.84001, `${label}: horizontal crop or missing margin (${ndc[0]})`);
  assert.ok(Math.abs(ndc[1]) <= 0.84001, `${label}: vertical crop or missing margin (${ndc[1]})`);
  assert.ok(ndc[2] >= -1 && ndc[2] <= 1, `${label}: clipped by the depth range`);
}

test('overview contains the entire course and starting grid with margin in landscape, portrait and square viewports', () => {
  const surface = fakeSurface(), renderer = new KartRenderer3D(surface.canvas, { cameraMode: 'overview' });
  const engine = raceFixture();
  for (const track of Object.values(getKartUniverseTracks())) {
    engine.track = track;
    Object.assign(engine.player, { x: track.waypoints[3].x, y: track.waypoints[3].y, angle: 1.7 });
    const road = buildRoadRibbon(track.waypoints, track.roadWidth + 15);
    for (const [width, height] of [[1368, 844], [844, 390], [390, 784], [540, 540]]) {
      surface.canvas.width = width; surface.canvas.height = height;
      renderer._updateCamera(engine, 1 / 60);
      for (const row of road) {
        for (const [x, z] of [row.left, row.right]) assertOverviewContains(renderer, [x, 0, z], track.id);
      }
      for (const [dx, dz] of [[0, 0], [-40, 28], [42, 30], [0, 58]]) {
        for (const side of [-20, 20]) {
          assertOverviewContains(renderer, [track.start.x + dx + side, 30, track.start.y + dz + side], `${track.id} grid`);
        }
      }
    }
  }
  renderer.dispose();
});

test('overview stays centered on the track as racers move and fits a portrait resize immediately', () => {
  const surface = fakeSurface();
  let width = 1368, height = 844;
  surface.canvas.getBoundingClientRect = () => ({ width, height });
  const renderer = new KartRenderer3D(surface.canvas, { cameraMode: 'overview' }), engine = raceFixture();
  renderer.draw(engine);
  const before = renderer.getTelemetry().camera;
  Object.assign(engine.player, { x: 760, y: 100, angle: -1.2, speed: 310, boost: 2 });
  renderer.draw(engine);
  assert.deepEqual(renderer.getTelemetry().camera, before, 'overview is a complete track view, independent of player position and boost');
  width = 390; height = 784;
  renderer.draw(engine, 0);
  assert.notDeepEqual(renderer.getTelemetry().camera.eye, before.eye);
  for (const row of buildRoadRibbon(engine.track.waypoints, engine.track.roadWidth + 15)) {
    for (const [x, z] of [row.left, row.right]) assertOverviewContains(renderer, [x, 0, z], 'portrait resize');
  }
  renderer.dispose();
});

test('rendering submits perspective meshes without changing race state, rewards or checkpoints', () => {
  const surface = fakeSurface(), renderer = new KartRenderer3D(surface.canvas), engine = raceFixture();
  const before = JSON.stringify(engine);
  renderer.draw(engine, 1 / 60); renderer.draw(engine, 1 / 60);
  const info = renderer.getTelemetry();
  assert.equal(JSON.stringify(engine), before);
  assert.equal(info.renderer, 'webgl-3d'); assert.equal(info.frames, 2);
  assert.ok(info.triangles > 1000); assert.ok(info.drawCalls > 8); assert.equal(info.kartModels, 1);
  renderer.setCameraMode('overview'); renderer.draw(engine, 1 / 60);
  assert.equal(renderer.getTelemetry().cameraMode, 'overview');
  renderer.dispose();
  assert.equal(surface.liveBuffers.size + surface.livePrograms.size + surface.liveShaders.size, 0);
});

test('driver failure retries only the same character and reports an empty seat', () => {
  const surface = fakeSurface(), renderer = new KartRenderer3D(surface.canvas, { imageFactory: surface.imageFactory });
  renderer.draw(raceFixture(true), 1 / 60);
  assert.equal(surface.images[0].src, '/same-hero/source-a.png'); surface.images[0].onerror();
  assert.equal(surface.images[1].src, '/same-hero/source-b.png'); surface.images[1].onerror();
  const [driver] = renderer.getTelemetry().drivers;
  assert.equal(driver.heroId, 'hero-test'); assert.equal(driver.status, 'missing'); assert.equal(driver.source, null);
  assert.deepEqual(driver.failedSources, ['/same-hero/source-a.png', '/same-hero/source-b.png']);
  renderer.dispose();
});

test('disposal cancels late image callbacks and leaves the canvas usable for StrictMode remount', () => {
  const surface = fakeSurface(), renderer = new KartRenderer3D(surface.canvas, { imageFactory: surface.imageFactory });
  renderer.draw(raceFixture(true));
  assert.ok(surface.enabledAttributes.size > 0, 'exercise cleanup after drawing, not only construction');
  const oldCallback = surface.images[0].onload;
  renderer.dispose(); renderer.dispose(); oldCallback();
  assert.equal(surface.listeners.size, 0); assert.equal(surface.images[0].onload, null);
  assert.equal(surface.enabledAttributes.size, 0);
  assert.equal(surface.liveBuffers.size + surface.livePrograms.size + surface.liveTextures.size + surface.liveShaders.size, 0);
  const remounted = new KartRenderer3D(surface.canvas); remounted.draw(raceFixture()); remounted.dispose();
  assert.equal(surface.liveBuffers.size + surface.livePrograms.size, 0);
  assert.equal(surface.enabledAttributes.size, 0);
  assert.equal(surface.gl.getError(), 0);
});

test('context loss stops drawing and restoration recreates resources on the same simulation', () => {
  const surface = fakeSurface(), renderer = new KartRenderer3D(surface.canvas), engine = raceFixture();
  renderer.draw(engine); const before = JSON.stringify(engine);
  surface.lose(); assert.equal(renderer.getTelemetry().contextLost, true);
  assert.throws(() => renderer.draw(engine), /context was lost/);
  surface.restore(); renderer.draw(engine);
  assert.equal(renderer.getTelemetry().contextLost, false); assert.equal(JSON.stringify(engine), before);
  renderer.dispose(); assert.equal(surface.liveBuffers.size + surface.livePrograms.size, 0);
});

test('Switching car bodies between camera passes leaves no live pointers to deleted buffers',()=>{
  const race=raceFixture(),surface=fakeSurface(),renderer=new KartRenderer3D(surface.canvas);
  race.player.kartSpec={...getKartForHero('neris_vale'),driverSprite:null};
  renderer.draw(race);
  const old=renderer.getTelemetry(),count=surface.liveBuffers.size;
  for(const enabled of [true,false,true,false]){
    renderer.setCoach(enabled?buildCoachMesh:null);
    if(!enabled)race.track={...race.track};
    renderer.draw(race);
    assert.equal(surface.gl.getError(),0);
    assert.equal(surface.liveBuffers.size,count);
    assert.equal(renderer.getTelemetry().triangles>old.triangles,enabled);
  }
  renderer.dispose();
  assert.equal(surface.liveBuffers.size,0);
});

test('All nine trackside houses share the existing draw ranges through WebGL restoration',()=>{
  const base=Object.values(getKartUniverseTracks()).find(t=>t.universe==='Thalassa Mnémique');
  const fixture=raceFixture(),surface=fakeSurface(),renderer=new KartRenderer3D(surface.canvas);
  fixture.track=base;
  renderer.draw(fixture);
  const old=renderer.getTelemetry();
  assert.equal(old.streetSectors,0);
  fixture.track={...base,environment:{...base.environment,quarter:raceQuarter(base)}};
  renderer.draw(fixture);
  const rich=renderer.getTelemetry();
  assert.equal(rich.streetSectors,9);
  assert.deepEqual(rich.layers,old.layers);
  assert.equal(rich.drawCalls,old.drawCalls);
  assert.ok(rich.staticTriangles>old.staticTriangles);
  surface.lose();surface.restore();
  renderer.draw(fixture);
  const resumed=renderer.getTelemetry();
  assert.equal(resumed.streetSectors,9);
  assert.equal(resumed.staticTriangles,rich.staticTriangles);
  renderer.dispose();
  assert.equal(surface.liveBuffers.size+surface.liveTextures.size+surface.livePrograms.size,0);
});

test('the three balcony arches retain the nine physical stops through context loss',()=>{
  const base=Object.values(getKartUniverseTracks()).find(t=>t.universe==='Thalassa Mnémique');
  const lap=new BalconyLap(base.id,getKartForHero('neris_vale'));
  const surface=fakeSurface(),renderer=new BalconyRenderer(surface.canvas,{imageFactory:surface.imageFactory});
  lap.start();
  for(const [i,gate] of lap.gates.entries()){
    while(lap.target===gate&&lap.phase==='drive'&&lap.metres>5)lap.step({lane:gate.lane});
    const p=lap.engine.player;
    const before=[p.x,p.y,p.angle,p.routeProgress,p.routeSegment,lap.tape];
    const mesh=balconyMesh(gate.lane);
    assert.ok(mesh.positions.length>1500);
    assert.ok(mesh.positions.every(Number.isFinite));
    assert.ok(mesh.normals.every(Number.isFinite));
    assert.equal(mesh.positions.length,mesh.normals.length);
    assert.equal(mesh.colors.length*3,mesh.positions.length*4);
    if(i===4){surface.lose();surface.restore();}
    renderer.setCameraMode(i%2?'overview':'chase');
    lap.ghost={...p,id:'balcony-echo',x:p.x+45};
    lap.draw(engine=>renderer.draw(engine));
    assert.equal(renderer.getTelemetry().ghostDrawn,true);
    assert.equal(lap.engine.trial,null);
    lap.ghost=null;
    lap.draw(engine=>renderer.draw(engine));
    assert.equal(renderer.getTelemetry().ghostDrawn,false);
    assert.equal(renderer.getTelemetry().streetSectors,9);
    assert.ok(renderer.primitives.has('balcony-'+gate.lane));
    assert.deepEqual([p.x,p.y,p.angle,p.routeProgress,p.routeSegment,lap.tape],before);
    assert.equal(lap.engine.passages,null);
    while(lap.target===gate&&lap.phase==='drive')lap.step({lane:gate.lane});
    assert.equal(lap.hits,i+1);
  }
  const before=renderer.sceneMesh;
  lap.restart();
  lap.draw(engine=>renderer.draw(engine));
  assert.equal(renderer.sceneMesh,before);
  renderer.dispose();
  lap.dispose();
  assert.equal(surface.liveBuffers.size+surface.liveTextures.size+surface.livePrograms.size,0);
  assert.equal(surface.listeners.size,0);
});

test('unsupported WebGL and shader link failure are explicit and do not leak partial resources', () => {
  assert.throws(() => new KartRenderer3D({ getContext: () => null }), /WebGL is unavailable/);
  const surface = fakeSurface({ failProgramAt: 2 });
  assert.throws(() => new KartRenderer3D(surface.canvas), /injected link failure/);
  assert.equal(surface.liveBuffers.size + surface.livePrograms.size + surface.liveTextures.size + surface.liveShaders.size, 0);
});
