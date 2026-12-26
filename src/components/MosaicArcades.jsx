import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import { counterOutfit, guildFor } from '../game/mosaicCounter.js';
import {
  enterArcade, arcadePlan, arcadePath, arcadeStep, arcadeRecord, arcadeGoal,
  arcLimit, arcX, arcY, tileAt, atArcadeExit
} from '../game/mosaicArcades.js';
import { paintArcade, paintArcadeBase, paintArcadeMap } from '../game/mosaicArcadesArt.js';
import './MosaicArcades.css';

const keys={arrowleft:'L',arrowright:'R',arrowup:'U',arrowdown:'D',a:'L',q:'L',d:'R',z:'U',w:'U',s:'D',
  e:'E',g:'G',r:'R',t:'W'};
const controls=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];

function View({plan,s,previous,progress,walk,frozen,title}){
  const scene=useRef(null),map=useRef(null),surface=useRef(null),offset=useRef(null);
  useLayoutEffect(()=>{
    const canvas=scene.current.ownerDocument.createElement('canvas');
    const sky=paintArcadeBase(canvas,plan);
    surface.current={canvas,sky};
    return ()=>{canvas.width=0;sky.width=0;surface.current=null;};
  },[plan]);
  useLayoutEffect(()=>{
    if(frozen)return;
    const scout=counterOutfit(progress);
    const {canvas,sky}=surface.current;
    const display=scene.current,c=display.getContext('2d');
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow=window.matchMedia('(max-width: 700px)');
    let frame,start=performance.now(),last=0;
    function draw(ms){
      if(ms-last>40 || !last){
        const mix=still.matches?1:Math.min(1,Math.max(0,ms-start)/100);
        offset.current=paintArcade(c,plan,s,canvas,sky,scout,ms*.06,previous,mix);
        last=ms;
      }
      if(!still.matches)frame=requestAnimationFrame(draw);
    }
    function render(){
      cancelAnimationFrame(frame);
      display.width=narrow.matches?624:912;
      last=0;
      draw(performance.now());
    }
    paintArcadeMap(map.current.getContext('2d'),plan,s);
    render();
    narrow.addEventListener('change',render);
    still.addEventListener('change',render);
    return ()=>{
      cancelAnimationFrame(frame);
      narrow.removeEventListener('change',render);
      still.removeEventListener('change',render);
    };
  },[plan,s,previous,frozen,progress]);
  function pick(e){
    const c=e.currentTarget,r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;
    if(c===map.current)walk(tileAt(Math.floor(x/6),Math.floor(y/6)));
    else{
      const o=offset.current;
      if(!o || y<o.strip*2)return;
      walk(tileAt(Math.floor((x/2+o.x)/24),Math.floor((y/2+o.y)/24)));
    }
  }
  return <div className="arc-scene">
    <canvas ref={scene} width="912" height="616" aria-label={title} onClick={pick}/>
    <canvas ref={map} width="258" height="114" aria-hidden="true" onClick={pick}/>
  </div>;
}

