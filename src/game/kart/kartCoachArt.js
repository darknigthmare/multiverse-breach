import { REFLECTION, sceneEffects } from '../sceneOptics.js';
import { seatDepth } from './kartRiderView.js';
import { gridRider } from './kartRiderGrid.js';
import { seatedDriver } from './kartDriverSeat.js';
import { coachPlan } from './kartCoachPlans.js';
import { buildCoachMesh } from './kartCoachwork.js';
import { projectCoach } from './kartCoachCamera.js';
import { coachFrame, composeCoach } from './kartCoachLayers.js';
import { paintCoach } from './kartCoachLight.js';
import { coachMirror, coachTrails } from './kartCoachRoad.js';
import { retroAir } from './kartRetroRoad.js';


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

export function retroCoach(session) {
  const views = new Map(), models = new Map();
  let mirrorCanvas;
  // Replays hand in a historical player and a historical clock. Reuse
  // the mesh cache, but sample the displayed frame for lamps and steering.
  function paint(c,kart,x,bottom,width,height,direction,engine=session) {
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
    const role=gridRider(kart,doc);
    const key = [id,bearing,size,mask,night,!!wet,role].join('|');
    let frame = views.get(key);
    if (!frame) {
      if (!models.has(id)) {
        if (models.size >= 8) models.delete(models.keys().next().value);
        models.set(id, buildCoachMesh(spec));
      }
      const view = projectCoach(models.get(id),bearing,size);
      frame = coachFrame(doc, paintCoach(view,{mask,night}));
      if (!frame) return false;
      if(role)frame.cockpit=seatDepth(view);
      if (wet) {
        const mirror = projectCoach(models.get(id),bearing,160,true);
        frame.mirror = coachFrame(doc, paintCoach(mirror,{mask,night}));
        if(role&&frame.mirror)frame.mirror.cockpit=seatDepth(mirror);
      }
      if (views.size >= 16) views.delete(views.keys().next().value);
    } else views.delete(key);
    views.set(key,frame);
    const driver = seatedDriver(engine,doc,kart,spec,facing,frame);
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
        const reflected=driver?.rider?seatedDriver(engine,doc,kart,spec,facing,frame.mirror):driver;
        composeCoach(mirror,frame.mirror,reflected,signal);
        const ground = engine.height - (engine.rearClearance ?? 92);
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
