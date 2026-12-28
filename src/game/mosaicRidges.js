import { KART_CURATED_TRACK_DESIGNS as courses } from './kart/kartTrackDesigns.js';
import { KART_COURSE_LAYOUTS,stableHash } from './kart/kartLayouts.js';
import { circuitMonument } from './kart/kartMonuments.js';
import { districtHorizon } from './architecturalHorizons.js';
import { dispatchFor } from './districtDispatch/index.js';
import { ridgeWorks } from './mosaicRidgeStories.js';

export const ridgeWidth=45,ridgeHeight=33,ridgeSteps=720;
const W=ridgeWidth,H=ridgeHeight,size=W*H;
export const ridgeX=a=>a%W,ridgeY=a=>Math.floor(a/W),ridgeTile=(x,y)=>x+W*y;
const x=ridgeX,y=ridgeY,tile=ridgeTile;
const initial=tile(22,30),crossroads=tile(22,16);
const turns='URDLE',strides=[-W,1,W,-1];
const distance=(a,b)=>Math.abs(x(a)-x(b))+Math.abs(y(a)-y(b));
const limit=(v,min,max)=>Math.max(min,Math.min(max,Math.round(v)));
const cache=new Map();

// A course has room for a row of scenery between two straights. Keep the
// east-west order and spread the landmarks across separate terraces. Distant
// backdrop objects (including those north of the playfield) take the high road.
function terraces(lots,seed){
  const four=lots.length===4;
  const order=lots.map((_,k)=>k).sort((a,b)=>lots[a].x-lots[b].x||lots[a].z-lots[b].z);
  const pattern=1+(seed>>>11)%((1<<lots.length)-2);
  return lots.map(({x,z},k)=>{
    const i=order.indexOf(k);
    const column=(four?[9,17,27,35]:[10,22,34])[i];
    const px=column+limit((x-480)/65,-1,1)+(seed>>i*4&3)%3-1;
    const dy=(seed>>(20+i*3)&7)%5-2+limit((z-270)/12,-2,2);
    const north=four?i===1||i===2:i===1;
    const py=north?limit(8+dy,6,10):limit(16+dy,11,21);
    return [px,py,north?5+(seed>>>i&1):2+(seed>>>(6+i*2)&3),pattern>>i&1];
  });
}
// The first chart is still the compatibility contract for positions and
// signals. Height surveys may change the skyline but not a recorded path.
export { terraces as previousRidgeTerraces };

