import { riderModel, riderMesh } from './kartRiderModel.js';
import { riderPattern } from './kartRiderProfiles.js';
import { riderMatrix, riderPose } from './kartRiderMotion.js';
import { pilotAction } from './kartPilotArt.js';

// An explicit selection belongs to the whole grid. Automatic fitting is
// reserved for original rivals in the wardrobe mode. It is allowed only
// once their source has loaded, preserving the existing missing-seat rule.
export function gridRider(kart,doc=globalThis.document){
  const spec=kart?.kartSpec;
  if(!riderPattern(spec))return '';
  if(spec.gridSuit==='race')return 'race';
  return kart.ai&&!spec.crossingDriver&&doc?.documentElement?.dataset?.gameGridRivals!=='0'?'rival':'';
}

export function ridingAction(kart,still){
  const id=pilotAction(kart,still);
  if(id===1||id===2)return [id,Math.min(1,Math.abs(kart.steerInput)*1.48)];
  if(id===3||id===4)return [id,Math.min(1,.64+kart.drift*.56)];
  return [id,1];
}

// One buffer, one draw in each pass. The integer part of this opaque
// vertex code selects one of eight rigid transforms, the fraction keeps
// the surface type. Ordinary kart and lighting tags are below 16.
export function riderStream(spec){
  const model=riderModel(spec);
  if(!model)return null;
  const mesh=riderMesh(model,null);
  for(const [index,part] of mesh.parts.entries()){
    for(let i=part.start;i<part.start+part.count;i++)mesh.colors[4*i+3]+=15+index;
  }
  return {mesh,profile:model.profile,palette:new Float32Array(16*mesh.parts.length)};
}

// The driver anchor can change when a body kit is toggled on a paused
// replay frame. Do not retain it in a per-hero mesh or in a game save.
export function steerRider(entry,anchor,kart,still){
  const [id,amount]=ridingAction(kart,still);
  if(entry.action===id&&entry.amount===amount&&entry.anchor===anchor)return entry.palette;
  const pose=riderPose(entry.profile,id,amount);
  for(let i=0;i<pose.length;i++){
    const m=riderMatrix(pose[i],.01);
    for(let k=0;k<3;k++)m[12+k]+=anchor[k];
    entry.palette.set(m,16*i);
  }
  entry.anchor=anchor;
  entry.action=id;
  entry.amount=amount;
  return entry.palette;
}

// Measure in camera space. Two drivers separated by a viaduct or
// occupying different rows of the grid should not look translucent
// merely because their positions overlap on the route's centre line.
export function riderOpacity(vp,player,rival){
  if(!player||!rival||player===rival)return 1;
  const project=([x,y,z])=>{
    y+=7.7;
    const dot=i=>vp[i]*x+vp[4+i]*y+vp[8+i]*z+vp[12+i];
    const w=dot(3);
    return [dot(0)/w,dot(1)/w,w];
  };
  const [x,y,a]=project(player),[u,v,b]=project(rival);
  if(b<1||a-b<1.6)return 1;
  const rx=Math.hypot(vp[0],vp[4],vp[8])*(13/a+5.9/b);
  const ry=Math.hypot(vp[1],vp[5],vp[9])*(13/a+8/b);
  if(!(rx>0&&ry>0))return 1;
  const t=Math.max(0,Math.min(1,(1-Math.hypot((u-x)/rx,(v-y)/ry))/.66));
  return 1-.58*t*t*(3-2*t)*Math.min(1,(a-b-1.6)/13);
}
