import { arcadeGoal, arcadePath, arcadeStep, enterArcade, residentPath, atArcadeGoal } from '../../src/game/mosaicArcades.js';
import { stationGoal } from '../../src/game/mosaicArcadesStation.js';
import { arcadeRoofRoute } from './arcadeRoofRoute.mjs';

// Travel from the first market to the next before finishing the delivery.
// Optional roof trip exercises the express timetable unlocked by the beacon.
export function arcadeStationRoute(plan,wing,withRoof=false){
  let s=enterArcade(plan,wing),moves='';
  const milestones={};
  function action(key){
    const next=arcadeStep(plan,s,key);
    if(next===s)throw Error(plan.room.world+' blocked at '+moves.length+' for '+key);
    s=next;moves+=key;
  }
  function path(target){
    const steps=arcadePath(plan,s.at,target,s.high,s.level);
    if(steps==null)throw Error('Missing path to '+target);
    for(const key of steps){
      let wait=0;
      while(arcadeStep(plan,s,key)===s && ++wait<=3)action('W');
      action(key);
    }
  }
  if(withRoof){
    const route=arcadeRoofRoute(plan,wing);
    for(const key of route.moves.slice(0,route.milestones.back))action(key);
    Object.assign(milestones,route.milestones);
  }
  path(plan.tokens[wing?2:0]);path(arcadeGoal(plan,s));action('E');
  action('N');milestones.hall=s.turn;
  while(s.level){
    const goal=stationGoal(plan,s);
    if(atArcadeGoal(plan,s)){
      if(goal.kind==='ride')milestones.departure=s.turn;
      action(goal.action);
      if(goal.action!=='W')milestones[goal.kind]=s.turn;
    }else if(goal.worker){
      for(const key of residentPath(plan,s))action(key);
    }else path(goal.at);
  }
  for(let i=1;i<3;i++){
    path(arcadeGoal(plan,s));action('E');
    path(plan.tokens[wing?2-i:i]);
  }
  path(arcadeGoal(plan,s));
  return {moves,milestones};
}
