import { KartLesson,lessonTick } from './kartSchool.js';
import { KartRenderer3D } from './kartRenderer3D.js';
import { raceQuarter } from './kartQuarter.js';
import { buildCoachMesh } from './kartCoachwork.js';
import { retroCoach } from './kartCoachArt.js';
import { FrameBudget,initialTier } from '../graphicsProfile.js';
import { createFixedStepClock } from '../fixedStepClock.js';
import { createRaceGamepadState,createRaceKeyboardState,createRaceTouchState } from '../raceSessionControls.js';
import { readBrowserGamepads } from '../browserGamepads.js';

// One classroom owns one car, one section recording and at most one WebGL
// context. No finish callback, career slot or race sound source is registered.
export function lessonResolution(width,density=1,scale=1){
  const pixels=width>0?width*(Number.isFinite(density)&&density>0?density:1):960;
  // Exactly 16:9. Use full physical density up to the native art size.
  const unit=Math.max(20,Math.ceil(Math.min(60,pixels/16)*scale));
  return [unit*16,unit*9];
}

// A scenery switch is a render operation. Keep the simulation, its
// passage gates and all previous samples. Only a new track reference
// invalidates the immutable GPU scene for a changed set of buildings.
export function classroomScenery(engine,doc){
  const base=engine.track;
  let districts=false,bodies=false,quarter;
  return (settings={})=>{
    const prefs=doc?.documentElement?.dataset;
    const streets=settings.quarters??(prefs?.gameQuarters!=='0');
    const cars=settings.coachwork??(prefs?.gameCoachwork!=='0');
    if(streets!==districts){
      districts=streets;
      if(streets)quarter??=raceQuarter(base);
      engine.track=streets&&quarter?{...base,environment:{...base.environment,quarter}}:base;
    }
    if(bodies!==cars){
      bodies=cars;
      engine.coachView?.clear();
      engine.coachView=cars?retroCoach(engine):null;
    }
    return bodies?buildCoachMesh:null;
  };
}

