import {
  advanceExtinctionPlayer,getExtinctionPassage,getExtinctionWalkingRoute,
  hasExtinctionWalkPath,EXTINCTION_PASSAGE_RADIUS
} from '../extinctionArena.js';
import { getExtinctionCircle,tickExtinctionTerrain } from '../extinctionResonance.js';
import { briefingStride,departureWalks } from './footpaths.js';

const tau=2*Math.PI;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
const distance=(s,p)=>Math.hypot(s.px-p.wx,s.py-p.wy);
const point=([wx,wy])=>({wx,wy});
export const walkLimit=45*60;
const scale=65536;
const heading=angle=>Math.round(((angle%tau+tau)%tau)*scale/tau)%scale;
const walks=new WeakMap();

// The frame holds the yaw as well as both movement axes. A seek or lost
// pointer therefore cannot change the yaw of the following replay frames.
export function paceCommand(angle,up,side){
  const pair=(Math.sign(up)+1)*3+Math.sign(side)+1;
  return (heading(angle)*9+pair).toString(36).padStart(4,'0');
}

export function approachLesson(arena,index=0,mode='ready',lang='fr'){
  if(!arena?.universe||!Number.isInteger(index)||index<0||index>=4||
    !['ready','demo','run','review'].includes(mode))return null;
  let paths=walks.get(arena);
  if(!paths){
    paths=departureWalks(arena);
    if(paths.length!==4||paths.some(w=>!w))return null;
    walks.set(arena,paths);
  }
  const route=paths[index],target=index<2?arena.circles[index]:arena.gates[index-2];
  const radius=index<2?target.radius:EXTINCTION_PASSAGE_RADIUS;
  const state={arena,runMode:arena.id,phase:'running',paused:false,lang,px:0,py:0,angle:0,vx:0,vy:0,
    hp:100,maxHp:100,armor:0,jumpHeight:0,jumpVelocity:0,t:0,gateReadyAt:0,skillCooldown:0,scan:0,
    clearedPads:[],loot:[],glitchZones:[],enemies:[],muzzle:0};
  const points=route.steps.map(point);
  return {arena,state,mode,route,target,radius,index,points,leg:1,walked:0,frames:'',result:'',
    assisted:mode==='demo',grade:0,fast:Math.ceil(1.7*route.distance/.146+72)};
}

function closeLesson(l,reason){
  l.result=reason;
  l.state.vx=l.state.vy=0;
  if(reason==='finish'){
    l.grade=1+Number(l.walked<=l.route.distance*1.12)+Number(l.state.t<=l.fast);
  }
}

function arrived(l){
  const {state:s,index:i,target}=l;
  if(i<2)return getExtinctionCircle(s)===target;
  const passage=getExtinctionPassage(s);
  return passage&&passage.to.id!==target.id;
}

export function releaseApproach(l){
  if(l.mode!=='demo'||l.result||l.state.paused)return false;
  l.mode='run';l.assisted=true;
  return true;
}

function advance(l,vx,vy){
  const s=l.state,{px,py}=s;
  s.vx=vx;s.vy=vy;
  advanceExtinctionPlayer(s);
  l.walked+=Math.hypot(px-s.px,py-s.py);
  if(s.jumpHeight||s.jumpVelocity||s.launchPad)return closeLesson(l,'pad');
  if(l.mode==='demo'){
    if(l.leg<l.points.length-1&&distance(s,l.points[l.leg])<.000001)l.leg++;
  }else{
    // Do not jump to the first visible shortcut. Skimming the corner can
    // obscure it again on the very next key stroke and reverse the arrow.
    // Once we reach or pass a bend the guide never targets it again.
    while(l.leg<l.points.length-1){
      const p=l.points[l.leg],from=l.points[l.leg-1],next=l.points[l.leg+1];
      const past=(s.px-p.wx)*(p.wx-from.wx)+(s.py-p.wy)*(p.wy-from.wy)>=0;
      if(distance(s,p)>.24&&!(past&&hasExtinctionWalkPath(s,next.wx,next.wy)&&
        !s.arena.boostPads.some(b=>segmentPad(s,next,b))))break;
      l.leg++;
    }
  }
  if(l.mode==='demo'){
    if(distance(s,l.target)<.000001)closeLesson(l,'shown');
  }else if(arrived(l))closeLesson(l,'finish');
  if(!l.result&&s.t>=walkLimit)closeLesson(l,'time');
}

