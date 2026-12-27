import React,{useEffect,useMemo,useRef,useState} from 'react';
import { badge,circuit,emptyTurns,festivals,loom,pinFestival,saveFestival,turnPiece } from '../game/windowFestivals.js';

const sides=[['nord','north'],['est','east'],['sud','south'],['ouest','west']];
const replies=[['À la place publique','To the square'],['En main propre','By hand']];

export default function WindowFestival({post,i,img,book,update}){
  const board=useMemo(()=>loom(post),[post]);
  const [turns,setTurns]=useState(book.draft),[choice,choose]=useState(null);
  const [hint,advise]=useState(false);
  const net=circuit(board,turns);
  const pending=useRef(null),title=useRef(null);
  const story=festivals[post.id],t=(fr,en)=>i?en:fr;
  function flush(){
    const job=pending.current;
    if(!job)return;
    pending.current=null;clearTimeout(job.timer);job.write();
  }
  useEffect(()=>{
    document.addEventListener('visibilitychange',flush);
    return ()=>{document.removeEventListener('visibilitychange',flush);flush();};
  },[]);
  useEffect(()=>{
    if(choice!==null||net.done)title.current?.focus();
  },[choice,net.done]);
  function save(next,n=null){
    advise(false);choose(n);setTurns(next);
    clearTimeout(pending.current?.timer);
    const write=()=>update(prev=>saveFestival(prev,post,next,n));
    pending.current={write,timer:setTimeout(flush,650)};
    if(n!==null||next===emptyTurns||circuit(board,next).done)flush();
  }
  function focusCell(e,n){
    const shift={ArrowLeft:-1,ArrowRight:1,ArrowDown:5,ArrowUp:-5}[e.key];
    if(!shift)return;
    e.preventDefault();e.stopPropagation();
    for(let k=n+shift;k>=0&&k<20;k+=shift){
      if(Math.abs(shift)===1&&Math.floor(k/5)!==Math.floor(n/5))break;
      if(board[k]&&!board[k].ends){e.currentTarget.parentElement.children[k].focus();break;}
    }
  }
  return <div className="wf-layout" data-festival={post.id}>
    <div>
      {choice===null?<div className="wf-board" style={{backgroundImage:'linear-gradient(#04142766,#061428b3),url('+img+')'}}>
        {board.map((piece,n)=>{
          if(!piece)return <span key={n}/>;
          const bits=net.tiles[n],lit=net.lit.has(n);
          const desc=sides.filter((_,k)=>bits&(1<<k)).map(row=>row[i]).join(', ');
          const label=piece.ends?(piece.first?t('Départ','Source'):t('Arrivée','Receiver')):t('Tourner','Rotate');
          return <button key={n} disabled={piece.ends||net.done} data-piece={n} data-lit={lit} data-hint={hint&&net.hint===n}
            aria-label={label+' '+String.fromCharCode(n+65)+' · '+desc+(lit?t(' · allumé',' · lit'):'')}
            onKeyDown={e=>focusCell(e,n)} onClick={()=>save(turnPiece(board,turns,n))}>
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="25" fill="#082034" stroke="#90bfd355"/>
              {[0,1,2,3].map(d=>bits&(1<<d)?<path key={d} d="M32 32V-2" stroke="currentColor" strokeWidth="7" transform={'rotate('+d*90+' 32 32)'}/>:null)}
              <circle cx="32" cy="32" r={piece.ends?17:8} fill="#091e30" stroke="currentColor" strokeWidth="3"/>
              {piece.ends?<path d={piece.first?'M32 18L36 28L46 32L36 36L32 46L28 36L18 32L28 28Z':'M21 25H43V39H21ZM21 25L32 34L43 25'} fill="none" stroke="#ffda8b" strokeWidth="2.3"/>:
              <circle cx="32" cy="32" r="3" fill="currentColor"/>}
            </svg>
          </button>;
        })}
      </div>:<div className="wf-end" style={{backgroundImage:'linear-gradient(#04142755,#061428cc),url('+img+')'}}>
        <img alt={replies[choice][i]} src={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(badge(post,choice))}/>
        <button data-gala-again onClick={()=>{choose(null);setTurns(emptyTurns);}}>{t('Rejouer la veillée','Replay vigil')}</button>
      </div>}
      <div className="wl-stats" aria-live="polite">
        {choice===null?<><span>{t('Lumière','Light')} · {net.lit.size}/{story.line.length}</span>
          {!net.done&&<><button data-gala-hint onClick={()=>advise(true)}>{t('Indice','Hint')}</button>
            <button onClick={()=>save(emptyTurns)}>{t('Repartir','Restart')}</button></>}</>:replies[choice][i]}
      </div>
    </div>
    <aside className="wl-job">
      <small>{post.author}</small>
      <h3 ref={title} tabIndex="-1">{story.question[i]}</h3>
      {choice!==null?<p data-gala-reply>{story.answers[choice][i]}</p>:net.done?
        <div className="wl-line">{replies.map((r,n)=><button key={n} className="po-go" data-gala-answer={n} onClick={()=>save(turns,n)}>{r[i]} {book.won[n]?'✓':'→'}</button>)}</div>:
        <p>{t('Tourne les pièces pour relier l’étoile à l’enveloppe. Toute la ligne doit s’allumer.','Turn the pieces to connect the star to the envelope. Light every segment.')}</p>}
      {book.won.map((won,n)=>won&&<div className="wl-line" key={n}>
        <a className="wl-token" href={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(badge(post,n))} download={post.id+'-'+n+'.svg'}>{replies[n][i]} ↓ SVG</a>
        <button data-pin={n} aria-pressed={book.worn===n} onClick={()=>update(old=>pinFestival(old,post,book.worn===n?null:n))}>
          {book.worn===n?t('Retirer','Remove'):t('Exposer','Display')}</button>
      </div>)}
      <small>{t('Insignes du quartier','District badges')} · {book.won.filter(Boolean).length}/2</small>
    </aside>
  </div>;
}
