import { transformJoint } from './roomMotion.js';

// One cycle, independent of render rate. Snap a completed revolution back
// to the exact resting vertices, including normals, for a seamless strip.
export function craftPose({kind,gain},time){
  const t=time-Math.floor(time),wave=Math.sin(2*Math.PI*t)*gain;
  return {roll:kind==='roll'?gain*t:kind==='swing'?wave:0,
    yaw:kind==='yaw'?gain*t:0,slide:kind==='slide'?wave:0,rise:kind==='rise'?wave:0};
}

// Never overwrite the room's instance. One buffer suffices for the object
// on the turntable. Only the working part needs a transform each frame.
export function studyCraft(model){
  const {action,cuts}=model.craft;
  const {vertices}=model;
  const [a,b,d]=action.pivot;
  const travel=action.kind==='slide'||action.kind==='rise'?action.gain:0;
  let reach=0;
  for(let i=cuts[3]*10;i<vertices.length;i+=10){
    reach=Math.max(reach,Math.hypot(vertices[i]-a,vertices[i+1]-b,vertices[i+2]-d));
  }
  const [x,y,z]=model.centre;
  const radius=Math.max(model.radius,reach+travel+Math.hypot(a-x,b-y,d-z));
  return {...model,rest:vertices,vertices:vertices.slice(),revision:0,phase:0,radius};
}

export function animateCraft(study,time){
  const phase=time-Math.floor(time);
  if(study.phase===phase)return false;
  const {action,cuts}=study.craft,offset=cuts[3]*10;
  if(phase===0)study.vertices.set(study.rest.subarray(offset),offset);
  else transformJoint(study.vertices,study.rest,action.pivot,craftPose(action,phase),offset);
  study.phase=phase;
  study.revision++;
  return true;
}
