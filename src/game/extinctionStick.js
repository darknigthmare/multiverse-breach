// The physical owners are separate for each axis. A diagonal must never
// cancel a held keyboard direction or the second finger aiming on the canvas.
const actions=['strafeLeft','strafeRight','forward','back'];
const directions={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3};
const reset=()=>({mask:0,x:0,y:0});

export function stickReading(x,y,previous=0){
  const radius=Math.hypot(x,y);
  if(!Number.isFinite(radius)||radius<(previous ? .18 : .26))return reset();
  let mask=0;
  function axis(value,minus,plus){
    const bit=value<0?minus:plus;
    // Keep an engaged axis until it leaves the wider cone. This suppresses
    // jitter near a diagonal, including when a very short drag is released.
    if(Math.abs(value)/radius>=(previous&bit ? .309 : .407))mask|=bit;
  }
  axis(x,1,2);
  axis(y,4,8);
  const amplitude=Math.min(1,radius)/radius;
  return {mask,x:x*amplitude,y:y*amplitude};
}

export function fpsStick({source,onInput,onPaint,isBlocked}){
  let owner=null,rect=null,reading=reset(),held=0;
  function setKeys(old,next,kind){
    for(const enabled of [false,true]){
      for(let i=0;i<4;i++){
        const bit=1<<i;
        if(((old^next)&bit)&&Boolean(next&bit)===enabled){
          onInput(source+':'+kind+':'+i,actions[i],enabled);
        }
      }
    }
  }
  function show(next){
    setKeys(reading.mask,next.mask,'thumb');
    reading=next;
    onPaint(next);
  }
  function release(){
    const prev=owner,button=rect?.button;
    owner=rect=null;
    if(prev!==null){
      show(reset());
      if(button?.hasPointerCapture?.(prev))button.releasePointerCapture(prev);
    }
  }
  function clearKeys(){
    setKeys(held,0,'key');
    held=0;
  }
  function clear(){
    release();
    clearKeys();
  }
  function move(event){
    if(owner===null||owner!==event.pointerId)return;
    if(isBlocked()||event.buttons===0&&(event.pointerType==='mouse'||event.pointerType==='pen')){
      release();
      return;
    }
    const x=(event.clientX-rect.x)/rect.r,y=(event.clientY-rect.y)/rect.r;
    show(stickReading(x,y,reading.mask));
  }
  function down(event){
    if(owner!==null||event.button!==0||isBlocked()||!Number.isInteger(event.pointerId))return;
    const button=event.currentTarget;
    const {left,top,width,height}=button.getBoundingClientRect();
    const r=Math.min(width,height)/2;
    if(!(r>0))return;
    owner=event.pointerId;
    rect={button,r,x:left+width/2,y:top+height/2};
    event.preventDefault();
    button.focus({preventScroll:true});
    try{button.setPointerCapture?.(owner);}catch{release();return;}
    move(event);
  }
  function up(event){
    if(owner===event.pointerId)release();
  }
  function key(event,down){
    if(!Object.hasOwn(directions,event.key))return;
    event.preventDefault();
    event.stopPropagation();
    if(down&&(event.repeat||isBlocked()))return;
    const bit=1<<directions[event.key];
    const next=down?held|bit:held&~bit;
    setKeys(held,next,'key');
    held=next;
  }
  return {down,move,up,clear,clearKeys,key};
}
