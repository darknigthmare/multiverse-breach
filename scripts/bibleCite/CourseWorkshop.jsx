import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {courseModel} from './courseModel.js';
import {districtHorizon} from '../../src/game/architecturalHorizons.js';
import {courseGate,courseGrove,courseProps,propEnglish,frontageCanvas,mapKinds,propSize,propView} from './courseProps.js';


function Panel({track,lang,save}){
  const t=(fr,en)=>lang==='en'?en:fr;
  const [index,select]=useState(0),[turn,rotate]=useState(0);
  const [map,choose]=useState('albedo');
  const [exportState,report]=useState('');
  const view=useRef(null),sheet=useRef(null),live=useRef(null);
  const items=courseProps(track),prop=items[index];
  const label=l=>(lang==='en'&&propEnglish(track,l))||
    l.label?.[lang]||(typeof l.label==='string'?l.label:l.kind);
  const prefix=districtHorizon(track.universe).key;
  const objectName=prefix+'-'+String(index+1).padStart(2,'0')+'-'+prop.kind;
  const grove=map==='grove',gantry=map==='gate',tabs=[...mapKinds,'grove','gate'];
  const names=t(['Albédo','Normales','Occlusion','Émission','Abords','Portique'],['Albedo','Normals','Occlusion','Emission','Roadside','Gantry']);
  const filename=(canvas,id)=>canvas.toBlob(blob=>{
    if(blob)save(blob,id+'.png');
  });
  const saveModel=async()=>{
    report('saving');
    try{
      const data=await courseModel(track,prop);
      save(data,objectName+'.glb');
      report('');
    }catch{
      report('error');
    }
  };
  const saveSheet=()=>{
    const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
    canvas.width=4*propSize;canvas.height=2*propSize;
    for(let i=0;i<8;i++){
      const frame=propView(track,prop,i);
      g.drawImage(frame.canvas,i%4*propSize,Math.floor(i/4)*propSize);
    }
    filename(canvas,objectName);
  };
  useLayoutEffect(()=>{
    const {canvas,usesAtlas,triangles}=propView(track,prop,turn);
    const c=view.current,g=c.getContext('2d');
    g.clearRect(0,0,c.width,c.height);g.drawImage(canvas,0,0);
    const material=lang==='fr'?(usesAtlas?'façade texturée':'couleurs du volume'):
      (usesAtlas?'textured façade':'vertex colours');
    live.current.textContent=triangles+' triangles · '+material;
  },[track,prop,turn,lang]);
  useLayoutEffect(()=>{
    const c=sheet.current,g=c.getContext('2d');
    g.clearRect(0,0,c.width,c.height);
    const source=map==='gate'?courseGate(track):
      map==='grove'?courseGrove(track):frontageCanvas(track,map);
    g.drawImage(source,0,0);
  },[track,map]);
  return <section className="course-workshop book-settings" aria-label={track.universe}>
    <div>
      <label>{t('Repère du circuit','Course landmark')}
        <select id="prop-choice" value={index} onChange={e=>{select(Number(e.target.value));rotate(0);}}>
          {items.map((l,i)=><option value={i} key={i}>{i+1} · {label(l)}</option>)}
        </select>
      </label>
      <div className="prop-board">
        <canvas ref={view} id="prop-view" width={propSize} height={propSize} data-turn={turn}
          aria-label={label(prop)+' · '+turn*45+'°'}/>
        <div className="prop-step">
          <button type="button" id="prop-left" onClick={()=>rotate((turn+7)%8)}
            aria-label={t('Tourner à gauche','Rotate left')}>↶</button>
          <output>{turn*45}°</output>
          <button type="button" id="prop-right" onClick={()=>rotate((turn+1)%8)}
            aria-label={t('Tourner à droite','Rotate right')}>↷</button>
        </div>
      </div>
      <div className="prop-info"><strong>{label(prop)}</strong><p ref={live}/></div>
      <div className="prop-actions">
        <button id="prop-save" onClick={()=>filename(view.current,objectName+'-'+turn*45)}>{t('Vue · PNG','View · PNG')}</button>
        <button id="prop-sheet" onClick={saveSheet}>{t('8 vues · PNG','8 views · PNG')}</button>
        <button type="button" id="prop-model" onClick={saveModel} disabled={exportState==='saving'}>
          {exportState==='saving'?t('Assemblage…','Assembling…'):t('Objet 3D · GLB','3D model · GLB')}
        </button>
      </div>
      {exportState==='error'&&<p role="alert">{t('L’export 3D a échoué. Ferme les autres ateliers et réessaie.',
        'Could not export the model. Close other workshops and try again.')}</p>}
      <p>{t('Planche de 4 × 2 vues de 384 px. Aligne le pied du décor sur (192, 381).',
        'A sheet of 4 × 2 views at 384 px. Align the foot of the model with (192, 381).')}</p>
      <p>{t('Le modèle 3D est posé au sol. Son emplacement mesure 2 m sur son plus grand axe. Le fichier inclut les matériaux et les dimensions de course.',
        'The model stands at ground level. Its lot measures 2 m along the longest axis. Materials and race dimensions are included.')}</p>
    </div>
    <div>
      <div className="prop-actions">
        {tabs.map((k,j)=><button type="button" key={k} data-frontage={k} aria-pressed={map===k}
          onClick={()=>choose(k)}>{names[j]}</button>)}
      </div>
      <canvas ref={sheet} id="facade" width={gantry?960:grove?768:1024} height={gantry?576:512} data-layer={map}
        aria-label={names[tabs.indexOf(map)]+' · '+track.universe}/>
      <p className="prop-info">{gantry?t('Portique · 960 × 576 px','Gantry · 960 × 576 px'):grove?t('Abords · 768 × 512 px','Roadside · 768 × 512 px'):t('Façades et portique · 1 024 × 512 px','Buildings and gantry · 1,024 × 512 px')}</p>
      <button id="facade-save" onClick={()=>filename(sheet.current,prefix+'-'+map)}>{t('Exporter','Export')+' · '+names[tabs.indexOf(map)]+' PNG'}</button>
      <p>{gantry?t('Aligne le milieu de la grille sur (480, 543). Les trois feux passent au vert pendant la fenêtre du turbo.',
        'Align the middle of the grid with (480, 543). The three lights turn green during the boost window.'):
        grove?t('Six variations du bord de piste en 3 × 2 cases transparentes de 256 px. Place la base au point (128, 244).',
        'Six roadside variants in a 3 × 2 grid of transparent 256 px cells. Align each base with (128, 244).'):
        t('De gauche à droite, tour, boutique, hangar et horloge. En bas, pilier, fanion, colonne et frise. Ces huit motifs habillent les façades et la grille de départ de ce circuit.',
        'Left to right, tower, shop, hangar and clock. Below, pier, pennant, column and frieze. These eight patterns dress the façades and the starting grid of this course.')}</p>
    </div>
  </section>;
}
export default function CourseWorkshop(props){
  const [active,setActive]=useState(location.hash==='#architecture');
  useEffect(()=>{
    const visit=()=>{if(location.hash==='#architecture')setActive(true);};
    window.addEventListener('hashchange',visit);
    return ()=>window.removeEventListener('hashchange',visit);
  },[]);
  return <details id="architecture" open={active} onToggle={e=>setActive(e.currentTarget.open)}>
    <summary>{props.lang==='fr'?'Architecture du circuit · repères et matériaux':'Course architecture · landmarks and materials'}</summary>
    {active&&<Panel key={props.track.id} {...props}/>}
  </details>;
}
