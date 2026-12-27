import { dawnBook,legs,timetable } from './dawnMissions.js';
import { sealPlaces } from './sealPlaces.js';

export const bouts=['duel','anchor','relay'];
export const keys={left:1,right:2,jump:4,strike:8,guard:16,burst:32};
export const inputs='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export const deliveries=[1,2,0,2,1,0];
export const holdTime=15;
export const duration=60*60;
const floor=444;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const triangle=n=>1-Math.abs(120-(n%240))/60;
export function decks(p,mode,tick){
  if(mode==='duel')return [[500,floor,500]];
  const {pier:[a,b],lifts}=sealPlaces[p.post.id];
  const base=[(a+b)/2,floor,(b-a)/2];
  return [base,...lifts.map(([x,y,r,u,v],n)=>{
    const phase=tick+p.seed%240+n*(p.bell?36:0);
    return [x+u*triangle(phase),y+v*triangle(phase+60),r];
  })];
}
function actor(p,enemy){
  const max=enemy?168+10*p.sector+(p.guardian?20:0):p.bell?105:128;
  return {x:enemy?720:280,y:floor,vx:0,vy:0,dir:enemy?-1:1,deck:0,jumps:2,
    hp:max,max,wear:0,stocks:2,stun:0,guard:0,safe:0,charge:enemy?0:p.bell?2:1,
    swing:0,heavy:false,cool:0,wind:0,kind:'',hits:0};
}
export function readySeal(p){
  return {you:actor(p,false),foe:actor(p,true),tick:0,status:'play',previous:0,delivered:0,stamp:0,
    turn:0,effect:null,parries:0};
}

