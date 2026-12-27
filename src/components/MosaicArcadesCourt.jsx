import {useWalker} from './useWalker.js';
import React,{useLayoutEffect,useRef} from 'react';
import { paintGalleryBase, paintGallery } from '../game/mosaicGalleryArt.js';
import { galleryStair } from '../game/mosaicGallery.js';
import { arcLimit } from '../game/mosaicArcades.js';
import { courtFor, courtGoal, courtDoors } from '../game/mosaicArcadesCourt.js';
import { paintCourtBase, paintCourt, courtPick } from '../game/mosaicArcadesCourtArt.js';
import { counterOutfit } from '../game/mosaicCounter.js';

const controls=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];
const events={hunt:['Envol','In flight'],beat:['Résonance','Resonance'],tide:['Marée','Tide']};

function Room({plan,s,previous,progress,paused,walk,title}){
  const walker=useWalker();
  const scene=useRef(null),base=useRef(null),upper=!!s.court.upper;
  useLayoutEffect(()=>{
    const canvas=scene.current.ownerDocument.createElement('canvas');
    canvas.width=544;canvas.height=432;
    (upper?paintGalleryBase:paintCourtBase)(canvas.getContext('2d'),plan);
    base.current=canvas;
    return ()=>{canvas.width=0;base.current=null;};
  },[plan,upper]);
  useLayoutEffect(()=>{
    if(paused)return;
    const c=scene.current.getContext('2d'),outfit={...counterOutfit(progress),walker};
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    const start=performance.now();
    let frame,last=0;
    function draw(ms){
      if(ms-last>40 || !last){
        const mix=still.matches?1:Math.min(1,Math.max(0,ms-start)/100);
        (upper?paintGallery:paintCourt)(c,plan,s,base.current,outfit,previous,mix,still.matches?0:ms*.06);
        last=ms;
      }
      if(!still.matches)frame=requestAnimationFrame(draw);
    }
    function render(){
      cancelAnimationFrame(frame);
      last=0;
      draw(performance.now());
    }
    render();
    still.addEventListener('change',render);
    return ()=>{cancelAnimationFrame(frame);still.removeEventListener('change',render);};
  },[plan,s,previous,progress,paused,upper,walker]);
  function pick(e){
    const c=e.currentTarget,r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;
    const tile=courtPick(x,Math.min(399,y));
    const stall=upper && courtFor(plan).gallery.stalls.find(stall=>Math.abs(stall.actor-tile)<=1);
    walk(stall?stall.at:tile);
  }
  return <div className="arc-ride arc-court">
    <canvas ref={scene} width="544" height="432" aria-label={title} onClick={pick}/>
  </div>;
}

function GalleryPanel({plan,s,lang,act,queue,hint,exhausted}){
  const g=courtFor(plan).gallery,goal=courtGoal(courtFor(plan),s);
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a,n=s.favor||0;
  const near=goal.at===s.court.at,choice=near&&n===2;
  const part=n?g.trade[s.order+4][i]:'';
  const client=g.stalls[2*s.wing].job[i],dest=g.stalls[2-2*s.wing];
  const order=t('Commande de ','Order from ')+client+' · '+part;
  const lines=[
    t('Parle au premier habitant pour prendre la commande du quartier.','Speak to the first resident to take a local order.'),
    order+t('. Passe à l’atelier.','. Visit the workshop.'),
    t('Quelle pièce dois-je préparer ?','Which item should I prepare?'),
    part+t(' en main. Remets la pièce à la personne indiquée.',' ready. Hand it to the marked resident.'),
    t('Merci ! La navette partira sans attendre. Redescends et termine la livraison dans la rue.',
      'Thank you! Your shuttle will leave immediately. Head down and finish the street delivery.')
  ];
  const verbs=[t('Parler','Talk'),t('Commander','Order'),t('Rappel','Reminder'),t('Remettre','Hand over'),t('Descendre','Go down')];
  return <section className="arc-atrium">
    <div className="arc-state"><b>{t('Étage','Upper floor')} · {n}/4</b><span>{s.turn}/{arcLimit}</span><b>◉ {n===4?'✓':n+1}</b></div>
    <strong>{g.trade[0][i]}</strong>
    <div className="arc-goal" role="status"><strong>{goal.stair?t('Service rendu','Order filled'):goal.job[i]+' · '+goal.place[i]}</strong>
      <span>{exhausted?t('Tournée terminée.','Shift over.'):hint||lines[n]}</span>
    </div>
    {choice && <div className="arc-doors arc-supplies">{g.trade.slice(4).map((part,k)=>
      <button key={k} type="button" data-arcade-key={k+1} onClick={()=>act(String(k+1))}>{k+1} · {part[i]}</button>)}</div>}
    <div className="arc-commands">
      <button type="button" className="arc-main" data-arcade-go onClick={()=>act('G')}>
        {exhausted?t('Recommencer','Restart'):queue?t('Arrêter','Stop'):near?verbs[n]+(n===4?' · H':' · E'):t('Rejoindre','Walk to')+' · G'}
      </button>
      <button type="button" data-arcade-key="H" data-ready={s.court.at===galleryStair} onClick={()=>act('H')}>Atrium · H</button>
    </div>
    <div className="arc-keys">
      {controls.map(([key,symbol,fr,en])=><button type="button" key={key} data-arcade-key={key} aria-label={t(fr,en)}
        onClick={()=>act(key)}>{symbol}</button>)}
      <button type="button" data-arcade-key="W" onClick={()=>act('W')}>{t('Attendre','Wait')} · T</button>
    </div>
    <p className="arc-token">{n===4?plan.gates[s.wing].caption[i]:t('Destination','Destination')+' · '+dest.place[i]}</p>
    <p>{t('Touche un comptoir pour y aller. Escalier bleu vers le vitrail.','Tap a stall to walk there. Blue stairs lead back to the glass.')}</p>
  </section>;
}

