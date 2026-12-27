import React,{useEffectEvent,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState} from 'react';
import { elapsedText,traversePlan,traverseLimit } from '../game/mosaicTraverse.js';
import { paintTraverse,traverseLayers } from '../game/mosaicTraverseArt.js';
import { traverseButton,makeTraverseSession } from '../game/mosaicTraverseControl.js';
import { transitStory } from '../game/mosaicLaneTransitStories.js';
import { partyColours } from '../game/mosaicTramArt.js';
import { counterOutfit } from '../game/mosaicCounter.js';
import { useWalker } from './useWalker.js';
import './StreetTraverse.css';

const number=mask=>Number(!!(mask&1))+Number(!!(mask&2))+Number(!!(mask&4));
export default function StreetTraverse({ref,lane,lang,sky,record,progress,frozen,onSave,onTone,onExit,west=false,onTurn}){
  const t=(fr,en)=>lang==='en'?en:fr,i=lang==='en'?1:0;
  const {world}=lane,plan=traversePlan(world,west);
  const diary=useMemo(()=>transitStory(lane),[lane]);
  const walker=useWalker(),outfit=useMemo(()=>({...counterOutfit(progress),walker}),[progress,walker]);
  const [game,setGame]=useState(()=>makeTraverseSession(plan,record));
  const [result,end]=useState(null),[guide,showGuide]=useState(true),[ghost,showGhost]=useState(true);
  const box=useRef(null),stage=useRef(null),board=useRef(null);
  const ticker=useRef(null),route=useRef(null),cue=useRef(null),score=useRef(null),pins=useRef([]);
  const {clock:source,effects,weather}=sky;
  // The city UI may publish a fresh object with the same minute on each
  // redraw. Keep scenery tied to the actual sky, not to the render rate.
  const signature=[source.minute,source.night,source.twilight,source.weather,source.previous,source.profile.seed].join('|');
  const currentSky=useEffectEvent(()=>source);
  const renderedSky=useRef(null);
  function reset(example=false){
    game.release();
    setGame(makeTraverseSession(plan,record,example));end(null);
  }
  useImperativeHandle(ref,()=>({
    keydown(e){
      if(frozen||document.hidden)return;
      const key=e.key.toLowerCase(),button=traverseButton(key);
      if(!button&&!['r','g','b','f','y'].includes(key))return;
      if(key===' '&&e.target?.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&!e.target.hasAttribute('data-post-key'))return;
      e.stopPropagation();e.preventDefault();
      if(e.repeat)return;
      if(button)game.set('key-'+key,button);
      else if(key==='g')reset(true);
      else if(key==='r')reset();
      else if(key==='b')onExit?.();
      else if(key==='y')onTurn?.();
      else showGuide(x=>!x);
    },
    leave(){game.release();return true;},
    layer(name){return board.current?.[name];}
  }));
  useLayoutEffect(()=>{
    renderedSky.current=currentSky();
    board.current=traverseLayers(stage.current.ownerDocument,lane,plan,{clock:renderedSky.current,effects,weather});
    return ()=>{board.current=null;};
  },[lane,plan,signature,effects,weather]);
  useLayoutEffect(()=>()=>game.release(),[game,frozen]);

  const finish=useEffectEvent(({live,code,showcase})=>{
    const fastest=live.finish&&(!record||record.ticks>live.tick);
    const ok=!code||onSave(code);
    end({showcase,ok,fastest,live});
    if(live.finish)onTone?.('confirm');
  });
  const bell=useEffectEvent(()=>onTone?.('confirm'));
  useLayoutEffect(()=>{
    game.aim(guide);
    if(frozen){game.release();return;}
    const c=stage.current.getContext('2d',{alpha:false}),node=box.current;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let frameId,painted=false;
    const up=e=>game.set('key-'+e.key.toLowerCase(),null);
    const clear=()=>game.release();
    const clockText=n=>elapsedText(n,lang);
    const play=(fr,en)=>lang==='fr'?fr:en;
    function draw(){
      const {live,preview,target,showcase,ended,ghost:other}=game.view();
      const direction=live.finish?'✓':(target?.at??plan.endX)<live.x?'←':'→';
      const who=target?diary.passengers[target.address][i]:diary.name[i];
      const jump=guide&&preview;
      const moving=!reduce.matches;
      const indicator=jump?(jump.perfect?'perfect':'jump'):live.boost?'boost':'';
      const prompt=live.finish?play('Arrivée','Arrived'):ended?play('Temps écoulé','Time up'):
        showcase?play('Démonstration','Demonstration'):!live.tick?
        play('Avance pour partir','Move to start'):jump?play('Saut','Jump')+(jump.perfect?' ★':''):
        live.boost?play('Élan','Boost'):play('Prochain arrêt','Next stop');
      paintTraverse(c,board.current,live,outfit,{still:!moving,ghost:moving&&ghost?other:null,preview:jump});
      ticker.current.textContent=clockText(live.tick);
      score.current.textContent=number(live.mask)+'/3';
      if(route.current.textContent!==direction+' '+who)route.current.textContent=direction+' '+who;
      if(cue.current.textContent!==prompt)cue.current.textContent=prompt;
      if(node.dataset.postCue!==indicator)node.dataset.postCue=indicator;
      node.dataset.postTick=String(live.tick);
      node.dataset.postX=String(Math.round(live.x));
      node.dataset.postSeals=String(live.mask);
      node.dataset.postState=ended?'done':showcase?'demo':live.tick?'run':'ready';
      pins.current.forEach((pin,n)=>{
        const state=(live.perfect>>n)&1?'★':(live.mask>>n)&1?'✓':String(n+1);
        if(pin.textContent!==state)pin.textContent=state;
      });
      painted=true;
    }
    function tick(timestamp){
      if(document.hidden){clear();frameId=requestAnimationFrame(tick);return;}
      const pad=navigator.getGamepads?.()?.[0];
      if(pad){
        const x=pad.axes[0]||0;
        game.set('padX',pad.buttons[14]?.pressed||x<-.45?'left':pad.buttons[15]?.pressed||x>.45?'right':null);
        game.set('padY',pad.buttons[0]?.pressed?'jump':null);
      }
      const update=game.frame(timestamp);
      if(update||!painted)draw();
      if(update?.ended){finish(update);return;}
      if(update?.bell)bell();
      frameId=requestAnimationFrame(tick);
    }
    function invalidate(){painted=false;}
    node.focus({preventScroll:true});
    draw();
    if(!game.view().ended)frameId=requestAnimationFrame(tick);
    window.addEventListener('keyup',up,true);
    window.addEventListener('blur',clear);
    window.addEventListener('gamepaddisconnected',clear);
    reduce.addEventListener('change',invalidate);
    return ()=>{
      cancelAnimationFrame(frameId);
      window.removeEventListener('keyup',up,true);
      window.removeEventListener('blur',clear);
      window.removeEventListener('gamepaddisconnected',clear);
      reduce.removeEventListener('change',invalidate);
    };
  },[plan,game,frozen,signature,effects,weather,lang,i,guide,ghost,diary,outfit]);

  function pad(key,label){
    function up(e){game.set(e.pointerId,null);}
    return <button type="button" data-post-key={key} aria-label={label}
      onContextMenu={e=>e.preventDefault()}
      onPointerDown={e=>{
        if(frozen||e.button!==0||result)return;
        e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);
        game.set(e.pointerId,key);
      }}
      onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}
      onClick={e=>{if(!e.detail&&key==='jump'&&!frozen){game.set('tap','jump');game.set('tap',null);}}}>
      {key==='jump'?label+' ↑':key==='left'?'←':'→'}
    </button>;
  }
  const done=result?.live.finish;
  const title=result?result.showcase?t('Démonstration','Demonstration'):!done?t('Temps écoulé','Time up'):
    !result.ok?t('Chrono non enregistré','Time not saved'):result.fastest?t('Nouveau record','Personal best'):
    t('Courrier remis','Mail delivered'):'';
  return <section className="post-run" data-post-world={world} data-post-west={west} ref={box} tabIndex={-1}
    aria-label={t('La grande traverse','Cross-town courier')}>
    <div className="post-screen">
      <canvas width="960" height="540" ref={stage} aria-label={lane.title[i]}/>
      <div className="post-hud">
        <div><small ref={cue}/><strong ref={route}/></div>
        <div><small>{t('Temps','Time')}</small><strong ref={ticker}/></div>
        <div><small>{t('Plis','Letters')}</small><strong ref={score}/></div>
      </div>
      <div className="post-route">
        {diary.passengers.map(([fr,en],n)=><span key={n} style={{'--post-tint':partyColours[n]}}>
          <b ref={el=>{pins.current[n]=el;}}/>{t(fr,en)}
        </span>)}
      </div>
      {result&&<div className="post-finish" role="status">
        <strong>{title}</strong>
        <div>{elapsedText(result.live.tick,lang)} · ★ {number(result.live.perfect)}/3</div>
        <span>{result.showcase?t('R pour essayer. La démo ne compte pas.','R to try. The demo does not count.'):
          done?diary.coda[i]:t('R pour recommencer.','R to restart.')}</span>
      </div>}
    </div>
    <div className="post-tools">
      <div className="post-record"><b>{west?t('Retour ←','Return ←'):t('Aller →','Outbound →')}</b>
        <span>{record?t('Record','Best')+' · '+elapsedText(record.ticks,lang):t('Limite','Limit')+' · '+traverseLimit/60+' s'}</span>
      </div>
      <div className="post-pad">
        {pad('left',t('Gauche','Left'))}{pad('right',t('Droite','Right'))}{pad('jump',t('Saut','Jump'))}
      </div>
      <p>{t('Cours avec ← → et saute avec Espace. Prends les trois plis sur les balcons.',
        'Run with ← → and jump with Space. Collect three letters on the balconies.')}
        {' '}{west?t('Rejoins la navette à gauche.','Catch the shuttle on the left.'):
          t('Rejoins la navette à droite.','Catch the shuttle on the right.')}</p>
      <p>{t('Atterris sur la bande claire pour accélérer. Avec la visée, saute dès l’étoile et garde ta direction.',
        'Land on the pale stripe to accelerate. With Aim on, jump at the star and keep moving the same way.')}</p>
      <div className="post-buttons">
        {onTurn&&<button type="button" data-post-turn onClick={onTurn}>
          {west?t('Aller →','Out →'):t('Retour ←','Back ←')} · Y</button>}
        <button type="button" data-post-retry onClick={()=>reset()}>{t('Rejouer','Retry')} · R</button>
        <button type="button" data-post-demo onClick={()=>reset(true)}>{t('Démo','Demo')} · G</button>
        <button type="button" data-post-guide onClick={()=>showGuide(x=>!x)} aria-pressed={guide}>{t('Visée','Aim')} · F</button>
        {record&&<button type="button" data-post-ghost onClick={()=>showGhost(x=>!x)}
          aria-pressed={ghost}>{t('Fantôme','Ghost')}</button>}
        {onExit&&<button type="button" data-post-back onClick={onExit}>{t('Rue','Lane')} · B</button>}
      </div>
    </div>
  </section>;
}
