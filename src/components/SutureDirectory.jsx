import React, { useEffect, useMemo, useRef, useState } from 'react';
import { suturePlan, sutureBrief } from '../game/districtRpgMissions.js';
import { drawSuture } from '../game/sutureArt.js';
import { describe } from '../game/rpgTerrainText.js';
import './SutureDirectory.css';

function SutureCard({stage,lang,launch,access}){
  const plan=useMemo(()=>suturePlan(stage),[stage]), ref=useRef(null);
  const {site,event,start,period}=plan;
  const fr=lang==='fr',i=fr?0:1;
  const [story,first]=sutureBrief(plan,lang);
  const next=site.nodes[start].next;
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawSuture(ctx,plan,3,118,192,170,plan.seed%64);
  },[plan]);
  return <section className="sc-card" style={{'--fault':site.color}}>
    <div className="sc-figure">
      <canvas ref={ref} width={236} height={212} aria-label={event[i+2]}/>
      <strong>{event[i+2]}</strong>
      <span>{fr?'Onde toutes les ':'Pulse every '}{(period/60).toLocaleString(lang,{maximumFractionDigits:1})} s</span>
    </div>
    <div>
      <h3>{stage.displayName[lang]}</h3>
      <p>{story}</p>
      <p>{first}</p>
      <div className="sc-steps">{site.nodes.map(({label},k)=><span key={k} data-alert={k===start}>
        {k===start?'⚠ ':''}{k+1} · {label[i]}</span>)}</div>
      <p><b>{fr?'Onde non bloquée':'Missed pulse'}</b> · {event[i+4]} {fr?'Active la borne en alerte avec une attaque pour gagner 12 points de spécial.':'Activate the warning marker with an attack for 12 special charge.'}</p>
      <p><b>{start+1} → {next+1}</b> · {describe(site.link,fr)} · {fr?'Une liaison réduit de 25 % les PV de départ du cœur. Deux nouvelles bornes à la seconde vague.':'A link reduces starting core HP by 25%. Two fresh marker choices in wave two.'}</p>
      <button type="button" disabled={!access.allowed} data-suture-launch onClick={()=>launch(stage)}>
        {fr?'Déployer l’équipe':'Deploy party'} ›
      </button>
      {!access.allowed&&<p role="status">{access.message?.[lang] || (fr?'Équipe indisponible':'Party unavailable')}</p>}
    </div>
  </section>;
}

const key=value=>value.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
export default function SutureDirectory({stages,lang,cleared,launch,deployment}){
  const [q,setQuery]=useState(''),[onlyOpen,filter]=useState(false),[selected,select]=useState(null);
  const [open,setOpen]=useState(false);
  const fr=lang==='fr';
  const all=stages.filter(s=>s.districtSuture);
  if(!all.length)return null;
  const done=all.filter(s=>cleared(s.id)).length;
  const visible=open?all.filter(s=>(!onlyOpen||!cleared(s.id))&&key(s.universe+' '+s.displayName[lang]).includes(key(q)))
    .sort((a,b)=>a.universe.localeCompare(b.universe,lang)):[];
  const active=visible.find(s=>s.universe===selected)||visible[0];
  return <details className="sc-board" data-suture-board onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary>{fr?'Missions d’univers · Sutures RPG':'Universe missions · RPG Sutures'} <b>{done}/{all.length}</b></summary>
    {open&&<>
      <div className="sc-search">
        <input type="search" value={q} aria-label={fr?'Rechercher une suture':'Find a suture'} onChange={e=>setQuery(e.target.value)}
          placeholder={fr?'Univers ou mission':'World or mission'}/>
        <select data-suture-world value={active?.universe||''} onChange={e=>select(e.target.value)} aria-label={fr?'Univers':'World'}>
          {visible.map(s=><option key={s.id} value={s.universe}>{cleared(s.id)?'✓ ':''}{s.universe}</option>)}
        </select>
        <button type="button" aria-pressed={onlyOpen} onClick={()=>filter(!onlyOpen)}>{fr?'À terminer':'Unfinished'}</button>
      </div>
      {active?<SutureCard stage={active} lang={lang} launch={launch} access={deployment(active)}/>:
        <p role="status">{fr?'Aucune mission avec ces filtres.':'No mission matches these filters.'}</p>}
    </>}
  </details>;
}
