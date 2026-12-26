import {
  enterSanctum, sanctumFor, sanctumSteps, sanctumStep, sanctumStrike, sanctumThreat
} from '../../src/game/mosaicSanctum.js';

// Walk to the nearest firing lane, deflecting the visible attack whenever
// the following step would land on a warning. No teleports or state edits.
export function sanctumRoute(room,first=0,linked=true,allowBurst=true){
  const plan=sanctumFor(room);
  let s=enterSanctum(plan),moves='';
  function act(key){
    const next=sanctumStep(plan,s,key);
    if(next===s || !next.life)throw Error(room.world+' failed '+moves+' '+key);
    s=next;moves+=key;
  }
  function safe(key){
    const pos=s.at+(sanctumSteps[key]||0);
    while(sanctumThreat(plan,s).hit[pos])act('G');
    act(key);
  }
  function walk(done){
    const queue=[[s.at,'']],seen=new Set([s.at]);
    for(const [at,path] of queue){
      if(done(at)){
        for(const key of path)safe(key);
        return;
      }
      for(const [key,d] of Object.entries(sanctumSteps))if(plan.floor[at+d]&&!seen.has(at+d)){
        seen.add(at+d);queue.push([at+d,path+key]);
      }
    }
    throw Error('Disconnected floor '+room.world);
  }
  function seal(k){
    walk(at=>at===plan.stones[k]);
    safe('E');
  }
  seal(first);
  const next=plan.site.nodes[first].next;
  seal(linked?next:3-first-next);
  while(s.boss){
    if(allowBurst && s.energy>=2)act('F');
    else{
      walk(at=>sanctumStrike(plan,{...s,at}));
      safe('E');
    }
  }
  return moves;
}
