import { roomNotebook,glassNotebook } from './roomNotebook.js';
import { watchSession } from './session.js';
import { watchControls } from './controls.js';
import { watchHud } from './hud.js';
import { mountWatchDisplay } from './display.js';

export function downloadWatch(canvas,world,done){
  const doc=canvas.ownerDocument,win=doc.defaultView;
  canvas.toBlob(blob=>{
    if(!blob){done(false);return;}
    const url=win.URL.createObjectURL(blob),link=doc.createElement('a');
    link.download='vigies-'+world+'.png';link.href=url;
    doc.body.append(link);link.click();link.remove();
    win.setTimeout(()=>win.URL.revokeObjectURL(url),2000);
    done(true);
  },'image/png');
}

// Shared lifecycle for the React city portal and the offline field book.
// The live journal is a callback. Only the book has its own local slot.
export function mountWatch(root,plan,options){
  const doc=root.ownerDocument,win=doc.defaultView;
  const notebook=options.notebook||roomNotebook(win,options.book);
  const artisanBook=options.artisanBook||(options.practice?null:glassNotebook(win,options.book));
  const session=watchSession(plan,options.record,{...options,notebook,artisanBook});
  const hud=watchHud(root,plan,options.lang);
  let display;
  try{display=mountWatchDisplay(hud.refs.scene,plan,options.software);}
  catch(error){hud.dispose();throw error;}
  const media=win.matchMedia?.('(prefers-reduced-motion: reduce)');
  const preferences=options.preferences||(()=>doc.documentElement.dataset);
  let lastTime=null,id=0,dead=false,paused=false,blurred=false;
  function paint(now,photo=false){
    const snap=session.snapshot(),data=preferences();
    const still=data.gameMotion==='reduced'||Boolean(media?.matches);
    const inspecting=snap.panel==='exhibit'&&snap.station?.visit?.craft;
    const stopped=snap.frozen||(!inspecting&&snap.panel!=='walk'&&snap.panel!=='gallery');
    const station=snap.station;
    const canvas=display.draw(session.camera(),{
      room:station?.room,turns:station?.turns,selected:snap.selected,seen:station?.seen,solved:station?.solved,
      index:snap.s.index,phase:snap.s.phase,finish:snap.s.finish,seconds:snap.time,paused:stopped,moving:snap.moving,still
    },data,now,photo);
    hud.sync(snap);
    return canvas;
  }
  function run(action){
    if(dead||session.snapshot().frozen)return;
    if(action==='photo'){
      const canvas=paint(win.performance.now(),true);
      const room=session.snapshot().station?.room;
      const name=plan.id+(plan.lanterns?'-allumeurs':'')+(room?'-atelier-'+(room.post.index+1):'');
      const visit=session.snapshot().station?.visit,part=visit?.plaque??-1;
      const label=visit?.craft?'-etabli-':'-vitrine-';
      if(canvas)downloadWatch(canvas,name+(part>=0?label+(part+1):''),ok=>{if(!dead)hud.toast(ok?'photo':'photoError');});
    }else session.send(action);
    if(!dead)hud.sync(session.snapshot());
  }
  const input=watchControls(root,hud.refs,plan,session,run);
  function frame(now){
    if(dead)return;
    const dt=lastTime==null?0:Math.min(110,Math.max(0,now-lastTime));
    lastTime=now;
    const data=preferences();
    if(!session.snapshot().frozen){
      input.tick(dt);
      if(dead)return;
      session.tick(dt,data.gameMotion==='reduced'||Boolean(media?.matches));
      paint(now);
    }
    id=win.requestAnimationFrame(frame);
  }
  function reconcile(){
    input.stop();
    session.freeze(paused||blurred||doc.hidden);
    lastTime=null;
    display.refresh();
  }
  function blur(){blurred=true;reconcile();}
  function focus(){blurred=false;reconcile();}
  function hide(){session.flush();}
  win.addEventListener('blur',blur);
  win.addEventListener('focus',focus);
  win.addEventListener('pagehide',hide);
  doc.addEventListener('visibilitychange',reconcile);
  reconcile();
  hud.sync(session.snapshot());
  id=win.requestAnimationFrame(frame);
  return {
    session,run,scene:display.scene,get active(){return display.active;},
    get frameView(){return display.frameView;},
    pause(value){paused=value;reconcile();},
    redraw:()=>display.refresh(),
    capture:()=>paint(win.performance.now(),true),
    dispose(){
      if(dead)return;
      dead=true;
      win.cancelAnimationFrame(id);
      win.removeEventListener('blur',blur);
      win.removeEventListener('focus',focus);
      win.removeEventListener('pagehide',hide);
      doc.removeEventListener('visibilitychange',reconcile);
      input.dispose();session.dispose();display.dispose();hud.dispose();
    }
  };
}
