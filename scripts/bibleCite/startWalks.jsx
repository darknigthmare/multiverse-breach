import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import StreetPlate from './StreetPlate.jsx';
import {streetPlate} from './streetBrief.js';
import StreetTraverse from '../../src/components/StreetTraverse.jsx';
import {interiorFor} from '../../src/game/mosaicInterior.js';
import {arcadePlan} from '../../src/game/mosaicArcades.js';
import {lanesFor} from '../../src/game/mosaicLanes.js';
import {transitStory} from '../../src/game/mosaicLaneTransitStories.js';
import {traversePlan,checkedTraverse,traverseBest,span} from '../../src/game/mosaicTraverse.js';
import {streetStyles} from '../../src/game/mosaicStreetFronts.js';
import RidgeWalk from '../../src/components/RidgeWalk.jsx';
import {ridgePlanes} from '../../src/game/mosaicRidgeArt.js';
import {ridgePoint,ridgeSize} from '../../src/game/mosaicRidgeStone.js';
import {checkedRidge,ridgePlan,ridgeWidth,ridgeHeight,ridgeSave,ridgePar} from '../../src/game/mosaicRidges.js';
import {horizonWorlds} from '../../src/game/architecturalHorizons.js';
import {getUniverseHubId} from '../../src/game/mosaicHubId.js';
import {districtRoute} from '../../src/game/districtRpgSites.js';
import {localClimate} from '../../src/game/mosaicCityClimate.js';
import {routeLink} from './guideRoute.js';
import './walks.css';

import {setupWalkerBook,useWalker} from '../../src/components/useWalker.js';
import WalkerRoom from '../../src/components/WalkerRoom.jsx';

setupWalkerBook();
const worlds=horizonWorlds();
const address=new URLSearchParams(location.search);
const slot='multiverse-bible-ridge-v1';
const postSlot='multiverse-bible-traverse-v1';
const postWorlds=worlds.filter(w=>traversePlan(w));
const postLayers=[['backdrop','Panorama','Skyline'],['fronts','Façades','Frontages'],
  ['walkway','Sol et balcons','Ground and balconies'],['car','Navette','Shuttle']];
