import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import PostOffice from '../../src/components/PostOffice.jsx';

const key='mb-bible-post-v1';
const en=new URLSearchParams(location.search).get('lang')==='en';
document.documentElement.lang=en?'en':'fr';
export function Practice(){
  const [book,setBook]=useState(()=>{
    try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
  });
  useEffect(()=>{
    try{localStorage.setItem(key,JSON.stringify(book));}catch{/* memory-only in private file viewers */}
  },[book]);
  return <section style={{maxWidth:'950px',margin:'3rem auto',color:'white',fontFamily:'system-ui'}}>
    <a style={{color:'#a1f2de'}} href="index.html">← Multiverse Breach</a> · <a style={{color:'#ffe0aa'}} href={en?'?lang=fr':'?lang=en'}>{en?'Français':'English'}</a>
    <PostOffice standalone lang={en?'en':'fr'} progress={book} update={setBook}/>
  </section>;
}
createRoot(document.getElementById('training')).render(<Practice/>);
