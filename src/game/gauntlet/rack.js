import { gauntletRequest } from './schedule.js';

function frame(doc,pixels) {
  if(!(pixels instanceof Uint8ClampedArray)||pixels.length!==320*280*4)return null;
  const canvas=doc.createElement('canvas');
  canvas.width=320;canvas.height=280;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  const source=ctx.createImageData(320,280);
  source.data.set(pixels);
  ctx.putImageData(source,0,0);
  return canvas;
}

// One worker, at most one outstanding pose. The classic projection stays
// in use until every necessary frame of the current delivery is ready.
// A stale reply cannot write into another dye, rig, pickup or lighting bank.
export function gauntletRack(open,{delay=setTimeout,cancel=clearTimeout}={}) {
  let worker=null,disabled=false,serial=0,previous=null,active=null;
  let banks=[],currentDoc=null,lastKey=null,blend=null,timer=null,touched=false;
  function drop(){
    banks=[];
    previous=null;
    currentDoc=lastKey=blend=null;
  }
  function close(){
    if(timer!=null)cancel(timer);
    timer=null;
    touched=false;
    if(worker){
      worker.onmessage=worker.onerror=worker.onmessageerror=null;
      worker.terminate();
    }
    active=null;
    worker=null;
    drop();
  }
  function fail(){
    disabled=true;
    close();
  }
  function expire(){
    timer=null;
    if(!touched){close();return;}
    touched=false;
    timer=delay(expire,12000);
  }
  function advance(){
    if(active||disabled)return;
    const bank=banks.find(o=>o.images.length<o.spec.amount);
    if(!bank)return;
    try{
      if(!worker){
        worker=open();
        worker.onmessage=reply;
        worker.onerror=worker.onmessageerror=fail;
      }
      active={bank,serial:++serial};
      const index=bank.images.length;
      const spec=previous===bank?null:bank.spec;
      previous=bank;
      worker.postMessage({serial,index,spec});
    }catch{fail();}
  }
  function reply({data}){
    if(!active||data?.serial!==active.serial)return;
    const {bank}=active;
    active=null;
    if(banks.includes(bank)) {
      try {
        const canvas=frame(currentDoc,data.pixels);
        if(!canvas){fail();return;}
        bank.images.push(canvas);
      } catch {fail();return;}
    }
    advance();
  }
  function createBank(request,sky){
    const {item,style,amount,skin,mask,smooth,colour}=request;
    return {spec:{item,style,amount,sky,skin,mask,smooth,colour},images:[]};
  }
  function crossfade(a,b,mix) {
    if(!a||!b||mix<=0)return a;
    if(mix>=1)return b;
    if(!blend){
      const canvas=currentDoc.createElement('canvas');
      canvas.width=320;canvas.height=280;
      blend=canvas.getContext('2d');
      if(!blend)return a;
    }
    blend.save();
    blend.clearRect(0,0,320,280);
    blend.globalAlpha=1-mix;
    blend.drawImage(a,0,0);
    blend.globalCompositeOperation='lighter';
    blend.globalAlpha=mix;
    blend.drawImage(b,0,0);
    blend.restore();
    return blend.canvas;
  }
  function image(doc,visual,skin,ticks,still){
    if(disabled)return null;
    const request=gauntletRequest(visual,skin,ticks,still,doc?.documentElement);
    if(!request){if(worker)close();return null;}
    if(timer===null)timer=delay(expire,12000);
    touched=true;
    const {key,now,next,index,mix,amount}=request;
    if(currentDoc!==doc||lastKey!==key){
      drop();
      currentDoc=doc;
      lastKey=key;
    }
    if(!banks.length||banks[0].spec.sky!==now||(banks[1]?.spec.sky??null)!==next){
      const select=sky=>banks.find(b=>b.spec.sky===sky)||createBank(request,sky);
      banks=next?[select(now),select(next)]:[select(now)];
      advance();
    }
    if(disabled||banks[0].images.length!==amount)return null;
    const a=banks[0].images[index];
    return mix>0&&banks[1]?.images.length===amount?crossfade(a,banks[1].images[index],mix):a;
  }
  return {image,close};
}
