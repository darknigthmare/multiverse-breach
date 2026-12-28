import React, { useEffect,useMemo,useRef,useState } from 'react';
import { createPortal } from 'react-dom';
import { watchPlan,watchRecord,watchReplay } from '../game/watch/round.js';
import useModalDialog from './collection/useModalDialog.js';
import '../game/watch/round.css';

function WatchPortal({plan,lang,entry,paused,save,onCue,close}){
  const overlay=useRef(null),host=useRef(null),activity=useRef(null);
  const initial=useRef(entry),callbacks=useRef(null);
  const [problem,setProblem]=useState(false),[loading,setLoading]=useState(true);
  callbacks.current={save,onCue,close,paused};
  const fr=lang==='fr';

  useModalDialog({
    open:!paused,dialogRef:overlay,overlayRef:overlay,initialFocusRef:host,
    onClose:()=>activity.current?activity.current.run('cancel'):close()
  });
  useEffect(()=>{
    let live=true;
    // Do not load the geometry, WebGL programs or texture generators while
    // opening the city map. The overlay owns their full lifetime.
    import('../game/watch/mount.js').then(({mountWatch})=>{
      if(!live||!host.current)return;
      activity.current=mountWatch(host.current,plan,{
        lang,record:initial.current,
        save:(before,moves)=>callbacks.current.save(plan,before,moves),
        exit:()=>callbacks.current.close(),
        cue:name=>callbacks.current.onCue?.(name)
      });
      activity.current.pause(callbacks.current.paused);
      setLoading(false);
    }).catch(()=>{
      if(live){setLoading(false);setProblem(true);}
    });
    return ()=>{
      live=false;
      activity.current?.dispose();activity.current=null;
    };
  },[plan,lang]);
  useEffect(()=>{activity.current?.pause(paused);},[paused]);

  return createPortal(<div className="vig-overlay" ref={overlay} role="dialog" aria-modal="true"
    hidden={paused} aria-label={plan.lanterns?(fr?'Ronde des allumeurs':'Lamplighter rounds'):(fr?'Ronde des vigies':'Watch rounds')}>
    <div ref={host} className="vigies" tabIndex={-1}/>
    {(loading||problem)&&<div className="vig-load" role="status">
      <strong>{problem?(fr?'La vue de rue est indisponible.':'Street view unavailable.'):
        (fr?'Ouverture des terrasses…':'Opening the terraces…')}</strong>
      <button type="button" className="btn-retro" onClick={close}>{fr?'Retour au plan':'Back to the map'}</button>
    </div>}
  </div>,document.body);
}

function RoundCard({district,lang,progress,paused,save,onCue,mode}){
  const [open,setOpen]=useState(false);
  const plan=useMemo(()=>watchPlan(district.universe,mode),[district.universe,mode]);
  const raw=progress?.cityWatches?.[plan?.slot];
  const entry=useMemo(()=>watchRecord(plan,raw),[plan,raw]);
  if(!plan||plan.id!==district.id)return null;
  const fr=lang==='fr',best=entry?.best?.length;
  const pending=entry?.walk&&watchReplay(plan,entry.walk);
  const title=plan.lanterns?(fr?'Ronde des allumeurs':'Lamplighter rounds'):(fr?'Ronde des vigies':'Watch rounds');
  const label=plan.lanterns?(fr?'Leviers et feux':'Switches and flames'):(fr?'À hauteur de rue':'Street view');
  const start=plan.lanterns?(fr?'Prendre la lanterne':'Take the lantern'):(fr?'Explorer en 3D':'Explore in 3D');
  return <div className="mosaic-wing-list mosaic-watch-card">
    <button type="button" onClick={()=>setOpen(true)} aria-haspopup="dialog"
      data-watch-walk={plan.lanterns?undefined:plan.id} data-watch-lanterns={plan.lanterns?plan.id:undefined}>
      <b>{title} · {plan.street.title[fr?0:1]}</b>
      <span>{label} · {pending?.index??(best?plan.posts.length:0)}/{plan.posts.length}
        {best?' · '+(fr?'Record ':'Best ')+best+(best===plan.par?' ★':''):''}</span>
      <span>{entry?.walk?(fr?'Reprendre la ronde':'Resume round'):start} →</span>
    </button>
    {open&&<WatchPortal plan={plan} entry={entry} lang={lang} paused={paused} save={save} onCue={onCue} close={()=>setOpen(false)}/>}
  </div>;
}

export default function WatchTicket(props){
  return <>
    <RoundCard {...props} mode="watch"/>
    <RoundCard {...props} mode="lanterns"/>
  </>;
}
