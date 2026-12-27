import React,{useEffect,useEffectEvent,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState} from 'react';
import { laneSize } from '../game/mosaicLanesArt.js';
import { laneBackdrop,paintLaneLight } from '../game/mosaicLaneLight.js';
import { serviceRun,serviceScore,tramLine } from '../game/mosaicLaneTransit.js';
import { transitStory } from '../game/mosaicLaneTransitStories.js';
import { carFrame,carPivot,partyColours,paintTram } from '../game/mosaicTramArt.js';
import { streetPoint,rideFrame,paintVehicle,paintService } from '../game/mosaicTramScene.js';
import './LaneTransit.css';

const still=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.dataset.gameMotion==='reduced';
const street={room:-1,done:3};
const [w,h]=laneSize;
const colour=stop=>partyColours[stop.pair];

function Street({plan,line,run,frame,preview,children,sky,ms}) {
  const {clock,effects,weather}=sky;
  const view=useRef(null),background=useRef(null);
  useLayoutEffect(()=>{
    const canvas=view.current.ownerDocument.createElement('canvas');
    canvas.width=w;canvas.height=h;
    background.current=laneBackdrop(canvas,plan,street,clock,effects);
    return ()=>{background.current.release();background.current=null;};
  },[plan,clock,effects]);
  useLayoutEffect(()=>{
    const c=view.current.getContext('2d');
    c.drawImage(background.current.canvas,0,0);
    paintLaneLight(c,background.current,ms/1000,still(),[[frame.x,frame.y]],weather);
    c.fillStyle='#06172a35';c.fillRect(0,0,w,h);
    paintService(c,plan,line,run,preview);
    paintVehicle(c,plan,frame,1.08);
  },[plan,line,run,preview,frame,clock,effects,weather,ms]);
  return <div className="tram-map">
    <canvas width={w} height={h} ref={view} aria-hidden="true"/>
    {children}
  </div>;
}

function Car({plan,frame}) {
  const view=useRef(null);
  const {heading,onboard}=frame;
  useLayoutEffect(()=>{
    const c=view.current.getContext('2d');
    c.clearRect(0,0,...carFrame);c.save();c.translate(...carPivot);
    paintTram(c,plan,heading,onboard);c.restore();
  },[plan,heading,onboard]);
  return <canvas aria-hidden="true" ref={view} width={carFrame[0]} height={carFrame[1]}/>;
}

