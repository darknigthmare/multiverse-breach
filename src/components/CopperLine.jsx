import React,{startTransition,useEffect,useEffectEvent,useRef,useState} from 'react';
import {keys,arrows,span,neighbour} from '../game/swallows.js';
import {retraceWire,walkWire,wireTarget,wireRoute,wireLimit,wireRecord,saveWire} from '../game/copperLine.js';
import {copperVoices} from '../game/copperVoices.js';
import telegraph from '../assets/fil-de-cuivre.png';
import './CopperLine.css';

const x=n=>(n%span+.5)*60;
const y=n=>(Math.floor(n/span)+.5)*60;
const labels=[['Nord','North'],['Est','East'],['Sud','South'],['Ouest','West']];

function LineMap({field,state,img,move}){
  const cells=[...field.cells];
  const target=wireTarget(field,state);
  const pointer=useRef(null);
  const points=state.trail.map(n=>[x(n),y(n)].join(',')).join(' ');
  return <div className="po-sky wire-map" data-wire-at={state.at}
    onPointerDown={e=>{pointer.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId);}}
    onPointerCancel={()=>{pointer.current=null;}}
    onPointerUp={e=>{
      if(!pointer.current)return;
      const dx=e.clientX-pointer.current[0],dy=e.clientY-pointer.current[1];pointer.current=null;
      if(Math.max(Math.abs(dx),Math.abs(dy))>=14)move(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'));
      else {
        const rect=e.currentTarget.getBoundingClientRect();
        const to=Math.floor((e.clientX-rect.left)*7/rect.width)+7*Math.floor((e.clientY-rect.top)*6/rect.height);
        const dir=keys.find((_,d)=>neighbour(state.at,d)===to);
        if(dir)move(dir);
      }
    }}>
    <img alt="" src={img} draggable="false" className="po-ground"/>
    <svg viewBox="0 0 420 360" role="img" aria-label={'Position '+(state.at%7+1)+' × '+(1+Math.floor(state.at/7))}>
      <defs>
        <pattern id="brick" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#16293a"/>
          <path d="M0 0H14M0 7H14M2 0V7M9 7V14" stroke="#30455b" strokeWidth="1.5"/>
        </pattern>
      </defs>
      {cells.map((c,n)=>c==='#'?<g key={n} transform={'translate('+x(n)+' '+y(n)+')'}>
        <rect x="-29" y="-25" width="58" height="55" rx="6" fill="#081629"/>
        <rect x="-29" y="-29" width="58" height="50" rx="5" fill="url(#brick)" stroke="#668196" strokeWidth="1.6"/>
        <path d="M-22 -26H22" stroke="#9ab3bc" strokeWidth="2"/>
      </g>:<g key={n}>
        {[1,2].map(d=>{
          const m=neighbour(n,d);
          return cells[m]&&cells[m]!=='#'?<path key={d} d={'M'+x(n)+' '+y(n)+'L'+x(m)+' '+y(m)} stroke="#638087" strokeDasharray="2 6" strokeWidth="4"/>:null;
        })}
        <circle cx={x(n)} cy={y(n)} r="3" fill="#83999b"/>
      </g>)}
      <polyline points={points} fill="none" stroke="#8c5124" strokeWidth="10" strokeLinejoin="round"/>
      <polyline points={points} fill="none" stroke="#ffc172" strokeWidth="4" strokeLinejoin="round"/>
      {cells.map((c,n)=>{
        const k=field.sparks.indexOf(n);
        const rank=k===-1?0:state.box==='A'?k+1:3-k;
        const lit=rank&&rank<=state.linked;
        const label=rank?(lit?'✓':rank):c==='S'?'⚑':c===state.box?c:
          !state.opened&&c==='K'?'K':!state.opened&&c==='X'?'▥':null;
        return label?<g key={n} transform={'translate('+x(n)+' '+y(n)+')'}>
          {n===target&&<circle r="26" fill="#ffa72b38" stroke="#ffe599" strokeWidth="2" strokeDasharray="4 4"/>}
          <circle r="18" strokeWidth="2" fill={lit?'#196956':n===target?'#733619':'#132232'} stroke={n===target?'#ffcd70':'#9ddcd9'}/>
          <text y="7" textAnchor="middle" fill="#fff3d4" fontSize="21" fontWeight="bold">{label}</text>
        </g>:null;
      })}
      <g transform={'translate('+x(state.at)+' '+y(state.at)+')'} stroke="#071a2b" strokeWidth="2.4" strokeLinejoin="round">
        <ellipse rx="23" ry="9" cy="17" fill="#061321" opacity=".8"/>
        <path d="M-8 9L-10 21H-3L0 14L3 21H10L8 9" fill="#c9955a"/>
        <path d="M-6 -6Q-17 1 -18 13L-8 10L0 15L14 10L10 -5Z" fill="#1a999b"/>
        <circle cy="-11" r="11" fill="#ffdb9c"/>
        <path d="M-12 -13Q-10 -26 0 -25Q9 -25 12 -14L-7 -14L-11 -7Z" fill="#22425d"/>
        <path d="M-9 -14H14" stroke="#ffbb64" strokeWidth="3"/>
        <path d="M-5 -2L8 6" stroke="#ecc17c"/>
        <rect x="4" y="1" width="15" height="12" rx="2" fill="#cc6a27"/>
        <path d="M5 3L12 8L18 3" fill="none" stroke="#ffda91" strokeWidth="2"/>
      </g>
    </svg>
  </div>;
}

