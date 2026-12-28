import React,{useEffect,useRef,useState} from 'react';
import { renderRacer } from '../game/kart/kartRiderArt.js';

// One cancellable job per panel. A change of car, palette or layer
// retires the previous job, including an asynchronous PNG conversion.
export default function RiderSheetButton({model,layer,lang}){
  const [status,setStatus]=useState(0);
  const job=useRef(null);
  const fr=lang==='fr';
  useEffect(()=>{
    setStatus(0);
    return ()=>{
      if(job.current)cancelAnimationFrame(job.current.raf);
      job.current=null;
    };
  },[model,layer]);
  function save(){
    if(job.current)return;
    const task={index:0,raf:0};
    job.current=task;
    const sheet=document.createElement('canvas');
    sheet.width=1536;sheet.height=1728;
    const isCurrent=()=>job.current===task;
    const done=value=>{job.current=null;setStatus(value);};
    function download(blob){
      if(!isCurrent())return;
      if(!blob){done(-1);return;}
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.href=url;
      link.download=model.coach.id+'-race-'+layer+'.png';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      done(0);
    }
    function step(){
      if(!isCurrent())return;
      try{
        const begin=performance.now();
        do {
          const view=task.index%8,row=Math.floor(task.index/8);
          if(!renderRacer(sheet,model,view,row,layer,view*192,row*192)){done(-1);return;}
          task.index++;
        }while(task.index<72&&performance.now()-begin<10);
        setStatus(task.index);
        if(task.index<72)task.raf=requestAnimationFrame(step);
        else sheet.toBlob(download,'image/png');
      }catch{done(-1);}
    }
    setStatus(1);
    task.raf=requestAnimationFrame(step);
  }
  return <>
    <button type="button" disabled={status>0} onClick={save} data-pilot-export>
      {status>0?'PNG · '+status+'/72':fr?'Planche PNG · 8 × 9':'PNG sheet · 8 × 9'}
    </button>
    {status<0&&<p role="status">{fr?'Export interrompu. Réessaie.':'Could not save this sheet. Try again.'}</p>}
  </>;
}
