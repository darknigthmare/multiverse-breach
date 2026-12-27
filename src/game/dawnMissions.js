import { neighbour, keys } from './swallows.js';
import { nightDispatches } from './nightDispatches.js';
import { nightRecord } from './nightTrain.js';

// One immutable timetable per stamped ticket. The coordinates come from the
// existing flight, and the rhythm from the adversary defeated on the roof.
export const legs=['rpg','tactics','kart','fps'];
export const tickRate=20;
export function timetable(post,box,choice){
  if(!['A','B'].includes(box)||!['C','V'].includes(choice))return null;
  const {score,guardian}=nightDispatches[post.id],{field,sector}=post;
  const bell=choice==='C',publicRun=box==='A';
  const seed=field.start+field.cells.indexOf(box)*3+Number(score)+Number(bell)*127;
  const at=n=>Number(score[(n+seed)%score.length]);
  const start=[field.cells.indexOf(box),field.start];
  const goals=publicRun?[0,2]:[2,0];
  const targets=goals.map(i=>field.sparks[bell?i:(i+1)%3]);
  const gates=[];
  let lane=1;
  for(let n=0;n<9+sector;n++){
    lane=(lane+1+(at(n)+n)%2)%3;
    gates.push({lane,block:(lane+1+at(n+2)%2)%3,bend:((at(n+1)-4)/3)*(publicRun?1:-1)});
  }
  const waves=[];
  for(let n=0;n<6+sector;n++){
    const leader=guardian&&n===5+sector;
    const hp=leader?4:1+Number((n+seed)%4===0);
    const spawn=n*(39-sector*2);
    waves.push({n,spawn,deadline:spawn+(leader?96:62)-sector*2,hp,leader,
      x:175+((seed%73+n*193+at(n)*45)%650),y:168+at(n+1)*28,sign:at(n)%2?1:-1});
  }
  return {post,box,choice,publicRun,bell,seed,start,targets,gates,waves,at,guardian,sector,
    // Both branches keep the same record slots after filtering worlds or switching language.
    slot:box+choice,shield:bell?2:4,ammo:publicRun?5:4};
}

export function embark(p,mode){
  const base={turn:0,status:'play',hp:p.shield,hits:0};
  if(mode==='rpg')return {...base,hp:p.bell?12:16,foe:22+p.sector*3+Number(p.guardian)*4,
    charge:p.bell?1:0,salve:!p.publicRun,guard:false,shatter:0};
  if(mode==='tactics')return {...base,units:[...p.start],flare:true};
  if(mode==='kart')return {...base,lane:1,x:1,v:0,metres:0,next:0,parcel:0,boost:0,brake:0,flash:0};
  if(mode==='fps')return {...base,rounds:p.ammo,reload:0,guard:0,heat:0,flash:0,hit:0,shield:true,
    drones:p.waves.map(a=>a.hp),kills:0};
  return null;
}
export function duelCue(p,s){
  const raw=p.at(s.turn);
  return {hit:raw<3?1:raw>5?5:3,armour:raw%2===0&&s.shatter===0};
}
export function duel(p,s,key){
  if(s.status!=='play')return null;
  const {hit,armour}=duelCue(p,s);
  const a={...s,turn:s.turn+1,guard:false,shatter:Math.max(0,s.shatter-1)};
  let dealt=0,damage=hit;
  if(key==='F'){
    dealt=armour?1:4+Number(p.publicRun);a.charge++;
  }else if(key==='G'&&!s.guard){
    dealt=hit>=3?3:1;damage=0;a.guard=true;a.charge+=hit===5?2:1;
  }else if(key==='X'&&s.charge>=3){
    dealt=p.bell?10:8;a.shatter=2;a.charge-=3;damage=0;
    if(!p.bell)a.hp=Math.min(16,a.hp+3);
  }else if(key==='H'&&s.salve){
    damage=0;a.hp=Math.min(p.bell?12:16,a.hp+6);a.salve=false;
  }else return null;
  a.foe=Math.max(0,s.foe-dealt);
  a.charge=Math.min(3,a.charge);
  if(!a.foe)damage=0;
  a.hp=Math.max(0,a.hp-damage);
  a.hits+=Number(damage>0);
  a.effect={dealt:Math.min(dealt,s.foe),damage};
  if(!a.foe)a.status='won';
  else if(!a.hp||a.turn>=14)a.status='lost';
  return a;
}