function move(f,dir,jump,arena,old,duel,speed){
  if(f.deck>=0){
    const deck=arena[f.deck],prev=old[f.deck];
    f.x+=deck[0]-prev[0];f.y=deck[1];
  }
  if(jump&&f.jumps>0&&!f.stun){
    f.vy=-14;f.jumps--;f.deck=-1;
  }
  f.vx=f.stun?f.vx*.955:f.vx*.63+dir*speed*.37;
  f.x+=f.vx;
  if(duel)f.x=clamp(f.x,48,952);
  if(f.deck>=0&&Math.abs(f.x-arena[f.deck][0])>arena[f.deck][2]+7){
    f.deck=-1;f.jumps=1;
  }
  if(f.deck>=0)return;
  f.vy+=.56;
  f.y+=f.vy;
  if(f.y<110){f.y=110;f.vy=0;}
  let landing=-1;
  for(let n=0;n<arena.length;n++){
    const [x,y,r]=arena[n];
    if(f.vy>=0&&Math.abs(f.x-x)<=r+7&&f.y>=y&&f.y-f.vy<=old[n][1]&&
      (landing===-1||y<arena[landing][1]))landing=n;
  }
  if(landing>=0){f.deck=landing;f.jumps=2;f.vy=0;f.y=arena[landing][1];}
}
function charge(f,n){f.charge=Math.min(3,f.charge+n);}
function strike(s,p,mode,attacker,target,heavy){
  const ai=attacker===s.foe,sign=attacker.dir;
  attacker.swing=heavy?18:12;attacker.heavy=heavy;
  attacker.cool=ai?36-p.sector*2:heavy?39:23;
  if(heavy)attacker.charge=0;
  const reach=heavy?187:128;
  const distance=(target.x-attacker.x)*sign;
  if(distance>reach||distance< -22||Math.abs(attacker.y-target.y)>(heavy?126:86)||target.safe)return;
  const guarded=target.guard>0;
  const style=sealPlaces[p.post.id].style;
  const perfect=ai&&guarded&&target.guard<=((p.publicRun?9:15)+(style==='feint'?4:0));
  s.effect={x:target.x-sign*22,y:target.y-64,at:s.tick,
    type:perfect?'parry':guarded?'guard':ai?'hurt':heavy?'burst':'hit'};
  if(perfect){
    s.parries++;charge(target,3);
    attacker.stun=35;attacker.swing=0;attacker.cool=52;return;
  }
  if(guarded&&!heavy){
    if(ai)charge(target,1);
    attacker.cool+=8;return;
  }
  if(!ai&&!heavy)charge(attacker,1);
  attacker.hits++;
  target.stun=guarded?6:heavy?17:10;
  target.guard=0;target.swing=0;
  const damage=ai?(heavy?31:17)+p.sector:(heavy?(p.bell?36:30):p.publicRun?14:12);
  if(mode==='duel'){
    target.hp=Math.max(0,target.hp-(guarded?(ai&&style==='guard'?0:5):damage));
    target.vx=sign*(heavy?10:4);
    if(!target.hp)s.status=ai?'lost':'won';
  }else{
    target.wear+=guarded?(ai&&style==='guard'?0:6):damage;
    target.vx=sign*(guarded?4:(heavy?12:5)+target.wear*(heavy?.13:.072));
    target.vy=heavy?-8:-4;target.deck=-1;target.jumps=1;
    target.stun=heavy?23:14;
  }
}
function enemyPlan(s,p,mode,arena){
  const a=s.foe,u=s.you;
  const [x,,r]=arena[0];
  const lost=Math.abs(a.x-x)>r-20;
  const dir=Math.sign((lost?x:u.x)-a.x);
  const gap=Math.abs(u.x-a.x);
  const style=sealPlaces[p.post.id].style;
  const jump=mode!=='duel'&&a.jumps>0&&a.vy>=0&&(lost?a.y>402:u.y<a.y-99&&gap<235);
  a.guard=0;
  if(a.stun)return [0,false];
  if(a.wind){
    a.wind--;
    if(!a.wind)strike(s,p,mode,a,u,a.kind!=='jab');
    if(a.kind==='dash'&&a.wind<=9)return [a.dir*2.7,false];
    return [0,a.kind==='rise'&&a.wind===13&&u.y<a.y-65];
  }
  a.dir=Math.sign(u.x-a.x)||a.dir;
  if(a.deck>0&&u.y>a.y+75){a.deck=-1;a.y+=5;a.jumps=1;}
  if(lost)return [dir,jump];
  if(a.cool){
    if(style==='guard'&&a.cool<20&&gap<155)a.guard=1;
    if(style==='feint'&&a.cool>=14&&gap<125&&Math.abs(a.x-x)<r-80)return [-dir,false];
    return [gap>170?dir:0,jump];
  }
  const special=(s.turn+p.sector)%3===1||p.guardian&&s.turn%2===0;
  const kind=special?style:'jab';
  if(gap<(kind==='dash'?251:special?156:112)&&Math.abs(u.y-a.y)<(special?155:87)){
    s.turn++;a.kind=kind;a.wind=(special?34:22)-p.sector*2;
    return [0,false];
  }
  return [gap>68?dir:0,jump];
}
function recover(s,p,f,enemy,mode){
  if(f.y<582&&f.x> -75&&f.x<1075)return;
  const stocks=f.stocks-1;
  if(!stocks&&!(enemy&&mode==='relay')){f.stocks=0;s.status=enemy?'won':'lost';return;}
  const fresh=actor(p,enemy);
  Object.assign(f,fresh,{stocks:enemy&&mode==='relay'?2:stocks,safe:56,cool:enemy?52:0});
}
// One call consumes exactly one input sample. The live fight and the proof
// reader each own a fresh mutable scene. No timestamps enter the simulation.
export function stepSeal(p,mode,s,mask){
  if(s.status!=='play')return;
  const u=s.you,a=s.foe,duel=mode==='duel',arena=decks(p,mode,s.tick+1),old=decks(p,mode,s.tick);
  s.tick++;
  for(const f of [u,a])for(const field of ['stun','cool','swing','safe'])if(f[field]>0)f[field]--;
  u.guard=!u.stun&&!u.swing&&(mask&keys.guard)?u.guard+1:0;
  if(!u.stun)u.dir=Math.sign(a.x-u.x)||u.dir;
  if(!u.stun&&!u.cool&&!u.guard){
    if(mask&keys.burst&&u.charge===3)strike(s,p,mode,u,a,true);
    else if(mask&keys.strike)strike(s,p,mode,u,a,false);
  }
  if(s.status!=='play')return;
  const [chase,leap]=enemyPlan(s,p,mode,arena);
  if(s.status!=='play')return;
  const dir=Number(!!(mask&keys.right))-Number(!!(mask&keys.left));
  const jump=(mask&keys.jump)&&!(s.previous&keys.jump);
  const drop=jump&&u.deck>0&&u.guard;
  if(drop){u.deck=-1;u.y+=4;u.jumps=1;}
  const style=sealPlaces[p.post.id].style;
  if(style==='rise'&&u.deck>=0&&!u.stun&&!drop&&jump)u.jumps=3;
  move(u,dir,jump&&!drop,arena,old,duel,u.guard?1.8:style==='dash'?7.1:6.25);
  move(a,chase,leap,arena,old,duel,3.2+p.sector*.31);
  if(duel&&Math.abs(u.y-a.y)<88&&Math.abs(u.x-a.x)<74){
    const mid=clamp((u.x+a.x)/2,85,915),offset=(a.x<u.x?-37:37);
    u.x=mid-offset;a.x=mid+offset;
  }
  s.previous=mask;
  if(!duel){
    recover(s,p,u,false,mode);
    if(s.status==='play')recover(s,p,a,true,mode);
    if(mode==='relay'){
      const onMark=u.deck===deliveries[s.delivered]&&Math.abs(u.x-arena[u.deck][0])<52;
      s.stamp=onMark?s.stamp+1:0;
    }
    if(s.stamp===holdTime){
      s.stamp=0;
      s.delivered++;
      s.effect={x:u.x,y:u.y-58,at:s.tick,type:'seal'};
      if(s.delivered===deliveries.length)s.status='won';
    }
  }
  if(s.tick>=duration&&s.status==='play')s.status='lost';
}