export function MosaicArcadesCourt({plan,s,lang,paused,exhausted,progress,previous,act,walk,queue,hint}){
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const room=courtFor(plan),goal=courtGoal(room,s),n=s.attuned||0;
  if(s.court.upper)return <>
    <Room plan={plan} s={s} previous={previous} progress={progress} paused={paused} walk={walk} title={room.gallery.trade[0][i]}/>
    <GalleryPanel plan={plan} s={s} lang={lang} act={act} queue={queue} hint={hint} exhausted={exhausted}/>
  </>;
  const exit=courtDoors.indexOf(s.court.at),open=exit>=0 && (s.overture||exit===s.court.home);
  const close=goal.at===s.court.at;
  const notice=s.overture?(s.favor===4?t('Service rendu. Sors et termine la livraison.','Order filled. Leave and finish the delivery.'):
    t('H · monte à l’étage par le vitrail pour aider les habitants ou choisis ta sortie.','H · climb through the glass to help the residents, or pick an exit.')):
    goal.stage?s.carry?t('Porte la perle à la vasque centrale.','Take the pearl to the central basin.'):t('Réveille le vitrail pour ouvrir les trois portes.','Awaken the stained glass to open all three doors.'):
    room.kind==='hunt'?t('Intercepte la luciole dorée. Elle change de dalle tous les trois tours.','Catch the gold firefly. It moves every three turns.'):
    room.kind==='beat'?t('Accorde le socle pendant l’éclair doré. Le chiffre rouge indique l’attente.','Tune the plinth during the gold flash. Red numbers count down.'):
    t('Recueille la perle. Les ponts changent tous les trois tours.','Collect the pearl. Bridges switch every three turns.');
  const action=s.overture?t('Sortir','Exit'):goal.stage?s.carry?t('Déposer','Deposit'):t('Éveiller','Awaken'):
    room.kind==='beat'?t('Accorder','Tune'):t('Capturer','Catch');
  const label=s.overture?t('Passage ouvert','Passage open'):goal.stage?t('Vitrail','Stained glass'):goal.site.name[i];
  const note=goal.site?.text[i]??plan.gates[s.wing].caption[i];
  return <>
    <Room plan={plan} s={s} previous={previous} progress={progress} paused={paused} walk={walk} title={room.title[i]}/>
    <section className="arc-atrium">
      <div className="arc-state"><b>{events[room.kind][i]} · {n}/3</b><span>{s.turn}/{arcLimit}</span><b>{s.overture?'✓':s.carry?'◆':'◇'}</b></div>
      <strong>{room.title[i]}</strong>
      <div className="arc-goal" role="status"><strong>{label}</strong>
        <span>{exhausted?t('Tournée terminée.','Shift over.'):hint||notice}</span>
      </div>
      <div className="arc-commands">
        <button type="button" className="arc-main" data-arcade-go onClick={()=>act('G')}>
          {exhausted?t('Recommencer','Restart'):queue?t('Arrêter','Stop'):s.overture&&open?action+' · B':
            close?(goal.ready?action+' · E':t('Attendre','Wait')+' · T'):t('Rejoindre','Walk to')+' · G'}
        </button>
        <button type="button" data-arcade-key="B" onClick={()=>act('B')}>{open?t('Sortir','Exit'):t('Retour','Back')} · B</button>
        {s.overture && <button type="button" className="arc-stair" data-arcade-key="H" data-ready={s.court.at===room.stage}
          onClick={()=>act('H')}>{t('Étage','Up')} · H{s.favor===4?' ✓':''}</button>}
      </div>
      <div className="arc-keys">
        {controls.map(([key,symbol,fr,en])=><button type="button" key={key} data-arcade-key={key} aria-label={t(fr,en)}
          onClick={()=>act(key)}>{symbol}</button>)}
        <button type="button" data-arcade-key="W" onClick={()=>act('W')}>{t('Attendre','Wait')} · T</button>
      </div>
      {s.overture && <div className="arc-doors">{plan.shops.map(({k,label})=>
        <button key={k} type="button" data-arcade-door={k} aria-pressed={k===exit}
          onClick={()=>k===exit?act('B'):walk(courtDoors[k])}>{k+1} · {label[i]}</button>)}</div>}
      <p className="arc-token">{note}</p>
      <p>{t('Vise une dalle pour marcher. Le guide attend l’ouverture des ponts.','Tap a tile to walk. The guide waits for bridges to open.')}</p>
    </section>
  </>;
}
