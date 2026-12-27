import { serviceScore,tramLine } from './mosaicLaneTransit.js';
import { laneWorks } from './mosaicLanesStories.js';
import { traversePlan } from './mosaicTraverse.js';
import { ridgeTarget } from './mosaicRidges.js';
import { laneRecord, lanesFor, transactLane } from './mosaicLanes.js';
import { courtStep, previousCourtPlan } from './mosaicArcadesCourt.js';
import { districtRoute } from './districtRpgSites.js';
import { getUniverseHubId } from './mosaicHubId.js';
import { interiorFor } from './mosaicInterior.js';
import { worksiteFor } from './mosaicWorksites.js';

import { arcWidth, arcHeight, arcX, arcY, delta, stepsBetween, tileAt } from './mosaicArcadesGrid.js';
import { stationFloor, stationGoal, stationContact, stationStep, dutyAt } from './mosaicArcadesStation.js';

// A walkable street between the two workshop doors. Parcels, change and
// glass tokens live only for one crossing. Saving stores input, never a
// claimed payout or an arbitrary position in the main city.
export { arcWidth, arcHeight, arcX, arcY, tileAt };
const cache=new WeakMap();
export const arcLimit=480;
export function arcadePlan(room){
  if(cache.has(room))return cache.get(room);
  const gates=[worksiteFor(room,0),worksiteFor(room,1)];
  const [name,biome,palette,places,course]=districtRoute(room.world);
  let seed=gates[0].seed^gates[1].seed;
  for(const [x,y] of course)seed=(Math.imul(seed,157)+x*37+y*41)>>>0;
  const stamp=seed;
  function choose(n){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed*n/4294967296);
  }
  const tiles=Array(arcWidth*arcHeight).fill('.');
  const grid=(x,y,w,h,kind)=>{
    for(let i=0;i<w;i++)for(let j=0;j<h;j++)tiles[tileAt(x+i,y+j)]=kind;
  };
  grid(0,0,43,1,'#');grid(0,18,43,1,'#');grid(0,0,1,19,'#');grid(42,0,1,19,'#');
  const end=[tileAt(1,5+choose(9)),tileAt(41,5+choose(9))];
  const tracks=[],bridges=new Map();
  for(const x of [14,28]){
    const [u,v]=course[tracks.length+1];
    const y=[2+(u+choose(6))%6,11+(v+choose(6))%6],shift=choose(8);
    grid(x,1,1,17,'~');
    for(let i=0;i<2;i++){
      const p=tileAt(x,y[i]);
      tiles[p]='=';
      bridges.set(p,(shift+4*i)%8);
    }
    tracks.push({x,y,shift});
  }
  const shops=[],tokens=[];
  for(const [k,[fr,en,u,v]] of places.entries()){
    const x=7+14*k,y=5+(Math.round(v/110)+choose(5))%9;
    const west=choose(5)-2,east=(west+3+choose(2)+2)%5-2;
    grid(x-4,y-3,9,7,'#');
    grid(x-3,y-2,7,5,'i');
    const door=[tileAt(x-4,y+west),tileAt(x+4,y+east)];
    for(const p of door)tiles[p]='+';
    const offset=(Math.round(u)+choose(3))%3-1;
    const till=tileAt(x+offset,y);
    // Keep an unbroken centre aisle between the two doors and the till.
    for(const side of [-1,1]){
      const shelf=choose(3);
      grid(x-2+shelf,y+side*2,3,1,'s');
      if(choose(2))grid(x+side*2,y+side,1,1,'s');
    }
    shops.push({x,y,till,door,k,label:[fr,en],roof:choose(6)});
    const north=y>9 || (y===9 && choose(2));
    const border=north?2:16;
    tokens.push(tileAt(x-3+choose(7),border));
    // Public gardens leave an accessible loop even on the narrow side.
    const inset=choose(4);
    grid(x-4+inset,north?3:15,2+choose(3),1,'g');
    if(y>=8 && y<=10)grid(x-3+choose(5),north?16:2,2,1,'g');
    for(const dx of [-5,5]){
      const top=1+choose(3);
      grid(x+dx,top,1,1+choose(2),'t');
      grid(x+dx,16-choose(3),1,1+choose(2),'t');
      tiles[door[dx<0?0:1]+Math.sign(dx)]='.';
    }
    // A strip behind the shop can be enclosed by both lamp posts.
    // In that case the rooftop garden fills the inaccessible space.
    if(y===5 || y===6 || y===12 || y===13){
      const rows=y<9?y-4:14-y,back=y<9?1:18-rows;
      const enclosed=dy=>tiles[tileAt(x-5,back+dy)]==='t' && tiles[tileAt(x+5,back+dy)]==='t';
      if(enclosed(0)&&enclosed(rows-1))grid(x-4,back,9,rows,'g');
    }
  }
  const plan={name,biome,palette,tiles,shops,tracks,bridges,tokens,end,gates,stamp,room};
  cache.set(room,plan);
  return plan;
}