export function openClassroom({root,world,flat,track,spec,settings,report}){
  const lesson=new KartLesson(track.id,spec);
  const scenery=classroomScenery(lesson.engine,root.ownerDocument);
  let coach=scenery(settings);
  const keys=createRaceKeyboardState(),touch=createRaceTouchState(),pad=createRaceGamepadState();
  const clock=createFixedStepClock({tolerateStalls:true});
  const best=[0,0,0];
  const canvas=flat.getContext('2d',{alpha:false});
  const budget=new FrameBudget();
  let resizeFlat=true,scale=1;
  let lastGate=null;
  const resized=()=>{lastGate=null;resizeFlat=true;refresh();};
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(resized):null;
  observer?.observe(flat);
  let renderer=null,fallback=false,disposed=false,raf=0,wake=0,replay=null,playing=false;
  let previous=-Infinity,lastSample=-1,previews=0;
  let config={guided:true,slow:true,...settings};
  const frame=()=>replay??(lesson.samples.length-1);
  function refresh(){
    if(!raf&&!disposed)raf=requestAnimationFrame(tick);
  }
  function release(){
    keys.clear();touch.clear();pad.reset();clock.reset();
  }
  function pause(){
    lesson.pause();playing=false;release();refresh();
  }
  function fail(){
    if(disposed||fallback)return;
    fallback=true;
    renderer?.dispose();renderer=null;
    pause();
  }
  function view(){
    return fallback?'2d':config.camera;
  }
  function draw(running,now){
    const engine=lesson.stateAt(frame());
    // On the grid, neither the car nor the world clock moves. Only the DOM
    // timer and the pressure trace change between two lamp transitions.
    const gate=running&&engine.launchLesson?lesson.cue(frame()).signal:null;
    if(gate&&lastGate===gate&&lastSample>=0){lastSample=frame();return;}
    lastGate=gate;
    if(view()!=='2d'){
      try{
        if(!renderer){
          renderer=new KartRenderer3D(world,{
            quality:config.quality,coach,cameraMode:view(),onContextLost:fail,onError:fail
          });
        }
        if(!running||gate)renderer.budget.interrupt();
        renderer.setCameraMode(view());
        if(lastSample>frame()||Math.abs(lastSample-frame())>9)renderer.camera=null;
        renderer.draw(engine,Math.max(1,frame()-lastSample)*lessonTick);
        lastSample=frame();
        return;
      }catch{fail();}
    }
    // Playback and the race share the fixed 60 Hz simulation. Lower only
    // the canvas backing resolution when the 2D renderer misses its budget.
    // Stationary and scrubbed views always restore the requested tier.
    const data=document.documentElement.dataset;
    const moving=running&&!engine.launchLesson;
    const profile=moving?budget.observe(true,now,data):initialTier(data.gameQuality);
    if(!moving)budget.last=null;
    if(scale!==profile.scale){scale=profile.scale;resizeFlat=true;}
    if(resizeFlat){
      resizeFlat=false;
      const [width,height]=lessonResolution(flat.clientWidth,window.devicePixelRatio,scale);
      if(flat.width!==width||flat.height!==height){
        flat.width=width;flat.height=height;
      }
    }
    canvas.setTransform(flat.width/960,0,0,flat.height/540,0,0);
    canvas.clearRect(0,0,960,540);
    engine.drawRaceCameraBackdrop(canvas);
    engine.drawRearRoad(canvas,true);
    engine.drawRearPlayerKart(canvas);
    lastSample=frame();
  }
  function notify(){
    const {phase,target,score,reason,plan,marks,samples}=lesson;
    const position=frame(),sample=samples[position];
    const cue=lesson.cue(position);
    report({phase,target,score,reason,best:best[target],marks:[...marks],plan,
      streets:lesson.engine.track.environment?.quarter?.sites?.length||0,coach:!!coach,
      view:view(),fallback,replay:replay!==null,playing,position,end:samples.length-1,
      seen:sample.seen,turn:sample.keys.steer||Number(!!sample.keys.right)-Number(!!sample.keys.left),
      cue,trace:samples,brake:sample.keys.down,drift:sample.keys.space});
  }
  function drive(){
    const keyboard=keys.snapshot(),buttons=touch.snapshot(),controller=pad.read(readBrowserGamepads());
    const held=k=>Boolean(keyboard[k]||buttons[k]);
    lesson.step({
      laneAssist:config.guided,steer:controller.steer||0,
      left:held('left'),right:held('right'),
      up:held('up'),throttle:controller.throttle||0,
      down:held('down')||!!controller.brake,space:held('space')||!!controller.drift
    });
  }
  function tick(now){
    raf=0;
    if(disposed)return;
    const before=lesson.phase;
    const wasPlaying=playing;
    const steps=clock.advance(now,{paused:!playing&&before!=='drive',speed:playing?.25:config.slow?.5:1});
    if(playing){
      replay=Math.min(replay+steps,lesson.samples.length-1);
      if(replay===lesson.samples.length-1)playing=false;
    }else if(before==='drive'){
      for(let i=0;i<steps&&lesson.phase==='drive';i++)drive();
      if(lesson.phase==='result'){
        // The pedal buttons disappear at the finish. Keep their keyboard
        // focus in the lesson so replay and restart remain reachable.
        if(root.contains(document.activeElement)&&document.activeElement?.closest('.ks-driving')){
          root.focus({preventScroll:true});
        }
        best[lesson.target]=Math.max(lesson.score,best[lesson.target]);
        release();
      }
    }
    const running=playing||lesson.phase==='drive';
    if(!running||lastSample!==frame()||steps||previous===-Infinity)draw(running,now);
    if(!running||before!==lesson.phase||playing!==wasPlaying||now-previous>=50){
      notify();previous=now;
    }
    if(running)refresh();
    else if(lesson.phase==='ready'&&previews++<14){
      // A driver atlas may finish asynchronously on the stationary grid.
      clearTimeout(wake);wake=setTimeout(refresh,220);
    }
  }
  function restart(target){
    root.focus({preventScroll:true});
    release();lesson.restart(target);replay=null;playing=false;
    lastSample=-1;previous=-Infinity;
    if(renderer)renderer.camera=null;
    refresh();
  }
  function toggle(){
    if(playing){pause();return;}
    if(lesson.phase==='drive'){pause();return;}
    if(lesson.phase==='result')restart();
    clock.reset();
    lesson.start();refresh();
  }
  function play(){
    if(lesson.phase!=='result')return;
    if(replay===null||replay>=lesson.samples.length-1)replay=0;
    playing=!playing;clock.reset();refresh();
  }
  function seek(frame){
    if(!Number.isInteger(frame)||!lesson.samples[frame]||lesson.phase!=='result')return;
    playing=false;replay=frame;clock.reset();refresh();
  }
  const motion={arrowleft:'left',a:'left',q:'left',arrowright:'right',d:'right',
    arrowup:'up',z:'up',w:'up',arrowdown:'down',s:'down',shift:'space',' ':'space'};
  function pressed(event){
    if(event.altKey||event.metaKey||event.ctrlKey||event.target.closest('input,select,textarea,[contenteditable]'))return;
    const key=event.key.toLowerCase(),button=event.target.closest('button');
    if(key===' '&&button)return;
    if(key==='p'){if(!event.repeat)toggle();}
    else if(key==='r'){if(!event.repeat)restart();}
    else if(key==='v'){if(!event.repeat)play();}
    else if(Object.hasOwn(motion,key)){
      if(motion[key]==='up'&&lesson.target!==2)return;
      keys.hold(event,motion[key]);
      if(lesson.target!==2&&lesson.phase==='ready'&&!event.repeat&&['left','right'].includes(motion[key]))toggle();
    }else return;
    event.preventDefault();event.stopPropagation();
  }
  const released=e=>keys.release(e);
  const visibility=()=>{if(document.hidden)pause();};
  root.addEventListener('keydown',pressed);
  window.addEventListener('keyup',released,true);
  window.addEventListener('blur',pause);
  window.addEventListener('resize',resized);
  document.addEventListener('visibilitychange',visibility);
  refresh();
  return {
    toggle,pause,restart,seek,play,
    hold(id,key){
      touch.hold(id,key);
      if(lesson.phase==='ready'&&['left','right'].includes(key))toggle();
    },
    release(id){touch.release(id);},
    configure(update){
      if(config.camera!==update.camera)lastSample=-1;
      if(config.quality!==update.quality&&renderer)renderer.setQuality(update.quality);
      config={...config,...update};
      coach=scenery(config);
      renderer?.setCoach(coach);
      lastGate=null;previous=-Infinity;refresh();
    },
    dispose(){
      disposed=true;
      cancelAnimationFrame(raf);clearTimeout(wake);
      root.removeEventListener('keydown',pressed);
      window.removeEventListener('keyup',released,true);
      window.removeEventListener('blur',pause);
      observer?.disconnect();
      window.removeEventListener('resize',resized);
      document.removeEventListener('visibilitychange',visibility);
      release();renderer?.dispose();lesson.dispose();
    }
  };
}
