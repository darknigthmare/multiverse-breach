import React,{ useEffect,useRef,useState } from 'react';
import { createExtinctionResonance } from '../game/extinctionResonance.js';
import '../game/extinctionWard/pace.css';

export default function ApproachDoor({home,lang='fr',suspended=false}){
  const opener=useRef(null),room=useRef(null),waiting=useRef(false);
  const [open,setOpen]=useState(false),[error,setError]=useState(false);
  const t=(fr,en)=>lang==='en'?en:fr;
  useEffect(()=>{
    waiting.current=suspended;
    room.current?.suspend(suspended);
  },[suspended]);
  useEffect(()=>{
    if(!open)return;
    let live=true;
    import('../game/extinctionWard/paceRoom.js').then(({openApproaches})=>{
      if(!live)return;
      room.current=openApproaches({home,lang,field:createExtinctionResonance,quit(){
        if(!live)return;
        setOpen(false);
        opener.current?.focus({preventScroll:true});
      }});
      room.current.suspend(waiting.current);
    }).catch(()=>{
      if(live){setOpen(false);setError(true);}
    });
    return ()=>{
      live=false;
      room.current?.close();room.current=null;
    };
  },[open,home,lang]);
  return <>
    <button type="button" className="ed-open" data-approach-door ref={opener} aria-haspopup="dialog"
      aria-expanded={open} onClick={()=>{setOpen(true);setError(false);}}>
      {t('Les quatre approches · Orientation','Four approaches · Navigation')} ↗
    </button>
    {error&&<p role="status">{t('Entraînement indisponible. Réessaie depuis le terrain.',
      'Practice unavailable. Try again from the field.')}</p>}
  </>;
}
