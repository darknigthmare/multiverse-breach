import { launchSignal,launchLate,launchEarly,startTime } from './kartLaunch.js';
import { EngineRace } from '../engineRace.js';
import { makePassages } from './kartPassages.js';
import { KART_MODEL_SCALE } from './kartModel.js';

export const lessonTick=1/60;
const limit=12*60;
const wrap=(n,len)=>(n%len+len)%len;
const along=(track,segment,x,y)=>{
  const {cumulative}=track.pathMetrics,a=track.waypoints[segment];
  return cumulative[segment]+Math.hypot(a.x-x,a.y-y);
};
function pointAt(track,distance,shift=0){
  const {cumulative,segmentLengths,totalLength}=track.pathMetrics;
  const n=wrap(distance,totalLength);
  const index=cumulative.findLastIndex(d=>d<=n);
  const a=track.waypoints[index],b=track.waypoints[(index+1)%cumulative.length];
  const tx=(b.x-a.x)/segmentLengths[index],tz=(b.y-a.y)/segmentLengths[index];
  const offset=n-cumulative[index];
  return {x:a.x+tx*offset-tz*shift,y:a.y+tz*offset+tx*shift,
    index,angle:Math.atan2(tz,tx),tx,tz};
}

// Select a straight stretch before the actual centre mark. Measure along the
// connected path, not through a hairpin. Never seed the kart past a target.
export function schoolCourse(track,target){
  if(target===2)return {start:pointAt(track,0),gates:[],distance:[],entry:0};
  const goal=makePassages(track)?.gates[target];
  if(!goal)return null;
  const {totalLength,segmentLengths,cumulative}=track.pathMetrics;
  const finish=along(track,goal.index,goal.x,goal.y);
  let choice=null;
  for(let behind=188;behind<=368;behind+=6){
    const pre=pointAt(track,finish-behind);
    const offset=wrap(finish-behind,totalLength)-cumulative[pre.index];
    const clearance=Math.min(offset,segmentLengths[pre.index]-offset);
    const cost=Math.min(88,clearance)-Math.abs(behind-264)*.16;
    if(!choice||cost>choice.cost)choice={cost,behind};
  }
  const {behind}=choice;
  const entry=finish-behind;
  // Start on the outside of the bend, then aim back towards the centre.
  const approach=pointAt(track,entry);
  const bend=approach.tx*goal.tz-approach.tz*goal.tx;
  const side=Math.abs(bend)<.04?(target?1:-1):-Math.sign(bend);
  const first={...pointAt(track,entry,side*track.roadWidth*.25),
    radius:track.roadWidth*.16,id:0,side,name:side===1?['Droite','Right']:['Gauche','Left']};
  const lead=260;
  return {start:pointAt(track,entry-lead),gates:[first,{...goal,id:1,side:0}],
    distance:[lead,lead+behind],entry:entry-lead};
}

