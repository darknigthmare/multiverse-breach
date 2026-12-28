import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import ApproachDoor from './ApproachDoor.jsx';
import { practiceTargets } from '../game/extinctionPractice.js';
import { startPractice } from '../game/extinctionPracticeScene.js';
import { paintConstructCell, constructCell } from '../game/extinctionConstructs.js';
import './ExtinctionDrill.css';

const names={left:['Gauche','Left','←'],right:['Droite','Right','→'],up:['Avancer','Forward','↑'],
  down:['Reculer','Back','↓'],jump:['Saut','Jump','↟'],fire:['Riposte','Return fire','◎']};

export function TargetPortrait({target}){
  const portrait=useRef(null);
  useLayoutEffect(()=>{
    const canvas=portrait.current;
    const c=canvas.getContext('2d');
    c.clearRect(0,0,canvas.width,canvas.height);
    paintConstructCell(c,target.enemy,'patrol',0);
  },[target]);
  return <canvas aria-hidden="true" ref={portrait} width={constructCell.width} height={constructCell.height}/>;
}

function records(storageKey){
  const result={};
  try{
    const data=JSON.parse(localStorage.getItem(storageKey));
    for(const level of ['standard','veteran'])for(const item of practiceTargets){
      const id=level+'/'+item.id;
      if(Number.isInteger(data?.[id])&&data[id]>0&&data[id]<=100)result[id]=data[id];
    }
  }catch{/* Local records are optional. */}
  return result;
}