export default function LaneTransit({ref,plan,lang,record,frozen,onSave,onExit,onTone,sky}) {
  const i=lang==='fr'?0:1,t=(fr,en)=>i?en:fr;
  const line=tramLine(plan),story=useMemo(()=>transitStory(plan),[plan]);
  const [code,setCode]=useState(''),[phase,setPhase]=useState('edit'),[tip,setTip]=useState(false);
  const [preview,setPreview]=useState(0),[error,setError]=useState(false);
  const [ms,setMs]=useState(0);
  const lastTick=useRef(0),panel=useRef(null);
  const run=useMemo(()=>serviceRun(line,code),[line,code]);
  const active=phase==='run',arrived=phase==='end',editing=!active&&!arrived;
  const frame=rideFrame(run,active?ms:Infinity);
  const best=serviceScore(plan,record.service);
  const hint=tip?run.hint:0;
  const next=frame.next;
  const viewStop=editing?line.stops[preview||hint]:next;
  const saveError=t('Enregistrement impossible. Réessaie.','Could not save. Try again.');
  function edit(value) {
    // When a selected button is disabled the browser otherwise drops focus
    // on the document body, outside the arcade keyboard dispatcher.
    panel.current.focus({preventScroll:true});
    setCode(value);setTip(false);setError(false);setPreview(0);setPhase('edit');
  }
  function change(action) {
    if(frozen || document.hidden)return;
    if(action==='b'||action==='t'){onExit();return;}
    if(active) {
      if(action==='e')setPhase('end');
      return;
    }
    if(action==='r'){edit('');return;}
    if(action==='x' && code){edit(code.slice(0,-1));return;}
    if(action==='g' && !run.closed){setTip(v=>!v);return;}
    if(action==='l' && best){edit(record.service);return;}
    if(action==='e' && run.closed){
      if(!arrived && !onSave(code)){setError(true);return;}
      panel.current.focus({preventScroll:true});
      onTone?.('confirm');
      setMs(0);lastTick.current=0;setTip(false);setPreview(0);
      setPhase(still()?'end':'run');
      return;
    }
    if(run.next.includes(Number(action))){
      edit(code+action);onTone?.('move');
    }
  }
  useImperativeHandle(ref,()=>({
    keydown(event){
      const key=/^Digit[1-6]$/.test(event.code)?event.code.slice(-1):event.key.toLowerCase();
      if(!/^[1-6btegrxl]$/.test(key) && key!=='backspace')return;
      event.stopPropagation();event.preventDefault();
      if(!event.repeat)change(key==='backspace'?'x':key);
    }
  }));
  const tick=useEffectEvent(now=>{
    const delta=lastTick.current?Math.min(96,now-lastTick.current):0;
    lastTick.current=now;
    if(still() || frame.done)setPhase('end');
    else setMs(old=>old+delta);
  });
  useEffect(()=>{
    if(!active || frozen)return;
    lastTick.current=0;
    let id;
    function draw(now){
      if(!document.hidden && now-lastTick.current>=32)tick(now);
      id=requestAnimationFrame(draw);
    }
    id=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(id);
  },[active,frozen]);
  useEffect(()=>{if(!frozen)panel.current.focus({preventScroll:true});},[frozen]);

  const stationLabel=stop=>
    stop.id+' · '+story.passengers[stop.pair][i]+' · '+
    (stop.pickup?t('Monter','Board'):t('Descendre','Alight'))+' · '+stop.label[i];
  const distance=stop=>line.legs[run.last][stop.id].length;
  function callProps(stop){
    const ready=editing && run.next.includes(stop.id);
    return {'aria-label':stationLabel(stop)+(ready?' · +'+distance(stop):''),
      'data-ready':ready,'data-hint':!!hint && hint===stop.id,'data-used':code.includes(stop.id),
      title:stationLabel(stop),disabled:!ready,
      onPointerEnter:()=>ready && setPreview(stop.id),onPointerLeave:()=>setPreview(0),
      onFocus:()=>ready && setPreview(stop.id),onBlur:()=>setPreview(0),onClick:()=>change(String(stop.id))};
  }
  const action=active?t('Passer','Skip'):arrived?t('Revoir','Replay'):t('Départ','Depart');
  const msg=error?saveError:arrived?story.coda[i]:
    active && next?(frame.atStop?t('À quai','Stopped'):t('Prochain arrêt','Next call'))+' · '+next.label[i]:
      run.closed?(run.optimal?t('Distance minimale. Valide le service.','Shortest route. Confirm the run.'):
        t('Retour compris. Tu peux gagner ','Including return. You can save ')+(run.cost-line.target)+t(' cases.',' tiles.')):
        viewStop?.id?stationLabel(viewStop):
          t('Choisis les six arrêts. Fais monter chaque voyageur avant sa descente. Deux places à bord.',
            'Choose six stops. Board each rider before their drop-off. Two seats on board.');
  const order=[...code];
  return <div className="tram" data-tram={phase} data-trip={code} data-hint={hint}
    data-distance={frame.distance} data-best={best||0} data-target={line.target} tabIndex={-1} ref={panel}>
    <Street {...{plan,line,run,frame,sky,ms}} preview={preview||hint}>
      {line.stops.slice(1).map(stop=>{
        const [x,y]=streetPoint(stop.at);
        return <button key={stop.id} type="button" className="tram-pin" data-tram-stop={stop.id}
          {...callProps(stop)} style={{left:x/w*100+'%',top:(y-41)/h*100+'%','--line':colour(stop)}}
          data-next={next?.id===stop.id}>{stop.id}</button>;
      })}
      <div className="tram-display">
        <b>{t('À bord','Aboard')} · {frame.onboard.length}/2</b>
        {frame.onboard.map(k=><span style={{color:partyColours[k]}} key={k}>{story.passengers[k][i]}</span>)}
      </div>
      <div className="tram-order" aria-label={t('Feuille de route','Timetable')}>
        <small>{line.stops[0].label[i]}</small>
        {Array.from({length:6},(_,k)=>{
          const stop=line.stops[order[k]];
          return <span key={k} style={{'--line':stop?colour(stop):'#7791a9'}} data-hit={k<frame.passed}>{order[k]||'·'}</span>;
        })}
        <small>↺</small>
      </div>
    </Street>
    <section>
      <div className="tram-banner">
        <Car plan={plan} frame={frame}/>
        <div><small>{t('Navette des deux rives','Two banks shuttle')}</small>
          <strong>{story.name[i]}</strong></div>
      </div>
      <div className="tram-stats">
        <span>{t('Cases','Tiles')} <b>{frame.distance}</b></span>
        <span>{t('Objectif','Goal')} <b>{line.target}</b></span>
        <span>{t('Record','Best')} <b>{best===line.target?'★ ':''}{best||'–'}</b></span>
      </div>
      <div className="tram-note" role="status" data-coda={arrived}>{msg}</div>
      <div className="tram-list">
        {story.passengers.map((names,k)=>{
          const top=line.stops[k+1],bottom=line.stops[top.other];
          const pair=top.pickup?[top,bottom]:[bottom,top];
          return <div className="tram-pair" key={k} style={{'--line':partyColours[k]}}>
            <div className="tram-traveller"><strong>{names[i]}</strong>
              <small>{frame.onboard.includes(k)?t('À bord','Aboard'):
                order.slice(0,frame.passed).includes(String(pair[1].id))?t('Arrivée','Arrived'):
                  t('Montée → Descente','Board → Alight')}</small></div>
            {pair.map(stop=><button type="button" data-tram-call={stop.id} key={stop.id} {...callProps(stop)}>
              <b>{stop.id}</b><span>{stop.label[i]}</span>
              <i>{run.next.includes(stop.id)?'+'+distance(stop):code.includes(stop.id)?'✓':'·'}</i></button>)}
          </div>;
        })}
      </div>
      <div className="tram-inputs">
        {run.closed?<button type="button" className="tram-dispatch" data-tram-go onClick={()=>change('e')}>{action} · E</button>:
          <button type="button" onClick={()=>change('g')} data-tram-hint aria-pressed={tip}>
            {hint?t('Arrêt ','Stop ')+hint:t('Indice','Hint')} · G</button>}
        <button type="button" onClick={()=>change('x')} data-tram-undo disabled={!code||active}>{t('Annuler','Undo')} · X</button>
        <button type="button" onClick={()=>change('r')} data-tram-reset disabled={!code||active}>{t('Effacer','Clear')} · R</button>
      </div>
      <div className="tram-footer">
        <button type="button" onClick={()=>change('b')} data-tram-back>{t('Venelle','Street')} · B</button>
        {best && <button type="button" onClick={()=>change('l')} data-tram-best disabled={active}>{t('Reprendre le record','Load best')} · L</button>}
      </div>
    </section>
  </div>;
}
