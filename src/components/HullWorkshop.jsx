import React,{useState} from 'react';
import { hullsFor } from '../game/nexusHullPlans.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { PalettePreview } from './PaletteWardrobe.jsx';
import './UniformWorkshop.css';

const natural={id:'default'};
const reduced=createReducedMotionReader();
const actions={
  idle:['Repos','Idle'],run:['Course','Run'],jump:['Saut','Jump'],attack:['Frappe','Attack'],
  special:['Spéciale','Special'],defense:['Garde','Guard'],hit:['Impact','Hit'],dead:['Repli','Fold']
};
export default function HullWorkshop({actor,lang,selectedId,onSelect}){
  const [pose,setPose]=useState('idle');
  const [playing,setPlaying]=useState(false);
  const items=hullsFor(actor),fr=lang==='fr';
  if(!items.length)return null;
  const base={...actor};
  for(const key of ['nexusOutfitId','mantleId','fieldCollection','disciplineSpriteId','activeSkin','wardrobeEffect','inlay'])delete base[key];
  return <section className="hull-workshop" aria-label={fr?'Coques intégrales':'Full hulls'}>
    <header>
      <h4>{items[0].agent}</h4>
      <span>{fr?'Deux coques intégrales incluses':'Two full hulls included'}</span>
    </header>
    <p>{fr?'Ces deux silhouettes appartiennent à la doublure du Nexus. Le dessin du personnage reste en révision.':
      'Both bodies belong to the Nexus stand-in. The character artwork remains under review.'}</p>
    <div className="uniform-tools">
      <select aria-label={fr?'Posture de la coque':'Hull pose'} value={pose} onChange={event=>setPose(event.target.value)}>
        {Object.entries(actions).map(([id,labels])=><option key={id} value={id}>{labels[fr?0:1]}</option>)}
      </select>
      {!reduced() && <button type="button" aria-pressed={playing} onClick={()=>setPlaying(!playing)}>
        {playing?(fr?'Arrêter':'Stop'):(fr?'Animer':'Animate')}</button>}
    </div>
    <div className="uniform-pair">
      {items.map(choice=>{
        const active=selectedId===choice.id;
        return <article key={choice.id} data-equipped={active} style={{'--thread':'#'+choice.pigments.slice(-6)}}>
          <small>{choice.series?(fr?'Archipel':'Archipelago'):(fr?'Aiguillage':'Switchyard')}</small>
          <strong>{choice.name[lang]}</strong>
          <PalettePreview actor={{...base,sentinelId:choice.id}} skin={natural} size={192} pose={pose} animate={playing&&!reduced()}/>
          <span>{choice.story[lang]}</span>
          <button type="button" aria-pressed={active} data-hull={choice.series?'reef':'rail'}
            onClick={()=>onSelect(active?null:choice.id)}>
            {active?(fr?'Retirer':'Remove'):(fr?'Équiper':'Equip')}
          </button>
        </article>;
      })}
    </div>
  </section>;
}