export default function ExtinctionDrill({lang='fr',home='Nexus de Convergence',onClose,suspended=false,
  selected,onTarget,standalone=false}){
  const t=(fr,en)=>lang==='fr'?fr:en;
  const root=useRef(null),viewport=useRef(null),map=useRef(null),controller=useRef(null);
  const [local,setTarget]=useState(practiceTargets[0]),[level,setLevel]=useState('standard');
  const target=selected||local;
  const [current,setCurrent]=useState(null);
  const storageKey=standalone?'mb.manual.fps.drills.v1':'mb.training.fps.drills.v1';
  const [best,setBest]=useState(()=>records(storageKey));
  const saved=useRef(best);
  const id=level+'/'+target.id;
  const index=practiceTargets.indexOf(target);
  const completed=practiceTargets.filter(item=>best[level+'/'+item.id]).length;
  useLayoutEffect(()=>{
    const timer=startPractice({root:root.current,viewport:viewport.current,map:map.current,home,target,lang,level,
      notify:shot=>{
        setCurrent(shot);
        if(shot.score>(saved.current[id]||0)){
          const value={...saved.current,[id]:shot.score};
          saved.current=value;
          setBest(value);
          try{localStorage.setItem(storageKey,JSON.stringify(value));}catch{/* Keep the score for this session. */}
        }
      }});
    controller.current=timer;
    return ()=>{timer.dispose();controller.current=null;};
  },[target,id,lang,level,home,storageKey]);
  useEffect(()=>{
    if(suspended)controller.current?.pause();
  },[suspended]);
  function action(cmd,...args){if(!suspended)controller.current?.[cmd]?.(...args);}
  function choose(entry){
    if(entry===target)return;
    setCurrent(null);
    setTarget(entry);onTarget?.(entry);
  }
  const phase=current?.phase||'ready';
  const paused=current?.paused,waiting=phase==='ready',done=phase==='result',armed=phase==='counter';
  const active=!waiting&&!done&&!paused;
  const clear=current?.reason==='clear';
  const feedback=paused?t('En pause','Paused'):waiting?t('Observe la zone','Read the zone'):
    armed?(current.aligned?t('Tire maintenant','Fire now'):t('Reviens dans l’axe','Return to centre')):
    done?(clear?t('Riposte réussie','Counter landed'):current.reason==='hit'?t('Touché','Hit'):
      t('Trop tard','Too late')):current.danger?t('Sors de la zone','Move out'):t('À couvert','Clear');
  const time=current?Math.ceil(current.remaining/6)/10:0;
  const tag=done?(clear?current.score+'/100':current.reason==='hit'?'−'+(100-current.hp)+t(' PV',' HP'):'0/100'):
    time.toFixed(1).replace('.',t(',','.'))+' s';
  const mode=t('Pas de côté','Sidestep');
  const lit=done?clear:!current?.danger;
  function button(key){
    const [fr,en,icon]=names[key];
    return <button type="button" className={'ed-key ed-'+key} data-move={key} disabled={paused||done||suspended}
      onPointerDown={event=>{
        if(event.button!==0)return;
        event.currentTarget.setPointerCapture(event.pointerId);action('press',event.pointerId,key);
      }}
      onPointerUp={e=>action('release',e.pointerId)} onPointerCancel={e=>action('release',e.pointerId)}
      onLostPointerCapture={e=>action('release',e.pointerId)}
      onKeyDown={e=>{
        if(!e.repeat&&[' ','Enter'].includes(e.key)){
          e.preventDefault();e.stopPropagation();action('press','button/'+key,key);
        }
      }}
      onKeyUp={e=>{if([' ','Enter'].includes(e.key))action('release','button/'+key);}}
      onBlur={()=>action('release','button/'+key)}>
      <b aria-hidden="true">{icon}</b>{t(fr,en)}
    </button>;
  }
  return <section className="ed-range" aria-label={mode} tabIndex={-1} ref={root} style={{'--ed-tone':target.spec.color}}
    data-practice={target.id} data-state={paused?'pause':phase} data-danger={current?.danger}
    data-aligned={current?.aligned} data-pass={current?.reason} data-level={level}>
    <header>
      <div>
        <small>{t('EXTINCTION · ENTRAÎNEMENT','EXTINCTION · TRAINING')}</small>
        <h2>{mode}</h2>
      </div>
      <div className="ed-tabs">
        {['standard','veteran'].map((l,k)=><button type="button" key={l} aria-pressed={l===level}
          onClick={()=>{if(l!==level){setCurrent(null);setLevel(l);}}}>
          {k?t('Vétéran','Veteran'):t('Guidé','Guided')}
        </button>)}
      </div>
      {onClose&&<button type="button" className="ed-exit" onClick={onClose}>{t('Quitter','Exit')} ×</button>}
    </header>
    <div className="ed-choose">
      <button type="button" aria-label={t('Adversaire précédent','Previous enemy')}
        onClick={()=>choose(practiceTargets.at(index-1))}>‹</button>
      <select aria-label={t('Adversaire','Opponent')} value={target.id} data-enemy
        onChange={event=>choose(practiceTargets.find(item=>item.id===event.target.value))}>
        {practiceTargets.map((item,k)=><option key={item.id} value={item.id}>
          {'0'+(k+1)+' · '+item.name[lang]+(best[level+'/'+item.id]?' ✓':'')}
        </option>)}
      </select>
      <button type="button" aria-label={t('Adversaire suivant','Next enemy')}
        onClick={()=>choose(practiceTargets[(index+1)%practiceTargets.length])}>›</button>
      <strong className="ed-count">{completed} / {practiceTargets.length}</strong>
    </div>
    <div className="ed-body">
      <div className="ed-game">
        <div className="ed-glass">
          <canvas width="704" height="396" ref={viewport} className="ed-scene" aria-label={t('Couloir de tir','Firing lane')}/>
          <div className="ed-banner" data-tone={waiting?'ready':lit?'ok':'fail'}>
            <span>{target.spec[lang]} · {tag}</span>
            <strong role="status">{feedback}</strong>
          </div>
          <canvas ref={map} className="ed-map" width="300" height="224"
            aria-label={t('Zone de danger et trajectoire','Danger zone and path')}/>
          {clear&&<div className="ed-time">{t('Riposte en ','Counter in ')}
            {(current.since/60).toFixed(2).replace('.',t(',','.'))+' s'}</div>}
        </div>
        <div className="ed-actions">
          {button('left')}{button('right')}{button('up')}{button('down')}{button('jump')}{button('fire')}
        </div>
        <div className="ed-line">
          <button type="button" className="ed-main" onClick={()=>action('toggle')} data-go>
            {waiting?t('Commencer','Start'):done?t('Réessayer','Retry'):paused?t('Reprendre','Continue'):'Pause'}
          </button>
          <button type="button" onClick={()=>action('reset')} data-reset>{t('Replacer','Reset')} · R</button>
          {done&&<button type="button" onClick={()=>choose(practiceTargets[(index+1)%practiceTargets.length])}>
            {t('Suivant','Next')} ›</button>}
        </div>
      </div>
      <aside>
        <div className="ed-profile">
          <TargetPortrait target={target}/>
          <div>
            <small>{target.enemy.warden?t('Gardien','Warden'):t('Avant-garde','Vanguard')}</small>
            <h3>{target.name[lang]}</h3>
            <p>{target.spec[lang]} · {(target.enemy.wy-2).toFixed(1).replace('.',t(',','.'))} m</p>
          </div>
        </div>
        <p className="ed-call">{level==='standard'||done?target.hint[lang]:
          t('Lis le signal sur le noyau. La charge est plus courte.','Read the core signal. The windup is shorter.')}</p>
        <p>{t('Évite l’impact. Quand le viseur devient vert, tire une fois. Le tir reste dans l’axe de départ.',
          'Dodge the impact. Fire once when the sight turns green. The sight stays on the starting axis.')}</p>
        <p className="ed-legend"><i/> {t('Danger','Danger')} <i/> {t('Trajet','Path')} <i/> {t('Impact','Impact')}</p>
        <div className="ed-score">
          <span>{t('Record local','Local best')}</span><strong>{best[id]||'—'} / 100</strong>
        </div>
        <p className="ed-help">{t('Flèches ou ZQSD · Espace pour sauter · F pour tirer · P pour la pause',
          'Arrows or WASD · Space to jump · F to fire · P to pause')}</p>
        <small>{active&&armed&&current.misses?t('Tirs manqués','Missed shots')+' · '+current.misses:
          level==='standard'?t('Temps du jeu ×0,72','Game time ×0.72'):t('Temps réel','Real time')}</small>
      </aside>
    </div>
  </section>;
}

export function DrillDoor(props){
  const ref=useRef(null),opener=useRef(null);
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    const panel=ref.current;
    if(open&&!props.suspended){
      panel.showModal();
      panel.querySelector('.ed-range').focus({preventScroll:true});
    }
    return ()=>panel?.close();
  },[open,props.suspended]);
  const exit=()=>{
    setOpen(false);
    opener.current?.focus({preventScroll:true});
  };
  return <>
    <button className="ed-open" type="button" ref={opener} onClick={()=>setOpen(true)} aria-haspopup="dialog">
      {props.lang==='fr'?'Pas de côté · Esquive et riposte':'Sidestep · Dodge and counter'} ↗
    </button>
    <ApproachDoor lang={props.lang} home={props.home} suspended={props.suspended}/>
    {open&&<dialog className="ed-dialog" ref={ref} aria-label={props.lang==='fr'?'Pas de côté':'Sidestep'}
      onCancel={event=>{event.preventDefault();exit();}}>
      <ExtinctionDrill {...props} onClose={exit}/>
    </dialog>}
  </>;
}
