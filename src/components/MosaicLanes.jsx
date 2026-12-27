import {useWalker} from './useWalker.js';
import React, { useEffect,useEffectEvent,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState } from 'react';
import { counterOutfit } from '../game/mosaicCounter.js';
import {
  enterLanes,lanesFor,laneRecord,replayLane,laneLimit,lanePath,laneStep,laneGoal,laneVote,
  laneDelta,laneX,laneY
} from '../game/mosaicLanes.js';
import {
  laneSize,lanePick,lanePoint,paintLaneActors,paintLaneBearing
} from '../game/mosaicLanesArt.js';
import { getUniverseHubId } from '../game/mosaicHubId.js';
import { cityPhases,cityTime,localClimate,localConditions } from '../game/mosaicCityClimate.js';
import { sceneEffects } from '../game/sceneOptics.js';
import { laneBackdrop,paintLaneLight } from '../game/mosaicLaneLight.js';
import { serviceRun,tramLine } from '../game/mosaicLaneTransit.js';
import { rideFrame,paintVehicle } from '../game/mosaicTramScene.js';
import LaneTransit from './LaneTransit.jsx';
import StreetTraverse from './StreetTraverse.jsx';
import RidgeWalk from './RidgeWalk.jsx';
import HorizonSurvey from './HorizonSurvey.jsx';
import { observations } from '../game/horizonSurvey.js';
import './MosaicLanes.css';

const directions = [
  ['L',-45,'Gauche','Left'],['U',45,'Haut','Up'],['D',-135,'Bas','Down'],['R',135,'Droite','Right']
];
const keys = {
  arrowleft:'L',q:'L',a:'L',arrowright:'R',d:'R',arrowup:'U',w:'U',z:'U',arrowdown:'D',s:'D',
  e:'E',g:'G',b:'B',x:'X',m:'M',r:'reset',1:'1',2:'2'
};
function Scene({plan,s,previous,goal,progress,title,frozen,tap,zoom,toggle,t,sky,service,cycle}) {
  const walker=useWalker();
  const view=useRef(null), projection=useRef(null), ground=useRef(null), sprites=useRef(null);
  const {room,done}=s;
  const {clock,effects,weather}=sky;
  const run=useMemo(()=>service && room<0?serviceRun(tramLine(plan),service):null,[plan,room,service]);
  const elapsed=useRef(0);
  useLayoutEffect(()=>{
    const canvas=view.current.ownerDocument.createElement('canvas');
    [canvas.width,canvas.height]=laneSize;
    ground.current=laneBackdrop(canvas,plan,{room,done},clock,effects);
    const overlay=canvas.ownerDocument.createElement('canvas');
    [overlay.width,overlay.height]=laneSize;
    sprites.current=overlay;
    return ()=>{ground.current.release();overlay.width=0;ground.current=sprites.current=null;};
  },[room,done,plan,clock,effects]);
  useLayoutEffect(()=>{
    if(frozen)return;
    const canvas=view.current,c=canvas.getContext('2d');
    const outfit={...counterOutfit(progress),walker}, media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const overlay=sprites.current;
    const actor=overlay.getContext('2d');
    const [w,h]=laneSize;
    let frame, last, started=performance.now();
    function draw(now) {
      const still=media.matches || document.documentElement.dataset.gameMotion==='reduced';
      if(!last || now-last>=39 || still) {
        const f=still || previous===s.at ? 1 : Math.min(1,Math.max(0,(now-started)/100));
        if(!still && last)elapsed.current+=Math.min(96,now-last);
        const time=still?0:elapsed.current;
        last=now;
        actor.clearRect(0,0,w,h);
        const start=lanePoint(s,previous??s.at);
        const centre=lanePoint(s,s.at).map((v,i)=>start[i]*(1-f)+v*f);
        const vehicle=run && rideFrame(run,still?0:(time*.57+2500)%(run.cost*84+4800));
        const centres=vehicle?[centre,[vehicle.x,vehicle.y]]:[centre];
        paintLaneLight(actor,ground.current,time/1000,still,centres,weather);
        if(vehicle) {
          const d=Math.hypot(centre[0]-vehicle.x,centre[1]-vehicle.y);
          actor.save();
          actor.globalAlpha=Math.min(1,.18+d/86);
          paintVehicle(actor,plan,vehicle,.66);
          actor.restore();
        }
        const [px,py]=paintLaneActors(actor,plan,s,goal,outfit,previous,f,time);
        const ratio=zoom?(s.room<0?2.16:1.55):1;
        const x=Math.max(0,Math.min(w-w/ratio,px-w/ratio*.5));
        const y=Math.max(0,Math.min(h-h/ratio,py-h/ratio*.59));
        projection.current={x,y,ratio};
        for(const layer of [ground.current.canvas,overlay]) c.drawImage(layer,x,y,w/ratio,h/ratio,0,0,w,h);
        if(zoom && goal.at!==s.at)paintLaneBearing(c,s,goal,projection.current);
      }
      if(!still)frame=requestAnimationFrame(draw);
    }
    function restart(){cancelAnimationFrame(frame);last=null;draw(performance.now());}
    draw(started);
    media.addEventListener('change',restart);
    return ()=>{media.removeEventListener('change',restart);cancelAnimationFrame(frame);};
  },[plan,s,previous,goal,progress,frozen,zoom,clock,effects,weather,run,walker]);
  function pick(e) {
    if(!projection.current || frozen)return;
    const r=view.current.getBoundingClientRect(),{x,y,ratio}=projection.current;
    const tx=x+(e.clientX-r.left)*laneSize[0]/r.width/ratio;
    const ty=y+(e.clientY-r.top)*laneSize[1]/r.height/ratio;
    const tile=lanePick(s,tx,ty);
    if(tile!=null)tap(tile);
  }
  return <div className="lane-scene" data-lane-sky={clock?.phase} data-lane-effects={effects} data-lane-traffic={!!run}>
    <canvas data-lane-map data-walker={walker?.id||'scout'} width={laneSize[0]} height={laneSize[1]} ref={view} aria-label={title} onClick={pick}/>
    <button data-lane-zoom type="button" onClick={toggle} aria-pressed={zoom}>
      {zoom?t('Plan','Map'):t('Zoom','Zoom')} · M</button>
    {cycle && <button className="lane-hour" data-lane-hour type="button" onClick={cycle}>
      {cityTime(clock.minute)} · {t(cityPhases[clock.phase].fr,cityPhases[clock.phase].en)} ↻</button>}
    <div className="lane-compass" aria-hidden="true">{s.room<0?'◇':'ABC'[s.room]} · {laneX(s.at)} / {laneY(s.at)}</div>
  </div>;
}

