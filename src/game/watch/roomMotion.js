import { compassAngle } from './roomSmith.js';
import { watchNeedles } from './round.js';

// One identity pose for each articulated part. Keep a rest copy only for
// these pieces, so the software and GPU paths share geometry and never
// integrate floating-point error across operations.
export function roomJoint(groups,name,make,pivot,shaft,kind='hand',gain=1,shift=0){
  groups.place(name,make,0,0,0);
  const model=groups.items.get(name);
  if(model.poses.length!==1)throw Error('Repeated joint '+name);
  model.motion={pivot,shaft,kind,gain,shift};
  model.rest=model.vertices.slice();
  model.revision=0;
  model.radius+=Math.hypot(...model.centre.map((a,i)=>a-pivot[i]))+2*Math.abs(gain);
  model.centre=pivot;
}

export function jointPose(motion,turns,selected,seen,solved){
  const {kind,shaft,gain,shift}=motion;
  const q=turns[shaft]*compassAngle;
  const alpha=q+shift;
  let roll=0,yaw=0,rise=0;
  if(kind==='hand')roll=q*gain+shift;
  else if(kind==='swing')roll=Math.sin(alpha)*gain;
  else if(kind==='turn')yaw=q*gain+shift;
  else if(kind==='lift')rise=Math.sin(alpha)*gain;
  else if(kind==='index')rise=shaft===selected?gain:0;
  else if(kind==='case')rise=(seen>>shaft)&1?gain:0;
  else if(kind==='medal')rise=solved?gain:0;
  return {roll,yaw,rise};
}

// Rigid, right handed, in local space. The craft viewer shares the
// dial convention (a positive roll turns clockwise looking from +Z).
export function transformJoint(vertices,rest,[a,b,d],{roll,yaw,rise,slide=0},offset=0){
  const c=Math.cos(roll),s=Math.sin(roll),u=Math.cos(yaw),v=Math.sin(yaw);
  for(let i=offset;i<vertices.length;i+=10){
    const x=rest[i]-a,y=rest[i+1]-b,z=rest[i+2]-d;
    const nx=rest[i+3],ny=rest[i+4],nz=rest[i+5];
    const h=c*x+s*y,g=c*nx+s*ny;
    vertices[i]=a+u*h+v*z+slide;
    vertices[i+1]=b+c*y-s*x+rise;
    vertices[i+2]=d+u*z-v*h;
    vertices[i+3]=u*g+v*nz;
    vertices[i+4]=c*ny-s*nx;
    vertices[i+5]=u*nz-v*g;
  }
}

function pivot(model,pose){
  const {roll,yaw,rise}=pose;
  const {last,rest,vertices}=model;
  if(last&&last.roll===roll&&last.yaw===yaw&&last.rise===rise)return false;
  transformJoint(vertices,rest,model.motion.pivot,pose);
  model.last=pose;
  model.revision++;
  return true;
}

export function roomArticulate(scene,turns=watchNeedles(scene.room.post.start),selected=0,seen=0,solved=false){
  let changed=false;
  for(const m of scene.joints){
    const pose=jointPose(m.motion,turns,selected,seen,solved);
    if(pivot(m,pose))changed=true;
  }
  if(changed)scene.revision++;
  return changed;
}
