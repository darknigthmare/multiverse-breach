import WindowLine from './WindowLine.jsx';
import React,{useEffect,useEffectEvent,useMemo,useRef,useState} from 'react';
import { bouts,deliveries,duration,inputs,keys,readSeal,saveSeal,readySeal,wearSeal,sealAlbum,sealBook,stepSeal } from '../game/sealFight.js';
import { sealDeck,deckTypes } from '../game/sealDecks.js';
import { sealPlaces } from '../game/sealPlaces.js';
import { createSealPainter,insignia } from '../game/sealArt.js';
import { createFixedStepClock } from '../game/fixedStepClock.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { createSceneInputs } from '../game/sceneInputs.js';
import HeldControlButton from './HeldControlButton.jsx';
import illustration from '../assets/revers.png';
import './SealLine.css';

const reduced=createReducedMotionReader();
const title=['Les passeurs du revers','Couriers of the reverse'];
const names={duel:['Combat · Le reflet','Duel · The reflection'],anchor:['Mêlée · Ancrage','Melee · Anchor'],relay:['Mêlée · Relais','Melee · Relay']};
const gifts={anchor:['Garde du quai','Quay guard'],relay:['Aile du courrier','Courier wing']};
const controls={
  left:['←','Gauche','Left'],right:['→','Droite','Right'],jump:['↑','Saut','Jump'],
  strike:['F','Frappe','Strike'],guard:['G','Garde','Guard'],burst:['X','Éclat','Burst']
};
const keyboard={arrowleft:'left',arrowright:'right',arrowup:'jump',q:'left',a:'left',d:'right',z:'jump',w:'jump',f:'strike',g:'guard',x:'burst'};
const tells={jab:['Frappe','Strike'],dash:['Ruée','Dash'],feint:['Feinte','Feint'],guard:['Marteau','Hammer'],rise:['Envol','Launch']};
const giftsByStyle={
  rise:['Triple saut','Triple jump'],dash:['Course vive','Fast run'],
  feint:['Parade facilitée','Wider parry window'],guard:['Garde sans dégâts','No chip damage']
};
function Medal({post,mode,i}){
  const href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(insignia(post,mode));
  return <a className="sl-medal" href={href} download={post.id+'-'+mode+'.svg'}>
    <img alt="" src={href}/>{gifts[mode][i]} ↓</a>;
}
export function SealAlbum({progress,log,total,i,depart}){
  const [open,toggle]=useState(false);
  const album=useMemo(()=>open?sealAlbum(progress,log.stops):null,[open,progress,log]);
  const t=(fr,en)=>i?en:fr;
  return <details className="dl-archive sl-album" onToggle={e=>toggle(e.currentTarget.open)}>
    <summary data-seal-album>{t('Album des sceaux','Seal album')} · {title[i]}</summary>
    {album&&<>
      <p data-seal-earned={album.medals}>{t('Médailles','Medals')} · {album.medals} / {total*2} · {t('Épreuves','Rounds')} · {album.wins} / {total*12}</p>
      {album.medals===total*2&&<p>{t('Lise rabat le couvercle de la presse. Il reste sur ses doigts deux taches d’encre, l’une turquoise, l’autre or.',
        'Lise closes the press. Two ink stains remain on her fingers, one turquoise, the other gold.')}</p>}
      {album.pages.map(({post,routes,rewards})=><div key={post.id}>
        <strong>{post.place[i]} · {sealPlaces[post.id].relic[i]}</strong>
        {routes.map(r=><button key={r.slot} data-seal-route={post.id+'-'+r.slot}
          onClick={()=>depart(r.choice,post.id,r.box,true)}>{r.slot} · {r.count}/3 {r.paused?'↻':''}</button>)}
        {rewards.map(m=><Medal key={m} post={post} mode={m} i={i}/>)}
      </div>)}
    </>}
  </details>;
}
function DeckFiles({post,i}){
  const labels=i?['Duel','Quay','Lift 1','Lift 2']:['Combat','Quai','Bras 1','Bras 2'];
  function download(type){
    const link=document.createElement('a');
    link.download=post.id+'-'+type+'.png';
    link.href=sealDeck(post,type).toDataURL();link.click();
  }
  return <details className="sl-files">
    <summary>{i?'Platform layers · PNG':'Calques des plateformes · PNG'}</summary>
    {deckTypes.map((type,n)=><button key={type} data-seal-file={type} onClick={()=>download(type)}>{labels[n]} ↓</button>)}
  </details>;
}
function Rules({p,mode,i}){
  const t=(fr,en)=>i?en:fr;
  return <div className="sl-rules">
    <strong>{mode==='duel'?t('Vide la jauge du reflet en 60 secondes.','Empty the reflection’s life bar in 60 seconds.'):
      mode==='anchor'?t('Éjecte le reflet deux fois. Chaque coup augmente sa distance de projection.','Knock the reflection out twice. Damage increases launch distance.'):
        t('Reste sur chaque losange doré un quart de seconde. Deux circuits, six empreintes.','Stay on each gold diamond for a quarter second. Two circuits, six stamps.')}</strong>
    <p>{t('← → Déplacement · ↑ Saut aérien · F Enchaînement · G Garde · X Éclat à trois charges. Pare juste avant l’impact rouge pour charger instantanément.',
      '← → Move · ↑ Air jump · F Combo · G Guard · X Burst at three charges. Guard just before the red impact to fill your meter.')}</p>
    {mode!=='duel'&&<p>{t('G + ↑ traverse une plateforme vers le bas. Après une chute, saute vers le bord. Tu as deux vies.',
      'G + ↑ drops through a lift. Jump back towards the edge when falling. You have two lives.')}</p>}
    <small>{p.publicRun?t('Registre · Frappe accrue','Register · Power'):t('Remise privée · Parade prolongée','Private delivery · Longer parry')} · {p.bell?t('Cloche · Éclat renforcé','Bell · Strong burst'):t('Voile · Vie accrue en duel','Veil · More duel life')}</small>
  </div>;
}
function Hud({mode,s,i,p}){
  const t=(fr,en)=>i?en:fr;
  const duel=mode==='duel',a=s.foe,u=s.you;
  const life=f=>duel?f.hp+' / '+f.max:f.wear+'%  ×'+f.stocks;
  const size=f=>(duel?100*f.hp/f.max:Math.min(100,f.wear))+'%';
  return <>
    <div className="sl-hud">
      <div><em>{p.post.id==='quai_zero'?'Mirelle Suture':p.post.author}</em>{life(u)}<span style={{width:size(u)}}/></div>
      <b>{Math.ceil((duration-s.tick)/60)} s</b>
      <div><em>{mode==='relay'?t('Empreintes','Stamps'):t('Reflet','Reflection')}</em>{mode==='relay'?'✦ '+s.delivered+' / '+deliveries.length:life(a)}<span style={{width:mode==='relay'?100*s.delivered/deliveries.length+'%':size(a)}}/></div>
    </div>
    <div className="sl-cues"><b>X {'◆'.repeat(u.charge)+'◇'.repeat(3-u.charge)}</b>
      <span>{s.effect?.type==='parry'&&s.tick-s.effect.at<30?t('Parade parfaite','Perfect parry'):
        a.wind?tells[a.kind][i]+' !':mode==='relay'?t('Vise le losange','Reach the diamond'):
          mode==='anchor'?t('Hors du quai','Ring out'):t('Brise le reflet','Break the reflection')}</span>
    </div>
  </>;
}

