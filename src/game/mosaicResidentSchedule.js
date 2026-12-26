import { findMosaicResidentSpot, getMosaicZoneAnchor, isMosaicSegmentClear, planMosaicPath } from './mosaicCityRuntime.js';

// A resident visits the local promenades and relay squares, then returns
// to their own street. Arrivals are outside the interaction circles.
function residentSeed(npc){
  return Array.from(String(npc.hero.id)).reduce((n,c)=>(Math.imul(n,33)+c.codePointAt(0))>>>0,9);
}

export function residentSchedule(npc,layout,clock){
  const seed=residentSeed(npc);
  const road=layout.promenades || [];
  const plazas=layout.sites;
  const gate=plazas[seed%plazas.length];
  const second=plazas[(seed+1)%plazas.length];
  const noon=road.length?road[(seed+clock.day)%road.length]:second;
  const evening=road.length>1?road[(seed+clock.day+1)%road.length]:second;
  const home={x:npc.baseX,y:npc.baseY,id:'home',fr:'Retour au quartier',en:'Home street'};
  const stagger=(seed%5)*15;
  const times=[300+stagger,480+stagger,1020+stagger,1200+stagger];
  const index=clock.minute<times[0]||clock.minute>=times[3]?3:clock.minute<times[1]?0:clock.minute<times[2]?1:2;
  const stops=[gate,noon,evening,home];
  const next=(index+1)%4;
  return {stop:stops[index],at:times[index],next:stops[next],until:times[next],
    key:index+'-'+stops[index].id,speed:47+seed%14};
}

const protectedAreas=new WeakMap();
function arrivals(layout,district,zones){
  if(protectedAreas.has(zones))return protectedAreas.get(zones);
  const reserved=[district.spawn,...district.portals,...layout.sites,...(layout.promenades||[]),
    ...layout.flow.points.map(p=>({...p,clearance:74})),
    ...zones.filter(zone=>zone.action && zone.action!=='talk').map(getMosaicZoneAnchor)];
  if(layout.gate)reserved.push({...layout.gate,clearance:135});
  protectedAreas.set(zones,reserved);
  return reserved;
}

function route(npc,state,layout,district,zones,obstacles,plan,detour){
  const others=state.npcs.filter(other=>other!==npc);
  const reserved=[...arrivals(layout,district,zones),...others,...others.map(other=>other.trip?.goal).filter(Boolean)];
  const goal=plan.stop.id==='home' ? {x:npc.baseX,y:npc.baseY}
    : findMosaicResidentSpot(plan.stop,district,obstacles,reserved);
  // A body is dynamic. Add it as an obstacle only after yielding, so two
  // neighbours can pass one another without recalculating every frame.
  const barriers=detour ? [...obstacles,...others.map(o=>({x:o.x-49,y:o.y-49,w:98,h:98}))] : obstacles;
  const points=planMosaicPath(npc,goal,district,barriers);
  if(!points.length)return null;
  return {goal,points,index:0};
}

const samePoint=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<.01;

// Plan at most one new route in a render tick, including after a time skip.
// No command teleports a resident. The caller applies the normal final
// collision checks and sets the facing from the distance actually travelled.
export function residentStep(npc,state,layout,district,zones,obstacles,elapsedMs){
  if(!elapsedMs || npc.isGuide || !state.climate)return npc;
  if((state.pendingInteraction?.type==='npc' && state.pendingInteraction.id===npc.hero.id)
    || Math.hypot(state.player.x-npc.x,state.player.y-npc.y)<60)return npc;
  const clock=state.climate;
  let plan=npc.schedule;
  if(!plan || npc.scheduleMinute!==clock.absolute){
    plan=residentSchedule(npc,layout,clock);
    npc.scheduleMinute=clock.absolute;
    if(npc.schedule?.key!==plan.key){
      npc.trip=null;
      npc.retry=0;
    }
    npc.schedule=plan;
  }
  if(!npc.trip){
    if(state.plannedAt===state.t || npc.retry>state.t)return npc;
    state.plannedAt=state.t;
    npc.trip=route(npc,state,layout,district,zones,obstacles,plan,npc.detour);
    npc.detour=false;
    if(!npc.trip){npc.retry=state.t+180;return npc;}
  }
  const trip=npc.trip;
  while(trip.index<trip.points.length && samePoint(npc,trip.points[trip.index]))trip.index++;
  if(trip.index===trip.points.length)return npc;
  const aim=trip.points[trip.index];
  const dx=aim.x-npc.x,dy=aim.y-npc.y;
  const hurry=['ice','rain','sand'].includes(clock.weather)?1.16:1;
  const amount=Math.min(1,plan.speed*hurry*Math.min(50,elapsedMs)/1000/Math.hypot(dx,dy));
  const point={x:npc.x+dx*amount,y:npc.y+dy*amount};
  const blocked=state.npcs.some(o=>o!==npc && Math.hypot(o.x-point.x,o.y-point.y)<62);
  if(blocked || !isMosaicSegmentClear(npc,point,obstacles)){
    npc.trip=null;
    npc.detour=blocked;
    npc.retry=state.t+45+plan.speed%10*5;
    return npc;
  }
  return point;
}
