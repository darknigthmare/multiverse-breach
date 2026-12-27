import React,{useEffect,useMemo,useRef,useState} from 'react';
import { huntBrief,huntPlan,huntStage,huntRecord,huntLevels,huntEscortOrders,huntEnemy,toggleCompanion } from '../game/districtHunts.js';
import { approach, huntEcho, huntTactic } from '../game/districtHuntTactics.js';
import { drawHuntBeast } from '../game/huntArt.js';
import { paintDistrictBackdrop } from '../game/districtSkyline.js';
import './HuntBoard.css';

const fold=s=>s.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
function HuntPortrait({site,phase,label,tier}){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas.getContext('2d');
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf=0,last=0;
    function frame(ms){
      if(ms-last>40 || !ms){
        last=ms;
        ctx.drawImage(sky,0,0);
        drawHuntBeast(ctx,site,190,224,205,phase,ms*.06,0,false,tier,tier);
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
  },[site,phase,tier]);
  return <canvas ref={ref} width={380} height={248} aria-label={label}/>;
}

// The desk never launches a mission or writes a save. It rehearses the same
// motif and reverse echo as the live phase, even before a tier is unlocked.
function EchoPractice({plan,phase,fr}){
  const {site,tier,seed,distance}=plan;
  const [cursor,seek]=useState(0),[miss,warn]=useState(false);
  const first=(seed+distance[phase%distance.length]+phase)%3;
  const {order}=approach(site,first,phase,tier,[]);
  const echo=huntEcho(site,tier,order);
  const route=[...order,2,...echo];
  const done=cursor===route.length,choosing=cursor===order.length;
  const current=cursor<order.length?order:choosing?[2]:echo;
  const index=cursor<order.length?cursor:choosing?0:cursor-order.length-1;
  const title=done?(fr?'Deux sceaux au maximum · −36 % PV':'Up to two seals · −36% HP')
    :choosing?(fr?'Choisis Risque':'Choose Risk')
    :cursor<order.length?(fr?'Parade':'Parry'):(fr?'Écho':'Echo');
  function choose(n){
    if(done)return;
    warn(n!==route[cursor]);
    if(n===route[cursor])seek(cursor+1);
  }
  return <details className="hb-practice" onKeyDown={e=>{
    if(!e.currentTarget.open || e.altKey || e.ctrlKey || e.metaKey)return;
    const k=/^(?:Digit|Numpad)([1-3])$/.exec(e.code);
    if(k){
      e.preventDefault();e.stopPropagation();
      if(!e.repeat)choose(Number(k[1])-1);
    }
  }}>
    <summary>{fr?'Essayer Risque sans chrono':'Practice Risk without a timer'}</summary>
    <div role="status" data-echo-done={done}>
      <strong>{title}</strong>
      {!done&&current.map((n,j)=><b key={j} aria-current={index===j?'step':undefined}>{n+1}</b>)}
      {miss&&<em>{fr?'Réessaie le chiffre encadré.':'Try the boxed number again.'}</em>}
    </div>
    <div>
      {done?<button type="button" onClick={()=>seek(0)}>{fr?'Rejouer':'Replay'}</button>:
        [0,1,2].map(n=><button type="button" key={n} data-practice-key={n+1}
          onClick={()=>choose(n)}>{n+1}{n===2&&choosing?(fr?' · Risque':' · Risk'):''}</button>)}
    </div>
  </details>;
}