const snapshot=s=>({...s,foe:{...s.foe},you:{...s.you}});
function Arena({p,img,mode,i,book,update,exit}){
  const t=(fr,en)=>i?en:fr;
  const initial=book.draft?.mode===mode?book.draft.path:'';
  const [stage,setStage]=useState('brief');

  const game=useRef(null);
  if(!game.current)game.current={s:readSeal(p,mode,initial),held:createSceneInputs(Object.keys(keys)),pulse:0,path:initial,live:false};
  const [s,show]=useState(()=>snapshot(game.current.s));
  const canvas=useRef(null),heading=useRef(null);
  const paint=useMemo(()=>createSealPainter(p),[p]);
  const live=stage==='play',won=stage==='won';
  const medal=book.medal;
  function save(){
    const path=game.current.path;
    update(old=>saveSeal(old,p,mode,path));
  }
  function pause(){
    const g=game.current;
    if(!g.live)return;
    g.live=false;g.held.clear();g.pulse=0;
    show(snapshot(g.s));save();setStage('pause');
  }
  function start(reset){
    const g=game.current;
    if(reset){g.s=readySeal(p);g.path='';}
    if(!g.path)save();
    g.live=true;g.held.clear();g.pulse=0;
    show(snapshot(g.s));setStage('play');
  }
  function input(action,source,phase){
    const g=game.current;
    if(phase!=='down'){g.held.release(source);return;}
    if(!g.live)return;
    g.held.hold(source,action);g.pulse|=keys[action];
  }
  const keyEvent=useEffectEvent(e=>{
    const down=e.type==='keydown';
    if(e.key==='Escape'){
      e.preventDefault();e.stopPropagation();
      if(down&&!e.repeat){
        if(live)pause();
        else if(stage==='pause')start(false);
        else exit();
      }
      return;
    }
    const action=keyboard[e.key.toLowerCase()];
    if(!live||!action||e.altKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();e.stopPropagation();
    if(!e.repeat)input(action,e.code||e.key,down?'down':'up');
  });
  const blur=useEffectEvent(()=>pause());
  useEffect(()=>{
    const key=e=>keyEvent(e),stop=()=>blur(),visibility=()=>{if(document.hidden)stop();};
    document.addEventListener('keydown',key,true);document.addEventListener('keyup',key,true);
    window.addEventListener('blur',stop);document.addEventListener('visibilitychange',visibility);
    return ()=>{
      document.removeEventListener('keydown',key,true);document.removeEventListener('keyup',key,true);
      window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',visibility);
    };
  },[]);
  const refresh=useEffectEvent(ticks=>{
    const g=game.current;
    for(let n=0;n<ticks&&g.live;n++){
      const mask=Object.keys(g.held.snapshot()).reduce((value,k)=>value|keys[k],g.pulse);
      g.pulse=0;g.path+=inputs[mask];
      stepSeal(p,mode,g.s,mask);
      if(g.s.status!=='play'){
        g.live=false;save();setStage(g.s.status);
      }
    }
    paint(canvas.current.getContext('2d'),g.s,mode,reduced(),medal);
    if(ticks)show(snapshot(g.s));
    return g.live;
  });
  useEffect(()=>{
    heading.current.focus({preventScroll:true});heading.current.closest('.po-window').scrollTop=0;
    refresh(0);
    if(stage!=='play')return;
    const clock=createFixedStepClock();
    let next;
    function frame(ms){if(refresh(clock.advance(ms)))next=requestAnimationFrame(frame);}
    next=requestAnimationFrame(frame);
    return ()=>cancelAnimationFrame(next);
  },[stage]);
  const label=live?names[mode][i]:stage==='pause'?'Pause':won?t('Sceau obtenu','Seal earned'):stage==='lost'?t('Quai perdu','Quay lost'):names[mode][i];
  return <div className="po-window sl-window" data-seal-stage={stage} data-seal-mode={mode} data-seal-tick={s.tick}
    data-seal-pos={[s.you.x,s.you.y,s.foe.x,s.foe.y].map(Math.round).join(',')} data-seal-steps={s.delivered}>
    <header><div><small>{p.post.place[i]} · {p.slot}</small><h2 tabIndex="-1" ref={heading}>{label}</h2></div>
      <button data-seal-back onClick={live?pause:exit}>{live?'Pause':t('Retour','Back')}</button>
    </header>
    <div className="sl-field">
      <div className="sl-board" style={{backgroundImage:'url("'+img+'")'}}>
        <canvas width="1500" height="780" ref={canvas} aria-label={names[mode][i]}/>
      </div>
      <Hud p={p} s={s} mode={mode} i={i}/>
      {live&&<div className="sl-pad">{Object.entries(controls).map(([action,[key,fr,en]])=>
        <HeldControlButton key={action} data-seal-key={action} onInput={(source,phase)=>input(action,source,phase)}>
          <b>{key}</b><span>{t(fr,en)}</span></HeldControlButton>)}</div>}
    </div>
    {!live&&<section className="sl-info">
      {won?<div>
        <strong>{(s.tick/60).toFixed(2)} s · {s.parries} {t('parades parfaites','perfect parries')}</strong>
        <p data-seal-ending>{mode==='duel'?t('Le reflet se fend. Une moitié du sceau tient au quai, l’autre appelle un voyage.','The reflection splits. Half the seal clings to the quay, the other longs to travel.'):sealPlaces[p.post.id][mode][i]}</p>
      </div>:<Rules p={p} mode={mode} i={i}/>}
      <div className="sl-options">
        {won&&mode!=='duel'&&<Medal post={p.post} mode={mode} i={i}/>}
        {won?<button className="po-go" data-seal-done onClick={exit}>{t('Voir les voies','View paths')}</button>:
          stage!=='lost'&&<button className="po-go" data-seal-go onClick={()=>start(false)}>{s.tick?t('Reprendre','Resume'):t('Jouer','Play')}</button>}
        {s.tick>0&&<button data-seal-reset onClick={()=>start(true)}>{t('Recommencer','Restart')}</button>}
      </div>
    </section>}
  </div>;
}

export default function SealLine({p,img,i,progress,update,close}){
  const [mode,pick]=useState(null);
  const t=(fr,en)=>i?en:fr;
  const place=sealPlaces[p.post.id],book=useMemo(()=>sealBook(progress,p),[p,progress]);
  const titleRef=useRef(null);
  useEffect(()=>{
    if(mode)return;
    titleRef.current.focus({preventScroll:true});
    titleRef.current.closest('.po-window').scrollTop=0;
    const back=e=>{
      if(e.key!=='Escape')return;
      e.stopPropagation();e.preventDefault();if(!e.repeat)close();
    };
    document.addEventListener('keydown',back,true);
    return ()=>document.removeEventListener('keydown',back,true);
  },[mode,close]);
  if(mode==='roof')return <WindowLine post={p.post} i={i} img={img} progress={progress} update={update} close={()=>pick(null)}/>;
  if(mode)return <Arena p={p} img={img} mode={mode} i={i} book={book} update={update} exit={()=>pick(null)}/>;
  return <div className="po-window sl-window" data-seal-choice={book.choice||''} data-seal-wins={Object.keys(book.wins).length}>
    <header><div><small>{p.post.place[i]} · {p.slot}</small><h2 tabIndex="-1" ref={titleRef}>{title[i]}</h2></div>
      <button data-seal-exit onClick={close}>{t('Retour','Back')}</button></header>
    <div className="po-body">
      <div>
        <a className="sl-cover" href={illustration} download="revers.png"><img alt={title[i]} src={illustration}/><span>↓</span></a>
        <div className="po-note">
          <small>{p.post.author} · {place.relic[i]}</small>
          <p>{book.choice&&book.wins[book.choice]?place[book.choice][i]:t('La presse du quai a tiré une seconde empreinte. Brise ton reflet, puis décide du sort du sceau. Chaque voie conserve sa récompense.',
            'The quay press struck a second impression. Break your reflection, then choose the seal’s fate. Each path keeps its reward.')}</p>
          {book.wins.anchor&&book.wins.relay&&<p>{t('Lise recoud les deux moitiés du billet. Sur la couture, tu lis enfin ton nom.','Lise stitches the two halves of the ticket together. On the seam you can finally read your name.')}</p>}
        </div>
      </div>
      <aside>
        <small>{p.post.world} · {Object.keys(book.wins).length}/3</small>
        <span className="sl-skill">{p.post.id==='quai_zero'?'Mirelle Suture':p.post.author} · {giftsByStyle[place.style][i]}</span>
        {bouts.map(m=><button key={m} className={'dl-card '+((!book.wins.duel?m==='duel':book.choice===m)?'po-go':'')}
          disabled={m!=='duel'&&!book.wins.duel} data-seal-select={m} onClick={()=>pick(m)}>
          <b>{m==='duel'?'◈':m==='anchor'?'⚓':'✦'}</b><span>{names[m][i]}{book.wins[m]&&<em>{(book.wins[m]/60).toFixed(2)} s</em>}</span>
          <strong>{book.draft?.mode===m?'↻':book.wins[m]?'✓':m==='duel'||book.wins.duel?'→':'—'}</strong>
        </button>)}
        {(book.wins.anchor||book.wins.relay)&&<button data-roof-open className="po-go" onClick={()=>pick('roof')}>{t('Les fenêtres de minuit','Midnight windows')} →</button>}
        <DeckFiles post={p.post} i={i}/>
        {book.draft&&<p>{t('Une épreuve en pause. Démarrer une autre voie remplace la reprise.','One paused round. Starting another path replaces it.')}</p>}
        {bouts.slice(1).map(m=>book.wins[m]&&<div key={m} className="sl-award">
          <Medal post={p.post} mode={m} i={i}/>
          <button aria-pressed={book.medal===m} data-seal-equip={m} onClick={()=>update(old=>wearSeal(old,p,m))}>
            {book.medal===m?t('Porté','Worn'):t('Porter','Wear')}</button></div>)}
      </aside>
    </div>
  </div>;
}
