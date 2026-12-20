import React, { useEffect, useRef, useState } from 'react';
import { advanceWorkshop, armGoals, armsAligned, atCup, beatSlot, createWorkshop, operateWorkshop, waveCount } from '../game/mosaicWorkshop.js';
import { drawWorkshop } from '../game/mosaicWorkshopArt.js';
import { trialText } from '../game/mosaicDistrictTrials.js';
import sound from '../game/soundEngine';
import './MosaicWorkshop.css';

function reading(m,fr) {
  if (m.done) return fr ? 'Réglage réussi. Valide pour continuer.' : 'Calibration complete. Confirm to proceed.';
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

  const running=!inactive && !snapshot.done && kind!=='arms' && !(pulse && snapshot.manual);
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
      if (!m.done) raf=requestAnimationFrame(paint);
    };
    raf=requestAnimationFrame(paint);
    return ()=>cancelAnimationFrame(raf);
  },[running,still,fr]);

  const main=pulse?'hit':jade?'brake':'lock';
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
  const instruction=pulse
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
    <canvas ref={canvas} width="1120" height="440" aria-hidden="true"/>
    <output role="status">{inactive ? (fr?'En pause':'Paused') : reading(snapshot,fr)}</output>
    {snapshot.done ? <button className="station-primary" type="button" data-confirm disabled={inactive} onClick={()=>onConfirm(live.current)}>
      {fr?'Valider':'Confirm'} <kbd>E</kbd></button> :
      <fieldset disabled={inactive}>
        {pulse ? <>
          <button type="button" data-operation="mode" aria-pressed={snapshot.manual} onClick={()=>act('mode')}>
            {fr?'Pas à pas':'Step mode'} {snapshot.manual?'✓':''}</button>
          {snapshot.manual && <button type="button" data-operation="advance" onClick={()=>act('advance')}>
            {fr?'Avancer':'Advance'} <kbd>→</kbd></button>}
        </> : <>
          <button type="button" data-operation="left" onClick={()=>act('left')}>
            {jade ? (fr?'Gauche':'Left') : '−1'} <kbd>←</kbd></button>
          <button type="button" data-operation="right" onClick={()=>act('right')}>
            {jade ? (fr?'Droite':'Right') : '+1'} <kbd>→</kbd></button>
          {!jade && run.next===2 && <button type="button" data-operation="select" onClick={()=>act('select')}>
            {fr?'Changer de bras':'Switch arm'} <kbd>Q</kbd></button>}
        </>}
        <button type="button" className="station-primary" data-operation={main} onClick={()=>act(main)}
          disabled={kind==='arms' && !armsAligned(snapshot)}>
          {pulse ? (fr?'Frapper':'Strike') : jade ? (fr?'Freiner':'Brake') : (fr?'Verrouiller':'Lock')} <kbd>E</kbd>
        </button>
      </fieldset>}
    <footer>
      <button type="button" onClick={()=>setPaused(v=>!v)}>{paused ? (fr?'Reprendre':'Resume') : 'Pause'} <kbd>P</kbd></button>
      <button type="button" disabled={inactive} onClick={reset}>{fr?'Réinitialiser':'Reset'} <kbd>R</kbd></button>
    </footer>
  </dialog>;
}
