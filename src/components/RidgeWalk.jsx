import {useWalker} from './useWalker.js';
import React,{useEffect,useEffectEvent,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {ridgeStart,ridgePlan,ridgeReplay,ridgeRoute,ridgeStep,ridgeSignal,ridgePar,ridgeSteps} from '../game/mosaicRidges.js';
import {ridgeBackdrop,ridgeDraw,ridgeSheet,windowSize,lamps} from '../game/mosaicRidgeArt.js';
import {counterOutfit} from '../game/mosaicCounter.js';
import {cityTime,cityPhases} from '../game/mosaicCityClimate.js';
import './RidgeWalk.css';

const directions=[
  ['L',-45,'Gauche','Left'],['U',45,'Haut','Up'],['D',-135,'Bas','Down'],['R',135,'Droite','Right']
];
const keys={
  arrowleft:'L',q:'L',a:'L',arrowright:'R',d:'R',arrowup:'U',w:'U',z:'U',arrowdown:'D',s:'D',
  e:'E',g:'G',b:'B',x:'X',m:'M',r:'reset',backspace:'X'
};
const isStill=media=>media.matches||document.documentElement.dataset.gameMotion==='reduced';

function RidgeScene({ref,plan,s,previous,sky,zoom,toggle,tap,progress,frozen,queue,cycle,t}){
  const walker=useWalker();
  const element=useRef(null),back=useRef(null),view=useRef(null),elapsed=useRef(0);
  const {clock,effects,weather}=sky;
  useImperativeHandle(ref,()=>({sheet:layer=>ridgeSheet(back.current,s,layer)}));
  useLayoutEffect(()=>{
    back.current=ridgeBackdrop(element.current.ownerDocument,plan,{clock,effects,weather});
    return ()=>{back.current.release();back.current=null;};
  },[plan,clock,effects,weather]);
  useLayoutEffect(()=>{
    const canvas=element.current,c=canvas.getContext('2d');
    const outfit={...counterOutfit(progress||{}),walker},media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const begin=performance.now();
    let frame,last;
    function draw(now){
      const still=frozen||isStill(media);
      if(!last||now-last>=39||still){
        const blend=still||previous==null||s.at===previous?1:Math.min(1,Math.max(0,(now-begin)/82));
        if(!still&&last)elapsed.current+=Math.min(120,now-last);
        last=now;
        view.current=ridgeDraw(c,back.current,s,previous,outfit,queue,zoom,still?0:elapsed.current/1000,blend,still);
      }
      if(!still)frame=requestAnimationFrame(draw);
    }
    function restart(){cancelAnimationFrame(frame);last=null;draw(performance.now());}
    draw(begin);
    media.addEventListener('change',restart);
    window.addEventListener('resize',restart);
    return ()=>{
      cancelAnimationFrame(frame);
      media.removeEventListener('change',restart);
      window.removeEventListener('resize',restart);
    };
  },[plan,clock,effects,weather,s,previous,progress,queue,zoom,frozen,walker]);
  function pick(e){
    if(frozen||!view.current)return;
    const r=element.current.getBoundingClientRect();
    const selected=view.current.pick((e.clientX-r.left)*windowSize[0]/r.width,(e.clientY-r.top)*windowSize[1]/r.height);
    if(selected!=null)tap(selected);
  }
  return <div className="ridge-scene">
    <canvas width={windowSize[0]} height={windowSize[1]} ref={element} onClick={pick}
      aria-label={t('Carte des hauts chemins','Map of the high walks')} data-ridge-map="" data-walker={walker?.id||'scout'}/>
    <button type="button" className="ridge-zoom" data-ridge-zoom aria-pressed={zoom} onClick={toggle}>
      {zoom?t('Plan','Map'):t('Zoom','Zoom')} · M</button>
    {cycle&&<button type="button" className="ridge-hour" data-ridge-hour onClick={cycle}>
      {cityTime(clock.minute)} · {t(cityPhases[clock.phase].fr,cityPhases[clock.phase].en)} ↻</button>}
  </div>;
}

export default function RidgeWalk({ref,world,record,lang,frozen,sky,cycle,progress,onSave,onTone,onExit}){
  const plan=useMemo(()=>ridgePlan(world),[world]);
  const resume=record?.walk||'';
  const [trip,setTrip]=useState(()=>({s:ridgeReplay(plan,resume)||ridgeStart(plan),moves:resume}));
  const [queue,setQueue]=useState(''),[hint,setHint]=useState(''),[zoom,setZoom]=useState(false);
  const {s,previous,moves}=trip;
  const scene=useRef(null),hold=useRef(),guide=useRef(null);
  const t=(fr,en)=>lang==='en'?en:fr,i=lang==='en'?1:0;
  const action=ridgeSignal(plan,s);
  const target=ridgePar(plan);
  const exhausted=moves.length>=ridgeSteps&&!s.finish;
  const guideRoute=useMemo(()=>queue||s.finish?'':ridgeRoute(plan,s)?.split('E')[0],[plan,s,queue]);
  const total=plan.sites.filter(site=>s.lit&site.bit).length;
  const ready=['flip','return','light'].includes(action);
  const recommended=ready&&!queue&&guideRoute==='';
  const switching=action==='flip',lit=s.lit===plan.full;
  const tone=phase=>phase?t('Ambre','Amber'):t('Turquoise','Turquoise');
  const current=plan.sites.find(p=>p.at===s.at);
  const name=p=>(p.index+1)+' · '+p.name[i];
  const change=t('Change de couleur sur ⇄ ou à la maison.','Change colour at ⇄ or at home.');
  const instruction=s.finish?plan.final[i]:exhausted?t('Limite atteinte. Annule un pas ou repars.','Limit reached. Undo a step or restart.'):
    queue?t('En marche. G pour t’arrêter.','Walking. Press G to stop.'):
    lit?(action==='return'?t('Toutes les lanternes brillent. Confirme le retour.','All lamps are lit. Confirm your return.'):
      t('Reviens à la maison ⌂ avec les lanternes allumées.','Return home ⌂ with all lamps lit.')):
    action==='wrong'?tone(current.phase)+' · '+change:
    action==='light'?name(current)+' · '+t('Allume le feu pour ouvrir ses passerelles.','Light the signal to unlock its bridges.'):
    action==='lit'?name(current)+' · ✓':
    t('Rejoins chaque numéro avec la bonne couleur. ','Reach each number with the matching colour. ')+change;
  const toggle=()=>setZoom(v=>!v);
  function save(history){
    if(onSave(history,resume))return true;
    setHint(t('Enregistrement impossible. Réessaie depuis le quartier.','Save failed. Try again from the district.'));
    return false;
  }
  function stopHold(){clearTimeout(hold.current);}
  function leave(){
    if(frozen)return false;
    stopHold();setQueue('');
    if(!s.finish&&moves!==resume&&!save(exhausted?moves.slice(0,-1):moves))return false;
    return true;
  }
  function walk(at){
    if(frozen||document.hidden||s.finish||exhausted)return;
    const path=ridgeRoute(plan,s,at);
    setQueue(path||'');
    setHint(path==null?t('Passerelle verrouillée. '+change,'Bridge locked. '+change):'');
  }
  function act(key,rest=''){
    if(frozen||document.hidden)return;
    if(key==='M'){toggle();return;}
    setQueue(rest);setHint('');
    if(key==='B'){
      if(leave())onExit?.();
      return;
    }
    if(key==='reset'){
      if(resume&&!save(''))return;
      setTrip({s:ridgeStart(plan),moves:''});return;
    }
    if(s.finish)return;
    if(key==='X'){
      if(!moves)return;
      const shortened=moves.slice(0,-1);
      const before=ridgeReplay(plan,shortened);
      if(moves.endsWith('E')&&!save(shortened))return;
      setTrip({s:before,previous:s.at,moves:shortened});return;
    }
    if(exhausted)return;
    if(key==='G'){
      if(queue)return;
      const segment=guideRoute;
      if(segment)setQueue(segment);
      else setHint(t('Tu es sur la bonne dalle. Valide avec E.','You are on the right tile. Confirm with E.'));
      return;
    }
    const next=ridgeStep(plan,s,key);
    if(!next){
      setQueue('');
      if(key!=='E')setHint(t('Passage fermé. Suis les dalles ou touche un repère.',
        'Path closed. Follow the tiles or tap a marker.'));
      return;
    }
    if(key==='E'){
      if(!save(moves+key))return;
      onTone?.('confirm');
    }
    if(next.finish||moves.length+1>=ridgeSteps)setQueue('');
    setTrip({s:next,previous:s.at,moves:moves+key});
  }
  const go=useEffectEvent(()=>act(queue[0],queue.slice(1)));
  const stride=useEffectEvent(key=>act(key));
  useEffect(()=>{
    if(frozen){setQueue('');stopHold();return;}
    if(!queue)return;
    const id=setTimeout(go,isStill(matchMedia('(prefers-reduced-motion: reduce)'))?24:93);
    return ()=>clearTimeout(id);
  },[frozen,queue]);
  // A tapped action may disable or replace its own button. Keep keyboard
  // events inside the Arcades dialog after a touch-to-keyboard handoff.
  useLayoutEffect(()=>{
    if(!frozen&&(document.activeElement===document.body||document.activeElement?.disabled)){
      guide.current?.focus({preventScroll:true});
    }
  },[s,frozen]);
  useEffect(()=>{
    if(!frozen)guide.current?.focus({preventScroll:true});
    const cancel=()=>{stopHold();setQueue('');};
    window.addEventListener('blur',cancel);
    return ()=>{stopHold();window.removeEventListener('blur',cancel);};
  },[frozen]);
  function press(event,key){
    if(!event.isPrimary||event.button!==0)return;
    stopHold();
    event.currentTarget.setPointerCapture(event.pointerId);
    act(key);
    const repeat=()=>{stride(key);hold.current=setTimeout(repeat,121);};
    hold.current=setTimeout(repeat,322);
  }
  function tap(at){
    if(at===s.at)act('E');
    else walk(at);
  }
  useImperativeHandle(ref,()=>({
    leave,sheet:layer=>scene.current.sheet(layer),
    keydown(event){
      const key=event.key.toLowerCase();
      if(key==='j'&&onExit){
        event.preventDefault();event.stopPropagation();
        if(!event.repeat)act('B');
      }else if(/^[1-4]$/.test(key)&&plan.sites[Number(key)-1]){
        event.preventDefault();event.stopPropagation();
        if(!event.repeat)walk(plan.sites[Number(key)-1].at);
      }else if(Object.hasOwn(keys,key)){
        event.preventDefault();event.stopPropagation();
        if(!event.repeat||['U','D','L','R'].includes(keys[key]))act(keys[key]);
      }
    }
  }));
  const main=switching?t('Passer en ','Switch to ')+tone(1-s.phase):lit?t('Valider le retour','Check in'):t('Allumer','Light');
  return <div className="ridge" data-ridge={world} data-ridge-at={s.at} data-ridge-phase={s.phase}
    data-ridge-lit={s.lit} data-ridge-finished={s.finish} data-ridge-walking={!!queue} data-ridge-turn={moves.length}
    data-ridge-action={action} data-ridge-ready={recommended} data-ridge-par={target} data-ridge-best={record?.best?.length||0} data-ridge-zoomed={zoom}
    style={{'--lamp':lamps[s.phase]}}>
    <RidgeScene ref={scene} {...{plan,s,previous,sky,zoom,toggle,tap,progress,frozen,queue,cycle,t}}/>
    <section>
      <div className="ridge-title"><small>{t('Hauts chemins','High walks')} · {total}/{plan.sites.length}</small>
        <strong>{plan.title[i]}</strong></div>
      <div className="ridge-count">
        <b>{s.phase?'■':'◆'} {tone(s.phase)}</b><span>{t('Actions','Actions')} · {moves.length}</span>
        <span title={t('Minimum possible','Fewest actions')}>★ {target}</span>
      </div>
      <div className="ridge-list">{plan.sites.map(p=>
        <button type="button" key={p.index} data-ridge-stop={p.index+1} style={{'--signal':lamps[p.phase]}}
          data-active={p.at===s.at} onClick={()=>walk(p.at)} disabled={s.finish||exhausted} title={tone(p.phase)}>
          <span>{name(p)}</span><b>{s.lit&p.bit?'✓':p.phase?'■':'◆'}</b>
        </button>)}</div>
      <div className="ridge-note" role="status">{hint||instruction}</div>
      <div className="ridge-choices">
        {s.finish||exhausted?
          <button type="button" className="ridge-go" data-ridge-again ref={guide} onClick={()=>act('reset')}>
            {s.finish&&moves.length===target?'★ ':''}{t('Repartir','Restart')} · R</button>:<>
          <button type="button" className="ridge-go" data-ridge-guide ref={guide} aria-pressed={!!queue} onClick={()=>act('G')}>
            {queue?t('Stop','Stop'):t('Guider','Guide')} · G</button>
          <button type="button" data-ridge-confirm className={recommended?'ridge-next':''} disabled={!ready||!!queue} onClick={()=>act('E')}>
            {ready?main:t('Agir','Act')} · E</button></>}
      </div>
      <div className="ridge-steps">
        {directions.map(([key,rotation,fr,en])=><button type="button" data-ridge-dir={key} key={key}
          aria-label={t(fr,en)} disabled={s.finish||exhausted} onPointerDown={e=>press(e,key)}
          onPointerCancel={stopHold} onLostPointerCapture={stopHold} onPointerUp={stopHold}
          onClick={e=>{if(e.detail===0)act(key);}}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path transform={'rotate('+rotation+' 12 12)'} d="M5 11 12 4 19 11 M12 4 V20"
              stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"/>
          </svg></button>)}
      </div>
      <div className="ridge-footer">
        {onExit&&<button type="button" data-ridge-back onClick={()=>act('B')}>{t('Rue','Lane')} · B</button>}
        <button type="button" data-ridge-undo disabled={!moves||s.finish} onClick={()=>act('X')}>{t('Annuler','Undo')} · X</button>
        {!s.finish&&!exhausted&&<button type="button" data-ridge-reset onClick={()=>act('reset')}>{t('Repartir','Restart')} · R</button>}
        {record?.best&&<span>{t('Record','Best')} · {record.best.length}{record.best.length===target?' ★':''}</span>}
      </div>
    </section>
  </div>;
}
