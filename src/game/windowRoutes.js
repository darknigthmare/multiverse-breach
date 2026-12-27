import { timetable } from './dawnMissions.js';
import { sealBook } from './sealFight.js';
import { windowStories } from './windowStories.js';

export const deliveries=['anchor','relay'];
export const moves={U:-9,L:-1,R:1,D:9,W:0};
export const roofLimit=54, wick=14;
export const homeOf=post=>windowStories[post.id].cells.indexOf('S');
export const startRoof=post=>({at:homeOf(post),turn:0,lit:0,star:false,fuel:wick,broken:0,status:'play'});
export const bridgeOpen=(mode,turn)=>turn%2===Number(mode==='relay');
const unstable=(cells,n)=>1<<cells.slice(0,n).split(':').length;
export function roofTile(post,mode,s,n){
  const cells=windowStories[post.id].cells;
  const tile=cells[n];
  if(tile===':'&&s.broken&unstable(cells,n))return '_';
  if(tile==='='&&!bridgeOpen(mode,s.turn))return 'x';
  return tile;
}
export function stepRoof(post,mode,s,key){
  if(!deliveries.includes(mode)||!s||s.status!=='play'||!Object.hasOwn(moves,key))return null;
  const at=s.at+moves[key];
  if(at<0||at>=63||Math.abs(at%9-s.at%9)>1)return null;
  const waiting=at===s.at,tile=roofTile(post,mode,s,at);
  if(!waiting&&'#_x'.includes(tile))return null;
  const cells=windowStories[post.id].cells;
  const next={...s,at,star:s.star||tile==='*',turn:s.turn+1};
  if('123'.includes(tile)){
    const bit=1<<(Number(tile)-1);
    if(mode==='anchor'||s.lit===bit-1)next.lit|=bit;
  }
  if(mode==='anchor'){
    if(tile==='+'||tile==='S'||next.lit!==s.lit)next.fuel=wick;
    else if(!waiting)next.fuel--;
  }else if(!waiting&&cells[s.at]===':')next.broken|=unstable(cells,s.at);
  if(tile==='S'&&next.lit===7)next.status='won';
  else if(next.turn>=roofLimit||!next.fuel)next.status='lost';
  return next;
}

export function roofReplay(post,mode,path){
  if(!deliveries.includes(mode)||typeof path!=='string'||path.length>roofLimit)return null;
  let s=startRoof(post);
  for(const key of path){
    s=stepRoof(post,mode,s,key);
    if(!s)return null;
  }
  return s;
}

// Breadth first from the current save. For equal positions and bridge
// phases, a later arrival needs more fuel to offer any better outcome.
export function roofHint(post,mode,s,star=false){
  if(!deliveries.includes(mode)||!s||s.status!=='play')return null;
  const queue=[[s,'']],seen=new Map();
  for(let n=0;n<queue.length;n++){
    const [current,path]=queue[n];
    const id=[current.at,current.lit,current.turn%2,current.broken,Number(current.star&&star)].join('.');
    if(seen.get(id)>=current.fuel)continue;
    seen.set(id,current.fuel);
    for(const key of Object.keys(moves)){
      const next=stepRoof(post,mode,current,key);
      if(!next||next.status==='lost')continue;
      if(next.status==='play')queue.push([next,path+key]);
      else if(next.star||!star)return path+key;
    }
  }
  return null;
}

// A winning branch on any verified ticket unlocks that route, never its
// sibling. A later choice of medal does not revoke a completed delivery.
export function roofAccess(progress,post){
  const tickets=progress?.sealLine?.[post.id];
  const access={};
  if(tickets)for(const slot of ['AC','AV','BC','BV']){
    if(access.anchor&&access.relay)break;
    if(!tickets[slot])continue;
    const book=sealBook(progress,timetable(post,...slot));
    for(const mode of deliveries)if(book?.wins[mode]&&!access[mode])access[mode]=slot;
  }
  return access;
}
export function roofJournal(progress,post,access=roofAccess(progress,post)){
  const rows=progress?.roofLine?.[post.id],jobs={};
  for(const mode of deliveries){
    if(!access[mode])continue;
    const entry=rows?.[mode];
    const win=roofReplay(post,mode,entry?.best);
    const star=roofReplay(post,mode,entry?.star);
    const draft=roofReplay(post,mode,entry?.draft);
    jobs[mode]={slot:access[mode],best:win?.status==='won'?win.turn:0,
      star:star?.status==='won'&&star.star?star.turn:0,draft:draft?.status==='play'?entry.draft:''};
  }
  return jobs;
}
export function saveRoof(progress,post,mode,path){
  const s=roofReplay(post,mode,path);
  if(!s)return progress;
  const job=roofJournal(progress,post)[mode];
  if(!job)return progress;
  const all=progress.roofLine,rows=all?.[post.id],row={...rows?.[mode]};
  if(s.status==='won'){
    if(!job.best||s.turn<job.best)row.best=path;
    if(s.star&&(!job.star||s.turn<job.star))row.star=path;
  }
  if(s.status==='play'&&path)row.draft=path;
  else delete row.draft;
  return {...progress,roofLine:{...all,[post.id]:{...rows,[mode]:row}}};
}
