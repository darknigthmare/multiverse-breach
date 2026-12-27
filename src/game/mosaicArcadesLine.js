const cars={
  village:'lantern',shrine:'lantern',island:'sail',harbor:'sail',
  orbital:'jet',lab:'jet',foundry:'boiler',volcanic:'boiler',
  forest:'leaf',garden:'leaf',meadow:'leaf',highland:'leaf',
  ruins:'relic',citadel:'relic',desert:'relic',manor:'coach',
  noir:'coach',metro:'coach',frost:'prism',dream:'prism',cavern:'prism',
  stage:'pulse',neon:'pulse',arena:'pulse'
};
export const carFor=plan=>cars[plan.biome];

// The local shuttle and the scenic service share stops, ticket, clock and
// power outage. Cells on the elevated track are one turn apart. A reversal
// retraces the last switch and releases its lens, including during replay.
export const lastSpan=15;
const plans=new WeakMap();
const steps={U:-1,R:0,D:1};
const bands=[0,1,2];

export function scenicPlan(plan,from,to){
  if(!plans.has(plan))plans.set(plan,new Map());
  const routes=plans.get(plan),id=from*3+to;
  if(routes.has(id))return routes.get(id);
  const a=plan.shops[from],b=plan.shops[to];
  if(!a || !b || from===to)return null;
  let seed=(plan.stamp ^ Math.imul(id+1,0x45d9f3b) ^ (a.till<<8) ^ b.till)>>>0;
  function roll(n){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed/4294967296*n);
  }
  // Alternate the altitude of the three vistas. Consecutive sites are
  // separated by four spans, enough for a switch or a change of approach.
  const stations=[a,plan.shops[3-from-to],b];
  const lenses=stations.map(({y,roof},i)=>(y+roof+roll(3)+i)%3);
  for(const k of [1,2])if(lenses[k]===lenses[k-1])lenses[k]=(lenses[k]+1+roll(2))%3;
  const track=[{open:2,lens:-1}];
  let lane=1;
  for(let col=1;col<=lastSpan;col++){
    const sector=Math.floor(col/4),remaining=3-col%4;
    const target=lenses[sector]??1;
    const candidates=bands.filter(i=>Math.abs(i-lane)<=1 && Math.abs(i-target)<=remaining);
    lane=candidates[roll(candidates.length)];
    // A work barrier is always off the guaranteed all-lenses path.
    const extra=(lane+1+roll(2))%3;
    const junction=col%4===0;
    const narrow=!junction && roll(5)===0;
    const open=col===lastSpan?2:narrow?1<<lane:junction&&roll(2)?7:(1<<lane)|(1<<extra);
    track.push({open,lens:remaining===0 && col<lastSpan?target:-1});
  }
  const route={track,stations,from,to};
  routes.set(id,route);
  return route;
}

export function lineProgress(cab){
  const lane=cab.path.at(-1),span=cab.path.length-1;
  let lenses=0;
  for(let i=3;i<=span;i+=4)if(cab.path[i]===cab.route.track[i].lens)lenses++;
  return {lane,span,lenses};
}

export function canSwitch(cab,key){
  if(key==='L')return cab.path.length>1;
  if(!Object.hasOwn(steps,key))return false;
  const next=cab.path.at(-1)+steps[key];
  return next>=0 && next<=2 && !!(cab.route.track[cab.path.length].open&(1<<next));
}

export function lineStep(s,key,dock){
  const turn=s.turn+1,cab=s.cab;
  if(key==='C')return {...s,turn,cab:null};
  if(!canSwitch(cab,key))return s;
  const path=key==='L'?cab.path.slice(0,-1):[...cab.path,cab.path.at(-1)+steps[key]];
  const next={route:cab.route,path};
  if(path.length<=lastSpan)return {...s,turn,cab:next};
  return {...s,turn,at:dock,stop:s.stop??cab.route.to,cab:null,
    scenic:s.scenic||lineProgress(next).lenses===3};
}
