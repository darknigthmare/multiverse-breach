import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {paintDistrictHorizon} from '../game/rooftopArt.js';
import {districtHorizon} from '../game/architecturalHorizons.js';
import {paintWalker,walkerSheet,walkLayers,walkPin,walkRows} from '../game/crossingWalker.js';
import {isolateModalSiblings} from './collection/modalIsolation.js';
import {useWalker,useWalkerStore} from './useWalker.js';
import './WalkerRoom.css';

function platform(canvas,world){
  const c=canvas.getContext('2d');
  const g=c.createLinearGradient(0,0,0,432);
  g.addColorStop(0,'#112939');g.addColorStop(1,'#051220');
  c.fillStyle=g;c.fillRect(0,0,620,432);
  const look=districtHorizon(world),focus=look?.focus?.[0]??650;
  c.save();
  c.translate(focus<432?0:-244,0);
  paintDistrictHorizon(c,world);
  c.restore();
  const mist=c.createLinearGradient(0,80,0,313);
  mist.addColorStop(0,'#05102236');mist.addColorStop(1,'#071928');
  c.fillStyle=mist;c.fillRect(0,0,620,319);
  c.save();c.translate(310,352);
  for(const [w,h,b,y] of [[253,65,'#040a16',11],[234,60,'#34586a',6],[230,59,'#0e2032',4],[213,54,'#8ce8de',1],[211,53,'#193d4a',0],[174,43,'#0a1c30',0]]){
    c.fillStyle=b;c.beginPath();c.ellipse(0,y,w,h,0,0,7);c.fill();
  }
  for(let i=0;i<32;i++){
    const a=i/16*Math.PI;
    c.lineWidth=i%4?2:5;c.strokeStyle=i%4?'#5c8e9c':'#d7f8e9';
    c.beginPath();c.moveTo(Math.cos(a)*182,Math.sin(a)*45);c.lineTo(Math.cos(a)*202,Math.sin(a)*50);c.stroke();
  }
  c.fillStyle='#020a17bf';c.beginPath();c.ellipse(0,0,98,22,0,0,7);c.fill();
  c.restore();
}

