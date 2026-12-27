import React,{useEffect,useMemo,useRef,useState} from 'react';
import {streetStyles} from '../../src/game/mosaicStreetFronts.js';
import {span,streetWidth} from '../../src/game/mosaicTraverse.js';
import {partyColours} from '../../src/game/mosaicTramArt.js';
import {frontageBrief,streetPlate} from './streetBrief.js';
import './streetPlate.css';

const parts=['fronts','walkway'];
function paint(scene,c,b,layer){
  c.clearRect(0,0,span,540);
  for(const part of parts)if(layer==='all'||layer===part)
    c.drawImage(scene.current.layer(part),span*b,0,span,540,0,0,span,540);
}
function StreetDiagrams({lane,tram,walk,scene,west,lang,id,phase,effects,download,onTurn}){
  const n=lang==='en'?1:0;
  const t=(fr,en)=>n?en:fr;
  const sectors=useMemo(()=>streetPlate(lane.world),[lane]);
  const [picked,select]=useState(()=>sectors.find(b=>(west?b.west:b.east)===0).i);
  const selected=sectors[picked];
  const [plate,setPlate]=useState('all');
  const scale=useRef(null),view=useRef(null);
  const prefix=id+(west?'-retour-':'-aller-')+(picked+1);
  useEffect(()=>{
    // Sample the active canvas, including this time of day and the lighting
    // switches. No second 3,888-pixel scene is kept while the sheet is open.
    const c=scale.current.getContext('2d');
    c.clearRect(0,0,streetWidth/2,270);
    for(const part of ['backdrop',...parts])c.drawImage(scene.current.layer(part),0,0,streetWidth/2,270);
    c.fillStyle='#06112776';
    c.fillRect(0,0,span*picked/2,270);
    c.fillRect((picked+1)*span/2,0,(8-picked)*span/2,270);
    c.strokeStyle='#ffdc8a';c.lineWidth=5;
    c.strokeRect(picked*span/2+3,3,span/2-6,264);
    c.font='800 25px system-ui';c.textAlign='center';
    for(const {i,rail,east,west:back} of sectors){
      const x=(i+.5)*span/2,k=Math.max(east,back);
      c.fillStyle='#04121f';c.fillRect(x-33,rail/2-36,66,34);
      c.fillStyle=k<0?'#d1e4eb':partyColours[k];
      c.fillText(k<0?'·':east<0?'← '+(k+1):(k+1)+' →',x,rail/2-10);
    }
    paint(scene,view.current.getContext('2d'),picked,plate);
  },[scene,phase,effects,sectors,west,picked,plate]);
  function png(part){
    const sheet=document.createElement('canvas');
    sheet.width=span;sheet.height=540;
    paint(scene,sheet.getContext('2d'),picked,part);
    sheet.toBlob(blob=>download(prefix+'-'+part+'.png',blob));
  }
  function briefs(){
    const body=sectors.map(b=>frontageBrief(lane,b,lang,west)).join('\n\n');
    download(id+(west?'-retour-':'-aller-')+lang+'.txt',new Blob([body],{type:'text/plain;charset=UTF-8'}));
  }
  function step(e){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      const p=(picked+(e.key==='ArrowRight'?1:8))%9;
      select(p);
      e.currentTarget.children[p].focus();
    }
  }
  const who=Math.max(selected.east,selected.west);
  return <div className="street-plate-body">
    <div className="street-key">
      <b>{lane.title[n]}</b>
      <span>{t('Aller →','Outbound →')} &nbsp; {t('← Retour','← Return')}</span>
    </div>
    <canvas className="street-strip" width={streetWidth/2} height="270" ref={scale} aria-hidden="true"
      onClick={e=>{
        const box=e.currentTarget.getBoundingClientRect();
        select(Math.max(0,Math.min(8,Math.floor((e.clientX-box.left)*9/box.width))));
      }}/>
    <div className="street-choices" onKeyDown={step} role="group" aria-label={t('Choisir un secteur','Choose a sector')}>
      {sectors.map(({i,east,west:back,kind})=>{
        const k=Math.max(east,back);
        return <button type="button" key={i} onClick={()=>select(i)} aria-pressed={i===picked}
          style={{'--badge':k<0?'#91b0c6':partyColours[k]}}>
          <span><b>{String(i+1).padStart(2,'0')}</b>{k<0?' ·':' · '+(east<0?'← '+(k+1):(k+1)+' →')}</span>
          {streetStyles[kind][n]}
        </button>;
      })}
    </div>
    <div className="street-sheet">
      <div>
        <div className="street-views">
          {['all',...parts].map((p,i)=><button type="button" key={p}
            onClick={()=>setPlate(p)} data-plate-view={p} aria-pressed={plate===p}>
            {t(['Ensemble','Façade','Sol'],['Full','Front','Ground'])[i]}</button>)}
        </div>
        <canvas width={span} height="540" ref={view} className="street-cut" aria-label={streetStyles[selected.kind][n]}/>
        <div className="street-paints">
          {lane.palette.slice(0,4).map((colour,k)=><span key={k}>
            <i style={{background:colour}}/>{colour}</span>)}
        </div>
      </div>
      <div className="street-notes" aria-live="polite">
        <h3>{picked+1} / 9 · {streetStyles[selected.kind][n]}</h3>
        <div className="street-address">
          {who<0?t('Palier libre dans les deux sens','Open landing both ways'):
            (selected.east>=0?t('Aller →','Outbound →'):t('← Retour','← Return'))+
            ' · '+(who+1)+' · '+tram.passengers[who][n]}
          {who>=0&&(west?selected.west:selected.east)<0&&
            <button type="button" className="street-swap" onClick={onTurn}>
              {west?t('Redémarrer à l’aller','Restart outbound'):t('Redémarrer au retour','Restart on the return route')}
            </button>}
        </div>
        <dl>
          <div><dt>{t('Sol','Ground')}</dt><dd>{selected.y} px</dd></div>
          <div><dt>{t('Dénivelé','Rise')}</dt><dd>{selected.y-selected.rail} px</dd></div>
          <div><dt>{t('Largeur','Width')}</dt><dd>{selected.half*2} px</dd></div>
        </dl>
        <h4>{t('Consignes de dessin','Drawing notes')} · {west?t('Retour','Return'):t('Aller','Outbound')}</h4>
        <p data-plate-brief>{frontageBrief(lane,selected,lang,west)}</p>
        <div className="street-downloads">
          <button type="button" data-plate-file="fronts" onClick={()=>png('fronts')}>{t('Façade','Front')} · PNG</button>
          <button type="button" data-plate-file="walkway" onClick={()=>png('walkway')}>{t('Sol et balcon','Ground and balcony')} · PNG</button>
          <button type="button" data-plate-text onClick={briefs}>{t('Neuf consignes','Nine briefs')} · TXT</button>
        </div>
      </div>
    </div>
    <div className="street-readings">
      <div><h4>{t('Les deux votes','Both votes')}</h4>
        <ul>{lane.options.map(([fr,en])=><li key={fr}>{t(fr,en)}</li>)}</ul>
      </div>
      <div><h4>{tram.name[n]}</h4>
        <span>{tram.passengers.map(row=>row[n]).join(' · ')}</span>
        <details><summary>{t('Fin de la tournée','End of the run')}</summary>{tram.coda[n]}</details>
      </div>
      <div><h4>{walk.title[n]}</h4>
        <span>{walk.sites.map(s=>s.name[n]).join(' · ')}</span>
        <details><summary>{t('Retour des hauteurs','Return from the heights')}</summary>{walk.final[n]}</details>
      </div>
    </div>
  </div>;
}

export default function StreetPlate(props){
  const [open,setOpen]=useState(false);
  return <details className="street-plate" onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary>{props.lang==='fr'?'Plan des neuf secteurs et consignes de dessin':'Nine-sector plan and drawing notes'}</summary>
    {open&&<StreetDiagrams key={props.lane.world} {...props}/>}
  </details>;
}
