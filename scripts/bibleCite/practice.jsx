import React, { useEffect, useRef, useState } from 'react';
import MosaicInterior from '../../src/components/MosaicInterior.jsx';
import { clearInterior, enterInterior, interiorFor, interiorModes } from '../../src/game/mosaicInterior.js';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { drawInteriorRoom } from '../../src/game/mosaicInteriorArt.js';
import { paintInterior } from '../../src/game/mosaicInteriorPieces.js';
import './practice.css';

const first=['Aliens','Mass Effect','Pingu','Naruto','Halo','Resident Evil','Buckethead','BioShock','The Matrix'];
const list=[...first,...Object.keys(interiorPlans).filter(w=>!first.includes(w))].map(interiorFor);
const simplify=str=>str.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const pageSize=9;
const incoming=interiorFor(new URLSearchParams(location.search).get('world'));

function Preview({room}){
  const canvas=useRef(null);
  useEffect(()=>{
    const floor=document.createElement('canvas');
    floor.width=832;floor.height=576;
    drawInteriorRoom(floor.getContext('2d'),room);
    paintInterior(canvas.current.getContext('2d'),room,enterInterior(room),floor);
  },[room]);
  return <canvas ref={canvas} width="832" height="576" aria-hidden="true"/>;
}

export default function Practice(){
  const [lang,setLang]=useState('fr'),[query,setQuery]=useState(''),[mode,setMode]=useState('');
  const [page,setPage]=useState(incoming?Math.floor(list.indexOf(incoming)/pageSize):0);
  const [room,setRoom]=useState(incoming),[records,setRecords]=useState({});
  const fr=lang==='fr';
  const words=simplify(query.trim()).split(/\s+/);
  const items=list.filter(r=>(!mode || r.mode===mode) &&
    words.every(w=>simplify([r.world,r.fr,r.en,...interiorModes[r.mode]].join(' ')).includes(w)));
  const max=Math.ceil(items.length/pageSize);
  useEffect(()=>{document.documentElement.lang=lang;},[lang]);
  function finish(solution) {
    if(!clearInterior(room,solution))return;
    setRecords(old=>({...old,[room.world]:Math.min(old[room.world]??Infinity,solution.moves.length)}));
    setRoom(null);
  }
  return <>
    <div className="practice-top"><b>Multiverse Breach &nbsp; / &nbsp; {fr?'Cité-Mosaïque':'Mosaic City'}</b>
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
        <button key={r.world} data-world={r.world} onClick={()=>setRoom(r)}>
          <Preview room={r}/>
          <span><b>{r.world}</b><strong>{r[lang]}</strong><small>{interiorModes[r.mode][fr?0:1]}
            {records[r.world] && ' · ✓ '+records[r.world]+(fr?' tours':' turns')}</small></span>
        </button>)}
    </div>
    {!items.length && <button onClick={()=>{setMode('');setQuery('');}}>{fr?'Afficher toutes les salles':'Show all rooms'}</button>}
    {room && <MosaicInterior room={room} lang={lang} practice onDismiss={()=>setRoom(null)} onConfirm={finish}/>}
  </>;
}
