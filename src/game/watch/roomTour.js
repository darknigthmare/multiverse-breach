import { roomWalkable } from './roomPlans.js';

const size=121,keys='URDL',directions=[2,3,0,1];
export const tourLimit=384;
export const tourStart=room=>({at:room.start,lit:0,finish:false});
export function tourAction(room,state){
  if(state.finish)return -1;
  if(state.at===room.start&&state.lit===7)return 3;
  const i=room.nearby[state.at];
  return i>=0&&!(state.lit&(1<<i))?i:-1;
}

export function tourStep(room,state,key) {
  if(!state||state.finish||typeof key!=='string'||key.length!==1)return null;
  const d=keys.indexOf(key);
  if(d>=0){
    const at=room.steps[state.at*4+d];
    return at>=0?{...state,at}:null;
  }
  if(key!=='E')return null;
  const i=tourAction(room,state);
  if(i<0)return null;
  return i===3?{...state,finish:true}:{...state,lit:state.lit|(1<<i)};
}

export function tourReplay(room,walk){
  if(typeof walk!=='string'||walk.length>tourLimit)return null;
  let state=tourStart(room);
  for(const key of walk){
    state=tourStep(room,state,key);
    if(!state)return null;
  }
  return state.finish||walk.length<tourLimit?state:null;
}

// Walk backwards through (tile, seen cases). A case has several approach
// tiles, so independently choosing the nearest side need not be optimal.
const solutions=new WeakMap();
function distances(room){
  if(solutions.has(room))return solutions.get(room);
  const states=1<<room.stops.length;
  const target=room.start+size*(states-1);
  const distance=new Int16Array(size*states);
  const queue=new Int16Array(size*states);
  let length=1;
  distance[target]=1;
  queue[0]=target;
  for(let i=0;i<length;i++){
    const n=queue[i],at=n%size,offset=n-at;
    const visible=room.nearby[at];
    const bit=1<<visible;
    if(visible>=0&&((offset/size)&bit)){
      const previous=n-bit*size;
      if(!distance[previous]){
        distance[previous]=distance[n]+1;
        queue[length++]=previous;
      }
    }
    for(const d of directions){
      const other=room.steps[at*4+d];
      if(other<0)continue;
      const previous=other+offset;
      if(!distance[previous]){
        distance[previous]=distance[n]+1;
        queue[length++]=previous;
      }
    }
  }
  solutions.set(room,distance);
  return distance;
}

export function tourGuide(room,initial=tourStart(room)){
  if(initial.finish)return '';
  if(!roomWalkable(room.map[initial.at]))return null;
  const best=distances(room);
  let n=initial.at+initial.lit*size,actions='';
  while(best[n]>1){
    const at=n%size,k=room.nearby[at],goal=best[n]-1;
    if(k>=0&&!((Math.floor(n/size)>>k)&1)&&best[n+(1<<k)*size]===goal){
      actions+='E';n+=(1<<k)*size;continue;
    }
    let d=0;
    for(;d<4;d++){
      const to=room.steps[at*4+d];
      if(to>=0&&best[n-at+to]===goal){
        actions+=keys[d];n+=to-at;break;
      }
    }
    if(d===4)return null;
  }
  return best[n]===1?actions+'E':null;
}

// The building is shared by the two rounds. This notebook is local to
// its host, distinct from the city's seal, rewards and replay log.
export function tourRecord(room,entry){
  if(entry?.version!==1||entry.world!==room.world||entry.lot!==room.post.index||
    (entry.map!==room.map&&(!room.legacyMap||entry.map!==room.legacyMap))||
    typeof entry.walk!=='string'||typeof entry.best!=='string')return null;
  const history=tourReplay(room,entry.walk);
  if(!history||history.finish)return null;
  if(entry.best&&!tourReplay(room,entry.best)?.finish)return null;
  return {version:1,world:room.world,lot:room.post.index,map:room.map,walk:entry.walk,best:entry.best};
}

export function tourSave(room,record,walk){
  const next=tourReplay(room,walk);
  if(!next)return null;
  const best=tourRecord(room,record)?.best||'';
  return {version:1,world:room.world,lot:room.post.index,map:room.map,
    walk:next.finish?'':walk,best:next.finish&&(!best||walk.length<best.length)?walk:best};
}
