import React, { useEffect, useMemo, useRef, useState } from 'react';
import { buildKartMesh } from '../game/kart/kartModel.js';
import { rasterKartMesh } from '../game/kart/kartProjection.js';
import { kartFitLabels } from '../game/kart/kartWorkshop.js';

const views=[
  ['Arrière','Arrière droit','Droite','Avant droit','Avant','Avant gauche','Gauche','Arrière gauche'],
  ['Rear','Rear right','Right','Front right','Front','Front left','Left','Rear left']
];

// Keep the pivot, paint and 8 viewing angles identical to those used in
// the fallback camera. This inspection area never installs gameplay keys.
export default function KartInspector({spec,lang}) {
  const [view,setView]=useState(1);
  const [zoom,setZoom]=useState(false);
  const [stock,setStock]=useState(false);
  const canvas=useRef(null);
  const fr=lang==='fr';
  const fit=spec.vehicleIdentity.fit;
  const labels=kartFitLabels(fit,lang);
  const body=useMemo(()=>buildKartMesh(stock && spec.livery
    ? {...spec,color:spec.livery.sourceColor}:spec),[spec,stock]);
  useEffect(()=>{
    const target=canvas.current;
    const context=target.getContext('2d');
    if(!context)return;
    const size=target.width;
    const pixels=context.createImageData(size,size);
    pixels.data.set(rasterKartMesh(body,view,size));
    context.putImageData(pixels,0,0);
  },[body,view]);
  const rotate=step=>setView(i=>(i+step+8)%8);
  const scene=views[fr?0:1][view];
  const title=spec.kartName[lang] || spec.kartName.fr;
  return <section className="kart-inspector" data-kart-inspector={spec.heroId} data-view={view}
    data-zoom={zoom} aria-label={fr?'Inspection du kart':'Kart inspection'}
    onKeyDown={event=>{
      if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
      event.stopPropagation();
      event.preventDefault();
      rotate(event.key==='ArrowLeft'?-1:1);
    }}>
    <div className="kart-inspector-image">
      <canvas ref={canvas} width="256" height="256" role="img" aria-label={title+' · '+scene}/>
      <button type="button" data-kart-zoom="" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}
        aria-label={fr?'Agrandir le châssis':'Zoom chassis'}>{zoom?'−':'+'}</button>
    </div>
    <div className="kart-inspector-rotate">
      <button type="button" data-rotate="prev" onClick={()=>rotate(-1)} aria-label={fr?'Vue précédente':'Previous view'}>‹</button>
      <output>{scene} · {view+1}/8</output>
      <button type="button" data-rotate="next" onClick={()=>rotate(1)} aria-label={fr?'Vue suivante':'Next view'}>›</button>
    </div>
    {spec.livery && <button type="button" aria-pressed={stock} onClick={()=>setStock(!stock)}>
      {stock?(fr?'Revoir la livrée':'Show current paint'):(fr?'Comparer avec la teinte d’origine':'Compare with original paint')}
    </button>}
    {labels.length>0 && <div className="kart-inspector-parts">
      <b>{fit.edition?(fr?'Édition de course':'Race edition'):(fr?'Atelier Nexus':'Nexus workshop')}</b>
      <div>{labels.join(' · ')}</div>
    </div>}
  </section>;
}
