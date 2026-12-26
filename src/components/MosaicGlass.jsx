import { glassPaths,pathNames,challengeText } from '../game/glassChallenges.js';
import {outerArchitecture} from '../game/mosaicOuterArchitecture.js';
import React,{useEffect,useRef,useState} from 'react';
import { districtSiteFor } from '../game/districtRpgSites.js';
import { glassTasks,glassNames,glassModes,giftText,paneOwned } from '../game/stainedGlass.js';
import { drawGlass } from '../game/glassArt.js';
import './MosaicGlass.css';

const fold=s=>s.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();

function Panel({state,lang}){
  const [finish,setFinish]=useState(null);
  const c=useRef(null);
  const fr=lang==='fr',i=fr?0:1;
  const site=districtSiteFor(state.world);
  const full=state.mask===7;
  const gilded=finish==='gold' && state.tier===2;
  const enamel=glassPaths.includes(finish)&&state[finish]===7?finish:null;
  const path=full&&state.path;
  const total=n=>glassModes.filter((m,j)=>n&(1<<j)).length;
  useEffect(()=>{
    drawGlass(c.current,{...site,architecture:outerArchitecture[site.universe]||['pagoda','inn']},state.mask,gilded,-1,enamel);
  },[site,state.mask,gilded,enamel]);
  function save(){
    const a=document.createElement('a');
    a.download='vitrail-'+state.id+(gilded?'-or':enamel?'-'+enamel:'')+'.png';
    a.href=c.current.toDataURL();
    a.click();
  }
  return <section className="gl-work" data-glass-world={state.world}>
    <div>
      <canvas ref={c} width="1440" height="864" aria-label={site.title[i]}/>
      <div className="gl-tools">
        {state.tier===2&&<button type="button" aria-pressed={gilded} onClick={()=>setFinish(gilded?null:'gold')}>
          {fr?'Or de Cauchemar':'Nightmare gold'}</button>}
        {glassPaths.map(p=>state[p]===7&&<button key={p} type="button" data-glass-art={p}
          aria-pressed={enamel===p} onClick={()=>setFinish(enamel===p?null:p)}>
          ✦ {pathNames[p][i]}</button>)}
        {full&&<button type="button" onClick={save} data-glass-export>{fr?'Télécharger le vitrail':'Download artwork'} ↓ PNG</button>}
      </div>
    </div>
    <div>
      <h3>{site.title[i]}</h3>
      {full&&<div className="gl-seals">{glassPaths.map(p=>
        <span key={p} data-active={p===path} data-seals={p}>{pathNames[p][i]} · {total(state[p])}/3</span>)}</div>}
      <ol>
        {glassModes.map((mode,n)=>{
          const owned=paneOwned(state,mode);
          const sealed=path&&!!(state[path]&(1<<n));
          const gift=glassModes[(n+1)%3];
          return <li key={mode} data-pane={mode} data-done={owned}>
            <strong>{owned?'◆':'◇'} {glassNames[mode][i]} · {site.nodes[n].label[i]}</strong>
            {path?<span data-earned={sealed}>{sealed?'✦ '+pathNames[path][i]+' · '+(fr?'Sceau obtenu':'Seal earned'):
              challengeText(path,mode,lang)}</span>:<span>{owned?(fr?'Volet restauré':'Pane restored'):glassTasks[mode][i]}</span>}
            <small>→ {glassNames[gift][i]} · {giftText(state,gift,lang)}</small>
          </li>;
        })}
      </ol>
    </div>
  </section>;
}
export default function MosaicGlass({worlds,book,progress,update,lang}){
  const fr=lang==='fr';
  const [open,setOpen]=useState(false);
  const [pick,setPick]=useState(progress.lastHunt);
  const [query,search]=useState('');
  const [filter,setFilter]=useState('all');
  const complete=[...book.values()].filter(s=>s.mask===7).length;
  const path=glassPaths.includes(progress.glassPath)?progress.glassPath:'';
  const done=path?[...book.values()].filter(s=>s[path]===7).length:0;
  const shown=open?[...book.values()].filter(s=>(filter==='all'||(filter==='missing'?s.mask!==7:
    filter==='complete'?s.mask===7:filter==='seals'?s.mask===7&&s[path]!==7:!paneOwned(s,filter)))&&fold(s.world).includes(fold(query))):[];
  const state=shown.find(s=>s.world===pick)||shown[0];
  if(!worlds.length)return null;
  return <details className="gl-book sc-board" data-glass-book onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary>{fr?'Vitraux · Trois épreuves par quartier':'Stained glass · Three challenges per district'} <b>{complete}/{worlds.length}</b></summary>
    {open&&<>
      <p>{fr?'Gagne une Traque pour ouvrir le vitrail du quartier. Chaque volet restauré donne un soutien à un autre mode du même univers.':
        'Win a Hunt to reveal a district window. Each restored pane supports another mode in the same world.'}</p>
      {!!book.size&&<>
        <div className="sc-search">
          <input type="search" aria-label={fr?'Rechercher un vitrail':'Find a window'} placeholder={fr?'Univers…':'World…'} value={query} onChange={e=>search(e.target.value)}/>
          <select aria-label={fr?'Univers du vitrail':'Window world'} data-glass-select value={state?.world||''} onChange={e=>setPick(e.target.value)}>
            {shown.map(s=><option key={s.world} value={s.world}>{s.world} · {glassModes.filter(m=>paneOwned(s,m)).length}/3</option>)}
          </select>
          <select aria-label={fr?'Filtrer les vitraux':'Filter windows'} data-glass-filter value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="missing">{fr?'À restaurer':'To restore'} · {book.size-complete}</option>
            {glassModes.map(m=><option key={m} value={m}>{glassNames[m][fr?0:1]} {fr?'à faire':'remaining'}</option>)}
            <option value="complete">{fr?'Terminés':'Completed'} · {complete}</option>
            {path&&<option value="seals">{pathNames[path][fr?0:1]} · {fr?'À terminer':'Remaining'} · {complete-done}</option>}
            <option value="all">{fr?'Tous':'All'} · {book.size}</option>
          </select>
        </div>
        <label className="gl-opt"><input type="checkbox" checked={progress.glassSupports===true}
          onChange={e=>{const enabled=e.target.checked;update(prev=>({...prev,glassSupports:enabled}));}}/>
          {fr?'Activer mes soutiens dans les trois modes solo':'Use my supports in all three solo modes'}</label>
        <div className="gl-path">
          <label>{fr?'Défis de vitrail':'Window challenges'}
            <select data-glass-picker value={path} onChange={event=>{
              const next=event.target.value;
              setFilter(next&&complete?'complete':'all');
              search('');
              update(prev=>({...prev,glassPath:next}));
            }}>
              <option value="">{fr?'Désactivés':'Off'}</option>
              {glassPaths.map(p=><option key={p} value={p}>{pathNames[p][fr?0:1]}</option>)}
            </select>
          </label>
          <div>{fr?'Après les trois volets, choisis un parcours pour tous les quartiers restaurés. Gagne trois sceaux dans le même univers pour sa finition.':
            'After all three panes, choose a path for all restored worlds. Earn three seals in one world to unlock its finish.'}
            {path&&<b> · {pathNames[path][fr?0:1]} {done}/{worlds.length}</b>}</div>
        </div>
        {state?<Panel key={state.world} state={state} lang={lang}/>:<p role="status">{fr?'Aucun vitrail pour ce filtre.':'No windows match.'}</p>}
      </>}
    </>}
  </details>;
}
