import { exportLane, exportTram, tramLayers } from './laneLayers.mjs';
import MosaicArcades from '../../src/components/MosaicArcades.jsx';
import { arcadeRecord, transactArcade } from '../../src/game/mosaicArcades.js';
import MosaicWorksite from '../../src/components/MosaicWorksite.jsx';
import { worksiteFor, transactWorksite, worksiteRecord } from '../../src/game/mosaicWorksites.js';
import { sanctumPractice } from '../../src/game/mosaicSanctum.js';
import MosaicSanctum from '../../src/components/MosaicSanctum.jsx';
import MosaicDescent from '../../src/components/MosaicDescent.jsx';
import React, { useEffect, useRef, useState } from 'react';
import MosaicCounter from '../../src/components/MosaicCounter.jsx';
import { counterOutfit, counterRecord, guildFor, transactCounter } from '../../src/game/mosaicCounter.js';
import MosaicInterior from '../../src/components/MosaicInterior.jsx';
import { clearInterior, enterInterior, interiorFor, interiorModes } from '../../src/game/mosaicInterior.js';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { drawInteriorRoom } from '../../src/game/mosaicInteriorArt.js';
import { paintInterior } from '../../src/game/mosaicInteriorPieces.js';
import {useWalker} from '../../src/components/useWalker.js';
import {routeLink} from './guideRoute.js';
import './practice.css';

const first=['Aliens','Mass Effect','Pingu','Naruto','Halo','Resident Evil','Buckethead','BioShock','The Matrix'];
const list=[...first,...Object.keys(interiorPlans).filter(w=>!first.includes(w))].map(interiorFor);
const simplify=str=>str.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const pageSize=9;
const params=new URLSearchParams(location.search);
const incoming=interiorFor(params.get('world'));
const incomingSite=incoming && ['1','2'].includes(params.get('wing'))?worksiteFor(incoming,Number(params.get('wing'))-1):null;
const incomingArcade=!incomingSite && incoming && ['1','2'].includes(params.get('arcades'))?
  {room:incoming,wing:Number(params.get('arcades'))-1}:null;
const directSanctum=!incomingArcade && !incomingSite && params.has('sanctum');
const directDepths=!incomingArcade && !incomingSite && !directSanctum && params.has('depths');
const directCounter=!incomingArcade && !incomingSite && !directSanctum && !directDepths && params.has('counter');
// The guide has a private practice slot. Never read or replace a game save.
const lanePracticeKey='mb-bible-venelles-1';
function loadLanes(){
  try {
    const data=JSON.parse(localStorage.getItem(lanePracticeKey));
    if(data && typeof data==='object' && !Array.isArray(data))return data;
  }catch{ /* Practice in memory when the browser denies storage. */ }
  return {};
}
const loan={[sanctumPractice]:true,streetEvents:Object.fromEntries(list.map(r=>[r.world,7]))};

function LaneExports({world,fr}) {
  const [file,setFile]=useState('facade-A');
  const layerNames=[...tramLayers,'facade-A','facade-B','facade-C','ciel','fond-interieur',
    ...['rue','livree','A','B','C'].flatMap(label=>[label+'-sol',label+'-architecture'])];
  function download() {
    const json=file==='plan' || file==='ligne';
    const {metadata,images}=file==='ligne' || tramLayers.includes(file)?exportTram(world):exportLane(world,true);
    const link=document.createElement('a');
    link.download=metadata.id+'-'+file+(json?'.json':'.png');
    link.href=json?'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(metadata,null,2))
      :'data:image/png;base64,'+images[file];
    link.click();
  }
  return <details className="lane-exports"><summary>{fr?'Calques et plan':'Layers and layout'}</summary>
    <div><select data-lane-file value={file} aria-label={fr?'Calque':'Layer'} onChange={event=>setFile(event.target.value)}>
      {layerNames.map(name=><option key={name}>{name}</option>)}
      <option value="plan">plan.json</option><option value="ligne">ligne.json</option>
    </select>
    <button type="button" onClick={download} data-lane-download>{fr?'Télécharger':'Download'}</button></div>
  </details>;
}

function Preview({room}){
  const canvas=useRef(null);
  useEffect(()=>{
    const floor=document.createElement('canvas');
    const display=canvas.current;
    display.width=floor.width=832;display.height=floor.height=576;
    drawInteriorRoom(floor.getContext('2d'),room);
    paintInterior(display.getContext('2d'),room,enterInterior(room),floor);
    floor.width=0;
    return ()=>{display.width=0;};
  },[room]);
  return <canvas ref={canvas} width="832" height="576" aria-hidden="true"/>;
}

