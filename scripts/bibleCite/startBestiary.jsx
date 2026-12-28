import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import ExtinctionDrill,{TargetPortrait} from '../../src/components/ExtinctionDrill.jsx';
import {practiceTargets} from '../../src/game/extinctionPractice.js';
import {paintConstructCell,constructCell,constructLayers,constructPhases} from '../../src/game/extinctionConstructs.js';
import {horizonWorlds} from '../../src/game/architecturalHorizons.js';
import {routeLink} from './guideRoute.js';
import './bestiary.css';

const forms=[...practiceTargets,{
  id:'champion',name:{fr:'Champion de Trame',en:'Thread Champion'},
  enemy:{kind:'Champion de Trame',color:'#ffc65c'},
  hint:{fr:'Coque de référence du Champion sans emblème de gardien.',
    en:'Reference Champion shell before a warden crest is fitted.'}
}];
const worlds=horizonWorlds();
const address=new URLSearchParams(location.search);
const first=forms.find(t=>t.id===address.get('enemy'))||forms[0];
const firstWorld=worlds.includes(address.get('world'))?address.get('world'):'Nexus de Convergence';
function save(blob,file){
  const element=document.createElement('a');
  const url=URL.createObjectURL(blob);
  element.href=url;element.download=file;element.click();
  setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function Atelier({lang,target,onChoose}){
  const [pose,setPose]=useState(0),[phase,setPhase]=useState('patrol'),[layer,setLayer]=useState('all');
  const [shield,setShield]=useState(false),[night,setNight]=useState(false),[playing,setPlaying]=useState(false);
  const c=useRef(null);
  const arming=target.enemy.kind==='Champion de Trame';
  const t=(fr,en)=>lang==='fr'?fr:en;
  const {width:w,height:h}=constructCell;
  const armed=arming&&shield;
  const {enemy}=target;
  useEffect(()=>{
    if(!playing)return;
    const id=setInterval(()=>{if(!document.hidden)setPose(k=>(k+1)%8);},132);
    return ()=>clearInterval(id);
  },[playing]);
  useLayoutEffect(()=>{
    const brush=c.current.getContext('2d');
    brush.clearRect(0,0,w,h);
    paintConstructCell(brush,{...enemy,shieldActive:armed},phase,pose,layer,Number(night));
  },[pose,layer,phase,enemy,armed,night,w,h]);
  const subject={...enemy,shieldActive:armed};
  const base=target.id+(armed?'-bouclier':'')+(night?'-nuit':'');
  function copy(size){
    if(size==='data'){
      const spec={id:target.id,name:target.name,enemy:subject,appearance:night?'night':'day',
        cell:constructCell,layers:constructLayers,rows:constructPhases,columns:8,pattern:target.pattern||null};
      return save(new Blob([JSON.stringify(spec,null,2)],{type:'application/json'}),base+'.json');
    }
    const canvas=document.createElement('canvas'),brush=canvas.getContext('2d');
    const strip=size==='atlas';
    canvas.width=strip?w*8:w;canvas.height=strip?h*constructPhases.length:h;
    if(strip)constructPhases.forEach((action,j)=>{
      for(let i=0;i<8;i++){
        brush.save();brush.translate(i*w,j*h);
        paintConstructCell(brush,subject,action,i,layer,Number(night));brush.restore();
      }
    });
    else brush.drawImage(c.current,0,0);
    canvas.toBlob(file=>{if(file)save(file,base+'-'+layer+(strip?'-atlas':'-'+phase+'-'+pose)+'.png');});
  }
  return <section className="eb-atelier" id="atelier">
    <div className="eb-intro">
      <small>A.R.C.A. / {t('ATELIER DE DÉCOUPE','SPRITE WORKSHOP')}</small>
      <h2>{t('Entités de la Trame','Thread entities')}</h2>
      <p>{t('Neuf cibles d’exercice et une coque de référence. Les dessins suivent les mêmes poses que les ennemis du terrain.',
        'Nine practice opponents and one reference shell. The drawings use the same poses as the field enemies.')}</p>
    </div>
    <div className="eb-row">
      {forms.map(item=><button type="button" key={item.id} data-form={item.id} aria-pressed={target===item}
        style={{'--tone':item.enemy.color}} onClick={()=>onChoose(item)}>
        <TargetPortrait target={item}/>{item.name[lang]}</button>)}
    </div>
    <div className="eb-compose">
      <div className="eb-lightbox">
        <canvas aria-label={target.name[lang]} id="enemy-preview" width={w} height={h} ref={c}/>
      </div>
      <div className="eb-controls">
        <h3>{target.name[lang]}</h3>
        <p>{target.hint[lang]}</p>
        <div className="eb-options">
          <label>{t('Mouvement','Pose')}
            <select id="enemy-phase" value={phase} onChange={e=>setPhase(e.target.value)}>
              {constructPhases.map((key,i)=><option value={key} key={key}>{t(
                ['Patrouille','Charge','Impact','Reprise','Fissures'][i],
                ['Patrol','Windup','Fire','Recovery','Fracture'][i])}</option>)}
            </select>
          </label>
          <label>{t('Calque','Layer')}
            <select id="enemy-layer" value={layer} onChange={e=>setLayer(e.target.value)}>
              {['all',...constructLayers].map((key,i)=><option value={key} key={key}>{t(
                ['Assemblage','Propulseurs','Châssis','Armure','Signal'][i],
                ['Complete','Thrusters','Frame','Armour','Signal'][i])}</option>)}
            </select>
          </label>
        </div>
        <div className="eb-options">
          <button type="button" id="enemy-play" aria-pressed={playing} onClick={()=>setPlaying(!playing)}>
            {playing?'Pause':t('Lire','Play')} · 0{pose+1} / 08</button>
          <input type="range" min="0" max="7" value={pose} aria-label={t('Image','Frame')}
            onChange={e=>{setPose(Number(e.target.value));setPlaying(false);}}/>
          <button id="enemy-night" aria-pressed={night} onClick={()=>setNight(!night)}>{t('Nuit','Night')}</button>
          {arming&&<button id="enemy-shield" aria-pressed={shield} onClick={()=>setShield(!shield)}>{t('Bouclier','Shield')}</button>}
        </div>
        <div className="eb-options">
          <button data-export="atlas" onClick={()=>copy('atlas')}>{t('Planche 8 × 5','Sheet 8 × 5')} · PNG</button>
          <button data-export="cell" onClick={()=>copy('cell')}>{t('Image','Frame')} · PNG</button>
          <button data-export="data" onClick={()=>copy('data')}>{t('Pivot','Anchor')} · JSON</button>
        </div>
        <p>{t('Chaque cellule mesure 192 × 336 px. Aligne les calques sur le noyau en (96, 128). L’ordre va des propulseurs au signal.',
          'Each cell is 192 × 336 px. Align the layers around the core at (96, 128). Stack from thrusters to signal.')}</p>
      </div>
    </div>
  </section>;
}

export function Manual(){
  const [lang,setLang]=useState(address.get('lang')==='en'?'en':'fr');
  const [world,setWorld]=useState(firstWorld),[target,setTarget]=useState(first);
  const lesson=target.id==='champion'?practiceTargets[5]:target;
  const t=(fr,en)=>lang==='fr'?fr:en;
  useEffect(()=>{
    const url=new URL(location.href);
    url.searchParams.set('world',world);url.searchParams.set('lang',lang);url.searchParams.set('enemy',target.id);
    document.documentElement.lang=lang;
    document.title=target.name[lang]+' · '+(lang==='fr'?'Bestiaire':'Bestiary');
    try{history.replaceState(null,'',url);}catch{/* Fixed local viewer. */}
  },[lang,target,world]);
  return <div id="enemy-book">
    <nav>
      <a href={routeLink('index',{world,lang},'#escale')}>{t('Sommaire','Contents')}</a>
      <a href={routeLink('extinction',{world,lang})}>{t('Simulateur FPS','FPS simulator')}</a>
      <a href={routeLink('extinction',{world,lang,walk:1})}>{t('Les quatre approches','Four approaches')}</a>
      <a href={routeLink('belvederes',{world,lang})}>{t('Belvédère','Lookout')}</a>
      <a href="#atelier">{t('Planches PNG','PNG sheets')}</a>
      <select aria-label={t('Horizon','Skyline')} id="enemy-world" value={world} onChange={e=>setWorld(e.target.value)}>
        {worlds.map(id=><option key={id} value={id}>{id}</option>)}
      </select>
      <button onClick={()=>setLang(t('en','fr'))}>{t('English','Français')}</button>
    </nav>
    <ExtinctionDrill selected={lesson} home={world} lang={lang} onTarget={setTarget} standalone/>
    <Atelier lang={lang} target={target} onChoose={setTarget}/>
  </div>;
}
createRoot(document.getElementById('training')).render(<Manual/>);
