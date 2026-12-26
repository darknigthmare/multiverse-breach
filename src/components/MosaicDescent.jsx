import MosaicSanctum from './MosaicSanctum.jsx';
import { sanctumRecord } from '../game/mosaicSanctum.js';
import React, { useEffect, useRef, useState } from 'react';
import { counterOutfit } from '../game/mosaicCounter.js';
import { clearedDescent, descentFor, enterDescent, descentMove, nextRune, runeBonus, threat } from '../game/mosaicDescent.js';
import { descentFloor, paintDescent } from '../game/mosaicDescentArt.js';
import './MosaicCounter.css';
import './MosaicDescent.css';

const keys={arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R',w:'U',z:'U',s:'D',a:'L',q:'L',d:'R',e:'E',g:'G',f:'F',t:'W',' ':'W',backspace:'undo',r:'reset'};
const arrows=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];
function Board({plan,state,progress,tap}){
  const canvas=useRef(null),base=useRef(null);
  useEffect(()=>{
    if(state.level===2)return;
    const floor=document.createElement('canvas');
    floor.width=832;floor.height=576;
    descentFloor(floor.getContext('2d'),plan,state.level);
    base.current=floor;
  },[plan,state.level]);
  useEffect(()=>{
    paintDescent(canvas.current.getContext('2d'),plan,state,base.current,counterOutfit(progress));
  },[plan,state,progress]);
  return <canvas ref={canvas} width="832" height="576" onClick={tap} aria-hidden="true"/>;
}

export default function MosaicDescent(props){
  const [sanctum,setSanctum]=useState(false);
  return sanctum?<MosaicSanctum {...props}/>:<Annex {...props} onSanctum={()=>setSanctum(true)}/>;
}

