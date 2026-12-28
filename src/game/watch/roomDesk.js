import { roomStudy } from './roomStudy.js';
import { roomPlan } from './roomPlans.js';
import { watchNeedles,watchTurns,watches } from './round.js';

// The puzzle state commits immediately. Only the visible shafts take time
// to move. Signed transmission ratios disambiguate a reverse half-turn
// and the 3 -> 0 crossing. Consecutive taps retarget the running motion.
export function roomDesk(plan,post,dials,events={},notify){
  const room=roomPlan(plan,post);
  const study=roomStudy(room,events.notebook,notify,events.cue);
  let turns=watchNeedles(dials),motion=null;
  function settle(){
    if(!motion)return;
    turns=watchNeedles(motion.end);
    motion=null;
  }
  function turn(key,end){
    const k=watchTurns.indexOf(key);
    const from=turns;
    const target=motion?.target||turns;
    const delta=watches[room.code].gears[k%3];
    motion={from,target:target.map((n,i)=>n+(k<3?1:-1)*delta[i]),end,t:0};
  }
  function tick(ms,still){
    study.tick(ms,still);
    if(!motion)return;
    motion.t=Math.min(1,motion.t+ms/221);
    if(still||motion.t>=1){settle();return;}
    const {from,target,t}=motion,u=t*t*(3-2*t);
    turns=from.map((n,i)=>n+(target[i]-n)*u);
  }
  function snapshot(){
    const visit=study.snapshot();
    return {room,turns,moving:Boolean(motion||visit.walking),...visit};
  }
  return {room,study,turn,tick,settle,snapshot};
}
