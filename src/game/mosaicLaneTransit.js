import { laneWidth,laneTile,laneDelta } from './mosaicLaneGrid.js';

const lines=new WeakMap();
const steps=Object.values(laneDelta);
// The narrow original bridges are footbridges. The two restored crossings
// take one vehicle each and their ramps may only be entered lengthwise.
export function tramStep(line,from,to) {
  const d=to-from;
  if (!steps.includes(d))return false;
  const ok=tile=>tile==='.' || (tile==='1' || tile==='2') && d===line.direction[tile]*laneWidth;
  return ok(line.tiles[from]) && ok(line.tiles[to]);
}

function legsFrom(line,start) {
  const q=[start], parent=new Int16Array(line.tiles.length);
  parent[start]=start;
  for(let i=0;i<q.length;i++){
    const at=q[i];
    for(const delta of steps) {
      const to=at+delta;
      if(parent[to] || !tramStep(line,at,to))continue;
      parent[to]=at;q.push(to);
    }
  }
  return line.stops.map(({at})=>{
    if(!parent[at])throw Error('Unreachable platform in '+line.world);
    const path=[];
    for(let p=at;p!==start;p=parent[p])path.push(p);
    return path.reverse();
  });
}

function choices(line,prefix,onboard) {
  const result=[];
  for(const stop of line.stops) {
    if(!stop.id || prefix.includes(stop.id))continue;
    if(stop.pickup ? onboard.length<2 : onboard.includes(stop.pair))result.push(stop.id);
  }
  return result;
}

const ride=(onboard,stop)=>stop.pickup?[...onboard,stop.pair]:onboard.filter(g=>g!==stop.pair);
function schedules(line,prefix,last,onboard,cost) {
  if(prefix.length===6) {
    line.trips.push({code:prefix,cost:cost+line.legs[last][0].length});
    return;
  }
  for(const id of choices(line,prefix,onboard)){
    schedules(line,prefix+id,id,ride(onboard,line.stops[id]),cost+line.legs[last][id].length);
  }
}

export function tramLine(plan) {
  if(lines.has(plan))return lines.get(plan);
  const {world,street,stamp,buildings,start,order}=plan;
  const [a,b,c]=buildings;
  const north=((stamp>>>14)&1)?1:-1;
  const line={world,tiles:street.tiles,direction:[0,north,-north],stops:[
    {at:start,label:['Dépôt','Depot']},a,
    {at:laneTile(11,1),label:['Porte haute','High gate']},b,
    {at:laneTile(3,20),label:['Marché du couchant','Sunset market']},c,
    {at:laneTile(18,20),label:['Marché du levant','Dawn market']}
  ].map(({at,label},id)=>({id,at,label})),trips:[]};
  // Every group crosses the water. At least one starts on either bank.
  const inbound=1+(stamp>>>15)%6;
  for(let pair=0;pair<3;pair++) {
    const up=pair+1, down=Number(order[pair])+3, pickup=!!(inbound & 1<<pair);
    Object.assign(line.stops[up],{pair,pickup,other:down});
    Object.assign(line.stops[down],{pair,pickup:!pickup,other:up});
  }
  line.legs=line.stops.map(s=>legsFrom(line,s.at));
  schedules(line,'',0,[],0);
  line.trips.sort((x,y)=>x.cost-y.cost);
  line.target=line.trips[0].cost;
  lines.set(plan,line);
  return line;
}

// A prefix contains only explicit calls. Rolling through a platform never
// boards or discharges a group. The last call includes the depot return.
export function serviceRun(line,code) {
  if(typeof code!=='string' || code.length>6 || /[^1-6]/.test(code))return null;
  const best=line.trips.find(t=>t.code.startsWith(code));
  if(!best)return null;
  const visits=[],path=[line.stops[0].at];
  let onboard=[],last=0;
  const closed=code.length===6;
  for(const n of closed?code+'0':code) {
    const stop=line.stops[n];
    path.push(...line.legs[last][n]);
    if(stop.id)onboard=ride(onboard,stop);
    visits.push({stop,onboard,distance:path.length-1});
    last=stop.id;
  }
  return {visits,path,closed,onboard,last,cost:path.length-1,next:choices(line,code,onboard),
    hint:Number(best.code[code.length]||0),bound:best.cost,optimal:closed && best.cost===line.target};
}

export function serviceScore(plan,code) {
  if(typeof code!=='string'||code.length!==6)return null;
  const line=tramLine(plan);
  return line.trips.find(t=>t.code===code)?.cost || null;
}
