import { sceneryBatches } from './kartBatches.js';
import { launchSignal } from './kartLaunch.js';
import { facadeWidth,frontageAtlas,frontageMaps } from './kartFrontageArt.js';
import { racePanorama,panoramaScale,horizonWidth } from './kartPanorama.js';
import { gridRider,riderStream,steerRider,riderOpacity } from './kartRiderGrid.js';
import { loadingSuit } from './kartDriverSeat.js';
import { pilotAction } from './kartPilotArt.js';
import { makeCrossingDriver,crossingDriverDirection } from './kartDriverPalette.js';
import { raceLight, precipitation, SKY_PARTICLE_VERTEX, SKY_PARTICLE_FRAGMENT, weatherVertices } from './kartSky.js';
import { routePlate } from './kartRoutePlate.js';
import { KartBudget } from './kartBudget.js';
import { initialTier, rasterSize, edgeSmoothingEnabled } from '../graphicsProfile.js';
import { makeMirror, freeMirror } from '../planarReflection.js';
import { AIR, BLOOM, REFLECTION, detailTexture, effectUniforms, sceneEffects } from '../sceneOptics.js';
import { LightBloom } from '../lightBloom.js';
import {
  SHADOW_SIZE, makeShadow, freeShadow, WIND_VERTEX, DEPTH_VERTEX, DEPTH_FRAGMENT, lightMatrix,
  MAX_PARTICLES, writeKartParticles, PARTICLE_VERTEX, PARTICLE_FRAGMENT
} from './kartLighting.js';
import { paletteSpriteImage } from '../spritePalette.js';
import { MIRELLE_COMPLETE_SPRITES } from '../spriteAssets.js';
import { rallyLift } from './kartRally.js';
import { addPassageMark, addBoostJet, addContactShadow, addItemCrate, addLinkLight, addObjectivePin, addRouteSignal, addScoutArrow, addTimingGate, addWarningRing, KART_CHOICE_COLOR, timingPostMask } from './kartSignals3D.js';
import { KART_MATERIAL, KART_MESH_FRAGMENT, KART_SKY_FRAGMENT, makeKartSurfaceGrain } from './kartMaterials3D.js';
import { buildKartMesh, KART_MODEL_SCALE } from './kartModel.js';
import {
  addDisc, addSphere, addTriangle, buildKartEnvironmentMesh, buildRoadRibbon, meshBuilder, toMeshData
} from './kartEnvironment3D.js';
import {
  clamp, colorRgba, cross3, identity4, kartJumpHeight, kartSurfaceMatrix, kartWorldMatrix, lookAt4, multiply4, normalize3, perspective4,
  rotationX4, rotationY4, scale4, transformPoint4, translation4
} from './kart3DMath.js';

// WebGL 1 deliberately uses no runtime CDN or new application dependency. The
// renderer consumes the existing race state; it never moves racers or awards a
// checkpoint. Reference: https://registry.khronos.org/webgl/specs/latest/1.0/
const MESH_VERTEX = `
${WIND_VERTEX}
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec4 aColor;
uniform mat4 uViewProjection;
uniform mat4 uModel;
uniform mat4 uSeat[8];
uniform vec4 uTint;
uniform vec4 uLaunch;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vChassis;
varying vec4 vColor;
void main() {
  vec4 vertex=vec4(blowing(aPosition,aColor.a),1.);
  vec3 normal=aNormal;
  vColor = aColor * uTint;
  if(aColor.a>=16.){
    mat4 seat=uSeat[int(aColor.a)-16];
    vertex=seat*vertex;
    normal=mat3(seat)*normal;
    vColor.a=1.+fract(aColor.a);
  }else if(aColor.a > 1.5){
    float onLight=step(aColor.a-1.,uLaunch.a);
    vColor=vec4(mix(aColor.rgb,uLaunch.rgb,onLight),1.+onLight);
  }
  vec4 world=uModel*vertex;
  vWorld=world.xyz;
  vChassis=aPosition;
  vNormal=normalize(mat3(uModel)*normal);
  gl_Position = uViewProjection * world;
}`;

const FRAGMENT_PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const MESH_FRAGMENT = FRAGMENT_PRECISION + KART_MESH_FRAGMENT;

const SPRITE_VERTEX = `
attribute vec2 aPosition;
attribute vec2 aUv;
uniform mat4 uViewProjection;
uniform vec3 uOrigin;
uniform vec3 uRight;
uniform vec2 uSize;
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vWorld = uOrigin + uRight * aPosition.x * uSize.x + vec3(0.0, aPosition.y * uSize.y, 0.0);
  vUv = aUv;
  gl_Position = uViewProjection * vec4(vWorld, 1.0);
}`;

const SPRITE_FRAGMENT = FRAGMENT_PRECISION + `
varying vec2 vUv;
varying vec3 vWorld;
uniform sampler2D uTexture;
uniform float uOpacity;
uniform float uGhost;
uniform vec3 uEye;
uniform vec3 uFog;
uniform vec2 uFogRange;
void main() {
  vec4 color = texture2D(uTexture, vUv);
  if (color.a < 0.035) discard;
  if (uGhost > 0.5) color.rgb = mix(color.rgb, vec3(0.10, 0.83, 1.0), 0.65);
  float distanceToEye = length((vWorld - uEye) / 512.0) * 512.0;
  float fog = smoothstep(uFogRange.x, uFogRange.y, distanceToEye);
  gl_FragColor = vec4(mix(color.rgb, uFog, fog), color.a * uOpacity);
}`;

const SKY_VERTEX = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() { vUv = aPosition * 0.5 + 0.5; gl_Position = vec4(aPosition, 0.9999, 1.0); }
`;
const SKY_FRAGMENT = FRAGMENT_PRECISION + KART_SKY_FRAGMENT;

function createProgram(gl, vertexSource, fragmentSource, attributes, uniforms) {
  const shaders = [];
  let program = null;
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('WebGL could not allocate a kart shader.');
      shaders.push(shader);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`Kart shader: ${gl.getShaderInfoLog(shader) || 'compilation failed'}`);
    }
    program = gl.createProgram();
    if (!program) throw new Error('WebGL could not allocate the kart shader program.');
    shaders.forEach(shader => gl.attachShader(program, shader));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Kart program: ${gl.getProgramInfoLog(program) || 'link failed'}`);
    return {
      program,
      attributes: Object.fromEntries(attributes.map(name => [name, gl.getAttribLocation(program, name)])),
      uniforms: Object.fromEntries(uniforms.map(name => [name, gl.getUniformLocation(program, name)]))
    };
  } catch (error) {
    if (program) gl.deleteProgram(program);
    throw error;
  } finally {
    shaders.forEach(shader => gl.deleteShader(shader));
  }
}

/** Pixel crop from the atlas registry, before optional alpha-border trimming. */
export function getKartDriverCrop(imageWidth, imageHeight, descriptor = {}) {
  if (!(imageWidth > 0 && imageHeight > 0)) return null;
  const columns = Math.max(1, Math.floor(Number(descriptor.columns) || 1));
  const rows = Math.max(1, Math.floor(Number(descriptor.rows) || 1));
  const width = imageWidth / columns, height = imageHeight / rows;
  const col = clamp(Math.floor(Number(descriptor.col) || 0), 0, columns - 1);
  const row = clamp(Math.floor(Number(descriptor.row) || 0), 0, rows - 1);
  const trim = descriptor.trim || {};
  const left = clamp(Number(trim.left) || 0, 0, width - 1), right = clamp(Number(trim.right) || 0, 0, width - left - 1);
  const top = clamp(Number(trim.top) || 0, 0, height - 1), bottom = clamp(Number(trim.bottom) || 0, 0, height - top - 1);
  return { x: col * width + left, y: row * height + top, width: width - left - right, height: height - top - bottom };
}

// The existing 1254² Mirelle atlas includes the entire vehicle. Keep only
// the rear-facing head, shoulders and hair, above the seat and inside the
// two holograms. The kart itself stays a separate lit and animated mesh.
export function getKartDriverCandidates3D(spec) {
  const driver = spec.driverSprite;
  const sources = driver.candidates?.length ? driver.candidates : [driver];
  if (spec.heroId !== 'arca_mirelle' || driver.identity !== spec.heroId) return sources;
  return [{
    src: MIRELLE_COMPLETE_SPRITES.kartDirections, columns: 4, rows: 4, col: 0, row: 1,
    trim: { left: 105, right: 87, top: 21, bottom: 157 }, upperBodyRatio: 1
  }, ...sources];
}

/** A bounded backing buffer, independent of the 960×540 simulation space. */
export function getKartRenderSize(cssWidth, cssHeight, pixelRatio = 1, maxPixelRatio = 1.5) {
  const ratio = clamp(Number(pixelRatio) || 1, 1, clamp(Number(maxPixelRatio) || 1.5, 1, 2));
  const width = Math.max(1, Math.round(Number(cssWidth) || 960)), height = Math.max(1, Math.round(Number(cssHeight) || 540));
  const scale = Math.min(ratio, 1920 / width, 1440 / height);
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)), pixelRatio: scale };
}

