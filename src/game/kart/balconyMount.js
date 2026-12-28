import { createFixedStepClock } from '../fixedStepClock.js';
import { BalconyLap } from './balconyLap.js';
import { balconyBook } from './balconyBook.js';
import { balconyDisplay } from './balconyDisplay.js';
import { balconyControls } from './balconyControls.js';
import { balconyHud } from './balconyHud.js';

function savePhoto(canvas,name,report){
  const doc=canvas.ownerDocument,win=doc.defaultView;
  try{
    canvas.toBlob(blob=>{
      if(!blob){report(false);return;}
      const url=win.URL.createObjectURL(blob);
      const link=doc.createElement('a');
      link.download=name+'.png';link.href=url;
      doc.body.append(link);link.click();link.remove();
      win.setTimeout(()=>win.URL.revokeObjectURL(url),2000);
      report(true);
    },'image/png');
  }catch{report(false);}
}

// The terminal, garage and offline book mount exactly one simulation,
// one input owner and at most one GPU context for the current course.
export function mountBalcony(root,id,spec,options={}){
  const doc=root.ownerDocument,win=doc.defaultView;
  const lap=new BalconyLap(id,spec,{buildings:doc.documentElement.dataset.gameQuarters!=='0'});
  const book=balconyBook(id,options.storage);
  const hud=balconyHud(root,lap,options.lang);
  const clock=createFixedStepClock();
  let reference=book.best,outcome=null,mode='drive',dead=false,paused=false,blurred=false;
  let repaint=true,frameId=0,lastSync=-Infinity;
  const frozen=()=>paused||blurred||doc.hidden;
  const active=()=>lap.phase==='drive'&&!frozen();
  const controls=balconyControls(root,hud.refs,active,run);
  const display=balconyDisplay(hud.refs,lap,options,suspend);

  function sync(){
    if(!dead)hud.sync(mode,book,display,reference,outcome);
  }
  function focus(){
    if(!frozen()&&root.contains(doc.activeElement))root.focus({preventScroll:true});
  }
  function release(){
    controls.stop();hud.refs.neutral.hidden=true;clock.reset();repaint=true;
  }
  function suspend(){
    if(lap.phase==='drive')focus();
    lap.pause();release();sync();
  }
  function begin(next){
    release();
    mode=next;
    outcome=null;
    reference=book.best;
    lap.restart();lap.start();
    focus();
  }
  function run(action){
    if(dead||frozen())return;
    if(action==='back'||action==='exit'){
      if(active())suspend();
      else if(options.exit)options.exit();
      else{
        release();mode='drive';lap.restart();outcome=null;focus();
      }
    }else if(action==='go'){
      if(lap.phase==='pause'){
        release();lap.start();focus();
      }else if(!active())begin('drive');
    }else if(action==='pause'){
      if(active())suspend();
      else if(lap.phase==='pause')return run('go');
    }else if(action==='camera'){
      display.cycle();repaint=true;
    }else if(action==='photo'){
      if(active())suspend();
      const canvas=display.draw(win.performance.now(),true);
      savePhoto(canvas,'balcons-'+id+'-'+lap.frames,ok=>{
        if(dead)return;
        hud.notice(ok);sync();
      });
    }else if(action==='again')begin('drive');
    else if(action==='demo'&&!active())begin('demo');
    else if(action==='replay'&&!active()&&book.best)begin('replay');
    sync();
  }
  function advance(){
    const keys=mode==='drive'?controls.read():mode==='demo'?{lane:lap.target?.lane??0}:reference.tape[lap.frames];
    lap.step(keys);
    if(lap.marks.at(-1)?.frame===lap.frames){
      options.cue?.(lap.marks.at(-1).points?'hit':'miss');
    }
    if(lap.phase!=='drive'){
      if(mode==='drive'&&lap.phase==='finish'){
        outcome=book.record(lap);
        options.record?.(book.best,outcome);
      }
      release();focus();
    }
  }
  function frame(now){
    if(dead)return;
    if(!frozen()){
      controls.tick();
      if(dead)return;
      const held=mode==='drive'&&controls.waitForNeutral();
      hud.refs.neutral.hidden=!held;
      const steps=clock.advance(now,{paused:!active()||held,speed:mode==='demo'?.75:1});
      for(let i=0;i<steps&&active();i++)advance();
      if(steps||repaint){
        display.draw(now,!active());
        if(repaint||now-lastSync>=32||!active()){sync();lastSync=now;}
        repaint=false;
      }
    }
    frameId=win.requestAnimationFrame(frame);
  }
  function blur(){blurred=true;suspend();}
  function resume(){blurred=false;release();}
  function visibility(){if(doc.hidden)suspend();else release();}
  function resize(){repaint=true;}
  const observer=win.ResizeObserver?new win.ResizeObserver(resize):null;
  observer?.observe(root);
  win.addEventListener('blur',blur);
  win.addEventListener('focus',resume);
  win.addEventListener('resize',resize);
  doc.addEventListener('visibilitychange',visibility);
  sync();
  frameId=win.requestAnimationFrame(frame);
  return {
    run,lap,book,
    pause(value){paused=!!value;if(paused)suspend();else release();},
    redraw:resize,
    dispose(){
      if(dead)return;
      dead=true;
      win.cancelAnimationFrame(frameId);
      observer?.disconnect();
      win.removeEventListener('blur',blur);
      win.removeEventListener('focus',resume);
      win.removeEventListener('resize',resize);
      doc.removeEventListener('visibilitychange',visibility);
      controls.dispose();display.dispose();lap.dispose();hud.dispose();
    }
  };
}