function lane(a,b){
  const dx=x(b)-x(a),dy=y(b)-y(a),line=[a];
  // Every step must be playable with a single directional input.
  for(let i=0,j=0;i<Math.abs(dx)||j<Math.abs(dy);){
    if(j===Math.abs(dy)||i<Math.abs(dx)&&(2*i+1)*Math.abs(dy)<(2*j+1)*Math.abs(dx)){
      a+=Math.sign(dx);i++;
    }else{
      a+=W*Math.sign(dy);j++;
    }
    line.push(a);
  }
  return line;
}
export function paved(plan){
  const {sites,levers,loop}=plan;
  // 1 perimeter, 2 walking street, 3 plaza, 4 gangway, 5 building plinth.
  const floor=new Uint8Array(size);
  const island=(at,w,h,kind)=>{
    for(let i=-w;i<=w;i++)for(let j=-h;j<=h;j++){
      const p=at+tile(i,j);
      if(x(p)&&x(p)<W-1&&y(p)>0&&y(p)<H-1)floor[p]=kind;
    }
  };
  const pave=(line,r,kind)=>line.forEach(a=>island(a,r,r,kind));
  const ring=loop.flatMap((a,k)=>lane(a,loop[(k+1)%loop.length]));
  const join=a=>ring.reduce((b,c)=>distance(a,b)<=distance(a,c)?b:c);
  pave(ring,1,1);
  for(const a of [initial,...levers]){
    pave(lane(a,join(a)),1,2);
    island(a,2,1,3);
  }
  const shortcuts=[];
  for(const site of sites){
    const c=site.centre;
    const a=tile(x(c),y(c)-2),b=tile(x(c)+(x(c)<22?-2:2),y(c)+1);
    pave(lane(a,join(a)),1,2);
    pave(lane(b,join(b)),0,2);
    island(c,2,2,3);
    const path=lane(crossroads,site.at);
    shortcuts.push({path,site});
  }
  for(const next of [levers[1],levers[2],initial]){
    const path=lane(crossroads,next);
    shortcuts.push({path,site:sites[(plan.seed+next)%sites.length]});
  }
  for(const {path} of shortcuts)for(const a of path)if(!floor[a])floor[a]=4;
  for(const site of sites)island(site.centre,1,1,5);
  // A signal bridge may never be the sole way to a building or a lever. Test
  // with ALL existing gates closed, so both colours always have an escape.
  const gates=new Uint8Array(size);
  const open=a=>floor[a]>0&&floor[a]<5;
  const tiles=[];
  const height=new Uint8Array(size);
  const neighbours=new Int16Array(size*4).fill(-1);
  for(let a=0;a<size;a++){
    if(!floor[a])continue;
    height[a]=Math.max(0,...sites.map(s=>s.h-Math.floor(Math.max(0,distance(a,s.centre)-3)/2)));
    if(open(a)){
      tiles.push(a);
      for(let d=0;d<4;d++)if(open(a+strides[d]))neighbours[a*4+d]=a+strides[d];
    }
  }
  // Remove isolated remnants when the plaza covers a bend.
  function flood(){
    const reached=new Uint8Array(size),q=[initial];
    reached[initial]=1;
    for(let j=0;j<q.length;j++)for(let d=0;d<4;d++){
      const to=neighbours[q[j]*4+d];
      if(to!==-1&&!reached[to]&&!gates[to]){reached[to]=1;q.push(to);}
    }
    return q;
  }
  const live=flood();
  if(live.length<tiles.length){
    const keep=new Set(live);
    for(const a of tiles)if(!keep.has(a)){floor[a]=0;neighbours.fill(-1,a*4,a*4+4);}
  }
  const allowed=[...levers,initial,...sites.map(s=>s.at)];
  const chosen=[];
  for(const {path,site} of shortcuts){
    const mid=path[(path.length-1)>>1];
    const candidates=path.filter(a=>(floor[a]===4||floor[a]===2)&&
      ![...allowed,...chosen].some(b=>distance(a,b)<3)).sort((a,b)=>distance(a,mid)-distance(b,mid));
    for(const a of candidates){
      gates[a]=site.index+1;
      if(flood().length===live.length-chosen.length-1){chosen.push(a);break;}
      gates[a]=0;
    }
  }
  // Store walkable tiles in paint order. Building footprints are ground only.
  const ground=[];
  for(let a=0;a<size;a++)if(floor[a])ground.push(a);
  ground.sort((a,b)=>x(a)+y(a)-x(b)-y(b));
  return {floor,ground,tiles:live,gates,bridges:chosen,height,neighbours};
}

export function ridgePlan(world){
  if(!Object.hasOwn(courses,world))return null;
  if(cache.has(world))return cache.get(world);
  const design=courses[world],view=districtHorizon(world),seed=stableHash(world);
  const art=ridgeWorks[view.key],dispatch=dispatchFor(world);
  const layout=art?.[0]||terraces(design.landmarks,seed);
  const sites=design.landmarks.map((prop,index)=>{
    const [u,v,h,phase]=layout[index];
    const en=prop.labelEn||circuitMonument(world,prop)?.en||prop.label;
    return {index,bit:1<<index,prop,centre:tile(u,v),at:tile(u+1,v+2),h,phase,name:[prop.label,en]};
  });
  const loop=KART_COURSE_LAYOUTS[design.layout].map(([u,v])=>
    tile(limit(22+(u-480)/19,2,W-3),limit(16+(v-270)/13,2,H-3)));
  const levers=[crossroads,tile(4,14+(seed%5)),tile(40,14+((seed>>>6)%5))];
  const plan={world,view,seed,sites,initial,levers,loop,full:(1<<sites.length)-1,
    title:art?.[1]||dispatch.summit,final:art?.[2]||dispatch.final};
  Object.assign(plan,paved(plan));
  // Save verification can touch hundreds of worlds when the map opens.
  if(cache.size>=18)cache.delete(cache.keys().next().value);
  cache.set(world,plan);
  return plan;
}

