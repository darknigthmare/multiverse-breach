import React,{useLayoutEffect,useRef} from 'react';
import { arcLimit } from '../game/mosaicArcades.js';
import { courtFor, courtGoal, courtDoors } from '../game/mosaicArcadesCourt.js';
import { paintCourtBase, paintCourt, courtPick } from '../game/mosaicArcadesCourtArt.js';
import { counterOutfit } from '../game/mosaicCounter.js';

const controls=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];
const events={hunt:['Envol','In flight'],beat:['Résonance','Resonance'],tide:['Marée','Tide']};

function Room({plan,s,previous,progress,paused,walk,title}){
  const scene=useRef(null),base=useRef(null);
  useLayoutEffect(()=>{
    const canvas=scene.current.ownerDocument.createElement('canvas');
    canvas.width=544;canvas.height=432;
    paintCourtBase(canvas.getContext('2d'),plan);
    base.current=canvas;
    return ()=>{canvas.width=0;base.current=null;};
  },[plan]);
  useLayoutEffect(()=>{
    if(paused)return;
    const c=scene.current.getContext('2d'),outfit=counterOutfit(progress);
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    const start=performance.now();
    let frame,last=0;
    function draw(ms){
      if(ms-last>40 || !last){
        const mix=still.matches?1:Math.min(1,Math.max(0,ms-start)/100);
        paintCourt(c,plan,s,base.current,outfit,previous,mix,still.matches?0:ms*.06);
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
  },[plan,s,previous,progress,paused]);
  function pick(e){
    const c=e.currentTarget,r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;
    walk(courtPick(x,Math.min(399,y)));
  }
  return <div className="arc-ride arc-court">
    <canvas ref={scene} width="544" height="432" aria-label={title} onClick={pick}/>
  </div>;
}

export function MosaicArcadesCourt({plan,s,lang,paused,exhausted,progress,previous,act,walk,queue,hint}){
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const room=courtFor(plan),goal=courtGoal(room,s),n=s.attuned||0;
  const exit=courtDoors.indexOf(s.court.at),open=exit>=0 && (s.overture||exit===s.court.home);
  const close=goal.at===s.court.at;
  const notice=s.overture?t('Trois portes ouvertes. Choisis ta sortie, puis termine la livraison.','All three doors open. Pick an exit, then finish the delivery.'):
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
