import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import WatchCampaign from '../../src/components/WatchCampaign.jsx';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';

// Offline practice never consults a game profile. Persist just this booklet's
// local records, even if a game is also running on the same origin.
const key='mb-bible-watch-v1';
const worlds=Object.keys(interiorPlans).sort((a,b)=>a.localeCompare(b,'fr'));
const query=new URLSearchParams(location.search);
const lang=query.get('lang')==='en'?'en':'fr';
document.documentElement.lang=lang;
export function Practice(){
  const [book,setBook]=useState(()=>{
    try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
  });
  useEffect(()=>{
    try{localStorage.setItem(key,JSON.stringify(book));}catch{/* Ephemeral practice in a sandboxed browser. */}
  },[book]);
  return <WatchCampaign standalone lang={lang} initialWorld={query.get('world')||'Nexus de Convergence'}
    worlds={worlds} progress={book} update={setBook}/>;
}
createRoot(document.getElementById('training')).render(<Practice/>);
