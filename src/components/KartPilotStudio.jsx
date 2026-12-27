import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import { resolveCrossingSuit } from '../game/crossingSuits.js';
import { pilotActions,pilotCell,pilotPlanes,paintSeatedPilot,pilotSheet } from '../game/kart/kartPilotArt.js';
import './KartPilotStudio.css';

function savePilot(item,layer,skin) {
  const page=pilotSheet(document.createElement('canvas'),item,layer,skin);
  page.toBlob(blob=>{
    if(!blob)return;
    const href=URL.createObjectURL(blob);
    const link=document.createElement('a');
    link.href=href;
    link.download=[item.heroId,item.guest?'cross':'home','kart',layer].join('-')+'.png';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(href),30000);
  });
}
export default function KartPilotStudio({spec,lang,choice,onChange,stored=true,guide=false}) {
  const view=useRef(null);
  const [pose,setPose]=useState(0),[direction,setDirection]=useState(3);
  const [spin,setSpin]=useState(false),[layer,setLayer]=useState('all');
  const i=lang==='fr'?0:1,t=(fr,en)=>i?en:fr;
  const item=resolveCrossingSuit({id:spec.heroId,universe:spec.universe},spec.crossingDriver);
  const skin=spec.spritePalette;
  useLayoutEffect(()=>{
    if(!view.current||!item)return;
    const c=view.current.getContext('2d');
    c.clearRect(0,0,...pilotCell);
    paintSeatedPilot(c,item,direction,pose,skin,layer);
  },[direction,pose,layer,item,skin]);
  useEffect(()=>{
    if(!spin||!item)return;
    const clock=setInterval(()=>{
      if(!document.hidden)setDirection(d=>(d+1)%8);
    },510);
    return ()=>clearInterval(clock);
  },[spin,item]);
  function rotate(amount){setSpin(false);setDirection(d=>(d+amount+8)%8);}
  return <div className="kart-seating" data-driving-suit={item?.id||'wardrobe'}>
    {!guide && <label>
      <span>{t('Tenues de la grille','Grid outfits')}</span>
      <select value={choice} onChange={event=>onChange(event.target.value)} data-grid-uniform>
        <option value="wardrobe">{t('Vestiaire actuel','Current wardrobe')}</option>
        <option value="home">{t('Passeurs · Nexus','Ferrymen · Nexus')}</option>
        <option value="cross">{t('Passeurs · Crossover','Ferrymen · Crossover')}</option>
      </select>
    </label>}
    {!guide && <p>{t('Ton pilote et les trois rivaux gardent leur châssis et leurs réglages.',
      'The four drivers keep their chassis and tuning.')}</p>}
    {!stored && <p role="status">{t('Choix actif pour cette session seulement.','Selection applies to this session only.')}</p>}
    {item && <div className="seated-preview">
      <div>
        <canvas aria-label={spec.name+' · '+pilotActions[pose][i]} width={pilotCell[0]} height={pilotCell[1]} ref={view}
          data-pilot-view={direction} data-pilot-pose={pose}/>
        <div className="seat-turn">
          <button type="button" onClick={()=>rotate(-1)} aria-label={t('Vue précédente','Previous view')}>‹</button>
          <button type="button" data-pilot-spin onClick={()=>setSpin(v=>!v)} aria-pressed={spin}
            aria-label={t('Rotation automatique','Automatic rotation')}>{spin?'Ⅱ':'▷'} {direction+1}/8</button>
          <button type="button" onClick={()=>rotate(1)} aria-label={t('Vue suivante','Next view')}>›</button>
        </div>
      </div>
      <div className="seat-controls">
        <strong>{item.name[lang]}</strong>
        <label><span>{t('Posture','Pose')}</span>
          <select data-pilot-action value={pose} onChange={e=>setPose(Number(e.target.value))}>
            {pilotActions.map((names,k)=><option value={k} key={k}>{names[i]}</option>)}
          </select>
        </label>
        {guide && <>
          <label><span>{t('Calque','Layer')}</span>
            <select data-pilot-layer value={layer} onChange={e=>setLayer(e.target.value)}>
              {['all',...pilotPlanes].map((id,k)=><option key={id} value={id}>{t(
                ['Assemblage','Buste','Casque','Bras et commandes'][k],
                ['Composite','Torso','Helmet','Arms and controls'][k])}</option>)}
            </select>
          </label>
          <button type="button" data-pilot-export onClick={()=>savePilot(item,layer,skin)}>
            {t('Planche PNG · 8 × 9','PNG sheet · 8 × 9')}</button>
        </>}
        {!guide && <p>{t('Les gestes suivent la course. Cet aperçu ne change pas la conduite.',
          'Gestures follow your driving. This preview has no effect on handling.')}</p>}
      </div>
    </div>}
    {!item && choice!=='wardrobe' && !guide && <p>{t('Tenue du vestiaire conservée pour ce pilote.',
      'Current wardrobe retained for this driver.')}</p>}
  </div>;
}