export const ridgeStart=plan=>({at:plan.initial,phase:0,lit:0,finish:false});
export function ridgeBlocked(plan,s,at){
  const g=plan.gates[at];
  if(!g)return false;
  const site=plan.sites[g-1];
  return !(s.lit&site.bit)&&site.phase!==s.phase;
}
export function ridgeSignal(plan,s){
  if(s.finish)return '';
  if(s.at===plan.initial&&s.lit===plan.full)return 'return';
  if(plan.levers.includes(s.at)||s.at===plan.initial)return 'flip';
  const site=plan.sites.find(p=>p.at===s.at);
  if(!site)return '';
  if(s.lit&site.bit)return 'lit';
  return site.phase===s.phase?'light':'wrong';
}
export function ridgeStep(plan,s,key){
  const k=typeof key==='string'&&key.length===1?turns.indexOf(key):-1;
  if(s.finish||k<0)return null;
  if(k<4){
    const to=plan.neighbours[s.at*4+k];
    return to===-1||ridgeBlocked(plan,s,to)?null:{...s,at:to};
  }
  switch(ridgeSignal(plan,s)){
    case 'return':return {...s,finish:true};
    case 'flip':return {...s,phase:1-s.phase};
    case 'light':return {...s,lit:s.lit|plan.sites.find(p=>p.at===s.at).bit};
    default:return null;
  }
}
export function ridgeReplay(plan,moves){
  if(!plan||typeof moves!=='string'||moves.length>ridgeSteps)return null;
  let s=ridgeStart(plan);
  for(const c of moves){
    s=ridgeStep(plan,s,c);
    if(!s)return null;
  }
  return s;
}

// For a destination, search on the current floor only. For the guide, search
// tile × lantern × lit sites including the manual interactions. A single
// stride, light or switch each costs one, so a plain FIFO is optimal.
export function ridgeRoute(plan,s,target=null){
  if(!s||s.finish)return null;
  const guide=target===null;
  if(!guide&&(!Number.isInteger(target)||target<0||target>=size))return null;
  const n=guide?size*2*(plan.full+1):size;
  const start=s.at+(guide?size*(s.phase+2*s.lit):0);
  const from=new Uint16Array(n),key=new Uint8Array(n),q=new Uint16Array(n);
  let tail=1;
  q[0]=start;from[start]=start;
  function route(id){
    let result='';
    while(id!==start){result=turns[key[id]]+result;id=from[id];}
    return result;
  }
  for(let head=0;head<tail;head++){
    const id=q[head],at=id%size,offset=id-at;
    const phase=guide?Math.floor(id/size)&1:s.phase;
    const lit=guide?Math.floor(id/(size*2)):s.lit;
    if(!guide&&at===target)return route(id);
    if(guide&&at===plan.initial&&lit===plan.full)return route(id)+'E';
    for(let d=0;d<4;d++){
      const to=plan.neighbours[at*4+d];
      if(to<0||from[offset+to]||ridgeBlocked(plan,{lit,phase},to))continue;
      q[tail++]=offset+to;
      from[offset+to]=id;key[offset+to]=d;
    }
    if(guide){
      const changed=ridgeStep(plan,{at,lit,phase},'E');
      if(!changed)continue;
      const go=at+size*(changed.phase+2*changed.lit);
      if(!from[go]){
        q[tail++]=go;
        from[go]=id;key[go]=4;
      }
    }
  }
  return null;
}
const targets=new Map();
export const ridgeTarget=world=>targets.get(world)??ridgePar(ridgePlan(world));
export function ridgePar(plan){
  if(!targets.has(plan.world))targets.set(plan.world,ridgeRoute(plan,ridgeStart(plan))?.length);
  return targets.get(plan.world);
}

const verified=new WeakMap();
export function checkedRidge(world,entry){
  if(!entry||typeof entry!=='object'||(!entry.best&&!entry.walk))return null;
  const old=verified.get(entry);
  if(old&&old.world===world&&entry.best===old.best&&entry.walk===old.walk)return old.result;
  const plan=ridgePlan(world);
  const best=entry.best&&ridgeReplay(plan,entry.best)?.finish?entry.best:'';
  const position=entry.walk&&ridgeReplay(plan,entry.walk);
  const walk=position&&!position.finish&&entry.walk.length<ridgeSteps?entry.walk:'';
  const result=walk||best?Object.freeze({walk,best}):null;
  if(result)verified.set(entry,{world,walk,best,result});
  return result;
}
export function ridgeSave(plan,before,moves){
  const state=ridgeReplay(plan,moves);
  if(!state||!state.finish&&moves.length>=ridgeSteps)return null;
  const best=before?.best||'';
  return state.finish?{walk:'',best:!best||moves.length<best.length?moves:best}:{best,walk:moves};
}
