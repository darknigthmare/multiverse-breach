import WalkerRoom from './WalkerRoom.jsx';
import MosaicLanes from './MosaicLanes.jsx';
import { lanesFor, laneRecord } from '../game/mosaicLanes.js';
import { galleryStair } from '../game/mosaicGallery.js';
import {useWalker} from './useWalker.js';
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import { counterOutfit, guildFor } from '../game/mosaicCounter.js';
import {
  enterArcade, arcadePlan, arcadePath, arcadeStep, arcadeRecord, arcadeGoal,
  arcLimit, arcX, arcY, tileAt, atArcadeExit, atArcadeGoal, arcadeRoofs, roofResident,
  roofCalmIn, residentPath, nextStair
} from '../game/mosaicArcades.js';
import { paintArcade, paintArcadeBase, paintArcadeMap, paintArcadeDeck } from '../game/mosaicArcadesArt.js';
import { arcadeStation, stationBay, stationExit } from '../game/mosaicArcadesStation.js';
import { paintStationBase } from '../game/mosaicArcadesStationArt.js';
import { stationText } from './MosaicArcadesStationText.js';
import { StationStops } from './MosaicArcadesStation.jsx';
import { MosaicArcadesLine } from './MosaicArcadesLine.jsx';
import { lineProgress } from '../game/mosaicArcadesLine.js';
import { courtFor, courtPath, courtGoal, courtDoors } from '../game/mosaicArcadesCourt.js';
import { MosaicArcadesCourt } from './MosaicArcadesCourt.jsx';
import './MosaicArcades.css';

const keys={arrowleft:'L',arrowright:'R',arrowup:'U',arrowdown:'D',a:'L',q:'L',d:'R',z:'U',w:'U',s:'D',
  b:'B',n:'N',1:'1',2:'2',3:'3',4:'4',5:'5',6:'6',c:'C',e:'E',h:'H',g:'G',r:'R',t:'W'};
const controls=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];

