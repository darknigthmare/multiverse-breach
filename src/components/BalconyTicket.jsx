import React,{ useEffect,useRef,useState } from 'react';
import { createPortal } from 'react-dom';
import { getKartUniverseTrackId } from '../game/kart/kartLayouts.js';
import useModalDialog from './collection/useModalDialog.js';
import '../game/kart/balcony.css';

function BalconyPortal({id,lang,paused,launch,onCue,close,record}){
  const overlay=useRef(null),host=useRef(null),activity=useRef(null);
  const callbacks=useRef(null);
  const [loading,setLoading]=useState(true),[failed,setFailed]=useState(false);
  callbacks.current={close,paused,onCue,record};
  const fr=lang==='fr';

  useModalDialog({
    open:!paused,dialogRef:overlay,overlayRef:overlay,initialFocusRef:host,
    onClose:()=>activity.current?activity.current.run('back'):close()
  });
  useEffect(()=>{
    let live=true;
    import('../game/kart/balconyLaunch.js').then(({openBalcony})=>{
      if(!live||!host.current)return;
      activity.current=openBalcony(host.current,id,launch.spec,{
        lang,camera:launch.camera,quality:launch.quality,
        exit:()=>callbacks.current.close(),
        cue:kind=>callbacks.current.onCue?.(kind==='hit'?'confirm':'click'),
        record:(score,outcome)=>callbacks.current.record({hits:score.hits,points:score.points,saved:outcome.saved})
      });
      activity.current.pause(callbacks.current.paused);
      setLoading(false);
    }).catch(()=>{
      if(live){setLoading(false);setFailed(true);}
    });
    return ()=>{
      live=false;
      activity.current?.dispose();activity.current=null;
    };
  },[id,lang,launch]);
  useEffect(()=>{activity.current?.pause(paused);},[paused]);

  return createPortal(<div className="bal-overlay" ref={overlay} role="dialog" aria-modal="true"
    hidden={paused} aria-label={fr?'Les neuf balcons':'Nine balconies'}>
    <div className="balcons" ref={host} tabIndex={-1}/>
    {(loading||failed)&&<div className="bal-load" role="status">
      <strong>{failed?(fr?'Circuit indisponible.':'Course unavailable.'):
        (fr?'Mise en place des balcons…':'Preparing the balcony run…')}</strong>
      <button type="button" className="btn-retro" onClick={close}>{fr?'Retour':'Back'}</button>
    </div>}
  </div>,document.body);
}

export default function BalconyTicket({world,track,spec,lang,paused,camera,quality,onCue}){
  const [launch,setLaunch]=useState(null),[receipt,setReceipt]=useState(null);
  if(!world)return null;
  const id=getKartUniverseTrackId(world),fr=lang==='fr';
  if(track&&track.id!==id)return null;
  return <div className={track?'bal-ticket':'mosaic-wing-list bal-ticket'}>
    <button type="button" data-balcony-course={id} disabled={paused} aria-haspopup="dialog"
      onClick={()=>setLaunch({spec,camera,quality})}>
      <b>{fr?'Les neuf balcons':'Nine balconies'}</b>
      <span>{receipt?receipt.hits+'/9 · '+receipt.points+'/900'+(receipt.saved?'':' · session'):
        fr?'Trois voies · Un tour de kart':'Three lanes · One kart lap'}</span>
      <span>{fr?'Prendre le départ':'Start run'} →</span>
    </button>
    {launch&&<BalconyPortal id={id} lang={lang} paused={paused} launch={launch} onCue={onCue}
      close={()=>setLaunch(null)} record={setReceipt}/>}
  </div>;
}