// The active piece alone breaks cover. The other courier stays behind the
// parapet. Move either courier each turn, with uppercase/lowercase receipts.
export function exposed(p,s,index){
  const col=(s.turn+p.seed)%7;
  return index%7===col||(p.sector>=2&&Math.floor(index/7)===(p.at(s.turn)+s.turn)%6);
}
export function escort(p,s,key){
  if(s.status!=='play')return null;
  const who=key===key.toUpperCase()?0:1,dir=keys.indexOf(key.toUpperCase());
  const a={...s,turn:s.turn+1,units:[...s.units]};
  if(dir>=0){
    const dest=neighbour(s.units[who],dir);
    const tile=p.post.field.cells[dest];
    if(!tile||tile==='#')return null;
    a.units[who]=dest;
    if(exposed(p,s,dest)){a.hp--;a.hits++;}
  }else if(key==='X'&&s.flare){
    a.flare=false;a.hp+=p.publicRun?1:2;
  }else if(key!=='W')return null;
  if(!a.hp||a.turn>40)a.status='lost';
  else if(a.units.every((x,j)=>x===p.targets[j]))a.status='won';
  else if(a.turn===40)a.status='lost';
  return a;
}

export const gateGap=48;
export const finishLine=p=>(p.gates.length+0.55)*gateGap;
export const kartLimit=p=>Math.ceil(finishLine(p)*.87);
export const quota=p=>p.gates.length-(p.publicRun?2:3);
export function kart(p,s,key){
  if(s.status!=='play'||!['','L','C','R','B'].includes(key))return null;
  const lane=key&&key!=='B'?'LCR'.indexOf(key):s.lane;
  const brake=key==='B'?8:Math.max(0,s.brake-1);
  const v=(s.v+(lane-s.x)*.115)*.66;
  const x=s.x+v, speed=brake?.78:s.boost?1.84:1.26;
  const a={...s,x,v,lane,brake,turn:s.turn+1,metres:s.metres+speed,boost:Math.max(0,s.boost-1),
    flash:Math.max(0,s.flash-1)};
  const gate=p.gates[s.next];
  if(gate&&a.metres>=(s.next+1)*gateGap){
    a.next++;
    if(Math.abs(x-gate.lane)<(p.bell?.43:.5)){
      a.parcel++;a.boost=p.bell?15:11;
    }else if(Math.abs(x-gate.block)<.5){
      a.hits++;a.hp--;a.brake=10;a.flash=8;a.boost=0;
    }
  }
  if(!a.hp||a.turn>kartLimit(p))a.status='lost';
  else if(a.metres>=finishLine(p))a.status=a.parcel>=quota(p)?'won':'lost';
  return a;
}

// Coordinates in a 1000 x 560 camera. Rendering and hit testing project the
// same drone at the same tick, including after a pause or a saved replay.
export function contacts(p,s){
  const list=[];
  for(const w of p.waves){
    if(w.spawn>s.turn||!s.drones[w.n])continue;
    const age=s.turn-w.spawn, z=age/(w.deadline-w.spawn);
    const r=(w.leader?74:48)+34*z;
    list.push({...w,z,r,x:w.x+Math.sin(age*.12)*w.sign*(p.bell?65:48),y:w.y+z*85+23*Math.sin(age*.17),
      health:s.drones[w.n]});
  }
  return list;
}
export const shot=(x,y)=>(Math.round(x)*561+Math.round(y)).toString(36);
export const aim=code=>[Math.floor(parseInt(code,36)/561),parseInt(code,36)%561];
export function sentry(p,s,key){
  if(s.status!=='play')return null;
  const a={...s,turn:s.turn+1,drones:[...s.drones],heat:Math.max(0,s.heat-1),guard:Math.max(0,s.guard-1),
    reload:Math.max(0,s.reload-1),flash:Math.max(0,s.flash-1),hit:Math.max(0,s.hit-1)};
  if(s.reload===1)a.rounds=p.ammo;
  if(key==='G'&&s.shield){a.shield=false;a.guard=p.bell?38:64;}
  else if(key==='R'&&!s.reload&&s.rounds<p.ammo)a.reload=p.bell?13:19;
  else if(key){
    if(s.reload||s.heat||!s.rounds||!/^[a-z0-9]{1,4}$/.test(key)||parseInt(key,36)>561560)return null;
    const [x,y]=aim(key);
    a.rounds--;a.heat=4;a.flash=3;a.last=[x,y];
    const hit=contacts(p,s).find(d=>Math.hypot(d.x-x,d.y-y)<=d.r);
    if(hit){
      if(!--a.drones[hit.n]){a.kills++;if(hit.leader)a.bossDown=true;}
      a.hit=4;
    }
  }
  for(const w of p.waves){
    if(w.deadline===a.turn&&a.drones[w.n]){
      a.drones[w.n]=0;
      if(!s.guard&&!a.guard){a.hp=Math.max(0,a.hp-(w.leader?2:1));a.hits++;}
    }
  }
  if(!a.hp)a.status='lost';
  else if(a.drones.every(n=>n===0)){
    const boss=p.waves.at(-1);
    a.status=a.kills>=p.waves.length-1&&(!boss.leader||a.bossDown)?'won':'lost';
  }
  return a;
}