const postKey=west=>postSlot+(west?'-back':'');
function readPosts(west=false){
  try{
    const previous=JSON.parse(localStorage.getItem(postKey(west)));
    return Object.fromEntries(postWorlds.map(w=>[w,checkedTraverse(w,previous?.[w],west)]).filter(([,v])=>v));
  }catch{return {};}
}
const layers=[
  ['Panorama','Skyline'],['Dalles','Tiles'],['Abords','Wayside'],
  ['Monuments','Landmarks'],['Balises','Signals'],['Ensemble','Full']
];
function read(){
  try{
    const previous=JSON.parse(localStorage.getItem(slot));
    return Object.fromEntries(worlds.map(w=>[w,checkedRidge(w,previous?.[w])]).filter(([,v])=>v));
  }catch{return {};}
}
function download(file,blob){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=file;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function legend(plan){
  return {
    world:plan.world,title:plan.title,grid:[ridgeWidth,ridgeHeight],image:ridgeSize,
    axes:'x+y*width',lamps:['turquoise','amber'],origin:plan.initial,levers:plan.levers,
    par:ridgePar(plan),loop:plan.loop,
    sites:plan.sites.map(({name,index,centre,at,phase,h})=>({index,name,centre,at,phase,h})),
    legend:['void','perimeter','street','square','bridge','plinth'],
    tiles:plan.ground.map(a=>({a,pixel:ridgePoint(plan,a),floor:plan.floor[a],height:plan.height[a],
      ...(plan.gates[a]?{requires:plan.gates[a]-1}:{})}))
  };
}
export function Walks(){
  const [world,setWorld]=useState(()=>worlds.includes(address.get('world'))?address.get('world'):'Thalassa Mnémique');
  const [lang,setLang]=useState(address.get('lang')==='en'?'en':'fr');
  const [post,setPost]=useState(()=>address.has('traverse')&&!!traversePlan(world));
  const [west,setWest]=useState(()=>post&&address.get('west')==='1');
  const [outbound,setOutbound]=useState(()=>readPosts());
  const [returns,setReturns]=useState(()=>readPosts(true));
  const deliveries=west?returns:outbound;
  const pool=post?postWorlds:worlds;
  const lane=useMemo(()=>post?lanesFor(arcadePlan(interiorFor(world))):null,[post,world]);
  const [fitting,setFitting]=useState(false);
  useWalker();
  const [records,setRecords]=useState(read),[temp,setTemp]=useState(false);
  const [phase,setPhase]=useState(1),[effects,setEffects]=useState(true),[paused,setPaused]=useState(false);
  const ref=useRef(null),id=getUniverseHubId(world);
  const t=(fr,en)=>lang==='en'?en:fr;
  const plan=useMemo(()=>ridgePlan(world),[world]);
  const clock=useMemo(()=>localClimate({id,universe:world,place:{biome:districtRoute(world)[1]}},
    [387,744,1107,1364][phase]),[phase,world,id]);
  const sky={clock,effects:effects?15:0,weather:effects};
  const record=records[world];
  const count=post?Object.keys(deliveries).length:Object.values(records).filter(entry=>entry?.best).length;
  useLayoutEffect(()=>{
    document.documentElement.lang=lang;
    const url=new URL(location.href);
    url.searchParams.set('world',world);url.searchParams.set('lang',lang);
    if(post)url.searchParams.set('traverse','1');else url.searchParams.delete('traverse');
    if(post&&west)url.searchParams.set('west','1');else url.searchParams.delete('west');
    try{history.replaceState(null,'',url);}catch{ /* Local file. */ }
  },[lang,world,post,west]);
  function savePost(code){
    const value=traverseBest(world,deliveries[world],code,west);
    if(!value)return false;
    const all={...deliveries,[world]:value};
    if(west)setReturns(all);else setOutbound(all);
    try{localStorage.setItem(postKey(west),JSON.stringify(all));setTemp(false);}catch{setTemp(true);}
    return true;
  }
  function change(){
    if(!paused&&!ref.current.leave())return;
    setPost(v=>!v);setPaused(false);
  }
  function save(moves,resume){
    if(resume!==(record?.walk||''))return false;
    const next=ridgeSave(plan,record,moves);
    if(!next)return false;
    const all={...records,[world]:next};
    setRecords(all);
    try{localStorage.setItem(slot,JSON.stringify(all));setTemp(false);}catch{setTemp(true);}
    return true;
  }
  function select(w){
    if(!w||w===world)return;
    if(!paused&&!ref.current.leave())return;
    setPaused(false);setWorld(w);
  }
  function advance(delta){
    select(pool[(pool.indexOf(world)+pool.length+delta)%pool.length]);
  }
  function freeze(){
    if(!paused)ref.current.leave();
    setPaused(v=>!v);
  }
  useEffect(()=>{
    function control(e){
      if(e.target?.closest?.('.street-plate')&&!['Escape','p','P'].includes(e.key))return;
      if(fitting||e.altKey||e.ctrlKey||e.metaKey||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))return;
      if(['p','escape'].includes(e.key.toLowerCase())){
        e.preventDefault();if(!e.repeat)freeze();
      }else if(!paused)ref.current?.keydown(e);
    }
    function park(){if(!paused)ref.current?.leave();}
    function hide(){if(document.hidden&&!paused){park();setPaused(true);}}
    window.addEventListener('keydown',control);
    window.addEventListener('pagehide',park);
    document.addEventListener('visibilitychange',hide);
    return ()=>{
      window.removeEventListener('keydown',control);
      window.removeEventListener('pagehide',park);
      document.removeEventListener('visibilitychange',hide);
    };
  });
  const title=post?t('La grande traverse','Cross-town courier'):t('Les hauts chemins','The High Walks');
  return <div className="ridge-book">
    <nav>
      <a href={routeLink('index',{world,lang},'#escale')}>{t('Sommaire','Contents')}</a>
      <a href={routeLink('interieurs',{world,lang,arcades:'1',venelles:'1'})}>{t('Venelle','Side street')}</a>
      <a href={routeLink('pilotage',{world,lang})}>{t('Circuit','Course')}</a>
      <WalkerRoom world={world} lang={lang} open={fitting} toggle={setFitting} practice/>
      <button type="button" onClick={()=>setLang(t('en','fr'))} data-hike-lang>{t('English','Français')}</button>
    </nav>
    <div className="ridge-book-title">
      <h1>{title}</h1>
      {traversePlan(world)&&<button type="button" className="ridge-switch" data-hike-switch onClick={change}>
        {post?t('Hauts chemins','High walks'):t('Grande traverse','Cross-town courier')} →
      </button>}
      <span>{count} / {pool.length} · {(100*count/pool.length).toLocaleString(lang,{maximumFractionDigits:2})} %</span>
    </div>
    <div className="ridge-book-controls">
      <button type="button" onClick={()=>advance(-1)} aria-label={t('Précédent','Previous')}>‹</button>
      <select id="hike-world" value={world} onChange={event=>select(event.target.value)} aria-label={t('Quartier','District')}>
        {pool.map((w,k)=><option value={w} key={w}>{String(k+1).padStart(3,'0')} · {w}{post?(deliveries[w]?' ✓':''):records[w]?.best?' ✓':records[w]?.walk?' ◇':''}</option>)}
      </select>
      <button type="button" onClick={()=>advance(1)} aria-label={t('Suivant','Next')}>›</button>
      <button type="button" onClick={freeze} data-hike-pause aria-pressed={paused}>{paused?t('Reprendre','Resume'):'Pause'} · P</button>
    </div>
    <div className="ridge-playable" inert={paused}>
      {post?<StreetTraverse key={world+west} ref={ref} {...{lane,lang,sky,west}} record={deliveries[world]}
        onTurn={()=>setWest(w=>!w)}
        frozen={paused||fitting} onSave={savePost} onExit={change}/>:<RidgeWalk ref={ref} key={world} {...{world,record,lang,sky}} frozen={paused||fitting} cycle={()=>setPhase(p=>(p+1)%4)} onSave={save}/>}
    </div>
    <div className="ridge-book-options">
      <span>{temp?t('Session en mémoire','In-memory session'):t('Carnet local de la Bible','Local guide journal')}</span>
      {post&&<button type="button" data-post-cycle onClick={()=>setPhase(p=>(p+1)%4)}>
        {t(['Aube','Jour','Crépuscule','Nuit'],['Dawn','Day','Dusk','Night'])[phase]} ↻</button>}
      <button type="button" onClick={()=>setEffects(e=>!e)} aria-pressed={effects} data-hike-effects>
        {effects?t('Éclairage cinéma','Cinematic lighting'):t('Éclairage standard','Standard lighting')}</button>
    </div>
    {post?<div>
      <p><strong>{lane.title[lang==='fr'?0:1]}</strong> · {lane.incident[lang==='fr'?0:1]}</p>
      <StreetPlate {...{lane,west,id,phase,effects,lang,download}} onTurn={()=>setWest(w=>!w)} scene={ref} tram={transitStory(lane)} walk={plan}/>
      <details className="ridge-export"><summary>{t('Rues et calques','Streets and layers')} · 3 888 × 540</summary>
        <div>
          {postLayers.map(([name,fr,en])=><button type="button" key={name} data-post-layer={name} onClick={()=>{
            ref.current.layer(name).toBlob(blob=>download(id+(west?'-retour-':'-')+name+'.png',blob));
          }}>{t(fr,en)} · PNG</button>)}
          <button type="button" data-post-json onClick={()=>{
            const p=traversePlan(world,west);
            const data={world,id,west,street:p.code,span,startX:p.startX,exitX:p.endX,phase,sectors:streetPlate(world),incident:lane.incident,works:lane.options,
              tram:transitStory(lane),summit:plan.title,final:plan.final,
              blocks:p.blocks.map(b=>({...b,style:streetStyles[b.kind]}))};
            download(id+(west?'-retour':'-traverse')+'.json',new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
          }}>{t('Parcours','Route')} · JSON</button>
        </div>
      </details>
    </div>:<>
    <p>{t('Touche un numéro ou une dalle, ou marche avec les flèches. G rejoint la prochaine étape. Valide avec E. Les feux allumés ouvrent leurs passerelles aux deux couleurs. Rentre à la maison pour enregistrer le trajet. L’étoile indique le plus petit nombre d’actions possible.',
      'Tap a number or a tile, or use the arrow keys to walk. G leads to the next stop. Confirm with E. Lit signals let both colours across their bridges. Return home to record your route. The star shows the fewest actions possible.')}</p>
    <details className="ridge-export"><summary>{t('Plans et calques','Maps and layers')} · {ridgeSize.join(' × ')}</summary>
      <div>
        {ridgePlanes.map((name,i)=><button type="button" key={name} data-ridge-sheet={name} onClick={()=>{
          const sheet=ref.current.sheet(name);
          sheet.toBlob(blob=>{download(id+'-'+name+'.png',blob);sheet.width=0;});
        }}>{t(...layers[i])} · PNG</button>)}
        <button type="button" data-hike-json onClick={()=>download(id+'.json',new Blob([JSON.stringify(legend(plan))],
          {type:'application/json'}))}>{t('Parcours','Route')} · JSON</button>
      </div>
    </details></>}
  </div>;
}
createRoot(document.getElementById('training')).render(<Walks/>);
