import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import { crossingParts, crossingLabels, paintWovenBadge, readRigCode, rigCode } from '../game/crossingParts.js';
import { crossingSuits, crossingFittings, resolveCrossingSuit, changeCrossingRig } from '../game/crossingSuits.js';
import { crossingColours,paintCrossingSuit } from '../game/crossingSuitArt.js';
import { enamelQueue } from '../game/crossingFinishQueue.js';
import { suitLight } from '../game/crossingEnamel.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { DISPLAY_PREFERENCES_EVENT } from '../game/displayPreferences.js';
import './CrossingWorkshop.css';

const reduced=createReducedMotionReader();
const actions=[
  ['Repos','Idle'],['Course','Run'],['Saut','Jump'],['Frappe','Strike'],
  ['Spéciale','Special'],['Garde','Guard'],['Impact','Hit'],['Chute','Fall']
];
const samples=[0,2,3,4,4,2,2,7];
function SuitPreview({item,skin,row,playing,sky}) {
  const view=useRef(null);
  useLayoutEffect(()=>{
    const c=view.current.getContext('2d');
    let raf,cancel,last=-1;
    function draw(ms){
      const motion=playing && !reduced();
      const f=motion?Math.floor(ms/[152,86,103,84,86,125,94,129][row])%8:samples[row];
      if(f!==last){
        c.setTransform(2,0,0,2,0,0);
        c.clearRect(0,0,224,200);
        paintCrossingSuit(c,item,row,f,'all',skin);
        cancel?.();
        if(sky&&!motion)cancel=enamelQueue.submit(c,item.finish,crossingColours(item,skin),{sky,scale:2});
        last=f;
      }
      if(motion)raf=requestAnimationFrame(draw);
    }
    draw(performance.now());
    return ()=>{cancelAnimationFrame(raf);cancel?.();};
  },[row,item,skin,playing,sky]);
  return <canvas aria-hidden="true" width="448" height="400" ref={view}/>;
}

const partTitles=[['Casque','Helmet'],['Module dorsal','Back unit'],['Outil','Tool']];

function SuitPass({item,skin,lang}){
  const ref=useRef(null);
  useLayoutEffect(()=>{
    paintWovenBadge(ref.current.getContext('2d'),item.mark,crossingColours(item,skin));
  },[item,skin]);
  return <div className="crossing-gear" data-crossing-tool={item.rig[2]}>
    <canvas ref={ref} width={144} height={144} aria-hidden="true"/>
    <span>{crossingLabels(item,lang).join(' · ')}</span>
  </div>;
}

function RigDrawer({item,stock,lang,change}) {
  const fr=lang==='fr',i=fr?0:1;
  const code=rigCode(item.rig);
  const [input,setInput]=useState(code),[saved,setSaved]=useState(null);
  const valid=readRigCode(input);
  function set(next) {
    const result=change(next);
    if(!result)return;
    setInput(next);
    setSaved(result.saved);
  }
  function swap(index,value) {
    const rig=[...item.rig];
    rig[index]=Number(value);
    set(rigCode(rig));
  }
  return <details className="crossing-fit" data-fit={item.guest?'cross':'home'}>
    <summary>{fr?'Retouches':'Fittings'} <b>{code}</b></summary>
    {crossingParts.map((row,j)=><label key={j}>{partTitles[j][i]}
      <select value={item.rig[j]} onChange={e=>swap(j,e.target.value)} data-fit-part={j}>
        {row.map((pair,n)=><option key={n} value={n}>{n+1} · {pair[i]}</option>)}
      </select>
    </label>)}
    <label>{fr?'Code de la Bible':'Pattern book code'}
      <input type="text" spellCheck={false} autoComplete="off" maxLength={7} data-fit-code
        placeholder="01-12-8" value={input} aria-invalid={!valid}
        onChange={e=>setInput(e.target.value)}
        onKeyDown={e=>{
          e.stopPropagation();
          if(e.key==='Enter'){e.preventDefault();if(valid)set(input);}
          if(e.key==='Escape'){e.preventDefault();setInput(code);}
        }}/>
    </label>
    <div role="status">{!valid?(fr?'Format attendu 01-12-8':'Use the format 01-12-8'):
      saved===false?(fr?'Stockage refusé. Montage actif dans cet onglet.':'Storage unavailable. Active in this tab.'):
      (fr?'Réglage sur cet appareil':'Device setting')}</div>
    <button type="button" disabled={!valid||input===code} data-fit-apply onClick={()=>set(input)}>
      {fr?'Appliquer le code':'Apply code'}
    </button>
    <button type="button" data-fit-reset disabled={item===stock&&input===code} onClick={()=>set(rigCode(stock.rig))}>
      {fr?'Montage d’origine':'Original fittings'}
    </button>
  </details>;
}

function Rack({actor,stock,lang,pose,playing,active,onSelect,sky}) {
  const fr=lang==='fr';
  const original=Object.hasOwn(crossingFittings,actor.id);
  const [item,setItem]=useState(()=>resolveCrossingSuit(actor,stock.id)||stock);
  function change(code) {
    const result=changeCrossingRig(actor,stock.id,code);
    if(result)setItem(result.item);
    return result;
  }
  return <article data-equipped={active} style={{'--alloy':item.thread,'--dyestuff':item.cloth}}>
    <small>{item.guest?'Crossover':'Nexus'}</small>
    <div className="crossing-silhouette">
      <SuitPreview item={item} skin={actor.spritePalette} row={pose} playing={playing} sky={original?sky:null}/>
    </div>
    <strong>{item.name[lang]}</strong><span>{item.host}</span>
    {original&&<SuitPass item={item} skin={actor.spritePalette} lang={lang}/>}
    <button type="button" aria-pressed={active} onClick={()=>onSelect(active?null:item.id)}
      data-crossing={item.guest?'cross':'home'}>
      {active?(fr?'Retirer':'Remove'):(fr?'Équiper':'Equip')}
    </button>
    {original&&<RigDrawer item={item} stock={stock} lang={lang} change={change}/>}
  </article>;
}

export default function CrossingWorkshop({actor,lang,selectedId,onSelect}) {
  const [pose,setPose]=useState(0),[playing,setPlaying]=useState(false),[still,setStill]=useState(reduced);
  const [sky,setSky]=useState(suitLight);
  const items=crossingSuits(actor);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>{setStill(reduced());setPlaying(false);setSky(suitLight());};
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
      {items.map(stock=><Rack key={stock.id} actor={actor} stock={stock} lang={lang}
        active={selectedId===stock.id} pose={pose} sky={sky} playing={playing} onSelect={onSelect}/>)}
    </div>
    <p>{fr?'Ces deux armures du Nexus recouvrent le corps entier. Elles gardent ta palette et tes capacités.':'Both Nexus shells cover the entire body. They keep your colours and abilities.'}</p>
    {Object.hasOwn(crossingFittings,actor.id)&&<p>{fr?
      'Les retouches suivent la tenue équipée et le pilote du kart. La Relève prête les modèles d’origine.':
      'Fittings follow the equipped suit and kart pilot. The Hiking Crew lends the original sets.'}</p>}
  </section>;
}
