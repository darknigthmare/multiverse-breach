import React,{useLayoutEffect,useRef} from 'react';
import { arcLimit } from '../game/mosaicArcades.js';
import { canSwitch, carFor, lastSpan, lineProgress } from '../game/mosaicArcadesLine.js';
import { paintLineLayers, paintScenicLine, cabNames } from '../game/mosaicArcadesLineArt.js';

const controls=[['U','↑','Monter','Up'],['R','→','Avancer','Ahead'],['D','↓','Descendre','Down']];

function LineView({plan,cab,paused,i}){
  const scene=useRef(null),layers=useRef(null),previous=useRef(null);
  useLayoutEffect(()=>{
    const paint=paintLineLayers(scene.current.getContext('2d'),plan,cab.route,i);
    layers.current=paint;
    return ()=>{paint.city.width=0;paint.sky.width=0;layers.current=null;};
  },[plan,cab.route,i]);
  useLayoutEffect(()=>{
    if(paused)return;
    const c=scene.current.getContext('2d');
    const still=window.matchMedia('(prefers-reduced-motion: reduce)');
    const from=previous.current??lineProgress(cab);
    previous.current=lineProgress(cab);
    let frame,last=0;
    const start=performance.now();
    function draw(ms){
      if(ms-last>40 || !last){
        const mix=still.matches?1:Math.min(1,Math.max(0,ms-start)/210);
        paintScenicLine(c,plan,cab,layers.current,from,mix,still.matches?0:ms*.06);
        last=ms;
      }
      if(!still.matches)frame=requestAnimationFrame(draw);
    }
    function render(){
      cancelAnimationFrame(frame);
      last=0;
      draw(performance.now());
    }
    render();
    still.addEventListener('change',render);
    return ()=>{cancelAnimationFrame(frame);still.removeEventListener('change',render);};
  },[plan,cab,paused,i]);
  return <div className="arc-ride">
    <canvas ref={scene} width="480" height="288" aria-label={plan.name[i]+' · '+cabNames[carFor(plan)][i]}/>
  </div>;
}

export function MosaicArcadesLine({plan,s,lang,paused,exhausted,act,hint}){
  const {cab}=s,{route}=cab,{span,lane,lenses}=lineProgress(cab);
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const goal=route.stations[2].label[i];
  const next=route.track[span+1];
  const canGo=controls.some(([k])=>canSwitch(cab,k));
  const order=t('Vise les trois lentilles dorées en suivant les rails turquoise.','Follow teal rails to all three gold lenses.');
  const warn=t('Impasse. Recule et change de voie.','Dead end. Reverse and change tracks.');
  return <>
    <LineView plan={plan} cab={cab} paused={paused} i={i}/>
    <section className="arc-cabin">
      <div className="arc-state"><b>Panorama · {span}/{lastSpan}</b><span>{s.turn}/{arcLimit}</span><b>◈ {lenses}/3</b></div>
      <div className="arc-goal" role="status">
        <strong>{cabNames[carFor(plan)][i]} → {goal}</strong>
        <span>{exhausted?t('Tournée terminée.','Shift over.'):!canGo?warn:hint||order}</span>
      </div>
      <div className="arc-route" aria-hidden="true">
        {route.track.map(({open,lens},col)=><div key={col} data-next={col===span+1}>
          {[0,1,2].map(row=><i key={row} data-path={cab.path[col]===row} data-open={!!(open&(1<<row))}>
            {col===span&&lane===row?'▶':lens===row?'◈':open&(1<<row)?'─':'×'}</i>)}
        </div>)}
      </div>
      <div className="arc-steer">
        {controls.map(([k,a,fr,en])=><button type="button" key={k} data-arcade-go={k==='R'?true:undefined}
          data-arcade-key={k} aria-disabled={!canSwitch(cab,k)||exhausted} onClick={()=>!exhausted&&act(k)}>
          {a} {t(fr,en)} {next.lens===lane+({U:-1,R:0,D:1})[k] && next.lens>=0?'◈':''}
        </button>)}
      </div>
      <div className="arc-footer">
        {exhausted?<button type="button" className="arc-main" onClick={()=>act('G')}>{t('Recommencer','Restart')} · R</button>:<>
          <button type="button" data-arcade-key="L" aria-disabled={!span} onClick={()=>act('L')}>← {t('Reculer','Reverse')}</button>
          <button type="button" data-arcade-key="C" onClick={()=>act('C')}>{t('Retour au quai','Back to dock')} · C</button>
        </>}
      </div>
      <p>{t('Une travée par tour. En reculant, tu rends la lentille du dernier arrêt.','One span per turn. Reversing releases the lens on the span you leave.')}</p>
      <p className="arc-token">{t('Rétablis le courant puis livre le colis pour sertir le fanion.','Restore power and deliver the parcel to decorate the pennant.')}</p>
    </section>
  </>;
}