export default function CopperLine({post,progress,update,box,i,img,total,ledger,close,board}){
  const {field,id}=post;
  const t=(fr,en)=>i?en:fr;
  const saved=wireRecord(progress,field,box);
  const [path,setPath]=useState(saved.path);
  const [tip,hint]=useState('');
  const [full,zoom]=useState(false);
  const state=retraceWire(field,box,path);
  const limit=wireLimit(field,box),left=limit-path.length;
  const voices=copperVoices[id];
  const partner=post.sector===4?t('La passagère','The passenger'):'Lise';
  const lines=[...voices,['J’ai le signal ! Rejoins le fanion pour fermer le circuit.','Got your signal! Reach the flag to close the circuit.']];
  function commit(next){
    hint('');setPath(next);
    // Movement has priority over the underlying hub and its many mission cards.
    const save=()=>update(prev=>saveWire(prev,field,box,next));
    if(retraceWire(field,box,next).done)save();
    else startTransition(save);
  }
  function move(key){
    if(!left || state.done)return;
    const dest=walkWire(field,state,key);
    if(dest)commit(dest.path);
    else hint(t('Passage fermé. Essaie une autre direction.','Path blocked. Try another direction.'));
  }
  const command=useEffectEvent(e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||state.done)return;
    const dir={ArrowUp:'U',ArrowRight:'R',ArrowDown:'D',ArrowLeft:'L'}[e.key];
    if(!dir&&e.key!=='Backspace')return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    if(dir)move(dir);
    else if(path)commit(path.slice(0,-1));
  });
  useEffect(()=>{
    const onKey=e=>command(e);
    document.addEventListener('keydown',onKey,true);
    return ()=>document.removeEventListener('keydown',onKey,true);
  },[]);
  function guide(){
    const route=wireRoute(field,state);
    hint(!route||route.length>left?t('Fil trop court. Annule quelques pas.','Wire too short. Undo some steps.'):
      arrows[keys.indexOf(route[0])]+' · '+route.length+t(' pas jusqu’au fanion',' steps to the flag'));
  }
  const voice=n=><article key={n} className="po-note">
    <small>{n%2?partner:post.author}</small><p>{lines[n][i]}</p>
  </article>;
  const complete=ledger.worlds===total;
  if(full)return <div>
    <img className="po-full" src={telegraph} alt={t('Le fil de cuivre','The copper wire')}/>
    <div className="po-actions">
      <button onClick={()=>zoom(false)}>{t('Fermer','Close')}</button>
      <a href={telegraph} download="fil-de-cuivre.png">{t('Télécharger l’illustration','Download artwork')} ↓</a>
    </div>
  </div>;
  if(state.done)return <div className="po-body" data-wire-done={box}>
    <div>
      <button className="po-scene" onClick={()=>zoom(true)}>
        <img src={telegraph} alt={t('Lise et la passagère relient l’hirondelle au télégraphe','Lise and the passenger wire the swallow to the telegraph')}/>
        <span>{t('Le fil de cuivre','The copper wire')} +</span>
      </button>
      <article className="po-letter">
        <small>{t('Accusé de réception','Receipt')} · {box} · {path.length} / {limit}</small>
        <p>{box==='A'?t('Le signal tinte dans chaque gare. Le nom de la ville paraît au tableau des arrivées.','Every station chimes. The city appears on the arrivals board.'):
          t('Sous la doublure du sac, un second cœur bat. Seule la main posée sur le fil le sent.','A second heart beats beneath the bag’s lining. Only a hand on the wire can feel it.')}</p>
        <b>{ledger.worlds} / {total} {t('lieux reliés','places linked')} · {ledger.lines} / {total*2}</b>
        {complete&&<p data-wire-finale>{t('Toutes les lignes chantent. La passagère accroche son billet de retour au sac de Lise. « Garde-le. Cette fois, c’est moi qui attends sur le quai. »','Every line sings. The passenger pins her return ticket to Lise’s bag. “Keep it. This time I’ll wait on the platform.”')}</p>}
        {ledger.lines===total*2&&<p data-wire-both>{t('Deux coups de clé. Lise passe la sacoche à l’Ancre et monte enfin dans le train.','Two taps on the key. Lise hands the bag to the Anchor and finally boards the train.')}</p>}
      </article>
    </div>
    <aside>
      <button className="nt-launch" data-night-start={box} onClick={board}>
        {t('Combat · Le train des noms rayés','Battle · The train of crossed-out names')} →
      </button>
      {[0,1,2].map(voice)}
      <div className="po-actions">
        <button data-wire-replay onClick={()=>commit('')}>{t('Refaire le trajet','Replay route')}</button>
        <button className="po-go" onClick={close}>{t('Retour au quai','Back to platform')}</button>
      </div>
    </aside>
  </div>;
  return <div className="po-play">
    <div>
      <div className="po-strip"><b>{t('Relais','Relays')} · {state.linked} / 3</b><span>{t('Fil','Wire')} · {left} / {limit}</span></div>
      <LineMap field={field} state={state} img={img} move={move}/>
    </div>
    <aside>
      <div className="po-dirs">{[3,0,2,1].map(j=><button key={j} data-wire-dir={keys[j]} onClick={()=>move(keys[j])}
        disabled={!left} aria-label={labels[j][i]}>{arrows[j]}</button>)}</div>
      <div className="po-tools">
        <button data-wire-undo disabled={!path} onClick={()=>commit(path.slice(0,-1))}>{t('Annuler','Undo')}</button>
        <button onClick={()=>commit('')}>{t('Repartir','Restart')}</button>
        <button data-wire-hint onClick={guide}>{t('Aide','Hint')}</button>
      </div>
      <div role="status" className="wire-voice">
        {(!left||tip)&&<div className="po-call">{left?tip:t('Bobine vide. Annule un pas ou repars.','Empty spool. Undo a step or restart.')}</div>}
        {voice(state.linked)}
      </div>
      <p className="po-caption">{t('Marche sur 1, 2, 3 puis sur le fanion. Touche une case voisine ou utilise les flèches. Chaque pas est sauvegardé.','Walk to 1, 2, 3 then the flag. Tap an adjacent tile or use the arrows. Each step is saved.')}</p>
      {field.cells.includes('K')&&!state.opened&&<b>{t('La clé K ouvre la grille.','Key K opens the gate.')}</b>}
    </aside>
  </div>;
}
