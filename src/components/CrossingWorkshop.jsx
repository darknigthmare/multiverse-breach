import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import { crossingSuits } from '../game/crossingSuits.js';
import { paintCrossingSuit } from '../game/crossingSuitArt.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { DISPLAY_PREFERENCES_EVENT } from '../game/displayPreferences.js';
import './CrossingWorkshop.css';

const reduced=createReducedMotionReader();
const actions=[
  ['Repos','Idle'],['Course','Run'],['Saut','Jump'],['Frappe','Strike'],
  ['Spéciale','Special'],['Garde','Guard'],['Impact','Hit'],['Chute','Fall']
];
const samples=[0,2,3,4,4,2,2,7];
function SuitPreview({item,skin,row,playing}) {
  const view=useRef(null);
  useLayoutEffect(()=>{
    const c=view.current.getContext('2d');
    let raf,last=-1;
    function draw(ms){
      const motion=playing && !reduced();
      const f=motion?Math.floor(ms/[152,86,103,84,86,125,94,129][row])%8:samples[row];
      if(f!==last){
        c.setTransform(2,0,0,2,0,0);
        c.clearRect(0,0,224,200);
        paintCrossingSuit(c,item,row,f,'all',skin);
        last=f;
      }
      if(motion)raf=requestAnimationFrame(draw);
    }
    draw(performance.now());
    return ()=>cancelAnimationFrame(raf);
  },[row,item,skin,playing]);
  return <canvas aria-hidden="true" width="448" height="400" ref={view}/>;
}

export default function CrossingWorkshop({actor,lang,selectedId,onSelect}) {
  const [pose,setPose]=useState(0),[playing,setPlaying]=useState(false),[still,setStill]=useState(reduced);
  const items=crossingSuits(actor);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>{setStill(reduced());setPlaying(false);};
    media.addEventListener('change',update);
    window.addEventListener(DISPLAY_PREFERENCES_EVENT,update);
    return ()=>{
      media.removeEventListener('change',update);
      window.removeEventListener(DISPLAY_PREFERENCES_EVENT,update);
    };
  },[]);
  if(!items.length)return null;
  const fr=lang==='fr',i=fr?0:1;
  const title=fr?'Les Passeurs':'The Ferrymen';
  return <section className="crossing-room" aria-label={title} data-crossing-room={actor.id}>
    <header>
      <div><small>{fr?'ÉQUIPEMENT DE TERRAIN':'FIELD EQUIPMENT'}</small><h4>{title}</h4></div>
      <div className="crossing-tools">
        <select value={pose} onChange={e=>setPose(Number(e.target.value))} data-crossing-pose
          aria-label={fr?'Mouvement du passeur':'Ferryman motion'}>
          {actions.map((labels,k)=><option value={k} key={k}>{labels[i]}</option>)}
        </select>
        {!still && <button type="button" aria-pressed={playing} data-crossing-play onClick={()=>setPlaying(!playing)}>
          {playing?(fr?'Arrêter':'Stop'):(fr?'Animer':'Animate')}</button>}
      </div>
    </header>
    <div className="crossing-racks">
      {items.map(item=>{
        const active=selectedId===item.id;
        return <article key={item.id} data-equipped={active} style={{'--alloy':item.thread,'--dyestuff':item.cloth}}>
          <small>{item.guest?'Crossover':'Nexus'}</small>
          <div className="crossing-silhouette">
            <SuitPreview item={item} skin={actor.spritePalette} row={pose} playing={playing}/>
          </div>
          <strong>{item.name[lang]}</strong><span>{item.host}</span>
          <button type="button" aria-pressed={active} onClick={()=>onSelect(active?null:item.id)}
            data-crossing={item.guest?'cross':'home'}>
            {active?(fr?'Retirer':'Remove'):(fr?'Équiper':'Equip')}
          </button>
        </article>;
      })}
    </div>
    <p>{fr?'Ces deux armures du Nexus recouvrent le corps entier. Elles gardent ta palette et tes capacités.':'Both Nexus shells cover the entire body. They keep your colours and abilities.'}</p>
  </section>;
}
