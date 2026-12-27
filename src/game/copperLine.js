// The same landmarks seen on foot. Wire is paid out one tile at a time.
// The register and the private door feed opposite ends of the circuit.
import { keys, neighbour, recordFor } from './swallows.js';

export function startWire(field, box) {
  return { at:field.cells.indexOf(box), linked:0, opened:false, path:'', box, done:false };
}
export function wireTarget(field, state) {
  return state.linked===3 ? field.start : field.sparks[state.box==='A'?state.linked:2-state.linked];
}
export function walkWire(field, state, key) {
  const d=keys.indexOf(key);
  if (!state || state.done || d<0 || state.path.length>=128) return null;
  const at=neighbour(state.at,d), tile=field.cells[at];
  if (!tile || tile==='#' || (tile==='X'&&!state.opened)) return null;
  const linked=state.linked+Number(state.linked<3 && at===wireTarget(field,state));
  return {at, linked, opened:state.opened||tile==='K', box:state.box,
    path:state.path+key, done:at===field.start && linked===3};
}

export function wireRoute(field, from) {
  const queue=[from], seen=new Set();
  for(let head=0;head<queue.length;head++){
    const s=queue[head];
    if(s.done)return s.path.slice(from.path.length);
    const hash=2*(s.at*4+s.linked)+Number(s.opened);
    if(seen.has(hash))continue;
    seen.add(hash);
    for(const key of keys){
      const next=walkWire(field,s,key);
      if(next)queue.push(next);
    }
  }
  return null;
}

const limits=new WeakMap();
export function wireLimit(field,box){
  if(!limits.has(field))limits.set(field,{});
  const byBox=limits.get(field);
  // A small margin on the first maps. The return press requires a perfect route.
  return byBox[box]??=wireRoute(field,startWire(field,box)).length+(field.press?0:field.cells.includes('K')?2:4);
}
export function retraceWire(field,box,path){
  if((box!=='A'&&box!=='B')||typeof path!=='string'||path.length>wireLimit(field,box))return null;
  let state=startWire(field,box);
  const trail=[state.at];
  for(const key of path){
    state=walkWire(field,state,key);
    if(!state)return null;
    trail.push(state.at);
  }
  return {...state,trail};
}
export function wireRecord(progress,field,box,receipt=recordFor(progress,field)){
  if((box!=='A'&&box!=='B')||!receipt[box])return null;
  return retraceWire(field,box,progress?.copperLine?.[field.id]?.[box])||retraceWire(field,box,'');
}
export function saveWire(progress,field,box,path){
  const next=retraceWire(field,box,path);
  const old=wireRecord(progress,field,box);
  if(!next||!old||(old.done&&(!next.done||old.path.length<=path.length)))return progress;
  const entry={...progress.copperLine?.[field.id],[box]:path};
  return {...progress,copperLine:{...progress.copperLine,[field.id]:entry}};
}
export function wireLedger(progress,visible,receipts){
  let worlds=0, lines=0;
  for(const {field,id} of visible){
    const row=receipts.get(id);
    const count=['A','B'].filter(b=>wireRecord(progress,field,b,row)?.done).length;
    if(count)worlds++;
    lines+=count;
  }
  return {worlds,lines};
}