export default function MosaicArcades({room,id,wing,lang,progress,practice=false,sessionPaused=false,onCommand,onDismiss,onTone}){
  const dialog=useRef(null);
  const plan=arcadePlan(room),i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const [trip,setTrip]=useState(()=>({s:enterArcade(plan,wing),moves:''}));
  const [paused,setPaused]=useState(false),[queue,setQueue]=useState(''),[hint,setHint]=useState('');
  const frozen=paused||sessionPaused;
  const {s,moves,previous}=trip;
  const goal=arcadeGoal(plan,s),close=goal===s.at,exit=atArcadeExit(plan,s);
  const owner=arcadeRecord(progress,id,room,wing);
  const wearing=progress.cityOutfit?.pennant?.id===id && progress.cityOutfit.pennant.wing===wing;
  const exhausted=s.turn>=arcLimit && !exit;
  const count=plan.tokens.filter((_,k)=>s.glass&(1<<k)).length;
  const shop=plan.shops[wing?2-s.sold:s.sold];
  const guild=guildFor(room,lang);
  const task=[t('Acheter','Buy'),t('Graver','Engrave'),t('Livrer','Deliver'),t('Sortir','Exit')][s.sold];
  const activity=[t('Marché','Market'),t('Gravure','Engraver'),t('Messagerie','Mailroom'),t('Porte','Gate')][s.sold];
  const name=shop?shop.label[i]:plan.gates[1-wing].location[i];
  const direction=close?'✓':Math.abs(arcX(goal)-arcX(s.at))>Math.abs(arcY(goal)-arcY(s.at))?
    arcX(goal)<arcX(s.at)?'←':'→':arcY(goal)<arcY(s.at)?'↑':'↓';
  const notice=[
    t('Achète la matière avec le bon de la guilde.','Use your guild voucher to buy material.'),
    t('Fais graver le motif du quartier.','Engrave the district emblem.'),
    t('Remets le colis au comptoir.','Hand the parcel to the clerk.'),
    t('Sors par la porte opposée pour gagner ton fanion.','Leave by the opposite gate to earn a pennant.')
  ][s.sold];
  function pause(){
    setQueue('');setPaused(p=>!p);
  }
  useEffect(()=>{
    if(sessionPaused){setQueue('');return;}
    const node=dialog.current;
    node.showModal();
    const stop=()=>{setQueue('');setPaused(true);};
    const hide=()=>{if(document.hidden)stop();};
    window.addEventListener('blur',stop);
    document.addEventListener('visibilitychange',hide);
    return ()=>{
      node.close();window.removeEventListener('blur',stop);
      document.removeEventListener('visibilitychange',hide);
    };
  },[sessionPaused]);
  useEffect(()=>{
    if(!sessionPaused){
      const key=frozen?'pause':'go';
      dialog.current.querySelector('[data-arcade-'+key+']')?.focus({preventScroll:true});
    }
  },[frozen,sessionPaused]);

  function command(type){return onCommand({type,wing,world:room.world,moves});}
  function reset(){
    if(frozen)return;
    setTrip({s:enterArcade(plan,wing),moves:''});setQueue('');setHint('');
  }
  function walk(to){
    if(frozen||exhausted||document.hidden)return;
    const path=arcadePath(plan,s.at,to);
    setQueue(path||'');
    setHint(path==null?t('Vise une dalle libre.','Pick a clear tile.'):'');
  }
  function act(key,rest=''){
    if(frozen || document.hidden)return;
    setQueue(rest);
    if(exhausted){reset();return;}
    if(key==='G'){
      if(queue)return;
      if(!close){walk(goal);return;}
      key='E';
    }
    if(key==='E' && exit){
      if(command('crossArcade'))onTone?.('confirm');
      else setHint(t('Retour à la porte requis.','Return to the entrance.'));
      return;
    }
    const next=arcadeStep(plan,s,key);
    if(next===s){
      setQueue('');
      if(key==='E'){setHint(t('Rejoins le losange doré.','Reach the gold diamond.'));return;}
      const n=s.at+({L:-1,R:1,U:-43,D:43})[key];
      setHint(plan.bridges.has(n)?t('Convoi en approche. Attends un tour (T) ou change de pont.',
        'Convoy arriving. Wait a turn (T) or change bridges.'):t('Passage fermé.','Path blocked.'));
      return;
    }
    if(next.sold>s.sold || next.glass!==s.glass)onTone?.('confirm');
    if(next.turn===arcLimit)setQueue('');
    setHint('');
    setTrip({s:next,moves:moves+key,previous:s.at});
  }
  useEffect(()=>{
    if(!queue || frozen)return;
    const timer=setTimeout(()=>act(queue[0],queue.slice(1)),130);
    return ()=>clearTimeout(timer);
  });
  function back(){
    if(sessionPaused)return;
    if(paused)pause();
    else if(queue)setQueue('');
    else onDismiss();
  }
  function keydown(event){
    if(event.altKey || event.ctrlKey || event.metaKey)return;
    const key=event.key.toLowerCase();
    if(!Object.hasOwn(keys,key) && key!=='escape' && key!=='p')return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat || sessionPaused)return;
    if(key==='escape')back();
    else if(key==='p')pause();
    else if(key==='r')reset();
    else act(keys[key]);
  }
  return <dialog className="mb-arcades" data-arcade={wing} data-arcade-turn={s.turn} data-arcade-pos={s.at}
    data-arcade-glass={s.glass} data-arcade-sold={s.sold} ref={dialog} aria-labelledby="arc-title"
    onKeyDown={keydown} onCancel={e=>{e.preventDefault();back();}}>
    <header>
      <div><small>{room.world} · {practice?t('Essai','Practice'):guild.name}</small>
        <h2 id="arc-title">Arcades · {1+wing} → {2-wing}</h2></div>
      <button type="button" data-arcade-pause onClick={pause}>{frozen?t('Reprendre','Resume'):'Pause'}</button>
      <button type="button" data-arcade-back onClick={back}>{t('Retour','Back')}</button>
    </header>
    <div className="arc-panels" hidden={frozen}>
      <View plan={plan} s={s} previous={previous??s.at} progress={progress} frozen={frozen} walk={walk} title={plan.name[i]}/>
      <section>
        <div className="arc-state"><b>{activity} · {Math.min(3,s.sold+1)}/3</b>
          <span>{s.turn}/{arcLimit}</span><b>◆ {count}/3</b></div>
        <div className="arc-goal" role="status"><strong>{direction} {name}</strong>
          <span>{exhausted?t('Tournée terminée. Repars de la porte.','Shift over. Start again at the gate.'):hint||notice}</span>
        </div>
        <button type="button" className="arc-main" data-arcade-go onClick={()=>act('G')}>
          {exhausted?t('Recommencer','Restart'):queue?t('Arrêter','Stop'):close?task+' · E':t('Rejoindre','Walk to')+' · G'}
        </button>
        <div className="arc-keys">
          {controls.map(([key,symbol,fr,en])=><button type="button" key={key} data-arcade-key={key} aria-label={t(fr,en)}
            onClick={()=>act(key)}>{symbol}</button>)}
          <button type="button" data-arcade-key="W" onClick={()=>act('W')}>{t('Attendre','Wait')} · T</button>
        </div>
        <p className="arc-token">{s.sold===0?t('Bon de la guilde','Guild voucher'):s.sold===1?guild.material:
          s.sold===2?plan.gates[wing].article[i]:t('Colis livré','Delivered')} · {plan.name[i]}</p>
        <p>{t('Rose · toi. Or · destination. Touche le plan pour récupérer les trois losanges turquoise et dorer le fanion.',
          'Pink · you. Gold · destination. Tap the map to collect all three turquoise diamonds for a gilded pennant.')}</p>
        <div className="arc-footer">
          <button type="button" data-arcade-reset onClick={reset}>{t('Repartir','Restart')} · R</button>
          {owner && <button type="button" data-arcade-equip aria-pressed={wearing} onClick={()=>command('wearPennant')}>
            {wearing?t('Retirer','Remove'):t('Porter','Wear')} · {owner.gold?'★★':'★'} {owner.best}
          </button>}
        </div>
      </section>
    </div>
    {frozen&&<p className="arc-paused">{t('En pause · reprendre avec P','Paused · press P to resume')}</p>}
  </dialog>;
}
