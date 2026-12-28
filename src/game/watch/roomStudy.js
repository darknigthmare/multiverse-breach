import { roomRoute,roomX,roomZ } from './roomPlans.js';
import { tourStart,tourStep,tourAction,tourReplay,tourGuide,tourSave,tourRecord,tourLimit } from './roomTour.js';
import { glassStart,glassStep,glassAction,glassReplay,glassGuide,glassSave,glassRecord } from './glassTour.js';
import { glassPieces } from './glassPieces.js';
import { roomEye } from './roomView.js';
import { cardinal,dialYaw,wrapAngle,clamp } from './view.js';

const keys='URDL',steps=['forward','right','back','left'];
const ease=t=>t*t*(3-2*t);
const rest=-.141,standZoom=1.074;

// The gallery runs while the street log is parked at the console. It
// never issues repair, switch or return commands to the outer simulation.
export function roomStudy(room,notebook,notify=()=>{},cue=()=>{},craft=false){
  const pieces=craft?glassPieces(room):null;
  const {stops,nearby}=pieces?.board||room;
  const start=craft?glassStart:tourStart,step=craft?glassStep:tourStep;
  const available=craft?glassAction:tourAction,replay=craft?glassReplay:tourReplay;
  const itinerary=craft?glassGuide:tourGuide,save=craft?glassSave:tourSave;
  const validate=craft?glassRecord:tourRecord;
  let record=validate(room,notebook?.read(room));
  let walk=record?.walk||'',state=replay(room,walk);
  let page='',open=false,dirty=false,delay=0,waiting=0;
  let queue='',pending='',move=null,yaw=0,pitch=rest;
  let plaque=-1,marker=null,path=null,goal=null,unsaved=false;
  const par=itinerary(room).length;
  let orbit,feedback='',phase=0;
  function show(index){
    plaque=index;
    if(craft){
      feedback='';
      phase=0;
      const done=state.lit&(1<<index);
      orbit={index:index+3,yaw:done?dialYaw(pieces.panels[index].face):0,pitch:-.104,zoom:standZoom};
    }else orbit={index,yaw:index===0?.391:0,pitch:index===0?-.318:-.073,zoom:1};
    notify();
  }
  function pan(dx,dy,zoom=0){
    if(craft&&dx&&feedback!=='compare')feedback='';
    orbit={...orbit,yaw:wrapAngle(orbit.yaw+dx),pitch:clamp(orbit.pitch+dy,-1.147,.121),
      zoom:clamp(orbit.zoom+zoom,craft?.88:.82,1.421)};
    notify();
  }
  function flush(){
    if(!dirty)return;
    const updated=save(room,record,walk);
    if(!updated)return;
    const saved=notebook?notebook.save(room,record,updated):updated;
    unsaved=!saved;
    if(saved){
      record=saved;
      dirty=false;
    }else notify('unsaved');
  }
  function finish(){
    if(!move)return;
    yaw=wrapAngle(move.yaw);pitch=move.pitch;
    move=null;notify();
  }
  function stop(){
    finish();
    queue=pending='';waiting=0;marker=null;
  }
  function suspend(){
    stop();flush();
  }
  const action=()=>available(room,state);
  const route=()=>{
    if(path==null){
      const full=itinerary(room,state);
      path=full.split(/[Eabcd]/,1)[0];
      goal=state.at;
      for(const key of path)goal=room.steps[goal*4+keys.indexOf(key)];
    }
    return path;
  };
  function face(at=state.at){
    const i=nearby[at];
    if(i===-1)return null;
    const destination=stops[i];
    return {yaw:Math.atan2(roomX(destination)-roomX(at),roomZ(at)-roomZ(destination)),
      pitch:room.map[at]==='+'?-.304:-.104};
  }
  function startMove(from,heading,tilt,ms){
    move={from,fromYaw:yaw,fromPitch:pitch,yaw:yaw+wrapAngle(heading-yaw),pitch:tilt,t:0,ms};
    notify();
  }
  function faceCase(){
    const facing=face();
    if(facing)startMove(state.at,facing.yaw,facing.pitch,145);
  }
  function pointToNext(){
    const next=keys.indexOf(route()[0]);
    if(next>=0)startMove(state.at,dialYaw(next),rest,142);
    else if(action()===stops.length)startMove(state.at,0,-.074,142);
    else faceCase();
  }
  function toggle(){
    suspend();page='';plaque=-1;
    open=!open;
    if(open){
      if(state.finish){walk='';state=start(room);path=null;}
      const next=keys.indexOf(route()[0]);
      const facing=next<0?face():null;
      yaw=next>=0?dialYaw(next):facing?.yaw||0;
      pitch=facing?.pitch??rest;
    }
    notify(unsaved?'unsaved':'');
  }
  function saveLater(){
    dirty=true;delay=537;
  }
  function command(key,auto=false){
    const next=step(room,state,key);
    if(!next){notify('furniture');return false;}
    if(walk.length>=tourLimit-1&&!next.finish){notify('galleryFull');return false;}
    const at=state.at;
    walk+=key;state=next;path=null;
    saveLater();
    if(craft&&'abcd'.includes(key)){
      const installed=state.lit&(1<<plaque);
      feedback=installed?'right':'miss';
      cue(installed?'confirm':'click');
      notify();flush();
      return true;
    }
    plaque=-1;
    if(key==='E'){
      if(!state.finish){
        show(nearby[at]);faceCase();
      }else{yaw=0;pitch=.158;}
      cue(state.finish?'confirm':'click');
      notify();flush();
    }else{
      const orient=auto&&!queue&&nearby[next.at]!==-1?face():null;
      startMove(at,orient?.yaw??(auto?dialYaw(keys.indexOf(key)):yaw),
        orient?.pitch??(auto?rest:pitch),auto?167:193);
    }
    return true;
  }
  function guide(tile=null){
    if(!open||state.finish)return;
    stop();
    const index=craft?stops.indexOf(tile):-1;
    const target=index<0?tile:pieces.panels[index].at;
    const path=target===null?route():roomRoute(room,state.at,target);
    if(path==null){notify('furniture');return;}
    page='';plaque=-1;
    if(path.length){
      marker=tile??goal;
      queue=path;
    }else if(tile==null)pointToNext();
    else if(stops.includes(tile)||craft&&nearby[tile]>=0)faceCase();
    notify();
  }
  function send(key){
    if(key==='cancel'){
      if(page){page='';notify();}
      else if(queue){stop();notify('stopped');}
      else if(plaque!==-1){plaque=-1;notify();}
      else toggle();
      return;
    }
    if(key==='aim'||(craft&&key==='artisans')){toggle();return;}
    if(key==='map'&&page!=='retryTour'&&!state.finish){
      suspend();plaque=-1;page=page?'':'floor';notify();return;
    }
    if(key==='reset'){
      if(page==='retryTour'||!walk||state.finish)key='newTour';
      else{suspend();page='retryTour';notify();return;}
    }
    if(key==='newTour'&&(page==='retryTour'||!walk||state.finish)){
      stop();state=start(room);walk='';path=null;page='';plaque=-1;pitch=rest;
      yaw=dialYaw(keys.indexOf(route()[0]));
      saveLater();notify();flush();return;
    }
    if(state.finish){
      if(key==='use')toggle();
      return;
    }
    if(craft&&key==='guide'&&plaque!==-1&&action()!==-1){
      feedback=feedback==='compare'?'':'compare';
      notify();return;
    }
    if(key==='guide'&&page!=='retryTour'){
      if(queue){stop();notify('stopped');}
      else guide();
      return;
    }
    if(page)return;
    if(key==='undo'){
      if(!walk)return;
      stop();plaque=-1;
      walk=walk.slice(0,-1);
      state=replay(room,walk);path=null;
      saveLater();notify('undo');
      return;
    }
    if(key==='use'){
      stop();
      if(plaque!==-1){
        if(craft&&action()===plaque)command('abcd'[cardinal(orbit.yaw)]);
        else{plaque=-1;notify();}
        return;
      }
      const i=nearby[state.at];
      if(craft&&i>=0){show(i);faceCase();}
      else if(action()!==-1)command('E');
      else if(i!==-1){show(i);faceCase();}
      else{pointToNext();notify(craft?'approachBench':'approachCase');}
      return;
    }
    if(plaque!==-1){
      if(key==='turnLeft'||key==='left'||key==='turnRight'||key==='right'){
        const sign=key==='turnLeft'||key==='left'?-1:1;
        const target=dialYaw(cardinal(orbit.yaw)+sign);
        pan(craft?target-orbit.yaw:sign*Math.PI/8,0);
      }
      if(key==='forward'||key==='back')pan(0,0,key==='forward'?.14:-.14);
      if(key==='centre')show(plaque);
      return;
    }
    const turn=key==='turnLeft'||key==='turnRight';
    if(!turn&&!steps.includes(key))return;
    if(queue)stop();
    if(move){pending=key;return;}
    plaque=-1;
    if(turn)startMove(state.at,dialYaw(cardinal(yaw)+(key==='turnLeft'?-1:1)),pitch,144);
    else command(keys[(cardinal(yaw)+steps.indexOf(key))%4]);
  }
  function tick(ms,still){
    if(!open||page)return;
    if(plaque!==-1&&craft&&!still)phase=(phase+ms/4000)%1;
    if(dirty&&delay>0){
      delay=Math.max(0,delay-ms);
      if(!delay)flush();
    }
    if(move){
      move.t=still?1:Math.min(1,move.t+ms/move.ms);
      const u=ease(move.t);
      yaw=move.fromYaw+(move.yaw-move.fromYaw)*u;
      pitch=move.fromPitch+(move.pitch-move.fromPitch)*u;
      if(move.t>=1)finish();
    }
    waiting=Math.max(0,waiting-ms);
    if(!move&&pending){
      const key=pending;pending='';send(key);
    }else if(!move&&!waiting&&queue){
      const key=queue[0];queue=queue.slice(1);
      if(!command(key,true))stop();
      if(!queue)marker=null;
      if(still)waiting=174;
    }
  }
  function look(dx,dy){
    if(!open||page||state.finish)return;
    if(plaque!==-1){pan(dx,dy);return;}
    stop();
    yaw=wrapAngle(yaw+dx);
    pitch=clamp(pitch+dy,-1.23,1.119);
    notify();
  }
  function camera(){
    return {eye:roomEye(room,state.at,move?.from??state.at,move?ease(move.t):1),yaw,pitch,
      orbit:plaque>=0?(craft?{...orbit,phase}:orbit):null};
  }
  function snapshot(){
    const best=record?.best?.length||(state.finish?walk.length:0);
    const visit=open?{state,walk,panel:page||(plaque===-1?'gallery':'exhibit'),plaque,queue,marker,unsaved,
      orbit:plaque>=0?orbit:null,zoomPercent:plaque>=0?Math.round(100*orbit.zoom/(craft?standZoom:1)):100,
      craft,pieces,feedback:plaque>=0?feedback:'',face:craft&&plaque>=0?cardinal(orbit.yaw):-1,
      yaw,pitch,route:route(),goal,action:action(),nearby:nearby[state.at]}:null;
    return {visit,log:{state,walk},par,best,resume:state.finish?0:walk.length,seen:state.lit,solved:Boolean(best),walking:Boolean(move)};
  }
  return {toggle,send,guide,flush,suspend,camera,look,tick,snapshot,get active(){return open;},get atStand(){return craft&&open&&plaque>=0;}};
}
