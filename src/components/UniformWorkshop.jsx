import React,{useEffect,useMemo,useRef,useState} from 'react';
import { fieldUniforms } from '../game/expeditionMantles.js';
import { paintUniform } from '../game/nexusUniformArt.js';
import { outfitPose } from '../game/nexusPatrolFrames.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { PalettePreview } from './PaletteWardrobe.jsx';
import './UniformWorkshop.css';

const natural={id:'default'};
const reduced=createReducedMotionReader();
const poses={
  idle:['Repos','Idle'],run:['Course','Run'],attack:['Frappe','Attack'],defense:['Garde','Guard'],
  special:['Spéciale','Special'],hit:['Impact','Hit'],jump:['Saut','Jump']
};
function Cloth({item,pose,view,playing}){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas.getContext('2d');
    let t=0;
    function draw(){
      const {row,col}=outfitPose({state:pose},t);
      ctx.clearRect(0,0,192,192);
      ctx.save();ctx.scale(2,2);
      if(view!=='front')paintUniform(ctx,item,row,col,false);
      if(view!=='back')paintUniform(ctx,item,row,col,true);
      ctx.restore();
      t+=5;
    }
    draw();
    if(playing){
      const timer=setInterval(draw,84);
      return ()=>clearInterval(timer);
    }
  },[item,pose,view,playing]);
  return <canvas aria-hidden="true" ref={ref} width={192} height={192} />;
}

export default function UniformWorkshop({actor,lang,selectedId,onSelect}){
  const [pose,setPose]=useState('idle');
  const [view,setView]=useState('actor');
  const [animate,setAnimate]=useState(false);
  const items=fieldUniforms(actor);
  const fr=lang==='fr';
  const base=useMemo(()=>{
    const copy={...actor};
    for(const key of ['sentinelId','nexusOutfitId','mantleId','fieldCollection','disciplineSpriteId','activeSkin','wardrobeEffect','inlay'])delete copy[key];
    return copy;
  },[actor]);
  if(!items.length)return null;
  const item=items[0],wearable=item.type<4;
  const playing=animate&&!reduced();
  return <section className="uniform-workshop" aria-label={fr?'Atelier de coupe':'Fitting room'}>
    <header>
      <h4>{item.crew?(fr?'Équipement de la doublure':'Stand-in fitting'):wearable?
        (fr?'Tenues ajustées':'Fitted outfits'):item.type===4?
        (fr?'Équipement du châssis':'Chassis fittings'):(fr?'Équipement périphérique':'Companion devices')}</h4>
      <span>{fr?'2 modèles inclus':'2 included patterns'}</span>
    </header>
    <p>{item.crew?
      (fr?'Ces pièces équipent la doublure du Nexus. Le dessin du personnage reste en révision.':'These pieces fit the Nexus stand-in. The character artwork remains under review.'):
      wearable?(fr?'Les coutures suivent le sprite existant pendant le mouvement.':'The seams follow the existing sprite during motion.'):
      (fr?'Les modules encadrent la silhouette existante et laissent le centre dégagé.':'These modules frame the existing silhouette and keep its centre clear.')}</p>
    <div className="uniform-tools">
      <select aria-label={fr?'Vue du modèle':'Pattern view'} value={view} onChange={event=>setView(event.target.value)}>
        <option value="actor">{fr?'En jeu':'In play'}</option>
        <option value="both">{fr?'Pièces':'Pieces'}</option>
        <option value="front">{fr?'Avant seul':'Front only'}</option>
        <option value="back">{fr?'Dos seul':'Back only'}</option>
      </select>
      <select aria-label={fr?'Geste du porteur':'Wearer pose'} value={pose} onChange={event=>setPose(event.target.value)}>
        {Object.entries(poses).map(([id,labels])=><option key={id} value={id}>{labels[fr?0:1]}</option>)}
      </select>
      {!reduced() && <button type="button" onClick={()=>setAnimate(!playing)}>
        {playing?(fr?'Arrêter':'Stop'):(fr?'Animer':'Animate')}</button>}
    </div>
    <div className="uniform-pair">
      {items.map(choice=>{
        const active=selectedId===choice.id;
        return <article key={choice.id} data-equipped={active} style={{'--thread':choice.thread}}>
          <small>{choice.guest?choice.host:'Nexus'}</small>
          <strong>{choice.name[lang]}</strong>
          {view==='actor'?<PalettePreview actor={{...base,mantleId:choice.id}} skin={natural} size={192}
            pose={pose} animate={playing}/>:<Cloth item={choice} pose={pose} view={view} playing={playing}/>}
          <span>{fr?'Fermoir':'Clasp'} · {choice.symbolName[lang]}</span>
          {onSelect&&<button type="button" aria-pressed={active} data-uniform={choice.guest?'cross':'nexus'}
            onClick={()=>onSelect(active?null:choice.id)}>
            {active?(fr?'Retirer':'Remove'):(fr?'Équiper':'Equip')}
          </button>}
        </article>;
      })}
    </div>
    {fr&&<p>{'Motif du porteur · '+item.motif}</p>}
  </section>;
}