function fitOverviewCamera(track, aspect, fov) {
  // Fit the drivable course, including mitered road edges and the starting
  // grid. Distant scenery (e.g. Halo's ring) must not shrink the course itself.
  const roadWidth = Number(track.roadWidth) || 100;
  const outline = buildRoadRibbon(track.waypoints, roadWidth + 15).flatMap(row => [row.left, row.right]);
  if (!outline.length) outline.push(...track.waypoints.map(point => [point.x, point.y]));
  const start = track.start || track.waypoints[0];
  const gridRadius = Math.max(80, (roadWidth + 46) / 2);
  outline.push([start.x - gridRadius, start.y - gridRadius], [start.x + gridRadius, start.y + gridRadius]);
  const minX = Math.min(...outline.map(point => point[0])), maxX = Math.max(...outline.map(point => point[0]));
  const minZ = Math.min(...outline.map(point => point[1])), maxZ = Math.max(...outline.map(point => point[1]));
  const target = [(minX + maxX) / 2, 39, (minZ + maxZ) / 2];
  const backY = Math.sqrt(3) / 2, backZ = 0.5; // Fixed 60-degree elevation; north stays up.
  const margin = 0.84, tanY = Math.tan(fov / 2) * margin, tanX = tanY * Math.max(0.01, aspect);
  let distance = 100;
  for (const x of [minX, maxX]) {
    for (const y of [0, 78]) {
      for (const z of [minZ, maxZ]) {
        const dx = x - target[0], dy = y - target[1], dz = z - target[2];
        const towardEye = dy * backY + dz * backZ;
        const up = dy * backZ - dz * backY;
        // Perspective depth matters: corners nearer the eye need more room.
        distance = Math.max(distance, towardEye + Math.abs(dx) / tanX, towardEye + Math.abs(up) / tanY);
      }
    }
  }
  return {
    eye: [target[0], target[1] + backY * distance, target[2] + backZ * distance],
    target, yaw: -Math.PI / 2,
    far: Math.max(6500, distance + Math.hypot(maxX - minX, 78, maxZ - minZ) + 100)
  };
}

export class KartRenderer3D {
  constructor(canvas, options = {}) {
    if (!canvas?.getContext) throw new Error('A separate canvas is required for the 3D kart renderer.');
    this.canvas = canvas;
    this.options = options;
    this.budget = new KartBudget();
    this.quality = options.quality || 'standard';
    this.reducedMotion = options.reducedMotion ?? globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this.cameraMode = options.cameraMode === 'overview' ? 'overview' : 'chase';
    this.disposed = false;
    this.contextLost = false;
    this.frames = 0;
    this.drawCalls = 0;
    this.triangles = 0;
    this.camera = null;
    this.track = null;
    this.sceneMesh = null;
    this.batches = null;
    this.scene = null;
    this.buffers = new Set();
    this.programs = new Set();
    this.enabledAttributes = new Set();
    this.kartMeshes = new Map();
    this.pilotMeshes = new Map();
    this.riderSeats = [];
    this.driverTextures = new Map();
    this.wheelAngles = new Map();
    this.primitives = new Map();
    this.identity = identity4();
    this.gl = canvas.getContext('webgl', {
      alpha: false, antialias: true, depth: true, stencil: false,
      premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance'
    });
    if (!this.gl) throw new Error('WebGL is unavailable. Select the explicit 2D kart view to continue.');
    this._onContextLost = event => {
      event.preventDefault();
      this.contextLost = true;
      this.budget.interrupt();
      this.pilotMeshes.clear();
      this.riderSeats.length=0;
      this.surfaceTexture = this.panorama = this.frontage = null;
      for (const record of this.driverTextures.values()) {
        record.texture = null;
        record.preview = null;
      }
      this.options.onContextLost?.();
    };
    this._onContextRestored = () => {
      if (this.disposed) return;
      try {
        this.contextLost = false;
        this._dropInvalidResources();
        this._initializeGpu();
        this.track = null;
        for (const record of this.driverTextures.values()) {
          record.texture = null;
          if (record.bitmap) this._uploadDriver(record);
        }
        this.options.onContextRestored?.();
      } catch (error) {
        this.contextLost = true;
        this._releaseGpu();
        this.options.onError?.(error);
      }
    };
    try {
      this._initializeGpu();
      canvas.addEventListener('webglcontextlost', this._onContextLost, false);
      canvas.addEventListener('webglcontextrestored', this._onContextRestored, false);
      this.resize();
    } catch (error) {
      this._releaseGpu();
      throw error;
    }
  }

