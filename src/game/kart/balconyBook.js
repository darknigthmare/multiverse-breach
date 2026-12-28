import { readStorageValue,writeStorageValue } from '../safeStorage.js';
import { BalconyLap,balconyLimit } from './balconyLap.js';

export function packLap(tape){
  if(typeof tape!=='string'||!tape.length||tape.length>balconyLimit||/[^A-X]/.test(tape))return '';
  return tape.replace(/([A-X])\1*/g,run=>run[0]+(run.length>1?run.length:''));
}

function unpack(text){
  if(typeof text!=='string'||!text||text.length>balconyLimit)return '';
  let tape='';
  for(let i=0;i<text.length;){
    const key=text[i++];
    if(!/[A-X]/.test(key))return '';
    let n=0;
    while(i<text.length&&text[i]>='0'&&text[i]<='9'){
      n=n*10+Number(text[i++]);
      if(!n||tape.length+n>balconyLimit)return '';
    }
    tape+=key.repeat(n||1);
  }
  return text===packLap(tape)?tape:'';
}

export function checkLap(id,text,onStep){
  const tape=unpack(text);
  if(!tape)return null;
  const lap=new BalconyLap(id,null,{buildings:false});
  try{
    lap.start();
    for(const action of tape){
      if(lap.phase!=='drive')return null;
      lap.step(action);
      onStep?.(lap.engine.player,lap.frames-1);
    }
    return lap.phase==='finish'?lap.score:null;
  }finally{lap.dispose();}
}

export function fasterLap(a,b){
  if(!a)return false;
  if(!b)return true;
  if(a.hits!==b.hits)return a.hits>b.hits;
  if(a.points!==b.points)return a.points>b.points;
  return a.frames<b.frames;
}

// The score and the fastest complete lap can belong to different runs.
// Keep old single-tape slots readable. Save a second tape only if necessary.
// Nothing in this book can change career rewards, street votes or equipment.
export function balconyBook(id,storage){
  const key='multiverse-balcons-v1.'+id;
  let previous='',best=null,quick=null;
  function retain(score){
    if(fasterLap(score,best))best=score;
    if(score?.hits===9&&(!quick||score.frames<quick.frames||
        (score.frames===quick.frames&&score.points>quick.points)))quick=score;
  }
  function refresh(){
    const {value,ok}=readStorageValue(key,storage);
    if(ok&&value!==previous){
      previous=value;
      if(typeof value==='string'&&value.length<=2*balconyLimit+1){
        const tapes=value.split('|');
        if(tapes.length<=2)for(const data of tapes)retain(checkLap(id,data));
      }
    }
  }
  refresh();
  return {
    get best(){return best;},
    get quick(){return quick;},
    record(lap){
      if(lap.phase!=='finish'||lap.engine.track.id!==id)return {improved:false,saved:false};
      refresh();
      const score=lap.score,improved=fasterLap(score,best);
      retain(score);
      const data=packLap(best.tape)+(quick&&quick.tape!==best.tape?'|'+packLap(quick.tape):'');
      const saved=previous===data||writeStorageValue(key,data,storage).ok;
      if(saved)previous=data;
      return {improved,saved};
    }
  };
}
