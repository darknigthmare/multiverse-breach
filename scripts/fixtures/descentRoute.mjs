import { descentFor, enterDescent, descentMove, nextRune, isPulse, threat } from '../../src/game/mosaicDescent.js';

// Demonstrate a safe walk, changing direction or waiting whenever necessary.
// A test can force either second marker to check alternative rewards.
export function descentRoute(room,first=0,linked=true) {
  const plan=descentFor(room);
  let s=enterDescent(plan),moves='';
  function act(key){
    const next=descentMove(plan,s,key);
    if(s===next || !next.life)throw Error(room.world+' '+moves+' '+key);
    s=next;moves+=key;
  }
  function walk(target){
    const floor=plan.floors[s.level],queue=[[s.at,'']],seen=new Set([s.at]);
    for(const [at,path] of queue){
      if(at===target){
        for(const key of path){
          const p=s.at+({U:-13,D:13,L:-1,R:1})[key];
          if(isPulse(floor,s.turn,p))act('W');
          act(key);
        }
        act('E');
        return;
      }
      for(const [key,d] of Object.entries({U:-13,D:13,L:-1,R:1}))if(floor.floor[at+d]&&!seen.has(at+d)){
        seen.add(at+d);queue.push([at+d,path+key]);
      }
    }
    throw Error('Disconnected floor '+room.world);
  }
  walk(plan.floors[0].targets[first]);walk(plan.floors[0].exit);
  const k=nextRune(plan,s);
  walk(plan.floors[1].targets[linked?k:3-first-k]);walk(plan.floors[1].exit);
  if(s.linked!==linked)throw Error('Incorrect route');
  while(s.boss && s.round<30){
    const t=threat(plan,s);
    act(s.energy>=3?'F':s.boss<=3+s.attack-t.guard || (t.damage<=2 && !t.guard && s.life>t.damage)?'E':'G');
  }
  return moves;
}
