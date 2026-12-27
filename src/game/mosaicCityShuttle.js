import { getUniverseHubId } from './mosaicHubId.js';
import { interiorFor } from './mosaicInterior.js';
import { arcadePlan } from './mosaicArcades.js';
import { lanesFor, laneRecord } from './mosaicLanes.js';
import { tramLine, serviceScore } from './mosaicLaneTransit.js';
import { transitStory } from './mosaicLaneTransitStories.js';
import { advanceMosaicPlayer, planMosaicPath, findMosaicWalkablePosition, getMosaicNavigationObstacles } from './mosaicCityRuntime.js';

// The district uses the vehicle of the player's working line. Keep the
// side street's service record and this no-score sightseeing trip separate.
const stop=(code,p)=>({code,x:p.x,y:p.y,fr:p.fr,en:p.en});
const home={x:820,y:760};
export function streetStops(district,layout){
  const sites=layout.sites||[],walk=layout.promenades||[];
  if(sites.length!==2||walk.length!==3)return [];
  return [
    ...sites.map(p=>stop(p.label,p)),
    ...walk.map(p=>stop('P'+p.number,p)),
    stop('D',{...(district.spawn||home),fr:'Départ du quartier',en:'District entrance'})
  ];
}

export function districtShuttle(district,layout,progress){
  const {universe:world,id}=district;
  const entry=progress?.cityLanes?.[id];
  if(!world||!entry||id!==getUniverseHubId(world)||entry.world!==world)return null;
  const room=interiorFor(world);
  if(!room)return null;
  const plan=lanesFor(arcadePlan(room),entry);
  const record=laneRecord(plan,entry);
  if(!record.done)return null;
  const length=record.service && serviceScore(plan,record.service);
  const stops=streetStops(district,layout);
  const open=!!length && stops.length===6;
  return {id,plan,record,stops,open,story:transitStory(plan),
    optimal:open&&length===tramLine(plan).target};
}

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const running=state=>!!(state.flowRun||state.relayRun||state.trialRun);
const pressed=keys=>Object.values(keys||{}).some(Boolean);
const ready=(line,state,district)=>line?.open && line.id===district.id && !running(state);

function depart(state,ride,district){
  const station=ride.stops[ride.index];
  const obstacles=getMosaicNavigationObstacles({...state,pendingInteraction:null});
  const target=findMosaicWalkablePosition(station,district,obstacles);
  if(!target||dist(station,target)>64)return false;
  const points=planMosaicPath(state.player,target,district,obstacles);
  if(!points.length && dist(target,state.player)>2)return false;
  ride.station=station;
  ride.stride=0;
  ride.idleMs=0;
  state.destination={...target,ride};
  state.destinationRoute=points.length?{...target,points,ageMs:0}:null;
  state.pendingInteraction=null;
  return true;
}

export function boardCityShuttle(state,district,line,code){
  if(!ready(line,state,district))return false;
  const stops=code==='tour'?line.stops:line.stops.filter(s=>s.code===code);
  if(!stops.length)return false;
  const ride={stops,index:0,heading:'R',east:true,north:false,coast:0,ms:0,id:line.id,code,wait:0};
  return depart(state,ride,district);
}

export function leaveCityShuttle(state){
  if(!state.destination?.ride)return false;
  state.destination=null;
  state.destinationRoute=null;
  state.pendingInteraction=null;
  state.player.state='idle';
  return true;
}

// The same wall, closed gate and resident tests as walking, including the
// substeps on a delayed frame. Nothing here opens a gate or files a walk.
// A null result sends the current frame to the ordinary walking controller.
export function stepCityShuttle(state,district,line,elapsedMs) {
  const target=state.destination;
  const ride=target?.ride;
  if(!ride)return null;
  if(!ready(line,state,district)||ride.id!==line.id||pressed(state.keys)){
    leaveCityShuttle(state);
    return null;
  }
  const step=Math.max(0,Math.min(50,Number(elapsedMs)||0));
  ride.ms+=step;
  if(ride.wait>0){
    ride.wait=Math.max(0,ride.wait-step);
    return {ride,moved:0};
  }
  const from={x:state.player.x,y:state.player.y};
  const remaining=dist(from,target);
  const limit=Math.min(7.5,1.8+Math.sqrt(remaining)*.57);
  ride.stride=Math.min(limit,ride.stride+step*.023);
  const moved=advanceMosaicPlayer(state,district,step,ride.stride);
  if(moved>.01){
    const dx=state.player.x-from.x,dy=state.player.y-from.y;
    if(Math.abs(dx)>.01)ride.east=dx>0;
    if(Math.abs(dy)>.01)ride.north=dy<0;
    ride.heading=ride.north?(ride.east?'U':'L'):(ride.east?'R':'D');
    ride.coast+=moved;
    ride.idleMs=0;
  }else ride.idleMs+=step;
  // A passenger may take the exact stop after departure. The walking planner
  // then finishes at its nearest legal neighbour. Keep that kerb as the exit.
  const reached=dist(target,state.player)<=1 ||
    (!state.destination && dist(ride.station,state.player)<=38);
  if(!reached && state.destination && ride.idleMs<1600)return {ride,moved};
  leaveCityShuttle(state);
  const arrival=ride.station;
  if(reached && ride.index+1<ride.stops.length){
    ride.index++;
    if(depart(state,ride,district)){
      ride.wait=1350;
      return {ride,moved,arrival};
    }
    return {ride,moved,arrival,end:true,blocked:true};
  }
  return {ride,moved,arrival:reached?arrival:null,end:true,blocked:!reached};
}
