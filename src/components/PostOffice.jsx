import WindowLine,{WindowArchive} from './WindowLine.jsx';
import React,{useEffect,useEffectEvent,useMemo,useRef,useState} from 'react';
import { glide, replayFlight, flightRoute, redRow, span, arrows, keys, postalLedger, deliverLetter, resumeLetter } from '../game/swallows.js';
import { posts, lastPost, sectors } from '../game/swallowLetters.js';
import CopperLine from './CopperLine.jsx';
import { wireRecord, wireLedger } from '../game/copperLine.js';
import DawnLine,{DawnArchive} from './DawnLine.jsx';
import NightTrain from './NightTrain.jsx';
import { trainBook } from '../game/nightTrain.js';
import { nightDispatches } from '../game/nightDispatches.js';
import quay from '../assets/quai-zero.png';
import './PostOffice.css';

function Swallow(){
  return <svg viewBox="0 0 52 46" aria-hidden="true">
    <path d="M3 4L29 16L49 6L35 25L47 41L24 31L8 43L13 24Z" fill="#ffb747" stroke="#fff1b1" strokeWidth="2"/>
    <path d="M3 4L28 21L49 6L24 31L8 43L18 22Z" fill="#fff2b5"/>
    <path d="M13 24L28 21L24 31Z" fill="#dd6618"/>
  </svg>;
}
function Seal({post,box}){
  return <svg viewBox="0 0 64 64" className="po-seal" aria-hidden="true" fill="none" stroke="currentColor">
    <circle cx="32" cy="32" r="30" strokeWidth="2.4" strokeDasharray="2 2"/>
    <circle cx="32" cy="32" r="26"/>
    <path d={post.note.mark} strokeWidth="2.6" transform="translate(8 8)" strokeLinecap="round" strokeLinejoin="round"/>
    {box && <><circle cx="53" cy="51" r="10" fill="#0c2532"/><text x="53" y="56" textAnchor="middle" fill="currentColor" fontSize="13" stroke="none">{box}</text></>}
  </svg>;
}
const dirNames=[['Haut','Up'],['Droite','Right'],['Bas','Down'],['Gauche','Left']];
const pos=n=>({left:(n%span+.5)/span*100+'%',top:(Math.floor(n/span)+.5)/6*100+'%'});
function Sky({post,state,move,i,img}){
  const start=useRef(null);
  const {field}=post;
  const red=redRow(field,state);
  const prev=state.trail?replayFlight(field,state.path.slice(0,-1)).at:state.at;
  const flight=[prev,...(state.trail||[])];
  const center=n=>[(n%span+.5)*60,(Math.floor(n/span)+.5)*60];
  const paper=useRef(null);
  const path=state.path;
  useEffect(()=>{
    if(!path || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const from=replayFlight(field,path.slice(0,-1));
    const {trail}=glide(field,from,path.at(-1));
    const motion=paper.current.animate([from.at,...trail].map(pos),{duration:Math.min(460,(trail.length+1)*70),easing:'ease-out'});
    return ()=>motion.cancel();
  },[field,path]);
  return <div className="po-sky" data-flight-pos={state.at}
    onPointerDown={e=>{start.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId);}}
    onPointerCancel={()=>{start.current=null;}}
    onPointerUp={e=>{
      if(!start.current)return;
      const dx=e.clientX-start.current[0],dy=e.clientY-start.current[1];start.current=null;
      if(Math.max(Math.abs(dx),Math.abs(dy))>=16)move(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'));
    }}>
    <img alt="" className="po-ground" src={img} onError={e=>{e.currentTarget.hidden=true;}}/>
    {[...field.cells].map((c,n)=>{
      const wind='^>v<'.indexOf(c);
      const letter=c==='A'||c==='B';
      const text=wind>=0?arrows[wind]:letter?c:c==='*'&&!(state.mask&(1<<field.sparks.indexOf(n)))?'✦':
        c==='X'&&!state.opened?'▥':c==='K'&&!state.opened?<svg width="68%" viewBox="0 0 42 42" fill="none" stroke="#ffda80" strokeWidth="4"><circle cx="28" cy="13" r="8"/><path d="M22 19L6 35m3-3 5 5m0-10 5 5"/></svg>:c==='S'?'◌':'';
      return <div key={n} className={'po-tile '+(c==='#'?'po-stone':letter?'po-box po-'+c:wind>=0?'po-gust':c==='X'||c==='K'?'po-lock':'')}
        data-red={red===Math.floor(n/span)}>{text}</div>;
    })}
    <svg viewBox="0 0 420 360" className="po-trace" aria-hidden="true">
      <polyline points={flight.map(n=>center(n).join(',')).join(' ')} strokeWidth="3" stroke="#fad68b" strokeDasharray="5 6" fill="none"/>
      {keys.map((key,j)=>{
        const next=glide(field,state,key);
        return next?<path key={key} d="M-5 -22L0 -27L5 -22" stroke="#fff" strokeWidth="2" fill="none"
          transform={'translate('+center(state.at).join(' ')+') rotate('+j*90+')'}/>:null;
      })}
    </svg>
    <div className="po-bird" style={pos(state.at)} role="img" aria-label={(i?'Swallow':'Hirondelle')+' '+(state.at%span+1)+' × '+(1+Math.floor(state.at/span))}><Swallow/></div>
  </div>;
}

function Letters({visible,progress,update,lang,standalone,close}){
  const i=lang==='fr'?0:1,t=(a,b)=>i?b:a;
  const ledger=postalLedger(progress,visible);
  const draft=resumeLetter(progress,visible);
  const next=visible.find(p=>ledger.opened.has(p.id)&&!ledger.records.get(p.id).last);
  const [seal,openSeal]=useState(false);
  const [branch,choose]=useState(null);
  const [picked,pick]=useState(draft?.id||next?.id||progress.lastPost);
  const post=visible.find(p=>p.id===picked)||visible[0];
  const {field,note,id}=post;
  const record=ledger.records.get(id);
  const [page,setPage]=useState('desk');
  const [review,show]=useState(null);
  const [path,setPath]=useState('');
  const [advice,say]=useState('');
  const [paused,pause]=useState(false);
  const [full,zoom]=useState(false);
  const [bad,broken]=useState(null);
  const title=useRef(null);
  const state=replayFlight(field,path);
  const box=review||state.delivered||record.last;
  const wiring=page==='wire';
  const wires=wireLedger(progress,visible,ledger.records);
  const book=useMemo(()=>trainBook(progress,visible),[progress,visible]);
  const train=book.rows.get(id)?.[box];
  const route=wireRecord(progress,field,box,record);
  const finished=page==='result';
  const flying=page==='flight';
  const canPlay=ledger.opened.has(id);
  const img=post.image&&bad!==id?(standalone?'../../public/':'/')+post.image:quay;
  const ready=draft?.id===id;
  const number=visible.indexOf(post)+1;
  const totals=ledger.cleared+' / '+visible.length;
  const byBox=b=>t(b==='A'?'Registre public':'Remise en main propre',b==='A'?'Public record':'Private delivery');
  const name=t('Les hirondelles du quai Zéro','Swallows of Platform Zero');
  const count=field.sparks.filter((_,k)=>state.mask&(1<<k)).length;
  useEffect(()=>{
    if(page==='night'||page==='dawn'||page==='roof')return;
    const heading=title.current;
    heading.focus({preventScroll:true});
    heading.closest('.po-window').scrollTop=0;
  },[page,paused,id,full]);
  function board(key=id,b=box){
    pick(key);show(b);setPage('night');pause(false);setPath('');zoom(false);
  }
  function depart(choice,destination=id,address=box,revers=false){
    openSeal(revers);
    pick(destination);show(address);choose(choice);setPage('dawn');
  }
  function desk(key){
    pick(key);setPage('desk');say('');setPath('');pause(false);show(null);
  }
  function begin(){
    setPath(ready?draft.path:'');say('');setPage('flight');show(null);
  }
  function save(){
    update(prev=>({...prev,mailDraft:{id,path}}));
    desk(id);
  }
  function move(key){
    if(paused || !flying || full)return;
    const dest=glide(field,state,key);
    if(!dest){
      say(state.turn>=128?t('Limite atteinte. Annule ou recommence.','Limit reached. Undo or restart.'):
        t('Vol bloqué. Suis un chevron blanc.','Blocked. Follow a white chevron.'));
      return;
    }
    say('');
    setPath(dest.path);
    if(dest.delivered){
      update(prev=>deliverLetter(prev,visible,id,dest.path));
      setPage('result');
    }
  }
  function hint(b){
    const plan=flightRoute(field,state,b);
    say(plan?t('Vers ','To ')+b+' · '+arrows[keys.indexOf(plan[0])]+' · '+plan.length+t(' vols restants',' flights left')
      :t('Impasse. Annule le dernier vol.','Dead end. Undo the last flight.'));
  }
  function back(){
    if(full)zoom(false);
    else if(flying)pause(!paused);
    else if(wiring)setPage('desk');
    else if(finished)desk(id);
    else close();
  }
  // An undo can disable the focused button. The browser then targets the
  // document for the next key. Only the open dialog owns flight commands.
  const command=useEffectEvent(e=>{
    if(page==='night'||page==='dawn'||page==='roof')return;
    if(e.ctrlKey||e.altKey||e.metaKey||(e.target.tagName==='SELECT' && e.key!=='Escape'))return;
    const key=e.key.toLowerCase(),dir={arrowup:'U',arrowright:'R',arrowdown:'D',arrowleft:'L'}[key];
    if(key!=='escape' && (!flying || !(dir || ['p','backspace'].includes(key))))return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    if(key==='escape'||key==='p')back();
    else if(!paused && key==='backspace'){setPath(path.slice(0,-1));say('');}
    else if(dir)move(dir);
  });
  useEffect(()=>{
    const onKey=e=>command(e);
    document.addEventListener('keydown',onKey,true);
    return ()=>document.removeEventListener('keydown',onKey,true);
  },[]);
  const done=visible.length-(visible.some(p=>p.id===lastPost)?1:0);
  const archive=ledger.publicCount;
  const ending=archive*2===done?
    t('À chaque nom inscrit répond un secret confié. Lise garde une table libre pour les deux sortes de courrier.','Every name entered has a secret in reply. Lise keeps a desk open for both kinds of mail.'):
    archive*2>done?t('Au matin, les voisins lisent le journal des arrivées à haute voix devant le quai.','In the morning neighbours read the arrivals gazette aloud on the platform.'):
      t('À l’aube, Lise trouve des enveloppes sous sa porte. Chaque famille a répondu de sa main.','At dawn Lise finds envelopes under her door. Every family wrote back in its own hand.');
  if(page==='roof')return <WindowLine post={post} i={i} img={img} progress={progress} update={update} close={()=>desk(id)}/>;
  if(page==='dawn'&&train?.[branch])return <DawnLine seal={seal} post={post} box={box} choice={branch} i={i}
    img={img} progress={progress} update={update} close={()=>setPage('desk')}/>;
  if(page==='night'&&train)return <NightTrain key={id+box} post={post} visible={visible} book={book}
    update={update} i={i} box={box} img={img} jump={desk} depart={depart} close={()=>setPage('desk')}/>;
  return <div className="po-window" data-po-page={page} data-po-world={id}>
    <header>
      <div>
        <small>{t('Cellule ZERO   /   Courrier','ZERO squad   /   Mail')} · {totals}</small>
        <h2 tabIndex="-1" ref={title}>{wiring?t('Le fil de cuivre','The copper wire')+' · '+post.place[i]:flying?post.place[i]:name}</h2>
      </div>
      <button type="button" onClick={back} data-po-back>{wiring||full||finished?t('Retour','Back'):flying?(paused?t('Reprendre','Resume'):'Pause'):standalone?t('Fermer','Close'):t('Quitter','Exit')}</button>
    </header>
    {page==='desk'&&!full&&progress.sealLine&&<WindowArchive visible={visible} progress={progress} i={i}
      visit={key=>{pick(key);setPage('roof');}}/>}
    {wiring?<CopperLine post={post} progress={progress} update={update} box={box} i={i} img={img}
      total={visible.length} ledger={wires} close={back} board={()=>board()}/>:
    full?<img className="po-full" src={box?img:quay} alt={post.place[i]}/>:
    paused?<section className="po-break">
      <h3>{t('Courrier en attente','Mail on hold')}</h3>
      <p>{t('Une seule tournée peut rester en attente. Sauvegarder remplace le vol précédent.','There is one pending flight slot. Saving replaces the previous flight.')}</p>
      <button onClick={save} data-po-save>{t('Sauver et retourner au quai','Save and return to platform')}</button>
      <button onClick={()=>desk(id)}>{t('Quitter sans sauvegarder','Leave without saving')}</button>
    </section>:flying?
    <div className="po-play">
      <div>
        <div className="po-strip"><b>✦ {count} / 3</b><span>{t('Vols','Flights')} · {state.turn}</span><span>{state.opened?t('Grille ouverte','Gate open'):sectors[post.sector][i]}</span></div>
        <Sky post={post} state={state} move={move} i={i} img={img}/>
      </div>
      <aside>
        <div className="po-dirs">{[3,0,2,1].map(j=><button key={j} data-po-dir={keys[j]} onClick={()=>move(keys[j])}
          aria-label={dirNames[j][i]}>{arrows[j]}</button>)}</div>
        <div className="po-tools">
          <button data-po-undo disabled={!path} onClick={()=>{setPath(path.slice(0,-1));say('');}}>{t('Annuler','Undo')}</button>
          <button onClick={()=>{setPath('');say('');}}>{t('Repartir','Restart')}</button>
          {['A','B'].map(b=><button key={b} data-po-hint={b} onClick={()=>hint(b)}>{t('Aide','Hint')} {b}</button>)}
        </div>
        <div className="po-call" role="status">{advice||t('Prends les trois étoiles, puis rejoins A ou B.','Get three stars, then reach A or B.')}</div>
        <div className="po-rules">
          <b>A · {byBox('A')}</b><b>B · {byBox('B')}</b>
          <p>{t('Glisse le doigt ou utilise les flèches. L’oiseau file jusqu’au mur ou à la boîte. Les chevrons blancs indiquent les départs possibles.','Swipe or use arrows. The bird flies until a wall or a box. White chevrons mark legal directions.')}</p>
          {post.sector>=1&&<p>{t('La clé ouvre la grille pour le reste du vol.','The key opens the gate for this flight.')}</p>}
          {post.sector>=2&&<p>{t('Les flèches bleues dévient le vol.','Blue arrows turn the bird.')}</p>}
          {field.press&&<p>{t('Presse mobile · traverse la rangée rouge sans t’y arrêter. Les étoiles modifient sa trajectoire.','Moving press · cross the red row without landing on it. Stars affect its course.')}</p>}
        </div>
      </aside>
    </div>:
    <div className="po-body">
      <div>
        <button className="po-scene" onClick={()=>zoom(true)} aria-label={t('Agrandir le décor','Enlarge scenery')}>
          <img alt={post.place[i]} src={finished||box?img:quay} onError={()=>broken(id)}/>
          <span>{finished||box?post.place[i]:t('Quai Zéro · Nexus de Convergence','Platform Zero · Convergence Nexus')} +</span>
        </button>
        {box?<article className="po-note" data-po-ending={box}>
          <Seal post={post} box={box}/>
          <small>{byBox(box)} · {record[box]?.length} {t('vols','flights')}</small>
          <p>{note[box][i]}</p>
          {id===lastPost&&<p>{ending}</p>}
          <div className="po-actions">
            {['A','B'].map(b=>record[b]&&<button key={b} aria-pressed={box===b} onClick={()=>show(b)}>{t('Relire','Read')} {b}</button>)}
            <a href={img} download={id+'.png'}>{t('Illustration','Artwork')} ↓</a>
          </div>
        </article>:<article className="po-note">
          <small>{t('Lise · Maîtresse de poste','Lise · Postmaster')}</small>
          <p>{t('« Une passagère de la Route X a cousu ce fil de cuivre dans mon sac. Il tire vers vingt villes. Plie ses lettres en hirondelles et rapporte-moi les réponses. »',
            '“A Route X passenger stitched this copper thread into my bag. It pulls towards twenty cities. Fold her letters into swallows and bring me the replies.”')}</p>
        </article>}
      </div>
      <aside>
        <small>{t('Destinations','Destinations')} · {ledger.stamps} / {visible.length*2} {t('timbres','stamps')}</small>
        <select data-po-select aria-label={t('Destination','Destination')} value={id} onChange={e=>desk(e.target.value)}>
          {visible.map((p,n)=><option value={p.id} key={p.id}>{ledger.records.get(p.id).last?'◆':ledger.opened.has(p.id)?'◇':'–'} {n+1}. {p.world}</option>)}
        </select>
        <article className="po-letter">
          <Seal post={post}/>
          <small>{String(number).padStart(2,'0')} · {sectors[post.sector][i]}</small>
          <h3>{post.place[i]}</h3>
          <p>{note.message[i]}</p>
          <small>— {post.author}</small>
        </article>
        {route&&<button className="wire-start" data-wire-start={box} onClick={()=>setPage('wire')}>
          {route.done?'✓ ':''}{t('Le fil de cuivre','The copper wire')} · {box} · {route.done?t('Relire','Read'):route.path?t('Reprendre','Continue'):t('À pied','On foot')} →
        </button>}
        {train&&<button className="nt-launch" data-night-start={box} onClick={()=>board()}>
          {train.draft?t('Reprendre','Continue'):train.latest?'✓':t('Combat','Battle')} · {nightDispatches[id].name[i]} →
        </button>}
        {['C','V'].map(k=>train?.[k]&&<button key={k} className="dl-launch" data-dawn-start={k} onClick={()=>depart(k)}>
          {t('Aiguillages de l’aube','Dawn switches')} · {k==='C'?t('Cloche','Bell'):t('Voile','Veil')} →
        </button>)}
        {wires.lines>0&&<small>{t('Lignes reliées','Connected lines')} · {wires.lines} / {visible.length*2}</small>}
        {finished&&next&&<button className="po-go" data-po-next onClick={()=>desk(next.id)}>{t('Lettre suivante','Next letter')} →</button>}
        {canPlay?<button onClick={begin} data-po-start className={finished&&next?'':'po-go'}>
          {ready?t('Reprendre le vol','Resume flight'):record.last?t('Rejouer','Replay'):t('Lancer l’hirondelle','Launch the swallow')} →</button>:
          <p>{post.sector===4?t('Livre une lettre dans chaque monde disponible.','Deliver one letter in every available world.'):
            t('Livre des lettres dans les secteurs précédents. Objectif cumulé de ','Deliver mail in the earlier sectors. Cumulative target of ')+post.sector*3+'.'}</p>}
        {draft&&!ready&&<button onClick={()=>desk(draft.id)}>{t('Vol en attente','Saved flight')} · {visible.find(p=>p.id===draft.id).world}</button>}
        {book.wins>0&&<DawnArchive progress={progress} visible={visible} train={book} i={i} depart={depart}/>}
        {wires.lines>0&&<details className="nt-book">
          <summary>{t('Le train des noms rayés','The train of crossed-out names')} · {book.wins} / {visible.length*2}</summary>
          <p className="po-caption">{t('Termine le fil de cuivre pour monter sur le toit. ✦ Gardien · ◆ Victoire · ✓ En cours','Finish the wire to climb onto the roof. ✦ Guardian · ◆ Won · ✓ In progress')}</p>
          <p>{t('Fins','Endings')} · {book.branches} / {visible.length*4} · {t('Sans faute','Flawless')} · {book.perfect}</p>
          <div>{visible.map(dest=><div key={dest.id} className="nt-station">
            <button className="nt-stop" onClick={()=>desk(dest.id)}>{nightDispatches[dest.id].guardian?'✦ ':''}{dest.place[i]}</button>
            {['A','B'].map(b=>{
              const seat=book.rows.get(dest.id)[b];
              return <button key={b} disabled={!seat} data-night-seat={dest.id+'-'+b} className={seat?.latest?'nt-star':''}
                aria-label={dest.place[i]+' · '+b} onClick={()=>board(dest.id,b)}>
                {b}{seat?.draft?' ✓':seat?.latest?' ◆':''}
              </button>;
            })}
          </div>)}</div>
        </details>}
        <details className="po-album">
          <summary>{t('Album des timbres','Stamp album')} · {ledger.stamps} / {visible.length*2}</summary>
          <div>
            {visible.map((dest,n)=>{
              const entry=ledger.records.get(dest.id);
              const earned=Number(!!entry.A)+Number(!!entry.B);
              return <button key={dest.id} title={dest.world} data-po-stamp={dest.id}
                aria-label={dest.world+' · '+earned+'/2'} aria-pressed={dest.id===id}
                data-earned={earned} onClick={()=>desk(dest.id)}>
                {earned?<Seal post={dest}/>:n+1}
              </button>;
            })}
          </div>
          <p>{t('Jade · une réponse. Or · les deux réponses.', 'Jade · one reply. Gold · both replies.')}</p>
        </details>
        <p className="po-caption">{t('Chaque remise conserve son timbre. La dernière version de chaque lettre détermine l’épilogue.','Keep both stamps. The latest delivery of each letter determines the epilogue.')}</p>
      </aside>
    </div>}
  </div>;
}

export default function PostOffice({progress,update,lang,hidden=[],standalone=false}){
  const [open,setOpen]=useState(standalone),dialog=useRef(null),trigger=useRef(null);
  const visible=posts.filter(p=>!hidden.includes(p.world));
  const fr=lang==='fr';
  const ledger=postalLedger(progress,visible);
  useEffect(()=>{
    if(!open || !dialog.current)return;
    const modal=dialog.current,button=trigger.current;
    modal.showModal();
    return ()=>{modal.close();button?.focus({preventScroll:true});};
  },[open]);
  if(!visible.length)return null;
  return <>
    <button className="po-enter" ref={trigger} data-po-open onClick={()=>setOpen(true)} aria-haspopup="dialog">
      <Swallow/><span>{fr?'Les hirondelles du quai Zéro':'Swallows of Platform Zero'}</span><b>{ledger.cleared} / {visible.length}</b>
    </button>
    {open&&<dialog ref={dialog} className="po-modal" aria-label={fr?'Le courrier du Nexus':'Nexus mail'} onCancel={e=>e.preventDefault()}>
      <Letters visible={visible} progress={progress} update={update} lang={lang} standalone={standalone} close={()=>setOpen(false)}/>
    </dialog>}
  </>;
}
