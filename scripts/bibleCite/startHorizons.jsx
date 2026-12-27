import React,{useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import HorizonSurvey from '../../src/components/HorizonSurvey.jsx';
import {districtHorizon,horizonWorlds} from '../../src/game/architecturalHorizons.js';
import {paintDistrictHorizon} from '../../src/game/rooftopArt.js';
import {identify,checkedPoints,observationJournal} from '../../src/game/horizonSurvey.js';
import {routeLink} from './guideRoute.js';
import './horizonBook.css';

const worlds=horizonWorlds();
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const catalogue=worlds.map((w,k)=>{
  const scene=districtHorizon(w);
  const words=fold([w,scene.fr,scene.en,...observationJournal(w).flatMap(n=>[n.fr,n.en])].join(' '));
  return {w,k,scene,words};
});
const pageSize=12;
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
    c.setTransform(.5,0,0,.5,0,0);paintDistrictHorizon(c,world);
  },[world]);
  return <canvas aria-hidden="true" ref={element} width="432" height="144"/>;
}
export function Book(){
  const [index,setIndex]=useState(Math.max(home,0)),[record,setRecord]=useState(read);
  const [offline,setOffline]=useState(false),[en,setEn]=useState(address.get('lang')==='en');
  const top=useRef(null),shelf=useRef(null);
  const [offset,setOffset]=useState(Math.floor(Math.max(home,0)/pageSize));
  const [filter,setFilter]=useState('all'),[query,setQuery]=useState('');
  const tokens=fold(query).split(/\s+/);
  const results=catalogue.filter(({w,scene,words})=>{
    if(filter==='original'&&scene.room||filter==='other'&&!scene.room)return false;
    if(filter==='open'&&record[w].length===3||filter==='done'&&record[w].length!==3)return false;
    return tokens.every(word=>words.includes(word));
  });
  const current=Math.min(offset,Math.max(0,Math.ceil(results.length/pageSize)-1));
  const start=current*pageSize;
  function browse(by){
    setOffset(current+by);
    shelf.current?.scrollIntoView({block:'start'});
  }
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
    const found=results.findIndex(row=>row.k===k);
    if(found<0){setQuery('');setFilter('all');}
    setOffset(Math.floor((found<0?k:found)/pageSize));
    top.current.scrollIntoView({block:'start'});
  }
  return <div id="lookouts" ref={top}>
    <nav>
      <a href={routeLink('index',{world,lang},'#escale')}>{t('Sommaire','Contents')}</a>
      <a href={routeLink('interieurs',{world,lang,arcades:'1',venelles:'1'})}>
        {t('Parcourir la venelle','Visit the side street')}</a>
      <button onClick={()=>setEn(!en)}>{t('English','Français')}</button>
    </nav>
    <div className="hb-title"><h1>{t('Belvédères','Lookouts')}</h1>
      <small>{t('Carnet local','Local journal')} · {earned} / {worlds.length*3}</small></div>
    <div className="hb-controls">
      <select aria-label={t('Choisir un panorama','Select a panorama')} value={index} onChange={event=>select(+event.target.value)}>
        {worlds.map((w,k)=><option value={k} key={k}>{k+1} · {w}</option>)}
      </select>
      <button disabled={index===0} onClick={()=>select(index-1)} aria-label={t('Précédent','Previous')}>←</button>
      <button disabled={index===worlds.length-1} onClick={()=>select(index+1)} aria-label={t('Suivant','Next')}>→</button>
      {!!points.length&&<button onClick={()=>write([])} data-horizon-reset>{t('Rejouer cette vue','Replay this view')}</button>}
    </div>
    {offline&&<p role="status">{t('Stockage indisponible. Ce carnet reste ouvert jusqu’au rechargement.','Storage is unavailable. This journal will last until reload.')}</p>}
    <HorizonSurvey key={world} {...{world,lang,points}} guide
      onPoint={point=>identify(world,points.length,point)&&write([...points,point])}/>
    <p><b>{districtHorizon(world).room?t('Vue composée à partir des trois maisons.','View assembled from the three local houses.'):
      t('Panorama dessiné pour ce monde.','Panorama drawn for this world.')}</b>{' '}
      {t('Dans la Cité, termine les deux chantiers de la venelle et appuie sur H. Ce carnet d’entraînement reste indépendant de ta partie.',
         'In the City, finish both projects in the side street and press H. This practice journal stays separate from your game.')}</p>
    <div ref={shelf} className="hb-controls hb-shelf">
      <input type="search" value={query} placeholder={t('Quartier, monde ou lieu','District, world or place')}
        aria-label={t('Rechercher une vue','Find a view')} onChange={event=>{setQuery(event.target.value);setOffset(0);}}/>
      <select aria-label={t('Collection','Collection')} value={filter} onChange={event=>{setFilter(event.target.value);setOffset(0);}}>
        <option value="all">{t('Toutes les vues','All views')}</option>
        <option value="original">{t('Mondes originaux','Original worlds')}</option>
        <option value="other">{t('Les trois maisons','The three houses')}</option>
        <option value="open">{t('À terminer','Unfinished')}</option>
        <option value="done">{t('Carnets terminés','Completed journals')}</option>
      </select>
      <span role="status">{results.length?((start+1)+'–'+Math.min(start+pageSize,results.length)+' / '+results.length):t('Aucun résultat','No results')}</span>
      <button type="button" disabled={!current} onClick={()=>browse(-1)} aria-label={t('Page précédente','Previous page')}>←</button>
      <button type="button" disabled={start+pageSize>=results.length} onClick={()=>browse(1)} aria-label={t('Page suivante','Next page')}>→</button>
    </div>
    <div className="hb-plates">
      {results.slice(start,start+pageSize).map(({w,k,scene})=><button onClick={()=>select(k)} key={k} aria-current={w===world?true:undefined}>
        <Miniature world={w}/>
        <strong>{scene[lang]}</strong><span>{w} · {record[w].length}/3</span>
      </button>)}
    </div>
  </div>;
}
createRoot(document.getElementById('training')).render(<Book/>);
