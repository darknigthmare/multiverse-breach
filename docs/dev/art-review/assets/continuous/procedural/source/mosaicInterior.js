import { interiorPlans } from './mosaicInteriorPlans.js';

// Every command consumes one turn. Looking at the board, pausing and
// attempting a blocked move never advance a patrol or a deadline.
export const interiorModes = {
  stealth:['Infiltration','Infiltration'],
  defense:['Défense','Defence'],
  outage:['Panne de courant','Blackout'],
  freight:['Manutention','Freight'],
  surge:['Montée des eaux','Flood surge'],
  signal:['Séquence','Sequence'],
  duel:['Duel de sentinelles','Sentry duel'],
  ascent:['Double étage','Two floors'],
  glide:['Glissade','Glide']
};
const delta={U:-13,D:13,L:-1,R:1,W:0};
const directions=[-13,1,13,-1];
export const interiorColumn=i=>i%13;
export const levelSize=13*9;
export const upperFloor=i=>i>=levelSize;
export const interiorRow=i=>Math.floor(i%levelSize/13);
export const roomDistance=(a,b)=>Math.abs(interiorColumn(a)-interiorColumn(b))+Math.abs(interiorRow(a)-interiorRow(b));

export function readInterior(world,[style,mode,fr,en,seed,...rows]) {
  const cells=rows.join('');
  const points=s=>[...s].map(ch=>cells.indexOf(ch)).filter(i=>i>=0);
  const tiles=rows.map(row=>row.replace(/[^#]/g,'.'));
  const room={world,style,mode,fr,en,seed,tiles:tiles.slice(0,9),upper:tiles.slice(9),
    stairs:points('AB'), brakes:points('xyz'),
    door:cells.indexOf('E'),targets:points('1234'),guards:points('PQ'),pursuer:cells.indexOf('H'),
    gates:points('ab'),crate:cells.indexOf('C')};
  room.floor=Array.from(cells,c=>c!=='#');
  if(mode==='defense'){
    // Link each shield's clock to walking distance, with slack for a detour.
    let prev=room.door, deadline=0;
    room.limits=room.targets.map((p,i)=>{
      deadline+=distances(room,prev)[p]+(i===0?3:2);
      prev=p;
      return deadline;
    });
  }
  return room;
}
const rooms=new Map();
export function interiorFor(world) {
  if(!Object.hasOwn(interiorPlans,world))return null;
  if(!rooms.has(world))rooms.set(world,readInterior(world,interiorPlans[world]));
  return rooms.get(world);
}
function distances(room,start) {
  const dist=Array(117).fill(Infinity), queue=[start];
  dist[start]=0;
  for(let i=0;i<queue.length;i++)for(const dir of directions) {
    const next=queue[i]+dir;
    if(room.floor[next] && !Number.isFinite(dist[next])) {
      dist[next]=dist[queue[i]]+1;
      queue.push(next);
    }
  }
  return dist;
}
export function enterInterior(room) {
  return {at:room.door,turn:0,mask:0,pursuer:room.pursuer,crate:room.crate,damaged:0,failed:false,done:false};
}
export function collected(room,s,i){
  return room.mode==='freight' ? s.crate===room.targets[i] : Boolean(s.mask & (1<<i));
}
export function interiorReady(room,s){
  return room.targets.every((_,i)=>collected(room,s,i));
}
export function barrier(room,s,p){
  if(room.guards.includes(p))return true;
  if(room.mode==='duel'){
    const foe=room.targets.indexOf(p);
    if(foe>=0 && !collected(room,s,foe))return true;
  }
  const gate=room.gates.indexOf(p);
  return gate>=0 && !collected(room,s,gate);
}

// The coloured tiles always forecast the *next* turn. A player can wait
// behind a wall for the beam to rotate or let the flood pass.
export function threatened(room,turn,mask=0){
  const danger=new Set();
  if(room.mode==='stealth'){
    room.guards.forEach((post,i)=>{
      const dir=directions[(Math.floor((turn+i)/2)+i*2+(room.seed%4))%4];
      for(let j=1;j<=6;j++){
        const p=post+j*dir;
        if(!room.floor[p] || room.guards.includes(p))break;
        danger.add(p);
      }
    });
  }
  if(room.mode==='duel'){
    room.targets.forEach((post,i)=>{
      if((mask & (1<<i)) || (turn+i+room.seed)%3!==0)return;
      for(const dir of directions)for(let step=1;step<=4;step++){
        const p=post+step*dir;
        if(!room.floor[p])break;
        danger.add(p);
      }
    });
  }
  if(room.mode==='surge'){
    const horizontal=room.seed%2===0;
    const size=horizontal?7:11;
    const line=1+(turn+room.seed)%size;
    for(let i=14;i<104;i++)if(room.floor[i] && (horizontal?interiorRow(i):interiorColumn(i))===line && i!==room.door)danger.add(i);
  }
  return danger;
}

export function adjacentSentry(room,s) {
  return room.targets.findIndex((p,i)=>!collected(room,s,i) && roomDistance(s.at,p)===1);
}

function sentryTurn(room,s,n,attack) {
  // A strike lands before fire. A hit can silence a firing turret, but
  // the reinforced core (two lights) needs a second strike.
  const foe=attack ? adjacentSentry(room,s) : -1;
  if(foe===2 && !s.damaged)n.damaged=1;
  else if(foe>=0)n.mask|=1<<foe;
  n.failed=threatened(room,n.turn,n.mask).has(n.at);
}

function slide(room,n,dir){
  while(true){
    const i=room.targets.indexOf(n.at);
    if(i>=0)n.mask|=1<<i;
    if(n.at===room.door || room.brakes.includes(n.at) || !room.floor[n.at+dir])break;
    n.at+=dir;
  }
}

export function moveInside(room,s,action) {
  if(s.done || s.failed || !Object.hasOwn(delta,action))return s;
  const dir=delta[action], at=s.at+dir;
  if(!room.floor[at] || barrier(room,s,at))return s;
  const n={...s,at,turn:s.turn+1};
  if(at===s.crate){
    const target=at+dir;
    if(!room.floor[target] || target===room.door)return s;
    n.crate=target;
  }
  if(room.mode==='ascent' && dir && room.stairs.includes(at%levelSize)){
    n.at=at+(upperFloor(at)?-levelSize:levelSize);
    if(!room.floor[n.at])return s;
  }
  if(room.mode==='duel')sentryTurn(room,s,n,!dir);
  if(room.mode==='glide' && dir)slide(room,n,dir);
  const i=room.targets.indexOf(n.at);
  if(i>=0 && room.mode!=='duel' && room.mode!=='freight' && (room.mode!=='signal' || s.mask===(1<<i)-1)) n.mask|=1<<i;
  if(room.mode==='stealth'||room.mode==='surge')n.failed=threatened(room,n.turn).has(at);
  if(room.mode==='defense')n.failed=room.limits.some((limit,k)=>n.turn>=limit && !collected(room,n,k));
  if(room.mode==='outage'){
    if(at!==n.pursuer && n.turn%3===0){
      const dist=distances(room,at);
      const dir=directions.find(d=>dist[n.pursuer+d]<dist[n.pursuer]);
      if(dir)n.pursuer+=dir;
    }
    n.failed=n.pursuer===at;
  }
  n.done=!n.failed && n.at===room.door && interiorReady(room,n);
  return n;
}

// Re-run the actual route on confirmation. A stale win, a forged done
// flag, a route from a different door or a blocked command earns nothing.
export function clearInterior(room,solution) {
  if(!room || solution?.world!==room.world || typeof solution.moves!=='string' || !solution.moves)return false;
  let state=enterInterior(room);
  for(const action of solution.moves){
    const next=moveInside(room,state,action);
    if(next===state || next.failed)return false;
    state=next;
  }
  return state.done;
}
