import { EngineRace } from '../engineRace.js';
import { KART_MODEL_SCALE } from './kartModel.js';
import { raceQuarter } from './kartQuarter.js';
import { balconyCrossing,balconyGates,balconySteering } from './balconyGates.js';

export const balconyLimit=45*60;
const tick=1/60;

// A to X encode three lines and the pedals. Replays record inputs, never
// transforms, hit flags or scores. All drivers use the same practice engine.
function command({lane=0,brake,gas,drift}){
  const n=1+Math.sign(Number(lane)||0)+3*!!brake+6*!!gas+12*!!drift;
  return String.fromCharCode(65+n);
}

export class BalconyLap{
  constructor(id,spec,{buildings=true}={}){
    const engine=new EngineRace(960,540,undefined,id,{},spec?.livery??null,spec,{practice:true});
    const quarter=raceQuarter(engine.track);
    this.gates=balconyGates(engine.track,quarter?.sites);
    if(engine.track.id!==id||this.gates.length!==9){
      engine.dispose();
      throw Error('A nine-sector course is required');
    }
    this.engine=engine;
    this.length=engine.track.pathMetrics.totalLength;
    engine.getLaneSteering=balconySteering;
    if(buildings)engine.track.environment={...engine.track.environment,quarter};
    this.restart();
  }

  restart(){
    const e=this.engine;
    // Practice has no mutable pads, pickups, hazards or opponents. Keep
    // this lap's scenery and camera panorama on the grid, across retries
    // and during playback. A new track identity would re-upload every lot.
    if(this.phase){
      const {track,panorama2D}=e;
      e.reset();
      e.track=track;e.panorama2D=panorama2D;
    }
    e.raceState='running';
    e.countdown=0;
    e.player.maxSpeed=this.length/23;
    e.reanchorKartRoute(e.player,{segment:0});
    e.setInput({});
    this.ghost=null;
    this.tape='';
    this.marks=[];
    this.hits=0;
    this.points=0;
    this.phase='ready';
    this.pedals={steer:0,up:false,down:false,space:false};
  }

  get target(){return this.gates[this.marks.length];}
  get frames(){return this.tape.length;}
  get metres(){
    const p=this.engine.player;
    const distance=(this.target?.d??this.length)-p.routeProgress*this.length;
    return p.lap?0:Math.ceil(Math.max(0,distance)/KART_MODEL_SCALE);
  }
  get score(){
    return {hits:this.hits,points:this.points,frames:this.frames,
      splits:this.marks.map(m=>m.frame),tape:this.tape};
  }

  start(){if(this.phase==='ready'||this.phase==='pause')this.phase='drive';}
  pause(){if(this.phase==='drive')this.phase='pause';}

  record(crossing){
    const points=crossing?.points||0;
    this.marks.push({frame:this.frames,points,deviation:crossing?.deviation??null});
    if(points)this.hits++;
    this.points+=points;
  }

  step(keys={}){
    if(this.phase!=='drive')return;
    const action=typeof keys==='string'?keys:command(keys);
    if(action.length!==1||!/^[A-X]$/.test(action))throw Error('Invalid kart input');
    this.tape+=action;
    const code=action.charCodeAt(0)-65;
    const pedals=Math.floor(code/3);
    const e=this.engine,p=e.player,gate=this.target;
    this.pedals={steer:code%3-1,up:!!(pedals&2),down:!!(pedals&1),space:!!(pedals&4)};
    e.setInput({...this.pedals,autoAccel:true,laneAssist:true});
    const from={x:p.x,y:p.y};
    const progress=p.routeProgress*this.length;
    // Cruising speed leaves room for lane changes. Taking the fast line
    // and releasing a charged drift can shave time off a clean delivery.
    p.maxSpeed=this.length/(this.pedals.up?14:23);
    e.time=this.frames*tick;
    e.updateKart(p,tick);
    e.updateParticles(tick);
    if(gate){
      const cross=balconyCrossing(gate,from,p,progress);
      if(cross||p.routeProgress*this.length>gate.d+65)this.record(cross);
    }
    if(p.lap>0){
      while(this.target)this.record(null);
      this.phase='finish';
    }else if(this.frames>=balconyLimit)this.phase='timeout';
  }

  // The school renderer already projects world-space gate markers. Expose
  // only the next target while painting. Do not mix the ordinary bridge
  // and tunnel score into simulation, even when the renderer throws.
  draw(paint){
    const e=this.engine;
    const old=e.passages,previous=e.trial;
    if(this.ghost)e.trial={started:0,markers:[],ghost:this.ghost};
    e.passages=this.target?{gates:[this.target],seen:0}:null;
    try{return paint(e);}
    finally{e.passages=old;e.trial=previous;}
  }

  dispose(){this.engine.dispose();}
}
