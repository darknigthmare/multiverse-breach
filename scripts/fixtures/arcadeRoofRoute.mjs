import {
  enterArcade,arcadePath,arcadeGoal,arcadeRoofs,residentPath,arcadeStep,roofCalmIn
} from '../../src/game/mosaicArcades.js';

// Route verifier, shared by the Node tests and real keyboard/touch scenarios.
// Follow both elevated crossings and return downstairs before the three trades.
export function arcadeRoofRoute(plan,wing){
  let s=enterArcade(plan,wing),moves='';
  const milestones={};
  const action=key=>{
    const next=arcadeStep(plan,s,key);
    if(next===s)throw Error(plan.room.world+' blocked at '+moves.length+' for '+key);
    moves+=key;
    s=next;
  };
  function path(target){
    const steps=arcadePath(plan,s.at,target,s.high);
    if(steps==null)throw Error(plan.room.world+' no path to '+target);
    for(const key of steps){
      let wait=0;
      while(arcadeStep(plan,s,key)===s && ++wait<=3)action('W');
      action(key);
    }
  }
  const roof=arcadeRoofs(plan);
  const stair=roof.stairs[wing?5:0];
  path(stair);action('H');
  milestones.top=s.turn;
  let missed=0;
  while(s.lights!==7){
    const walk=residentPath(plan,s);
    if(walk==null || ++missed>18)throw Error(plan.room.world+' missed resident');
    if(!walk){
      action('E');
      if(!milestones.talk)milestones.talk=s.turn;
    }else{
      for(const key of walk){
        if(arcadeStep(plan,s,key)===s){action('W');break;}
        action(key);
      }
    }
  }
  path(roof.beacon);
  milestones.relay=s.turn;
  while(roofCalmIn(plan,s))action('W');
  action('E');
  milestones.beacon=s.turn;
  path(stair);action('H');
  milestones.back=s.turn;
  for(let i=0;i<3;i++){
    path(plan.tokens[wing?2-i:i]);
    path(arcadeGoal(plan,s));
    action('E');
  }
  path(arcadeGoal(plan,s));
  return {moves,milestones};
}
