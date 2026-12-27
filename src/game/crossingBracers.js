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
  const visual=bracerView(actor,state,reduced());
  const doc=c.canvas?.ownerDocument;
  if(!visual||!doc?.createElement||typeof Path2D==='undefined')return null;
  const placement=bracerPlacement(width,height,state,layout);
  if(!placement)return null;
  const {item,view,phase,frame}=visual;
  const key=[item.id,actor.spritePalette?.id,view.style,view.color,phase,frame].join('|');
  let image=images.get(key);
  if(!image){
    image=doc.createElement('canvas');
    image.width=bracerBox.width;image.height=bracerBox.height;
    const target=image.getContext('2d');
    if(!target||!paintBracer(target,item,actor.spritePalette,view.style,phase,frame,view.color))return null;
    if(images.size>=24)images.delete(images.keys().next().value);
    images.set(key,image);
  }
  c.save();
  c.translate(placement.x,placement.y);
  c.scale(placement.scale,placement.scale);
  c.drawImage(image,0,0,160,140);
  // One strip below the cuff, using the same real readiness as the fallback
  // diagram. Leave exact ammunition to the existing HUD.
  c.fillStyle='#061324';c.fillRect(40,128,80,7);
  c.fillStyle='#375062';c.fillRect(42,130,76,3);
  if(view.phase==='empty'){
    c.fillStyle='#ff936a';
    c.fillRect(42,130,4,3);c.fillRect(114,130,4,3);
  }else if(view.readyFraction>0){
    c.fillStyle=view.color;c.fillRect(42,130,76*view.readyFraction,3);
  }
  c.restore();
  return {placement,view};
}