function demonstrate(l){
  const s=l.state,p=l.points[l.leg],dx=p.wx-s.px,dy=p.wy-s.py;
  const yaw=Math.atan2(dx,dy),delta=wrap(yaw-s.angle);
  if(Math.abs(delta)>.056){
    s.angle=wrap(s.angle+Math.sign(delta)*.056);
    return advance(l,0,0);
  }
  s.angle=yaw;
  const ticks=Math.max(1,Math.ceil(Math.hypot(dx,dy)/briefingStride-1e-8));
  advance(l,dx/ticks,dy/ticks);
}

export function paceStep(l,input={}){
  if(!l||l.result||l.state.paused||l.mode==='ready')return false;
  const s=l.state;
  let frame,n;
  if(l.mode!=='demo'){
    if(l.mode==='review'){
      frame=input.frame;
      if(typeof frame!=='string'||frame.length!==4||!/^[a-z0-9]{4}$/.test(frame))return false;
    }else{
      const move=a=>Number.isFinite(a)?a:0;
      const yaw=s.angle+clamp(move(input.turn),-1,1)*.044+move(input.aim);
      frame=paceCommand(yaw,move(input.up),move(input.side));
    }
    n=parseInt(frame,36);
    if(n>=scale*9||!Number.isInteger(n))return false;
  }
  s.t++;
  const terrain=tickExtinctionTerrain(s);
  if(l.mode==='demo')demonstrate(l);
  else{
    if(!l.assisted)l.frames+=frame;
    s.angle=wrap(Math.floor(n/9)*tau/scale);
    const up=Math.floor((n%9)/3)-1,side=n%3-1;
    const speed=(up&&side?.103:.146)*terrain.speed*(s.sprintUntil>=s.t?1.35:1);
    const x=Math.sin(s.angle)*speed,y=Math.cos(s.angle)*speed;
    advance(l,up*x+side*y,up*y-side*x);
  }
  return true;
}

// Keep the physical corners on the ground, and give the player a way back
// if they wandered behind a barrier. The arrow shows the next clear vertex.
export function approachGuide(l){
  const {state:s,points,leg}=l;
  let path=points.slice(leg);
  if(l.mode==='run'||l.mode==='review'){
    const first=path[0];
    if(!hasExtinctionWalkPath(s,first.wx,first.wy)){
      const back=getExtinctionWalkingRoute(s,first);
      if(back.length)path=[...back,...path.slice(1)];
    }
  }
  const next=path[0];
  const bearing=Math.atan2(next.wx-s.px,next.wy-s.py);
  const delta=wrap(bearing-s.angle);
  return {points:path,color:'#ffd57c',yaw:bearing,delta,reached:!!l.result,
    left:distance(s,l.target),next:distance(s,next)};
}

// Test intersection with the actual launch rectangle, expanded a little
// so a suggested diagonal does not take a corner of a pad.
function segmentPad(s,p,b){
  let a=0,z=1;
  for(const [x,v,lo,hi] of [[s.px,p.wx-s.px,b.x-.12,b.x+b.w+.12],
    [s.py,p.wy-s.py,b.y-.12,b.y+b.h+.12]]){
    if(Math.abs(v)<1e-9){if(x<lo||x>hi)return false;continue;}
    const i=(lo-x)/v,j=(hi-x)/v;
    a=Math.max(a,Math.min(i,j));z=Math.min(z,Math.max(i,j));
    if(a>z)return false;
  }
  return true;
}
