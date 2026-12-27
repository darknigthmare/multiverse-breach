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

export function checkLap(id,text){
  const tape=unpack(text);
  if(!tape)return null;
  const lap=new BalconyLap(id,null,{buildings:false});
  try{
    lap.start();
    for(const action of tape){
      if(lap.phase!=='drive')return null;
      lap.step(action);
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

// The book lives on this device. It cannot change career rewards, street
// votes or a driver's equipment. A slow run in another tab cannot replace
// a more precise one. Storage failures leave the in-memory replay usable.
export function balconyBook(id,storage){
  const key='multiverse-balcons-v1.'+id;
  let previous='',best=null;
  function refresh(){
    const {value,ok}=readStorageValue(key,storage);
    if(ok&&value!==previous){
      previous=value;
      const saved=checkLap(id,value);
      if(fasterLap(saved,best))best=saved;
    }
  }
  refresh();
  return {
    get best(){return best;},
    record(lap){
      if(lap.phase!=='finish'||lap.engine.track.id!==id)return {improved:false,saved:false};
      refresh();
      const score=lap.score,improved=fasterLap(score,best);
      if(improved)best=score;
      const data=packLap(best.tape);
      const saved=previous===data||writeStorageValue(key,data,storage).ok;
      if(saved)previous=data;
      return {improved,saved};
    }
  };
}
