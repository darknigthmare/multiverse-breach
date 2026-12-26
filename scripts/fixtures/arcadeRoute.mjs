import { arcadePath, arcadeStep, arcadeGoal, enterArcade } from '../../src/game/mosaicArcades.js';

export function arcadeRoute(plan,wing,collect=true){
  let s=enterArcade(plan,wing),moves='';
  const press=key=>{
    const next=arcadeStep(plan,s,key);
    if(next===s)return false;
    s=next;moves+=key;
    return true;
  };
  function walk(target){
    const path=arcadePath(plan,s.at,target);
    if(path==null)throw Error('Missing path in '+plan.room.world);
    for(const key of path){
      for(let j=0;!press(key);j++){
        if(j>=3 || !press('W'))throw Error('Blocked path in '+plan.room.world);
      }
    }
  }
  for(let i=0;i<3;i++){
    if(collect)walk(plan.tokens[wing?2-i:i]);
    walk(arcadeGoal(plan,s));
    if(!press('E'))throw Error('Bad shopping order');
  }
  walk(arcadeGoal(plan,s));
  return moves;
}
