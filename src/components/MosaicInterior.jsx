import {useWalker} from './useWalker.js';
import React, { useEffect, useRef, useState } from 'react';
import { adjacentSentry, upperFloor, collected, enterInterior, interiorColumn, interiorModes, interiorReady, interiorRow, moveInside } from '../game/mosaicInterior.js';
import { drawInteriorRoom } from '../game/mosaicInteriorArt.js';
import { paintInterior } from '../game/mosaicInteriorPieces.js';
import './MosaicInterior.css';

const instructions={
  duel:['Approche une sentinelle par le côté. Frappe avec E avant son tir. Les hachures annoncent les tirs, les barres rouges indiquent les coups restants.',
    'Stand next to a sentry. Strike with E before it fires. Stripes warn of incoming shots. Red bars show hits remaining.'],
  ascent:['Prends les quatre clés. Marche sur A ou B pour changer d’étage. Passe par le haut pour rejoindre l’autre aile du rez-de-chaussée.',
    'Find all four keys. Step on A or B to change floors. Cross upstairs to reach the other ground-floor wing.'],
  glide:['Traverse les cristaux pour les ramasser. Chaque impulsion te fait glisser jusqu’au mur, à une bande de freinage ou à la sortie.',
    'Slide through the crystals to collect them. Only walls, striped grip pads and the exit will stop you.'],
  stealth:['Récupère les rouleaux. Les hachures rouges annoncent le prochain balayage. Attends à couvert pour le laisser passer.',
    'Collect the scrolls. Red stripes predict the next scan. Wait behind cover to let it pass.'],
  defense:['Active les trois boucliers avant les impacts. Le nombre sur chacun indique les tours restants, déplacement compris.',
    'Power the three shields before impact. Each number counts down the turns left, including your move.'],
  outage:['Ramasse les fusibles pour rétablir la lumière. La silhouette rouge te poursuit tous les trois tours. Évite le contact.',
    'Collect fuses to restore the light. The red shadow moves towards you every third turn. Avoid contact.'],
  freight:['Pousse la caisse sur la cible dorée en marchant contre elle. Tu peux annuler un tour si tu la coinces.',
    'Walk into the crate to push it onto the golden target. Undo a turn if it gets stuck.'],
  signal:['Active les dalles dans l’ordre de 1 à 4. Les deux premières lèvent les grilles portant leur numéro.',
    'Step on pads 1 to 4 in order. The first two raise the matching numbered gates.'],
  surge:['Ferme les trois vannes. Évite les cases bleues, qui seront submergées au prochain tour. Attends pour laisser passer la vague.',
    'Close the three valves. Blue tiles will flood on the next turn. Wait to let the wave pass.']
};
const losses={
  duel:['Touché par une sentinelle','Hit by a sentry'],
  defense:['Impact sur un bouclier inactif','An unpowered shield was hit'],
  outage:['La silhouette t’a rattrapé','The shadow caught you'],
  stealth:['Le faisceau t’a repéré','Spotted by a scanner'],
  surge:['La vague t’emporte','Swept away by the surge']
};
const controls=[['U','↑','Haut','Up'],['L','←','Gauche','Left'],['W','·','Attendre','Wait'],['R','→','Droite','Right'],['D','↓','Bas','Down']];
const keys={arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R',w:'U',z:'U',s:'D',a:'L',q:'L',d:'R',e:'W'};
function feedback(room,s,fr) {
  if(s.failed)return losses[room.mode][fr?0:1];
  if(s.done)return fr?'Sortie atteinte !':'Exit reached!';
  if(upperFloor(s.at) && interiorReady(room,s))return fr?'Redescends par A pour sortir.':'Go down via A to exit.';
  if(interiorReady(room,s))return fr?'Reviens à la porte aux chevrons.':'Return to the chevron door.';
  switch(room.mode){
    case 'glide':return fr?'Freine sur les bandes vertes.':'Stop on the green stripes.';
    case 'duel':return adjacentSentry(room,s)>=0?(fr?'E · Frapper la cible encadrée':'E · Strike outlined target'):(fr?'Évite les lignes de tir.':'Stay out of the firing lines.');
    case 'ascent':{
      const high=upperFloor(s.at);
      const left=room.targets.filter((p,i)=>upperFloor(p)===high && !collected(room,s,i)).length;
      return (high?(fr?'Étage':'Upstairs'):(fr?'RDC':'Ground floor'))+' · '+(fr?'Clés restantes':'Keys left')+' '+left;
    }
    case 'outage':return (fr?'Poursuite dans ':'Pursuit in ')+(3-s.turn%3)+(fr?(s.turn%3===2?' tour':' tours'):(s.turn%3===2?' turn':' turns'));
    case 'defense':return (fr?'Prochain impact · ':'Next hit · ')+Math.min(...room.limits.filter((_,i)=>!collected(room,s,i)).map(n=>n-s.turn));
    case 'signal':return (fr?'Prochaine dalle · ':'Next pad · ')+(room.targets.findIndex((_,i)=>!collected(room,s,i))+1);
    case 'freight':return fr?'Caisse → cible dorée':'Crate → gold target';
    case 'stealth':return fr?'Reste hors des faisceaux.':'Stay out of the beams.';
    default:return fr?'Évite la prochaine vague.':'Dodge the next wave.';
  }
}

// The city clock is suspended for the entire dialog. Each input advances
// the rules once, independently of the short cosmetic movement tween.
export default function MosaicInterior({room,lang,sessionPaused,onDismiss,onConfirm,practice=false,bonus=false,onTone,outfit}) {
  const fr=lang==='fr', idx=fr?0:1;
  const walker=useWalker();
  const dialog=useRef(null),canvas=useRef(null),terrain=useRef(null),last=useRef(null);
  const [paused,setPaused]=useState(false), [blocked,setBlocked]=useState(false);
  const [history,setHistory]=useState(()=>[{state:enterInterior(room)}]);
  const s=history.at(-1).state;
  const high=upperFloor(s.at);
  const striking=room.mode==='duel' && adjacentSentry(room,s)>=0;
  const frozen=paused || sessionPaused;
  const total=room.targets.length, count=room.targets.filter((_,i)=>collected(room,s,i)).length;

  useEffect(()=>{
    const node=dialog.current;
    if(sessionPaused)return;
    const stop=()=>setPaused(true);
    const hide=()=>{if(document.hidden)stop();};
    node.showModal();
    window.addEventListener('blur',stop);
    document.addEventListener('visibilitychange',hide);
    return ()=>{
      node.close();
      window.removeEventListener('blur',stop);
      document.removeEventListener('visibilitychange',hide);
    };
  },[sessionPaused]);
  useEffect(()=>{
    const base=document.createElement('canvas');
    base.width=832;base.height=576;
    drawInteriorRoom(base.getContext('2d'),room,high);
    terrain.current=base;
    last.current=null;
  },[room,high]);
  useEffect(()=>{
    const ctx=canvas.current.getContext('2d');
    const before=last.current;
    last.current=s;
    if(!before || frozen || s.turn!==before.turn+1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      paintInterior(ctx,room,s,terrain.current,s,1,{...outfit,walker});
      return;
    }
    const start=performance.now();
    let frame;
    const draw=now=>{
      const t=Math.max(0,Math.min(1,(now-start)/(room.mode==='glide'?210:105)));
      paintInterior(ctx,room,s,terrain.current,before,t*(2-t),{...outfit,walker});
      if(t<1) frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(frame);
  },[room,s,frozen,outfit,walker]);
  useEffect(()=>{
    const selector=frozen?'pause':s.done?'exit':s.failed?'undo':null;
    if(selector)dialog.current.querySelector('[data-room-op="'+selector+'"]')?.focus({preventScroll:true});
  },[s.done,s.failed,frozen]);

  function command(action){
    if(frozen || document.hidden)return;
    setBlocked(false);
    if(action==='undo'){if(s.turn)setHistory(history.slice(0,-1));return;}
    if(action==='reset'){setHistory(history.slice(0,1));return;}
    if(s.done && action==='W'){
      onConfirm({world:room.world,moves:history.slice(1).map(entry=>entry.action).join('')});
      return;
    }
    if(s.failed || s.done)return;
    const state=moveInside(room,s,action);
    if(state===s){setBlocked(true);return;}
    if(state.damaged!==s.damaged || high!==upperFloor(state.at) || state.done || state.mask!==s.mask || (!interiorReady(room,s) && interiorReady(room,state)))onTone?.('confirm');
    setHistory([...history,{state,action}]);
  }
  function keydown(e){
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const key=e.key.toLowerCase();
    const action=keys[key] || ({p:'pause',escape:'dismiss',r:'reset',backspace:'undo'})[key];
    if(!action)return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat || sessionPaused)return;
    if(action==='dismiss')onDismiss();
    else if(action==='pause')setPaused(v=>!v);
    else command(action);
  }
  function tap(e){
    const box=e.currentTarget.getBoundingClientRect();
    const dx=Math.floor((e.clientX-box.left)*13/box.width)-interiorColumn(s.at);
    const dy=Math.floor((e.clientY-box.top)*9/box.height)-interiorRow(s.at);
    if(Math.abs(dx)+Math.abs(dy)!==1)return;
    command(dx<0?'L':dx>0?'R':dy<0?'U':'D');
  }
  const actionName=striking?(fr?'Frapper':'Strike'):(fr?'Attendre':'Wait');
  const status=frozen?(fr?'En pause':'Paused'):blocked?(fr?'Passage bloqué':'Path blocked'):feedback(room,s,fr);
  return <dialog className="mb-interior" ref={dialog} data-interior={room.mode} data-turn={s.turn} data-floor={high?1:0}
    aria-labelledby="room-heading" onKeyDown={keydown} onCancel={e=>{e.preventDefault();onDismiss();}}>
    <header>
      <div><small>{room.world} &nbsp; / &nbsp; {practice?(fr?'Entraînement':'Practice'):bonus?(fr?'Salle bonus':'Bonus room'):(fr?'Étape 2 sur 3':'Step 2 of 3')}</small>
        <h2 id="room-heading">{fr?room.fr:room.en}</h2></div>
      <button type="button" onClick={()=>setPaused(v=>!v)} data-room-op="pause">{paused?(fr?'Reprendre':'Resume'):'Pause'} <kbd>P</kbd></button>
      <button type="button" data-room-op="leave" onClick={onDismiss}>{fr?'Quitter':'Leave'} <kbd>Esc</kbd></button>
    </header>
    <div className="room-body">
      <div className="room-board">
        <canvas width="832" height="576" ref={canvas} onClick={tap} aria-label={fr?'Plan de la salle. Touche une case voisine pour avancer.':'Room map. Tap an adjacent tile to move.'}/>
        {frozen && <div>{fr?'En pause':'Paused'}</div>}
      </div>
      <section>
        <div className="room-stats"><strong>{interiorModes[room.mode][idx]}</strong><span>{fr?'Tour':'Turn'} {s.turn}</span></div>
        <p>{instructions[room.mode][idx]}</p>
        <div className="room-meter" aria-label={count+'/'+total}>
          {room.targets.map((p,i)=><i key={p} data-active={collected(room,s,i)}/>)}<b>{count}/{total}</b>
        </div>
        <output role="status" data-danger={s.failed||blocked}>{status}</output>
        <div className="room-pad">
          {s.done?<button type="button" className="room-exit" data-room-op="exit" disabled={frozen} onClick={()=>command('W')}>
            {practice?(fr?'Terminer':'Finish'):(fr?'Valider et sortir':'Confirm and exit')} <kbd>E</kbd></button>:
          s.failed?<button type="button" className="room-exit" disabled={frozen} onClick={()=>command('undo')}>{fr?'Revenir avant l’erreur':'Undo last move'}</button>:
          controls.map(([key,icon,f,e])=><button type="button" key={key} data-move={key} disabled={frozen}
            aria-label={key==='W'?actionName:fr?f:e} onClick={()=>command(key)}>{key==='W'?actionName:icon}</button>)}
        </div>
        <div className="room-options">
          <button type="button" disabled={frozen || !s.turn} data-room-op="undo" onClick={()=>command('undo')}>{fr?'Annuler':'Undo'} <kbd>⌫</kbd></button>
          <button type="button" disabled={frozen} data-room-op="reset" onClick={()=>command('reset')}>{fr?'Recommencer':'Restart'} <kbd>R</kbd></button>
        </div>
        {!s.done && !s.failed && <small className="room-keys">{fr?'Flèches ou ZQSD':'Arrows or WASD'} · E {actionName}</small>}
      </section>
    </div>
  </dialog>;
}
