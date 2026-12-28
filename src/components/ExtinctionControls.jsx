import React, { useEffect, useId, useRef, useState } from 'react';
import { activeDisplayPreferences,applyDisplayPreferences,saveDisplayPreferences,DISPLAY_PREFERENCES_EVENT } from '../game/displayPreferences.js';
import { fpsStick } from '../game/extinctionStick.js';
import { useFpsControls } from './useFpsControls.js';
import './ExtinctionControls.css';

const modes={
  buttons:['Boutons','Buttons',
    'Maintiens les flèches de déplacement ou de rotation. Tu peux viser en glissant sur la vue.',
    'Hold the movement or turn buttons. You can also drag on the view to aim.'],
  stick:['Joystick','Stick',
    'Déplace le pouce gauche pour marcher, même en diagonale. Glisse sur la vue avec le pouce droit pour viser. Touche la vue pour tirer.',
    'Move your left thumb to walk, including diagonals. Drag on the view with your right thumb to aim. Tap the view to shoot.'],
  keyboard:['Clavier','Keyboard',
    'ZQSD ou WASD pour marcher, flèches pour tourner. Glisse pour viser. Les touches de déplacement disparaissent du HUD.',
    'Move with WASD or ZQSD. Turn with the arrows or drag to aim. Movement buttons leave the HUD.']
};

export function ExtinctionControlPicker({lang,mode,onChange}){
  const fr=lang==='fr',detail=useId();
  return <fieldset className="fps-control-picker" aria-describedby={detail}>
    <legend>{fr?'Déplacements en FPS':'FPS movement'}</legend>
    <div>{Object.entries(modes).map(([id,row])=>
      <button key={id} type="button" aria-pressed={id===mode} data-fps-controls={id} onClick={()=>onChange(id)}>
        {row[fr?0:1]}
      </button>)}</div>
    <p id={detail}>{modes[mode][fr?2:3]}</p>
  </fieldset>;
}

export function ExtinctionControls({lang}){
  const mode=useFpsControls();
  const [unavailable,notice]=useState(false);
  function choose(fpsControls){
    const detail=applyDisplayPreferences({...activeDisplayPreferences(),fpsControls});
    notice(!saveDisplayPreferences(detail).ok);
    window.dispatchEvent(new CustomEvent(DISPLAY_PREFERENCES_EVENT,{detail}));
  }
  return <div className="fps-control-setup">
    <ExtinctionControlPicker lang={lang} mode={mode} onChange={choose}/>
    {unavailable&&<small role="status">{lang==='fr'?'Réglage actif pour cette session seulement.':'Setting applied for this session only.'}</small>}
  </div>;
}

function Thumbstick({onInput,disabled,forwardLabel}){
  const id=useId(),pad=useRef(null),current=useRef(null);
  current.current={disabled,onInput};
  const controls=useRef(null);
  if(!controls.current)controls.current=fpsStick({
    source:id,
    isBlocked:()=>current.current.disabled||document.hidden,
    onInput:(...args)=>current.current.onInput(...args),
    onPaint:({mask,x,y})=>{
      const el=pad.current;
      if(!el)return;
      el.dataset.axes=String(mask);
      el.style.setProperty('--tilt-x',x*66+'%');
      el.style.setProperty('--tilt-y',y*66+'%');
    }
  });
  const control=controls.current;
  useEffect(()=>{
    if(disabled)control.clear();
  },[disabled,control]);
  useEffect(()=>{
    const {up,clear}=control;
    const visibility=()=>{if(document.hidden)clear();};
    window.addEventListener('blur',clear);
    window.addEventListener('pagehide',clear);
    window.addEventListener('resize',clear);
    window.addEventListener('pointerup',up);
    window.addEventListener('pointercancel',up);
    document.addEventListener('visibilitychange',visibility);
    return ()=>{
      window.removeEventListener('blur',clear);
      window.removeEventListener('pagehide',clear);
      window.removeEventListener('resize',clear);
      window.removeEventListener('pointerup',up);
      window.removeEventListener('pointercancel',up);
      document.removeEventListener('visibilitychange',visibility);
      clear();
    };
  },[control]);
  return <button type="button" ref={pad} className="extinction-stick" data-axes="0" disabled={disabled}
    aria-label={forwardLabel==='FORWARD'?'Move in eight directions. Drag or use arrow keys.':'Déplacement dans huit directions. Glisse ou utilise les flèches.'}
    aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
    onPointerDown={control.down} onPointerMove={control.move} onPointerUp={control.up}
    onLostPointerCapture={control.up} onPointerCancel={control.up}
    onKeyDown={e=>control.key(e,true)} onKeyUp={e=>control.key(e,false)} onBlur={control.clearKeys}
    onContextMenu={e=>e.preventDefault()} onClick={e=>e.preventDefault()}>
    <svg aria-hidden="true" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="44" strokeDasharray="1.73 2.59" fill="none" stroke="currentColor" strokeWidth="2"/>
      <path d="M50 8l8 9H42Z M50 92l8-9H42Z M8 50l9-8v16Z M92 50l-9-8v16Z" fill="currentColor"/>
      <path d="M22 22l56 56M78 22L22 78" stroke="currentColor" opacity=".34" />
    </svg>
    <i aria-hidden="true" />
  </button>;
}

const arrow={forward:'↑',back:'↓',strafeLeft:'←',strafeRight:'→',turnLeft:'↶',turnRight:'↷'};

export function ExtinctionMove({children,action,...props}){
  const mode=useFpsControls();
  if(mode==='buttons'){
    const label=children.props.children;
    return React.cloneElement(children,{'aria-label':label},
      <span className="fps-move-text">{label}</span>,
      <span className="fps-move-icon" aria-hidden="true">{arrow[action]}</span>);
  }
  if(action!=='forward')return null;
  return mode==='stick'?<Thumbstick {...props}/>:<span hidden data-fps-keyboard/>;
}
