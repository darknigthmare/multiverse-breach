import { approachLesson,paceStep,walkLimit } from './pace.js';

// Save only the tape. Score, distance and time are re-evaluated in the
// current terrain. Repeated inputs share one count and one frame.
function press(frames){
  let packed='';
  for(let n=0;n<frames.length;){
    const frame=frames.slice(n,n+4);
    let count=1;
    while(count<1295&&frames.slice(n+count*4,n+count*4+4)===frame)count++;
    packed+=count.toString(36).padStart(2,'0')+frame;
    n+=count*4;
  }
  return packed;
}

function readTape(packed){
  if(typeof packed!=='string'||packed.length===0||packed.length%6||packed.length>walkLimit*6||
    !/^[a-z0-9]+$/.test(packed))return null;
  let frames='';
  for(let i=0;i<packed.length;i+=6){
    const count=parseInt(packed.slice(i,i+2),36);
    if(!count||frames.length+count*4>walkLimit*4)return null;
    frames+=packed.slice(i+2,i+6).repeat(count);
  }
  return frames;
}

export function approachProof(arena,index,data){
  if(!arena||data?.version!==1||data.world!==arena.universe||data.mission!==arena.id||
    data.index!==index||!Number.isInteger(index)||index<0||index>=4)return null;
  const frames=readTape(data.tape);
  if(!frames)return null;
  const l=approachLesson(arena,index,'review');
  if(!l)return null;
  for(let i=0;i<frames.length;i+=4){
    if(!paceStep(l,{frame:frames.slice(i,i+4)}))return null;
  }
  if(l.result!=='finish')return null;
  return {grade:l.grade,ticks:l.state.t,metres:l.walked,frames};
}

export function finishApproach(lesson){
  if(lesson?.mode!=='run'||lesson.assisted||lesson.result!=='finish'||
    lesson.frames.length!==4*lesson.state.t||lesson.state.t>walkLimit)return null;
  const {arena,index}=lesson;
  const data={version:1,world:arena.universe,mission:arena.id,index,tape:press(lesson.frames)};
  const result=approachProof(arena,index,data);
  return result?{data,result}:null;
}

export function aheadApproach(next,prior){
  if(!next)return false;
  if(!prior)return true;
  return next.grade!==prior.grade?next.grade>prior.grade:next.ticks!==prior.ticks?
    next.ticks<prior.ticks:next.metres+.00001<prior.metres;
}

export function approachBook(win,bible=false){
  const prefix=bible?'multiverse-guide-approaches-v1.':'multiverse-city-approaches-v1.';
  const key=(a,i)=>prefix+encodeURIComponent(a.universe)+'.'+a.id+'.'+i;
  const read=(arena,index)=>{
    try{
      const data=win.localStorage.getItem(key(arena,index));
      return data&&data.length<=walkLimit*6+512?approachProof(arena,index,JSON.parse(data)):null;
    }catch{return null;}
  };
  function save(lesson){
    const verified=finishApproach(lesson);
    if(!verified)return null;
    const {arena,index}=lesson;
    const best=read(arena,index);
    if(!aheadApproach(verified.result,best))return {best,improved:false,stored:true};
    const seat=key(arena,index);
    try{win.localStorage.setItem(seat,JSON.stringify(verified.data));}
    catch{return {best:verified.result,improved:true,stored:false};}
    return {best:verified.result,improved:true,stored:true};
  }
  return {read,save};
}
