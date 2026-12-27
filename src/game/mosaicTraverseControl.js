import {
  traverseStart,traverseKey,runTraverse,traverseLimit,nextStop,
  packTraverse,jumpPreview,replayTraverse
} from './mosaicTraverse.js';

export function traverseButton(key){
  if(['arrowleft','q','a'].includes(key))return 'left';
  if(['arrowright','d'].includes(key))return 'right';
  if(['arrowup',' ','w','z','e'].includes(key))return 'jump';
  return null;
}
// On two neighbouring balconies a centred take-off can be valid for
// just one simulation tick. Offer a six-tick input buffer when Aim is on.
// The actual take-off still uses the normal jump and is what the replay saves.
const lead=6;
function approach(plan,live,assisted){
  const direct=jumpPreview(plan,live);
  if(!assisted||direct?.perfect||live.held||live.buffer||live.finish)return direct;
  let p=live;
  for(let wait=1;wait<=lead;wait++){
    p=runTraverse(plan,p,traverseKey(live.face,false));
    if(p.finish||p.tick>=traverseLimit)return direct;
    if(p.on===null)continue;
    const cue=jumpPreview(plan,p);
    if(cue?.perfect)return {...cue,wait};
  }
  return direct;
}
export function makeTraverseSession(plan,previous,showcase=false){
  const down=new Map(),history=[],pace=[traverseStart(plan)];
  if(previous?.code)replayTraverse(plan,previous.code,pace);
  let live=traverseStart(plan),tap=false,stamp,credit=0,ended=false;
  let assisted=true,pending=null,offer=null;
  function aim(enabled){
    if(assisted===enabled)return;
    assisted=enabled;pending=null;offer=null;
  }
  function set(id,action){
    if(ended||showcase)return;
    if(action==='jump'&&!down.has(id))tap=true;
    if(action)down.set(id,action);else down.delete(id);
  }
  function release(){
    down.clear();tap=false;stamp=undefined;pending=null;
  }
  function frame(now){
    if(ended)return null;
    const dt=stamp===undefined?0:Math.min(100,Math.max(0,now-stamp));
    stamp=now;
    const actions=Array.from(down.values());
    const axis=Number(actions.includes('right'))-Number(actions.includes('left'));
    const skip=!showcase&&!live.tick&&!axis&&!tap&&!actions.includes('jump');
    if(skip)return null;
    credit+=dt*60/1000*(showcase?.68:1);
    const before=live;
    while(credit>=1&&!ended){
      credit--;
      let jump=tap||actions.includes('jump');
      if(pending&&axis!==pending.dir)pending=null;
      if(tap&&offer&&offer.tick===live.tick&&offer.dir===axis&&!pending)pending=offer;
      if(pending){
        jump=live.tick===pending.at;
        if(jump)pending=null;
      }
      const key=showcase?traverseKey(plan.dir,jumpPreview(plan,live,plan.dir)?.perfect):
        traverseKey(axis,jump);
      tap=false;
      live=runTraverse(plan,live,key);
      history.push(key);
      ended=live.finish||live.tick>=traverseLimit;
    }
    if(live===before)return null;
    return {live,bell:before.mask!==live.mask,ended,showcase,
      code:live.finish&&!showcase?packTraverse(history):null};
  }
  function view(){
    const target=nextStop(plan,live);
    const preview=target&&Math.abs(target.at-live.x)<540?
      approach(plan,live,assisted&&!showcase):null;
    offer=preview?.wait?{tick:live.tick,at:live.tick+preview.wait,dir:live.face}:null;
    return {live,target,ended,showcase,ghost:showcase?null:pace[live.tick],preview};
  }
  return {set,release,frame,view,aim};
}
