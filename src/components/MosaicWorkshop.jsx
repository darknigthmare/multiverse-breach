import React, { useEffect, useRef, useState } from 'react';
import { advanceWorkshop, armGoals, armsAligned, atCup, beatSlot, createWorkshop, operateWorkshop, waveCount } from '../game/mosaicWorkshop.js';
import { circuitControls, cartWarning, readGrid, traceLight } from '../game/mosaicStationPuzzles.js';
import { drawWorkshop } from '../game/mosaicWorkshopArt.js';
import { trialText } from '../game/mosaicDistrictTrials.js';
import sound from '../game/soundEngine';
import './MosaicWorkshop.css';

function reading(m,fr) {
  if (m.done) return fr ? 'Réglage réussi. Valide pour continuer.' : 'Calibration complete. Confirm to proceed.';
  if (m.kind==='cart') {
    if (m.broken) return fr?'Verre brisé · Réinitialise pour réessayer':'Broken glass · Reset to retry';
    if (cartWarning(m)) return fr?'Freine maintenant !':'Brake now!';
    if (m.drive<0) return fr?'Vitesse limitée · Attends le sommet':'Speed limited · Wait for the crest';
    if (!m.drive) return fr?'Pousse le chariot →':'Push the cart →';
    return fr?'En route · Surveille la vitesse':'Rolling · Watch your speed';
  }
  if (m.kind==='optics') {
    const {lit,tiles}=traceLight(m);
    return (fr?'Miroir ':'Mirror ')+(m.selected+1)+(fr?' · Éclairés ':' · Lit ')+lit.size+'/'+tiles.length;
  }
  if (m.kind==='grid') {
    const {demand,power,pins}=readGrid(m);
    const overloaded=power.some((v,i)=>v>demand[i]);
    return (fr?'Relais ':'Relay ')+(m.selected+1)+' → '+pins[m.selected].map(i=>i+1).join(' + ')+
      (overloaded ? (fr?' · Surcharge !':' · Overload!') : (m.bits&(1<<m.selected))?' · ON':' · OFF');
  }
  if (m.kind==='arms') {
    const i=m.selected;
    const label=fr ? ['Bras gauche','Bras droit'] : ['Left arm','Right arm'];
    return armsAligned(m) ? (fr?'Prises alignées. Verrouille les bras.':'Sockets aligned. Lock the arms.')
      : label[i]+' · '+(m.arms[i]+1)+' → '+(armGoals[m.stage][i]+1);
  }
  if (m.kind==='pulse') {
    const msg=fr ? {early:'Trop tôt',late:'Trop tard',hit:'Bien calé'} : {early:'Too early',late:'Too late',hit:'On beat'};
    return m.hits+'/'+waveCount(m.stage)+' · '+(m.manual ? (fr?'Case ':'Slot ')+(beatSlot(m)+1)+' · ' : '')+
      (msg[m.feedback] || (fr?'Vise le centre':'Aim for the centre'));
  }
  if (atCup(m)) return m.slope ? (fr?'Freine maintenant !':'Brake now!') : (fr?'Stabilisation…':'Settling…');
  return m.x<m.goal ? (fr?'Cible à droite →':'Target to the right →') : (fr?'← Cible à gauche':'← Target to the left');
}

