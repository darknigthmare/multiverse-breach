import React,{useEffect,useMemo,useRef,useState} from 'react';
import { counterOutfit } from '../game/mosaicCounter.js';
import { paintSanctum, sanctumBase } from '../game/mosaicSanctumArt.js';
import {
  enterSanctum, sanctumFor, sanctumLimit, sanctumRecord, sanctumStep, sanctumSteps, sanctumStrike, sanctumThreat
} from '../game/mosaicSanctum.js';
import './MosaicCounter.css';
import './MosaicDescent.css';

const keys={arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R',w:'U',z:'U',s:'D',a:'L',q:'L',d:'R',e:'E',g:'G',f:'F',backspace:'undo',r:'reset'};
const arrows=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];

export default function MosaicSanctum({room,id,progress,lang,practice=false,sessionPaused=false,onDismiss,onCommand,onTone}){
  const dialog=useRef(null),canvas=useRef(null),base=useRef(null);
  const plan=sanctumFor(room);
  const {best,camp:checkpoint}=useMemo(()=>sanctumRecord(progress,id,room),[progress,id,room]);
  const [history,setHistory]=useState(()=>checkpoint || [{state:enterSanctum(plan)}]);
  const [paused,setPaused]=useState(false),[claimed,setClaimed]=useState(false);
  const [declined,setDeclined]=useState(false);
  const s=history.at(-1).state;
  const won=!s.boss,lost=!won && (!s.life || s.turn>=sanctumLimit);
  const frozen=paused||sessionPaused;
  const fr=lang==='fr',i=fr?0:1,t=(a,b)=>fr?a:b;
  const {hit,phase,name,damage,key:pattern}=sanctumThreat(plan,s);
  const strike=sanctumStrike(plan,s);
  const shield=phase===1;
  const next=shield && s.first>=0?plan.site.nodes[s.first].next:-1;
  const worn=progress.cityOutfit?.crest===id && !!best;
  useEffect(()=>{
    const floor=document.createElement('canvas');
    floor.width=832;floor.height=576;
    sanctumBase(floor.getContext('2d'),plan);
    base.current=floor;
    return ()=>{floor.width=0;base.current=null;};
  },[plan]);
  useEffect(()=>{
    paintSanctum(canvas.current.getContext('2d'),plan,s,base.current,counterOutfit(progress));
  },[plan,s,progress]);
  useEffect(()=>{
    if(sessionPaused)return;
    const node=dialog.current;
    const stop=()=>setPaused(true);
    function hide(){if(document.hidden)stop();}
    node.showModal();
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
    node.querySelector(frozen?'[data-sanctum-pause]':won?(claimed?'[data-sanctum-done]':'[data-sanctum-claim]'):
      lost?'[data-sanctum-undo]':'[data-sanctum-action=G]')?.focus({preventScroll:true});
  },[frozen,won,lost,claimed]);
  useEffect(()=>{
    const node=dialog.current;
    if(node.open && !frozen && (!node.contains(document.activeElement)||document.activeElement?.disabled)){
      node.querySelector('[data-sanctum-action=G], [data-sanctum-claim], [data-sanctum-undo]:enabled')?.focus({preventScroll:true});
    }
  },[s.turn,frozen]);
  function submit(camp){
    if(sessionPaused || document.hidden || !s.turn || lost || won===camp || claimed)return;
    const proof={world:room.world,moves:history.slice(1).map(h=>h.key).join('')};
    if(!onCommand({type:camp?'campSanctum':'sealSanctum',proof})){setDeclined(true);return;}
    onTone?.('confirm');
    if(camp)onDismiss();else setClaimed(true);
  }
  function move(key){
    if(frozen || document.hidden || claimed)return;
    setDeclined(false);
    if(key==='undo'){if(s.turn)setHistory(history.slice(0,-1));return;}
    if(key==='reset'){setHistory([{state:enterSanctum(plan)}]);return;}
    if(won && key==='E'){submit(false);return;}
    const state=sanctumStep(plan,s,key);
    if(state===s)return;
    if(state.first!==s.first || state.second!==s.second || !state.boss)onTone?.('confirm');
    setHistory([...history,{state,key}]);
  }
  function back(){
    if(sessionPaused)return;
    if(!s.turn || lost || claimed)onDismiss();
    else setPaused(v=>!v);
  }
  function keydown(event){
    if(event.altKey || event.ctrlKey || event.metaKey)return;
    const key=event.key.toLowerCase();
    if(!keys[key] && key!=='escape' && key!=='p')return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat || sessionPaused)return;
    if(key==='escape')back();
    else if(key==='p')setPaused(v=>!v);
    else move(keys[key]);
  }
  function tap(event){
    const r=event.currentTarget.getBoundingClientRect();
    const x=Math.floor(13*(event.clientX-r.left)/r.width)-s.at%13;
    const y=Math.floor(9*(event.clientY-r.top)/r.height)-Math.floor(s.at/13);
    if(!x && !y)move('E');
    if(Math.abs(x)+Math.abs(y)===1)move(x?(x<0?'L':'R'):y<0?'U':'D');
  }
  return <dialog ref={dialog} className="mb-counter mb-depth mb-sanctum" data-counter="fight"
    data-sanctum={phase} data-sanctum-turn={s.turn} aria-labelledby="sanctum-title"
    onKeyDown={keydown} onCancel={e=>{e.preventDefault();back();}}>
    <header>
      <div><small>{room.world} · {practice?t('Essai','Practice'):t('Sanctuaire','Sanctum')}</small>
        <h2 id="sanctum-title">{plan.boss[i]} · {s.boss}/{plan.health}</h2></div>
      <button type="button" data-sanctum-pause onClick={()=>setPaused(v=>!v)}>{paused?t('Reprendre','Resume'):'Pause'}</button>
      <button type="button" data-sanctum-back onClick={frozen?onDismiss:back}>{frozen?t('Quitter','Quit'):t('Retour','Back')}</button>
    </header>
    <div className="mc-content">
      <div className="mc-portrait" hidden={frozen}>
        <canvas ref={canvas} width="832" height="576" onClick={tap} aria-label={plan.site.title[i]}/>
      </div>
      <section>
        <div className="md-stats"><span>{t('Tour','Turn')} {s.turn}/{sanctumLimit}</span>
          <span>{s.life}/12 {t('PV','HP')} · ◆ {s.energy}/3</span><span>Phase {phase}/3</span></div>
        {frozen?<div className="ms-break">
          <strong>{t('En pause','Paused')} · {plan.site.title[i]}</strong>
          {!!s.turn && !lost && !won && <button type="button" className="mc-primary" data-sanctum-camp onClick={()=>submit(true)}>
            {t('Mémoriser et sortir','Save and exit')}</button>}
          <p>{t('Quitter sans mémoriser conserve le point de reprise précédent.','Quitting without saving keeps the previous checkpoint.')}</p>
          {practice && <small>{t('Essai limité à cette page.','Practice lasts for this page only.')}</small>}
        </div>:won?<>
          <strong>{t('Sanctuaire libéré','Sanctum cleared')} · {plan.site.title[i]}</strong>
          <small>{t('Diadème','Diadem')} · {plan.boss[i]}</small>
          {claimed?<button type="button" className="mc-primary" data-sanctum-done onClick={onDismiss}>{t('Terminer','Finish')}</button>:
            <button type="button" className="mc-primary" data-sanctum-claim onClick={()=>submit(false)}>
              {t('Valider et équiper','Claim and equip')} · E</button>}
        </>:lost?<strong>{s.life?t('Le sanctuaire se referme.','The sanctum closes.'):t('Éclaireur à terre.','Scout down.')}</strong>:<>
          <output aria-live="polite">
            {!!s.damage && <strong>−{s.damage} {t('PV','HP')} · </strong>}
            {name[i]} {pattern!=='S' && t('· hachures −','· stripes −')}{pattern!=='S' && damage}
            {hit[s.at] && <strong> · {t('En danger','In danger')}</strong>}
          </output>
          {shield?<>
            <p>{t('Active deux sceaux. La liaison dorée donne +2 ◆.','Bind two seals. The gold link grants +2 ◆.')}</p>
            <div className="md-runes">{plan.site.nodes.map((node,k)=>
              <div key={k} data-active={s.at===plan.stones[k]} data-next={k===next} data-used={k===s.first}>
                <span>{k===next?'→ ':''}{k+1} · {node.label[i]}</span><b>{k===s.first?'✓':'+3 '+t('PV','HP')}</b>
              </div>)}</div>
          </>:<>
            <b>{t('Vise depuis la colonne dorée','Fire from the gold column')} · {plan.site.nodes[s.weak].label[i]}</b>
            <p>{t('Chaque impact déplace la cible. F frappe de partout et coupe le tir.','Every hit shifts the target. F interrupts from any tile.')}</p>
          </>}
          <div className="mc-controls">{arrows.map(([key,glyph,a,b])=>{
            const p=s.at+sanctumSteps[key],danger=!!hit[p];
            return <button type="button" key={key} data-sanctum-action={key} data-risk={danger}
              disabled={!plan.floor[p]} aria-label={t(a,b)+(danger?' −'+damage:'')} onClick={()=>move(key)}>
              {glyph}{danger && <small>−{damage}</small>}</button>;
          })}</div>
          <button type="button" className="mc-primary" data-sanctum-action="E" disabled={!strike} onClick={()=>move('E')}>
            E · {shield?t('Activer','Bind')+(strike?' '+(strike.stone+1):''):t('Tirer −5','Shoot −5')}
            {strike && hit[s.at] && (shield || s.boss>5) && ' · −'+damage+t(' PV',' HP')}</button>
          <div className="mc-actions">
            <button type="button" data-sanctum-action="G" onClick={()=>move('G')}>G · {t('Parer','Guard')}{hit[s.at] && s.energy<3?' +1 ◆':''}</button>
            <button type="button" data-sanctum-action="F" disabled={shield||s.energy<2} onClick={()=>move('F')}>
              F · {t('Percer','Break')} −7 · 2 ◆</button>
          </div>
        </>}
        {!won && !frozen && <div className="mc-actions">
          <button type="button" disabled={!s.turn} data-sanctum-undo onClick={()=>move('undo')}>{t('Annuler','Undo')}</button>
          <button type="button" data-sanctum-reset onClick={()=>move('reset')}>{t('Rejouer','Retry')}</button>
        </div>}
        {best && !frozen && <button type="button" data-sanctum-wear onClick={()=>onCommand({type:'wearCrest'})}>
          {worn?t('Retirer le diadème','Remove diadem'):t('Porter le diadème','Wear diadem')} · ★ {best}</button>}
        {declined && <strong role="alert">{t('Validation impossible. Reviens à la porte.','Cannot save. Revisit the door.')}</strong>}
      </section>
    </div>
  </dialog>;
}
