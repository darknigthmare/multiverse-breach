// Couriers of the Nexus. A play is a short list of directions. Record a
// successful delivery only by replaying the directions on the published map.
export const span=7, rows=6;
export const keys=['U','R','D','L'];
export const arrows=['↑','→','↓','←'];
const bends='^>v<';
const offsets=[-span,1,span,-1];
const post='AB';
export function makeFlight(id,map,press=false){
  const cells=map.replaceAll('/','');
  const sparks=[...cells].flatMap((t,i)=>t==='*'?[i]:[]);
  return {id,cells,sparks,press,start:cells.indexOf('S')};
}
export function launch(field){
  return {at:field.start,mask:0,opened:false,turn:0,delivered:'',path:''};
}
export function redRow(field,state){
  if(!field.press || state.delivered)return -1;
  // The press sweeps back and forth. Later phases move the carriage a notch.
  const bits=state.mask;
  const count=(bits&1)+((bits>>1)&1)+((bits>>2)&1);
  return (state.turn*5+field.start+count)%rows;
}
export function neighbour(at,d){
  if((d===1 && at%span===span-1)||(d===3 && at%span===0))return -1;
  return at+offsets[d];
}
export function glide(field,state,key){
  if(!state || state.delivered || state.path.length>=128)return null;
  let d=keys.indexOf(key);
  if(d<0)return null;
  let {at,mask,opened}=state;
  const trail=[];
  const bendsSeen=new Set();
  for(;;){
    const next=neighbour(at,d),tile=field.cells[next];
    if(!tile || tile==='#' || (tile==='X'&&!opened))break;
    at=next;
    trail.push(at);
    if(tile==='*')mask|=1<<field.sparks.indexOf(at);
    if(tile==='K')opened=true;
    if(post.includes(tile))break;
    if(bends.includes(tile)){
      if(bendsSeen.has(at))return null;
      bendsSeen.add(at);
      d=bends.indexOf(tile);
    }
  }
  if(!trail.length || (at===state.at && mask===state.mask && opened===state.opened))return null;
  if(Math.floor(at/span)===redRow(field,state))return null;
  const delivered=mask===7 && post.includes(field.cells[at])?field.cells[at]:'';
  return {at,mask,opened,turn:state.turn+1,delivered,path:state.path+key,trail};
}
export function replayFlight(field,path){
  if(typeof path!=='string' || path.length>128)return null;
  let state=launch(field);
  for(const key of path){
    state=glide(field,state,key);
    if(!state)return null;
  }
  return state;
}
// Movement hints search the same rules as keyboard, touch and recorded orders.
export function flightRoute(field,from,box){
  if(!from || !post.includes(box) || box.length!==1)return null;
  const todo=[from],seen=new Set();
  for(let i=0;i<todo.length;i++){
    const s=todo[i];
    if(s.delivered===box)return s.path.slice(from.turn);
    if(s.delivered)continue;
    const hash=(((field.press?s.turn%rows:0)*2+Number(s.opened))*8+s.mask)*span*rows+s.at;
    if(seen.has(hash))continue;
    seen.add(hash);
    for(const key of keys){
      const next=glide(field,s,key);
      if(next)todo.push(next);
    }
  }
  return null;
}

export function recordFor(progress,field){
  const entry=progress?.postOffice?.[field.id];
  const proof=box=>{
    const route=entry?.[box];
    return route && replayFlight(field,route)?.delivered===box?route:null;
  };
  const A=proof('A'),B=proof('B');
  return {A,B,last:B && (!A || entry?.last==='B')?'B':A?'A':null};
}
export function postalLedger(progress,visible){
  let cleared=0,stamps=0,publicCount=0;
  const opened=new Set(),records=new Map();
  for(const post of visible){
    const row=recordFor(progress,post.field);
    records.set(post.id,row);
    const final=post.sector===4;

    cleared+=Number(!!row.last);
    stamps+=Number(!!row.A)+Number(!!row.B);
    if(!final && row.last==='A')publicCount++;
  }
  for(const post of visible){
    const done=records.get(post.id).last;
    const before=visible.filter(p=>p.sector<post.sector);
    const delivered=before.filter(p=>records.get(p.id).last).length;
    const needed=post.sector===4?before.length:Math.min(before.length,post.sector*3);
    if(done || (delivered>=needed && (post.sector!==4 || before.length)))opened.add(post.id);
  }
  return {records,opened,cleared,stamps,publicCount};
}
// Only completed flights can choose a recipient. Keep both best routes when
// the player sends the same message to the other address on a later visit.
export function deliverLetter(progress,visible,id,path){
  const post=visible.find(p=>p.id===id);
  if(!post || !postalLedger(progress,visible).opened.has(id))return progress;
  const result=replayFlight(post.field,path);
  if(!result?.delivered)return progress;
  const current=recordFor(progress,post.field);
  const last=result.delivered,old=current[last];
  const entry={...current,last,[last]:old && old.length<=path.length?old:path};
  return {...progress,postOffice:{...progress.postOffice,[id]:entry},lastPost:id,mailDraft:progress.mailDraft?.id===id?null:progress.mailDraft};
}
export function resumeLetter(progress,visible){
  const draft=progress?.mailDraft;
  const post=visible.find(p=>p.id===draft?.id);
  if(!post || !postalLedger(progress,visible).opened.has(post.id))return null;
  const s=replayFlight(post.field,draft.path);
  return s && !s.delivered?{id:post.id,path:s.path}:null;
}
