import { play,keysForTurn } from './dawnMissions.js';

// Never decide a story branch. Only suggest the next command in the selected
// turn-based activity. Each courier may shelter while the other one moves.
export function planSteps(p,mode,initial){
  if(mode!=='rpg'&&mode!=='tactics')return null;
  let queue=[{s:initial,path:''}];
  const seen=new Map();
  for(let i=0;i<queue.length;i++){
    const {s,path}=queue[i];
    if(s.status==='won')return path;
    if(s.status!=='play')continue;
    const scout=mode==='tactics'&&s.units[0]!==p.targets[0];
    const k=mode==='rpg'?[s.turn,s.foe,s.charge,s.guard,s.shatter,s.salve].join('/'):
      [s.turn,...s.units,s.flare].join('/');
    if(seen.get(k)>=s.hp)continue;
    seen.set(k,s.hp);
    const commands=mode==='rpg'?keysForTurn.rpg:scout?'URDLWX':'urdlWX';
    for(const key of commands){
      const a=play[mode](p,s,key);
      if(a)queue.push({s:a,path:path+key});
    }
  }
  return null;
}