function Annex({room,id,progress,lang,onSanctum,practice=false,sessionPaused=false,onDismiss,onCommand,onTone}){
  const dialog=useRef(null),plan=descentFor(room);
  const [history,setHistory]=useState(()=>[{state:enterDescent(plan)}]);
  const [paused,setPaused]=useState(false),[claimed,setClaimed]=useState(false);
  const [message,setMessage]=useState('');
  const fr=lang==='fr',i=fr?0:1,s=history.at(-1).state;
  const won=!s.boss,lost=!s.life,frozen=paused||sessionPaused;
  const best=clearedDescent(progress,id,room),worn=progress?.cityOutfit?.suit===id && !!best;
  const bonus=best && (claimed || !s.turn)?sanctumRecord(progress,id,room):null;
  const boss=s.level===2,floor=plan.floors[s.level],choice=s.level?s.second:s.first;
  const target=floor?.targets.indexOf(s.at);
  const onRune=target>=0 && choice<0 && !(s.level===1 && target===s.first);
  const atGate=floor?.exit===s.at;
  const hit=threat(plan,s),next=nextRune(plan,s);
  const name=plan.site.title[i];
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
    node.querySelector(frozen?'[data-depth-pause]':won?(claimed?'[data-depth-done]':'[data-depth-claim]'):lost?'[data-depth-undo]':
      boss?'[data-depth-action=E]':'[data-depth-action=U]')?.focus({preventScroll:true});
  },[frozen,boss,won,lost,claimed,s.level]);

  // A just-used button may become disabled (undo on turn one, spent
  // energy, bound rune). Keep the next key inside the modal without
  // moving focus away from a still-available touch or keyboard control.
  useEffect(()=>{
    const node=dialog.current;
    if(node.open && !frozen && (!node.contains(document.activeElement) || document.activeElement?.disabled)){
      node.querySelector('[data-depth-action=U], [data-depth-action=E]:enabled, [data-depth-claim], [data-depth-undo]:enabled')?.focus({preventScroll:true});
    }
  },[s.turn,frozen]);

  function leave(){
    if(frozen){setPaused(false);return;}
    onDismiss();
  }
  function claim(){
    if(!won||claimed||frozen)return;
    const proof={world:room.world,moves:history.slice(1).map(h=>h.key).join('')};
    if(onCommand({type:'clearDepths',proof})){
      setClaimed(true);onTone?.('confirm');
    }
  }
  function move(key){
    if(frozen||document.hidden||claimed)return;
    setMessage('');
    if(key==='undo'){if(s.turn)setHistory(history.slice(0,-1));return;}
    if(key==='reset'){setHistory([{state:enterDescent(plan)}]);return;}
    if(won && key==='E'){claim();return;}
    const state=descentMove(plan,s,key);
    if(state===s)return;
    if(state.life<s.life)setMessage('−'+(s.life-state.life)+(fr?' PV':' HP'));
    if(state.level!==s.level || state.first!==s.first || state.second!==s.second)onTone?.('confirm');
    setHistory([...history,{state,key}]);
  }
  function keydown(event){
    if(event.altKey || event.ctrlKey || event.metaKey)return;
    const key=event.key.toLowerCase();
    if(!keys[key] && key!=='escape' && key!=='p')return;
    if(key===' ' && event.target.tagName==='BUTTON')return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat || sessionPaused)return;
    if(key==='escape')leave();
    else if(key==='p')setPaused(v=>!v);
    else move(keys[key]);
  }
  function tap(event){
    if(boss)return;
    const r=event.currentTarget.getBoundingClientRect();
    const x=Math.floor(13*(event.clientX-r.left)/r.width)-s.at%13;
    const y=Math.floor(9*(event.clientY-r.top)/r.height)-Math.floor(s.at/13);
    if(!x && !y)move('E');
    if(Math.abs(x)+Math.abs(y)===1)move(x?(x<0?'L':'R'):y<0?'U':'D');
  }
  const action=onRune?(fr?'Activer la borne ':'Bind marker ')+(target+1):
    atGate && choice>=0?(s.level?(fr?'Ouvrir le caveau':'Open vault'):(fr?'Descendre':'Go down')):
    choice>=0?(fr?'Rejoins l’escalier vert':'Reach the green stairs'):(fr?'Rejoins une borne':'Reach a marker');
  const stage=(fr?['Annexe','Souterrain','Caveau']:['Annex','Underground','Vault'])[s.level];
  const kit=plan.kit[i];
  return <dialog ref={dialog} className="mb-counter mb-depth" data-counter="fight" data-depth={s.level}
    data-depth-turn={s.turn} aria-labelledby="depth-title" onKeyDown={keydown} onCancel={e=>{e.preventDefault();leave();}}>
    <header>
      <div><small>{room.world} · {stage}{practice && (fr?' · Essai':' · Practice')}</small><h2 id="depth-title">{name}</h2></div>
      <button type="button" data-depth-pause onClick={()=>setPaused(v=>!v)}>{paused?(fr?'Reprendre':'Resume'):'Pause'}</button>
      <button type="button" data-depth-back onClick={leave}>{fr?'Sortir':'Leave'}</button>
    </header>
    <div className="mc-content" inert={frozen}>
      <div className="mc-portrait"><Board plan={plan} state={s} progress={progress} tap={tap}/></div>
      <section>
        <div className="mc-heading"><b>{fr?'Tour ':'Turn '}{s.turn}</b><strong>{fr?'PV':'HP'} {s.life}/10</strong></div>
        <div className="md-stats"><span>◆ {fr?'Énergie':'Energy'} {s.energy}/5</span>
          <span>⬡ {fr?'Armure':'Armour'} {s.armor}</span><span>⚔ +{s.attack}</span></div>
        {won ? <>
          <strong>{fr?'Caveau libéré':'Vault cleared'} · {s.turn} {fr?'tours':'turns'}</strong>
          <small>{fr?'Tenue Nexus':'Nexus suit'} · {kit}</small>
          {claimed?<button type="button" data-depth-done className="mc-primary" onClick={leave}>{fr?'Terminer':'Finish'}</button>:
            <button type="button" className="mc-primary" data-depth-claim onClick={claim}>
              {fr?'Valider et équiper':'Claim and equip'} · E</button>}
        </>:lost?<strong>{fr?'Éclaireur à terre. Annule un tour ou réessaie.':'Scout down. Undo a turn or retry.'}</strong>:
          boss?<>
            <b>{fr?'Gardien':'Guardian'} · {plan.site.nodes[1].label[i]} · {s.boss}/{plan.health}</b>
            <output>{message} {hit.name[i]} · −{hit.damage} {fr?'PV':'HP'}{hit.guard>0 && (fr?' · Défense +2':' · Defence +2')}</output>
            <p>{fr?'La parade bloque 6 dégâts et renvoie 2 sur un choc de 5 ou plus. La percée interrompt le tir.':
              'Guard blocks 6 damage and reflects 2 against hits of 5 or more. Break interrupts the hit.'}</p>
            <button type="button" data-depth-action="E" onClick={()=>move('E')}>E · {fr?'Frappe':'Strike'} −{3+s.attack-hit.guard} · +1 ◆</button>
            <button type="button" data-depth-action="G" onClick={()=>move('G')}>G · {fr?'Parade':'Guard'} · +1 ◆</button>
            <button type="button" data-depth-action="F" className="mc-primary" disabled={s.energy<3} onClick={()=>move('F')}>
              F · {fr?'Percée':'Break'} −{8+s.attack} · −3 ◆</button>
          </>:<>
            <div className="md-runes">{plan.site.nodes.map((node,k)=>
              <div key={k} data-active={k===target} data-next={k===next} data-used={k===s.first||k===s.second}>
                <span>{k===next?'→ ':''}{k+1} · {node.label[i]}</span><b>{runeBonus(node)[i]}</b>
              </div>)}</div>
            <output>{message} {choice>=0?(s.linked?(fr?'Enchaînement · ':'Linked · ')+runeBonus(plan.site.link)[i]:
              fr?'Escalier déverrouillé':'Stairs unlocked'):s.level===1?(fr?'Borne dorée · ':'Gold marker · ')+runeBonus(plan.site.link)[i]:
              fr?'Une borne au choix par étage':'Choose one marker per floor'}</output>
            <p>{fr?'Rouge −2 PV. Points dorés au prochain tir. Attendre te protège.':
              'Red −2 HP. Gold dots mark the next shot. Wait to stay safe.'}</p>
            <div className="mc-controls">{arrows.map(([key,glyph,a,b])=>
              <button type="button" key={key} data-depth-action={key} aria-label={fr?a:b} onClick={()=>move(key)}>{glyph}</button>)}
              <button type="button" className="mc-primary" disabled={!onRune && !(atGate && choice>=0)} data-depth-action="E" onClick={()=>move('E')}>E · {action}</button>
            </div>
          </>}
        {!won && <div className="mc-actions">
          {!lost && !boss && <button type="button" data-depth-action="W" onClick={()=>move('W')}>T · {fr?'Attendre':'Wait'}</button>}
          <button type="button" disabled={!s.turn} data-depth-undo onClick={()=>move('undo')}>{fr?'Annuler':'Undo'}</button>
          <button type="button" data-depth-reset onClick={()=>move('reset')}>{fr?'Rejouer':'Retry'}</button>
        </div>}
        {bonus && <button type="button" data-sanctum-open className="mc-primary" onClick={onSanctum}>
          {bonus.camp?(fr?'Reprendre le sanctuaire':'Resume sanctum')+' · '+bonus.camp.at(-1).state.turn:
            (fr?'Sanctuaire · Boss du quartier':'Sanctum · District boss')}{bonus.best?' · ★ '+bonus.best:''}</button>}
        {best && <button type="button" data-depth-suit onClick={()=>onCommand({type:'wearSuit'})}>
          {worn?(fr?'Retirer':'Remove'):(fr?'Équiper':'Wear')} · {kit} · ★ {best}</button>}
      </section>
    </div>
    {frozen && <div className="mc-frozen">{fr?'En pause':'Paused'}</div>}
  </dialog>;
}
