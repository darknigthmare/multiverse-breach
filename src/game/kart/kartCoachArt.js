import { REFLECTION, sceneEffects } from '../sceneOptics.js';
import { pilotAction, pilotCell, pilotSeat } from './kartPilotArt.js';
import { makeCrossingDriver } from './kartDriverPalette.js';
import { coachPlan } from './kartCoachPlans.js';
import { buildCoachMesh } from './kartCoachwork.js';
import { projectCoach } from './kartCoachCamera.js';
import { paintCoach, coachLight } from './kartCoachLight.js';
import { coachMirror, coachTrails } from './kartCoachRoad.js';
import { retroAir } from './kartRetroRoad.js';

export function coachPlane(doc, bytes, w, h = w) {
  const canvas = doc?.createElement('canvas');
  if (!canvas) return null;
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  if (!c?.createImageData) return null;
  const pixels = c.createImageData(w,h);
  pixels.data.set(bytes);
  c.putImageData(pixels,0,0);
  return canvas;
}

// Keep no Z buffer, triangle ids or source mesh once a view is painted.
export function coachFrame(doc, plate) {
  const { size, camera, night, mask, signals } = plate;
  const back = coachPlane(doc, plate.back, size);
  const front = coachPlane(doc, plate.front, size);
  if (!front || !back) return null;
  const lamps = new Map();
  function light(near, signal) {
    const key = signal + (near ? 3 : 0);
    if (!lamps.has(key)) {
      const patch = coachLight({ size, night, mask, signals }, signal, near);
      const canvas = patch && coachPlane(doc,patch.bytes,patch.w,patch.h);
      lamps.set(key, canvas && { canvas, x:patch.x, y:patch.y });
    }
    return lamps.get(key);
  }
  return { size, camera, back, front, light };
}

export function driverRect(camera, pilot) {
  const [x,y] = camera.seat;
  if (pilot.helmet) {
    const ratio = camera.scale * 1.683 / pilotCell[1];
    return { x:x-pilotSeat[0]*ratio, y:y-pilotSeat[1]*ratio, w:pilotCell[0]*ratio, h:pilotCell[1]*ratio };
  }
  const ratio = camera.scale * Math.min(1.335/pilot.height, 1.178/pilot.width);
  const w = ratio * pilot.width, h = ratio * pilot.height;
  return { x:x-w*.5, y:y-h, w,h };
}

export function composeCoach(c, frame, pilot, signal, layer = 'all') {
  function body(near) {
    const part = near ? 'front' : 'back';
    if (layer === 'all' || layer === part) c.drawImage(frame[part],0,0);
    if (layer === 'all' || layer === part + 'Light') {
      const lamp = frame.light(near,signal);
      if (lamp) c.drawImage(lamp.canvas,lamp.x,lamp.y);
    }
  }
  body(false);
  if (pilot && (layer === 'all' || layer === 'driver')) {
    const { x,y,w,h } = driverRect(frame.camera, pilot);
    c.drawImage(pilot.image,x,y,w,h);
  }
  body(true);
}

function occupant(engine, doc, kart, spec, direction) {
  const cache = engine.driverBusts;
  if (spec.crossingDriver) {
    const still = doc.documentElement?.dataset.gameMotion === 'reduced'
      || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const action = pilotAction(kart,still);
    const key = [spec.crossingDriver,spec.spritePalette?.id,direction,action].join('|');
    if (!cache.has(key)) {
      if (cache.size >= 64) cache.delete(cache.keys().next().value);
      cache.set(key, makeCrossingDriver(spec,doc,direction,action));
    }
    if (cache.get(key)) return { helmet:true, image:cache.get(key) };
  }
  for (const source of spec.driverSprite?.sources || []) {
    const texture = engine.getCharacterImage(engine.driverImages,source);
    if (!texture) continue;
    const bust = engine.getCharacterDriverBust(spec,source,texture,doc);
    if (bust) return bust;
  }
  return null;
}

