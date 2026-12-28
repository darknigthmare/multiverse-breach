import { grip } from './kartRiderSuit.js';

// Centimetres from the real driver anchor. Quaternions are [x,y,z,w].
// The wheel is a fixed pivot. Torso roll and pitch move the shoulders,
// then both elbows are solved without stretching a sleeve or sliding a hand.
export const reach=Object.freeze([35,36]);
const neck=[0,0,-7];
const centre=[0,42,-55];
const dot=(a,b)=>a.reduce((n,x,k)=>n+x*b[k],0);
const shift=(a,b,factor=1)=>a.map((x,i)=>x+b[i]*factor);
const unit=v=>{
  const n=Math.hypot(...v);
  return v.map(t=>t/n);
};
function rotate(x,y,z){
  const a=Math.sin(x*.5),b=Math.sin(y*.5),c=Math.sin(z*.5);
  const u=Math.cos(x*.5),v=Math.cos(y*.5),w=Math.cos(z*.5);
  return [a*v*w-u*b*c,u*b*w+a*v*c,u*v*c-a*b*w,u*v*w+a*b*c];
}

// Column-major rigid transform. The last column alone changes units
// when a model is submitted in metres instead of centimetres.
export function riderMatrix({translation,rotation},factor=1){
  const [x,y,z,w]=rotation;
  return [
    1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),0,
    2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),0,
    2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y),0,
    translation[0]*factor,translation[1]*factor,translation[2]*factor,1
  ];
}
function point(m,[x,y,z]){
  return [0,1,2].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]);
}

function joint(from,to,upper){
  const [x,y,z]=unit(shift(to,from,-1));
  // Transport the local +Y sleeve axis from a downward rest pose
  // (upper arm), or a forward rest pose (forearm). A single rest
  // direction for both would flip the cuff at full steering lock.
  return {translation:from,rotation:unit(upper?[1-y,x,0,z]:[y+z-1,-x,-x,1+y-z])};
}
function elbows(pose,shoulder,hand,side){
  const arm=shift(hand,shoulder,-1);
  const d=Math.hypot(...arm),axis=unit(arm);
  const [a,b]=reach;
  const along=(a*a-b*b+d*d)/(2*d);
  const radius=Math.sqrt(Math.max(0,a*a-along*along));
  const bias=[.37*side,-1,.19];
  const toward=unit(shift(bias,axis,-dot(axis,bias)));
  const elbow=shift(shift(shoulder,axis,along),toward,radius);
  pose.push(joint(shoulder,elbow,true),joint(elbow,hand,false));
}

// steer, roll, pitch, lift, helmet pitch and lateral glance. Indices
// follow pilotActions, including the two drifts and the impact pose.
const frames=[
  [0,0,-.041,0,.009,0],
  [-.52,.092,-.088,0,.022,.23],[.52,-.092,-.088,0,.022,-.23],
  [-1,.205,-.132,1,.04,.48],[1,-.205,-.132,1,.04,-.48],
  [0,0,-.231,0,-.16,0],[0,0,.084,1,.15,0],
  [0,.084,.013,5.2,.11,-.18],[.46,-.149,.057,.7,-.225,.37]
];

export function riderPose(profile,action=0,amount=1){
  const row=frames[action]||frames[0];
  const t=Number.isFinite(amount)?Math.min(1,Math.max(0,amount)):1;
  const [steer,lean,pitch,lift,nod,yaw]=row.map((n,k)=>frames[0][k]+(n-frames[0][k])*t);
  const body={translation:[0,lift,0],rotation:rotate(pitch,0,lean)};
  const torso=riderMatrix(body);
  const head={translation:point(torso,shift(neck,[0,profile.height,0])),rotation:rotate(nod,yaw,lean*.86)};
  // X tilt followed by wheel-local Z. Both hands are bolted to the rim.
  const a=-.192,b=-steer*.371;
  const wheel={translation:[...centre],rotation:[Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),
    Math.cos(a)*Math.sin(b),Math.cos(a)*Math.cos(b)]};
  const aim=riderMatrix(wheel);
  const pose=[body,head,wheel];
  for(const s of [-1,1]){
    const shoulder=point(torso,[s*profile.span/2,profile.height-36,-4]);
    elbows(pose,shoulder,point(aim,grip(s)),s);
  }
  pose.push({translation:[0,0,0],rotation:[0,0,0,1]});
  return pose;
}
