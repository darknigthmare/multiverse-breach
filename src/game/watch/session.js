import {
  watchReplay,watchStart,watchRecord,watchSave,watchStep,watchTarget,
  watchLimit,watchRoute,watchTurns,watchSolution,onLever
} from './round.js';
import { roomDesk } from './roomDesk.js';
import { deskCamera } from './roomView.js';
import { switchYaw,switchPitch } from './lanternState.js';
import { cardinal,dialYaw,wrapAngle,walkEye,clamp } from './view.js';

const directions='URDL',defaultPitch=-.086;
const eased=t=>t*t*(3-2*t);
const steps=['forward','right','back','left'];
const motion=new Set([...steps,'turnLeft','turnRight']);
const layer=s=>s.finish?'complete':s.inside?'mechanism':'walk';

// Only the world-space command log is durable. A camera drag, time in a
// menu, a held button and an interrupted guided walk never change a score.
export function watchSession(plan,entry,events={}){
  let record=watchRecord(plan,entry),walk=record?.walk||'';
  let s=watchReplay(plan,walk),previous=walk;
  const restoredLever=onLever(plan,s);
  const openDesk=()=>s.inside?roomDesk(plan,plan.posts[s.index],s.dials,events,notify):null;
  let desk=openDesk();
  let yaw=restoredLever?switchYaw:0,pitch=restoredLever?switchPitch:defaultPitch;
  let tween=null,queue='',pending='',waiting=0;
  let panel='',notice='',hint='',selected=0,frozen=false,disposed=false;
  let time=0,revision=1,route=null,guideTo=null;
  function notify(message=''){
    notice=message;
    revision++;
  }
  function stop(){
    queue='';pending='';waiting=0;guideTo=null;
  }
  function flush(){
    if(disposed)return;
    desk?.study.flush();
    if(previous===walk)return;
    const next=watchSave(plan,record,walk);
    if(!next)return;
    // The city journal only receives the old record and the input log.
    // Identify a new slot even on the first write or after a reset.
    const before=record??{version:plan.version,world:plan.world,walk:'',best:''};
    const result=events.save?.(before,walk,next);
    if(result===false){notify('unsaved');return;}
    record=next;
    previous=walk;
  }
  const routeNow=()=>route??(route=watchRoute(plan,s));
  const target=()=>watchTarget(plan,s);
  function snapshot(){
    const station=desk?.snapshot(),visit=station?.visit;
    return {s,walk,record,revision,time,panel:panel||visit?.panel||layer(s),queue:visit?.queue??queue,guideTo,frozen,station,
      hint,selected,notice,moving:Boolean(tween||station?.moving),yaw,pitch,route:routeNow(),
      atTarget:!s.finish&&s.at===target(),post:plan.posts[s.index],target:target()};
  }

  function finishMotion(){
    if(!tween)return;
    yaw=wrapAngle(tween.yaw);
    pitch=tween.pitch;
    tween=null;
    revision++;
  }
  function camera(){
    if(desk?.study.active)return desk.study.camera();
    if(desk)return deskCamera(desk.room);
    if(!tween)return {eye:walkEye(plan,s.at),yaw,pitch};
    return {eye:walkEye(plan,s.at,tween.from,eased(tween.t)),yaw,pitch};
  }
  function moveView(from,angle,tilt,ms){
    tween={from,fromYaw:yaw,fromPitch:pitch,yaw:yaw+wrapAngle(angle-yaw),
      pitch:tilt,t:0,ms};
    revision++;
  }

  function command(key,auto=false){
    const before=s,next=watchStep(plan,s,key);
    if(!next){
      notify(s.inside?'misaligned':key==='E'?'approach':'blocked');
      return false;
    }
    if(walk.length>=watchLimit-1&&!next.finish){
      stop();notify('limit');return false;
    }
    walk+=key;
    s=next;route=null;hint='';
    if(before.inside!==s.inside){desk?.study.suspend();desk=openDesk();}
    if(before.at!==s.at){
      const angle=auto?dialYaw(directions.indexOf(key)):yaw;
      if(s.at===target()&&auto&&onLever(plan,s)){
        moveView(before.at,switchYaw,switchPitch,289);
      }else if(s.at===target()&&auto&&plan.posts[s.index]){
        moveView(before.at,0,defaultPitch,289);
      }else moveView(before.at,angle,auto?defaultPitch:pitch,auto?201:227);
      notify(s.at===target()?'ready':'');
    }else if(key==='E'){
      selected=0;
      if(s.inside){yaw=0;pitch=defaultPitch;}
      if(before.phase!==s.phase){
        // Keep the new lens on screen until the player turns away.
        notify(s.phase?'blue':'amber');
      }else notify(s.finish?'complete':s.inside?'tune':'registered');
      events.cue?.(s.finish||!s.inside?'confirm':'click');
      flush();
    }else if(s.inside){
      selected=watchTurns.indexOf(key)%3;
      desk.turn(key,s.dials);
      notify(s.dials===plan.posts[s.index].goal?'aligned':'');
    }else notify();
    return true;
  }
  function reset(){
    stop();tween=null;panel='';hint='';selected=0;
    desk?.study.suspend();desk=null;
    s=watchStart(plan);walk='';route=null;pitch=defaultPitch;yaw=0;
    notify('new');flush();
  }
  function undo(){
    if(!walk||s.finish)return;
    stop();tween=null;hint='';
    walk=walk.slice(0,-1);
    s=watchReplay(plan,walk);route=null;
    desk?.study.suspend();desk=openDesk();
    if(s.inside){yaw=0;pitch=defaultPitch;}
    notify('undo');
  }
  function guide(tile){
    if(frozen||disposed||s.finish)return;
    if(desk?.study.active){
      if(!panel)desk.study.guide(tile);
      return;
    }
    if(s.inside)return;
    tile??=target();
    stop();finishMotion();panel='';
    const path=watchRoute(plan,s,tile);
    if(path==null){notify('blocked');return;}
    if(!path){notify(s.at===target()?'ready':'here');return;}
    queue=path;guideTo=tile;
    notify('guiding');
  }
  function closePanel(){
    panel='';notify();
  }
  function send(action){
    if(frozen||disposed)return;
    if(action==='exit'){
      stop();flush();events.exit?.();return;
    }
    if(!panel&&desk?.study.active&&action!=='pause'){
      desk.study.send(action);return;
    }
    if(action==='cancel'){
      if(panel){closePanel();return;}
      if(s.finish){send('exit');return;}
      if(s.inside){command('X');flush();return;}
      if(queue){stop();notify('stopped');return;}
      action='pause';
    }
    if(action==='resume'){closePanel();return;}
    if(action==='reset'&&panel==='pause'&&desk?.study.active){
      panel='';desk.study.send(action);return;
    }
    if(action==='reset'){
      if(s.finish||!walk){reset();return;}
      stop();finishMotion();panel='reset';notify();return;
    }
    if(action==='confirmReset'&&panel==='reset'){reset();return;}
    if(s.finish)return;
    if(action==='pause'){
      stop();finishMotion();
      if(panel)closePanel();
      else{panel='pause';desk?.settle();desk?.study.suspend();notify();flush();}
      return;
    }
    if(action==='map'&&!s.inside&&(!panel||panel==='map')){
      stop();finishMotion();
      panel=panel?'':'map';notify();return;
    }
    if(action==='guide'&&panel==='map'){guide();return;}
    if(panel)return;
    if(action==='undo'){undo();return;}
    if(s.inside){
      if(action==='aim'||action==='map'||action==='artisans'){
        desk.settle();
        desk.visit(action==='artisans');
        if(action==='map')desk.study.send('map');
        return;
      }
      const i=watchTurns.indexOf(action);
      if(action.length===1&&i>=0)command(action);
      else if(action==='use')command('E');
      else if(action==='guide'){
        const post=plan.posts[s.index];
        hint=watchSolution(post.code,s.dials,post.goal)[0]||'';
        if(hint)selected=watchTurns.indexOf(hint)%3;
        notify(hint?'hint':'aligned');
      }else if(action==='left'||action==='turnLeft'||action==='right'||action==='turnRight'){
        selected=(selected+(action==='left'||action==='turnLeft'?2:1))%3;
        notify();
      }else if(action==='forward'||action==='back')command(watchTurns[selected+(action==='forward'?0:3)]);
      return;
    }
    if(action==='guide'){
      if(queue){stop();notify('stopped');}
      else guide();
      return;
    }
    if(action==='aim'){
      stop();finishMotion();
      const direction=routeNow()[0];
      if(!direction&&onLever(plan,s))moveView(s.at,switchYaw,switchPitch,191);
      else moveView(s.at,direction?dialYaw(directions.indexOf(direction)):0,defaultPitch,191);
      notify();
      return;
    }
    if(action==='use'){
      stop();finishMotion();
      if(s.at===target()||onLever(plan,s))command('E');
      else{
        send('aim');
        if(plan.lanterns&&s.at===plan.posts[s.index]?.at)notify('wrongFlame');
      }
      return;
    }
    if(!motion.has(action))return;
    if(queue){stop();finishMotion();}
    if(tween){pending=action;return;}
    if(action==='turnLeft'||action==='turnRight'){
      moveView(s.at,dialYaw(cardinal(yaw)+(action==='turnLeft'?-1:1)),pitch,173);
      notify();
    }else{
      const k=(cardinal(yaw)+steps.indexOf(action))%4;
      command(directions[k]);
    }
  }

  function look(dx,dy){
    if(disposed||frozen||panel||s.finish||!Number.isFinite(dx+dy))return;
    if(desk?.study.active){desk.study.look(dx,dy);return;}
    if(s.inside)return;
    stop();finishMotion();
    yaw=wrapAngle(yaw+dx);
    pitch=clamp(pitch+dy,-1.057,.94);
    revision++;
  }
  function tick(elapsed,still=false){
    if(frozen||disposed||panel||s.finish)return;
    const ms=clamp(elapsed||0,0,110);
    if(desk){
      if(desk.study.active&&!desk.study.atStand&&!still)time+=ms*.001;
      desk.tick(ms,still);return;
    }
    if(!still)time+=ms*.001;
    if(tween){
      const move=tween;
      move.t=still?1:Math.min(1,move.t+ms/move.ms);
      const u=eased(move.t);
      yaw=move.fromYaw+(move.yaw-move.fromYaw)*u;
      pitch=move.fromPitch+(move.pitch-move.fromPitch)*u;
      if(move.t>=1)finishMotion();
    }
    waiting=Math.max(0,waiting-ms);
    if(!tween&&pending){
      const key=pending;pending='';send(key);
    }else if(!tween&&!waiting&&queue){
      const key=queue[0];
      queue=queue.slice(1);
      if(!command(key,true))stop();
      if(!queue)guideTo=null;
      if(still)waiting=207;
    }
  }
  function freeze(value){
    const next=Boolean(value);
    if(frozen===next||disposed)return;
    frozen=next;
    if(frozen){stop();finishMotion();desk?.settle();desk?.study.suspend();flush();}
    revision++;
  }
  function dispose(){
    if(disposed)return;
    stop();flush();disposed=true;
  }
  return {send,tick,look,guide,freeze,flush,dispose,camera,snapshot};
}

export function watchKey(event,inside){
  const key=event.key?.toLowerCase();
  if(inside){
    if(key==='t')return 'artisans';
    const k=Number(event.code?.match(/^(?:Digit|Numpad)([123])$/)?.[1]||key);
    if(Number.isInteger(k)&&k>=1&&k<=3)return watchTurns[k-1+(event.shiftKey?3:0)];
  }
  return ({
    w:'forward',z:'forward',arrowup:'forward',arrowdown:'back',s:'back',
    arrowleft:'turnLeft',arrowright:'turnRight',a:'left',q:'left',d:'right',
    g:'guide',e:'use',' ':'use',enter:'use',x:'undo',r:'reset',m:'map',
    escape:'cancel',p:'pause',b:'exit',v:'aim',f:'photo',c:'centre'
  })[key]||'';
}