function View({plan,s,previous,progress,walk,frozen,title,restored}){
  const walker=useWalker();
  const scene=useRef(null),map=useRef(null),surface=useRef(null),offset=useRef(null);
  useLayoutEffect(()=>{
    const canvas=scene.current.ownerDocument.createElement('canvas');
    const sky=paintArcadeBase(canvas,plan);
    const deck=scene.current.ownerDocument.createElement('canvas');
    paintArcadeDeck(deck,plan);
    const station=scene.current.ownerDocument.createElement('canvas');
    surface.current={canvas,sky,deck,station};
    return ()=>{canvas.width=0;sky.width=0;deck.width=0;station.width=0;surface.current=null;};
  },[plan]);
  useLayoutEffect(()=>{
    if(frozen)return;
    const scout={...counterOutfit(progress),walker};
    const {canvas,sky,deck,station}=surface.current;
    if(s.level && s.level!==surface.current.level){
      paintStationBase(station,plan,s.level,sky);
      surface.current.level=s.level;
    }
    const ride=s.level==='platform' && arcY(previous)===arcY(s.at) && Math.abs(previous-s.at)>1;
    const display=scene.current,c=display.getContext('2d');
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow=window.matchMedia('(max-width: 700px)');
    const compact=window.matchMedia('(max-width: 700px) and (max-height: 740px)');
    let frame,start=performance.now(),last=0;
    function draw(ms){
      if(ms-last>40 || !last){
        const mix=still.matches?1:Math.min(1,Math.max(0,ms-start)/(ride?580:100));
        offset.current=paintArcade(c,plan,s,canvas,sky,scout,still.matches?0:ms*.06,previous,mix,deck,station,restored);
        last=ms;
      }
      if(!still.matches)frame=requestAnimationFrame(draw);
    }
    function render(){
      cancelAnimationFrame(frame);
      display.width=narrow.matches?624:912;
      display.height=compact.matches?456:616;
      last=0;
      draw(performance.now());
    }
    paintArcadeMap(map.current.getContext('2d'),plan,s);
    render();
    compact.addEventListener('change',render);
    narrow.addEventListener('change',render);
    still.addEventListener('change',render);
    return ()=>{
      cancelAnimationFrame(frame);
      compact.removeEventListener('change',render);
      narrow.removeEventListener('change',render);
      still.removeEventListener('change',render);
    };
  },[plan,s,previous,frozen,progress,restored,walker]);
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

export default function MosaicArcades({room,id,wing,lang,progress,climate,practice=false,openLane=false,laneExports,sessionPaused=false,onCommand,onDismiss,onTone}){
  const dialog=useRef(null),laneInput=useRef(null);
  const [lanes,setLanes]=useState(openLane);
  const plan=arcadePlan(room),i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const [trip,setTrip]=useState(()=>({s:enterArcade(plan,wing),moves:''}));
  const [paused,setPaused]=useState(false),[queue,setQueue]=useState(''),[hint,setHint]=useState('');
  const [fitting,setFitting]=useState(false);
  const frozen=paused||sessionPaused||fitting;
  const history=progress.cityLanes?.[id];
  const lanePlan=React.useMemo(()=>lanesFor(plan,history),[plan,history]);
  const laneBook=React.useMemo(()=>laneRecord(lanePlan,history),[lanePlan,history]);
  const {s,moves,previous}=trip;
  const inCab=!!s.cab,inCourt=!!s.court,upstairs=!!s.court?.upper;
  const choosing=upstairs&&s.favor===2&&s.court.at===courtFor(plan).gallery.stalls[1].at;
  const goal=arcadeGoal(plan,s),close=atArcadeGoal(plan,s),exit=atArcadeExit(plan,s);
  const local=s.level?stationText(plan,s,lang):null;
  const bay=local?arcadeStation(plan).stops[stationBay(s)]:null;
  const stair=local?bay.lift===s.at:arcadeRoofs(plan).stairs.includes(s.at);
  const portal=s.level==='platform'?bay.dock:!s.high?stationExit(plan,s):null;
  const stationLabel=s.level==='platform'?t('Quai','Dock'):local?t('Rue','Street'):t('Gare','Station');
  const contact=s.high && roofResident(plan,s);
  const lanterns=[1,2,4].filter(bit=>s.lights&bit).length;
  const wait=local?local.action==='W':s.high && !contact && !s.beam && close?roofCalmIn(plan,s):0;
  const stairLabel=local?s.level==='hall'?t('Quais','Platforms'):t('Halle','Hall'):s.high?t('Descendre','Go down'):t('Monter sur les toits','Climb to roofs');
  const owner=arcadeRecord(progress,id,room,wing);
  const wearing=progress.cityOutfit?.pennant?.id===id && progress.cityOutfit.pennant.wing===wing;
  const exhausted=s.turn>=arcLimit && !exit;
  const count=plan.tokens.filter((_,k)=>s.glass&(1<<k)).length;
  const shop=plan.shops[wing?2-s.sold:s.sold];
  const guild=guildFor(room,lang);
  const names=[t('Vigie','Lookout'),t('Allumeur','Lamplighter'),t('Courrière','Courier')];
  const lines=[
    t('Un pont se dérobe ? Prends celui qui longe les corniches.','A bridge swings shut? Take the one along the eaves.'),
    t('Attends que le vent tombe pour allumer le phare.','Wait for the wind to drop before lighting the beacon.'),
    t('Le signal déploie les ponts jusqu’à la fin de la tournée.','The beacon holds the bridges open for the rest of the trip.')
  ];
  const task=local?.task??(s.high?(contact?t('Parler','Talk'):s.beam?stairLabel:wait?t('Attendre','Wait'):t('Allumer','Light beacon')):
    [t('Acheter','Buy'),t('Graver','Engrave'),t('Livrer','Deliver'),t('Sortir','Exit')][s.sold]);
  const activity=local?.activity??(s.high?t('Toits','Roofs'):[t('Marché','Market'),t('Gravure','Engraver'),t('Messagerie','Mailroom'),t('Porte','Gate')][s.sold]);
  const name=local?.name??(!s.high?(shop?shop.label[i]:plan.gates[1-wing].location[i]):
    contact?names[contact.k]+' · '+plan.shops[contact.k].label[i]:
    s.beam?t('Signal lancé','Beacon lit'):t('Phare central','Central beacon'));
  const direction=close?'✓':Math.abs(arcX(goal)-arcX(s.at))>Math.abs(arcY(goal)-arcY(s.at))?
    arcX(goal)<arcX(s.at)?'←':'→':arcY(goal)<arcY(s.at)?'↑':'↓';
  const notice=local?.notice??(s.high?(contact?t('Rejoins les trois habitants et parle-leur pour réunir leurs lanternes.','Reach all three residents and talk to them for their lanterns.'):
    s.beam?t('Redescends puis termine la livraison pour fixer l’étoile au fanion.','Go downstairs and finish the delivery to add a star to your pennant.'):
    wait?t('Accalmie dans '+wait+' tour(s). Patiente avec T.','Calm in '+wait+' turn(s). Wait with T.'):
    close?t('Le vent tombe. Allume le phare maintenant !','The wind drops. Light the beacon now!'):
    t('Les trois lanternes sont réunies. Rejoins le phare central.','All three lanterns collected. Reach the central beacon.')):[
    t('Achète la matière avec le bon de la guilde.','Use your guild voucher to buy material.'),
    t('Fais graver le motif du quartier.','Engrave the district emblem.'),
    t('Remets le colis au comptoir.','Hand the parcel to the clerk.'),
    t('Sors par la porte opposée pour gagner ton fanion.','Leave by the opposite gate to earn a pennant.')
  ][s.sold]);
  const guide=upstairs?t('Parle aux habitants avec E. Choisis la pièce demandée avec 1, 2 ou 3 au comptoir. H · descendre.',
    'Talk with E. Choose the requested item at the counter with 1, 2 or 3. H · down.'):s.court?t('Atrium · rejoins les trois repères et réveille le vitrail. B · retour à la boutique.',
    'Atrium · reach all three markers and awaken the stained glass. B · return to shop.'):s.cab?t('↑ → ↓ Pilote la navette vers les trois lentilles dorées. ← Recule d’une travée. C · Retour au quai.',
    '↑ → ↓ Steer the shuttle through all three gold lenses. ← Reverse one span. C · Return to the platform.'):local?.guide??(s.high?t('Bleu · escaliers. Or · objectif. Si la passerelle pivote, passe par les corniches.',
          'Blue · stairs. Gold · goal. If a bridge swings shut, take the eaves.'):
          t('Les trois losanges turquoise dorent le fanion. Le phare des toits lui ajoute une étoile.',
            'Three turquoise diamonds gild your pennant. The rooftop beacon adds a star.'));
  function visitLane(){
    if(frozen || s.high || s.level || s.court || document.hidden)return;
    setQueue('');setLanes(true);
  }
  function pause(){
    setQueue('');setPaused(p=>!p);
  }
  useEffect(()=>{
    if(sessionPaused){setQueue('');setFitting(false);return;}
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
    if(!sessionPaused&&!fitting){
      if(lanes && !frozen)return;
      const key=frozen?'pause':'go';
      dialog.current.querySelector('[data-arcade-'+key+']')?.focus({preventScroll:true});
    }
  },[frozen,sessionPaused,inCab,inCourt,upstairs,choosing,lanes,fitting]);

  function command(type){return onCommand({type,wing,world:room.world,moves});}
  function reset(){
    if(frozen)return;
    setTrip({s:enterArcade(plan,wing),moves:''});setQueue('');setHint('');
  }
  function walk(to){
    if(frozen||exhausted||document.hidden)return;
    const path=s.court?courtPath(courtFor(plan),s,to):arcadePath(plan,s.at,to,s.high,s.level);
    setQueue(path||'');
    setHint(path==null?t('Vise une dalle libre.','Pick a clear tile.'):'');
  }
  function act(key,rest=''){
    if(frozen || document.hidden)return;
    setQueue(rest);
    if(exhausted){reset();return;}
    if(s.court){
      const room=courtFor(plan),goal=courtGoal(room,s);
      const door=courtDoors.indexOf(s.court.at),open=!upstairs && door>=0 && (door===s.court.home||s.overture);
      if(key==='G'){
        if(queue)return;
        if(upstairs && s.favor===4)key='H';
        else if(s.overture&&open)key='B';
        else if(s.court.at===goal.at)key=goal.ready?'E':'W';
        else {walk(null);return;}
      }
      if(upstairs && key==='B')key='H';
      if(key==='H'){
        if(!s.overture){setHint(t('Réveille le vitrail pour ouvrir l’étage.','Awaken the glass to open the upper floor.'));return;}
        const target=upstairs?galleryStair:room.stage;
        if(s.court.at!==target){if(!queue)walk(target);return;}
      }
      if(key==='B' && !open){walk(courtDoors[s.court.home]);return;}
      if(upstairs && s.favor===2 && s.court.at===goal.at && key==='E'){
        setHint(t('Commande demandée · ','Requested item · ')+room.gallery.trade[s.order+4][i]);
        return;
      }
      const next=arcadeStep(plan,s,key);
      if(next===s){
        setQueue('');
        setHint(upstairs&&s.favor===2&&s.court.at===goal.at&&['1','2','3'].includes(key)?
          t('Ce n’est pas la bonne pièce. Rappel avec E.','Wrong item. Press E for a reminder.'):key==='E'?t('Rejoins le signal doré.','Reach the gold signal.'):
          t('Passage fermé. Essaie une autre dalle ou attends avec T.','Path closed. Try another tile or wait with T.'));
        return;
      }
      if(key==='E'||key==='B'||key==='H'||next.favor!==s.favor)onTone?.('confirm');
      setHint(!next.court && next.overture?t('Passage ouvert. Termine la livraison pour fixer le vitrail au fanion.',
        'Passage open. Finish the delivery to add the stained glass to your pennant.'):'');
      setTrip({s:next,moves:moves+key,previous:next.court?(key==='H'?next.court.at:s.court.at):next.at});
      return;
    }
    if(s.cab){
      if(key==='E' || key==='G')key='R';
      const next=arcadeStep(plan,s,key);
      if(next===s){
        setHint(t('Voie fermée. Suis un rail turquoise ou recule avec ←.','Line closed. Take a teal rail or reverse with ←.'));
        return;
      }
      const arrived=!next.cab && key!=='C';
      if(arrived || (next.cab && lineProgress(next.cab).lenses>lineProgress(s.cab).lenses))onTone?.('confirm');
      setTrip({s:next,moves:moves+key,previous:next.at});
      setHint(!arrived?'':next.scenic?
        next.repaired?t('Panorama réussi ! Termine la livraison.','Panorama complete! Finish the delivery.'):
        t('Panorama réussi ! Rétablis le courant puis livre le colis.','Panorama complete! Restore power and deliver the parcel.'):
        t('Lentille manquée. Tu peux reprendre les commandes à quai.','Missed a lens. You can try another run from the dock.'));
      return;
    }
    if(key==='G'){
      if(queue)return;
      if(!close){
        if(contact || local?.worker){
          setQueue(residentPath(plan,s)||'');
          setHint('');
        }else walk(goal);
        return;
      }
      key=local?.action??(wait?'W':'E');
    }else if(key==='E' && local && close)key=local.action;
    if(key==='B'){
      if(s.high || s.level)return;
      if(portal!==s.at){if(!queue)walk(portal);return;}
      const next=arcadeStep(plan,s,key);
      setTrip({s:next,moves:moves+key,previous:next.court.at});setHint('');
      onTone?.('confirm');
      return;
    }
    if(key==='N' && !s.high){
      if(portal!==s.at){
        if(!queue)walk(portal);
        return;
      }
      if(s.level==='platform'){
        if(s.ticket)dialog.current.querySelector('.arc-stops button:enabled')?.focus({preventScroll:true});
        setHint(s.ticket?t('Choisis un arrêt ou attends le départ avec T.','Choose a stop or press T to wait.'):t('Billet requis dans la halle.','Get a ticket in the hall.'));
        return;
      }
    }
    if(key==='E' && s.high && s.beam)key='H';
    if(key==='H' && !stair){
      if(!queue)walk(local?bay.lift:nextStair(plan,s));
      return;
    }
    if(key==='E' && exit){
      if(command('crossArcade'))onTone?.('confirm');
      else setHint(t('Retour à la porte requis.','Return to the entrance.'));
      return;
    }
    const next=arcadeStep(plan,s,key);
    if(next===s){
      setQueue('');
      if(key==='E'){
        setHint(wait?notice:t('Rejoins l’objectif doré.','Reach the gold marker.'));
        return;
      }
      if(s.level || key==='N'){
        setHint(['1','2','3','4','5','6'].includes(key)?t('Vérifie ton billet, le quai et le départ.','Check your ticket, platform and departure.'):t('Passage fermé.','Path blocked.'));
        return;
      }
      const n=s.at+({L:-1,R:1,U:-43,D:43})[key];
      setHint(s.high && arcadeRoofs(plan).gusts.has(n)?
        t('Rafale ! Attends avec T ou emprunte la passerelle extérieure.','Gust! Wait with T or use the outer bridge.'):
        !s.high && plan.bridges.has(n)?t('Convoi en approche. Attends un tour (T) ou change de pont.',
        'Convoy arriving. Wait a turn (T) or change bridges.'):t('Passage fermé.','Path blocked.'));
      return;
    }
    if(next.ticket!==s.ticket || next.stop!==s.stop || next.tool!==s.tool || next.repaired!==s.repaired ||
      next.sold>s.sold || next.glass!==s.glass || next.lights!==s.lights || next.beam!==s.beam)onTone?.('confirm');
    if(next.turn===arcLimit)setQueue('');
    setHint(next.lights!==s.lights && next.lights!==7?names[contact.k]+' · '+lines[contact.k]:'');
    setTrip({s:next,moves:moves+key,previous:s.level!==next.level?next.at:s.at});
  }
  useEffect(()=>{
    if(!queue || frozen || lanes)return;
    const timer=setTimeout(()=>act(queue[0],queue.slice(1)),130);
    return ()=>clearTimeout(timer);
  });
  function back(){
    if(sessionPaused)return;
    if(paused)pause();
    else if(lanes)laneInput.current?.leave();
    else if(queue)setQueue('');
    else if(s.cab)act('C');
    else if(s.court)act('B');
    else onDismiss();
  }
  function keydown(event){
    if(fitting || event.altKey || event.ctrlKey || event.metaKey)return;
    const key=/^Digit[1-6]$/.test(event.code)?event.code.slice(-1):event.key.toLowerCase();
    if(lanes && !['p','escape','v'].includes(key)){
      laneInput.current?.keydown(event);
      return;
    }
    if(!Object.hasOwn(keys,key) && key!=='escape' && key!=='p' && key!=='v')return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat || sessionPaused)return;
    if(key==='escape' || (key==='v' && lanes))back();
    else if(key==='v')visitLane();
    else if(key==='p')pause();
    else if(key==='r')reset();
    else act(keys[key]);
  }
  return <dialog className="mb-arcades" data-arcade={wing} data-arcade-turn={s.turn} data-arcade-pos={s.at}
    data-arcade-cab={s.cab?s.cab.path.length-1:undefined} data-arcade-scenic={!!s.scenic}
    data-arcade-overture={!!s.overture} data-arcade-attuned={s.attuned||0}
    data-arcade-favor={s.favor||0} data-arcade-floor={lanes?'lanes':upstairs?'gallery':s.court?'court':s.level||(s.high?'roof':'street')} data-arcade-repaired={!!s.repaired} data-arcade-pass={!!s.ticket} data-arcade-lights={s.lights} data-arcade-beacon={s.beam}
    data-arcade-glass={s.glass} data-arcade-sold={s.sold} ref={dialog} aria-labelledby="arc-title"
    onKeyDown={keydown} onCancel={e=>{e.preventDefault();back();}}>
    <header>
      <div><small>{room.world} · {practice?t('Essai','Practice'):guild.name}</small>
        <h2 id="arc-title">{lanes?lanePlan.title[i]:<>Arcades · {1+wing} → {2-wing}</>}</h2></div>
      <WalkerRoom world={room.world} lang={lang} open={fitting} toggle={setFitting} practice={practice}/>
      <button type="button" data-arcade-pause onClick={pause}>{frozen?t('Reprendre','Resume'):'Pause'}</button>
      <button type="button" data-arcade-back onClick={back}>{lanes?'Arcades · V':t('Retour','Back')}</button>
    </header>
    {lanes?<div hidden={frozen}>
      <MosaicLanes ref={laneInput} arcade={plan} {...{id,lang,wing,progress,frozen,onCommand,onTone,practice,climate}}
        onLeave={()=>setLanes(false)}>{laneExports}</MosaicLanes>
    </div>:<div className="arc-panels" hidden={frozen}>
      {s.court?<MosaicArcadesCourt plan={plan} s={s} lang={lang} paused={frozen} exhausted={exhausted}
        progress={progress} previous={previous} act={act} walk={walk} queue={queue} hint={hint}/>:
      s.cab?<MosaicArcadesLine plan={plan} s={s} lang={lang} paused={frozen} exhausted={exhausted} act={act} hint={hint}/>:<>
      <View plan={plan} restored={laneBook.done} s={s} previous={previous??s.at} progress={progress} frozen={frozen} walk={walk} title={plan.name[i]+(local?' · '+activity:s.high?t(' · Toits',' · Roofs'):'')}/>
      <section>
        <div className="arc-state"><b>{activity} · {local?local.step+'/4':(s.high?lanterns:Math.min(3,s.sold+1))+'/3'}</b>
          <span>{s.turn}/{arcLimit}</span><b>◆ {count}/3</b></div>
        <div className="arc-event" data-lit={s.beam}>
          <div className="arc-lamps" aria-hidden="true">{[1,2,4].map(bit=><i key={bit} data-light={!!(s.lights&bit)}/>)}</div>
          {s.beam?t('✦ Signal lancé','✦ Beacon lit'):t('Lanternes des toits','Roof lanterns')+' · '+lanterns+'/3'}
          {(s.repaired||!!owner?.station) && <span>⚡ {owner?.station||'✓'}</span>}
          {(s.scenic||!!owner?.scenic) && <span>◈ {owner?.scenic||'✓'}</span>}
          {!!owner?.beacon && <span>✦ {owner.beacon}</span>}
        </div>
        <div className="arc-goal" role="status"><strong>{direction} {name}</strong>
          <span>{exhausted?t('Tournée terminée. Repars de la porte.','Shift over. Start again at the gate.'):hint||notice}</span>
        </div>
        <div className="arc-commands">
          <button type="button" className="arc-main" data-arcade-go onClick={()=>act('G')}>
            {exhausted?t('Recommencer','Restart'):queue?t('Arrêter','Stop'):close?task+' · '+(wait?'T':local?.action||'E'):t('Rejoindre','Walk to')+' · G'}
          </button>
          <button type="button" className="arc-stair" data-arcade-key="H" data-ready={stair} onClick={()=>act('H')}>
            {local?stairLabel:s.high?t('Descendre','Go down'):t('Toits','Roofs')} · H
          </button>
          {!s.high && <button type="button" className="arc-station" data-arcade-key="N" data-ready={portal===s.at}
            onClick={()=>act('N')}>{stationLabel} · N</button>}
          {!s.high && !s.level && <button type="button" className="arc-court-entry" data-arcade-key="B"
            data-ready={portal===s.at} onClick={()=>act('B')}>Atrium · B{owner?.overture||s.overture?' ✓':''}</button>}
        </div>
        {s.level==='platform' && <StationStops plan={plan} s={s} lang={lang} act={act}/>}
        <div className="arc-keys">
          {controls.map(([key,symbol,fr,en])=><button type="button" key={key} data-arcade-key={key} aria-label={t(fr,en)}
            onClick={()=>act(key)}>{symbol}</button>)}
          <button type="button" data-arcade-key="W" onClick={()=>act('W')}>{t('Attendre','Wait')} · T</button>
        </div>
        {!s.high && !s.level && <button className="arc-lanes" type="button" onClick={visitLane} data-arcade-key="V">
          {laneBook.parked?t('Reprendre la venelle','Resume side street'):t('Venelle','Side street')} · V
          {laneBook.done===3?' · 2/2':laneBook.done?' · 1/2':''}
        </button>}
        <p className="arc-token">{s.sold===0?t('Bon de la guilde','Guild voucher'):s.sold===1?guild.material:
          s.sold===2?plan.gates[wing].article[i]:t('Colis livré','Delivered')} · {plan.name[i]}</p>
        <p>{guide}</p>
        <div className="arc-footer">
          <button type="button" data-arcade-reset onClick={reset}>{t('Repartir','Restart')} · R</button>
          {owner && <button type="button" data-arcade-equip aria-pressed={wearing} onClick={()=>command('wearPennant')}>
            {wearing?t('Retirer','Remove'):t('Porter','Wear')} · {owner.gold?'★★':'★'}{owner.beacon?' ✦':''}{owner.station?' ⚡':''}{owner.scenic?' ◈':''}{owner.overture?' ♢':''}{owner.favor?' ◉':''} {owner.best}
          </button>}
        </div>
      </section>
      </>}
    </div>}
    {frozen&&!fitting&&<p className="arc-paused">{t('En pause · reprendre avec P','Paused · press P to resume')}
      <br/>{lanes?lanePlan.incident[i]:guide}<br/>{plan.name[i]}</p>}
  </dialog>;
}
