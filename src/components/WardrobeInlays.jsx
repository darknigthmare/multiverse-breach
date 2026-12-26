import React,{useState} from 'react';
import { PalettePreview } from './PaletteWardrobe.jsx';
import { wardrobeInlays, wardrobeInsignia } from '../game/wardrobe.js';
import './WardrobeInlays.css';

const origin={id:'default'};
const cuts={
  armure:['Plastron','Chest plate'],tenue:['Empiècement','Fabric insert'],civil:['Galon','Braid'],
  scène:['Parement de scène','Stage facing'],machine:['Incrustation','Inlaid panel'],
  créature:['Reflet de contour','Edge light'],objet:['Cartouche','Nameplate'],
  ensemble:['Liseré collectif','Ensemble trim'],écho:['Reflet spectral','Spectral light'],
  mascotte:['Liseré','Edging']
};
const labels={
  badge:['Insigne','Badge'],nexus:['Nexus','Nexus'],cross:['Crossover','Crossover'],convergence:['Convergence','Convergence'],
  expedition:['Expédition','Expedition'],nocturne:['Nocturne','Nocturne'],commando:['Commando','Commando']
};

export default function WardrobeInlays({actor,lang,selectedId,onSelect,inventory}){
  const [picked,choose]=useState(null);
  const [pose,setPose]=useState('idle');
  const [animate,setAnimate]=useState(false);
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const items=wardrobeInlays(actor,inventory);
  if(!items.length || actor.sourceLocked || actor.sourceSceneId)return null;
  const badges=wardrobeInsignia(actor,inventory);
  const all=[...items,...badges];
  const current=all.find(item=>item.id===selectedId && item.unlocked);
  const chosen=all.find(item=>item.id===picked) || current || items[0];
  const base={...actor};
  // Compare against the same palette and animation. Static outfits and
  // ground effects use the same equipment slot, so both previews omit them.
  for(const key of ['sentinelId','nexusOutfitId','mantleId','fieldCollection','disciplineSpriteId','activeSkin','wardrobeEffect','inlay'])delete base[key];
  const face={...base,inlay:chosen};
  return <section className="inlay-room" aria-label={t('Atelier des finitions','Trim workshop')}
      style={{'--thread':chosen.thread,'--cloth':chosen.cloth}}>
    <header>
      <h4>{t('Atelier des finitions','Trim workshop')}</h4>
      <span>{all.filter(it=>it.right && it.unlocked).length}/{4+badges.length} · {t('Portail','Portal')}</span>
    </header>
    <div className="inlay-looks">
      <figure><PalettePreview actor={base} skin={origin} size={180} pose={pose} animate={animate}/>
        <figcaption>{t('Sans finition','Untrimmed')}</figcaption></figure>
      <figure><PalettePreview key={chosen.id} actor={face} skin={origin} size={180} pose={pose} animate={animate}/>
        <figcaption>{labels[chosen.key][i]}</figcaption></figure>
    </div>
    <div className="inlay-motion">
      <select aria-label={t('Pose à comparer','Compare pose')} value={pose} onChange={e=>setPose(e.target.value)}>
        {Object.entries({idle:['Repos','Idle'],run:['Course','Run'],attack:['Attaque','Attack'],defense:['Garde','Guard']})
          .map(([key,label])=><option key={key} value={key}>{label[i]}</option>)}
      </select>
      <button type="button" aria-pressed={animate} onClick={()=>setAnimate(!animate)}>{animate?t('Arrêter','Stop'):t('Animer','Animate')}</button>
    </div>
    <div className="inlay-samples">
      {items.map(item=><button type="button" key={item.id} data-inlay={item.key}
        aria-pressed={item===chosen} onClick={()=>choose(item.id)}>
        <svg viewBox="0 0 7 7" width="28" height="28" aria-hidden="true">
          <rect fill={item.cloth} width="7" height="7" rx="1"/>
          {item.mark.map((mask,y)=>[16,8,4,2,1].map((bit,x)=>mask&bit?
            <rect key={x} x={x+1} y={y+1} width={1} height={1} fill={item.thread}/>:null))}
        </svg>
        <span>{labels[item.key][i]}<small>{item===current?t('Équipé','Equipped'):!item.right?
            t('Inclus','Included'):item.unlocked?t('Disponible','Available'):t('À débloquer','Locked')}</small></span>
      </button>)}
    </div>
    {badges.length>0 && <label className="inlay-extras">
      {t('Insignes d’archive · droit associé','Archive badges · matching right')}
      <select value={chosen.key==='badge'?chosen.id:''} onChange={e=>choose(e.target.value||items[0].id)}>
        <option value="">{t('Choisir un insigne','Select a badge')}</option>
        {badges.map(b=><option key={b.id} value={b.id}>{b.unlocked?'✓ ':''}{b.sourceName[lang]}</option>)}
      </select>
    </label>}
    <div aria-live="polite">
      {chosen.key==='badge' && <p>{t('Insigne original A.R.C.A. offert avec ce droit. La tenue de référence reste en attente.',
        'An original A.R.C.A. badge comes with this entitlement. The referenced outfit remains pending.')}</p>}
      <strong>{cuts[chosen.cut][i]} · {chosen.name[lang]}</strong>
      <p>{!chosen.unlocked?t('À obtenir dans le booster de ce personnage ou dans le multivers.','Find the matching right in this character’s booster or the multiverse.'):
        t('Se porte sur le sprite de base et conserve ta palette. Remplace la tenue ou l’effet actuel.',
          'Applied to the base sprite with your palette. Replaces the current outfit or effect.')}</p>
    </div>
    <button className="inlay-wear" data-inlay-wear="" type="button" disabled={!chosen.unlocked}
      onClick={()=>onSelect(chosen===current?null:chosen.id)}>
      {chosen===current?t('Retirer la finition','Remove trim'):t('Équiper la finition','Equip trim')}
    </button>
  </section>;
}