export default function Practice(){
  useWalker();
  const [lang,setLang]=useState(params.get('lang')==='en'?'en':'fr'),[query,setQuery]=useState(''),[mode,setMode]=useState('');
  const [page,setPage]=useState(incoming?Math.floor(list.indexOf(incoming)/pageSize):0);
  const [room,setRoom]=useState(incomingArcade||incomingSite||directSanctum||directCounter||directDepths?null:incoming),[records,setRecords]=useState({});
  const [counter,setCounter]=useState(directCounter?incoming:null),[progress,setProgress]=useState(()=>({...loan,cityLanes:loadLanes()}));
  const [sanctum,setSanctum]=useState(directSanctum?incoming:null);
  const [arcade,setArcade]=useState(incomingArcade);
  const [worksite,setWorksite]=useState(incomingSite);
  const [expedition,setExpedition]=useState(directDepths?incoming:null);
  const fr=lang==='fr';
  const words=simplify(query.trim()).split(/\s+/);
  const items=list.filter(r=>(!mode || r.mode===mode) &&
    words.every(w=>simplify([r.world,r.fr,r.en,guildFor(r,'fr').name,guildFor(r,'en').name,...interiorModes[r.mode]].join(' ')).includes(w)));
  const max=Math.ceil(items.length/pageSize);
  useEffect(()=>{document.documentElement.lang=lang;},[lang]);
  function transact(command){
    if(arcade){
      const next=transactArcade(progress,arcade.room.world,arcade.room,arcade.wing,command);
      if(!next)return false;
      setProgress(next);
      if(next.cityLanes!==progress.cityLanes){
        try{localStorage.setItem(lanePracticeKey,JSON.stringify(next.cityLanes));}
        catch{ /* Commands still work in memory. */ }
      }
      if(command.type==='crossArcade')setArcade(null);
      return true;
    }
    const site=worksite?interiorFor(worksite.world):sanctum||expedition||counter;
    const next=worksite?transactWorksite(progress,site.world,site,worksite.wing,command):transactCounter(progress,site.world,site,command);
    if(!next)return false;
    setProgress(next);
    return true;
  }
  function finish(solution) {
    if(!clearInterior(room,solution))return;
    setRecords(old=>({...old,[room.world]:Math.min(old[room.world]??Infinity,solution.moves.length)}));
    setRoom(null);
  }
  return <>
    <div className="practice-top"><b>Multiverse Breach &nbsp; / &nbsp; {fr?'Cité-Mosaïque':'Mosaic City'}</b>
      <a style={{color:'#a2f5eb',padding:'12px 0'}} href={routeLink('index',{lang,world:incoming?.world},'#escale')}>
        {fr?'Retour aux escales':'Back to the guide'}</a>
      <button onClick={()=>setLang(fr?'en':'fr')}>{fr?'English':'Français'}</button>
    </div>
    <div className="practice-intro"><div>
      <h1>{fr?'Les intérieurs':'Interiors'}</h1>
      <p>{fr?'Choisis une salle et remplis son objectif. Reviens à la porte aux chevrons pour finir.':
        'Choose a room and complete its objective. Return to the chevron door to finish.'}</p>
      <p>{fr?'Entraînement hors ligne. Les records durent le temps de cette session et ta sauvegarde de jeu reste intacte.':
        'Offline practice. Records last for this session only. Your in-game save stays untouched.'}</p>
    </div><div className="practice-count"><b>{Object.keys(records).length} / {list.length}</b>{fr?'Salles terminées':'Rooms cleared'}</div></div>
    <div className="practice-tools">
      <input type="search" value={query} aria-label={fr?'Rechercher':'Search'}
        placeholder={fr?'Univers, salle ou mécanique':'World, room or mechanic'}
        onChange={e=>{setQuery(e.target.value);setPage(0);}}/>
      <select value={mode} aria-label={fr?'Mécanique':'Mechanic'} onChange={e=>{setMode(e.target.value);setPage(0);}}>
        <option value="">{fr?'Toutes les mécaniques':'All mechanics'}</option>
        {Object.entries(interiorModes).map(([k,v])=><option value={k} key={k}>{v[fr?0:1]}</option>)}
      </select>
      <div className="practice-pages"><button aria-label={fr?'Précédent':'Previous'} disabled={!page} onClick={()=>setPage(page-1)}>←</button>
        <span role="status">{items.length? page+1+' / '+max:'—'}</span>
        <button aria-label={fr?'Suivant':'Next'} disabled={page+1>=max} onClick={()=>setPage(page+1)}>→</button>
      </div>
    </div>
    <div className="practice-rooms">
      {items.slice(page*pageSize,page*pageSize+pageSize).map(r=>
        <article key={r.world}><button data-world={r.world} onClick={()=>setRoom(r)}>
          <Preview room={r}/>
          <span><b>{r.world}</b><strong>{r[lang]}</strong><small>{interiorModes[r.mode][fr?0:1]}
            {records[r.world] && ' · ✓ '+records[r.world]+(fr?' tours':' turns')}</small></span>
        </button>
          <button className="practice-counter" data-keeper={r.world} onClick={()=>setCounter(r)}>
            {fr?'Gardien et boutique':'Guardian and shop'} · {guildFor(r,lang).name}
            {counterRecord(progress,r.world,r).normal && (progress.cityCounters[r.world].expert?' ★★':' ★')}
          </button>
          <button className="practice-counter" data-depths={r.world} onClick={()=>setExpedition(r)}>
            {fr?'Annexe et souterrain':'Annex and underground'} · {progress.cityDepths?.[r.world]?.best?'★ '+progress.cityDepths[r.world].best:fr?'Tenue Nexus':'Nexus suit'}
          </button>
          <button className="practice-counter" data-sanctum-demo={r.world} onClick={()=>setSanctum(r)}>
            {fr?'Sanctuaire · Essai libre':'Sanctum · Free practice'} {progress.citySanctums?.[r.world]?.win?'★':''}
          </button>
          {[0,1].map(wing=>{
            const site=worksiteFor(r,wing);
            const score=worksiteRecord(progress,r.world,r,wing);
            return <button type="button" className="practice-counter" key={wing} data-worksite-demo={r.world}
              data-wing={wing} onClick={()=>setWorksite(site)}>
              {wing+1} · {site.name[fr?0:1]} {score.master?'★★':score.normal?'★':''}
            </button>;
          })}
          {[0,1].map(wing=>{
            const pass=arcadeRecord(progress,r.world,r,wing);
            return <button type="button" className="practice-counter" key={'street-'+wing} data-arcade-demo={r.world}
              data-arcade-side={wing} onClick={()=>setArcade({room:r,wing})}>
              Arcades · {1+wing} → {2-wing} {pass?.gold?'★★':pass?'★':''}{pass?.beacon?' ✦':''}{pass?.station?' ⚡':''}{pass?.scenic?' ◈ '+pass.scenic:''}{pass?.overture?' ♢ '+pass.overture:''}{pass?.favor?' ◉ '+pass.favor:''}
            </button>;
          })}
        </article>)}
    </div>
    {!items.length && <button onClick={()=>{setMode('');setQuery('');}}>{fr?'Afficher toutes les salles':'Show all rooms'}</button>}
    {arcade && <MosaicArcades wing={arcade.wing} room={arcade.room} id={arcade.room.world} progress={progress}
      laneExports={<LaneExports world={arcade.room.world} fr={fr}/>}
      lang={lang} practice openLane={arcade===incomingArcade && params.has('venelles')} onDismiss={()=>setArcade(null)} onCommand={transact}/>}
    {worksite && <MosaicWorksite site={worksite} room={interiorFor(worksite.world)} id={worksite.world} progress={progress}
      lang={lang} practice onDismiss={()=>setWorksite(null)} onCommand={transact}/>}
    {sanctum && <MosaicSanctum room={sanctum} id={sanctum.world} progress={progress} lang={lang}
      practice onDismiss={()=>setSanctum(null)} onCommand={transact}/>}
    {expedition && <MosaicDescent room={expedition} id={expedition.world} progress={progress} lang={lang}
      practice onDismiss={()=>setExpedition(null)} onCommand={transact}/>}
    {counter && <MosaicCounter room={counter} id={counter.world} progress={progress} lang={lang}
      practice onDismiss={()=>setCounter(null)} onCommand={transact}/>}
    {room && <MosaicInterior room={room} outfit={counterOutfit(progress)} lang={lang} practice onDismiss={()=>setRoom(null)} onConfirm={finish}/>}
  </>;
}