export const play={rpg:duel,tactics:escort,kart,fps:sentry};
export const timed=mode=>mode==='kart'||mode==='fps';
export function recordTick(path,tick,key){
  return key?path+tick.toString(36)+'.'+key+',':path;
}
export function playback(p,mode,receipt){
  let s=embark(p,mode);
  if(!s||!receipt||typeof receipt.path!=='string')return null;
  const {path,tick}=receipt;
  if(!timed(mode)){
    if(path.length>40)return null;
    for(const key of path){
      s=play[mode](p,s,key);
      if(!s)return null;
    }
  }else{
    if(path.length>4800||!Number.isInteger(tick)||tick<0||
       tick>(mode==='kart'?kartLimit(p)+1:p.waves.at(-1).deadline))return null;
    let pos=0;
    const events=path.split(',');
    if(events.pop()!=='')return null;
    for(let n=0;n<tick;n++){
      const tag=n.toString(36)+'.';
      const hasInput=events[pos]?.startsWith(tag);
      const key=hasInput?events[pos++].slice(tag.length):'';
      if(hasInput&&!key)return null;
      s=play[mode](p,s,key);
      if(!s)return null;
    }
    if(pos!==events.length)return null;
  }
  return s;
}

export function dawnBook(progress,p,train=nightRecord(progress,p.post,p.box)){
  const entry=progress?.dawnLine?.[p.post.id]?.[p.slot];
  if(!train?.[p.choice])return null;
  const wins=[];
  for(const mode of legs){
    const state=playback(p,mode,entry?.[mode]);
    if(state?.status!=='won')break;
    wins.push(state);
  }
  const draft=entry?.draft;
  const resume=draft&&wins.length<legs.length&&draft.mode===legs[wins.length]&&playback(p,draft.mode,draft);
  return {wins,draft:resume?.status==='play'?draft:null};
}
export function saveDawn(progress,p,mode,receipt){
  const book=dawnBook(progress,p);
  const n=legs.indexOf(mode);
  if(!book||n<0||n>book.wins.length)return progress;
  const state=playback(p,mode,receipt);
  if(!state||state.status==='lost')return progress;
  const id=p.post.id,all=progress.dawnLine,rows=all?.[id];
  const entry={...rows?.[p.slot]},data={path:receipt.path,tick:state.turn};
  if(state.status==='won'){
    const best=book.wins[n];
    if(best&&(best.hits<state.hits||best.hits===state.hits&&best.turn<=state.turn))return progress;
    entry[mode]=data;
    if(n===book.wins.length)delete entry.draft;
  }else if(n===book.wins.length)entry.draft={mode,...data};
  else return progress;
  return {...progress,dawnLine:{...all,[id]:{...rows,[p.slot]:entry}}};
}

export const keysForTurn={rpg:'FGXH',tactics:'URDLurdlWX'};

// A finished route counts once per address and decision. A location counts
// just once, regardless of how many endings were replayed there.
export function dawnLedger(progress,visible,train){
  const stops=[];
  let places=0,journeys=0,wins=0;
  for(const post of visible){
    let served=false;
    const runs=[];
    const row=train.rows.get(post.id);
    for(const box of ['A','B'])for(const choice of ['C','V']){
      if(!row?.[box]?.[choice])continue;
      const p=timetable(post,box,choice);
      const book=dawnBook(progress,p,row[box]);
      const count=book.wins.length;
      wins+=count;
      if(count===legs.length){served=true;journeys++;}
      runs.push({box,choice,slot:p.slot,count,paused:!!book.draft});
    }
    if(served)places++;
    if(runs.length)stops.push({post,runs,served});
  }
  return {stops,places,journeys,wins};
}
