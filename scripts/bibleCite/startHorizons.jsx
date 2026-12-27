import React,{useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import HorizonSurvey from '../../src/components/HorizonSurvey.jsx';
import {originalHorizons,paintOriginalHorizon} from '../../src/game/originalHorizons.js';
import {identify,checkedPoints} from '../../src/game/horizonSurvey.js';
import './horizonBook.css';

const worlds=Object.keys(originalHorizons);
const address=new URLSearchParams(location.search);
const home=worlds.indexOf(address.get('world'));
const slot='multiverse-bible-horizons-v1';
function read(){
  let data;
  try {data=JSON.parse(localStorage.getItem(slot));}catch{data={};}
  return Object.fromEntries(worlds.map(w=>[w,checkedPoints(w,data?.[w])]));
}
function Miniature({world}){
  const element=useRef(null);
  useLayoutEffect(()=>{
    const c=element.current.getContext('2d');
    c.setTransform(.5,0,0,.5,0,0);paintOriginalHorizon(c,world);
  },[world]);
  return <canvas aria-hidden="true" ref={element} width="432" height="144"/>;
}
export function Book(){
  const [index,setIndex]=useState(Math.max(home,0)),[record,setRecord]=useState(read);
  const [offline,setOffline]=useState(false),[en,setEn]=useState(address.get('lang')==='en');
  const top=useRef(null);
  const lang=en?'en':'fr',t=(a,b)=>en?b:a;
  const world=worlds[index],points=record[world];
  const earned=Object.values(record).reduce((a,p)=>a+p.length,0);
  useLayoutEffect(()=>{
    const url=new URL(location.href);
    url.searchParams.set('world',world);
    url.searchParams.set('lang',lang);
    try{history.replaceState(null,'',url);}catch{/* Some local file viewers lock the address. */}
    document.documentElement.lang=lang;
    document.title=world+' · '+(lang==='fr'?'Belvédères':'Lookouts');
  },[world,lang]);
  function write(observed){
    const data={...record,[world]:observed};
    setRecord(data);
    try{localStorage.setItem(slot,JSON.stringify(data));setOffline(false);}
    catch{setOffline(true);}
    return true;
  }
  function select(k){
    setIndex(k);
    top.current.scrollIntoView({block:'start'});
  }
  return <div id="lookouts" ref={top}>
    <nav>
      <a href="index.html">{t('Sommaire','Contents')}</a>
      <a href={'interieurs.html?arcades=1&venelles=1&lang='+lang+'&world='+encodeURIComponent(world)}>
        {t('Parcourir la venelle','Visit the side street')}</a>
      <button onClick={()=>setEn(!en)}>{t('English','Français')}</button>
    </nav>
    <div className="hb-title"><h1>{t('Belvédères','Lookouts')}</h1>
      <small>{t('Carnet local','Local journal')} · {earned} / 72</small></div>
    <div className="hb-controls">
      <select aria-label={t('Choisir un panorama','Select a panorama')} value={index} onChange={event=>setIndex(+event.target.value)}>
        {worlds.map((w,k)=><option value={k} key={k}>{k+1} · {w}</option>)}
      </select>
      <button disabled={index===0} onClick={()=>setIndex(index-1)} aria-label={t('Précédent','Previous')}>←</button>
      <button disabled={index===worlds.length-1} onClick={()=>setIndex(index+1)} aria-label={t('Suivant','Next')}>→</button>
      {!!points.length&&<button onClick={()=>write([])} data-horizon-reset>{t('Rejouer cette vue','Replay this view')}</button>}
    </div>
    {offline&&<p role="status">{t('Stockage indisponible. Ce carnet reste ouvert jusqu’au rechargement.','Storage is unavailable. This journal will last until reload.')}</p>}
    <HorizonSurvey key={world} {...{world,lang,points}} guide
      onPoint={point=>identify(world,points.length,point)&&write([...points,point])}/>
    <p>{t('Dans la Cité, termine les deux chantiers d’une venelle originale puis ouvre son belvédère avec H. Ici, les 24 vues et leurs calques sont accessibles pour t’entraîner. Le carnet de la Bible reste indépendant de ta partie.',
      'In the City, complete both projects in an original side street and press H for its lookout. All 24 views and their layers are available here for practice. The guide journal is separate from the game.')}</p>
    <div className="hb-plates">
      {worlds.map((w,k)=><button onClick={()=>select(k)} key={k} aria-current={w===world?true:undefined}>
        <Miniature world={w}/>
        <strong>{originalHorizons[w][lang]}</strong><span>{w} · {record[w].length}/3</span>
      </button>)}
    </div>
  </div>;
}
createRoot(document.getElementById('training')).render(<Book/>);
