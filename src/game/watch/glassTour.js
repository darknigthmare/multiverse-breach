import { tourGuide,tourLimit } from './roomTour.js';
import { glassPieces } from './glassPieces.js';

const steps='URDL',faces='abcd';
export const glassStart=room=>({at:room.start,lit:0,misses:0,finish:false});
export function glassAction(room,state){
  if(state.finish)return -1;
  if(state.lit===15&&state.at===room.start)return 4;
  const {board}=glassPieces(room),i=board.nearby[state.at];
  return i>=0&&!(state.lit&(1<<i))?i:-1;
}

export function glassStep(room,state,key){
  if(!state||state.finish||typeof key!=='string'||key.length!==1)return null;
  const d=steps.indexOf(key);
  if(d>=0){
    const at=room.steps[4*state.at+d];
    return at<0?null:{...state,at};
  }
  const i=glassAction(room,state);
  if(key==='E')return i===4?{...state,finish:true}:null;
  const face=faces.indexOf(key);
  if(i<0||i>3||face<0)return null;
  const piece=glassPieces(room).panels[i];
  return piece.face===face?{...state,lit:state.lit|(1<<i)}:{...state,misses:state.misses+1};
}

export function glassReplay(room,walk){
  if(typeof walk!=='string'||walk.length>tourLimit)return null;
  let state=glassStart(room);
  for(const key of walk){
    state=glassStep(room,state,key);
    if(!state)return null;
  }
  return state.finish||walk.length<tourLimit?state:null;
}

// Take the optimal route on (tile, collected pieces). The player-facing
// guide only walks to the next bench. It never submits an impression.
export function glassGuide(room,initial=glassStart(room)){
  if(initial.finish)return '';
  const {board,panels}=glassPieces(room);
  const plan=tourGuide(board,initial);
  if(!plan)return plan;
  let at=initial.at,walk='';
  for(const key of plan){
    const d=steps.indexOf(key);
    if(d>=0)at=room.steps[4*at+d];
    walk+=key==='E'&&at!==room.start?faces[panels[board.nearby[at]].face]:key;
  }
  return walk;
}

// This book tracks the impression, orientation and approach as well as
// the floor. A changed tool cannot silently invalidate a signed route.
function signature(room){
  const {mark,panels}=glassPieces(room);
  return [mark.join('.'),...panels.map(s=>[s.item,s.tile,s.at,s.face].join('.'))].join('/');
}
function page(room,walk,best){
  return {version:1,world:room.world,lot:room.post.index,map:room.map,glass:signature(room),walk,best};
}
export function glassRecord(room,entry){
  if(entry?.version!==1||entry.world!==room.world||entry.lot!==room.post.index||entry.map!==room.map||
    entry.glass!==signature(room)||typeof entry.walk!=='string'||typeof entry.best!=='string')return null;
  const history=glassReplay(room,entry.walk);
  if(!history||history.finish)return null;
  if(entry.best&&!glassReplay(room,entry.best)?.finish)return null;
  return page(room,entry.walk,entry.best);
}
export function glassSave(room,record,walk){
  const next=glassReplay(room,walk);
  if(!next)return null;
  const best=glassRecord(room,record)?.best||'';
  return page(room,next.finish?'':walk,next.finish&&(!best||walk.length<best.length)?walk:best);
}
