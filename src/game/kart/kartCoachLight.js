import { BLOOM, REFLECTION, RELIEF } from '../sceneOptics.js';

// Surface properties are derived from indexed colours and the actual
// normals, including the small separate reflector caps on the coachwork.
function finish(view, id, mask, night) {
  const { mesh, camera } = view;
  const { ca, sa, ce, se } = camera;
  const n = mesh.normals, c = mesh.colors;
  const i = id*9, j = id*12;
  const nx = ca*n[i] - sa*n[i+2], along = sa*n[i] + ca*n[i+2];
  const ny = ce*n[i+1] - se*along, nz = se*n[i+1] + ce*along;
  const r = c[j], g = c[j+1], b = c[j+2], lamp = c[j+3] > 1.2;
  const peak = Math.max(r,g,b), chroma = peak-Math.min(r,g,b);
  const tag = view.rider ? c[j+3] : 0;
  const metal = tag ? tag<1.02?.02:tag<1.06?.83:tag<1.10?.15:.31
    : chroma < .185 && peak > .31 ? .73 : .13;
  const rough = tag ? tag<1.02?.83:tag<1.06?.26:tag<1.10?.14:.43
    : peak < .145 ? .83 : .48-.24*metal;
  const rim = (1-Math.max(nz,0))**2;
  const bounce = Math.max(0, nx*.762 + ny*.61 - nz*.19);
  const spec = mask & REFLECTION ?
    Math.pow(Math.max(0, -.289*nx + .474*ny + .832*nz), 8+66*(1-rough))*(.4+metal*.4) : 0;
  const sun = Math.max(0, -.495*nx + .777*ny + .384*nz);
  const ambient = .635 + .126*ny + .12*n[i+1];
  const shine = mask & REFLECTION ? .29*rim + .21*bounce : .09*bounce;
  const cold = .54*night;
  const common = ambient + .49*sun;
  const paint = [
    r*common*(1-cold*.85) + spec + .52*shine + .077*sun,
    g*common*(1-cold*.41) + spec*.91 + .89*shine + .044*sun,
    b*common*(1-cold*.14) + spec*.86 + shine + .058 + .058*night
  ];
  if(tag>1.06&&tag<1.10&&(mask&REFLECTION)){
    const sky=(.09+.18*rim)*(.87+ny*.37);
    paint[0]+=sky*.33;paint[1]+=sky*.81;paint[2]+=sky;
  }
  const light=tag>1.14;
  if(light){
    const glow=mask&BLOOM?.39+night*.53:0;
    paint[0]=r+glow*.52;paint[1]=g+glow*.92;paint[2]=b+glow;
  }
  return { r,g,b, nx,ny,nz, metal,rough, lamp,light, brake:c[j+3]<1.39, paint };
}

function relief(view, k, span) {
  const z = view.z, w = view.size, center = z[k];
  function cover(i) {
    const d = z[i] - center;
    return d > .035 ? Math.min(1,(d-.035)*9) : 0;
  }
  const up = z[k-w], left = z[k-1], down = z[k+w], right = z[k+1];
  const out = Math.min(up, left, down, right) === -Infinity;
  const bevel = center - Math.min(left, up) > .14;
  const edge = center - Math.min(down, right) > .14;
  const ao = cover(k-span) + cover(k+span) + cover(k-span*w) + cover(k+span*w)
    + .5*(cover(k-1) + cover(k+1) + cover(k+w) + cover(k-w));
  return { light: bevel ? (out ? .276 : .147) : 0, shade: edge ? .71 : 1, ao: 1 - ao*.089 };
}

export const coachMaps = ['albedo', 'normal', 'depth', 'orm', 'emission'];
const plain = {light:0,shade:1,ao:1};
function writeMap(bytes, i, r, g, b) {
  bytes[i] = 255*r;
  bytes[i+1] = 255*g;
  bytes[i+2] = 255*b;
  bytes[i+3] = 255;
}

