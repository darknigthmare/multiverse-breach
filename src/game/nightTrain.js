import { nightDispatches } from './nightDispatches.js';
import { wireRecord } from './copperLine.js';
import { lastPost } from './swallowLetters.js';

export const moves = ['L','F','G','X','R'];
export const decisions = ['C','V'];
export const LIFE = 6, MAX_SPARKS = 3;

export function trainFight(post,box){
  const script=nightDispatches[post.id], final=post.id===lastPost;
  if(!script||!['A','B'].includes(box))return null;
  const {guardian}=script;
  const points=guardian?11+post.sector:8+post.sector;
  return {id:post.id,box,script,sector:post.sector,final,guardian,
    stages:final?[11,12,14]:[points,points+1],
    limit:final?21:guardian?16:12+post.sector,
    // Address and relay cells are part of the published flight map.
    relay:post.field.sparks,gate:post.field.cells.indexOf(box)};
}

export function boarding(fight){
  return {phase:0,foe:fight.stages[0],hp:LIFE,lane:1,turn:0,energy:0,guarded:false,
    fork:null,status:'fight',path:'',hits:0,parries:0};
}

// A red stripe foretells a hit after the player's action. The fight waits
// for input. Replaying a receipt must not depend on frame rate or locale.
export function forecast(fight,s){
  const {score}=fight.script;
  const index=(s.turn+s.phase*2)%score.length;
  const raw=Number(score[index]);
  let mask=fight.box==='B'?((raw&1)<<2)|(raw&2)|((raw&4)>>2):raw;
  const target=(fight.relay[(s.turn+s.phase)%3]+fight.gate+s.turn+2*s.phase)%3;
  const storm=s.phase>0 && (fight.guardian||fight.sector>=2);
  if(storm && (s.turn+s.phase)%4===0)mask|=1<<target;
  const power=s.phase===2?3:2;
  // Later chapters add a tracking sweep, a precision strike that bypasses
  // a guard, and a drain. The final moth borrows all three attacks.
  const type=fight.final?1+(s.turn%3):fight.sector;
  const special=s.turn%3===2 || (storm && s.turn%3===1);
  if(type===1 && special)mask|=1<<s.lane;
  const pierce=type===2 && special;
  if(pierce)mask=1<<target;
  return {mask,target,power,pierce,drain:type===3 && special,tracking:type===1 && special};
}
export function canPlay(s,key){
  if(s.status==='fork')return decisions.includes(key);
  if(s.status!=='fight')return false;
  switch(key){
  case 'L':return s.lane>0;
  case 'R':return s.lane<2;
  case 'G':return !s.guarded;
  case 'F':return true;
  case 'X':return s.energy>=MAX_SPARKS;
  default:return false;
  }
}
export function playTurn(fight,s,key){
  if(!canPlay(s,key))return null;
  const path=s.path+key;
  if(s.status==='fork'){
    // The bell primes a public counterattack. The veil shelters an unnamed
    // passenger and mends the train. Neither choice consumes a combat turn.
    return {...s,status:'fight',fork:key,path,hp:key==='V'?Math.min(LIFE,s.hp+3):s.hp,
      energy:key==='C'?MAX_SPARKS:s.energy,guarded:false,event:null};
  }
  const cue=forecast(fight,s), lane=s.lane+Number(key==='R')-Number(key==='L');
  const threat=Boolean(cue.mask & (1<<lane)), aligned=cue.target===lane;
  const parry=key==='G' && threat && !cue.pierce;
  const hit=threat && !parry && key!=='X';
  const damage=hit?Math.max(1,cue.power-Number(s.fork==='V')):0;
  const heal=key==='X' && fight.box==='B'?2:0;
  const hp=Math.max(0,Math.min(LIFE,s.hp+heal)-damage);
  let dealt=0, energy=s.energy;
  if(key==='X'){
    dealt=fight.box==='A'?6:4;
    energy=0;
  }else if(key==='F'){
    dealt=aligned?4:1;
    if(aligned)energy++;
  }else if(parry){
    dealt=2+Number(s.fork==='C');
    energy+=2;
  }else if(key==='L'||key==='R'){
    if(!threat)energy++;
    if(aligned)dealt=2;
  }
  if(hit && cue.drain)energy=0;
  energy=Math.min(MAX_SPARKS,energy);
  const turn=s.turn+1;
  let foe=Math.max(0,s.foe-dealt),phase=s.phase,status='fight';
  const broken=foe===0;
  if(!hp)status='lost';
  else if(broken){
    if(phase+1===fight.stages.length)status='won';
    else{
      foe=fight.stages[++phase];
      if(!s.fork)status='fork';
    }
  }
  if(turn>=fight.limit && status!=='won')status='lost';
  return {lane,hp,phase,turn,energy,foe,status,path,fork:s.fork,guarded:key==='G',
    hits:s.hits+Number(hit),parries:s.parries+Number(parry),
    event:{target:cue.target,key,parry,damage,heal:Math.min(heal,LIFE-s.hp),dealt:Math.min(dealt,s.foe),broken,drained:hit&&cue.drain}};
}