export function readSeal(p,mode,path){
  if(!bouts.includes(mode)||typeof path!=='string'||path.length>duration)return null;
  const s=readySeal(p);
  for(const c of path){
    const input=inputs.indexOf(c);
    if(input<0||s.status!=='play')return null;
    stepSeal(p,mode,s,input);
  }
  return s;
}
export function sealBook(progress,p){
  if(dawnBook(progress,p)?.wins.length!==legs.length)return null;
  const row=progress.sealLine?.[p.post.id]?.[p.slot];
  const wins={};
  for(const mode of bouts){
    if(mode!=='duel'&&!wins.duel)break;
    const run=readSeal(p,mode,row?.[mode]);
    if(run?.status==='won')wins[mode]=run.tick;
  }
  const draft=row?.draft;
  const paused=draft?.path&&(draft.mode==='duel'||wins.duel)&&readSeal(p,draft.mode,draft.path);
  const choice=wins.duel&&bouts.slice(1).includes(row.choice)?row.choice:null;
  return {wins,choice,draft:paused?.status==='play'?draft:null,
    medal:bouts.slice(1).includes(row?.medal)&&wins[row.medal]?row.medal:null};
}
export function saveSeal(progress,p,mode,path){
  const book=sealBook(progress,p);
  if(!book||!bouts.includes(mode)||mode!=='duel'&&!book.wins.duel)return progress;
  const s=readSeal(p,mode,path);
  if(!s)return progress;
  const id=p.post.id,all=progress.sealLine,rows=all?.[id],row={...rows?.[p.slot]};
  if(mode!=='duel'){
    row.choice=mode;
    if(s.status==='won'&&!book.wins[mode])row.medal=mode;
  }
  if(s.status==='won'&&(!book.wins[mode]||book.wins[mode]>s.tick))row[mode]=path;
  if(s.status==='play'&&path)row.draft={mode,path};
  else delete row.draft;
  return {...progress,sealLine:{...all,[id]:{...rows,[p.slot]:row}}};
}

export function wearSeal(progress,p,mode){
  if(!bouts.slice(1).includes(mode)||!sealBook(progress,p)?.wins[mode])return progress;
  const id=p.post.id,all=progress.sealLine,rows=all[id];
  return {...progress,sealLine:{...all,[id]:{...rows,[p.slot]:{...rows[p.slot],medal:mode}}}};
}

// Use the visible dawn routes only. Four tickets at the same stop share
// two designs, while their decisions, records and paused fights stay separate.
export function sealAlbum(progress,stops){
  let medals=0,wins=0;
  const pages=[];
  for(const {post,runs} of stops){
    const rewards=new Set(),routes=[];
    for(const r of runs){
      if(r.count!==legs.length)continue;
      const p=timetable(post,r.box,r.choice);
      const book=sealBook(progress,p);
      if(!book)continue;
      const count=Object.keys(book.wins).length;
      for(const path of bouts.slice(1))if(book.wins[path])rewards.add(path);
      wins+=count;
      routes.push({...r,count,paused:!!book.draft});
    }
    medals+=rewards.size;
    if(routes.length)pages.push({post,routes,rewards:[...rewards]});
  }
  return {pages,medals,wins};
}
