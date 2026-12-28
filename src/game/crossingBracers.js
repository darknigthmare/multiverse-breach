import { gauntletView } from './gauntlet/playback.js';
import { gauntletPlacement,paintGauntletMeter,wristSeat,frameWrist } from './gauntlet/dock.js';
import { isExtinctionCombatant } from './extinctionContent.js';
import { wornCrossingSuit } from './crossingSuits.js';
import { paintBracer,bracerBox,bracerStyles } from './crossingBracerArt.js';
import { getExtinctionSchematicView,getExtinctionSchematicPlacement } from './extinctionSchematicView.js';
import { createReducedMotionReader } from './reducedMotion.js';

const reduced=createReducedMotionReader(),images=new Map();

// This is the operator's closed forearm, independent of any first-person
// artwork binding. Pickups keep their own delivery, ammo and recovery.
export function bracerView(actor,state,still=false){
  if(!isExtinctionCombatant(actor)||!state||actor.id!==state.heroId||state.runId==null)return null;
  const item=wornCrossingSuit(actor);
  if(!item)return null;
  const view=getExtinctionSchematicView(state,item.accent);
  if(view.source==='unbound'||!Object.hasOwn(bracerStyles,view.style))return null;
  const phase=still&&view.phase!=='empty'?'idle':view.phase;
  const progress=phase==='attack'?1-view.activation:view.readyFraction;
  const clock=Number.isFinite(state.t)?Math.max(0,state.t):0;
  const frame=still?0:phase==='idle'||phase==='empty'?Math.floor(clock/10)%8:
    Math.min(7,Math.max(0,Math.floor(progress*8)));
  return {item,view,phase,frame};
}

// Keep the taller silhouette below the line of fire on short screens. If
// the dock leaves less than a readable strip, keep the measured lateral
// clearance instead of shrinking the instrument to a few pixels.
export function bracerPlacement(width,height,state,layout){
  const box=getExtinctionSchematicPlacement(width,height,state,layout);
  if(!box||box.region!=='lateral'||box.y>=height*.52)return box;
  const bottom=box.y+box.h;
  const h=Math.min(box.h,Math.max(52*layout.unitsPerCssPixel,bottom-height*.52));
  const w=h*160/140;
  return {...box,x:box.x+(box.w-w)/2,y:bottom-h,w,h,scale:h/140};
}

export function drawCrossingBracer(c,actor,state,width,height,layout=null) {
  const still=reduced();
  const visual=bracerView(actor,state,still);
  const doc=c.canvas?.ownerDocument;
  if(!visual||!doc?.createElement)return null;
  let placement=bracerPlacement(width,height,state,layout);
  if(!placement)return null;
  const {item,view,phase,frame}=visual;
  const dyes=actor.spritePalette?.colors;
  const key=[item.id,item.rig,actor.spritePalette?.id,dyes?.primaryColor,dyes?.secondaryColor,
    view.style,view.color,phase,frame].join('|');
  const volume=gauntletView.image(doc,visual,actor.spritePalette,state.t,still);
  let image=volume||images.get(key);
  if(!image){
    if(typeof Path2D==='undefined')return null;
    image=doc.createElement('canvas');
    image.width=bracerBox.width;image.height=bracerBox.height;
    const target=image.getContext('2d');
    if(!target||!paintBracer(target,item,actor.spritePalette,view.style,phase,frame,view.color))return null;
    if(images.size>=24)images.delete(images.keys().next().value);
    images.set(key,image);
  }
  placement=wristSeat(width,height,placement,layout);
  if(volume)placement=gauntletPlacement(width,height,placement,layout);
  const {image:arm,docked}=frameWrist(height,placement,layout);
  c.save();
  c.translate(arm.x,arm.y);
  c.scale(arm.scale,arm.scale);
  c.drawImage(image,0,0,160,140);
  c.translate(0,(placement.y-arm.y)/arm.scale);
  if(volume)paintGauntletMeter(c,view,docked);
  else {
    c.fillStyle='#061324';c.fillRect(40,128,80,7);
    c.fillStyle='#375062';c.fillRect(42,130,76,3);
    if(view.phase==='empty'){
      c.fillStyle='#ff936a';
      c.fillRect(42,130,4,3);c.fillRect(114,130,4,3);
    }else if(view.readyFraction>0){
      c.fillStyle=view.color;c.fillRect(42,130,76*view.readyFraction,3);
    }
  }
  c.restore();
  return {placement:arm,view,volume:Boolean(volume)};
}
