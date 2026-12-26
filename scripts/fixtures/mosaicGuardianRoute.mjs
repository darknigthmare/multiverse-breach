import { guardianArena, guardianMove, startGuardian, strikePower } from '../../src/game/mosaicGuardians.js';

// Test-only search. A breadth layer has a single time/attack phase. More
// health dominates fewer hearts at the same cell with the same shield.
export function findGuardianRoute(room,expert=false,stance='ward',perfect=false){
  const arena=guardianArena(room);
  let layer=[[startGuardian(arena,expert,stance),'']];
  for(let turn=0;turn<70 && layer.length;turn++){
    const visits=new Map();
    for(const [prev,path] of layer){
      const distance=p=>Math.abs(p%13-6)+Math.abs(Math.floor(p/13)-4);
      for(const action of 'EURDL'){
        const s=guardianMove(arena,prev,action);
        if(s===prev || !s.life || (perfect && s.life<prev.life))continue;
        if(!s.boss)return path+action;
        if(distance(s.at)>5)continue;
        const key=(((s.at*10+s.boss)*10+s.hits)*2+Number(s.charged));
        if((visits.get(key)?.[0].life||0)<s.life)visits.set(key,[s,path+action]);
      }
    }
    // Prefer promising states when demonstrating a fight. Test correctness
    // by replaying the commands, without claiming minimum turn counts.
    const score=s=>s.boss*10-strikePower(s)*3-s.life*2-Number(s.charged);
    layer=Array.from(visits.values()).sort(([a],[b])=>score(a)-score(b)).slice(0,42);
  }
  return null;
}
