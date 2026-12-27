import React,{useEffect,useLayoutEffect,useImperativeHandle,useRef,useState} from 'react';
import { horizonLayers } from '../game/originalHorizons.js';
import { districtHorizon } from '../game/architecturalHorizons.js';
import { paintDistrictHorizon } from '../game/rooftopArt.js';
import { identify,observations,observationJournal } from '../game/horizonSurvey.js';
import './HorizonSurvey.css';

const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const keys={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]};
const labels={
  sky:['Ciel','Sky'],distance:['Lointain','Distance'],monument:['Monument','Landmark'],
  quay:['Quai','Quay'],reflection:['Reflets','Reflections']
};
function plate(world,layer='all'){
  const c=document.createElement('canvas');
  c.width=1728;c.height=576;
  const g=c.getContext('2d');
  g.scale(2,2);
  paintDistrictHorizon(g,world,layer);
  return c;
}
function download(world,layer) {
  const view=plate(world,layer);
  view.toBlob(blob=>{
    if(!blob)return;
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.download=districtHorizon(world).key+'-'+layer+'.png';
    link.href=url;link.click();
    setTimeout(()=>URL.revokeObjectURL(url),4000);
  });
}
function hintAt(x,y,target,i){
  const dx=target.x-x,dy=target.y-y;
  if(Math.hypot(dx,dy)<=target.r)return i?'On target':'Dans le viseur';
  const hints=[];
  if(Math.abs(dx)>target.r*.6)hints.push(dx>0?(i?'Right':'À droite'):(i?'Left':'À gauche'));
  if(Math.abs(dy)>target.r*.6)hints.push(dy>0?(i?'Down':'Plus bas'):(i?'Up':'Plus haut'));
  return hints.join(' · ');
}

