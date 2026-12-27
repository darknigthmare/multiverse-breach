import { scenicPlan, lineStep } from './mosaicArcadesLine.js';
import { arcWidth, arcHeight, arcX, delta, tileAt, stepsBetween } from './mosaicArcadesGrid.js';

const stations=new WeakMap();

// An attendant works the desk, inspects the machines, then takes a break.
// Travel between shifts takes two turns per tile. The same schedule runs
// while upstairs, outside or waiting, independent of the animation clock.
function roster(x,y,n){
  const stops=[[x-3,y],[x,y-2],[x+3,y]];
  const shifts=[];
  for(const [k,next] of [[0,1],[1,2],[2,1],[1,0]]){
    let [a,b]=stops[k];
    const [u,v]=stops[next];
    const duration=4+(n>>(2*k)&3);
    shifts.push({at:tileAt(a,b),duty:k,duration});
    // Walk the aisle along its centre then visit the next work station.
    while(a!==x){
      a+=Math.sign(x-a);shifts.push({at:tileAt(a,b),duty:3,duration:2});
    }
    while(b!==v){
      b+=Math.sign(v-b);shifts.push({at:tileAt(a,b),duty:3,duration:2});
    }
    while(a!==u){
      a+=Math.sign(u-a);shifts.push({at:tileAt(a,b),duty:3,duration:2});
    }
  }
  const period=shifts.reduce((total,d)=>total+d.duration,0);
  return {shifts,period,offset:n%period,style:n%6};
}

export function dutyAt(worker,turn){
  let t=(turn+worker.offset)%worker.period;
  for(const shift of worker.shifts){
    if(t<shift.duration)return {...shift,remaining:shift.duration-t};
    t-=shift.duration;
  }
}

export function arcadeStation(plan){
  if(stations.has(plan))return stations.get(plan);
  const hall=Array(arcWidth*arcHeight).fill('#'),platform=hall.slice();
  const fill=(tiles,x,y,w,h,tile)=>{
    for(let row=0;row<h;row++)tiles.fill(tile,tileAt(x,y+row),tileAt(x+w,y+row));
  };
  // The canopy, arcade, turbine hall and gallery use different footprints.
  const layout=({dojo:0,mill:0,glacier:0,manor:1,tomb:1,vault:1,
    bastion:2,precinct:2,lab:2,neon:3,stage:3})[plan.room.style]??0;
  const stops=plan.shops.map(({x,k,roof,till,y})=>{
    const seed=plan.stamp>>>(k*7),sign=seed%2?1:-1;
    const door=tileAt(x+sign*(seed%4),17),lift=tileAt(x-sign*4,13+roof%3);
    const dock=tileAt(x,6),relay=tileAt(x+sign*4,13+(seed>>>4)%3);
    for(const [floor,tiles] of [hall,platform].entries()){
      const top=floor?6:3;
      fill(tiles,x-6,top,13,18-top,'.');
      // Both routes between bays are open, including the service aisle.
      if(k<2)for(const at of [9+(seed>>>3)%3,16])tiles[tileAt(x+7,at)]='+';
      if(floor)fill(tiles,x-6,0,13,6,'~');
      const aisle=floor?10:8,mirror=floor && (seed&8);
      for(const side of [-1,1]){
        const left=x+(side<0?-5:2);
        // Keep the attendants' cross and the stairs clear.
        const width=side===sign?3:2;
        fill(tiles,mirror?2*x-left-width+1:left,aisle-2,width,1,floor?'m':'b');
        fill(tiles,left,aisle+2,2+((seed>>>2)&1),1,floor?'b':'g');
        const col=x+side*6;
        fill(tiles,col,top,1,2+(seed>>>5)%2,'g');
        fill(tiles,col,13,1,2,'m');
        if(!floor)fill(tiles,left,3,2+(y+side+1)%3,1,'m');
      }
      // Keep all cross-aisles, stairs and service destinations accessible.
      if(layout===0){
        fill(tiles,x-2,14,1,2,'g');fill(tiles,x+2,14,1,2,'g');
        if(!floor)fill(tiles,x-1,3,3,1,'g');
      }else if(layout===1){
        fill(tiles,x-2,14,5,1,'b');
        if(!floor)for(const d of [-3,3])fill(tiles,x+d,4,1,1,'g');
      }else if(layout===2){
        fill(tiles,x-1,13,3,2,'m');
        if(!floor)fill(tiles,x-1,3,2,1,'b');
      }else{
        fill(tiles,x-2,14,2,1,'b');fill(tiles,x+1,14,2,1,'b');
        if(!floor)fill(tiles,x-1,3,3,1,'m');
      }
      tiles[lift]='H';
    }
    hall[door]='N';platform[dock]='D';platform[relay]='R';
    return {k,x,till,door,lift,dock,relay,offset:seed%8,staff:{
      hall:roster(x,8,seed),platform:roster(x,10,seed+7)
    }};
  });
  const result={hall,platform,stops,layout};
  stations.set(plan,result);
  return result;
}

