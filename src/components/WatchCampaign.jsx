import React, { useEffect, useMemo, useRef, useState } from 'react';
import { guildDrills, watchTechniques } from '../game/watchGuild.js';
import { watchWaves, watchMastery, beginWatchTrial, watchPlan, watchLedger, watchEquipment, transactWatch, watchRoutes, beginWatch, watchForecast, watchStep, watchActions } from '../game/watchCampaign.js';
import { describe } from '../game/rpgTerrainText.js';
import { paintWatch, drawWatchBase } from '../game/watchMap.js';
import { counterOutfit, guildFor } from '../game/mosaicCounter.js';
import './WatchCampaign.css';

const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const paintAction=[
  ['Avancer','Advance','4 cases · +25 ◆','4 steps · +25 ◆'],
  ['Parer','Guard','2 cases · −9 dégâts · +20 ◆','2 steps · block 9 · +20 ◆'],
  ['Réparer','Repair','+10 PV · +15 ◆','+10 HP · +15 ◆'],
  ['Percer','Burst','8 cases · protégé · −60 ◆','8 steps · safe · −60 ◆']
];
function Chart({plan,state,progress,selected}){
  const ref=useRef(null),map=useRef(null);
  useEffect(()=>{
    const canvas=document.createElement('canvas');
    canvas.width=960;canvas.height=600;map.current=canvas;
    drawWatchBase(canvas.getContext('2d'),plan.world);
    return ()=>{canvas.width=0;map.current=null;};
  },[plan]);
  useEffect(()=>{
    paintWatch(ref.current.getContext('2d'),map.current,plan,state,selected,counterOutfit(progress.mosaicCharacterMissions));
  },[plan,state,selected,progress]);
  return <canvas aria-label={plan.world} width="960" height="600" ref={ref}/>;
}

function Academy({plan,i,book,ranks,active,start,onCommand}){
  const t=(fr,en)=>i?en:fr;
  return <>
    <b>{guildFor(plan.room,i?'en':'fr').name} · {t('Épreuves de guilde','Guild trials')}</b>
    <small>{book.done<2?t('Termine les deux routes et achète le module à entraîner.', 'Finish both routes and buy the module you wish to train.'):
      t('À chaque étape, remplis le contrat et rejoins la sortie en sept tours. Le module de base est fourni.',
        'Complete the task and reach the exit within seven turns on each leg. Standard module supplied.')}</small>
    <small>{t('Une victoire ajoute un ordre D en mission. Change librement de technique à l’atelier.',
      'Victory unlocks a D order in missions. Switch techniques freely at the workshop.')}</small>
    {plan.gear.map((g,slot)=>{
      const rank=ranks[slot],owned=book.owned.includes(slot),canPlay=book.done===2 && owned;
      return <section className="wc-module" key={slot} data-watch-module={slot}>
        <div className="wc-row">
          <div><strong>{g.names[i]}</strong>
            <small>{g.effects[i]}{rank && ' · ★ '+rank.best+t(' tours',' turns')}</small></div>
          {owned && <button type="button" aria-pressed={active===slot} data-watch-wear={slot}
            onClick={()=>onCommand({type:'equip',slot})}>
            {active===slot?t('Retirer','Remove'):t('Équiper','Equip')}
          </button>}
        </div>
        <button type="button" data-watch-trial={slot} disabled={!canPlay} onClick={()=>start(slot,true)}>
          {canPlay ? rank?t('Battre le record','Beat record'):t('Lancer l’épreuve','Start trial'):
            book.done<2?t('Deux routes requises','Two routes required'):t('Acheter ce module en boutique','Buy this module in the shop')}
          {guildDrills(plan,slot).map((part,j)=><small key={part.kind}>{j+1} · {part.label[i]}</small>)}
        </button>
        <div className="wc-actions">
          {watchTechniques(plan,slot).map((tech,j)=>
            <button type="button" key={tech.key} data-watch-choice={j} aria-pressed={rank?.choice===j}
              disabled={!rank} onClick={()=>onCommand({type:'tune',slot,choice:j})}>
              <small>{rank?.choice===j?'✓ ':''}{j?t('Module','Module'):t('Guilde','Guild')}</small>
              {tech.names[i]}<small>{tech.effects[i]}</small>
            </button>)}
        </div>
      </section>;
    })}
  </>;
}