function HuntDossier({world,worlds,progress,update,fr,lang,launch,deployment,tier,escortFilter}){
  const [phase,setPhase]=useState(1);
  const [escort,setEscort]=useState(escortFilter);
  const unlocked=!tier || !!huntRecord(progress,world,tier-1);
  // A locked dossier previews the tactics, but only a real local clearance
  // can build its playable stage.
  const stage=useMemo(()=>huntStage(world,progress,unlocked?tier:0,escort),[world,progress,tier,unlocked,escort]);
  const plan={...huntPlan(stage),tier},i=fr?0:1,record=huntRecord(progress,world,tier);
  const access=deployment(stage);
  const form=huntEnemy(plan,phase,lang).bosses[0];
  const chosen=progress?.huntCompanion===world;
  const [goal,rule,impact]=huntBrief(plan,lang);
  return <div className="hb-dossier" style={{'--hunt':plan.site.color}}>
    <div className="hb-beast">
      <HuntPortrait site={plan.site} phase={phase} tier={tier} label={stage.displayName[lang]}/>
      <div>{[1,2,3].map(n=><button type="button" key={n} aria-pressed={phase===n} onClick={()=>setPhase(n)}>Phase {n}</button>)}</div>
      {tier>0 && <p className="hb-form" aria-live="polite">
        <b>{form.hp} {fr?'PV':'HP'} · {form.rpgAttacks.secondary.name}</b>
        {phase===1?(fr?'Parade de terrain':'Field parry'):phase===2?(fr?'Liaison inversée':'Reversed link'):
          (fr?'Spécial prêt dès la transformation':'Starts with special ready')}
      </p>}
    </div>
    <div className="hb-brief">
      <small>{plan.site.title[i]}</small>
      <h3>{plan.creature[i]} {record && <b>★ {record.grade}</b>}</h3>
      {tier>0 && unlocked && <label className="hb-escort">
        <input type="checkbox" data-hunt-escort checked={escort} onChange={e=>setEscort(e.target.checked)}/>
        <span><strong>{fr?'Escorte des archives':'Archive escort'}</strong>
          {record?.escort && <b> ✓ {record.escort==='manual'?(fr?'Manuelle':'Manual'):(fr?'Assistée':'Assisted')}</b>}
          <small>{escort?(fr?'Le boss garde 1 PV tant que l’ordre reste actif.':'The boss keeps 1 HP while your order is active.'):
            fr?'Facultatif · une mission par phase':'Optional · one order per phase'}</small>
          {escort && <small>{huntEscortOrders.map((o,k)=><span key={k} aria-current={k===phase-1?'step':undefined}>
            {k+1} · {o.label[i]} </span>)}</small>}
        </span>
      </label>}
      <p>{goal} {rule}</p>
      {tier>0 && <div className="hb-advice" data-hunt-tactic={plan.site.mode}>
        <strong>{huntLevels[tier][i]} · {tier} {fr?(tier===1?'sceau':'sceaux'):(tier===1?'seal':'seals')} · {phase+tier} {fr?'touches':'inputs'}</strong>
        <p>{fr?'Chaque sceau protège 25 % des PV. Frappe et Secours en brisent un. Risque en brise deux si tu réussis l’écho, sinon tu subis 50 % de dégâts de plus.':
          'Each seal protects 25% HP. Strike and Rally break one. Risk breaks two if you complete the echo. Failure means 50% more damage.'}</p>
        <p>{huntTactic(plan.site).advice[i]}</p>
        <EchoPractice key={tier+'-'+phase} plan={plan} phase={phase} fr={fr}/>
      </div>}
      <p><b>{fr?'Impact':'Hit'} · </b>{impact}</p>
      <p className="hb-site">{plan.site.nodes.map((n,k)=><span key={k}>{k+1} · {n.label[i]}</span>)}</p>
      <p className="hb-help">
        <span data-active={plan.crest}>{plan.crest?'◆':'◇'} {fr?'Diadème local · une erreur protégée':'Local crest · one miss covered'}</span>
        <span data-active={plan.mastery}>{plan.mastery?'◆':'◇'} {fr?'Maîtrise des Veilleurs · +1 s par signal':'Watch mastery · +1s per signal'}</span>
      </p>
      <p className="hb-prize">{[
        fr?'Victoire · Ouvre le vitrail du quartier dans Vitraux, sous Traques.':'Win · Open the district panel in Stained glass, below Hunts.',
        fr?'Victoire · Renforce les soutiens du vitrail.':'Win · Strengthen the support from the glass.',
        fr?'Victoire · Obtiens la finition dorée du vitrail.':'Win · Earn the gold finish for this panel.'
      ][tier]}</p>
      {!unlocked && <p className="hb-locked" role="status">{fr?'Gagne d’abord ici en difficulté ':'First win here on '}{huntLevels[tier-1][i]}.</p>}
      <div className="hb-actions">
        <button type="button" data-hunt-launch disabled={!unlocked||!access.allowed} onClick={()=>unlocked&&launch(stage)}>
          {fr?'Lancer la traque':'Start hunt'} ›
        </button>
        {huntRecord(progress,world) && <button type="button" data-hunt-wear aria-pressed={chosen}
          onClick={()=>update(p=>toggleCompanion(p,world,worlds))}>
          {chosen?(fr?'Renvoyer le compagnon':'Dismiss companion'):(fr?'Équiper dans la Cité':'Equip in the city')}</button>}
      </div>
      {!access.allowed&&<p role="status">{access.message?.[lang] || (fr?'Équipe indisponible':'Party unavailable')}</p>}
      <p className="hb-prize">{record?(fr?'Record de parades':'Best parry count')+' · '+record.blocks+' · ':''}
        {record?.time>0 && (fr?'Meilleur temps ':'Best time ')+(record.time/60).toFixed(1)+' s · '}
        {fr?'Ton compagnon indique le panorama inconnu le plus proche dans la Cité. Rang S · une parade par phase, sans erreur ni parade automatique.':
          'Your companion points to the closest undiscovered city lookout. Rank S requires a parry in every phase without a miss or auto-parry.'}</p>
    </div>
  </div>;
}

