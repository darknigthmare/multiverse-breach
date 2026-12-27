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
export function makeTraverseSession(plan,previous,showcase=false){
  const down=new Map(),history=[],pace=[traverseStart(plan)];
  if(previous?.code)replayTraverse(plan,previous.code,pace);
  let live=traverseStart(plan),tap=false,stamp,credit=0,ended=false;
  function set(id,action){
    if(ended||showcase)return;
    if(action==='jump'&&!down.has(id))tap=true;
    if(action)down.set(id,action);else down.delete(id);
  }
  function release(){
    down.clear();tap=false;stamp=undefined;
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
      const key=showcase?traverseKey(plan.dir,jumpPreview(plan,live,plan.dir)?.perfect):
        traverseKey(axis,tap||actions.includes('jump'));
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
    return {live,target,ended,showcase,ghost:showcase?null:pace[live.tick],
      preview:target&&Math.abs(target.at-live.x)<540?jumpPreview(plan,live):null};
  }
  return {set,release,frame,view};
}