  _initializeGpu() {
    const gl = this.gl;
    this.meshProgram = createProgram(gl, MESH_VERTEX, MESH_FRAGMENT,
      ['aPosition', 'aNormal', 'aColor'], ['uViewProjection', 'uModel', 'uTint', 'uEye', 'uFog', 'uFogRange', 'uLightMix', 'uMaterial', 'uClearance', 'uGrain', 'uRacePaint', 'uWind','uLaunch','uSeat[0]']);
    this.programs.add(this.meshProgram.program);
    this.spriteProgram = createProgram(gl, SPRITE_VERTEX, SPRITE_FRAGMENT,
      ['aPosition', 'aUv'], ['uViewProjection', 'uOrigin', 'uRight', 'uSize', 'uTexture', 'uOpacity', 'uGhost', 'uEye', 'uFog', 'uFogRange']);
    this.programs.add(this.spriteProgram.program);
    this.skyProgram = createProgram(gl, SKY_VERTEX, SKY_FRAGMENT, ['aPosition'], ['uSky', 'uFog', 'uForward', 'uHorizontal', 'uVertical', 'uPanorama', 'uStripInfo']);
    this.programs.add(this.skyProgram.program);
    this.standardSky = this.skyProgram;
    this.standardMesh = this.meshProgram;
    this._initParticles();
    this.setQuality(this.quality);
    this.surfaceTexture = gl.createTexture();
    if (!this.surfaceTexture) throw new Error('WebGL could not allocate the kart surface texture.');
    gl.bindTexture(gl.TEXTURE_2D, this.surfaceTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, makeKartSurfaceGrain());
    gl.generateMipmap(gl.TEXTURE_2D);
    this.skyBuffer = this._buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    this.spriteBuffer = this._buffer(new Float32Array([
      -0.5, 0, 0, 0, 0.5, 0, 1, 0, 0.5, 1, 1, 1,
      -0.5, 0, 0, 0, 0.5, 1, 1, 1, -0.5, 1, 0, 1
    ]));
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  _initParticles() {
    this.particles = new Float32Array(MAX_PARTICLES * 8);
    this.instancing = this.gl.getExtension?.('ANGLE_instanced_arrays');
    if (!this.instancing) return;
    try {
      this.particleProgram = createProgram(this.gl, PARTICLE_VERTEX, FRAGMENT_PRECISION + PARTICLE_FRAGMENT,
        ['aPosition', 'aPoint', 'aTint'], ['uViewProjection', 'uEye', 'uFog', 'uFogRange']);
      this.programs.add(this.particleProgram.program);
      this.particleBuffer = this._buffer(this.particles);
    } catch {
      this.instancing = null;
    }
  }

  setQuality(value) {
    this.quality = value === 'cinematic' ? value : 'standard';
    if (this.contextLost || this.disposed) return;
    const gl = this.gl;
    this.meshProgram = this.standardMesh;
    this.skyProgram = this.standardSky;
    this.effects=sceneEffects();
    if (this.quality !== 'cinematic' && !this.effects) return;
    if (!this.film && !this.filmError) {
      try {
        if (!gl.getShaderPrecisionFormat?.(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision)
          throw new Error('highp');
        const size=this.effects?initialTier(globalThis.document?.documentElement?.dataset?.gameQuality).shadowSize:SHADOW_SIZE;
        this.shadow = makeShadow(gl,size);
        if(!this.shadow&&size>512)this.shadow=makeShadow(gl,512);
        if (!this.shadow) throw new Error('framebuffer');
        const film = '#define KART_FILM\n';
        const compile = (...args) => {
          const result = createProgram(gl, ...args);
          this.programs.add(result.program);
          return result;
        };
        const mesh = compile(film + MESH_VERTEX, film + MESH_FRAGMENT, Object.keys(this.standardMesh.attributes),
          [...Object.keys(this.standardMesh.uniforms), 'uLight', 'uShadow', 'uTexel', 'uSun']);
        const sky = compile(SKY_VERTEX, film + SKY_FRAGMENT, ['aPosition'], [...Object.keys(this.standardSky.uniforms), 'uSun', 'uNight']);
        const depth = compile(DEPTH_VERTEX, DEPTH_FRAGMENT, ['aPosition','aColor'], ['uLightModel','uWind','uSeat[0]']);
        this.film = { mesh, sky, depth };
      } catch (error) {
        this.filmError = error.message;
        freeShadow(gl, this.shadow);
        this.shadow = null;
        this.options.onQualityFallback?.(error.message);
      }
    }
    if (this.film) {
      this.meshProgram = this.film.mesh;
      this.skyProgram = this.film.sky;
      if(this.effects&&!this.detailError){
        try{
          if(!this.detailMesh){
            const flags='#define KART_FILM\n#define KART_DETAIL\n';
            this.detailMesh=createProgram(gl,flags+MESH_VERTEX,flags+MESH_FRAGMENT,
              Object.keys(this.film.mesh.attributes),[...Object.keys(this.film.mesh.uniforms),'uDetail','uClock','uEffects','uDistrict','uSea','uMirror','uSize','uDaylight','uNight']);
            this.programs.add(this.detailMesh.program);
            this.detail=detailTexture(gl);
          }
          this.meshProgram=this.detailMesh;
        }catch(error){
          this.detailError=error.message;
          this.options.onQualityFallback?.(error.message);
        }
      }
    }
  }

  _drawWeather(seconds) {
    this.weatherCount=0;
    const type=this.light.weather;
    const cover=this.scene.terrain.plan?.tunnel;
    if(!cover||!type||this.cameraMode==='overview'||this.weatherError)return;
    const gl=this.gl;
    try{
      if(!this.skyParticles){
        const p=createProgram(gl,SKY_PARTICLE_VERTEX,FRAGMENT_PRECISION+SKY_PARTICLE_FRAGMENT,
          ['aOrigin','aCorner'],['uTime','uTint','uSize','uRight','uVelocity','uEye','uViewProjection','uTunnel','uCover']);
        this.programs.add(p.program);
        this.weatherBuffer=this._buffer(weatherVertices());
        this.skyParticles=p;
      }
      const {program,attributes:a,uniforms:u}=this.skyParticles;
      const [n,x,y,z,w,h,color]=precipitation[type];
      const yaw=this.camera.yaw;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.weatherBuffer);
      this._attribute(a.aOrigin,3,20,0);
      this._attribute(a.aCorner,2,20,12);
      gl.uniformMatrix4fv(u.uViewProjection,false,this.viewProjection);
      gl.uniform3fv(u.uEye,this.camera.eye);
      gl.uniform3fv(u.uRight,[-Math.sin(yaw),0,Math.cos(yaw)]);
      gl.uniform3fv(u.uVelocity,[x,y,z]);gl.uniform2f(u.uSize,w,h);
      gl.uniform3fv(u.uTint,colorRgba(color).slice(0,3));
      gl.uniform1f(u.uTime,seconds);
      gl.uniform4f(u.uTunnel,cover.x,cover.z,cover.tx,cover.tz);
      gl.uniform2f(u.uCover,cover.span*.5,cover.margin);
      gl.depthMask(false);gl.enable(gl.BLEND);
      this.weatherCount=Math.round(n*this.profile.particles);
      gl.drawArrays(gl.TRIANGLES,0,this.weatherCount*6);
      this.drawCalls++;this.triangles+=this.weatherCount*2;
    }catch(error){
      this.weatherError=error.message;
      this.options.onQualityFallback?.(error.message);
    }finally{
      gl.depthMask(true);
    }
  }

  _reflectSea() {
    const gl=this.gl, {width,height}=this.canvas;
    const enabled=this.meshProgram===this.detailMesh && Boolean(this.effects&REFLECTION)
      && this.scene.terrain.plan?.coastal && this.cameraMode!=='overview';
    this.reflected=false;
    if(!enabled){
      if(this.sea){freeMirror(gl,this.sea);this.sea=null;}
      return;
    }
    if(this.seaError)return;
    const current=this.meshProgram;
    gl.activeTexture(gl.TEXTURE0);
    try{
      const divisor=this.profile.mirrorDivisor;
      if(!this.sea||this.sea.w!==Math.max(1,Math.floor(width/divisor))||this.sea.h!==Math.max(1,Math.floor(height/divisor))){
        freeMirror(gl,this.sea);
        this.sea=null;
        this.sea=makeMirror(gl,width,height,divisor);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER,this.sea.frame);
      gl.viewport(0,0,this.sea.w,this.sea.h);
      gl.depthMask(true);gl.clearColor(...this.light.haze,1);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      // Reflect the sky about the same sea plane as the architecture.
      this._drawSky(true);
      // One inexpensive pass over the static geometry. No recursive mirrors,
      // route icons, drivers or post-processing enter the reflection texture.
      this.meshProgram=this.standardMesh;
      gl.useProgram(this.standardMesh.program);
      this._sharedUniforms(this.standardMesh);
      const u=this.standardMesh.uniforms;
      gl.bindTexture(gl.TEXTURE_2D,this.surfaceTexture);
      gl.uniform1i(u.uGrain,0);
      gl.uniform1f(u.uClearance,0);
      const mirror=scale4(1,-1,1);
      for(const layer of this.scene.layers){
        if(layer.material==='water'||layer.material==='ground')continue;
        this._sceneryLayer(layer,mirror,.53);
      }
      this.reflected=true;
    }catch(error){
      this.seaError=error.message;
      freeMirror(gl,this.sea);this.sea=null;
      this.options.onQualityFallback?.(error.message);
    }finally{
      this.meshProgram=current;
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      gl.viewport(0,0,width,height);gl.clearColor(0,0,0,0);
    }
  }

  _shadowPass(engine) {
    const gl = this.gl, program = this.film.depth;
    // Keep the previous complete target if the device refuses a resize.
    // Retry only when the tier changes or the GL context is restored.
    const desired=this.profile.shadowSize;
    if(this.shadow.size===desired)this.shadow.rejected=null;
    else if(this.shadow.rejected!==desired){
      gl.activeTexture(gl.TEXTURE0);
      const next=makeShadow(gl,desired);
      if(next){
        freeShadow(gl,this.shadow);
        this.shadow=next;
      }else this.shadow.rejected=desired;
    }
    const size=this.shadow.size;
    this.sunMatrix = lightMatrix(engine.player, this.scene.terrain, this.light.sun, size);
    const cast = (mesh, model, range = mesh) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
      this._attribute(program.attributes.aPosition, 3, 40, 0);
      this._attribute(program.attributes.aColor,4,40,24);
      gl.uniformMatrix4fv(program.uniforms.uLightModel, false, multiply4(this.sunMatrix, model));
      if(this._drawBatch(mesh,range,this.sunMatrix,false,true))return;
      gl.drawArrays(gl.TRIANGLES, range.start || 0, range.count);
      this.drawCalls++; this.shadowDraws++; this.triangles += range.count / 3;
    };
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadow.frame);
    try {
      gl.viewport(0, 0, size, size);
      gl.disable(gl.BLEND); gl.disable(gl.DITHER); gl.depthMask(true);
      gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program.program);
      gl.uniform2f(program.uniforms.uWind,this.windPhase,this.wind);
      for (const layer of this.scene.layers) {
        if(layer.material==='scenery'){
          // Scenery, its panels and the roof are contiguous. Their depth
          // ranges can share one call without sampling the wall materials.
          cast(this.sceneMesh,this.identity,this.batches?.shadow||{start:layer.start,count:this.sceneMesh.count-layer.start});
        }else if(layer.material==='road')cast(this.sceneMesh,this.identity,layer);
      }
      for (const racer of [engine.player, ...(engine.opponents || [])]) {
        const height = kartJumpHeight(racer.air) + (engine.rally ? rallyLift(engine.rally.forks, racer) : 0);
        const pose = kartWorldMatrix(racer, KART_MODEL_SCALE, height + .7, this.scene.terrain);
        const kart=this._kartMesh(racer.kartSpec,racer);
        cast(kart,pose);
        const rider=this._rider(racer,kart.driverAnchor,program);
        if(rider)cast(rider.mesh,pose);
      }
    } finally {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.enable(gl.DITHER); gl.enable(gl.BLEND);
    }
  }

  _drawParticles(engine, diamond) {
    const gl = this.gl, ext = this.instancing, data = this.particles;
    const spray = this.cinematic && !this.reducedMotion && globalThis.document?.documentElement?.dataset?.gameMotion!=='reduced' && this.cameraMode === 'chase';
    const count = writeKartParticles(data, engine, this.scene.terrain, spray);
    this.sprayCount = count - Math.min(80, engine.particles?.length || 0);
    this.instanceCount = ext ? count : 0;
    if (!count) return;
    gl.depthMask(false);
    if (!ext) {
      for (let i = 0; i < count * 8; i += 8) {
        const pose = multiply4(translation4(data[i], data[i + 1], data[i + 2]), scale4(data[i + 3]));
        this._drawMesh(diamond, pose, data.subarray(i + 4, i + 8), 0);
      }
    } else {
      const program = this.particleProgram, a = program.attributes;
      gl.useProgram(program.program); this._sharedUniforms(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, diamond.buffer);
      this._attribute(a.aPosition, 3, 40, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.particleBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, 8 * count));
      this._attribute(a.aPoint, 4, 32, 0);
      this._attribute(a.aTint, 4, 32, 16);
      ext.vertexAttribDivisorANGLE(a.aPoint, 1);
      ext.vertexAttribDivisorANGLE(a.aTint, 1);
      ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, diamond.count, count);
      ext.vertexAttribDivisorANGLE(a.aPoint, 0);
      ext.vertexAttribDivisorANGLE(a.aTint, 0);
      this.drawCalls++; this.triangles += diamond.count / 3 * count;
      gl.useProgram(this.meshProgram.program);
    }
    gl.depthMask(true);
  }

  _buffer(data) {
    const gl = this.gl, buffer = gl.createBuffer();
    if (!buffer) throw new Error('WebGL could not allocate a kart vertex buffer.');
    this.buffers.add(buffer);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  }

  _uploadMesh(data) {
    const count = data.positions.length / 3;
    if (count % 3 !== 0 || data.normals.length !== count * 3 || data.colors.length !== count * 4) throw new Error('Invalid kart triangle mesh.');
    const packed = new Float32Array(count * 10);
    for (let index = 0; index < count; index += 1) {
      packed.set(data.positions.subarray ? data.positions.subarray(index * 3, index * 3 + 3) : data.positions.slice(index * 3, index * 3 + 3), index * 10);
      packed.set(data.normals.subarray ? data.normals.subarray(index * 3, index * 3 + 3) : data.normals.slice(index * 3, index * 3 + 3), index * 10 + 3);
      packed.set(data.colors.subarray ? data.colors.subarray(index * 4, index * 4 + 4) : data.colors.slice(index * 4, index * 4 + 4), index * 10 + 6);
    }
    return { buffer: this._buffer(packed), count, parts: data.parts || [], driverAnchor: data.driverAnchor || [0, 0.78, 0.18] };
  }

  _setTrack(track) {
    if (this.track === track) return;
    const scene = buildKartEnvironmentMesh(track);
    const replacement = this._uploadMesh(scene);
    if (this.sceneMesh) {
      this._unbindAttributes();
      this.gl.deleteBuffer(this.sceneMesh.buffer);
      this.buffers.delete(this.sceneMesh.buffer);
    }
    this.sceneMesh = replacement;
    this.scene = scene;
    this.batches = sceneryBatches(this.gl,scene);
    this._setPanorama(track);
    this._setFrontage(track);
    const theme=scene.environment.theme;
    this.districtLight=['ocean','coast'].includes(theme)?1:['city','nexus','orbital','laboratory','industrial'].includes(theme)?2:0;
    const fog = colorRgba(scene.environment.fog);
    scene.haze = [0.69, 0.83, 0.96].map((v, i) => fog[i] * 0.62 + v * 0.38);
    this.track = track;
    this.camera = null;
    this.checkFirstFrame = true;
  }

  _setFrontage(track){
    const gl=this.gl,doc=this.canvas.ownerDocument;
    if(this.frontage)gl.deleteTexture(this.frontage);
    this.frontage=null;
    this.frontageError=null;
    if(!doc||!this.scene.terrain.plan||gl.getParameter(gl.MAX_TEXTURE_SIZE)<facadeWidth)return;
    let texture=null;
    try{
      const atlas=frontageAtlas(track,doc);
      if(!atlas)return;
      gl.activeTexture(gl.TEXTURE0);
      texture=gl.createTexture();
      if(!texture)throw Error('Kart frontage texture unavailable.');
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,facadeWidth,facadeWidth,0,gl.RGBA,gl.UNSIGNED_BYTE,frontageMaps(atlas.data));
      gl.generateMipmap(gl.TEXTURE_2D);
      const error=gl.getError?.();
      if(error&&error!==gl.NO_ERROR)throw Error('Kart frontage texture '+error);
      this.frontage=texture;
    }catch(error){
      if(texture)gl.deleteTexture(texture);
      this.frontageError=error.message;
      this.options.onQualityFallback?.(error.message);
    }
  }

  _setPanorama(track){
    const gl=this.gl;
    if(this.panorama)gl.deleteTexture(this.panorama);
    this.panorama=null;
    this.panoramaError=null;
    this.panoramaWidth=0;
    if(!this.canvas.ownerDocument)return;
    const max=gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const scale=panoramaScale(this.canvas.width,max);
    if(!scale)return;
    let layer=null;
    try{
      const data=racePanorama(track,this.scene.environment,this.canvas.ownerDocument,scale);
      if(!data)return;
      gl.activeTexture(gl.TEXTURE0);
      layer=gl.createTexture();
      if(!layer)throw Error('Kart panorama texture unavailable.');
      gl.bindTexture(gl.TEXTURE_2D,layer);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,data);
      gl.generateMipmap(gl.TEXTURE_2D);
      this.panorama=layer;
      this.panoramaWidth=scale*horizonWidth;
    }catch(error){
      if(layer)gl.deleteTexture(layer);
      this.panoramaError=error.message;
    }finally{
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    }
  }

  resize(width, height, pixelRatio) {
    if (this.disposed) return;
    const rect = this.canvas.getBoundingClientRect?.();
    const native = getKartRenderSize(width || rect?.width || this.canvas.clientWidth || 960,
      height || rect?.height || this.canvas.clientHeight || 540,
      pixelRatio || globalThis.devicePixelRatio || 1, this.options.maxPixelRatio);
    const size=this.profile?rasterSize(native.width,native.height,this.profile,native.pixelRatio):native;
    const canvas=this.canvas;
    if (canvas.width!==size.width||canvas.height!==size.height) {
      // An unstyled canvas uses its bitmap as its CSS size. After shrinking
      // the bitmap, preserve the old layout instead of shrinking it again on
      // every call. Percentage-sized game canvases never need an inline size.
      const intrinsic=canvas.style&&rect?.width===canvas.width&&rect.height===canvas.height
        &&!width&&!height&&!this.intrinsicBox;
      if(canvas.width!==size.width)canvas.width=size.width;
      if(canvas.height!==size.height)canvas.height=size.height;
      if(intrinsic){
        const next=canvas.getBoundingClientRect();
        if(next.width===size.width&&next.height===size.height){
          this.intrinsicBox={width:rect.width,height:rect.height,css:[canvas.style.width,canvas.style.height]};
          canvas.style.width=rect.width+'px';canvas.style.height=rect.height+'px';
        }
      }
    }
    this.renderSize = size;
    this.routeViewport={width:native.width/native.pixelRatio,height:native.height/native.pixelRatio};
    this.gl.viewport(0, 0, size.width, size.height);
  }

  setCameraMode(mode) {
    const next = mode === 'overview' ? 'overview' : 'chase';
    if (this.cameraMode !== next) { this.cameraMode = next; this.camera = null; }
  }

  _updateCamera(engine, dt) {
    const player = engine.player;
    const previous = this.camera;
    const speed = Math.abs(player.speed || 0);
    const aspect = this.canvas.width / this.canvas.height;
    const overview = this.cameraMode === 'overview';
    const snap = overview || !previous || Math.hypot(player.x - previous.playerX, player.y - previous.playerZ) > 160;
    const blend = snap ? 1 : 1 - Math.exp(-dt * 15);
    const desiredFov = (overview ? 52 : 55 + Math.min(5, speed / 64)
      + (player.boost > 0 ? 4 : 0) + clamp((1 - aspect) * 22, 0, 14)) * Math.PI / 180;
    const fov = snap ? desiredFov : previous.fov + (desiredFov - previous.fov) * (1 - Math.exp(-dt * 7));
    let desired;
    if (overview) desired = fitOverviewCamera(engine.track, aspect, fov);
    else {
      const terrain = this.scene.terrain;
      let yaw = player.angle;
      // Only read the simulation's resolved segment. Requesting a new road
      // anchor here would mutate the kart's crossing and recovery state.
      const ahead = player._roadAnchor && player.speed > 35 && engine.getTrackPointAhead?.(player._roadAnchor, 78 + speed * 0.26);
      if (ahead) {
        const turn = Math.atan2(ahead.y - player.y, ahead.x - player.x) - yaw;
        const delta = Math.atan2(Math.sin(turn), Math.cos(turn));
        if (Math.abs(delta) < 1.5) yaw += clamp(delta * 0.36, -0.24, 0.24);
      }
      if (!snap) {
        const delta = Math.atan2(Math.sin(yaw - previous.yaw), Math.cos(yaw - previous.yaw));
        yaw = previous.yaw + delta * (1 - Math.exp(-dt * 13));
      }
      const x = Math.cos(yaw), z = Math.sin(yaw), ground = terrain(player.x, player.y);
      const rise = terrain(player.x + x * 75, player.y + z * 75) - ground;
      const lift = kartJumpHeight(player.air);
      const back = 139 + Math.min(8, speed * 0.028);
      desired = {
        eye: [player.x - x * back, ground + 84 - rise * 0.43 + lift * 0.48, player.y - z * back],
        target: [player.x + x * 95, ground + 20 + rise * 0.46 + lift * 0.28, player.y + z * 95],
        yaw
      };
    }
    const eye = desired.eye.map((value, index) => previous && !snap ? previous.eye[index] + (value - previous.eye[index]) * blend : value);
    // Camera movement is presentation-only. Snap after a portal/recovery instead
    // of carrying a long, disorienting interpolation through scenery. Overview
    // also reframes immediately on resize; smoothing could leave corners cut.
    this.camera = { eye, target: desired.target, yaw: desired.yaw, playerX: player.x, playerZ: player.y, fov };
    this.viewProjection = multiply4(perspective4(fov, aspect, 1, desired.far || 6500), lookAt4(eye, desired.target));
  }

  _attribute(location, size, stride, offset) {
    if (location < 0) return;
    const gl = this.gl;
    gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
    this.enabledAttributes.add(location);
  }

  _sharedUniforms(program) {
    const gl = this.gl, u = program.uniforms, environment = this.scene.environment;
    gl.uniformMatrix4fv(u.uViewProjection, false, this.viewProjection);
    gl.uniform3fv(u.uEye, this.camera.eye);
    gl.uniform3fv(u.uFog, this.light.haze);
    if(u.uWind!=null)gl.uniform2f(u.uWind,this.windPhase,this.wind);
    if(u.uLaunch!=null)gl.uniform4fv(u.uLaunch,this.launch);
    if (this.cameraMode === 'overview') {
      const d = Math.hypot(...this.camera.eye.map((v, i) => v - this.camera.target[i]));
      gl.uniform2f(u.uFogRange, d + 250, d + 1200);
    } else gl.uniform2f(u.uFogRange, Number(environment.fogNear) || 235, Number(environment.fogFar) || 1550);
  }

  _drawSky(mirrored=false) {
    const gl = this.gl, program = this.skyProgram;
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
    gl.useProgram(program.program); gl.bindBuffer(gl.ARRAY_BUFFER, this.skyBuffer);
    this._attribute(program.attributes.aPosition, 2, 8, 0);
    if(this.cinematic){
      gl.uniform3fv(program.uniforms.uSun,this.light.sun);
      gl.uniform1f(program.uniforms.uNight,this.light.night);
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,this.panorama||this.surfaceTexture);
    gl.uniform1i(program.uniforms.uPanorama,0);
    gl.uniform3fv(program.uniforms.uStripInfo,[this.panorama?1:0,.5-this.gridHeading/(Math.PI*2),mirrored?-1:1]);
    gl.uniform3fv(program.uniforms.uSky,this.light.sky);
    gl.uniform3fv(program.uniforms.uFog,this.light.haze);
    const forward = normalize3(this.camera.target.map((v, i) => v - this.camera.eye[i]));
    const right = normalize3(cross3(forward, [0, 1, 0])), up = cross3(right, forward);
    const height = Math.tan(this.camera.fov / 2);
    gl.uniform3fv(program.uniforms.uForward, forward);
    gl.uniform3fv(program.uniforms.uHorizontal, right.map(v => v * height * this.canvas.width / this.canvas.height));
    gl.uniform3fv(program.uniforms.uVertical, up.map(v => v * height));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    this.drawCalls += 1; this.triangles += 2;
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.enable(gl.BLEND);
  }

  _sceneryLayer(layer,model,mix){
    const gl=this.gl,facade=layer.material==='frontage';
    if(facade&&!this.frontage)return;
    // The frontage shader does not use road grain. Reuse its texture unit
    // in the main view and the mirrored pass, including WebGL 1.
    if(facade)gl.bindTexture(gl.TEXTURE_2D,this.frontage);
    gl.uniform1f(this.meshProgram.uniforms.uMaterial,KART_MATERIAL[layer.material]);
    this._drawMesh(this.sceneMesh,model,[1,1,1,1],mix,layer);
    if(facade)gl.bindTexture(gl.TEXTURE_2D,this.surfaceTexture);
  }

  _drawBatch(mesh,range,matrix,mirror,shadow){
    if(!this.batches||mesh!==this.sceneMesh||!range)return false;
    const batch=this.batches.draw(range,matrix,mirror);
    if(!batch)return false;
    if(batch.runs){
      this.drawCalls++;
      if(shadow)this.shadowDraws++;
    }
    this.batchRanges+=batch.runs;
    this.triangles+=batch.vertices/3;
    this.culledTriangles+=(range.count-batch.vertices)/3;
    return true;
  }

  _drawMesh(mesh, model = this.identity, color = [1, 1, 1, 1], lightMix = 1, range = null) {
    const gl = this.gl, program = this.meshProgram;
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
    this._attribute(program.attributes.aPosition, 3, 40, 0);
    this._attribute(program.attributes.aNormal, 3, 40, 12);
    this._attribute(program.attributes.aColor, 4, 40, 24);
    gl.uniformMatrix4fv(program.uniforms.uModel, false, model);
    gl.uniform4fv(program.uniforms.uTint, colorRgba(color));
    gl.uniform1f(program.uniforms.uLightMix, lightMix);
    if(this._drawBatch(mesh,range,this.viewProjection,model[5]<0,false))return;
    const count = range?.count ?? mesh.count;
    gl.drawArrays(gl.TRIANGLES, range?.start || 0, count);
    this.drawCalls += 1; this.triangles += count / 3;
  }

  _primitive(id) {
    if (this.primitives.has(id)) return this.primitives.get(id);
    const mesh = meshBuilder();
    if (id === 'shadow') addContactShadow(mesh);
    else if (id.startsWith('timer-')) addTimingGate(mesh, Number(id.slice(6)));
    else if (id === 'passage') addPassageMark(mesh);
    else if (id === 'link') addLinkLight(mesh);
    else if (id === 'scout') addScoutArrow(mesh);
    else if (id === 'objective') addObjectivePin(mesh);
    else if (id === 'jet') addBoostJet(mesh);
    else if (id === 'warning') addWarningRing(mesh);
    else if (id === 'crate') addItemCrate(mesh);
    else if (id.startsWith('route-')) {
      const [, kind, placement] = id.split('-');
      addRouteSignal(mesh, kind, placement === 'floor');
    }
    else if (id === 'disc') addDisc(mesh, 0, 0, 0, 1, '#ffffff');
    else if (id === 'sphere') addSphere(mesh, 0, 0, 0, 1, 1, 1, '#ffffff', 10, 6);
    else {
      const ring = [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]];
      for (let i = 0; i < 4; i += 1) {
        addTriangle(mesh, ring[i], [0, 1, 0], ring[(i + 1) % 4], '#ffffff');
        addTriangle(mesh, ring[(i + 1) % 4], [0, -1, 0], ring[i], '#ffffff');
      }
    }
    const result = this._uploadMesh(toMeshData(mesh));
    this.primitives.set(id, result);
    return result;
  }

  _drawRaceObjects(engine, guide) {
    const crate = this._primitive('crate'), diamond = this._primitive('diamond'), sphere = this._primitive('sphere'), disc = this._primitive('disc');
    const time = Number(engine.time) || 0;
    const terrain = this.scene.terrain, shadow = this._primitive('shadow');
    const place = (obj, rise) => translation4(obj.x, terrain(obj.x, obj.y) + rise, obj.y);
    const contact = (obj, size) => {
      this.gl.depthMask(false);
      this._drawMesh(shadow, multiply4(kartSurfaceMatrix(terrain, obj.x, obj.y, 0, 0.84), scale4(size)), [0.02, 0.03, 0.06, 0.58], 0);
      this.gl.depthMask(true);
    };
    this.visibleChoices = 0;
    this.linkLights = 0;
    for (const point of engine.getScoutLine?.() || []) {
      const pose = kartSurfaceMatrix(terrain, point.x, point.y, point.angle, 1.35);
      this._drawMesh(this._primitive('scout'), pose, [1, 1, 1, 1], 0);
    }
    const { player } = engine;
    const sightTarget = engine.trial?.markers?.length && this.cameraMode !== 'overview'
      ? [player.x, terrain(player.x, player.y) + kartJumpHeight(player.air) + 4, player.y] : null;
    for (const gate of engine.trial?.markers || []) {
      const base = kartSurfaceMatrix(terrain, gate.x, gate.y, gate.angle, 0.72);
      const active = gate.gate === engine.player.nextLapGate;
      const model = multiply4(base, scale4(engine.track.roadWidth * 0.5, 1, 1));
      const posts = sightTarget ? timingPostMask(model, this.camera.eye, sightTarget) : 3;
      this._drawMesh(this._primitive('timer-' + posts), model,
        active ? [1, 1, 1, 1] : [0.38, 0.56, 0.68, 1], 0.1);
    }
    for (const gate of engine.passages?.gates || []) {
      if (engine.passages.seen & (1 << gate.id)) continue;
      const base = kartSurfaceMatrix(terrain, gate.x, gate.y, gate.angle, 1.18);
      this._drawMesh(this._primitive('passage'), multiply4(base, scale4(gate.radius, 1, gate.radius)), [1, 1, 1, 1], 0);
    }
    for (const pad of engine.track.routeChoices || []) {
      if (!KART_CHOICE_COLOR[pad.kind] || !engine.isRouteChoiceOpen?.(pad)) continue;
      this.visibleChoices++;
      const base = kartSurfaceMatrix(terrain, pad.x, pad.y, pad.angle, 0.8);
      this._drawMesh(this._primitive('route-' + pad.kind + '-floor'), multiply4(base, scale4(pad.r)), [1, 1, 1, 1], 0);
      if (engine.isLinkedRoute?.(pad)) {
        for (const light of pad.lights) {
          const surface = kartSurfaceMatrix(terrain, light.x, light.y, light.angle, 1.12);
          this._drawMesh(this._primitive('link'), surface, KART_CHOICE_COLOR[pad.kind], 0);
          this.linkLights++;
        }
      }
      if (this.cameraMode === 'overview') continue;
      const still=this.reducedMotion||this.canvas.ownerDocument?.documentElement?.dataset?.gameMotion==='reduced';
      const badge=routePlate(this.viewProjection,this.routeViewport,pad,player,this.camera.yaw,
        terrain(pad.x,pad.y),still?0:Math.sin(time*3));
      if(!badge)continue;
      if(badge.opacity<1)this.gl.depthMask(false);
      this._drawMesh(this._primitive('route-' + pad.kind + '-badge'),badge.transform,[1,1,1,badge.opacity],0);
      if(badge.opacity<1)this.gl.depthMask(true);
    }
    for (const box of engine.track.itemBoxes || []) {
      if (box.respawn > 0) continue;
      contact(box, 10);
      const pose = multiply4(place(box, 13 + Math.sin(time * 2.7 + box.x) * 2), rotationY4(time * 1.2));
      this._drawMesh(crate, multiply4(pose, scale4(7)), [1, 1, 1, 1], 0.42);
    }
    for (const fragment of engine.track.fragmentPickups || []) {
      if (fragment.collected) continue;
      contact(fragment, 6);
      const pose = multiply4(place(fragment, 11 + Math.sin(time * 3 + fragment.x) * 2), rotationY4(time));
      if (this.cinematic) this.gl.uniform1f(this.meshProgram.uniforms.uMaterial, KART_MATERIAL.amber);
      this._drawMesh(diamond, multiply4(pose, scale4(5, 9, 5)), '#f4d88c', 0.3);
      if (this.cinematic) this.gl.uniform1f(this.meshProgram.uniforms.uMaterial, 0);
    }
    for (const hazard of engine.track.hazards || []) {
      const radius = clamp((Number(hazard.r) || 16) * 0.42, 7, 18);
      contact(hazard, radius * 1.6);
      const warning = kartSurfaceMatrix(terrain, hazard.x, hazard.y, time * 0.72, 0.92);
      const contactRadius = engine.getHazardRadius?.(hazard) ?? hazard.r;
      this._drawMesh(this._primitive('warning'), multiply4(warning, scale4(contactRadius || 16)), '#ff5546', 0);
      const pose = place(hazard, radius * 0.45);
      this._drawMesh(sphere, multiply4(pose, scale4(radius, radius * 0.55, radius)), '#c04c56', 1);
      this._drawMesh(diamond, multiply4(place(hazard, radius + 5), scale4(3, 4, 3)), '#ffb0a2', 0);
    }
    for (const marker of engine.track.objective?.markers || []) {
      if (marker.collected) continue;
      const color = engine.objective?.type === 'closePortals' ? '#39c5bb' : '#ffeb3b';
      this._drawMesh(diamond, multiply4(place(marker, 24 + Math.sin(time * 2) * 3), scale4(7, 12, 7)), color, 0);
      const surface = kartSurfaceMatrix(terrain, marker.x, marker.y, 0, 1.25);
      this._drawMesh(this._primitive('warning'), multiply4(surface, scale4(marker.r)), color, 0);
    }
    if (guide?.point && engine.objective?.type !== 'timeLimit' && this.cameraMode !== 'overview'
      && (guide.point.x - player.x) * Math.cos(player.angle) + (guide.point.y - player.y) * Math.sin(player.angle) > 20) {
      const target = guide.point;
      const rise = 44 + kartJumpHeight(target.air || 0);
      const [ex, , ez] = this.camera.eye;
      const pose = multiply4(place(target, rise), rotationY4(Math.atan2(ex - target.x, ez - target.y)));
      this._drawMesh(this._primitive('objective'), multiply4(pose, scale4(.72)), guide.color, 0);
    }
    for (const projectile of engine.projectiles || []) {
      this._drawMesh(diamond, multiply4(place(projectile, 9), scale4(5, 5, 5)), '#f7aef4', 0);
    }
    this._drawParticles(engine, diamond);
    // Ground cues use depth testing and transparent surfaces; the collision
    // radii and timings still belong to the actual EngineRace surface zones.
    this.gl.depthMask(false);
    for (const zone of engine.track.surfaceZones || []) {
      const colors = { ice: [0.5, 0.8, 1, 0.58], slow: [0.39, 0.24, 0.2, 0.65], jump: [0.94, 0.65, 0.21, 0.72], portal: [0.64, 0.4, 0.93, 0.55] };
      this._drawMesh(disc, multiply4(kartSurfaceMatrix(terrain, zone.x, zone.y, zone.angle || 0, 1.12), scale4(zone.r || 25)), colors[zone.type] || [0.6, 0.7, 0.8, 0.3], 0);
    }
    this.gl.depthMask(true);
  }

  setCoach(coach) {
    if(this.disposed||this.options.coach===coach)return;
    this.options={...this.options,coach};
    // The paint key can be identical for the plain and sculpted body.
    // Release only those meshes, retaining the road and driver textures.
    if(!this.contextLost&&this.kartMeshes.size)this._unbindAttributes();
    for(const {buffer} of this.kartMeshes.values()){
      if(!this.contextLost)this.gl.deleteBuffer(buffer);
      this.buffers.delete(buffer);
    }
    this.kartMeshes.clear();
  }

  _kartMesh(spec, racer) {
    const key = `${spec?.id || racer.id}:${spec?.color || racer.color}:${spec?.accent || ''}:${spec?.detailColor || ''}:${spec?.modelVersion || ''}`;
    if (!this.kartMeshes.has(key)) this.kartMeshes.set(key, this._uploadMesh((this.options.coach || buildKartMesh)(spec || { color: racer.color })));
    return this.kartMeshes.get(key);
  }

  _rider(kart,anchor,program){
    const doc=this.canvas.ownerDocument||globalThis.document;
    const mode=gridRider(kart,doc);
    if(!mode)return null;
    const spec=kart.kartSpec;
    if(mode==='rival'&&this._driver(spec,0,0,true)?.status!=='ready')return null;
    let entry=this.pilotMeshes.get(spec);
    if(!entry){
      if(this.pilotMeshes.size>=8){
        const id=this.pilotMeshes.keys().next().value;
        const {mesh}=this.pilotMeshes.get(id);
        this._unbindAttributes();
        this.gl.deleteBuffer(mesh.buffer);
        this.buffers.delete(mesh.buffer);
        this.pilotMeshes.delete(id);
      }
      entry=riderStream(spec);
      entry.mesh=this._uploadMesh(entry.mesh);
      this.pilotMeshes.set(spec,entry);
    }
    const still=this.reducedMotion||doc?.documentElement?.dataset?.gameMotion==='reduced';
    const matrices=steerRider(entry,anchor,kart,still);
    this.gl.uniformMatrix4fv(program.uniforms['uSeat[0]'],false,matrices);
    return entry;
  }

  _drawKarts(engine, dt) {
    this.riderSeats.length=0;
    let cockpit;
    const racers = [engine.player, ...(engine.opponents || [])], drivers = [], shadow = this._primitive('shadow');
    const ghost = engine.trial?.ghost;
    // Fade the hologram into the real kart at the instant of an overtake.
    const separation = ghost ? Math.hypot(ghost.x - engine.player.x, ghost.y - engine.player.y) : 0;
    const fade = clamp((separation - 12) / 23, 0, 1);
    this.ghostVisible = fade > 0;
    if (this.ghostVisible) racers.push(ghost);
    const terrain = this.scene.terrain, material = this.meshProgram.uniforms.uMaterial;
    const time = Number(engine.time) || 0;
    for (const racer of racers) {
      const hologram = racer === ghost;
      const spec = racer.kartSpec;
      const mesh = this._kartMesh(spec, racer);
      const lift = engine.rally ? rallyLift(engine.rally.forks, racer) : 0;
      const altitude = kartJumpHeight(racer.air) + lift;
      const shadowScale = 1 - altitude / 80;
      this.gl.depthMask(false);
      const ground = kartSurfaceMatrix(terrain, racer.x, racer.y, racer.angle, 1.02 + (racer.air > 0 ? 0 : lift));
      if (!hologram) this._drawMesh(shadow, multiply4(ground, scale4(20 * shadowScale, 1, 27 * shadowScale)),
        [0.015, 0.025, 0.03, 0.69 * shadowScale], 0);
      if (racer.boost > 0) {
        const trail = multiply4(ground, translation4(0, 0.1, 20));
        this._drawMesh(shadow, multiply4(trail, scale4(15, 1, 21)), [0.15, 0.67, 1, 0.29 * shadowScale], 0);
      }
      this.gl.depthMask(!hologram);
      const pose = kartWorldMatrix(racer, KART_MODEL_SCALE, altitude + 0.7, terrain);
      const origin=transformPoint4(pose,mesh.driverAnchor);
      if(racer===engine.player)cockpit=origin;
      this.gl.uniform1f(material, hologram ? KART_MATERIAL.ghost : KART_MATERIAL.chassis);
      this.gl.uniform2f(this.meshProgram.uniforms.uRacePaint,
        racer.ai?(racer.id==='loom'?2:racer.id==='sable'?3:1):0,racer.brakeInput?-1:+(racer.boost>0));
      const bodyTint = racer.hitCooldown > 0 && Math.floor(time * 18) % 2 ? [1, 0.75, 0.7, 1] : [1, 1, 1, 1];
      if (hologram) bodyTint[3] = fade * 0.78;
      const wheelRadius = mesh.parts.find(part => part.kind === 'wheel')?.radius || 0.33;
      const wheelAngle = (this.wheelAngles.get(racer.id) || 0) + (racer.speed || 0) * dt / (KART_MODEL_SCALE * wheelRadius);
      this.wheelAngles.set(racer.id, wheelAngle % (Math.PI * 2));
      if (!mesh.parts.length) this._drawMesh(mesh, pose, bodyTint);
      for (const part of mesh.parts) {
        if (part.kind !== 'wheel') { this._drawMesh(mesh, pose, bodyTint, 1, part); continue; }
        const pivot = part.pivot || [0, 0, 0];
        const steering = part.steering ? -(Number(racer.steerInput) || 0) * 0.4 : 0;
        const rotation = multiply4(rotationY4(steering), rotationX4(wheelAngle));
        const aroundPivot = multiply4(multiply4(translation4(...pivot), rotation), translation4(...pivot.map(n => -n)));
        this._drawMesh(mesh, multiply4(pose, aroundPivot), bodyTint, 1, part);
      }
      if (hologram) this.gl.depthMask(true);
      this.gl.uniform1f(material, 0);
      if (racer.boost > 0) {
        this.gl.depthMask(false);
        for (const side of [-1, 1]) {
          const shape = multiply4(pose, translation4(side * 0.49, 0.38, 0.92));
          this._drawMesh(this._primitive('jet'), multiply4(shape, scale4(0.27, 0.24, 2.25 + Math.sin(time * 33) * 0.23)), [1, 1, 1, 1], 0);
        }
        this.gl.depthMask(true);
      }
      if (racer.shield > 0) {
        this.gl.uniform1f(material, KART_MATERIAL.barrier);
        this.gl.depthMask(false);
        this._drawMesh(this._primitive('sphere'), multiply4(translation4(racer.x, terrain(racer.x, racer.y) + 15 + altitude, racer.y), scale4(25, 20, 25)), [1, 0.73, 0.21, 0.36], 0);
        this.gl.uniform1f(material, 0);
        this.gl.depthMask(true);
      }
      if (spec?.gridSuit==='race' || spec?.crossingDriver || spec?.driverSprite?.candidates?.length || spec?.driverSprite?.src) {
        // A pursuing driver's billboard can otherwise cover the player at
        // close range. Keep the kart solid, fade only the overlapping bust.
        const dx = racer.x - engine.player.x, dz = racer.y - engine.player.y;
        const c = Math.cos(this.camera.yaw), s = Math.sin(this.camera.yaw);
        const behind = clamp((-dx * c - dz * s - 4) / 14, 0, 1);
        const overlap = clamp((30 - Math.abs(dx * s - dz * c)) / 15, 0, 1);
        const opacity = this.cameraMode === 'overview' ? 1 : 1 - 0.58 * behind * overlap;
        const heading = crossingDriverDirection(pose,this.camera.eye);
        const rider=this._rider(racer,mesh.driverAnchor,this.meshProgram);
        if(rider){
          // The chassis already occupies the depth buffer. The hands, crest
          // and wheel can pass around it without a billboard covering a rival.
          this.gl.uniform1f(material,hologram?KART_MATERIAL.ghost:KART_MATERIAL.rider);
          const cover=this.cameraMode==='overview'?1:riderOpacity(this.viewProjection,cockpit,origin);
          this.gl.uniform2f(this.meshProgram.uniforms.uRacePaint,cover,racer.brakeInput?-1:+(racer.boost>0));
          if(hologram)this.gl.depthMask(false);
          this._drawMesh(rider.mesh,pose,bodyTint);
          if(hologram)this.gl.depthMask(true);
          this.gl.uniform1f(material,0);
          this.riderSeats.push({heroId:spec.heroId,heading,action:rider.action,hologram,opacity:cover,triangles:rider.mesh.count/3});
          continue;
        }
        const direction = spec.crossingDriver ? heading : 0;
        const action=spec.crossingDriver?pilotAction(racer,this.reducedMotion ||
          globalThis.document?.documentElement?.dataset?.gameMotion==='reduced'):0;
        drivers.push({ spec, direction, action, heading, hologram, opacity: hologram ? opacity * 0.64 * fade : opacity, origin });
      }
    }
    return drivers;
  }

  _makeCanvas(width, height) {
    const canvas = this.options.canvasFactory?.(width, height)
      || this.canvas.ownerDocument?.createElement('canvas')
      || (typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(width, height) : null);
    if (!canvas) throw new Error('No canvas is available for the character atlas crop.');
    canvas.width = width; canvas.height = height;
    return canvas;
  }

  _cropDriver(image, descriptor) {
    const crop = getKartDriverCrop(image.naturalWidth || image.width, image.naturalHeight || image.height, descriptor);
    if (!crop) throw new Error('The character atlas has no usable dimensions.');
    const ratio = Math.min(1, 512 / Math.max(crop.width, crop.height));
    const full = this._makeCanvas(Math.max(1, Math.round(crop.width * ratio)), Math.max(1, Math.round(crop.height * ratio)));
    const context = full.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('The character atlas crop could not be initialized.');
    context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, full.width, full.height);
    const pixels = context.getImageData(0, 0, full.width, full.height).data;
    let left = full.width, right = -1, top = full.height, bottom = -1;
    for (let y = 0; y < full.height; y += 1) {
      for (let x = 0; x < full.width; x += 1) {
        if (pixels[(y * full.width + x) * 4 + 3] < 20) continue;
        left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
    }
    if (right < left || bottom < top) throw new Error('The selected character atlas frame is transparent.');
    const upperBodyRatio = clamp(Number(descriptor.upperBodyRatio) || 0.68, 0.25, 1);
    const width = right - left + 1, height = Math.max(1, Math.round((bottom - top + 1) * upperBodyRatio));
    const result = this._makeCanvas(width, height), resultContext = result.getContext('2d');
    if (!resultContext) throw new Error('The driver sprite could not be cropped.');
    resultContext.drawImage(full, left, top, width, height, 0, 0, width, height);
    return result;
  }

  _uploadDriver(record) {
    if (this.disposed || this.contextLost || !record.bitmap) return;
    const gl = this.gl, texture = gl.createTexture();
    if (!texture) throw new Error('WebGL could not allocate the driver texture.');
    try {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, record.bitmap);
      if (record.texture) gl.deleteTexture(record.texture);
      record.texture = texture;
      record.status = 'ready';
    } catch (error) {
      gl.deleteTexture(texture);
      throw error;
    }
  }

  _clearSeat(record) {
    if (record.preview?.texture) this.gl.deleteTexture(record.preview.texture);
    record.preview = null;
  }

  _seat(record, driver) {
    if (record.status !== 'loading') return record;
    if (record.preview && record.preview.direction === driver.heading) return record.preview;
    this._clearSeat(record);
    const crew = loadingSuit(driver.spec);
    if (!crew) return record;
    const bitmap = makeCrossingDriver(crew,this.canvas.ownerDocument,driver.heading,0);
    if (!bitmap) return record;
    const preview = { bitmap, racingSuit:true, aspect:bitmap.width/bitmap.height, direction:driver.heading };
    this._uploadDriver(preview);
    record.preview = preview;
    return preview;
  }

  _driver(spec,direction=0,action=0,peek=false) {
    const driver = spec.driverSprite || {};
    const key = `${direction}:${action}:${spec.crossingDriver || ''}:${spec.inlay?.id || ''}:${spec.spritePalette?.id || ''}:${spec.heroId || spec.id}:${driver.candidates?.map(candidate => candidate.src).join('|') || driver.src}`;
    // A shadow pass can use a ready rider, but never start a request or
    // reorder the photographed grid. Only suit frames take part in LRU.
    if(peek)return this.driverTextures.get(key);
    if(this.driverTextures.has(key)){
      const hit=this.driverTextures.get(key);
      if(!hit.racingSuit)return hit;
      this.driverTextures.delete(key);
      this.driverTextures.set(key,hit);
      return hit;
    }
    // A race can pass through hundreds of pose/angle pairs. Only discard
    // synchronous suit renders. Pending images keep their onload callbacks.
    if(this.driverTextures.size>=64)for(const [id,old] of this.driverTextures){
      if(!old.racingSuit)continue;
      if(old.texture)this.gl.deleteTexture(old.texture);
      this.driverTextures.delete(id);
      break;
    }
    const record = { heroId: spec.heroId || spec.id, status: 'loading', source: null, texture: null, bitmap: null, failedSources: [], image: null };
    this.driverTextures.set(key, record);
    if(spec.crossingDriver) {
      const helmet=makeCrossingDriver(spec,this.canvas.ownerDocument,direction,action);
      if(helmet) {
        record.racingSuit=true;record.direction=direction;record.action=action;
        record.bitmap=helmet;
        record.source=spec.crossingDriver;
        record.aspect=helmet.width/helmet.height;
        this._uploadDriver(record);
        return record;
      }
    }
    const candidates = spec.driverSprite ? getKartDriverCandidates3D(spec) : [];
    const trySource = index => {
      if (this.disposed) return;
      if (index >= candidates.length) {
        this._clearSeat(record);
        record.status = 'missing';
        record.source = null;
        return;
      }
      const descriptor = candidates[index];
      if (!descriptor.src) { trySource(index + 1); return; }
      const image = this.options.imageFactory?.() || new Image();
      record.image = image;
      image.crossOrigin = 'anonymous';
      image.onload = () => {
        if (this.disposed) return;
        try {
          record.bitmap = this._cropDriver(paletteSpriteImage(image, spec, descriptor), descriptor);
          record.source = descriptor.src;
          record.aspect = record.bitmap.width / record.bitmap.height;
          this._uploadDriver(record);
          this._clearSeat(record);
        } catch {
          record.failedSources.push(descriptor.src);
          record.bitmap = null;
          trySource(index + 1);
        }
      };
      image.onerror = () => {
        if (this.disposed) return;
        record.failedSources.push(descriptor.src);
        trySource(index + 1);
      };
      image.src = descriptor.src;
    };
    trySource(0);
    return record;
  }

  _drawDrivers(drivers) {
    const gl = this.gl, program = this.spriteProgram, eye = this.camera.eye;
    gl.useProgram(program.program); this._sharedUniforms(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.spriteBuffer);
    this._attribute(program.attributes.aPosition, 2, 16, 0);
    this._attribute(program.attributes.aUv, 2, 16, 8);
    gl.uniform1i(program.uniforms.uTexture, 0);
    gl.activeTexture(gl.TEXTURE0);
    drivers.sort((a, b) => Math.hypot(...b.origin.map((value, index) => value - eye[index])) - Math.hypot(...a.origin.map((value, index) => value - eye[index])));
    for (const driver of drivers) {
      const record = this._driver(driver.spec,driver.direction,driver.action);
      const texture = this._seat(record,driver);
      if (texture.status !== 'ready' || !texture.texture) continue;
      const dx = eye[0] - driver.origin[0], dz = eye[2] - driver.origin[2], length = Math.hypot(dx, dz) || 1;
      const height = texture.racingSuit?23:Math.min(18, 21 / texture.aspect), width = height * texture.aspect;
      gl.uniform1f(program.uniforms.uOpacity, driver.opacity);
      gl.uniform1f(program.uniforms.uGhost, driver.hologram ? 1 : 0);
      gl.uniform3fv(program.uniforms.uOrigin, driver.origin);
      gl.uniform3fv(program.uniforms.uRight, [dz / length, 0, -dx / length]);
      gl.uniform2f(program.uniforms.uSize, width, height);
      gl.bindTexture(gl.TEXTURE_2D, texture.texture);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      this.drawCalls += 1; this.triangles += 2;
    }
  }

  draw(engine, elapsed = 1 / 60, guide = null) {
    if (this.disposed) return false;
    if (this.contextLost || this.gl.isContextLost()) throw new Error('The 3D kart graphics context was lost. Restart the race or select 2D.');
    if (!engine?.player || !engine.track) throw new Error('The 3D kart renderer needs a live race state.');
    const start = globalThis.performance?.now?.() || 0;
    const dt = clamp(Number(elapsed) || 0, 0, 0.05);
    this.gridHeading=engine.gridHeading||0;
    this._setTrack(engine.track);
    if(sceneEffects()!==this.effects)this.setQuality(this.quality);
    this.profile=this.budget.sample(start,this.canvas.ownerDocument);
    this.resize();
    this._updateCamera(engine, dt);
    const gl = this.gl;
    this.drawCalls = 0; this.triangles = 0; this.shadowDraws = 0;
    this.batchRanges=0;this.culledTriangles=0;
    this.cinematic = this.meshProgram === this.film?.mesh || this.meshProgram === this.detailMesh;
    const still=this.reducedMotion||globalThis.document?.documentElement?.dataset?.gameMotion==='reduced';
    this.light=raceLight(this.scene,engine.track,engine.time,still,this.meshProgram===this.detailMesh);
    const breeze=(this.effects&AIR)&&this.light.weather?precipitation[this.light.weather]?.[1]||0:0;
    this.wind=breeze?Math.sign(breeze)*(.8+Math.min(1.7,Math.abs(breeze)/27)):0;
    this.windPhase=((engine.time||0)%144)*(Math.PI/72);
    const signal=launchSignal(engine);
    this.launch=colorRgba(signal.col,signal.n);
    if (this.cinematic) this._shadowPass(engine);
    this._reflectSea();
    gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    this._drawSky();
    gl.useProgram(this.meshProgram.program); this._sharedUniforms(this.meshProgram);
    const u = this.meshProgram.uniforms;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.surfaceTexture);
    gl.uniform1i(u.uGrain, 0);
    if (this.cinematic) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.shadow.texture);
      gl.uniform1i(u.uShadow, 1);
      gl.uniformMatrix4fv(u.uLight, false, this.sunMatrix);
      gl.uniform3fv(u.uSun,this.light.sun);
      gl.uniform1f(u.uTexel, 1 / this.shadow.size);
      if(this.meshProgram===this.detailMesh){
        gl.uniform3fv(u.uDaylight,this.light.light);
        gl.uniform1f(u.uNight,this.light.night);
        effectUniforms(gl,u,this.effects,still?0:engine.time||0);
        gl.uniform1f(u.uDistrict,this.districtLight);
        gl.uniform2f(u.uSize,this.canvas.width,this.canvas.height);
        gl.uniform1f(u.uMirror,this.reflected?1:0);
        gl.activeTexture(gl.TEXTURE3);
        gl.bindTexture(gl.TEXTURE_2D,this.reflected?this.sea.color:this.detail);
        gl.uniform1i(u.uSea,3);
        gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,this.detail);gl.uniform1i(u.uDetail,2);
      }
      gl.activeTexture(gl.TEXTURE0);
    }
    gl.uniform1f(u.uClearance, this.cameraMode === 'overview' ? 0 : 138);
    for (const layer of this.scene.layers) {
      if(layer.material==='tunnel'&&this.cameraMode==='overview')continue;
      this._sceneryLayer(layer,this.identity,1);
    }
    gl.uniform1f(u.uMaterial, 0);
    this._drawRaceObjects(engine, guide);
    const drivers = this._drawKarts(engine, dt);
    this._drawDrivers(drivers);
    this._drawWeather(engine.time||0);
    const smooth=edgeSmoothingEnabled(this.effects),glow=Boolean(this.effects&BLOOM);
    if(this.meshProgram===this.detailMesh&&(glow||smooth)){
      this.bloom??=new LightBloom(gl);
      this.bloom.render(this.canvas.width,this.canvas.height,true,smooth,glow);
      this.drawCalls+=Number(smooth)+(glow?3:0);
      this.enabledAttributes.add(0);
    }
    if (this.checkFirstFrame) {
      this.checkFirstFrame = false;
      const error = gl.getError?.();
      if (error) throw new Error(`Kart WebGL draw failed (0x${error.toString(16)}).`);
    }
    this.frames += 1;
    this.lastCpuMs = Math.max(0, (globalThis.performance?.now?.() || start) - start);
    return true;
  }

  getTelemetry() {
    return {
      renderer: 'webgl-3d', contextLost: this.contextLost, disposed: this.disposed,
      cameraMode: this.cameraMode, frames: this.frames, drawCalls: this.drawCalls, triangles: this.triangles,
      streetSectors: this.scene?.environment.quarter?.sites.length || 0,
      batchRanges:this.batchRanges||0, culledTriangles:this.culledTriangles||0,
      staticTriangles: (this.sceneMesh?.count || 0) / 3, kartModels: this.kartMeshes.size,
      quality: this.meshProgram === this.film?.mesh || this.meshProgram===this.detailMesh ? 'cinematic' : 'standard',
      effects: this.meshProgram===this.detailMesh ? this.effects : 0,
      qualityFallback: this.filmError || this.detailError || this.seaError || this.weatherError || this.bloom?.failed || null,
      solarHour:this.light?.hour, wind:this.wind, weather:this.light?.weather, weatherCount:this.weatherCount,
      profile:this.profile?.name,frameIntervalMs:this.budget.average,
      reducedResolution:this.budget.reduced,
      reflectionWidth:this.reflected?this.sea.w:0, plants:this.scene?.plants?.length||0,
      crossing:this.scene?.terrain.plan?.bridge.kind, tunnel:this.scene?.terrain.plan?.tunnel.kind,
      instances: this.instanceCount || 0, spray: this.sprayCount || 0, shadowDraws: this.shadowDraws || 0,
      shadowSize: this.shadowDraws ? this.shadow?.size||0 : 0,
      routeChoices: this.visibleChoices || 0, surfaceTextures: this.surfaceTexture ? 1 : 0,
      linkLights: this.linkLights || 0,
      ghostDrawn: Boolean(this.ghostVisible),
      frontageSize:this.frontage?facadeWidth:0,frontageError:this.frontageError||null,
      panoramaWidth:this.panorama?this.panoramaWidth:0,panoramaError:this.panoramaError||null,
      layers: (this.scene?.layers || []).map(layer => layer.material),
      landmarks: this.scene?.landmarkCount || 0, unhandledLandmarks: this.scene?.unhandledLandmarks || [],
      backingWidth: this.canvas.width, backingHeight: this.canvas.height, frameCpuMs: this.lastCpuMs || 0,
      seatedPilots: this.riderSeats.map(s=>({...s})),
      drivers: [...this.driverTextures.values()].map(({ heroId, status, source, failedSources, direction, action, preview }) => ({ heroId, status, source,
        preview: !!preview?.texture,
        ...(action!=null?{direction,action}:{}),failedSources: [...failedSources] })),
      camera: this.camera ? { eye: [...this.camera.eye], target: [...this.camera.target], fov: this.camera.fov } : null
    };
  }

  _dropInvalidResources() {
    this.skyParticles=this.weatherBuffer=this.weatherError=this.light=null;
    this.detail=this.detailMesh=this.detailError=this.bloom=this.sea=this.seaError=null;
    this.reflected=false;
    this.film = null; this.shadow = null; this.filmError = null;
    this.instancing = null; this.particleProgram = null; this.particleBuffer = null;
    this.buffers.clear(); this.programs.clear(); this.kartMeshes.clear(); this.primitives.clear();
    this.enabledAttributes.clear();
    this.pilotMeshes.clear();
    this.riderSeats.length=0;
    this.sceneMesh = null;
    this.batches = null;
    this.surfaceTexture = this.panorama = this.frontage = null;
  }

  _unbindAttributes() {
    // Deletion detaches pointers but leaves their attributes enabled.
    // A sky or a depth pass cannot draw with those dangling attributes,
    // even if its shader does not read them. _attribute binds each draw.
    for (const location of this.enabledAttributes) this.gl.disableVertexAttribArray(location);
    this.enabledAttributes.clear();
  }

  _releaseGpu() {
    if (!this.gl) return;
    this._unbindAttributes();
    freeShadow(this.gl, this.shadow);
    if(this.detail)this.gl.deleteTexture(this.detail);
    this.bloom?.dispose();
    freeMirror(this.gl,this.sea);
    if (this.panorama) this.gl.deleteTexture(this.panorama);
    if (this.frontage) this.gl.deleteTexture(this.frontage);
    if (this.surfaceTexture) this.gl.deleteTexture(this.surfaceTexture);
    for (const buffer of this.buffers) this.gl.deleteBuffer(buffer);
    for (const program of this.programs) this.gl.deleteProgram(program);
    for (const record of this.driverTextures.values()) {
      if (record.texture) this.gl.deleteTexture(record.texture);
      this._clearSeat(record);
    }
    this._dropInvalidResources();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.canvas.removeEventListener('webglcontextlost', this._onContextLost, false);
    this.canvas.removeEventListener('webglcontextrestored', this._onContextRestored, false);
    for (const record of this.driverTextures.values()) {
      if (record.image) { record.image.onload = null; record.image.onerror = null; }
    }
    this._releaseGpu();
    const box=this.intrinsicBox;
    if(box&&this.canvas.style.width===box.width+'px'&&this.canvas.style.height===box.height+'px'){
      this.canvas.width=box.width;this.canvas.height=box.height;
      [this.canvas.style.width,this.canvas.style.height]=box.css;
    }
    this.driverTextures.clear(); this.wheelAngles.clear();
    this.batches = null;
    this.scene = null; this.track = null; this.camera = null;
    // Do not loseContext(): React StrictMode may immediately reuse this canvas.
  }
}