export function paintCoach(view, { mask = 15, night = 0, maps = false } = {}) {
  const { camera, size, face, z } = view;
  const { ce, se, scale, base, cut } = camera;
  const buffer = () => new Uint8ClampedArray(size*size*4);
  const back = buffer(), front = view.rider ? back : buffer(), signals = [], surfaces = [];
  const plates = maps ? Object.fromEntries(coachMaps.map(name => [name,buffer()])) : null;
  const span = Math.max(2,Math.round(scale*.061));
  for (let k = 0; k < face.length; k++) {
    const id = face[k];
    if (id < 0) continue;
    const i = 4*k, x = k % size, y = Math.floor(k/size);
    const near = ce*z[k] - se*(base-y-.5)/scale > cut;
    const target = near ? front : back;
    const p = surfaces[id] ||= finish(view, id, mask, night);
    const { r,g,b,lamp,paint } = p;
    const detail = mask & RELIEF || maps ? relief(view, k, span) : plain;
    if (maps) {
      writeMap(plates.albedo, i, r, g, b);
      writeMap(plates.normal, i, p.nx*.5+.5, p.ny*.5+.5, p.nz*.5+.5);
      const depth = Math.max(0, Math.min(1, .5 + z[k]/6));
      writeMap(plates.depth, i, depth, depth, depth);
      writeMap(plates.orm, i, detail.ao, p.rough, p.metal);
      if (lamp || p.light) writeMap(plates.emission, i, r,g,b);
    }
    if (lamp) {
      signals.push({ x, y, near, brake:p.brake, left:view.mesh.positions[id*9]<0 });
      writeMap(target, i, r, g, b);
    } else {
      const { light, shade, ao } = mask & RELIEF ? detail : plain;
      const t = shade*ao;
      writeMap(target, i, paint[0]*t+light*.83, paint[1]*t+light, paint[2]*t+light);
    }
  }
  return { back, front, signals, plates, mask, size, camera, night };
}

// Bake only the cropped patch around the lamps. There are at most three
// versions per visible side (running/braking/boost), reused on every lap.
export function coachLight(frame, signal, near) {
  const { mask, size, signals, night } = frame;
  const clusters = [];
  let x0 = size, y0 = size, x1 = -1, y1 = -1;
  for (const p of signals) {
    if (p.near !== near) continue;
    x0 = Math.min(x0,p.x); x1 = Math.max(x1,p.x);
    y0 = Math.min(y0,p.y); y1 = Math.max(y1,p.y);
    if (!p.brake) continue;
    const c = clusters[+p.left] ||= [0,0,0];
    c[0] += p.x; c[1] += p.y; c[2]++;
  }
  if (x1 < 0) return null;
  const stop = signal < 0, boost = signal > 0;
  const glow = mask & BLOOM ? Math.ceil(size*(signal ? .084 : .048)) : 0;
  x0 = Math.max(0, x0-glow); y0 = Math.max(0, y0-glow);
  const w = Math.min(size, x1+glow+1)-x0, h = Math.min(size, y1+glow+1)-y0;
  const bytes = new Uint8ClampedArray(w*h*4);
  if (glow) for (const c of clusters) {
    if (!c) continue;
    const cx = c[0]/c[2]-x0, cy = c[1]/c[2]-y0;
    const power = Math.min(1,c[2]*1900/(size*size)) * (.68 + .32*night);
    for (let y = Math.max(0, Math.floor(cy-glow)); y <= cy+glow && y < h; y++) {
      for (let x = Math.max(0, Math.floor(cx-glow)); x <= cx+glow && x < w; x++) {
        const d = ((x-cx)**2 + (y-cy)**2*1.35) / (glow*glow);
        if (d >= 1) continue;
        const i = (y*w+x)*4;
        bytes[i] = boost ? 35 : 255;
        bytes[i+1] = boost ? 188 : 44;
        bytes[i+2] = boost ? 255 : 14;
        bytes[i+3] = power * (signal ? 186 : 80) * (1-d)**3;
      }
    }
  }
  for (const p of signals) {
    if (p.near !== near) continue;
    const i = ((p.y-y0)*w+p.x-x0)*4;
    if (boost) writeMap(bytes, i, p.brake?.09:.74, .902, 1);
    else if (p.brake) writeMap(bytes, i, 1, stop?.44:.106, stop?.134:.042);
    else if (stop) writeMap(bytes, i, 1, .2, .073);
  }
  return { x:x0, y:y0, w,h, bytes };
}
