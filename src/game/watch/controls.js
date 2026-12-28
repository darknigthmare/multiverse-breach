import { watchKey } from './session.js';
import { roomPick } from './roomMap.js';
import { pickDial } from './roomView.js';
import { watchMapPick } from './map.js';

const repeatable=new Set(['turnLeft','forward','turnRight','left','back','right']);
const sticks=v=>Math.abs(v)>.19?Math.sign(v)*(Math.abs(v)-.19)/.81:0;
const menuKeys=new Set(['pause','map','reset','complete','floor','retryTour']);
const walking=panel=>panel==='walk'||panel==='gallery'||panel==='exhibit';

export function watchControls(root,refs,plan,session,run){
  const doc=root.ownerDocument,win=doc.defaultView;
  const cleanup=[];
  let held=null,drag=null,previous=null,padMove='',padRepeat=0;
  function on(el,type,fn,options){
    el.addEventListener(type,fn,options);
    cleanup.push(()=>el.removeEventListener(type,fn,options));
  }
  function stop(){
    held=drag=previous=null;padMove='';padRepeat=0;
  }
  function press(id,action){
    held={id,action,ms:314};
    run(action);
  }
  function release(id){
    if(held?.id===id)held=null;
    if(drag?.id===id)drag=null;
  }
  function keydown(event){
    if(event.defaultPrevented||event.isComposing||event.altKey||event.metaKey||event.ctrlKey)return;
    const snap=session.snapshot();
    if(snap.frozen)return;
    const action=watchKey(event,snap.s.inside);
    if(!action||(action==='centre'&&snap.panel!=='exhibit'))return;
    if(action==='use'&&event.key?.toLowerCase()!=='e'&&event.target.closest?.('button'))return;
    if(menuKeys.has(snap.panel)&&repeatable.has(action))return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat)return;
    if(repeatable.has(action)&&walking(snap.panel))press(event.code||event.key,action);
    else run(action);
  }
  on(root,'keydown',keydown);
  on(win,'keyup',event=>release(event.code||event.key));
  on(root,'click',event=>{
    const button=event.target.closest?.('button');
    if(!button||button.disabled||session.snapshot().frozen)return;
    if(button.dataset.destination){session.guide(Number(button.dataset.destination));return;}
    const action=button.dataset.via;
    if(!action||(event.detail&&repeatable.has(action)))return;
    if(/^bay[0-4]$/.test(action)){
      const station=session.snapshot().station;
      if(station?.visit){
        const {pieces}=station.visit;
        const stops=pieces?pieces.board.stops:station.room.stops;
        session.guide(stops[Number(action[3])]??station.room.start);
      }
      return;
    }
    run(action);
  });
  on(root,'pointerdown',event=>{
    if(event.button!==0||event.isPrimary===false||session.snapshot().frozen)return;
    const button=event.target.closest?.('button'),action=button?.dataset.via;
    if(action&&repeatable.has(action)){
      event.preventDefault();
      button.setPointerCapture?.(event.pointerId);
      root.focus({preventScroll:true});
      press(event.pointerId,action);
    }else if(!button&&walking(session.snapshot().panel)){
      event.preventDefault();
      root.focus({preventScroll:true});
      root.setPointerCapture?.(event.pointerId);
      drag={id:event.pointerId,x:event.clientX,y:event.clientY};
    }
  });
  on(root,'pointermove',event=>{
    if(!drag||drag.id!==event.pointerId)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(!dx&&!dy)return;
    const scale=2.86/Math.max(300,Math.min(990,root.clientWidth));
    session.look(-dx*scale,dy*scale);
    drag.x=event.clientX;drag.y=event.clientY;
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])on(root,name,event=>release(event.pointerId));
  on(refs.scene,'click',event=>{
    const {panel,station,frozen}=session.snapshot();
    if(panel!=='mechanism'||!station||frozen)return;
    const {width,height,left,top}=refs.scene.getBoundingClientRect();
    const k=pickDial(station.room,width,height,event.clientX-left,event.clientY-top);
    if(k>=0)run((event.shiftKey?'ABC':'abc')[k]);
  });
  on(refs.floorMap,'click',event=>{
    const {width,height,left,top}=refs.floorMap.getBoundingClientRect();
    const tile=roomPick((event.clientX-left)/width,(event.clientY-top)/height);
    if(tile!=null)session.guide(tile);
  });
  on(refs.chart,'click',event=>{
    const bounds=refs.chart.getBoundingClientRect();
    const tile=watchMapPick(plan,(event.clientX-bounds.left)/bounds.width,(event.clientY-bounds.top)/bounds.height);
    if(tile!=null)session.guide(tile);
  });

  function selectButton(panel,dir){
    const choices=[...refs[panel].querySelectorAll('button:not(:disabled)')].filter(b=>!b.hidden);
    const current=choices.indexOf(doc.activeElement);
    const next=current<0?(dir<0?choices.length-1:0):(current+dir+choices.length)%choices.length;
    choices[next]?.focus({preventScroll:false});
  }
  function gamepad(dt){
    if(!root.contains(doc.activeElement))return;
    let pad;
    try{pad=Array.from(win.navigator?.getGamepads?.()||[]).find(p=>p?.connected);}
    catch{return;}
    if(!pad){previous=null;padMove='';return;}
    const keys=pad.buttons.map(b=>b.pressed);
    const axes=pad.axes;
    const tap=i=>keys[i]&&!previous[i];
    if(!previous){previous=keys;return;}
    const {panel,station}=session.snapshot();
    const menu=menuKeys.has(panel);
    const up=keys[12]||axes[1]<-.56,down=keys[13]||axes[1]>.56;
    const left=keys[14]||axes[0]<-.56,right=keys[15]||axes[0]>.56;
    const move=up?'forward':down?'back':left?'left':right?'right':'';
    if(tap(9))run('pause');
    else if(tap(1))run('cancel');
    else if(tap(8))run('map');
    else if(!menu&&tap(10))run('aim');
    else if(!menu&&tap(11))run('artisans');
    else if(panel==='gallery'&&station?.visit?.state.finish&&tap(3))run('reset');
    else if(tap(3))run('guide');
    else if(tap(2))run('undo');
    else if(tap(0)){
      if(menu){
        if(doc.activeElement?.tagName==='BUTTON'&&refs[panel].contains(doc.activeElement))doc.activeElement.click();
        else if(panel==='pause')run('resume');
        else selectButton(panel,1);
      }else run('use');
    }else if(!menu&&(tap(4)||tap(5)))run(tap(4)?'turnLeft':'turnRight');
    else if(move&&(move!==padMove||(padRepeat-=dt)<=0)){
      if(menu)selectButton(panel,up||left?-1:1);
      else run(move);
      padRepeat=move===padMove?232:352;
    }else if(walking(panel)){
      const u=sticks(axes[2]),v=sticks(axes[3]);
      if(u||v)session.look(u*dt*.00294,-v*dt*.00169);
    }
    padMove=move;previous=keys;
  }
  function tick(dt){
    const {panel,frozen}=session.snapshot();
    if(frozen)return;
    if(held&&!walking(panel))held=null;
    if(held&&(held.ms-=dt)<=0){
      const what=held.action;
      held.ms=what.startsWith('turn')?184:229;
      run(what);
    }
    gamepad(dt);
  }
  return {stop,tick,dispose(){stop();for(const release of cleanup)release();}};
}
