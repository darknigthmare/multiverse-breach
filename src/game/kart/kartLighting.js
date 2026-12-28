import { clamp, colorRgba, lookAt4, multiply4, normalize3, scale4, translation4 } from './kart3DMath.js';

export const SHADOW_SIZE = 1024;
export const LIGHT_HALF=650,LIGHT_DISTANCE=1100;
export const KART_SUN = normalize3([0.84, 0.63, -0.42]);

// Orthographic light frustum with a stable texel grid. Leave room behind
// the pilot for the chase camera and the start grid.
export function lightMatrix(player, terrain, sun=KART_SUN, size=SHADOW_SIZE) {
  const x = player.x + 120 * Math.cos(player.angle), z = player.y + 120 * Math.sin(player.angle);
  const target = [x, terrain(x, z), z];
  const view = lookAt4(target.map((v, i) => v + sun[i] * LIGHT_DISTANCE), target);
  const half = LIGHT_HALF;
  for (const axis of [12, 13]) view[axis] = Math.round(view[axis] * size / (2 * half)) * 2 * half / size;
  return multiply4(multiply4(translation4(0, 0, -1), scale4(1 / half, 1 / half, -1 / LIGHT_DISTANCE)), view);
}

// The same displacement is used in the camera, reflected scene and shadow
// map. A full cycle is periodic so seeking a lap recording is deterministic.
export const WIND_VERTEX = `
uniform vec2 uWind;
vec3 blowing(vec3 p,float tag){
  if(tag>-.99||uWind.y==0.)return p;
  float weight=max(0.,-tag-1.);
  float phase=dot(p.xz,vec2(.024,.017));
  float gust=sin(.53*phase+uWind.x*11.)*.54+sin(phase+uWind.x*38.)*.32;
  float curl=sin(phase*1.1-uWind.x*21.)*.31;
  p.xz+=uWind.y*weight*vec2(gust,curl-.46*gust);
  return p;
}`;

export const DEPTH_VERTEX = `
${WIND_VERTEX}
attribute vec4 aColor;
attribute vec3 aPosition;
uniform mat4 uLightModel;
uniform mat4 uSeat[8];
void main() {
  vec4 point=vec4(blowing(aPosition,aColor.a),1.);
  if(aColor.a>=16.)point=uSeat[int(aColor.a)-16]*point;
  gl_Position=uLightModel*point;
}`;
export const DEPTH_FRAGMENT = `
precision highp float;
void main() {
  float depth = gl_FragCoord.z * 255.0;
  gl_FragColor = vec4(floor(depth) / 255.0, fract(depth), 0.0, 1.0);
}`;

// A packed RG depth works on WebGL 1 without WEBGL_depth_texture.
export function freeShadow(gl, target) {
  if (!target) return;
  gl.deleteFramebuffer(target.frame);
  gl.deleteRenderbuffer(target.depth);
  gl.deleteTexture(target.texture);
}
export function makeShadow(gl, size=SHADOW_SIZE) {
  const target = { size, frame: gl.createFramebuffer(), depth: gl.createRenderbuffer(), texture: gl.createTexture() };
  let ok = false;
  try {
    if (!target.frame || !target.depth || !target.texture) return null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.frame);
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, key, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);
    gl.bindRenderbuffer(gl.RENDERBUFFER, target.depth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, size, size);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, target.depth);
    ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    return ok ? target : null;
  } finally {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
    if (!ok) freeShadow(gl, target);
  }
}

// One interleaved record per diamond. The simulation owns the race particles.
// Wheel spray is entirely visual and depends only on the race clock.
export const MAX_PARTICLES = 80 + 24;
export function writeKartParticles(data, engine, terrain, spray) {
  let index = 0;
  const particles = engine.particles || [];
  for (let i = Math.max(0, particles.length - 80); i < particles.length; i++) {
    const p = particles[i], alpha = clamp((Number(p.life) || 0) * 2.4, 0, 1);
    data.set([p.x, terrain(p.x, p.y) + 4 + alpha * 7, p.y, 1.5], index);
    data.set(colorRgba(p.color, alpha), index + 4);
    index += 8;
  }
  const p = engine.player;
  if (!spray || p.air > 0 || !(p.speed > 68)) return index / 8;
  const surface = engine.getSurfaceAt?.(p.x, p.y);
  const ice = surface === 'ice';
  const mud = surface === 'slow' || p._roadAnchor?.factor < .34;
  if (!mud && !ice && !(p.drift > .12)) return index / 8;
  const tint = ice ? [.66, .9, 1] : mud ? [.84, .55, .28] : [.98, .83, .53];
  const dx = Math.cos(p.angle), dz = Math.sin(p.angle);
  for (let i = 0; i < 24; i++) {
    const age = ((engine.time || 0) * 2.6 + i * .618034) % 1;
    const back = 11 + age * (.31 * Math.min(290, p.speed) + i % 4);
    const side = (i % 2 ? 1 : -1) * (10 + age * (6 + i % 7));
    const x = p.x - back * dx - side * dz, z = p.y - back * dz + side * dx;
    const rise = (24 + i % 5 * 6) * age * (1 - age);
    data.set([x, terrain(x, z) + 2 + rise, z, .65 + age * 1.3, ...tint, .85 * (1 - age)], index);
    index += 8;
  }
  return index / 8;
}
export const PARTICLE_VERTEX = `
attribute vec3 aPosition;
attribute vec4 aPoint;
attribute vec4 aTint;
uniform mat4 uViewProjection;
varying vec3 vWorld;
varying vec4 vColor;
void main() {
  vWorld = aPoint.xyz + aPosition * aPoint.w;
  vColor = aTint;
  gl_Position = uViewProjection * vec4(vWorld, 1.0);
}`;
export const PARTICLE_FRAGMENT = `
varying vec3 vWorld;
varying vec4 vColor;
uniform vec3 uEye;
uniform vec3 uFog;
uniform vec2 uFogRange;
void main() {
  float d = length((uEye - vWorld) / 512.0) * 512.0;
  gl_FragColor = vec4(mix(vColor.rgb, uFog, smoothstep(uFogRange.x, uFogRange.y, d)), vColor.a);
}`;
