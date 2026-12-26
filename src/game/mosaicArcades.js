import { districtRoute } from './districtRpgSites.js';
import { getUniverseHubId } from './mosaicHubId.js';
import { interiorFor } from './mosaicInterior.js';
import { worksiteFor } from './mosaicWorksites.js';

// A walkable street between the two workshop doors. Parcels, change and
// glass tokens live only for one crossing. Saving stores input, never a
// claimed payout or an arbitrary position in the main city.
export const arcWidth=43,arcHeight=19;
export const arcX=p=>p%arcWidth,arcY=p=>Math.floor(p/arcWidth);
export const tileAt=(x,y)=>x+y*arcWidth;
const delta={L:-1,R:1,U:-arcWidth,D:arcWidth};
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

export const arcadeOpen=(plan,p,turn)=>!plan.bridges.has(p) || (turn+plan.bridges.get(p))%8<5;
export const arcadeFloor=(plan,p)=>'.i+='.includes(plan.tiles[p]);
export const enterArcade=(plan,wing)=>({wing,turn:0,at:plan.end[wing],sold:0,glass:0});
export const arcadeGoal=(plan,s)=>s.sold===3?plan.end[1-s.wing]:plan.shops[s.wing?2-s.sold:s.sold].till;
export const atArcadeExit=(plan,s)=>s.sold===3 && s.at===arcadeGoal(plan,s);

export function arcadeStep(plan,s,key){
  if(s.turn>=arcLimit)return s;
  if(key==='E'){
    if(s.sold===3 || s.at!==arcadeGoal(plan,s))return s;
    return {...s,turn:s.turn+1,sold:s.sold+1};
  }
  if(key==='W')return {...s,turn:s.turn+1};
  if(!Object.hasOwn(delta,key))return s;
  const next=s.at+delta[key];
  if(!arcadeFloor(plan,next) || !arcadeOpen(plan,next,s.turn))return s;
  const token=plan.tokens.indexOf(next);
  return {...s,at:next,turn:s.turn+1,glass:token<0?s.glass:s.glass|(1<<token)};
}

// A tap chooses a path through visible floor. The mover stops at a red
// signal. Only an explicit wait or a detour advances a blocked crossing.
export function arcadePath(plan,from,target){
  if(!Number.isInteger(target) || !arcadeFloor(plan,target))return null;
  if(from===target)return '';
  const seen=new Set([from]),queue=[[from,'']];
  for(const [p,steps] of queue)for(const key of ['L','R','U','D']){
    const q=p+delta[key];
    if(seen.has(q)||!arcadeFloor(plan,q))continue;
    if(q===target)return steps+key;
    queue.push([q,steps+key]);
    seen.add(q);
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
export function arcadeRecord(progress,id,room,wing){
  const entry=progress?.cityArcades?.[id]?.[wing];
  if(!room || ![0,1].includes(wing) || entry?.world!==room.world ||
    (id!==room.world && id!==getUniverseHubId(room.world)))return null;
  const plan=arcadePlan(room);
  const s=replay(plan,wing,entry.best);
  if(!s)return null;
  const extra=entry.gold && replay(plan,wing,entry.gold);
  return {best:s.turn,gold:extra?.glass===7?extra.turn:0};
}

export function transactArcade(progress,id,room,wing,command){
  if(!room || ![0,1].includes(wing) || command?.world!==room.world || wing!==command.wing ||
    (id!==room.world && id!==getUniverseHubId(room.world)))return null;
  const {world}=room;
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
  return record?{room,wing:slot.wing,gold:!!record.gold}:null;
}