// A second floor shares physical stair coordinates with all three shops.
// Each pair of terraces has a direct swinging bridge over the rails and
// an all-weather path round the eaves. Movement is deterministic by turn.
const elevations=new WeakMap();
export function arcadeRoofs(plan){
  if(elevations.has(plan))return elevations.get(plan);
  const tiles=Array(arcWidth*arcHeight).fill(null),stairs=[],walkers=[],gusts=new Map();
  const decks=plan.shops.map(({x,y,roof,k})=>{
    const seed=(plan.stamp>>>(k*6))&63;
    const top=2+seed%3,bottom=2+(seed>>2)%3;
    for(let i=-4;i<=4;i++)for(let j=-top;j<=bottom;j++){
      if(Math.abs(i)===4 && Math.abs(j)>1+(roof+(i<0?1:0))%2)continue;
      if(Math.abs(i)===3 && Math.abs(j)>2 && roof%2)continue;
      tiles[tileAt(x+i,y+j)]='.';
    }
    const lift=tileAt(x-3,y),back=tileAt(x+3,y);
    stairs.push(lift,back);
    tiles[lift]=tiles[back]='H';
    const route=[];
    for(const [a,b] of [[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[2,0],[2,1],[1,1],[0,1],[-1,1],[-2,1],[-2,0]]){
      route.push(tileAt(x+a,y+b));
    }
    walkers.push({k,route,offset:seed%12,speed:2+roof%2,direction:seed%2?1:-1});
    return {x,y,roof,top,bottom};
  });
  for(const [i,{x,shift}] of plan.tracks.entries()){
    const a=decks[i],b=decks[i+1];
    const side=(a.roof+shift)%2?1:-1;
    const draw=(y,key)=>{
      for(let j=x-2;j<=x+2;j++)tiles[tileAt(j,y)]=key;
    };
    const branch=(start,end,col)=>{
      for(let j=Math.min(start,end);j<=Math.max(start,end);j++)tiles[tileAt(col,j)]='+';
    };
    // Two access spines meet on opposite sides of a different level track.
    const short=Math.round((a.y+b.y)/2);
    const long=side===1?Math.max(a.y,b.y)+2+shift%3:Math.min(a.y,b.y)-2-shift%3;
    draw(short,'+');draw(long,'+');
    branch(a.y,short,x-2);branch(b.y,short,x+2);
    branch(a.y,long,x-2);branch(b.y,long,x+2);
    const span=tileAt(x,short);
    tiles[span]='=';
    gusts.set(span,shift);
  }
  const beacon=tileAt(decks[1].x,decks[1].y);
  const roof={tiles,stairs,walkers,gusts,beacon,decks};
  elevations.set(plan,roof);
  return roof;
}
export function residentAt(walker,turn){
  const n=walker.route.length;
  return walker.route[(walker.offset+walker.direction*Math.floor(turn/walker.speed)%n+n)%n];
}
const nearestStairs=new WeakMap();
export function nextStair(plan,s){
  const cached=nearestStairs.get(s);
  if(cached?.plan===plan)return cached.target;
  const stairs=arcadeRoofs(plan).stairs;
  // Stay within the same shop if inside. Walls and shelving matter more
  // than the absolute distance to a neighbouring staircase.
  let best=Infinity,target;
  for(const p of stairs){
    const dist=stepsBetween(p,s.at);
    if(dist>=best)continue;
    const path=arcadePath(plan,s.at,p,s.high);
    if(path!=null && path.length<best){best=path.length;target=p;}
  }
  nearestStairs.set(s,{plan,target});
  return target;
}
export function roofResident(plan,s){
  const list=arcadeRoofs(plan).walkers;
  let target=null,dist=Infinity;
  for(const walker of list){
    if(s.lights & (1<<walker.k))continue;
    const d=stepsBetween(s.at,residentAt(walker,s.turn));
    if(d<dist){dist=d;target=walker;}
  }
  return target;
}
export function roofCalmIn(plan,s){
  // The beacon stays lit for two turns in every six.
  const beat=(plan.stamp+s.turn)%6;
  return beat<2?0:6-beat;
}
export function roofOpen(plan,p,s){
  const shift=arcadeRoofs(plan).gusts.get(p);
  return shift===undefined || s.beam || (s.turn+shift)%8<5;
}
export const arcadeOpen=(plan,p,turn)=>!plan.bridges.has(p) || (turn+plan.bridges.get(p))%8<5;
export const arcadeFloor=(plan,p,high=false)=>high?!!arcadeRoofs(plan).tiles[p]:'.i+='.includes(plan.tiles[p]);
export const enterArcade=(plan,wing)=>({wing,turn:0,at:plan.end[wing],sold:0,glass:0,high:false,lights:0,beam:false});
export function arcadeGoal(plan,s){
  if(s.level)return stationGoal(plan,s).at;
  if(!s.high)return s.sold===3?plan.end[1-s.wing]:plan.shops[s.wing?2-s.sold:s.sold].till;
  if(s.beam)return nextStair(plan,s);
  const walker=roofResident(plan,s);
  return walker?residentAt(walker,s.turn):arcadeRoofs(plan).beacon;
}
export const atArcadeExit=(plan,s)=>!s.court && !s.level && !s.high && s.sold===3 && s.at===plan.end[1-s.wing];
export const atArcadeGoal=(plan,s)=>s.level?stationContact(plan,s):stepsBetween(arcadeGoal(plan,s),s.at)<=(s.high && s.lights!==7?1:0);

export function arcadeStep(plan,s,key){
  if(s.turn>=arcLimit)return s;
  if(s.court || key==='B')return courtStep(plan,s,key);
  if(s.level || key==='N')return stationStep(plan,s,key);
  if(key==='H'){
    if(!arcadeRoofs(plan).stairs.includes(s.at))return s;
    return {...s,turn:s.turn+1,high:!s.high};
  }
  if(key==='E'){
    if(s.high){
      if(s.beam || !atArcadeGoal(plan,s))return s;
      const walker=roofResident(plan,s);
      if(walker)return {...s,turn:s.turn+1,lights:s.lights|(1<<walker.k)};
      if(roofCalmIn(plan,s)!==0)return s;
      return {...s,turn:s.turn+1,beam:true};
    }
    if(s.sold===3 || s.at!==arcadeGoal(plan,s))return s;
    return {...s,turn:s.turn+1,sold:s.sold+1};
  }
  if(key==='W')return {...s,turn:s.turn+1};
  if(!Object.hasOwn(delta,key))return s;
  const next=s.at+delta[key];
  if(!arcadeFloor(plan,next,s.high))return s;
  if(s.high){
    if(!roofOpen(plan,next,s))return s;
    return {...s,turn:s.turn+1,at:next};
  }
  if(!arcadeOpen(plan,next,s.turn))return s;
  const token=plan.tokens.indexOf(next);
  return {...s,at:next,turn:s.turn+1,glass:token<0?s.glass:s.glass|(1<<token)};
}

// A tap chooses a path through visible floor. A blocked crossing stops
// movement. Only an explicit wait or a detour advances the clock.
export function arcadePath(plan,from,target,high=false,level=null){
  const floor=p=>level?stationFloor(plan,level,p):arcadeFloor(plan,p,high);
  if(!Number.isInteger(target) || !floor(target))return null;
  if(from===target)return '';
  const seen=new Set([from]),queue=[[from,'']];
  for(const [p,steps] of queue)for(const key of ['L','R','U','D']){
    const q=p+delta[key];
    if(seen.has(q)||!floor(q))continue;
    if(q===target)return steps+key;
    queue.push([q,steps+key]);
    seen.add(q);
  }
  return null;
}

// Plan to meet a moving resident at the nearest reachable point on their
// patrol. The player can interrupt this walk just as they can downstairs.
export function residentPath(plan,s){
  const walker=s.level?stationGoal(plan,s).worker:roofResident(plan,s);
  if(!walker)return null;
  const position=t=>s.level?dutyAt(walker,t).at:residentAt(walker,t);
  const floor=p=>s.level?stationFloor(plan,s.level,p):arcadeFloor(plan,p,true);
  const seen=new Set([s.at]),queue=[[s.at,'']];
  for(const [p,steps] of queue){
    if(stepsBetween(p,position(s.turn+steps.length))<=1)return steps;
    for(const key of ['L','R','U','D']){
      const q=p+delta[key];
      if(seen.has(q)||!floor(q))continue;
      queue.push([q,steps+key]);
      seen.add(q);
    }
  }
  return null;
}

function replay(plan,wing,moves){
  if(typeof moves!=='string' || moves.length>arcLimit)return null;
  let s=enterArcade(plan,wing);
  for(const key of moves){
    const next=arcadeStep(plan,s,key);
    if(next===s)return null;
    s=next;
  }
  return atArcadeExit(plan,s)?s:null;
}
export function laneSummary(progress,id,room,lang) {
  const title=(laneWorks[room.world]?.[3] || districtRoute(room.world)[0])[lang==='fr'?0:1];
  const entry=progress?.cityLanes?.[id];
  const record=entry && laneRecord(lanesFor(arcadePlan(room)),entry);
  const plan=record?.service && lanesFor(arcadePlan(room));
  const service=plan && serviceScore(plan,record.service);
  return {title,count:record?.runs.length || 0,parked:Boolean(record?.parked),
    ...(service?{service,optimal:service===tramLine(plan).target}:{}),
    ...(record?.done===3&&traversePlan(room.world)?{post:true}:{}),
    ...(record?.traverse?{traverse:record.traverse.ticks,perfectLanding:record.traverse.perfect===7}:{}),
    ...(record?.back?{back:record.back.ticks,perfectReturn:record.back.perfect===7}:{}),
    ...(record?.hike?.walk?{hiking:true}:{}),
    ...(record?.hike?.best?{hike:record.hike.best.length,shortest:record.hike.best.length===ridgeTarget(room.world)}:{}),
    observed:record?.observations?.length||0};
}

export function arcadeRecord(progress,id,room,wing){
  const entry=progress?.cityArcades?.[id]?.[wing];
  if(!room || ![0,1].includes(wing) || entry?.world!==room.world ||
    (id!==room.world && id!==getUniverseHubId(room.world)))return null;
  const plan=arcadePlan(room);
  // A new street crossing must play on today's floor. Only the reader can
  // consult a former floor, and each record may have been set independently.
  const verified=new Map();
  function stored(moves){
    if(verified.has(moves))return verified.get(moves);
    let result=replay(plan,wing,moves);
    if(!result && typeof moves==='string' && moves.length<=arcLimit && moves.includes('B')){
      const former=previousCourtPlan(plan);
      if(former)result=replay(former,wing,moves);
    }
    verified.set(moves,result);
    return result;
  }
  const s=stored(entry.best);
  if(!s)return null;
  const extra=entry.gold && stored(entry.gold);
  const light=entry.beacon && stored(entry.beacon);
  const favor=entry.favor && stored(entry.favor);
  const overture=entry.overture && stored(entry.overture);
  const drive=entry.scenic && stored(entry.scenic);
  const repair=entry.station && stored(entry.station);
  return {best:s.turn,gold:extra?.glass===7?extra.turn:0,beacon:light?.beam?light.turn:0,
    ...(favor?.favor===4?{favor:favor.turn}:{}),
    ...(overture?.overture?{overture:overture.turn}:{}),station:repair?.repaired?repair.turn:0,...(drive?.scenic && drive.repaired?{scenic:drive.turn}:{})};
}

export function transactArcade(progress,id,room,wing,command){
  if(!room || ![0,1].includes(wing) || command?.world!==room.world || wing!==command.wing ||
    (id!==room.world && id!==getUniverseHubId(room.world)))return null;
  const {world}=room;
  if (command.type==='restoreLane' || command.type==='parkLane' || command.type==='observeLane' || command.type==='operateLane' || command.type==='hikeLane' || command.type==='traverseLane') {
    return transactLane(progress,id,arcadePlan(room),command);
  }
  const record=arcadeRecord(progress,id,room,wing);
  const slot=progress.cityOutfit?.pennant;
  const outfit=pennant=>({...progress.cityOutfit,pennant});
  if(command.type==='wearPennant'){
    if(!record)return null;
    const same=slot?.id===id && slot.wing===wing;
    return {...progress,cityOutfit:outfit(same?null:{id,wing})};
  }
  if(command.type!=='crossArcade')return null;
  const s=replay(arcadePlan(room),wing,command.moves);
  if(!s)return null;
  const old=progress.cityArcades?.[id]?.[wing];
  const entry={world,best:record && record.best<=s.turn?old.best:command.moves};
  if(record?.favor)entry.favor=old.favor;
  if(s.favor===4 && (!record?.favor || s.turn<record.favor))entry.favor=command.moves;
  if(record?.overture)entry.overture=old.overture;
  if(s.overture && (!record?.overture || s.turn<record.overture))entry.overture=command.moves;
  if(record?.scenic)entry.scenic=old.scenic;
  if(s.scenic && s.repaired && (!record?.scenic || s.turn<record.scenic))entry.scenic=command.moves;
  if(record?.station)entry.station=old.station;
  if(s.repaired && (!record?.station || s.turn<record.station))entry.station=command.moves;
  if(record?.beacon)entry.beacon=old.beacon;
  if(s.beam && (!record?.beacon || s.turn<record.beacon))entry.beacon=command.moves;
  if(record?.gold)entry.gold=old.gold;
  if(s.glass===7 && (!record?.gold || s.turn<record.gold))entry.gold=command.moves;
  return {...progress,cityOutfit:slot===undefined?outfit({id,wing}):progress.cityOutfit,
    cityArcades:{...progress.cityArcades,[id]:{...progress.cityArcades?.[id],[wing]:entry}}};
}

export function equippedPennant(progress){
  const slot=progress?.cityOutfit?.pennant;
  if(typeof slot?.id!=='string' || ![0,1].includes(slot.wing))return null;
  const room=interiorFor(progress.cityArcades?.[slot.id]?.[slot.wing]?.world);
  const record=arcadeRecord(progress,slot.id,room,slot.wing);
  return record?{room,wing:slot.wing,gold:!!record.gold,beacon:!!record.beacon,scenic:!!record.scenic,overture:!!record.overture,favor:!!record.favor}:null;
}
