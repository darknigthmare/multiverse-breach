import { checkLap,packLap } from './balconyBook.js';
import { balconyLimit } from './balconyLap.js';

// Transfer only a course ID and tightly bounded input runs. The receiving
// device drives them again. Paint, medals and even split times are local.
export function exportBalconyLap(id,score){
  const keys=packLap(score?.tape);
  return keys?JSON.stringify({format:'balcons-v1',id,keys})+'\n':'';
}
export function readBalconyLap(id,raw){
  if(typeof raw!=='string'||raw.length>8192)return null;
  let record;
  try{record=JSON.parse(raw);}catch{return null;}
  if(record?.format!=='balcons-v1'||record.id!==id)return null;
  return checkLap(id,record.keys);
}

// Rebuild at exactly 60 Hz. Keep constant-time random access for turning
// the ghost on halfway through a lap, with no physics work during paint.
export function balconyEcho(id,score){
  if(!score||!score.tape?.length||score.tape.length>balconyLimit)return null;
  const keys=['x','y','angle','routeSegment','steerInput','speed','drift','boost','brakeInput'];
  const stride=keys.length,poses=new Float64Array(score.tape.length*stride);
  const loaded=checkLap(id,packLap(score.tape),(p,i)=>{
    for(let n=0;n<stride;n++)poses[i*stride+n]=Number(p[keys[n]])||0;
  });
  if(!loaded)return null;
  return {
    tape:loaded.tape,
    at(frame,kartSpec){
      if(!Number.isInteger(frame)||frame<1||frame>loaded.frames)return null;
      const ghost={id:'balcony-echo',color:'#87f5ff',air:0,kartSpec};
      for(let n=0;n<stride;n++)ghost[keys[n]]=poses[(frame-1)*stride+n];
      return ghost;
    }
  };
}

export function exportEcho(root,id,score){
  const text=exportBalconyLap(id,score);
  if(!text)return false;
  const doc=root.ownerDocument,win=doc.defaultView;
  try{
    const url=win.URL.createObjectURL(new Blob([text],{type:'application/json'}));
    const a=doc.createElement('a');
    a.href=url;
    a.download='balcons-'+id+'.json';
    doc.body.append(a);a.click();a.remove();
    win.setTimeout(()=>win.URL.revokeObjectURL(url),2000);
    return true;
  }catch{return false;}
}