export default function MosaicLanes({ref,arcade,id,lang,wing,progress,frozen,onCommand,onLeave,onTone,children,practice,climate}) {
  const i=lang==='fr'?0:1, t=(fr,en)=>i?en:fr;
  const entry=progress.cityLanes?.[id];
  const plan=useMemo(()=>lanesFor(arcade,entry),[arcade,entry]);
  const [phase,setPhase]=useState(1),[cinema,setCinema]=useState(true);
  const clock=useMemo(()=>climate || localClimate({
    id:getUniverseHubId(plan.world),universe:plan.world,place:{biome:plan.biome}
  },[387,744,1107,1364][phase]),[climate,phase,plan]);
  const effects=practice?(cinema?15:0):sceneEffects();
  const weather=practice?cinema:document.documentElement.dataset.gameWeather!=='0';
  const sky={clock,effects,weather};
  const cycle=practice?()=>setPhase(n=>(n+1)%4):null;
  const record=useMemo(()=>laneRecord(plan,entry),[plan,entry]);
  const survey=useRef(null),service=useRef(null),ridge=useRef(null);
  const post=useRef(null);
  const [crossing,setCrossing]=useState(false);
  const [west,setWest]=useState(false);
  const [hiking,setHiking]=useState(false);
  const [routing,setRouting]=useState(false);
  const [looking,setLooking]=useState(false);
  const [trip,setTrip]=useState(()=>({
    s:replayLane(plan,record.parked,record.done),moves:record.parked
  }));
  const [queue,setQueue]=useState(''),[hint,setHint]=useState('');
  const [zoom,setZoom]=useState(()=>window.matchMedia('(max-width: 700px)').matches);
  const {s,moves,previous}=trip;
  const toggle=()=>setZoom(current=>!current);
  const goal=useMemo(()=>laneGoal(plan,s),[plan,s]);
  const voting=laneVote(plan,s) && s.done!==3 && s.turn<laneLimit;
  const finished=s.done===3;
  const lookout=!!observations(plan.world);
  function route(){
    if(!finished || frozen || inside)return;
    setQueue('');setRouting(true);
  }
  function operate(code){
    if(!routing || frozen || document.hidden)return false;
    return onCommand({type:'operateLane',wing,world:plan.world,edition:plan.edition,done:s.done,service:code});
  }
  const canRun=finished&&s.room<0;
  function run(){
    if(!canRun||frozen)return;
    setQueue('');setCrossing(true);
  }
  function saveRun(code){
    if(!crossing||frozen||document.hidden)return false;
    return onCommand({type:'traverseLane',west,wing,world:plan.world,edition:plan.edition,done:s.done,code});
  }
  function hike(){
    if(!finished||frozen||inside)return;
    setQueue('');setHiking(true);
  }
  function saveHike(path,resume){
    if(!hiking||frozen||document.hidden)return false;
    return onCommand({type:'hikeLane',wing,world:plan.world,edition:plan.edition,done:s.done,moves:path,resume});
  }
  function openView(){
    if(!finished || !lookout || frozen || inside)return;
    setQueue('');setLooking(true);
  }
  function observe(point) {
    if(!looking||frozen||document.hidden)return false;
    const ok=onCommand({type:'observeLane',wing,world:plan.world,edition:plan.edition,done:s.done,index:record.observations?.length||0,point});
    if(ok)onTone?.('confirm');
    return ok;
  }
  const atGoal=s.at===goal.at, exhausted=s.turn>=laneLimit;
  const inside=s.room>=0, here=inside?s.room:plan.street.doors.indexOf(s.at);
  const target=inside?s.room:plan.street.doors.indexOf(goal.at);
  const atExit=inside && s.at===plan.threshold;
  const push=s.room===1 && Object.hasOwn(laneDelta,goal.action);
  const current=inside?plan.buildings[s.room].label[i]:plan.title[i];
  const plate=s.crate===plan.rooms[1].socket;
  const goalName=finished?current:'ABC'[target]+' · '+plan.buildings[target].label[i];
  const info=finished?t('Les deux traversées sont ouvertes. Explore les trois maisons.','Both crossings are open. Explore the three houses.'):
    !inside?t('Rejoins le seuil doré. E pour entrer.','Reach the gold doorstep. E to enter.'):
    goal.action==='B'?(s.room===2?t('Il manque les deux accords. Retourne dans la rue.','The seals are needed. Return to the lane.'):
      t('Accord obtenu. Reviens dans la rue avec B.','Seal acquired. Return to the lane with B.')):
    s.room===0?t('Reproduis la suite indiquée. E pour sonner chacune des cloches.','Follow the sequence. Use E to ring each bell.'):
    s.room===1?(push?t('Pousse la caisse sur la cible turquoise. G te place derrière la caisse.','Push the crate onto the turquoise target. G lines up the next push.'):
      t('La caisse est bloquée. Replace-la avec X.','The crate is stuck. Reset it with X.')):
    voting?t('Un projet par visite. L’autre restera disponible.','One project per visit. You can return for the other.'):
    t('Rejoins le médaillon de la guilde.','Stand on the guild seal.');
  const action=atGoal && push ? t('Pousser','Push'): !inside ? t('Entrer','Enter'):
    atExit?t('Sortir','Exit'):s.room===0?t('Sonner','Ring'):t('Agir','Act');
  function send(type,path) {
    return onCommand({type,wing,world:plan.world,edition:plan.edition,done:s.done,moves:path});
  }
  function restart() {
    setQueue('');setTrip({s:enterLanes(plan,s.done),moves:''});setHint('');
  }
  function saveError() {
    setHint(t('La sauvegarde a échoué. Reprends la visite pour réessayer.','Could not save. Resume the visit and try again.'));
  }
  function leave() {
    if(frozen||hiking&&!ridge.current?.leave())return;
    setQueue('');
    if(!finished && (moves || record.parked) && !send('parkLane',exhausted?'':moves))return saveError();
    onLeave();
  }
  function walk(at) {
    if(frozen || document.hidden)return;
    const path=lanePath(plan,s,at);
    setQueue(path||'');
    setHint(path==null?t('Vise une dalle libre.','Pick a clear tile.'):'');
  }
  function act(key,rest='') {
    if(frozen || document.hidden)return;
    if(key==='M'){toggle();return;}
    setQueue(rest);
    if(key==='reset' || exhausted){restart();return;}
    if(key==='G'){
      if(!queue)walk(goal.at);
      return;
    }
    if(key==='B' && !inside){leave();return;}
    if(key==='E' && push && atGoal)key=goal.action;
    const next=laneStep(plan,s,key);
    if(!next){
      setQueue('');
      setHint(t('Le repère doré indique la prochaine action.','The gold marker shows the next action.'));
      return;
    }
    if(next.finish){
      if(!send('restoreLane',moves+key))return saveError();
      const done=s.done|next.finish;
      setTrip({s:enterLanes(plan,done),moves:''});
      setHint('✓ '+plan.options[next.finish-1][i]+' · '+(done===3?'2/2':'1/2'));
      onTone?.('confirm');return;
    }
    const wrongNote=key==='E' && s.room===0 && next.room===0 && next.chimes<=s.chimes;
    setHint(wrongNote?t('Fausse note. Repars de la première cloche.','Wrong note. Begin at the first bell.'):'');
    if(next.chimes>s.chimes || (!plate && next.crate===plan.rooms[1].socket) || next.room!==s.room)onTone?.('confirm');
    if(next.turn===laneLimit)setQueue('');
    setTrip({s:next,moves:moves+key,previous:s.room===next.room?s.at:next.at});
  }
  function tap(at) {
    if(at===s.at){act('E');return;}
    if(s.room===1 && s.crate===at){
      const step=Object.keys(laneDelta).find(key=>s.at+laneDelta[key]===at);
      if(step){act(step);return;}
    }
    walk(at);
  }
  useImperativeHandle(ref,()=>({
    leave,
    keydown(event) {
      if(crossing){post.current?.keydown(event);return;}
      if(hiking){ridge.current?.keydown(event);return;}
      if(routing){service.current?.keydown(event);return;}
      if(looking){survey.current?.keydown(event);return;}
      const name=event.key.toLowerCase();
      if(name==='c'&&canRun){
        event.preventDefault();event.stopPropagation();if(!event.repeat)run();return;
      }
      if(name==='j'&&finished&&!inside){
        event.preventDefault();event.stopPropagation();if(!event.repeat)hike();return;
      }
      if(name==='t' && finished && !inside){
        event.preventDefault();event.stopPropagation();route();return;
      }
      if(name==='h' && finished && lookout && !inside){
        event.preventDefault();event.stopPropagation();openView();return;
      }
      if(!Object.hasOwn(keys,name))return;
      event.stopPropagation();event.preventDefault();
      if(!event.repeat || Object.hasOwn(laneDelta,keys[name]))act(keys[name]);
    }
  }));
  const walkOneStep=useEffectEvent(()=>act(queue[0],queue.slice(1)));
  useEffect(()=>{
    if(frozen){setQueue('');return;}
    if(!queue)return;
    const timer=setTimeout(walkOneStep,105);
    return ()=>clearTimeout(timer);
  },[frozen,queue]);
  const button=useRef(null);
  useEffect(()=>{
    if(!frozen)button.current?.focus({preventScroll:true});
  },[frozen,voting,finished,looking,routing,hiking,crossing]);
  const buttonText=exhausted?t('Recommencer','Restart'):queue?t('Arrêter','Stop')+' · G':
    goal.action==='X'?t('Replacer','Reset')+' · X':
    goal.action==='B'?t('Revenir','Return')+' · B':
    atGoal?action+' · E':t('Rejoindre','Walk to')+' · G';
  const mainKey=exhausted?'reset':queue?'G':['X','B'].includes(goal.action)?goal.action:atGoal?'E':'G';
  if(crossing)return <StreetTraverse key={plan.world+west} ref={post} lane={plan} {...{lang,sky,progress,frozen,onTone,west}}
    record={west?record.back:record.traverse} onTurn={()=>setWest(v=>!v)} onSave={saveRun} onExit={()=>setCrossing(false)}/>;
  if(hiking)return <RidgeWalk ref={ridge} {...{lang,frozen,sky,cycle,progress,onTone}} world={plan.world}
    record={record.hike} onSave={saveHike} onExit={()=>setHiking(false)}/>;
  if(routing)return <LaneTransit ref={service} {...{plan,record,lang,frozen,onTone,sky}} onSave={operate} onExit={()=>setRouting(false)}/>;
  if(looking)return <HorizonSurvey ref={survey} world={plan.world} lang={lang} points={record.observations}
    frozen={frozen} onPoint={observe} onExit={()=>setLooking(false)}/>;
  return <div className="lane-panels" data-lane-room={s.room} data-lane-tile={s.at} data-lane-turn={s.turn}
    data-lane-edition={plan.edition} data-lane-done={s.done} data-lane-next={mainKey} data-lane-walking={!!queue}>
    <Scene {...{plan,s,previous,goal,progress,frozen,tap,zoom,toggle,t,sky,cycle}} service={record.service} title={current}/>
    <section>
      <div className="lane-head"><strong>{goalName}</strong><small>{s.turn}/{laneLimit}</small></div>
      <div className="lane-status" aria-live="polite">
        <b data-lit={s.chimes===3}>A · {s.chimes}/3</b>
        <b data-lit={plate}>B · {plate?'✓':'◇'}</b>
        <b data-lit={finished}>C · {finished?2:s.done?1:0}/2</b>
        {s.room===0 && <span className="lane-notes" aria-label={plan.order}>
          {[...plan.order].map((n,k)=><i key={n} data-lit={k<s.chimes} data-current={k===s.chimes}>{n}</i>)}
        </span>}
      </div>
      <div className="lane-help" role="status">{exhausted?t('Limite atteinte. Repars du seuil.','Limit reached. Restart at the gate.'):hint||info}</div>
      {voting?<div className="lane-votes">{plan.options.map((line,k)=>
        <button type="button" key={k} ref={k===(s.done===1?1:0)?button:null} disabled={!!(s.done & (1<<k))}
          onClick={()=>act(String(k+1))} data-lane-vote={k+1}>{s.done & (1<<k)?'✓':k+1} · {line[i]}</button>)}</div>:
        <div className="lane-actions">
          {!finished && <button className="arc-main" ref={button} type="button" onClick={()=>act(mainKey)} data-lane-go>{buttonText}</button>}
          {finished && !inside && lookout && <button className="arc-main" type="button" onClick={openView} data-lane-horizon>
            {t('Belvédère','Lookout')} · H · {record.observations?.length||0}/3</button>}
          {finished && !inside && <button type="button" onClick={route} data-lane-service>
            {t('Navette','Shuttle')} · T {record.service?'✓':''}</button>}
          {finished && !inside && <button type="button" onClick={hike} data-lane-hike>
            {record.hike?.walk?t('Reprendre la montée','Resume walk'):t('Hauts chemins','High walks')} · J {record.hike?.best?'✓':''}</button>}
          {canRun&&<button type="button" onClick={run} data-lane-traverse>
            {t('Grande traverse','Cross-town courier')} · C {record.traverse?'→✓':''}{record.back?' ←✓':''}</button>}
          {finished && <button type="button" ref={button} onClick={leave} data-lane-close>{t('Arcades','Arcades')} · V</button>}
          {(!inside && here>=0 && (!atGoal||finished) || atExit && goal.action!=='B') &&
            <button type="button" onClick={()=>act('E')}>{inside?t('Sortir','Leave'):t('Entrer','Enter')+' '+('ABC'[here])} · E</button>}
          {inside && goal.action!=='B' && <button type="button" onClick={()=>act('B')} data-lane-back>{t('Rue','Lane')} · B</button>}
        </div>}
      <div className="lane-pad">
        {directions.map(([key,symbol,fr,en])=><button type="button" key={key} aria-label={t(fr,en)}
          data-lane-key={key} onClick={()=>act(key)}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path transform={'rotate('+symbol+' 12 12)'} d="M5 11 12 4 19 11 M12 4 V20"
              stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"/>
          </svg></button>)}
        {s.room===1 && !plate && <button type="button" onClick={()=>act('X')} data-lane-reset-box>{t('Caisse','Crate')} · X</button>}
      </div>
      <div className="lane-atmosphere">
        <span>{cityTime(clock.minute)} · {localConditions[clock.weather][i]}</span>
        {practice && <button type="button" data-lane-cinema aria-pressed={cinema} onClick={()=>setCinema(v=>!v)}>
          {t('Éclairage','Lighting')} · {cinema?t('Cinéma','Cinema'):t('Standard','Standard')}</button>}
      </div>
      <div className="lane-story">{record.service?t('La navette suit ton meilleur trajet.','The shuttle follows your best route.'):
        lookout && !finished && s.done>0?
        t('Le second chantier ouvre aussi le belvédère.','The second project also opens the lookout.'):plan.incident[i]}</div>
      <div className="lane-footer">
        <span>{finished?t('Les deux ouvrages sont restaurés.','Both works restored.'):
          t('Touche une dalle pour marcher.','Tap a tile to walk.')}</span>
        {!finished && <button type="button" data-lane-reset onClick={restart}>{t('Repartir','Restart')} · R</button>}
      </div>
      {children}
    </section>
  </div>;
}
