import { festivalBook } from '../game/windowFestivals.js';
import WindowFestival from './WindowFestival.jsx';
import React,{useEffect,useEffectEvent,useMemo,useRef,useState} from 'react';
import {bridgeOpen,deliveries,moves,roofHint,roofJournal,roofLimit,roofReplay,saveRoof,stepRoof,wick} from '../game/windowRoutes.js';
import {souvenir} from '../game/windowKeepsakes.js';
import {windowStories} from '../game/windowStories.js';
import {roofCell,roofPainter} from '../game/windowArt.js';
import {sealPlaces} from '../game/sealPlaces.js';
import {createReducedMotionReader} from '../game/reducedMotion.js';
import quay from '../assets/quai-zero.png';
import './PostOffice.css';
import './WindowLine.css';

const reduced=createReducedMotionReader();
const arrows={U:'↑',L:'←',D:'↓',R:'→',W:'◷'};
const keys={w:'W',W:'W',ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R',' ':'W',Backspace:'undo'};
const words={U:['Haut','Up'],L:['Gauche','Left'],R:['Droite','Right'],D:['Bas','Down'],W:['Attendre','Wait']};
const names={gala:['La veillée des réponses','The vigil of replies'],anchor:['Ancrage · La veille','Anchor · Night watch'],relay:['Relais · L’envol','Relay · First flight']};
const title=['Les fenêtres de minuit','Midnight windows'];
function painting(mode){
  const base=location.pathname.endsWith('/courrier.html')?'../../public/':'/';
  return base+'visuals/nexus/courrier/lise-'+(mode==='relay'?'envol':'veille')+'.png';
}

function Keepsake({post,i}){
  const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(souvenir(post));
  return <a className="wl-token" href={src} download={post.id+'.svg'}>
    <img width="46" height="46" src={src} alt=""/><span>{windowStories[post.id].keepsake[i]} ↓ SVG</span>
  </a>;
}

export function WindowArchive({visible,progress,i,visit}){
  const [open,toggle]=useState(false);
  const pages=useMemo(()=>open?visible.map(post=>{
    const jobs=roofJournal(progress,post);
    const count=Object.values(jobs).filter(j=>j.best).length;
    const stars=Object.values(jobs).filter(j=>j.star).length;
    return {post,jobs,count,stars,gala:festivalBook(progress,post,jobs)};
  }).filter(row=>row.jobs.anchor||row.jobs.relay):[],[visible,progress,open]);
  const t=(fr,en)=>i?en:fr;
  const souvenirs=pages.filter(row=>row.stars).length;
  const completed=pages.reduce((n,r)=>n+r.count,0);
  return <details className="wl-book" onToggle={e=>toggle(e.currentTarget.open)}>
    <summary data-roof-album>{title[i]} · {t('Carnet des souvenirs','Keepsake book')}</summary>
    {open&&<>
      <p data-roof-total={completed}>{t('Tournées','Routes')} · {completed} / {visible.length*2}
        {' · '}{t('Souvenirs','Keepsakes')} · {souvenirs} / {visible.length} · ★ {pages.reduce((n,r)=>n+r.stars,0)} / {visible.length*2}</p>
      {!pages.length&&<p>{t('Termine Ancrage ou Relais sur un quai du Revers.','Complete Anchor or Relay on one of the quays of the reverse.')}</p>}
      {souvenirs===visible.length&&<p>{t('Lise referme sa valise. Cette fois elle emporte un souvenir de chaque fenêtre, et une lettre pour elle-même.',
        'Lise closes her suitcase. This time she carries a keepsake from every window, and a letter addressed to herself.')}</p>}
      <div className="wl-pages">{pages.map(({post,jobs,stars,gala})=><section key={post.id} style={{borderTopColor:post.color}}>
        <small>{post.world}</small>
        <strong>{post.place[i]}</strong>
        {deliveries.map(m=><div key={m}>{names[m][i]} · {jobs[m]?.draft?'↻ ':''}{jobs[m]?.best||'—'} {jobs[m]?.star?'★':''}</div>)}
        {gala&&<small>{names.gala[i]} · {gala.won.filter(Boolean).length}/2</small>}
        {!!stars&&<Keepsake post={post} i={i}/>}
        <button data-roof-visit={post.id} onClick={()=>visit(post.id)}>{t('Sur les toits','To the roofs')} →</button>
      </section>)}</div>
    </>}
  </details>;
}

function RoofBoard({post,mode,state,path,img,hint,act,i}){
  const ref=useRef(null);
  const painter=useRef(null);
  useEffect(()=>{painter.current=roofPainter(ref.current,post,mode);},[post,mode]);
  useEffect(()=>{
    const draw=painter.current;
    const target=hint?state.at+moves[hint]:-1;
    const still=reduced()||!path||hint;
    draw(state,still?'idle':'run',state.turn*5,target);
    if(still)return;
    const timer=setTimeout(()=>draw(state,'idle',state.turn*10,target),150);
    return ()=>clearTimeout(timer);
  },[state,path,hint]);
  function tap(e){
    const bounds=ref.current.getBoundingClientRect();
    const x=(e.clientX-bounds.left)*990/bounds.width,y=(e.clientY-bounds.top)*550/bounds.height;
    if(x<36||y<48||x>=954||y>=524)return;
    const d=roofCell(x,y)-state.at;
    const move=Object.keys(moves).find(k=>moves[k]===d);
    if(move)act(move);
  }
  return <canvas className="wl-board" ref={ref} width="990" height="550" onClick={tap} style={{backgroundImage:'url('+img+')'}}
    aria-label={i?'Rooftops. Arrow keys to walk, space to wait.':'Toitures. Flèches pour marcher, espace pour attendre.'}/>;
}

export default function WindowLine({post,i,img,progress,update,close}){
  const jobs=useMemo(()=>roofJournal(progress,post),[post,progress]);
  const gala=useMemo(()=>festivalBook(progress,post,jobs),[progress,post,jobs]);
  const [mode,pick]=useState(null),[path,setPath]=useState(''),[hint,setHint]=useState('');
  const [review,setReview]=useState(false);
  const story=windowStories[post.id],job=jobs[mode],t=(fr,en)=>i?en:fr;
  const s=useMemo(()=>mode?roofReplay(post,mode,path):null,[post,mode,path]);
  const done=review||s?.status==='won',playing=s?.status==='play'&&!review;
  const heading=useRef(null);
  // Updating the whole profile can rebuild the hub. Batch a burst of steps
  // into one checkpoint, but always flush before leaving or changing jobs.
  const pending=useRef(null);
  function flush(){
    const checkpoint=pending.current;
    if(!checkpoint)return;
    pending.current=null;
    clearTimeout(checkpoint.timer);
    checkpoint.write();
  }
  useEffect(()=>{
    document.addEventListener('visibilitychange',flush);
    window.addEventListener('pagehide',flush);
    return ()=>{
      document.removeEventListener('visibilitychange',flush);
      window.removeEventListener('pagehide',flush);
      flush();
    };
  },[]);
  function open(m,read=false){
    flush();
    setReview(read);setHint('');setPath(jobs[m]?.draft||'');pick(m);
  }
  function act(key){
    if(key==='exit'){if(mode)open(null);else close();return;}
    if(key==='hint'){
      const route=roofHint(post,mode,s,true)||roofHint(post,mode,s);
      setHint(route?.[0]||'stuck');return;
    }
    const next=key==='undo'?path.slice(0,-1):key==='restart'?'':path+key;
    if(next.length>path.length&&!stepRoof(post,mode,s,key))return;
    setReview(false);setHint('');setPath(next);
    const write=()=>update(old=>saveRoof(old,post,mode,next));
    clearTimeout(pending.current?.timer);
    pending.current=null;
    if(!next||roofReplay(post,mode,next).status!=='play')write();
    else pending.current={write,timer:setTimeout(flush,650)};
  }
  const keyAction=useEffectEvent(e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const key=e.key==='Escape'?'exit':playing?keys[e.key]:null;
    if(!key)return;
    if(e.key===' '&&e.target.closest?.('button'))return;
    e.preventDefault();e.stopPropagation();
    if(!e.repeat||key!=='exit')act(key);
  });
  useEffect(()=>{
    const listen=e=>keyAction(e);
    document.addEventListener('keydown',listen,true);
    return ()=>document.removeEventListener('keydown',listen,true);
  },[]);
  useEffect(()=>{
    heading.current.focus({preventScroll:true});
    heading.current.closest('.po-window').scrollTop=0;
  },[mode,done,playing]);
  return <div className="po-window wl-window" data-window={post.id} data-route={mode||''} data-result={done?'won':s?.status||'map'}>
    <header>
      <div><small>{post.place[i]} · {mode?names[mode][i]:post.world}</small>
        <h2 tabIndex="-1" ref={heading}>{done?t('La tournée est finie','Delivery complete'):title[i]}</h2></div>
      <button data-roof-back onClick={()=>act('exit')}>{t('Retour','Back')}</button>
    </header>
    {mode==='gala'&&gala?<WindowFestival post={post} i={i} img={img} book={gala} update={update}/>:!mode?<div className="wl-spread">
      <div className="wl-landscape" style={{backgroundImage:'linear-gradient(transparent 25%,#041426 96%),url('+img+')'}}>
        <small>{post.author}</small><h3>{sealPlaces[post.id].relic[i]}</h3>
        <p>{story.stops[i].join('  ·  ')}</p>
        {gala?<button className="po-go" data-gala-open onClick={()=>open('gala')}>{names.gala[i]} · {gala.won.filter(Boolean).length}/2 →</button>:
          <small>{t('Termine les deux tournées pour ouvrir la veillée.','Complete both deliveries to open the vigil.')}</small>}
      </div>
      <aside>{deliveries.map(m=><div key={m} className="wl-job">
        <small>{names[m][i]} {jobs[m]?.best?'✓':''}</small>
        {jobs[m]?<>
          <p>{sealPlaces[post.id][m][i]}</p>
          <div className="wl-line"><button className="po-go" data-roof-start={m} onClick={()=>open(m)}>{jobs[m].draft?t('Reprendre','Resume'):jobs[m].best?t('Rejouer','Replay'):t('Partir','Start')} →</button>
            {!!jobs[m].best&&<button data-roof-read={m} onClick={()=>open(m,true)}>{t('Relire','Read')} · {jobs[m].best} {jobs[m].star?'★':''}</button>}
          </div></>:<p>{t('Termine cette voie dans Les passeurs du revers.','Finish this path in Couriers of the reverse.')}</p>}
      </div>)}</aside>
    </div>:done?<div className="wl-spread">
      <a className="wl-print" href={painting(mode)} download={'lise-'+mode+'.png'}>
        <img src={painting(mode)} alt={names[mode][i]}/><span>↓ PNG</span>
      </a>
      <aside className="wl-job"><small>{post.world}</small><h3>{sealPlaces[post.id].relic[i]}</h3>
        <p>{story[mode][i]}</p>
        <p>{mode==='anchor'?t('Deux réverbères veillent sur ton arrivée dans la Cité.','Two lamps now light your arrival in the City.'):t('Des hirondelles de papier te suivent désormais dans le quartier.','Paper swallows now follow you through the district.')}</p>
        <small>{!review&&s.turn+' / '+roofLimit+' · '}{t('Record','Best')} {job.best}</small>
        {!!job.star&&<><small>★ {job.star}</small><Keepsake post={post} i={i}/></>}
        <button className="po-go" data-roof-finish onClick={()=>open(null)}>{t('Autres tournées','More routes')} →</button>
      </aside>
    </div>:<div className="wl-play" onClick={e=>{
      if(e.detail&&e.target.closest('button'))heading.current.focus({preventScroll:true});
    }}>
      <div className="wl-map">
        <div className="wl-stats" aria-live="polite">
          <span data-roof-turn={s.turn}>{t('Tour','Turn')} {s.turn}/{roofLimit}</span>
          {mode==='anchor'&&<span>{t('Feu','Fuel')} {s.fuel}/{wick}</span>}
          <span>{bridgeOpen(mode,s.turn)?t('Pont ouvert','Bridge open'):t('Pont fermé','Bridge closed')}</span>
          <span>{s.star?'★':'☆'}</span>
        </div>
        <RoofBoard post={post} state={s} mode={mode} path={path} hint={hint} img={img} i={i} act={act}/>
        <div className="wl-stops">{story.stops[i].map((name,n)=><span key={n} className={s.lit&(1<<n)?'wl-lit':''}>{s.lit&(1<<n)?'✓':n+1} {name}</span>)}</div>
      </div>
      <aside>
        <div className="wl-help" aria-live="polite">
          <small>{!playing?t('Tournée interrompue','Run interrupted'):s.lit===7?t('Retourne à la maison','Return home'):mode==='anchor'?t('Allume les trois feux','Light all three lamps'):t('Livraison 1 → 2 → 3','Deliver 1 → 2 → 3')}</small>
          <p>{!playing?(!s.fuel?t('Ta mèche s’est éteinte.','Your wick went out.'):t('Le jour se lève.','Day is breaking.')):
            hint==='stuck'?t('Impasse. Annule tes derniers pas.','Dead end. Undo a few steps.'):
            hint?arrows[hint]+' '+words[hint][i]:
            mode==='anchor'?t('Chaque nouveau feu et le + rechargent ta mèche. Rentre ensuite.','New flames and + refill fuel. Return home.'):
            t('Les dalles fendues cèdent derrière toi. Puis rentre.','Cracked tiles fall behind you. Then head home.')}</p>
        </div>
        {playing&&<div className="wl-pad">{['U','L','W','R','D'].map(k=>
          <button key={k} data-roof-move={k} title={words[k][i]} aria-label={words[k][i]} disabled={!stepRoof(post,mode,s,k)} onClick={()=>act(k)}>{arrows[k]}</button>)}</div>}
        <div className="wl-line">
          {playing&&<button data-roof-hint onClick={()=>act('hint')}>{t('Indice','Hint')}</button>}
          <button data-roof-undo disabled={!path} onClick={()=>act('undo')}>{t('Annuler','Undo')}</button>
          <button data-roof-reset onClick={()=>act('restart')}>{t('Repartir','Restart')}</button>
        </div>
        <small>{t('◷ Espace ou W pour attendre et ouvrir le pont fermé. ★ Détour facultatif.','◷ Space or W to wait for a closed bridge. ★ Optional detour.')}</small>
      </aside>
    </div>}
  </div>;
}

export function WindowPortal({post,lang,progress,update,close}){
  const dialog=useRef(null);
  useEffect(()=>{
    const node=dialog.current;
    node.showModal();
    return ()=>node.close();
  },[]);
  return <dialog className="po-modal" ref={dialog} onCancel={e=>e.preventDefault()} aria-label={title[Number(lang!=='fr')]}>
    <WindowLine post={post} i={Number(lang!=='fr')} img={post.image?'/'+post.image:quay} progress={progress} update={update} close={close}/>
  </dialog>;
}
