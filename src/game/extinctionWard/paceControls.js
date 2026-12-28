const motion={z:'up',w:'up',ArrowUp:'up',s:'down',ArrowDown:'down',q:'west',a:'west',d:'east',
  ArrowLeft:'left',ArrowRight:'right'};
const shortcuts={p:'pause',r:'run',m:'radar',g:'signs',b:'exit',
  '1':'goal-0','2':'goal-1','3':'goal-2','4':'goal-3'};
const names=['run','exit','demo','review','prev','next','','','radar','pause','','','up','down','left','right'];

export function paceControls(dialog,act,playing){
  const doc=dialog.ownerDocument,win=doc.defaultView;
  const abort=new win.AbortController();
  const on=(el,type,fn,capture=false)=>el.addEventListener(type,fn,{capture,signal:abort.signal});
  const field=dialog.querySelector('.pa-view'),held=new Map();
  let pointer=-1,lastX=0,aim=0,padReady=false,lastPad=[],remember=false;
  const hold=(id,key)=>{
    if(!playing())return;
    held.set(id,key);
    for(const b of dialog.querySelectorAll('[data-hold]'))if(b.dataset.hold===key)b.dataset.down='1';
  };
  const free=id=>{
    const key=held.get(id);
    held.delete(id);
    if(!key||[...held.values()].includes(key))return;
    for(const b of dialog.querySelectorAll('[data-hold]'))if(b.dataset.hold===key)delete b.dataset.down;
  };
  function clear(){
    held.clear();aim=0;pointer=-1;padReady=false;lastPad=[];
    for(const b of dialog.querySelectorAll('[data-down]'))delete b.dataset.down;
  }
  on(dialog,'cancel',e=>{e.preventDefault();act('escape');});
  on(dialog,'keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.key==='Tab')return;
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();if(!e.repeat)act('escape');return;}
    if(e.target.matches('select,input'))return;
    const k=e.key.length===1?e.key.toLowerCase():e.key;
    if(k===' '||k==='Enter'){
      if(!e.target.matches('button')){
        e.preventDefault();if(!e.repeat)act('accept');
      }
      return;
    }
    const key=motion[k],command=shortcuts[k];
    if(!key&&!command)return;
    e.preventDefault();
    if(e.repeat)return;
    if(key)hold('k'+(e.code||k),key);else act(command);
  });
  on(dialog,'keyup',e=>{
    e.stopPropagation();
    free('k'+(e.code||e.key));
  });
  on(dialog,'click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    if(b.dataset.do)act(b.dataset.do);
    else if(b.dataset.hold&&e.detail===0){
      const token=Symbol();
      hold(token,b.dataset.hold);win.setTimeout(()=>free(token),133);
    }
  });
  // A run can finish under a stationary thumb. Do not send a simulated
  // mouse click through to the results panel when that thumb is lifted.
  for(const target of [field,...dialog.querySelectorAll('[data-hold]')]){
    target.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault();},
      {passive:false,signal:abort.signal});
  }
  for(const button of dialog.querySelectorAll('[data-hold]')){
    on(button,'pointerdown',e=>{
      if(!playing()||e.button!==0)return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      hold(e.pointerId,button.dataset.hold);
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture'])on(button,name,e=>free(e.pointerId));
  }
  on(field,'pointerdown',e=>{
    if(!playing()||pointer!==-1||e.button!==0)return;
    field.setPointerCapture(e.pointerId);
    pointer=e.pointerId;lastX=e.clientX;
  });
  on(field,'pointermove',e=>{
    if(e.pointerId!==pointer)return;
    aim+=2.25*(e.clientX-lastX)/Math.max(field.clientWidth,1);
    lastX=e.clientX;
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])on(field,name,e=>{
    if(pointer===e.pointerId)pointer=-1;
  });
  const loss=()=>{clear();act('blur');};
  on(win,'blur',loss);
  on(doc,'visibilitychange',()=>{if(doc.hidden)loss();});
  const axis=n=>Math.abs(n)>.25?Math.sign(n)*(Math.abs(n)-.25)/.75:0;
  let padMove=[0,0,0];
  function poll(){
    padMove=[0,0,0];
    let pad;
    try{pad=Array.from(win.navigator.getGamepads?.()||[]).find(p=>p?.connected);}
    catch{padReady=false;return;}
    if(!pad){padReady=false;return;}
    const bits=names.map((_,k)=>!!pad.buttons[k]?.pressed);
    const x=axis(pad.axes[0]),y=axis(pad.axes[1]),turn=axis(pad.axes[2]);
    if(!padReady){
      if(!x&&!y&&!turn&&!bits.some(Boolean))padReady=true;
      return;
    }
    const down=k=>bits[k]&&!lastPad[k];
    if(!remember&&(x||y||turn||bits.some(Boolean)))remember=true;
    for(let i=0;i<names.length;i++)if(names[i]&&down(i)){
      const name=names[i];
      if(i<10){
        act(i===0?'accept':i===1?'escape':name);
        break;
      }
      if(!playing()&&(i===14||i===15))act(i===14?'prev':'next');
    }
    lastPad=bits;
    if(padReady)padMove=[-y+Number(bits[12])-Number(bits[13]),x,turn+Number(bits[15])-Number(bits[14])];
  }
  function frame(){
    const keys=new Set(held.values()),[u,v,a]=padMove;
    const intent={up:Math.sign(u+keys.has('up')-keys.has('down')),
      side:Math.sign(v+keys.has('east')-keys.has('west')),
      turn:a+keys.has('right')-keys.has('left'),aim};
    aim=0;
    return intent;
  }
  return {clear,frame,poll,get pad(){return remember;},dispose(){abort.abort();clear();}};
}