const plain=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const matches=(person,query)=>!query||plain([person.name,person.id,person.universe,person.pair[1].host].join(' ')).includes(query);
function WardrobePanel({world,lang,practice,exit}){
  const dialog=useRef(null),back=useRef(null),figure=useRef(null);
  const active=useWalker(),{crew,fit}=useWalkerStore();
  const here=crew.find(entry=>entry.universe===world);
  const [filter,search]=useState('');
  const query=plain(filter);
  const filtered=useMemo(()=>crew.filter(p=>matches(p,query)),[crew,query]);
  const options=useMemo(()=>filtered.map(p=><option key={p.id} value={p.id}>
    {p.name} · {p.universe}</option>),[filtered]);
  const [pilot,select]=useState(()=>crew.find(entry=>entry.id===active?.heroId)||here||crew[0]);
  const [guest,setGuest]=useState(!!active?.guest),[direction,turn]=useState(3);
  const [row,pose]=useState(0),[layer,setLayer]=useState('all'),[playing,setPlaying]=useState(false);
  const item=pilot.pair[Number(guest)],t=(fr,en)=>lang==='en'?en:fr;
  const labels=t(['Ensemble','Corps et appuis','Casque','Bras au premier plan'],['Full suit','Body and feet','Helmet','Near arm']);
  const names=[t('Repos','Rest'),...Array.from({length:8},(_,k)=>t('Marche','Walk')+' '+(k+1)+'/8'),
    t('Lever la lanterne','Raise lantern'),t('Pousser','Push'),t('Saluer','Wave')];
  const facing=t(['Nord','Nord-est','Est','Sud-est','Sud','Sud-ouest','Ouest','Nord-ouest'],
    ['North','North-east','East','South-east','South','South-west','West','North-west']);
  useLayoutEffect(()=>{
    const node=dialog.current;
    node.showModal();
    const restore=isolateModalSiblings(node);
    return ()=>{restore();node.close();};
  },[]);
  useLayoutEffect(()=>platform(back.current,world),[world]);
  useLayoutEffect(()=>{
    const c=figure.current.getContext('2d');
    c.clearRect(0,0,620,432);
    c.save();c.translate(310,352);c.scale(2.07,2.07);c.translate(-walkPin[0],-walkPin[1]);
    paintWalker(c,item,direction,row,layer);
    c.restore();
  },[direction,item,row,layer]);
  useEffect(()=>{
    if(!playing)return;
    const id=setInterval(()=>pose(n=>n<1||n>=8?1:n+1),119);
    const stop=()=>{if(document.hidden)setPlaying(false);};
    document.addEventListener('visibilitychange',stop);
    return ()=>{clearInterval(id);document.removeEventListener('visibilitychange',stop);};
  },[playing]);
  function save(){
    const page=walkerSheet(document.createElement('canvas'),item,layer);
    page.toBlob(blob=>{
      if(!blob)return;
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download=['releve',item.heroId,guest?'cross':'home',layer].join('-')+'.png';
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
    });
  }
  const go=id=>{fit(id);exit();};
  function keys(e){
    e.stopPropagation();
    if(e.altKey||e.ctrlKey||e.metaKey||['SELECT','INPUT'].includes(e.target.tagName))return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();turn((direction+(e.key==='ArrowLeft'?7:1))%8);
    }
  }
  return <dialog ref={dialog} className="walker-room" aria-label={t('La relève','Changing of the guard')}
    data-walk-look={item.id} data-walk-step={row} data-walk-facing={direction}
    onCancel={e=>{e.preventDefault();e.stopPropagation();exit();}} onKeyDown={keys}>
    <div className="walker-bar">
      <div><small>{world}</small><h2>{t('La relève','Changing of the guard')}</h2></div>
      <button type="button" onClick={exit} data-walk-close>{t('Retour','Back')} ×</button>
    </div>
    <div className="walker-deck">
      <div className="walker-left">
        <div className="walker-stage">
          <canvas width="620" height="432" ref={back} aria-hidden="true"/>
          <canvas width="620" height="432" ref={figure} aria-label={pilot.name+' · '+names[row]}/>
          <span>{String(direction+1).padStart(2,'0')} / 08</span>
        </div>
        <div className="walker-turn">
          <button type="button" onClick={()=>turn((direction+7)%8)} aria-label={t('Tourner à gauche','Rotate left')} data-walk-left>↶</button>
          <strong>{facing[direction]}</strong>
          <button type="button" onClick={()=>turn((direction+1)%8)} aria-label={t('Tourner à droite','Rotate right')} data-walk-right>↷</button>
        </div>
        <div className="walker-form">
          <select value={row} data-walk-action aria-label={t('Geste','Action')} onChange={e=>{setPlaying(false);pose(Number(e.target.value));}}>
            {names.map((name,n)=><option value={n} key={n}>{name}</option>)}
          </select>
          <button type="button" data-walk-play aria-pressed={playing} onClick={()=>setPlaying(!playing)}>{playing?'Pause':t('Marcher','Walk')}</button>
        </div>
      </div>
      <div className="walker-options">
        <label>{t('Modèle de la tenue','Suit pattern')} · {filtered.length} / {crew.length}
          <input type="search" data-walk-search placeholder={t('Nom ou univers','Name or world')} value={filter}
            onChange={e=>{
              const text=e.target.value,term=plain(text);
              search(text);
              if(!matches(pilot,term))select(crew.find(p=>matches(p,term))||pilot);
            }}/>
          <select value={filtered.length?pilot.id:''} disabled={!filtered.length} aria-label={t('Modèle','Pattern')}
            data-walk-pilot onChange={e=>select(crew.find(p=>p.id===e.target.value))}>
            {filtered.length?options:<option value="">{t('Aucun modèle','No matches')}</option>}
          </select>
        </label>
        {here&&<button type="button" className="walker-local" data-walk-local onClick={()=>{search('');select(here);}}>
          {t('Atelier du quartier','Local workshop')} · {here.name}</button>}
        <div className="walker-pair">
          {[false,true].map(cross=><button type="button" key={String(cross)} data-walk-suit={cross?'cross':'home'}
            aria-pressed={cross===guest} onClick={()=>setGuest(cross)}>{cross?'Crossover':'Nexus'}</button>)}
        </div>
        <div className="walker-name">
          <strong>{item.name[lang==='en'?'en':'fr']}</strong>
          <span>{item.host}</span>
        </div>
        <p>{t('La tenue suit tes pas dans la Cité, les Arcades et les hauts chemins. Les insignes de guilde restent en place.',
          'Wear the suit in the City, Arcades and high walks. Earned guild badges stay in place.')}</p>
        <div className="walker-form">
          <select value={layer} data-walk-layer aria-label={t('Calque','Layer')} onChange={e=>setLayer(e.target.value)}>
            {['all',...walkLayers].map((k,j)=><option value={k} key={k}>{labels[j]}</option>)}
          </select>
          <button type="button" data-walk-save onClick={save}>↓ PNG</button>
        </div>
        <p>{t('Planche','Sheet')} · 8 × {walkRows} · {t('Appui','Foot pin')} (88, 160)</p>
      </div>
    </div>
    <div className="walker-fit">
      <p>{practice?t('Le lien du guide garde ta tenue.','Your guide link keeps your suit.'):
        t('Ce choix reste sur cet appareil.','This choice stays on this device.')}</p>
      <button type="button" onClick={()=>go('')} data-walk-default>{t('Éclaireur de guilde','Guild scout')}</button>
      <button type="button" onClick={()=>go(item.id)} data-walk-fit disabled={!filtered.length}>{t('Porter la tenue','Wear suit')}</button>
    </div>
  </dialog>;
}

export default function WalkerRoom({world,lang,open,toggle,practice}){
  const entry=useRef(null);
  const active=useWalker(),crew=useWalkerStore().crew;
  const close=()=>{toggle(false);entry.current?.focus({preventScroll:true});};
  if(!crew.length)return null;
  return <>
    <button type="button" ref={entry} onClick={()=>toggle(true)} aria-haspopup="dialog"
      className="walker-choose" data-walk-current={active?.id||'scout'}>{lang==='en'?'Suit':'Tenue'}</button>
    {open&&createPortal(<WardrobePanel {...{world,lang,practice}} exit={close}/>,document.body)}
  </>;
}

export function WalkerJournal({world,lang}){
  const [open,toggle]=useState(false);
  const item=useWalker();
  const t=(fr,en)=>lang==='en'?en:fr;
  return <div className="walker-journal">
    <div><strong>{t('La relève','Changing of the guard')}</strong>
      <span>{item?.name[lang==='en'?'en':'fr']||t('Éclaireur de guilde','Guild scout')}</span></div>
    <WalkerRoom world={world||'Nexus de Convergence'} {...{lang,open,toggle}}/>
  </div>;
}
