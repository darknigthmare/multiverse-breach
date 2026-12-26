import React,{useEffect,useMemo,useRef,useState} from 'react';
import { huntBrief,huntPlan,huntStage,huntRecord,toggleCompanion } from '../game/districtHunts.js';
import { drawHuntBeast } from '../game/huntArt.js';
import { paintDistrictBackdrop } from '../game/districtSkyline.js';
import './HuntBoard.css';

const fold=s=>s.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
function HuntPortrait({site,phase,label}){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas.getContext('2d');
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf=0,last=0;
    function frame(ms){
      if(ms-last>40 || !ms){
        last=ms;
        ctx.drawImage(sky,0,0);
        drawHuntBeast(ctx,site,190,224,205,phase,ms*.06);
      }
      if(!still.matches)raf=requestAnimationFrame(frame);
    }
    const sky=document.createElement('canvas');
    sky.width=canvas.width;sky.height=canvas.height;
    const bg=sky.getContext('2d');
    paintDistrictBackdrop(bg,site,sky.width,sky.height);
    bg.fillStyle='#06142569';bg.fillRect(0,0,sky.width,sky.height);
    const start=()=>{ cancelAnimationFrame(raf);frame(0); };
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting)start();else cancelAnimationFrame(raf);
    });
    observer.observe(canvas);
    still.addEventListener('change',start);
    return ()=>{observer.disconnect();cancelAnimationFrame(raf);still.removeEventListener('change',start);};
  },[site,phase]);
  return <canvas ref={ref} width={380} height={248} aria-label={label}/>;
}

function HuntDossier({world,worlds,progress,update,fr,lang,launch,deployment}){
  const [phase,setPhase]=useState(1);
  const stage=useMemo(()=>huntStage(world,progress),[world,progress]);
  const plan=huntPlan(stage),i=fr?0:1,record=huntRecord(progress,world);
  const access=deployment(stage);
  const chosen=progress?.huntCompanion===world;
  const [goal,rule,impact]=huntBrief(plan,lang);
  return <div className="hb-dossier" style={{'--hunt':plan.site.color}}>
    <div className="hb-beast">
      <HuntPortrait site={plan.site} phase={phase} label={stage.displayName[lang]}/>
      <div>{[1,2,3].map(n=><button type="button" key={n} aria-pressed={phase===n} onClick={()=>setPhase(n)}>Phase {n}</button>)}</div>
    </div>
    <div className="hb-brief">
      <small>{plan.site.title[i]}</small>
      <h3>{plan.creature[i]} {record && <b>★ {record.grade}</b>}</h3>
      <p>{goal} {rule}</p>
      <p><b>{fr?'Impact':'Hit'} · </b>{impact}</p>
      <p className="hb-site">{plan.site.nodes.map((n,k)=><span key={k}>{k+1} · {n.label[i]}</span>)}</p>
      <p className="hb-help">
        <span data-active={plan.crest}>{plan.crest?'◆':'◇'} {fr?'Diadème local · une erreur protégée':'Local crest · one miss covered'}</span>
        <span data-active={plan.mastery}>{plan.mastery?'◆':'◇'} {fr?'Maîtrise des Veilleurs · +1 s par signal':'Watch mastery · +1s per signal'}</span>
      </p>
      <div className="hb-actions">
        <button type="button" data-hunt-launch disabled={!access.allowed} onClick={()=>launch(stage)}>
          {fr?'Lancer la traque':'Start hunt'} ›
        </button>
        {record && <button type="button" data-hunt-wear aria-pressed={chosen}
          onClick={()=>update(p=>toggleCompanion(p,world,worlds))}>
          {chosen?(fr?'Renvoyer le compagnon':'Dismiss companion'):(fr?'Équiper dans la Cité':'Equip in the city')}</button>}
      </div>
      {!access.allowed&&<p role="status">{access.message?.[lang] || (fr?'Équipe indisponible':'Party unavailable')}</p>}
      <p className="hb-prize">{record?(fr?'Record de parades':'Best parry count')+' · '+record.blocks+' · ':''}
        {fr?'Ton compagnon indique le panorama inconnu le plus proche dans la Cité. Rang S · une parade par phase, sans erreur ni parade automatique.':
          'Your companion points to the closest undiscovered city lookout. Rank S requires a parry in every phase without a miss or auto-parry.'}</p>
    </div>
  </div>;
}

export default function HuntBoard({worlds,progress,update,lang,launch,deployment}){
  const [open,setOpen]=useState(false),[query,search]=useState(''),[mode,filter]=useState('all');
  const [selected,select]=useState(progress?.lastHunt);
  const fr=lang==='fr';
  const {wins,perfect,list}=useMemo(()=>{
    const list=[],term=fold(query);
    let wins=0,perfect=0;
    for(const world of worlds){
      const record=huntRecord(progress,world);
      if(record)wins++;
      if(record?.grade==='S')perfect++;
      if(!open || (mode==='won'&&!record) || (mode==='todo'&&record)
        || (mode==='improve'&&(!record||record.grade==='S')) || (mode==='perfect'&&record?.grade!=='S'))continue;
      if(fold(world).includes(term))list.push(world);
    }
    return {wins,perfect,list};
  },[worlds,progress,open,mode,query]);
  const world=list.includes(selected)?selected:list[0];
  if(!worlds.length)return null;
  return <details className="hunt-board sc-board" data-hunt-board onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary>{fr?'Traques · Boss de quartier':'Hunts · District bosses'} <b>{wins}/{worlds.length}</b></summary>
    {open&&<>
      <div className="sc-search">
        <input type="search" aria-label={fr?'Rechercher un univers':'Search worlds'} placeholder={fr?'Univers…':'World…'} value={query} onChange={e=>search(e.target.value)}/>
        <select aria-label={fr?'Quartier de la traque':'Hunt district'} data-hunt-world value={world||''} onChange={e=>select(e.target.value)}>
          {list.map(w=><option key={w} value={w}>{huntRecord(progress,w)?'★ ':''}{w}</option>)}
        </select>
        <select aria-label={fr?'Filtrer les traques':'Filter hunts'} value={mode} onChange={e=>filter(e.target.value)}>
          <option value="all">{fr?'Toutes':'All'}</option>
          <option value="todo">{fr?'À vaincre':'Undefeated'}</option>
          <option value="won">{fr?'Compagnons':'Companions'}</option>
          <option value="improve">{fr?'Victoires à améliorer':'Improve rank'} · {wins-perfect}</option>
          <option value="perfect">{fr?'Rang S':'S rank'} · {perfect}</option>
        </select>
      </div>
      {world?<HuntDossier key={world} {...{world,worlds,progress,update,fr,lang,launch,deployment}}/>:
        <p role="status">{fr?'Aucun quartier pour ce filtre.':'No districts match.'}</p>}
    </>}
  </details>;
}
