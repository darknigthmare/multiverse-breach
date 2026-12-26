import React,{useEffect,useRef,useState} from 'react';
import { counterOutfit } from '../game/mosaicCounter.js';
import { paintWorksite, worksiteBase } from '../game/mosaicWorksiteArt.js';
import { enterWorksite, worksiteRecord, worksitePlan, worksiteStep } from '../game/mosaicWorksites.js';
import './MosaicCounter.css';
import './MosaicWorksite.css';

const keys={arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R',w:'U',z:'U',s:'D',a:'L',q:'L',d:'R',backspace:'undo',r:'reset'};
const arrows=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];
const hints={
  beam:['Tourne les miroirs pour relier la flèche verte au losange doré. Un numéro retourne un miroir.',
    'Turn the mirrors to connect the green arrow to the gold diamond. Each number flips one mirror.'],
  current:['Chaque touche inverse sa lampe et ses voisines reliées. Allume les losanges et éteins les cases barrées. Le signe ✓ valide une lampe.',
    'Each key flips one lamp and all its wired neighbours. Light the diamonds and switch off the slashes. ✓ marks a match.'],
  cargo:['Pousse les caisses sur les losanges dorés. Tu ne peux ni tirer une caisse ni pousser deux caisses à la fois.',
    'Push the crates onto the gold diamonds. You cannot pull a crate or push two at once.'],
  glide:['Le chariot glisse jusqu’au mur. Arrête-toi sur chaque numéro dans l’ordre. Le simple passage ne compte pas.',
    'The cart slides until it hits a wall. Stop at each number in order. Rolling past a number does not count.']
};
function Board({room,plan,state,progress,act}){
  const canvas=useRef(null),base=useRef(null);
  useEffect(()=>{
    const floor=document.createElement('canvas'),out=canvas.current;
    out.width=floor.width=832;out.height=floor.height=576;
    worksiteBase(floor.getContext('2d'),room,plan);
    base.current=floor;
    return ()=>{floor.width=0;out.width=0;base.current=null;};
  },[room,plan]);
  useEffect(()=>{
    paintWorksite(canvas.current.getContext('2d'),plan,state,base.current,counterOutfit(progress));
  },[plan,state,progress]);
  function tap(e){
    const r=canvas.current.getBoundingClientRect();
    const x=(e.clientX-r.left)*13/r.width-2.5;
    const y=(e.clientY-r.top)*9/r.height-1.5;
    if(plan.nodes){
      const k=plan.nodes.findIndex(p=>Math.abs(p%9-x)<.61 && Math.abs(Math.floor(p/9)-y)<.7);
      if(k>=0)act(String(k+1));
    }else{
      const dx=x-state.at%9,dy=y-Math.floor(state.at/9);
      if(Math.max(Math.abs(dx),Math.abs(dy))>.5)act(Math.abs(dx)>Math.abs(dy)?dx<0?'L':'R':dy<0?'U':'D');
    }
  }
  return <canvas ref={canvas} width="832" height="576" onClick={tap} aria-hidden="true"/>;
}

