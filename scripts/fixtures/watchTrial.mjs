import { beginWatch, beginWatchTrial, watchStep, watchForecast, watchActions } from '../../src/game/watchCampaign.js';

// Simulate the choices visible in the order preview. Prefer progress on the
// current test, then distance, health and charge. Backtrack on defeat.
export function watchTrial(plan,slot,first=null){
  return solveFrom(plan,beginWatchTrial(plan,slot),first);
}
export function masteredRoute(plan,route,gear){
  return solveFrom(plan,beginWatch(plan,route,gear),null,true);
}
function solveFrom(plan,start,first,train=false){
  const failed=new Set();
  const actions=train?[...watchActions,'skill']:watchActions;
  function solve(s){
    if(s.leg===2)return [];
    const f=watchForecast(plan,s);
    if(!f)return null;
    const tag=[s.leg,s.hp,s.charge,s.local,s.step,s.bound.join(''),s.rift,s.shield,s.cd,s.marks,s.used?.join(''),s.log?.wave,s.spent,s.copied].join(':');
    if(failed.has(tag))return null;
    const options=[];
    const candidates=s.local>=2 ? [null] : !s.local && first!==null ? [first] : [0,1,2];
    for(const k of candidates)for(const action of actions){
      const after=watchStep(plan,s,action,k);
      if(after===s || !after.hp)continue;
      if(train && after.leg>s.leg && !s.spent && action!=='skill')continue;
      const score=after.leg*1000+(after.marks||0)*72+(action==='skill'?120:0)+(after.copied?40:0)+after.step*3+after.hp+after.charge*.12;
      options.push({score,after,action,k});
    }
    options.sort((a,b)=>b.score-a.score);
    for(const {after,action,k} of options){
      const rest=solve(after);
      if(rest)return [[action,k],...rest];
    }
    failed.add(tag);
    return null;
  }
  const route=solve(start);
  if(!route)throw Error(plan.world+' route '+start.route+' failed after '+failed.size+' states');
  return route;
}