export const stationFloor=(plan,level,p)=>'.+HNDR'.includes(arcadeStation(plan)[level][p]);
export const stationBay=s=>Math.min(2,Math.floor(arcX(s.at)/14));
export function stationExit(plan,s){
  const stops=arcadeStation(plan).stops;
  if(s.level)return stops[stationBay(s)][s.level==='hall'?'door':'lift'];
  return stops.reduce((a,b)=>stepsBetween(a.till,s.at)<=stepsBetween(b.till,s.at)?a:b).till;
}
export function departureIn(stop,s){
  const phase=(s.turn+stop.offset)%8;
  return s.favor===4 || s.beam || s.repaired || phase<3?0:8-phase;
}

const tasks=new WeakMap();
export function stationGoal(plan,s){
  const cached=tasks.get(s);
  if(cached?.plan===plan)return cached.goal;
  const {stops}=arcadeStation(plan),bay=stops[stationBay(s)],hall=s.level==='hall';
  let goal;
  if(s.repaired)goal={action:hall?'N':'H',kind:hall?'leave':'up',at:stationExit(plan,s)};
  else if((hall && s.ticket) || (!hall && !s.ticket)){
    const dest=s.stop!=null?stops[s.stop]:bay;
    goal={action:'H',kind:hall?'down':'up',at:dest.lift};
  }else if(!s.ticket || (s.stop!=null && !s.tool)){
    const stop=s.ticket?stops[s.stop]:bay;
    const worker=stop.staff[s.level],shift=dutyAt(worker,s.turn);
    goal={action:'E',kind:hall?'ticket':'tool',at:shift.at,worker,shift,stop};
  }else if(s.stop==null){
    const target=s.sold<3?(s.wing?2-s.sold:s.sold):s.wing?0:2;
    const dest=target!==bay.k?target:(bay.k+(s.wing?2:1))%3;
    const wait=departureIn(bay,s);
    goal={action:wait?'W':String(dest+1),kind:'ride',at:bay.dock,dest,wait};
  }else{
    const stop=stops[s.stop],phase=(stop.offset+s.turn)%6;
    const wait=s.beam || phase<2?0:6-phase;
    goal={action:wait?'W':'E',kind:'repair',at:stop.relay,wait,stop};
  }
  tasks.set(s,{plan,goal});
  return goal;
}
export function stationContact(plan,s){
  const goal=stationGoal(plan,s);
  return stepsBetween(s.at,goal.at)<=(goal.worker?1:0);
}
export function stationStep(plan,s,key){
  const {stops}=arcadeStation(plan),turn=s.turn+1;
  if(s.cab)return lineStep(s,key,stops[s.cab.route.to].dock);
  if(key==='N' && !s.high){
    const stop=stops.find(stop=>(s.level==='hall'?stop.door:stop.till)===s.at);
    if(!stop || s.level==='platform')return s;
    return s.level?{...s,turn,level:null,at:stop.till}:{...s,turn,level:'hall',at:stop.door};
  }
  if(!s.level)return s;
  if(key==='W')return {...s,turn};
  if(key==='H' && stops.some(stop=>stop.lift===s.at)){
    return {...s,turn,level:s.level==='hall'?'platform':'hall'};
  }
  if(Object.hasOwn(delta,key)){
    const at=s.at+delta[key];
    return stationFloor(plan,s.level,at)?{...s,turn,at}:s;
  }
  const goal=stationGoal(plan,s),near=stationContact(plan,s);
  if(key==='E' && near && goal.action==='E'){
    if(goal.kind==='ticket')return {...s,turn,ticket:true};
    if(goal.kind==='tool')return {...s,turn,tool:true};
    if(goal.kind==='repair')return {...s,turn,repaired:true};
  }
  if(s.level==='platform' && s.ticket && ['1','2','3','4','5','6'].includes(key)){
    const from=stops[stationBay(s)],dest=stops[(Number(key)-1)%3];
    if(from.dock!==s.at || dest===from || departureIn(from,s))return s;
    if(Number(key)>3){
      return {...s,turn,cab:{route:scenicPlan(plan,from.k,dest.k),path:[1]}};
    }
    return {...s,turn,at:dest.dock,stop:s.stop??dest.k};
  }
  return s;
}
