import { createRaceGamepadState,createRaceKeyboardState,createRaceTouchState } from '../raceSessionControls.js';
import { readBrowserGamepads } from '../browserGamepads.js';

const motion={
  arrowleft:'left',a:'left',q:'left',arrowright:'right',d:'right',
  arrowup:'up',z:'up',w:'up',arrowdown:'down',s:'down',' ':'space'
};
const menu={
  p:'pause',escape:'back',enter:'go',r:'again',b:'back',g:'demo',
  c:'camera',f:'photo',v:'replay',t:'ghost',y:'post'
};

export function balconyControls(root,refs,active,run){
  const doc=root.ownerDocument,win=doc.defaultView;
  const keys=createRaceKeyboardState(),touch=createRaceTouchState(),pad=createRaceGamepadState();
  const off=[];
  let previous=null,dir=0,controller={},sticky={};
  function on(el,key,fn){
    el.addEventListener(key,fn);
    off.push(()=>el.removeEventListener(key,fn));
  }
  function stop(){
    keys.clear();touch.clear();pad.reset();controller={};sticky={};previous=null;dir=0;
  }
  on(root,'keydown',event=>{
    if(event.defaultPrevented||event.isComposing||event.altKey||event.metaKey||event.ctrlKey)return;
    const k=event.key?.toLowerCase();
    if((k==='enter'||k===' ')&&event.target.closest?.('button'))return;
    if(active()&&Object.hasOwn(motion,k)){
      event.preventDefault();event.stopPropagation();
      if(!event.repeat)keys.hold(event,motion[k]);
    }else if(Object.hasOwn(menu,k)){
      event.preventDefault();event.stopPropagation();
      if(!event.repeat)run(menu[k]);
    }
  });
  on(win,'keyup',event=>keys.release(event));
  on(root,'pointerdown',event=>{
    const button=event.target.closest?.('button');
    if(event.button!==0||!active()||!button?.dataset.pedal)return;
    event.preventDefault();
    root.focus({preventScroll:true});
    button.setPointerCapture?.(event.pointerId);
    touch.hold(event.pointerId,button.dataset.pedal);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture']){
    on(root,name,event=>touch.release(event.pointerId));
  }
  on(root,'click',event=>{
    const button=event.target.closest?.('button');
    if(!button||button.disabled)return;
    if(button.dataset.balRun)run(button.dataset.balRun);
    // Keyboard and switch users can latch a pedal without a pointer.
    const action=button.dataset.pedal;
    if(action&&active()&&event.detail===0){
      const on=!sticky[action];
      if(action==='left'||action==='right')sticky.left=sticky.right=false;
      sticky[action]=on;
    }
  });
  function waitForNeutral(){
    if(!previous||controller.steer!==undefined||!active())return false;
    return ![keys.snapshot(),touch.snapshot(),sticky].some(s=>Object.values(s).some(Boolean));
  }
  function tick(pads=readBrowserGamepads()){
    if(!root.contains(doc.activeElement)){stop();return;}
    const device=Array.from(pads||[]).find(p=>p&&p.connected!==false&&p.mapping==='standard');
    controller=pad.read(device?[device]:[]);
    if(!device){
      if(previous&&active())run('pause');
      previous=null;
      return;
    }
    const next={id:device.index+':'+device.id,keys:Array.from(device.buttons||[],b=>!!b?.pressed)};
    const was=previous;
    previous=next;
    if(!was||next.id!==was.id){dir=0;return;}
    const tap=i=>next.keys[i]&&!was.keys[i];
    if(tap(9))return run(active()?'pause':'go');
    if(tap(2))return run('camera');
    if(active())return;
    if(tap(1))return run('back');
    if(tap(3))return run('demo');
    if(tap(0)){
      if(refs.menu.contains(doc.activeElement)&&doc.activeElement.tagName==='BUTTON'){
        doc.activeElement.click();
      }else run('go');
      return;
    }
    const [x,y]=device.axes||[];
    const move=next.keys[12]||next.keys[14]||y<-.56||x<-.56?-1:
      next.keys[13]||next.keys[15]||y>.56||x>.56?1:0;
    if(move&&move!==dir){
      const buttons=[...refs.menu.querySelectorAll('button')].filter(b=>!b.hidden&&!b.disabled);
      const n=buttons.indexOf(doc.activeElement);
      buttons[n<0?0:(n+move+buttons.length)%buttons.length]?.focus();
    }
    dir=move;
  }
  function read(){
    const a=keys.snapshot(),b=touch.snapshot();
    const held=k=>!!(a[k]||b[k]||sticky[k]);
    const stick=controller.steer||0;
    const lane=held('right')||held('left')?Number(held('right'))-Number(held('left')):
      Math.abs(stick)>.3?Math.sign(stick):0;
    return {
      lane,gas:held('up')||controller.throttle>.18,brake:held('down')||!!controller.brake,
      drift:held('space')||!!controller.drift
    };
  }
  return {stop,tick,read,waitForNeutral,dispose(){stop();for(const fn of off)fn();}};
}