function Sortie({plan,lang,progress,worlds,onCommand,onLeave,onRun,standalone,academy,setAcademy}){
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const {world,site}=plan;
  const equipped=watchEquipment(progress,worlds);
  const [history,setHistory]=useState([]),[paused,setPaused]=useState(false);
  const [selected,select]=useState(null),[claimed,setClaimed]=useState(false);
  const s=history.at(-1)?.state;
  const f=s && watchForecast(plan,s,selected);
  const won=s?.leg===2,needs=f && s.bound.length<2;
  const book=watchLedger(progress,world);
  const ranks=watchMastery(progress,plan,book);
  const trial=!!s?.drills,drill=s?.drills?.[s.leg];
  const gear=trial?plan.gear[s.route]:equipped;
  const active=equipped && progress.watchModule.world===world?progress.watchModule.slot:null;
  const entry=useRef(null);
  const {room,incident}=plan;
  const hasRun=!!s,awaitingOrder=!!f;
  useEffect(()=>onRun(hasRun),[hasRun,onRun]);
  useEffect(()=>{
    const stop=()=>{if(hasRun)setPaused(true);};
    const hide=()=>{if(document.hidden)stop();};
    window.addEventListener('blur',stop);
    document.addEventListener('visibilitychange',hide);
    return ()=>{window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',hide);};
  },[hasRun]);
  useEffect(()=>{
    const el=entry.current;
    el.closest('dialog').scrollTop=0;
    el.querySelector(paused?'[data-watch-pause]':!hasRun?'[data-watch-route], [data-watch-academy][aria-pressed=true]':awaitingOrder?'[data-watch-marker]:enabled, [data-watch-order]:enabled':
      won && !claimed?'[data-watch-claim]':'[data-watch-home]')?.focus({preventScroll:true});
  },[hasRun,paused,won,claimed,s?.leg,awaitingOrder]);
  useEffect(()=>{
    const node=entry.current;
    if(awaitingOrder && !paused && (!node.contains(document.activeElement) || document.activeElement?.disabled)){
      node.querySelector('[data-watch-marker]:enabled, [data-watch-order]:enabled')?.focus({preventScroll:true});
    }
  },[s?.turn,awaitingOrder,paused]);
  function start(route,isTrial=false){
    setHistory([{state:isTrial?beginWatchTrial(plan,route):beginWatch(plan,route,equipped)}]);select(null);setClaimed(false);
  }
  function home(){setHistory([]);select(null);setClaimed(false);setPaused(false);}
  function undo(){
    if(history.length<2 || claimed || paused)return;
    const previous=history.at(-1);
    setHistory(history.slice(0,-1));select(previous.order[1]);
  }
  function play(action){
    if(!f || paused || document.hidden)return;
    const next=watchStep(plan,s,action,selected);
    if(next===s)return;
    setHistory([...history,{state:next,order:[action,selected]}]);select(null);
  }
  function claim(){
    if(!won||claimed)return;
    const orders=history.slice(1).map(h=>h.order);
    if(onCommand(trial?{type:'qualify',slot:s.route,orders}:{type:'finish',route:s.route,orders}))setClaimed(true);
  }
  function keys(e){
    if(e.ctrlKey||e.altKey||e.metaKey||!s)return;
    const key=e.key.toLowerCase();
    if(!['1','2','3','a','z','e','r','d','p','backspace'].includes(key))return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    if(key==='p'){setPaused(v=>!v);return;}
    if(paused)return;
    if(key==='backspace')undo();
    else if(needs && Number(key)>0 && !s.bound.includes(+key-1))select(+key-1);
    else if(key==='d')play('skill');
    else if('azer'.includes(key))play(watchActions['azer'.indexOf(key)]);
  }
  const actionText=(key,j)=>{
    if(key==='brace' && s.gear==='ward')return t('2 cases · −11 dégâts · +20 ◆','2 steps · block 11 · +20 ◆');
    if(key==='mend' && s.gear==='repair')return t('+14 PV · +15 ◆','+14 HP · +15 ◆');
    if(key==='burst' && s.gear==='lens')return t('10 cases · protégé · −60 ◆','10 steps · safe · −60 ◆');
    return paintAction[j][i+2];
  };
  return <div ref={entry} onKeyDown={keys}>
    <div className="wc-row">
      <div><small>{world} / {trial?t('Épreuve de guilde','Guild trial'):s?watchRoutes[s.route][i]:t('Briefing','Briefing')}</small>
        <h2>{plan.title[i]}</h2></div>
      {s && <button type="button" data-watch-pause onClick={()=>setPaused(v=>!v)}>{paused?t('Reprendre','Resume'):'Pause'}</button>}
      {(s||!standalone) && <button type="button" onClick={()=>s?home():onLeave()}>{s?t('Retour','Back'):t('Fermer','Close')}</button>}
    </div>
    {paused?<div className="wc-panel">{t('En pause · P pour reprendre','Paused · P to resume')}</div>:
      <div className="wc-grid">
        <div className="wc-map">
          <Chart plan={plan} state={s} progress={progress} selected={selected}/>
          {!s?<><p>{plan.intro[i]}</p><strong>{incident[i+2]}</strong></>:
            f && <>
              <div className="wc-track"><div style={{width:(100*s.step/f.target)+'%'}}/></div>
              <div className="wc-row">
                <b>{t('Étape','Leg')} {s.leg+1}/2 · {s.step}/{f.target}</b>
                <span>{t('Tour','Turn')} {s.local+1}/{trial?7:8}</span>
                <b>{s.hp}/{s.maxHp} {t('PV','HP')} · {s.charge} ◆</b>
              </div>
            </>}
          {gear && <small>{trial?t('Prêt de la guilde','Guild loan'):t('Équipé','Equipped')} · {gear.names[i]} · {gear.effects[i]}
            {gear.technique && ' · D '+gear.technique.names[i]}</small>}
          {f && drill && <div className="wc-task" aria-live="polite" data-watch-drill={drill.kind}>
            <strong>{s.marks===drill.target?'✓ ':''}{s.marks}/{drill.target} · {drill.label[i]}</strong>
            {drill.kind==='duel' && <small>{t('Reste','Remaining')} · {watchActions.map((a,j)=>s.used.includes(a)?'':'AZER'[j]).join(' ')}</small>}
            {s.step===f.target && <small>{t('Sortie atteinte. Termine le contrat sur place.','Exit reached. Finish the task here.')}</small>}
          </div>}
        </div>
        <div className="wc-panel">
          {!s && <div className="wc-actions">
            <button type="button" data-watch-base aria-pressed={!academy} onClick={()=>setAcademy(false)}>
              {t('Missions et boutique','Missions and shop')}
            </button>
            <button type="button" data-watch-academy aria-pressed={academy} onClick={()=>setAcademy(true)}>
              {t('Maîtrise','Mastery')} · {ranks.filter(Boolean).length}/2
            </button>
          </div>}
          {!s && academy?<Academy plan={plan} i={i} book={book} ranks={ranks} active={active} start={start} onCommand={onCommand}/>:!s?<>
            <b>{t('Deux étapes de huit tours. Choisis deux bornes par étape puis atteins la sortie.','Two eight-turn legs. Bind two markers per leg and reach the exit.')}</b>
            {watchRoutes.map((r,j)=><button type="button" key={j} className="wc-path" data-watch-route={j} onClick={()=>start(j)}>
              {r[i]} {book.best[j]>0 && ' ★ '+book.best[j]}
              <small>{j?plan.archive[i]:plan.places[1][i]}</small>
              <span>{j?t('Copie requise à chaque étape par liaison ou réparation.','Copy on each leg by linking or repairing.'):
                t('Parer pendant une onde avance le convoi d’une case de plus.','Guard through a wave to move one extra step.')}</span>
            </button>)}
            <div className="wc-row"><b>{guildFor(room,lang).name} · {t('Atelier','Shop')}</b><b>{book.coins} ◈</b></div>
            <small>{t('Chaque première issue rapporte 1 ◈. Un seul module actif dans la campagne.','Each new ending earns 1 ◈. Equip one module for the campaign.')}</small>
            {plan.gear.map((g,slot)=>{
              const owned=book.owned.includes(slot),worn=active===slot;
              return <button type="button" key={slot} data-watch-slot={slot} aria-pressed={worn} disabled={!owned&&!book.coins}
                onClick={()=>onCommand({type:owned?'equip':'buy',slot})}>
                {g.names[i]} · {worn?t('Retirer','Remove'):owned?t('Équiper','Equip'):t('Acheter · 1 ◈','Buy · 1 ◈')}
                <small>{g.effects[i]}{ranks[slot] && ' · ★ D '+watchTechniques(plan,slot)[ranks[slot].choice].names[i]}</small>
              </button>;
            })}
            {book.done===2 && book.owned.length>ranks.filter(Boolean).length &&
              <button type="button" data-watch-promote onClick={()=>setAcademy(true)}>
                {t('Améliorer un module en épreuve →','Upgrade a module in a trial →')}
              </button>}
          </>:f?<>
            <div aria-live="polite" className="wc-pulse" data-hit={f.risk>=100}>
              <b>{needs && selected===null?t('Avant borne','Before marker'):t('Onde','Wave')} · {f.risk>=100?t('jusqu’à −','up to −')+f.danger+t(' PV',' HP'):t('pas d’impact','no impact')}</b>
              <span>{t('Faille','Rift')} · {f.risk} / 100 {s.shield>0 && ' · ⬡ '+s.shield+'%'}</span>
              {s.log && <small>{t('Dernier ordre','Last order')} · +{s.log.gain} / −{s.log.damage} {t('PV','HP')}
                {s.log.wave && t(' · Onde',' · Wave')}{s.log.link && t(' · Liaison réussie',' · Linked')}</small>}
            </div>
            {s.bound.length===2 && s.local+1<(trial?7:8) &&
              <div className="wc-waves" aria-label={t('Ondes à venir','Upcoming waves')}>
                {watchWaves(plan,s).map(({turn,damage})=><span key={turn} data-wave={!!damage}>
                  T{turn} · {damage?'−'+damage:t('Calme','Clear')}
                </span>)}
              </div>}
            {!trial && s.route===1 && <strong>{s.copied?t('Copie validée','Copy secured'):t('Copie à faire · liaison ou réparation','Copy needed · link or repair')}</strong>}
            {needs && <>
              <small>{t('1–3 · Borne','1–3 · Marker')} {s.bound.length+1}/2 · {t('Liaison','Link')} {describe(site.link,!i).replace('Ennemis','Faille').replace('Foes','Rift')}</small>
              {site.nodes.map((n,k)=><button type="button" key={k} data-watch-marker={k} data-next={f.next===k}
                aria-pressed={selected===k} disabled={s.bound.includes(k)} onClick={()=>select(k)}>
                {f.next===k?'→ ':''}{k+1} · {n.label[i]} <span>{describe(n,!i).replace('Ennemis','Faille').replace('Foes','Rift')}{n.pressure?' · '+t('Faille','Rift')+' +'+n.pressure:''}</span>
              </button>)}
            </>}
            <small>{needs && selected===null?t('Sélectionne une borne avant de jouer','Choose a marker before acting'):t('A Z E R · Ordre et résultat prévu','A Z E R · Order and forecast')}</small>
            <div className="wc-actions">
              {(s.technique?[...watchActions,'skill']:watchActions).map((action,j)=>{
                const after=watchStep(plan,s,action,selected);
                return <button type="button" key={action} data-watch-order={action} disabled={after===s} onClick={()=>play(action)}>
                  {action==='skill'?<>D · {s.technique.names[i]} · {s.spent?t('Utilisé','Spent'):t('1 par étape','Once per leg')}
                    <small>{s.technique.effects[i]}</small></>:<>
                    {paintAction[j][i]} <span>{action==='mend' && after===s && s.cd>0?' · '+s.cd:''}</span>
                    <small>{actionText(action,j)}</small>
                  </>}
                  {after!==s && drill && after.leg===s.leg && after.marks!==s.marks &&
                    <span>{t('Contrat','Task')} → {after.marks}/{drill.target}</span>}
                  {after!==s && <strong>{after.leg>s.leg?'✓ ':''}{after.leg>s.leg?f.target:after.step}/{f.target} · {after.hp} {t('PV','HP')}</strong>}
                </button>;
              })}
            </div>
            <button type="button" data-watch-undo disabled={!s.turn} onClick={undo}>{t('Annuler le tour','Undo turn')}</button>
          </>:<>
            <h2>{won?trial?t('Épreuve réussie','Trial passed'):watchRoutes[s.route][i+2]:!s.hp?t('Éclaireur à terre','Scout down'):t('Le passage se referme','Passage closed')}</h2>
            <strong>{s.turn} {t('tours','turns')} · {s.hp} {t('PV','HP')}</strong>
            <p>{trial?gear.names[i]:s.route?plan.archive[i]:plan.places[1][i]}</p>
            {trial && claimed && <strong>{t('Technique disponible. Équipe le module en mission.', 'Technique unlocked. Equip the module on missions.')}</strong>}
            {won && !claimed && <button type="button" data-watch-claim onClick={claim}>
              {trial && !ranks[s.route]?t('Débloquer les techniques','Unlock techniques'):trial || book.best[s.route]?t('Valider le temps','Save time'):t('Sceller la route · +1 ◈','Seal route · +1 ◈')}</button>}
            {!won && <button type="button" data-watch-undo onClick={undo}>{t('Annuler le tour','Undo turn')}</button>}
            <button type="button" data-watch-home onClick={home}>{t('Retour à l’atelier','Return to shop')} · {book.coins} ◈</button>
          </>}
        </div>
      </div>}
  </div>;
}

export default function WatchCampaign({lang,worlds,progress={},update,initialWorld,standalone=false}){
  const dialog=useRef(null),[opened,setOpened]=useState(standalone),[query,search]=useState('');
  const [academy,setAcademy]=useState(false);
  const [selected,select]=useState(initialWorld),[filter,setFilter]=useState('all');
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const entries=useMemo(()=>worlds.filter(w=>watchPlan(w)).map(world=>{
    const plan=watchPlan(world);
    const pieces=plan.gear.flatMap((g,slot)=>[...g.names,...watchTechniques(plan,slot).flatMap(skill=>skill.names)]);
    return {world,plan,search:normalize([world,...plan.title,...plan.archive,...pieces].join(' '))};
  }),[worlds]);
  const hasEntries=entries.length>0;
  const records=useMemo(()=>entries.map(e=>{
    const book=watchLedger(progress,e.world);
    const trained=watchMastery(progress,e.plan,book).filter(Boolean).length;
    return {...book,trained};
  }),[entries,progress]);
  const owned=records.reduce((n,r)=>n+r.owned.length,0);
  const wins=records.reduce((n,r)=>n+r.done,0);
  const trained=records.reduce((n,r)=>n+r.trained,0);
  const term=normalize(query);
  const list=entries.filter((e,j)=>{
    const rec=records[j];
    if(!e.search.includes(term))return false;
    if(filter==='open')return rec.done!==2;
    if(filter==='shop')return rec.coins>0;
    if(filter==='trials')return rec.done===2 && rec.owned.length>rec.trained;
    if(filter==='trained')return rec.trained>0;
    return true;
  });
  const [playing,setPlaying]=useState(false),[revision,restart]=useState(0);
  const world=playing && worlds.includes(selected)?selected:list.find(d=>selected===d.world)?.world||list[0]?.world;
  const plan=watchPlan(world);
  const close=()=>{restart(v=>v+1);setPlaying(false);if(!standalone)setOpened(false);else{search('');setFilter('all');}};
  useEffect(()=>{
    if(!opened||!dialog.current)return;
    const el=dialog.current;
    el.showModal();
    return ()=>el.close();
  },[opened,hasEntries]);

  useEffect(()=>{
    if(world && world!==selected)select(world);
  },[world,selected]);
  function command(cmd){
    const value=transactWatch(progress,world,worlds,cmd);
    if(!value)return false;
    // Keep the shop on the district just completed, even after it leaves the filtered list.
    if((cmd.type==='buy' && filter==='shop') || (cmd.type==='qualify' && filter==='trials') ||
      (cmd.type==='finish' && filter==='open' && watchLedger(value,world).done===2)){
      setFilter('all');select(world);
    }
    update(old=>transactWatch(old,world,worlds,cmd)||old);
    return true;
  }
  if(!hasEntries)return null;
  return <>
    {!standalone && <button type="button" className="wc-open" data-watch-open onClick={()=>setOpened(true)}>
      <b>{t('Campagne RPG · Les Veilleurs','RPG campaign · The Watch')}</b>
      <span>{wins}/{entries.length*2} {t('routes','routes')} ›</span>
    </button>}
    {opened && <dialog ref={dialog} className="wc" data-watch="" aria-label={t('Les Veilleurs','The Watch')}
      onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}}}
      onCancel={e=>{e.preventDefault();close();}}>
      {!playing && <>
        <div className="wc-row">
          <div><small>A.R.C.A. / {t('Campagne RPG','RPG campaign')}</small>
          <h1>{t('Les Veilleurs','The Watch')}</h1></div>
          <b>{wins}/{entries.length*2} {t('routes','routes')} · {owned} {t('modules','modules')} · ★ {trained}/{entries.length*2}</b>
          {!standalone && <button type="button" data-watch-close onClick={close}>{t('Fermer','Close')}</button>}
        </div>
        <div className="wc-search">
          <input type="search" value={query} onChange={e=>search(e.target.value)}
            aria-label={t('Rechercher un quartier','Find district')} placeholder={t('Quartier, archive ou module','District, record or module')}/>
          <select aria-label={t('Filtre','Filter')} value={filter} onChange={e=>{setFilter(e.target.value);setAcademy(['trials','trained'].includes(e.target.value));}}>
            <option value="all">{t('Tous','All')}</option>
            <option value="open">{t('À terminer','Unfinished')}</option>
            <option value="shop">{t('Crédit en boutique','Shop credit')}</option>
            <option value="trials">{t('Épreuves disponibles','Open trials')}</option>
            <option value="trained">{t('Modules améliorés','Upgraded modules')}</option>
          </select>
          <select data-watch-world aria-label={t('Univers','World')} value={world||''} onChange={e=>select(e.target.value)}>
            {list.map(e=><option key={e.world} value={e.world}>{e.world}</option>)}
          </select>
        </div>
      </>}
      {plan?<Sortie key={world+'-'+revision} plan={plan} lang={lang} worlds={worlds} progress={progress} onCommand={command} onLeave={close}
        onRun={setPlaying} standalone={standalone} academy={academy} setAcademy={setAcademy}/>:<p>{t('Aucun quartier trouvé','No districts found')}</p>}
    </dialog>}
  </>;
}
