import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import { launchEarly,launchLate,startTime } from '../game/kart/kartLaunch.js';
import { openClassroom } from '../game/kart/kartClassroom.js';
import { KART_MODEL_SCALE } from '../game/kart/kartModel.js';
import './KartSchool.css';

function PathTrace({track,state}){
  const points=track.waypoints;
  const path=points.map(p=>p.x+','+p.y).join(' ')+' '+points[0].x+','+points[0].y;
  const line=state.trace.slice(0,state.position+1);
  const position=line.at(-1);
  return <svg className="ks-path" viewBox="-20 -44 1000 634" aria-hidden="true">
    <polyline points={path} fill="none" stroke="#1b4353" strokeWidth="78" strokeLinejoin="round"/>
    <polyline points={path} fill="none" stroke="#608292" strokeWidth="9" strokeDasharray="23 20"/>
    {line.length>1&&<polyline points={line.map(p=>p.x+','+p.y).join(' ')}
      fill="none" stroke="#53fbdc" strokeWidth="20" strokeLinecap="round"/>}
    {state.plan.gates.map(g=><circle key={g.id} cx={g.x} cy={g.y} r="32" fill="#091b2b"
      stroke={state.seen&(1<<g.id)?(state.marks[g.id]?.hit?'#8cffb7':'#ff8476'):'#ffe295'} strokeWidth="14"/>)}
    {position&&<circle cx={position.x} cy={position.y} r="25" fill="#fcfffe"/>}
  </svg>;
}
const pct=t=>100-100*t/startTime+'%';
const timer=(n,fr)=>n==null?'—':(fr?n.toFixed(2).replace('.',','):n.toFixed(2))+' s';
function LaunchTrace({cue,fr}){
  const {time,signal,pressedAt}=cue;
  return <div className="ks-launch" style={{'--tone':signal.col}}>
    <div className="ks-lamps" aria-hidden="true">
      {[1,2,3].map(n=><i key={n} data-lit={n<=signal.n}/>)}
    </div>
    <div className="ks-pulse" aria-hidden="true">
      <b style={{left:pct(launchEarly),right:100*launchLate/startTime+'%'}}/>
      {pressedAt!=null&&<u style={{left:pct(pressedAt)}}/>}
      <i style={{left:pct(time)}}/>
    </div>
    <span>{timer(time,fr)}</span>
  </div>;
}
const labels={
  launch:['Départ parfait !','Perfect start!'],idle:['Aucun appui','No input'],early:['Appui trop tôt','Too early'],
  late:['Appui trop tard','Too late'],brake:['Frein engagé','Brake held'],released:['Accélérateur relâché','Released early'],
  timeout:['Temps écoulé','Time up'],missed:['Marque dépassée','Mark skipped'],
  wide:['Hors de la cible','Outside the target'],clear:['Passage réussi','Section cleared']
};
function scoreAt(mark,t){
  if(!mark)return '—';
  const meters=mark.across/KART_MODEL_SCALE;
  const absolute=Math.abs(meters).toFixed(2);
  return Math.abs(meters)<.005?t('Plein centre','Dead centre'):
    t(absolute.replace('.',',')+' m trop à '+(meters<0?'gauche':'droite'),absolute+' m too far '+(meters<0?'left':'right'));
}

