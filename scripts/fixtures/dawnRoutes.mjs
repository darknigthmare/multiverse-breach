import { embark,play,timetable,recordTick,contacts,shot,legs } from '../../src/game/dawnMissions.js';
import { planSteps } from '../../src/game/dawnHint.js';
import { posts } from '../../src/game/swallowLetters.js';

export function pilot(p,mode,s){
  if(mode==='kart'){
    const gate=p.gates[s.next];
    return gate&&gate.lane!==s.lane?'LCR'[gate.lane]:'';
  }
  if(!s.rounds&&!s.reload)return 'R';
  const d=contacts(p,s)[0];
  return !s.heat&&!s.reload&&d?shot(d.x,d.y):'';
}
export function solution(p,mode){
  let s=embark(p,mode);
  if(['rpg','tactics'].includes(mode))return {path:planSteps(p,mode,s)};
  let path='';
  while(s.status==='play'){
    const cmd=pilot(p,mode,s);
    path=recordTick(path,s.turn,cmd);
    s=play[mode](p,s,cmd);
  }
  if(s.status!=='won')throw Error(p.post.id+' '+p.slot+' '+mode+' '+JSON.stringify(s));
  return {path,tick:s.turn};
}
export function allRoutes(){
  const data=[];
  for(const post of posts)for(const box of ['A','B'])for(const fork of ['C','V']){
    const p=timetable(post,box,fork);
    data.push({id:post.id,box,fork,place:post.place[0],routes:Object.fromEntries(legs.map(m=>[m,solution(p,m)]))});
  }
  return data;
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('/dawnRoutes.mjs'))console.log(JSON.stringify(allRoutes()));