// Map the headlamps into the same local road tangent as the kart. A soft
// distant pool and a shorter warm core keep the lane paint legible.
function beams(ctx,kart,top,night) {
  const rise = kart.y-top.y;
  if (rise < 4 || !ctx.transform) return false;
  ctx.save();
  ctx.globalAlpha *= .63 + .37*night;
  for (const sign of [-1,1]) {
    const x = kart.x+sign*38, toward = top.x+sign*73;
    ctx.save();
    ctx.transform(1,0,(x-toward)/rise,1,x,kart.y);
    for (const far of [true,false]) {
      ctx.save();
      ctx.translate(0,-rise*(far ? .61 : .328));
      ctx.scale(far ? 129 : 61, rise*(far ? .616 : .382));
      const pool = ctx.createRadialGradient(0,0,0,0,0,1);
      pool.addColorStop(0,far ? '#fff5c264' : '#fff3adb0');
      pool.addColorStop(.52,far ? '#f8ffd936' : '#fff1aa53');
      pool.addColorStop(1,'#e1fcff00');
      ctx.fillStyle = pool;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
  return true;
}

// Steering is already smoothed by the fixed-step simulation. The chase
// camera follows it. A full slide shows more sidewall than a small correction.
// Keep the original eight views for spins, opponents and the sprite export.
export function chaseBearing(kart, direction) {
  if (kart.spin > 0) return direction;
  const amount = Math.max(-1, Math.min(1, kart.steerInput || 0));
  const slide = Math.min(1, Math.max(0, kart.drift || 0));
  return Math.round(amount*(1.34 + 2.45*slide)) / 5;
}

export function retroCoach(engine) {
  const views = new Map(), models = new Map();
  let mirrorCanvas;
  function paint(c,kart,x,bottom,width,height,direction) {
    const spec = kart?.kartSpec;
    if (!coachPlan(spec)) return false;
    const doc = c.canvas?.ownerDocument || globalThis.document;
    if (!doc?.createElement) return false;
    const root = doc.documentElement, prefs = root?.dataset;
    const local = kart === engine.player, smooth = prefs?.gameEdges !== '0';
    const bearing = local ? chaseBearing(kart,direction) : direction;
    const facing = (Math.round(bearing)+8) % 8;
    const size = local ? (smooth && prefs?.gameQuality !== 'performance' ? 384 : 256) : 192;
    const light = retroAir(engine,root);
    const mask = sceneEffects(root), night = Math.round((light?.night || 0)*2) / 2;
    const wet = local && (mask & REFLECTION) && (light?.weather === 'rain' || light?.weather === 'spray');
    const id = [spec.id,spec.color,spec.accent,spec.detailColor,spec.modelVersion].join('|');
    const key = [id,bearing,size,mask,night,!!wet].join('|');
    let frame = views.get(key);
    if (!frame) {
      if (!models.has(id)) {
        if (models.size >= 8) models.delete(models.keys().next().value);
        models.set(id, buildCoachMesh(spec));
      }
      const view = projectCoach(models.get(id),bearing,size);
      frame = coachFrame(doc, paintCoach(view,{mask,night}));
      if (!frame) return false;
      if (wet) {
        const mirror = projectCoach(models.get(id),bearing,160,true);
        frame.mirror = coachFrame(doc, paintCoach(mirror,{mask,night}));
      }
      if (views.size >= 16) views.delete(views.keys().next().value);
    } else views.delete(key);
    views.set(key,frame);
    const driver = occupant(engine,doc,kart,spec,facing);
    const factor = width * 1.122 / size;
    const [px,py] = frame.camera.pin;
    const signal = kart.brakeInput ? -1 : kart.boost > 0 ? 1 : 0;
    const moving = prefs?.gameMotion !== 'reduced'
      && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const time = moving ? engine.time : 0;
    c.save();
    c.imageSmoothingEnabled = smooth;
    if (frame.mirror) {
      if (!mirrorCanvas) {
        mirrorCanvas = doc.createElement('canvas');
        mirrorCanvas.width = mirrorCanvas.height = frame.mirror.size;
      }
      const mirror = mirrorCanvas.getContext('2d');
      if (mirror) {
        mirror.clearRect(0,0,mirrorCanvas.width,mirrorCanvas.height);
        composeCoach(mirror,frame.mirror,driver,signal);
        const ground = engine.height - 92;
        coachMirror(c,mirrorCanvas,x,ground,size*factor,time,ground-bottom+.217*height);
      }
    }
    c.translate(x-px*factor,bottom-.217*height-py*factor);
    c.scale(factor,factor);
    if (local) coachTrails(c,frame,signal,mask,time,moving);
    composeCoach(c,frame,driver,signal);
    c.restore();
    return true;
  }
  return { paint, beams, active:kart => !!coachPlan(kart?.kartSpec),
    clear() { models.clear(); views.clear(); mirrorCanvas = null; } };
}