export default function KartSchool({track,spec,lang='fr',onClose,quality='standard',camera='chase',suspended=false,revision=0,quarters,coachwork}){
  const root=useRef(null),world=useRef(null),flat=useRef(null),session=useRef(null);
  const [state,setState]=useState(null),[guided,setGuided]=useState(true),[slow,setSlow]=useState(true);
  const [perspective,setPerspective]=useState(camera);
  const fr=lang==='fr',t=(a,b)=>fr?a:b;
  useLayoutEffect(()=>{
    const controls=openClassroom({root:root.current,world:world.current,flat:flat.current,track,spec,
      settings:{camera,quality},report:setState});
    session.current=controls;
    return ()=>{controls.dispose();session.current=null;};
  },[track,spec,camera,quality]);
  useLayoutEffect(()=>{
    session.current?.configure({guided,slow,camera:perspective,quality,quarters,coachwork});
  },[guided,slow,perspective,quality,revision,track,spec,camera,quarters,coachwork]);
  useEffect(()=>{
    if(suspended)session.current?.pause();
  },[suspended]);
  const command=(name,...args)=>{
    if(!suspended)session.current?.[name]?.(...args);
  };
  const driving=state?.phase==='drive',result=state?.phase==='result',paused=state?.phase==='pause';
  const movie=state?.replay;
  const launch=state?.target===2;
  const captions=[t('Pont','Bridge'),t('Tunnel','Tunnel'),t('Grille','Grid')];
  const where=side=>side===1?t('Droite','Right'):side===-1?t('Gauche','Left'):t('Centre','Centre');
  const cue=state?.cue;
  const input=(key,title,icon,held)=><button type="button" className="ks-steer" data-drive={key}
    disabled={suspended||paused||result} aria-label={title} aria-pressed={!!held}
    onPointerDown={e=>{
      if(e.button!==0)return;
      e.currentTarget.setPointerCapture(e.pointerId);
      command('hold',e.pointerId,key);
    }}
    onPointerUp={e=>command('release',e.pointerId)} onPointerCancel={e=>command('release',e.pointerId)}
    onLostPointerCapture={e=>command('release',e.pointerId)}
    onKeyDown={e=>{
      if((e.key===' '||e.key==='Enter')&&!e.repeat){
        e.preventDefault();command('hold',-1,key);
      }
    }} onKeyUp={()=>command('release',-1)} onBlur={()=>command('release',-1)}
    onContextMenu={e=>e.preventDefault()}><b aria-hidden="true">{icon}</b><span>{title}</span></button>;
  const message=!state?'':result&&!movie?labels[state.reason][fr?0:1]:paused?t('En pause','Paused'):
    launch?(state.phase==='ready'?t('Lance le décompte','Start the countdown'):cue.signal[lang==='fr'?'fr':'en']):
    (cue.side===0?(guided?t('Relâche la direction','Release steering'):t('Vise le centre','Aim for centre')):
      (fr?'Prends à '+where(cue.side).toLowerCase():'Keep '+where(cue.side).toLowerCase()));
  function main(){
    command('toggle');root.current.focus({preventScroll:true});
  }
  return <section ref={root} tabIndex={-1} aria-label={t('École de précision','Precision school')}
    data-phase={state?.phase} data-view={state?.view} data-mark={cue?.id} data-side={cue?.side}
    data-streets={state?.streets} data-coachwork={state?.coach}
    data-frame={state?.position} data-result={state?.reason} className="kart-school"
    data-lesson={state?.target} data-launch={cue?.signal?.id} data-school-held={cue?.held}>
    <header>
      <div>
        <small>{t('École de précision','Precision school')} · {track.universe||'Nexus'}</small>
        <h2>{launch?t('Le départ parfait','The perfect start'):state?.plan.gates[1].name[fr?0:1]||track.name[lang]}</h2>
      </div>
      <div className="ks-pair">{captions.map((c,id)=><button key={c} type="button"
        data-work={id} aria-pressed={state?.target===id} onClick={()=>command('restart',id)}>{c}</button>)}</div>
      {onClose&&<button type="button" className="ks-leave" onClick={onClose}>{t('Quitter','Exit')} ×</button>}
    </header>
    <div className="ks-stage">
      <canvas className="ks-scene" ref={world} width="960" height="540" aria-hidden="true"/>
      <canvas className="ks-retro" ref={flat} width="960" height="540" aria-hidden="true"/>
      {state&&<>
        <div className="ks-readout">
          <div className="ks-next">
            <small>{movie?t('Ralenti ×0,25','Slow motion ×0.25'):result?t('Bilan','Result'):
              launch?t('Appui','Press'):('0'+(cue.id+1)+' / 02')} · {result&&!movie?(state.score+'/100'):
              launch?timer(cue.pressedAt,fr):Math.ceil(cue.distance)+' m'}</small>
            <strong role="status">{message}</strong>
          </div>
          {!launch&&<PathTrace track={track} state={state}/>}
        </div>
        {launch?<LaunchTrace cue={cue} fr={fr}/>:
          (!result||movie)&&<div className="ks-instruments">
          <span>{Math.round(cue.speed)} km/h</span>
          <div className="ks-meter" aria-hidden="true">
            <i style={{left:(50+Math.max(-46,Math.min(46,(cue.error||0)*13)))+'%',opacity:cue.error==null?0:1}}/>
          </div>
          <span>{state.marks.filter(m=>m.hit&&state.seen&(1<<m.gate.id)).length} / 2</span>
        </div>}
      </>}
    </div>
    {state&&<>
      {result?<div className="ks-results">
        <div className="ks-stats">
          {launch&&<>
            <div><small>{t('Appui avant départ','Press before start')}</small><strong>{timer(state.trace.at(-1).pressedAt,fr)}</strong></div>
            <div><small>{t('Impulsion','Launch speed')}</small><strong>{Math.round(state.trace.at(-1).speed*3.6/KART_MODEL_SCALE)} km/h</strong></div>
          </>}
          {state.plan.gates.map((gate,i)=><div key={i}>
            <small>{i+1} · {where(gate.side)}</small>
            <strong>{scoreAt(state.marks[i],t)}</strong></div>)}
          <div><small>{t('Record de la séance','Session best')}</small><strong>{state.best||'—'} / 100</strong></div>
        </div>
        <div className="ks-playback">
          <button type="button" onClick={()=>command('play')} data-school-video>
            {state.playing?t('Pause','Pause'):t('Ralenti','Slow motion')}</button>
          <input type="range" min="0" max={state.end} value={state.position}
            aria-label={t('Image du ralenti','Replay frame')} onChange={event=>command('seek',Number(event.target.value))}/>
          <button className="ks-start" type="button" data-school-reset onClick={()=>command('restart')}>
            {t('Réessayer','Retry')}</button>
        </div>
      </div>:<div className="ks-driving">
        {launch?input('up',t('Accélérer','Accelerate'),'↑',cue.held):<>
          {input('left',t('Gauche','Left'),'←',state.turn<0)}
          {input('right',t('Droite','Right'),'→',state.turn>0)}
        </>}
        <button type="button" className="ks-start" onClick={main} data-school-start>
          {driving?'Pause':paused?t('Reprendre','Resume'):t('Départ','Start')}</button>
        {input('down',t('Frein','Brake'),'↓',state.brake)}
        {!launch&&input('space',t('Dérapage','Drift'),'⇧',state.drift)}
      </div>}
      <div className="ks-settings">
        <select value={state.fallback?'2d':perspective} disabled={state.fallback} aria-label={t('Caméra','Camera')}
          onChange={e=>setPerspective(e.target.value)}>
          <option value="chase">{t('Poursuite 3D','3D chase')}</option>
          <option value="overview">{t('Plan 3D','3D map')}</option>
          <option value="2d">{t('Rétro 2D','Retro 2D')}</option>
        </select>
        {!launch&&<button type="button" aria-pressed={guided} disabled={driving||paused} data-school-assist
          onClick={()=>setGuided(!guided)}>{guided?t('Direction assistée','Steering assist'):t('Direction libre','Free steering')}</button>}
        <button type="button" aria-pressed={slow} data-school-speed onClick={()=>setSlow(!slow)}>
          {slow?t('Vitesse ×0,5','Speed ×0.5'):t('Vitesse ×1','Speed ×1')}</button>
        {!result&&<button type="button" data-school-reset onClick={()=>command('restart')}>{t('Replacer','Reset')} · R</button>}
      </div>
      {state.fallback&&<p role="status">{t('3D indisponible sur cet écran. La vue 2D prend le relais.',
        '3D is unavailable on this display. Switched to the 2D view.')}</p>}
      <p>{launch?t('Lance le décompte. Attends les trois feux verts, appuie sur ↑, Z ou ACC, puis maintiens jusqu’au départ. Vise 0,45 s sur la barre. Freiner annule le turbo. P pour mettre en pause. V pour revoir ton geste.',
        'Start the countdown. Wait for three green lights, press ↑, W or ACC and hold until the start. Aim for 0.45 s on the bar. Braking cancels the boost. P pauses. V replays your input.'):
        t('Accélération automatique. Maintiens ← ou → jusqu’à la première marque jaune. Reviens au centre pour la seconde.',
        'Automatic throttle. Hold ← or → up to the first yellow mark. Return to the centre for the second.')}{' '}
        {!launch&&t('Frein ↓ · Dérapage Maj · Pause P · Ralenti V. Les essais ne comptent pas en carrière.',
          'Brake ↓ · Drift Shift · Pause P · Replay V. Practice runs are separate from career results.')}</p>
    </>}
  </section>;
}

export function KartSchoolDoor(props){
  const [open,setOpen]=useState(false);
  const panel=useRef(null),entry=useRef(null);
  useEffect(()=>{
    const dialog=panel.current;
    if(open&&!props.suspended){
      dialog.showModal();
      dialog.querySelector('.kart-school').focus();
    }
    return ()=>dialog?.close();
  },[open,props.suspended]);
  function exit(){
    setOpen(false);
    entry.current?.focus({preventScroll:true});
  }
  return <>
    <button type="button" className="ks-open" ref={entry} onClick={()=>setOpen(true)} aria-haspopup="dialog">
      {props.lang==='fr'?'S’entraîner':'Practice'} ↗
    </button>
    {open&&<dialog className="ks-dialog" ref={panel} aria-label={props.lang==='fr'?'École de précision':'Precision school'}
      onCancel={e=>{e.preventDefault();exit();}}>
      <KartSchool {...props} onClose={exit}/>
    </dialog>}
  </>;
}