export default function HorizonSurvey({ref,world,lang,points=[],frozen=false,onPoint,onExit,guide=false}) {
  const canvas=useRef(null),photo=useRef(null),camera=useRef(null),drag=useRef(null);
  const [aim,setAim]=useState([432,144]),[zoom,setZoom]=useState(false),[assist,setAssist]=useState(false);
  const [failed,setFailed]=useState(false),[away,setAway]=useState(0),[layer,setLayer]=useState('all');
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const scene=districtHorizon(world),marks=observations(world);
  const count=points.length,done=count===3,clue=marks[count],stops=observationJournal(world);
  const [x,y]=aim;
  useLayoutEffect(()=>{
    const image=plate(world);
    photo.current=image;
    return ()=>{image.width=0;photo.current=null;};
  },[world]);
  useLayoutEffect(()=>{
    const element=canvas.current;
    if(frozen || !element || !photo.current)return;
    const c=element.getContext('2d');
    const scale=zoom?3:1;
    const w=864/scale,h=288/scale;
    const u=clamp(x-w/2,0,864-w),v=clamp(y-h/2,0,288-h);
    camera.current={w,h,u,v};
    c.setTransform(2*scale,0,0,2*scale,-u*2*scale,-v*2*scale);
    c.drawImage(photo.current,0,0,864,288);
    const radius=(a,b,size,col,width)=>{
      c.beginPath();c.arc(a,b,size/scale,0,Math.PI*2);
      c.strokeStyle=col;c.lineWidth=width/scale;c.stroke();
    };
    for(let n=0;n<count;n++){
      const m=marks[n];
      radius(m.x,m.y,19,'#041428',6);radius(m.x,m.y,19,'#9bffe3',2.4);
      radius(m.x,m.y,5,'#dcfff4',3);
    }
    if(!done){
      radius(x,y,13,'#040f24',6);radius(x,y,13,'#ffecaa',2.6);
      for(let j=0;j<4;j++){
        const a=j*Math.PI/2,dx=Math.cos(a)/scale,dy=Math.sin(a)/scale;
        c.beginPath();c.moveTo(x+dx*18,y+dy*18);c.lineTo(x+dx*31,y+dy*31);
        c.strokeStyle='#091529';c.lineWidth=6/scale;c.stroke();
        c.strokeStyle='#fff5c3';c.lineWidth=3/scale;c.stroke();
      }
    }
  },[world,x,y,count,done,marks,zoom,frozen]);
  useEffect(()=>{
    if(!guide&&!frozen)canvas.current?.focus({preventScroll:true});
    drag.current=null;
  },[guide,frozen,world]);

  function scan(point) {
    if(frozen||done)return;
    if(!identify(world,count,point)){
      setAway(a=>a+1);setFailed(false);return;
    }
    if(!onPoint(point)){setFailed(true);return;}
    setAway(0);setFailed(false);
  }
  function change(dx,dy,small=false){
    if(frozen)return;
    const step=small?4:zoom?7:18;
    setAim(([a,b])=>[clamp(a+dx*step,0,863),clamp(b+dy*step,0,287)]);
    setAway(0);
  }
  function keydown(event){
    if(frozen||event.altKey||event.metaKey||event.ctrlKey||event.target?.tagName==='SELECT')return;
    const key=event.key.toLowerCase();
    if(Object.hasOwn(keys,key))change(...keys[key],event.shiftKey);
    else if(key==='m'){if(!event.repeat)setZoom(z=>!z);}
    else if(key==='g'){if(!event.repeat)setAssist(a=>!a);}
    else if(key==='b'&&onExit){if(!event.repeat)onExit();}
    else if(key==='e'||(key==='enter'||key===' ')&&event.target===canvas.current){
      if(!event.repeat)scan(aim);
    }else return;
    event.preventDefault();event.stopPropagation();
  }
  useImperativeHandle(ref,()=>({keydown}));

  function press(event) {
    if(frozen||event.button!==0||!event.isPrimary)return;
    const {u,v,w,h}=camera.current,rect=event.currentTarget.getBoundingClientRect();
    const [a,b]=[w/rect.width,h/rect.height];
    const px=clamp(Math.round(u+(event.clientX-rect.x)*a),0,863);
    const py=clamp(Math.round(v+(event.clientY-rect.y)*b),0,287);
    drag.current={id:event.pointerId,px,py,a,b,x:event.clientX,y:event.clientY,moved:false};
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus({preventScroll:true});
  }
  function point(event,end=false){
    const d=drag.current;
    if(!d||event.pointerId!==d.id||frozen)return;
    const dx=event.clientX-d.x,dy=event.clientY-d.y;
    d.moved=d.moved||Math.hypot(dx,dy)>6;
    if(!d.moved&&!end)return;
    const pos=d.moved?[clamp(Math.round(d.px+d.a*dx),0,863),clamp(Math.round(d.py+d.b*dy),0,287)]:[d.px,d.py];
    setAim(pos);
    if(end){
      drag.current=null;
      if(!d.moved)scan(pos);
    }
  }
  const clueText=done?t('Toutes les observations sont consignées.','All observations are recorded.'):clue[lang];
  const directions=!done&&(assist||away>=2)?hintAt(x,y,clue,i):'';
  return <section className="mb-survey" aria-label={t('Belvédère','Lookout')} data-horizon={scene.key}
    data-horizon-count={count} onKeyDown={guide?keydown:undefined}>
    <div className="survey-heading">
      <div><small>{world}</small><h3>{scene[lang]}</h3></div>
      <span>{count} / 3</span>
      {onExit&&<button type="button" onClick={onExit} data-horizon-back>{t('Rue','Lane')} · B</button>}
    </div>
    <div className="survey-glass">
      <canvas ref={canvas} width="1728" height="576" tabIndex={0} aria-label={clueText}
        onPointerDown={press} onPointerMove={event=>point(event)} onPointerUp={event=>point(event,true)}
        onPointerCancel={()=>{drag.current=null;}}/>
    </div>
    <div className="survey-read" aria-live="polite">
      <b>{done?'✓':'0'+(count+1)}</b><span>{clueText}</span>
      {directions?<em>{directions}</em>:!done&&away>0?<em>{t('Cherche encore.','Keep looking.')}</em>:null}
      {failed&&<em>{t('Sauvegarde impossible. Réessaie.','Save failed. Try again.')}</em>}
    </div>
    <div className="survey-buttons">
      {!done&&<button className="survey-save" type="button" onClick={()=>scan(aim)} data-horizon-confirm>{t('Observer','Observe')} · E</button>}
      <button type="button" aria-pressed={zoom} onClick={()=>setZoom(!zoom)} data-horizon-zoom>{zoom?t('Vue large','Wide view'):t('Loupe ×3','Lens ×3')} · M</button>
      {!done&&<button type="button" aria-pressed={assist} onClick={()=>setAssist(!assist)} data-horizon-hint>{t('Indice','Hint')} · G</button>}
      <div className="survey-pad">{Object.values(keys).map(([dx,dy],k)=>
        <button type="button" key={k} aria-label={t(['Gauche','Droite','Haut','Bas'][k],['Left','Right','Up','Down'][k])}
          onClick={()=>change(dx,dy)}>{'←→↑↓'[k]}</button>)}</div>
    </div>
    {!done&&<p className="survey-tip">{t('Touche le détail ou déplace la mire avec les flèches. Maintiens Maj pour affiner.',
      'Tap a detail or aim with the arrow keys. Hold Shift for fine adjustments.')}</p>}
    {count>0&&<div className="survey-journal">{stops.slice(0,count).map((text,j)=>
      <div key={j}><strong>{text[lang]}</strong><p>{i?text.noteEn:text.noteFr}</p></div>)}</div>}
    {(done||guide)&&<div className="survey-buttons survey-download">
      <select aria-label={t('Calque du belvédère','Lookout layer')} value={layer} onChange={event=>setLayer(event.target.value)}>
        <option value="all">{t('Panorama entier','Full panorama')}</option>
        {horizonLayers.map(k=><option key={k} value={k}>{scene.room&&k==='monument'?t('Les trois maisons','The three houses'):labels[k][i]}</option>)}
      </select>
      <button type="button" onClick={()=>download(world,layer)} data-horizon-png>{t('Télécharger le PNG','Download PNG')}</button>
      <small>1 728 × 576 px</small>
    </div>}
  </section>;
}