export function replayTrain(fight,path){
  if(!fight || typeof path!=='string' || path.length>fight.limit+1)return null;
  let s=boarding(fight);
  for(const key of path){
    s=playTurn(fight,s,key);
    if(!s)return null;
  }
  return s;
}

// Hints are requested explicitly. Explore only the fixed, short turn horizon
// and prune states already reached on the same beat with more life.
export function trainHint(fight,state,choice='C'){
  if(!['fork','fight'].includes(state.status))return null;
  const seen=new Map();
  function find(s){
    if(s.status==='won')return s.path.slice(state.path.length);
    if(s.status==='lost')return null;
    if(s.status==='fork')return find(playTurn(fight,s,choice));
    const hash=[s.turn,s.lane,s.phase,s.foe,s.energy,+s.guarded].join('/');
    if(seen.get(hash)>=s.hp)return null;
    seen.set(hash,s.hp);
    const candidates=moves.map(key=>playTurn(fight,s,key)).filter(Boolean);
    const value=a=>a.event.dealt*2+a.energy-a.event.damage*3;
    candidates.sort((a,b)=>value(b)-value(a));
    for(const next of candidates){
      const route=find(next);
      if(route)return route;
    }
    return null;
  }
  return decisions.includes(choice)?find(state):null;
}
export function nightRecord(progress,post,box){
  const fight=trainFight(post,box);
  if(!fight||!wireRecord(progress,post.field,box)?.done)return null;
  const entry=progress?.nightTrain?.[post.id]?.[box];
  const proof=choice=>{
    const win=replayTrain(fight,entry?.[choice]);
    return win?.status==='won'&&win.fork===choice?win:null;
  };
  const C=proof('C'),V=proof('V');
  const draft=replayTrain(fight,entry?.draft);
  return {C,V,latest:entry?.latest==='V'?V||C:C||V,
    draft:draft&&draft.status!=='won'?draft:null};
}

export function trainBook(progress,visible){
  const rows=new Map(),missing=[];
  let wins=0,branches=0,places=0,perfect=0;
  for(const post of visible){
    const row={A:nightRecord(progress,post,'A'),B:nightRecord(progress,post,'B')};
    rows.set(post.id,row);
    const won=Object.values(row).filter(r=>r?.latest);
    if(won.length)places++;
    else if(post.id!==lastPost && nightDispatches[post.id].guardian)missing.push(post);
    wins+=won.length;
    for(const result of won){
      branches+=Number(!!result.C)+Number(!!result.V);
      if(result.C?.hits===0||result.V?.hits===0)perfect++;
    }
  }
  return {rows,missing,wins,branches,places,perfect};
}

export function saveTrain(progress,visible,id,box,path){
  const post=visible.find(p=>p.id===id);
  if(!post)return progress;
  const record=nightRecord(progress,post,box);
  if(!record || (id===lastPost && trainBook(progress,visible).missing.length))return progress;
  const s=replayTrain(trainFight(post,box),path);
  if(!s)return progress;
  const entry={C:record.C?.path,V:record.V?.path,latest:record.latest?.fork,draft:path};
  if(s.status==='won'){
    const best=record[s.fork];
    if(!best||s.hits<best.hits||(s.hits===best.hits&&s.turn<best.turn))entry[s.fork]=path;
    entry.latest=s.fork;
    delete entry.draft;
  }
  const nightTrain={...progress.nightTrain,[id]:{...progress.nightTrain?.[id],[box]:entry}};
  return {...progress,nightTrain};
}
