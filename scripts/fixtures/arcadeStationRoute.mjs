import { courtVisit } from './arcadeCourtRoute.mjs';
import { arcadeGoal, arcadePath, arcadeStep, enterArcade, residentPath, atArcadeGoal } from '../../src/game/mosaicArcades.js';
import { stationGoal } from '../../src/game/mosaicArcadesStation.js';
import { canSwitch, lineProgress, lastSpan } from '../../src/game/mosaicArcadesLine.js';
import { arcadeRoofRoute } from './arcadeRoofRoute.mjs';

// Travel from the first market to the next before finishing the delivery.
// Optional roof trip exercises the express timetable unlocked by the beacon.
export function allLensPath(cab){
  if(lineProgress(cab).span===lastSpan)return '';
  for(const key of ['R','U','D']){
    if(!canSwitch(cab,key))continue;
    const lane=cab.path.at(-1)+({R:0,U:-1,D:1})[key];
    const lens=cab.route.track[cab.path.length].lens;
    if(lens!==-1 && lens!==lane)continue;
    const suffix=allLensPath({route:cab.route,path:[...cab.path,lane]});
    if(suffix!==null)return key+suffix;
  }
  return null;
}

export function arcadeStationRoute(plan,wing,withRoof=false,scenic=false,withCourt=false,withGallery=false){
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
  if(withCourt||withGallery){
    const visit=courtVisit(plan,s,1,withGallery);
    for(const k of visit.moves)action(k);
    Object.assign(milestones,visit.milestones);
  }
  action('N');milestones.hall=s.turn;
  while(s.level){
    const goal=stationGoal(plan,s);
    if(atArcadeGoal(plan,s)){
      if(goal.kind==='ride')milestones.departure=s.turn;
      if(scenic && goal.kind==='ride' && !goal.wait){
        action(String(goal.dest+4));
        milestones.cab=s.turn;
        const path=allLensPath(s.cab);
        for(const k of path)action(k);
        milestones.vista=milestones.cab+7;
      }else action(goal.action);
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
