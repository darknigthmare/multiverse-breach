import React,{useState} from 'react';
import { PalettePreview } from './PaletteWardrobe.jsx';
import { expeditionMantles } from '../game/expeditionMantles.js';
import './ExpeditionWardrobe.css';

const origin={id:'default'};
const poses={idle:['Repos','Idle'],run:['Course','Run'],attack:['Attaque','Attack'],defense:['Garde','Guard']};

export default function ExpeditionWardrobe({actor,lang,onSelect,selectedId}){
  const [pose,setPose]=useState('idle');
  const [animate,setAnimate]=useState(false);
  const items=expeditionMantles(actor);
  if(!items.length || actor.sourceLocked || actor.sourceSceneId)return null;
  const fr=lang==='fr';
  const base={...actor};
  for(const key of ['nexusOutfitId','mantleId','fieldCollection','disciplineSpriteId','activeSkin','wardrobeEffect','inlay'])delete base[key];
  return <section className="expedition-room" aria-label={fr?'Collection Expéditions':'Expedition collection'}>
    <header>
      <h4>{items[0].name[lang]}</h4>
      <small>{fr?'Expéditions · Duo inclus':'Expeditions · Included pair'}</small>
    </header>
    <div className="expedition-line">
      {items.map(piece=>{
        const equipped=selectedId===piece.id;
        return <article key={piece.id} data-equipped={equipped}
            style={{'--thread':piece.thread,'--cloth':piece.cloth}}>
          <strong>{piece.guest?'Crossover':'Nexus'}</strong>
          <PalettePreview actor={{...base,mantleId:piece.id}} skin={origin}
            size={182} animate={animate} pose={pose} />
          <b>{piece.style[lang]}</b>
          <small>{piece.guest||fr?piece.host:'Convergence Nexus'}</small>
          <button type="button" aria-pressed={equipped} data-mantle={piece.guest?'cross':'nexus'}
              onClick={()=>onSelect(equipped?null:piece.id)}>
            {equipped ? (fr?'✓ Retirer':'✓ Remove') : (fr?'Équiper':'Equip')}
          </button>
        </article>;
      })}
    </div>
    <div className="expedition-actions">
      <select value={pose} aria-label={fr?'Posture':'Pose'} onChange={event=>setPose(event.target.value)}>
        {Object.entries(poses).map(([id,label])=><option value={id} key={id}>{label[fr?0:1]}</option>)}
      </select>
      <button type="button" aria-pressed={animate} onClick={()=>setAnimate(!animate)}>
        {animate?(fr?'Arrêter':'Stop'):(fr?'Animer':'Animate')}
      </button>
    </div>
    <p>{fr?'Ces pièces suivent les mouvements du personnage et reprennent sa palette. Elles remplacent la tenue ou la finition équipée.'
      :'These pieces move with the character and inherit their palette. They replace the current outfit or trim.'}</p>
  </section>;
}