export default function HuntBoard({worlds,progress,update,lang,launch,deployment}){
  const [open,setOpen]=useState(false),[query,search]=useState(''),[mode,filter]=useState('all');
  const [selected,select]=useState(progress?.lastHunt);
  const [tier,setTier]=useState(()=>[1,2].includes(progress?.lastHuntTier)?progress.lastHuntTier:0);
  const fr=lang==='fr';
  const {wins,perfect,list,totals,escorts}=useMemo(()=>{
    const list=[],term=fold(query);
    const totals=[0,0,0];
    let perfect=0,escorts=0;
    for(const world of worlds){
      const records=huntLevels.map((_,n)=>huntRecord(progress,world,n));
      records.forEach((value,i)=>{if(value)totals[i]++;});
      const record=records[tier];
      if(record?.grade==='S')perfect++;
      if(record?.escort)escorts++;
      if(!open || (mode==='ready'&&(record || (tier>0&&!records[tier-1]))) || (mode==='won'&&!record) || (mode==='todo'&&record)
        || (mode==='escort'&&(!records[tier-1] || record?.escort)) || (mode==='escorted'&&!record?.escort)
        || (mode==='improve'&&(!record||record.grade==='S')) || (mode==='perfect'&&record?.grade!=='S'))continue;
      if(fold(world).includes(term))list.push(world);
    }
    return {wins:totals[tier],perfect,list,totals,escorts};
  },[worlds,progress,open,mode,query,tier]);
  const world=list.includes(selected)?selected:list[0];
  const escortFilter=mode==='escort'||mode==='escorted';
  if(!worlds.length)return null;
  return <details className="hunt-board sc-board" data-hunt-board onToggle={e=>{if(e.target===e.currentTarget)setOpen(e.currentTarget.open);}}>
    <summary>{fr?'Traques · Boss de quartier':'Hunts · District bosses'} <b>{totals[0]}/{worlds.length}</b></summary>
    {open&&<>
      <div className="hb-levels" role="group" aria-label={fr?'Difficulté de la traque':'Hunt difficulty'}>
        {huntLevels.map((names,i)=><button type="button" key={i} data-hunt-tier={i} aria-pressed={tier===i}
          onClick={()=>{setTier(i);filter('all');}}>
          {names[fr?0:1]}<small>{totals[i]}/{worlds.length}</small>
        </button>)}
      </div>
      <div className="sc-search">
        <input type="search" aria-label={fr?'Rechercher un univers':'Search worlds'} placeholder={fr?'Univers…':'World…'} value={query} onChange={e=>search(e.target.value)}/>
        <select aria-label={fr?'Quartier de la traque':'Hunt district'} data-hunt-world value={world||''} onChange={e=>select(e.target.value)}>
          {list.map(w=><option key={w} value={w}>{huntRecord(progress,w,tier)?'★ ':tier>0&&!huntRecord(progress,w,tier-1)?'◇ ':''}{w}</option>)}
        </select>
        <select aria-label={fr?'Filtrer les traques':'Filter hunts'} value={mode} onChange={e=>filter(e.target.value)}>
          <option value="all">{fr?'Toutes':'All'}</option>
          <option value="todo">{fr?'À vaincre':'Undefeated'}</option>
          <option value="ready">{fr?'Ouvertes à terminer':'Ready to clear'} · {(tier?totals[tier-1]:worlds.length)-wins}</option>
          <option value="won">{fr?'Victoires':'Cleared'}</option>
          <option value="improve">{fr?'Victoires à améliorer':'Improve rank'} · {wins-perfect}</option>
          {tier>0 && <option value="escort">{fr?'Escortes ouvertes à finir':'Open escorts to finish'} · {totals[tier-1]-escorts}</option>}
          {tier>0 && <option value="escorted">{fr?'Escortes réussies':'Completed escorts'} · {escorts}/{worlds.length}</option>}
          <option value="perfect">{fr?'Rang S':'S rank'} · {perfect}</option>
        </select>
      </div>
      {world?<HuntDossier key={world+tier+escortFilter} {...{tier,escortFilter,world,worlds,progress,update,fr,lang,launch,deployment}}/>:
        <p role="status">{fr?'Aucun quartier pour ce filtre.':'No districts match.'}</p>}
    </>}
  </details>;
}