export class KartLesson{
  constructor(id,spec,target=0){
    this.engine=new EngineRace(960,540,undefined,id,{},null,spec,{practice:true});
    this.initial={...this.engine.player};
    this.restart(target);
  }
  restart(target=this.target){
    const e=this.engine;
    const plan=schoolCourse(e.track,target);
    if(!plan)throw Error('Missing kart practice section');
    this.plan=plan;
    this.target=target;
    const {x,y,index,angle}=plan.start;
    const player=e.player={...this.initial,x,y,angle};
    e.reanchorKartRoute(player,{segment:index});
    e.passages={gates:plan.gates,seen:0,hits:0,lap:0,sum:0,best:0,bestLap:0,notice:null};
    e.launchLesson=target===2;
    e.countdown=e.launchLesson?startTime:0;
    e.launchHeld=false;e.startBoostWindow=false;
    e.message='';e.messageTimer=0;
    e.time=0;e.raceState=e.launchLesson?'countdown':'running';
    this.pressedAt=null;this.releaseReason='';
    e.particles=[];e.setInput({});
    this.phase='ready';
    this.distance=0;this.samples=[];this.marks=[];this.score=0;this.reason='';
    this.record();
  }
  start(){if(this.phase==='ready'||this.phase==='pause')this.phase='drive';}
  pause(){
    if(this.phase==='drive')this.phase='pause';
  }
  launch(keys){
    const e=this.engine;
    e.setInput({up:!!keys.up,throttle:keys.throttle,down:!!keys.down});
    const {manualAccel,brake}=e.getPlayerInput();
    if(manualAccel&&!e.launchHeld){
      this.pressedAt=e.countdown;
      this.releaseReason=e.countdown>=launchEarly?'early':e.countdown<=launchLate?'late':'';
    }
    if(e.startBoostWindow&&!manualAccel)this.releaseReason='released';
    if(brake&&manualAccel)this.releaseReason='brake';
    e.advanceStartClock(lessonTick);
    this.record();
    if(e.countdown===0){
      this.phase='result';
      this.reason=e.startBoostWindow?'launch':this.releaseReason||'idle';
      if(e.startBoostWindow){
        const half=(launchEarly-launchLate)/2;
        const margin=Math.abs(this.pressedAt-(launchEarly+launchLate)/2);
        this.score=Math.max(1,Math.round(100*(1-margin/half)));
      }
    }
  }
  step(keys={}){
    if(this.phase!=='drive')return;
    if(this.target===2)return this.launch(keys);
    const e=this.engine,p=e.player;
    const before=p.routeProgress;
    const len=e.track.pathMetrics.totalLength;
    e.setInput({...keys,autoAccel:true});
    e.time+=lessonTick;
    e.updateKart(p,lessonTick);
    e.updateParticles(lessonTick);
    this.distance+=(wrap(p.routeProgress-before+.5,1)-.5)*len;
    const shot=e.passages.notice;
    if(shot&&shot.gate.id===this.marks.length)this.marks.push(shot);
    this.record();
    const last=this.marks.at(-1);
    if(last&&!last.hit)this.reason='wide';
    else if(this.marks.length===2){
      this.reason='clear';
      this.score=Math.round((this.marks[0].score+this.marks[1].score)*.5);
    }else if(this.samples.length>limit)this.reason='timeout';
    else if(this.distance<-68||this.distance>this.plan.distance[this.marks.length]+40)this.reason='missed';
    if(this.reason)this.phase='result';
  }
  record(){
    const e=this.engine;
    // Keep references only to immutable geometry. The anchor changes when
    // steering, so take a copy even if two samples share the same position.
    const {x,y,angle,speed,drift,driftCharge,steerInput,brakeInput,spin,air,boost,routeProgress,routeSegment,_roadAnchor}=e.player;
    this.samples.push({x,y,angle,speed,drift,driftCharge,steerInput,brakeInput,spin,air,boost,routeProgress,routeSegment,
      _roadAnchor:{..._roadAnchor},seen:e.passages.seen,keys:{...e.keys},distance:this.distance,
      time:e.time,countdown:e.countdown,launchHeld:e.launchHeld,startBoostWindow:e.startBoostWindow,pressedAt:this.pressedAt});
  }
  stateAt(frame){
    const sample=this.samples[frame];
    if(!sample||this.phase!=='result')return this.engine;
    const e=this.engine;
    // Render a historical view without touching the actual run or its input.
    return Object.assign(Object.create(e),{
      time:sample.time,player:{...this.initial,...sample},keys:sample.keys,
      countdown:sample.countdown,launchHeld:sample.launchHeld,startBoostWindow:sample.startBoostWindow,
      passages:{...e.passages,seen:sample.seen},particles:[]
    });
  }
  cue(frame=this.samples.length-1){
    const s=this.samples[frame]||this.samples.at(-1),id=s.seen&1?1:0;
    if(this.target===2)return {
      id:0,time:s.countdown,signal:launchSignal({...s,launchLesson:true}),held:s.launchHeld,
      pressedAt:s.pressedAt,speed:Math.abs(s.speed)*3.6/KART_MODEL_SCALE
    };
    const site=this.plan.gates[id];
    const distance=Math.max(0,this.plan.distance[id]-s.distance);
    const across=(s.y-site.y)*site.tx-(s.x-site.x)*site.tz;
    return {id,distance:distance/KART_MODEL_SCALE,side:site.side,
      error:site.index===s.routeSegment?across/KART_MODEL_SCALE:null,
      speed:Math.abs(s.speed)*3.6/KART_MODEL_SCALE};
  }
  dispose(){this.samples.length=0;this.engine.dispose();}
}