// This panel owns input while the city is suspended. Only the moving canvas
// needs animation frames. Text updates on a cue, command or change of zone.
export default function MosaicWorkshop({run, lang, sessionPaused, onDismiss, onConfirm}) {
  const {workshop:kind,points,title}=run.trial;
  const fr=lang==='fr', pulse=kind==='pulse', jade=kind==='jade';
  const cart=kind==='cart', optics=kind==='optics', puzzle=optics || kind==='grid';
  const [still]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [snapshot,setSnapshot]=useState(()=>createWorkshop(kind,run.next,still));
  const live=useRef(snapshot), canvas=useRef(null), dialog=useRef(null);
  const [paused,setPaused]=useState(false);
  const point=points[run.next];
  const inactive=sessionPaused || paused;
  const reset=()=>{ live.current=createWorkshop(kind,run.next,live.current.manual); setSnapshot(live.current); };
  const act=action=>{
    if (inactive || document.hidden) return;
    const previous=live.current;
    live.current=operateWorkshop(previous,action);
    if (previous.hits<live.current.hits || (live.current.done && !previous.done)) sound.playSfx('confirm');
    else if (live.current!==previous) sound.playSfx('click');
    setSnapshot(live.current);
  };

  useEffect(()=>{
    const node=dialog.current;
    if (sessionPaused) return;
    node.showModal();
    const freeze=()=>setPaused(true);
    const visibility=()=>{ if (document.hidden) freeze(); };
    window.addEventListener('blur',freeze);
    document.addEventListener('visibilitychange',visibility);
    return ()=>{
      node.close();
      window.removeEventListener('blur',freeze);
      document.removeEventListener('visibilitychange',visibility);
    };
  },[sessionPaused]);

  useEffect(()=>{
    if (snapshot.done && !inactive) dialog.current.querySelector('[data-confirm]')?.focus();
  },[snapshot.done,inactive]);

  const running=!inactive && !snapshot.done && !puzzle && !snapshot.broken && kind!=='arms' && !(pulse && snapshot.manual);
  useEffect(()=>{
    if (!running) drawWorkshop(canvas.current.getContext('2d'),live.current,still);
  },[snapshot,running,still]);

  useEffect(()=>{
    if (!running) return;
    const ctx=canvas.current.getContext('2d');
    let last=null, raf;
    const paint=now=>{
      const prev=live.current;
      if (document.hidden || prev.done) return;
      const m=advanceWorkshop(prev,last===null?0:Math.min(50,now-last));
      last=now;
      live.current=m;
      drawWorkshop(ctx,m,still);
      if (m.done) sound.playSfx('confirm');
      if (m.done || reading(m,fr)!==reading(prev,fr)) setSnapshot(m);
      if (!m.done && !m.broken) raf=requestAnimationFrame(paint);
    };
    raf=requestAnimationFrame(paint);
    return ()=>cancelAnimationFrame(raf);
  },[running,still,fr]);

  const main=pulse?'hit':puzzle?'flip':(jade||cart)?'brake':'lock';
  const actions={
    hit:['Frapper','Strike'], lock:['Verrouiller','Lock'], brake:['Freiner','Brake'],
    flip:optics?['Pivoter','Rotate']:['Commuter','Toggle']
  };
  const labels=cart?['Roue libre','Coast','Pousser','Push']:puzzle?['Précédent','Previous','Suivant','Next']:
    jade?['Gauche','Left','Droite','Right']:['−1','−1','+1','+1'];
  const keyDown=e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const key=e.key.toLowerCase();
    const action=({e:main,arrowleft:'left',arrowright:pulse?'advance':'right',q:'select',r:'reset',p:'pause',escape:'exit'})[key];
    if (!action) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.repeat || sessionPaused) return;
    if (action==='exit') onDismiss();
    else if (action==='pause') setPaused(value=>!value);
    else if (paused) return;
    else if (action==='reset') reset();
    else if (snapshot.done && key==='e') onConfirm(live.current);
    else act(action);
  };
  const instruction=cart
    ? (fr?'Pousse le chariot. Freine avant chaque bosse pour passer dans le vert. Relance après le sommet.'
      :'Push the cart. Brake before each bump to stay in the green. Push again past the crest.')
    : optics ? (fr?'Sélectionne un miroir, puis fais-le pivoter. Le rayon doit toucher tous les miroirs et atteindre l’étoile.'
      :'Select and rotate mirrors. Route the beam through every mirror to the star.')
    : puzzle ? (fr?'Chaque relais alimente les lignes marquées d’un rond. Atteins les valeurs à droite sans dépasser les seuils.'
      :'Each relay feeds the rows marked by circles. Match the targets at the right without overloading any row.')
    : pulse
    ? (fr?'Frappe une fois par passage sur les losanges 4 ou 5. Le mode pas à pas te laisse avancer case par case.'
      :'Strike once per pass on diamond 4 or 5. Use step mode to advance one slot at a time.')
    : jade ? (fr?'Incline le rail vers la cible. Freine entre les deux repères et laisse la sphère se stabiliser.'
      :'Tilt the rail towards the target. Brake between the markers and let the sphere settle.')
      : (fr?'Place chaque pince sur le cercle vert, puis verrouille. Les crans vont de 1 à 6 vers le centre.'
        :'Move each gripper onto the green circle, then lock. Slots run from 1 to 6 towards the centre.');
  return <dialog className="mosaic-workshop" ref={dialog} data-station={kind} aria-labelledby="station-title"
    onKeyDown={keyDown} onCancel={e=>{e.preventDefault();onDismiss();}}>
    <header>
      <div><small>{trialText(title,lang)} · {run.next+1}/{points.length}</small>
        <h2 id="station-title">{trialText(point,lang)}</h2></div>
      <button type="button" onClick={onDismiss}>{fr?'Retour':'Back'} <kbd>Esc</kbd></button>
    </header>
    <p>{instruction}</p>
    <div className="station-board">
      <canvas ref={canvas} width="1120" height="440" aria-hidden="true"/>
      {!snapshot.done && circuitControls(snapshot).map(([x,y],i)=>{
        const lanes=optics ? '' : ' → '+readGrid(snapshot).pins[i].map(n=>n+1).join(' + ');
        const label=optics?(fr?'Pivoter le miroir ':'Rotate mirror '):(fr?'Commuter le relais ':'Toggle relay ');
        return <button key={i} type="button" className="station-switch" disabled={inactive} data-switch={i}
          aria-label={label+(i+1)+lanes} aria-pressed={Boolean(snapshot.bits & (1<<i))}
          style={{left:x/5.6+'%',top:y/2.2+'%'}} onClick={()=>act(i)}/>;
      })}
    </div>
    <output role="status">{inactive ? (fr?'En pause':'Paused') : reading(snapshot,fr)}</output>
    {snapshot.done ? <button className="station-primary" type="button" data-confirm disabled={inactive} onClick={()=>onConfirm(live.current)}>
      {fr?'Valider':'Confirm'} <kbd>E</kbd></button> :
      <fieldset disabled={inactive || snapshot.broken}>
        {pulse ? <>
          <button type="button" data-operation="mode" aria-pressed={snapshot.manual} onClick={()=>act('mode')}>
            {fr?'Pas à pas':'Step mode'} {snapshot.manual?'✓':''}</button>
          {snapshot.manual && <button type="button" data-operation="advance" onClick={()=>act('advance')}>
            {fr?'Avancer':'Advance'} <kbd>→</kbd></button>}
        </> : <>
          <button type="button" data-operation="left" onClick={()=>act('left')}>
            {labels[fr?0:1]} <kbd>←</kbd></button>
          <button type="button" data-operation="right" onClick={()=>act('right')}>
            {labels[fr?2:3]} <kbd>→</kbd></button>
          {kind==='arms' && run.next===2 && <button type="button" data-operation="select" onClick={()=>act('select')}>
            {fr?'Changer de bras':'Switch arm'} <kbd>Q</kbd></button>}
        </>}
        <button type="button" className="station-primary" data-operation={main} onClick={()=>act(main)}
          disabled={kind==='arms' && !armsAligned(snapshot)}>
          {actions[main][fr?0:1]} <kbd>E</kbd>
        </button>
      </fieldset>}
    <footer>
      <button type="button" onClick={()=>setPaused(v=>!v)}>{paused ? (fr?'Reprendre':'Resume') : 'Pause'} <kbd>P</kbd></button>
      <button type="button" disabled={inactive} onClick={reset}>{fr?'Réinitialiser':'Reset'} <kbd>R</kbd></button>
    </footer>
  </dialog>;
}
