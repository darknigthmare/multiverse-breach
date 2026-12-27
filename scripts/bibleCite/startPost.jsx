import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import SampleDawn from './startDawn.jsx';
import PostOffice from '../../src/components/PostOffice.jsx';

const key='mb-bible-post-v1';
const params=new URLSearchParams(location.search);
const en=params.get('lang')==='en',trial=params.get('essai'),sample=['aube','revers','fenetres'].includes(trial);
document.documentElement.lang=en?'en':'fr';
export function Practice(){
  const [book,setBook]=useState(()=>{
    try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
  });
  useEffect(()=>{
    if(sample)return;
    try{localStorage.setItem(key,JSON.stringify(book));}catch{/* memory-only in private file viewers */}
  },[book]);
  return <section style={{maxWidth:'950px',margin:'3rem auto',color:'white',fontFamily:'system-ui'}}>
    <a style={{color:'#a1f2de'}} href="index.html">← Multiverse Breach</a> · <a style={{color:'#ffe0aa'}} href={(en?'?lang=fr':'?lang=en')+(sample?'&essai='+trial:'')}>{en?'Français':'English'}</a>
    {sample?<SampleDawn en={en} seal={trial!=='aube'} roofs={trial==='fenetres'}/>:<PostOffice standalone lang={en?'en':'fr'} progress={book} update={setBook}/>}
  </section>;
}
createRoot(document.getElementById('training')).render(<Practice/>);
