import { arcadeStep } from '../../src/game/mosaicArcades.js';
import { courtFor, courtPath, courtDoors } from '../../src/game/mosaicArcadesCourt.js';

export function courtVisit(plan,initial,exit=1){
  const room=courtFor(plan),milestones={};
  let s=initial,moves='';
  function press(key){
    const next=arcadeStep(plan,s,key);
    if(next===s)throw Error(plan.room.world+' blocked on '+key+' at '+s.turn);
    s=next;moves+=key;
  }
  press('B');milestones.atrium=s.turn;
  for(let i=0;i<6 && !s.overture;i++){
    const path=courtPath(room,s);
    if(path==null)throw Error('Missing approach in '+plan.room.world);
    for(const key of path)press(key);
    press('E');
    if(!i)milestones.first=s.turn;
  }
  if(!s.overture)throw Error('Incomplete court in '+plan.room.world);
  milestones.glass=s.turn;
  for(const key of courtPath(room,s,courtDoors[exit]))press(key);
  press('B');milestones.crossing=s.turn;
  return {moves,milestones,s};
}