export default function MosaicWorksite({room,site,id,progress,lang,practice=false,sessionPaused=false,onDismiss,onCommand,onTone}){
  const dialog=useRef(null);
  const [expert,setExpert]=useState(false),[paused,setPaused]=useState(false);
  const [claimed,setClaimed]=useState(false),[denied,setDenied]=useState(false);
  const plan=worksitePlan(site,expert),record=worksiteRecord(progress,id,room,site.wing);
  const [history,setHistory]=useState(()=>[{state:enterWorksite(plan)}]);
  const s=history.at(-1).state;
  const frozen=paused||sessionPaused,finished=s.won||s.turn>=plan.limit;
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const slot=progress.cityOutfit?.brooch;
  const worn=slot?.id===id && slot.wing===site.wing;
  const control=plan.nodes?'[data-worksite-move="1"]':'[data-worksite-move]:enabled';
  const command=type=>({type,world:room.world,door:site.id});
  useEffect(()=>{
    if(sessionPaused)return;
    const node=dialog.current;
    node.showModal();
    const stop=()=>setPaused(true);
    function hide(){if(document.hidden)stop();}
    window.addEventListener('blur',stop);
    document.addEventListener('visibilitychange',hide);
    return ()=>{
      node.close();window.removeEventListener('blur',stop);
      document.removeEventListener('visibilitychange',hide);
    };
  },[sessionPaused]);
  useEffect(()=>{
    const node=dialog.current;
    node.scrollTop=0;
    node.querySelector(frozen?'[data-worksite-pause]':s.won?(claimed?'[data-worksite-done]':'[data-worksite-claim]'):
      finished?'[data-worksite-undo]':control)?.focus({preventScroll:true});
  },[frozen,s.won,claimed,finished,control,expert]);
  useEffect(()=>{
    const node=dialog.current;
    if(node.open && !frozen && !finished && (!node.contains(document.activeElement)||document.activeElement?.disabled)){
      node.querySelector(control)?.focus({preventScroll:true});
    }
  },[s.turn,frozen,finished,control]);

  function begin(next){
    if(frozen || next && !record.normal)return;
    setExpert(next);setClaimed(false);setDenied(false);
    setHistory([{state:enterWorksite(worksitePlan(site,next))}]);
  }
  function claim(){
    if(!s.won || frozen || claimed || document.hidden)return;
    if(!onCommand({...command('finishWorksite'),expert,moves:history.slice(1).map(h=>h.key).join('')})){
      setDenied(true);return;
    }
    setClaimed(true);onTone?.('confirm');
  }
  function act(key){
    if(frozen || document.hidden)return;
    if(key==='reset'){begin(expert);return;}
    if(claimed)return;
    if(key==='undo'){if(s.turn)setHistory(history.slice(0,-1));return;}
    if(finished){if(key==='E')claim();return;}
    const state=worksiteStep(plan,s,key);
    if(state===s)return;
    if(state.won || state.delivered>s.delivered)onTone?.('confirm');
    setHistory([...history,{state,key}]);
  }
  function back(){
    if(sessionPaused)return;
    if(paused)setPaused(false);
    else onDismiss();
  }
  function keydown(event){
    if(event.altKey || event.ctrlKey || event.metaKey)return;
    const key=event.key.toLowerCase();
    const step=/^[1-9]$/.test(key)?key:key==='e'?'E':keys[key];
    if(!step && key!=='escape' && key!=='p')return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat || sessionPaused)return;
    if(key==='escape')back();
    else if(key==='p')setPaused(v=>!v);
    else act(step);
  }
  const done=plan.links?plan.nodes.filter((_,k)=>!((s.bits^plan.goal)&(1<<k))).length:
    s.boxes?s.boxes.filter(p=>plan.goals.includes(p)).length:s.delivered;
  return <dialog ref={dialog} className="mb-counter mb-worksite" data-counter="fight" data-worksite={site.kind}
    data-worksite-turn={s.turn} aria-labelledby="worksite-title" onKeyDown={keydown} onCancel={e=>{e.preventDefault();back();}}>
    <header>
      <div><small>{room.world} · {practice?t('Essai','Practice'):t('Enseigne','Sign')} {site.wing+1}</small>
        <h2 id="worksite-title">{site.name[i]}</h2></div>
      <button type="button" data-worksite-pause onClick={()=>setPaused(v=>!v)}>{paused?t('Reprendre','Resume'):'Pause'}</button>
      <button type="button" data-worksite-leave onClick={back}>{t('Retour','Back')}</button>
    </header>
    <div className="mc-content" hidden={frozen}>
      <div className="mc-portrait"><Board room={room} plan={plan} state={s} progress={progress} act={act}/></div>
      <section>
        <div className="mw-locations"><b>{site.location[i]}</b><span>→ {site.destination[i]}</span></div>
        <div className="mc-actions">
          <button type="button" data-worksite-rank="0" aria-pressed={!expert} onClick={()=>{if(expert)begin(false);}}>
            {t('Service','Shift')} {record.normal?'★ '+record.normal:''}</button>
          <button type="button" data-worksite-rank="1" disabled={!record.normal} aria-pressed={expert} onClick={()=>{if(!expert)begin(true);}}>
            {t('Maîtrise','Master')} {record.master?'★ '+record.master:!record.normal?'◇':''}</button>
        </div>
        <div className="mc-heading" aria-live="polite">
          <b>{t('Coups','Moves')} {s.turn}/{plan.limit}</b>
          {site.kind!=='beam' && <strong>{done}/{plan.goals?.length || 9} ✓</strong>}
        </div>
        {s.won?<>
          <strong>{site.article[i]}</strong>
          <p>{site.caption[i]}</p>
          {!claimed?<button type="button" data-worksite-claim className="mc-primary" onClick={claim}>
            {expert?t('Recevoir la broche','Claim pin'):t('Valider le service','Confirm shift')} · E</button>:<>
            <small>{expert?t('Broche obtenue','Pin earned'):t('Défi de maîtrise disponible','Master challenge available')}</small>
            {!expert && <button type="button" data-worksite-next onClick={()=>begin(true)}>{t('Jouer la maîtrise','Play master challenge')}</button>}
            <button type="button" className="mc-primary" data-worksite-done onClick={onDismiss}>{t('Terminer','Finish')}</button>
          </>}
        </>:finished?<strong>{t('Limite atteinte. Annule ou recommence.','Move limit reached. Undo or retry.')}</strong>:<>
          <p>{hints[site.kind][i]}</p>
          {plan.nodes?<div className="mw-switches">
            {plan.nodes.map((p,k)=><button type="button" data-worksite-move={k+1} key={p}
              data-match={plan.links?!((s.bits^plan.goal)&(1<<k)):undefined} onClick={()=>act(String(k+1))}>
              {k+1} · {plan.links?(s.bits&(1<<k)?'●':'○'):(s.bits&(1<<k)?'╲':'╱')}
            </button>)}
          </div>:<div className="mc-controls">{arrows.map(([key,glyph,a,b])=>
            <button type="button" key={key} data-worksite-move={key} disabled={worksiteStep(plan,s,key)===s}
              aria-label={t(a,b)} onClick={()=>act(key)}>{glyph}</button>)}</div>}
        </>}
        {!s.won && <div className="mc-actions">
          <button type="button" disabled={!s.turn} data-worksite-undo onClick={()=>act('undo')}>{t('Annuler','Undo')}</button>
          <button type="button" data-worksite-reset onClick={()=>begin(expert)}>{t('Rejouer','Retry')} · R</button>
        </div>}
        {!!record.master && <button type="button" data-worksite-wear aria-pressed={worn}
          onClick={()=>onCommand(command('wearBrooch'))}>
          {worn?t('Retirer la broche','Remove pin'):t('Porter la broche','Wear pin')} · {site.wing+1}</button>}
        {denied && <strong role="alert">{t('Validation impossible. Reviens à la porte.','Cannot save. Revisit the door.')}</strong>}
      </section>
    </div>
    {frozen && <p className="mw-paused">{t('En pause','Paused')} · P</p>}
  </dialog>;
}
