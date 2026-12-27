// A missed finish can never block an animation. First draw the unmodified
// sprite. Read and transfer a single cell per task, outside the render call.
// The cache may evict it, a preview may be redrawn, or a component unmounted
// before the worker answers. Only the current ticket may write the result.
const openWorkshop=()=>new Worker(new URL('./crossingEnamel.worker.js',import.meta.url),{type:'module'});
export function finishQueue(open=openWorkshop,defer=fn=>setTimeout(fn,0)){
  const waiting=new Map(),latest=new WeakMap();
  let active=null,worker=null,disabled=false,pending=false,serial=0;
  function close(){
    worker?.terminate();
    worker=null;
    waiting.clear();
    active=null;
  }
  function stop(){
    disabled=true;
    close();
  }
  function reply({data}){
    if(!active||data?.serial!==active.serial)return;
    const {ctx,canvas,width,height}=active;
    if(data.image&&latest.get(canvas)===active.serial&&width===canvas.width&&height===canvas.height){
      try{ctx.putImageData(data.image,0,0);}catch{/* The display context may have been lost. */}
    }
    active=null;
    schedule();
  }
  function pump(){
    pending=false;
    if(active||disabled||!waiting.size)return;
    if(!worker){
      try{
        worker=open();
        worker.onmessage=reply;
        worker.onmessageerror=stop;
        worker.onerror=stop;
      }catch{stop();return;}
    }
    for(const [canvas,job] of waiting){
      waiting.delete(canvas);
      if(!canvas.width||canvas.width!==job.width||canvas.height!==job.height)continue;
      try{
        const image=job.ctx.getImageData(0,0,job.width,job.height);
        active=job;
        worker.postMessage({serial:job.serial,image,finish:job.finish,palette:job.palette,settings:job.settings},
          [image.data.buffer]);
        return;
      }catch{
        active=null;
      }
    }
  }
  function schedule(){
    if(!disabled&&!pending&&!active&&waiting.size){
      pending=true;
      defer(pump);
    }
  }
  function submit(ctx,finish,palette,settings){
    if(disabled||!ctx?.canvas?.width||!ctx.canvas.height||!ctx.getImageData)return;
    const canvas=ctx.canvas,{width,height}=canvas;
    const id=++serial;
    latest.set(canvas,id);
    waiting.delete(canvas);
    if(waiting.size>=96)waiting.delete(waiting.keys().next().value);
    waiting.set(canvas,{ctx,canvas,width,height,serial:id,finish,palette,settings});
    schedule();
    return ()=>{
      if(latest.get(canvas)===id){
        latest.delete(canvas);
        waiting.delete(canvas);
      }
    };
  }
  return {submit,close};
}
export const enamelQueue=finishQueue();
