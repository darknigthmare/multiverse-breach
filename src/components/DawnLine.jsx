import React,{useEffect,useEffectEvent,useMemo,useRef,useState} from 'react';
import { aim,contacts,dawnBook,dawnLedger,duelCue,embark,kartLimit,legs,play,playback,quota,recordTick,saveDawn,shot,tickRate,timed,timetable } from '../game/dawnMissions.js';
import { planSteps } from '../game/dawnHint.js';
import { paintDawn } from '../game/dawnArt.js';
import { dawnLetters } from '../game/dawnLetters.js';
import { createFixedStepClock } from '../game/fixedStepClock.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import lise from '../assets/lise-aube.png';
import home from '../assets/lise-retour.png';
import {lastPost} from '../game/swallowLetters.js';
import dawn from '../assets/aiguillage.png';
import SealLine,{SealAlbum} from './SealLine.jsx';
import './DawnLine.css';

const names={rpg:['RPG · Le portier','RPG · The doorkeeper'],tactics:['Tactique · Les témoins','Tactics · The witnesses'],
  kart:['Kart · La sacoche','Kart · The mailbag'],fps:['FPS · La verrière','FPS · The glass roof']};
const title=['Les aiguillages de l’aube','The dawn switches'];
const icons={rpg:'✧',tactics:'♟',kart:'⇥',fps:'◎'};
const cmd={
  rpg:[['F','Frappe','Strike'],['G','Parade','Parry'],['X','Brèche','Breach'],['H','Soin','Heal']],
  tactics:[['L','←','←'],['U','↑','↑'],['D','↓','↓'],['R','→','→'],['W','Abri','Wait'],['X','Soin','Heal']],
  kart:[['L','←','←'],['C','Centre','Centre'],['R','→','→'],['B','Frein','Brake']],
  fps:[['F','Tir assisté','Aim assist'],['R','Recharge','Reload'],['G','Écran','Shield']]
};
const arrows={arrowup:'U',arrowleft:'L',arrowright:'R',arrowdown:'D'};
const reduced=createReducedMotionReader();
const coord=(e,max,dim)=>Math.max(0,Math.min(max,Math.round(e*max/dim)));

function Instructions({mode,i}){
  const t=(fr,en)=>i?en:fr;
  return <p className="dl-rules">{{
    rpg:t('Vise le portier. La cuirasse bleue réduit la frappe à 1. Pare les coups lourds pour charger la brèche. À trois charges, X annule le coup et brise la cuirasse pendant deux tours. Tu as 14 tours.',
      'Strike the doorkeeper. Blue armour reduces damage to 1. Parry heavy strikes. At three charges X cancels a blow and breaks armour for two turns. You have 14 turns.'),
    tactics:t('Amène chaque pion au losange de son numéro. Sélectionne 1 ou 2, puis utilise les flèches. Seul le pion déplacé risque un coup sur une case rouge. W attend à couvert. X soigne une fois. Tu as 40 tours.',
      'Bring both pieces to their numbered diamonds. Pick 1 or 2, then use arrows. Only the moving piece takes damage on red squares. W waits in cover. X heals once. You have 40 turns.'),
    kart:t('Le kart accélère seul. Choisis une voie avec ← ↑ → ou touche la route. Les enveloppes donnent une accélération. Évite les croix et freine avec ↓ avant les virages serrés.',
      'The kart drives forward. Select a lane with ← ↑ → or tap the road. Envelopes grant a boost. Avoid crosses and brake with ↓ before sharp bends.'),
    fps:t('Depuis la tourelle, touche les cœurs rouges avant que leur barre ne se vide. F vise et tire sur le plus proche. R recharge. G protège une fois. Une seule fuite permise. Détruis tout drone couronné.',
      'From the turret tap the red cores before the bars empty. F locks on and fires. R reloads. G protects once. One escape allowed. Destroy any crowned drone.')
  }[mode]}</p>;
}

function Readout({s,p,mode,i}){
  const t=(fr,en)=>i?en:fr;
  let left,right,note;
  if(mode==='rpg'){
    const a=duelCue(p,s);
    left=t('Portier ','Foe ')+s.foe;
    right=t('Charge ','Charge ')+s.charge+'/3';
    note=(a.armour?t('Cuirasse','Armour'):t('À découvert','Exposed'))+' · '+t('Coup reçu si tu attaques','Incoming if you strike')+' −'+a.hit+' · '+(14-s.turn)+' '+t('tours','turns');
  }else if(mode==='tactics'){
    left=t('Témoins ','Witnesses ')+s.units.filter((u,j)=>u===p.targets[j]).length+'/2';
    right=(40-s.turn)+' '+t('tours','turns');
    note=t('Losange 1 or · 2 turquoise · Rouge −1','Diamond 1 gold · 2 teal · Red −1');
  }else if(mode==='kart'){
    left='✉ '+s.parcel+'/'+quota(p);
    right=Math.ceil((kartLimit(p)-s.turn)/tickRate)+' s';
    const target=p.gates[s.next];
    note=(s.boost?'⚡ ':s.brake?'▼ ':'')+(target?t('Prochaine voie','Next lane')+'   '+['←','↑','→'][target.lane]+'   ·   '+(s.next+1)+' / '+p.gates.length:t('Arrivée','Finish'));
  }else{
    left='◎ '+s.kills+'/'+p.waves.length;
    right=s.reload?t('Recharge…','Reloading…'):s.rounds+' / '+p.ammo;
    note=(!s.rounds&&!s.reload?t('R · Recharge !','R · Reload!'):s.guard?t('Écran actif','Shield active'):
      t('Drones en approche','Approaching drones')+' · '+contacts(p,s).length)+'   '+(p.guardian?'♛':'');
  }
  return <>
    <div className="dl-strip"><strong>♥ {s.hp}</strong><b>{left}</b><span>{right}</span></div>
    <div className="dl-cue">{note}</div>
  </>;
}

function Mission({p,img,i,mode,book,update,exit}){
  const t=(fr,en)=>i?en:fr;
  const draft=book.draft?.mode===mode?book.draft:null;
  const [s,show]=useState(()=>draft?playback(p,mode,draft):embark(p,mode));
  const [piece,select]=useState(0),[advice,suggest]=useState('');
  const [stage,setStage]=useState('brief');
  const current=useRef(s),path=useRef(draft?.path||''),active=useRef(false);
  const buffer=useRef(''),cursor=useRef([500,260]),canvas=useRef(null),heading=useRef(null);
  const real=timed(mode);
  const live=stage==='play';
  useEffect(()=>{
    heading.current.focus({preventScroll:true});
    heading.current.closest('.po-window').scrollTop=0;
  },[stage]);
  function save(){
    const log={path:path.current,tick:current.current.turn};
    update(old=>saveDawn(old,p,mode,log));
  }
  function start(reset=false){
    if(reset){
      current.current=embark(p,mode);path.current='';
      show(current.current);select(0);cursor.current=[500,260];save();
    }
    active.current=true;buffer.current='';suggest('');setStage('play');
  }
  function pause(){
    if(!active.current)return;
    buffer.current='';active.current=false;save();setStage('pause');
  }
  function back(){
    if(live)pause();
    else if(stage==='pause')start();
    else exit();
  }
  function advance(key){
    const from=current.current;
    const a=play[mode](p,from,key);
    if(!a)return false;
    current.current=a;
    path.current=real?recordTick(path.current,from.turn,key):path.current+key;
    if(!real){show(a);suggest('');}
    if(a.status!=='play'){
      active.current=false;setStage(a.status);show(a);
      if(a.status==='won')save();
      else update(old=>saveDawn(old,p,mode,{path:'',tick:0}));
    }else if(!real)save();
    return true;
  }
  function input(k){
    if(!active.current)return;
    if(!real){
      if(mode==='tactics'&&['1','2'].includes(k))select(Number(k)-1);
      else advance(mode==='tactics'&&piece&&'URDL'.includes(k)?k.toLowerCase():k);
      return;
    }
    if(mode==='fps'&&k==='F'){
      const d=contacts(p,current.current)[0];
      if(!d)return;
      k=shot(d.x,d.y);
      cursor.current=aim(k);
    }
    buffer.current=k;
  }
  function hint(){
    const key=planSteps(p,mode,s)?.[0];
    if(!key)return suggest(t('Recommence cette épreuve.','Restart this leg.'));
    const index='URDLurdl'.indexOf(key);
    if(mode==='tactics'&&index>=0){
      select(index>=4?1:0);
      suggest((index>=4?'2':'1')+' · '+['↑','→','↓','←'][index%4]);
    }else suggest(key+' · '+cmd[mode].find(a=>a[0]===key)[i+1]);
  }
  function point(e,press){
    if(!live||!real)return;
    const r=e.currentTarget.getBoundingClientRect();
    const x=coord(e.clientX-r.left,1000,r.width),y=coord(e.clientY-r.top,560,r.height);
    if(mode==='fps'){
      cursor.current=[x,y];
      if(press)input(shot(x,y));
    }else if(press)input(x<333?'L':x>666?'R':'C');
  }
  const clockTick=useEffectEvent(()=>{
    if(!active.current)return;
    const key=buffer.current;
    buffer.current='';
    if(!advance(key))advance('');
  });
  const blur=useEffectEvent(()=>pause());
  useEffect(()=>{
    if(!live||!real)return;
    let r,step=0;
    const clock=createFixedStepClock();
    function frame(time){
      const ticks=clock.advance(time);
      for(let j=0;j<ticks&&active.current;j++){
        if(++step===60/tickRate){step=0;clockTick();}
      }
      if(ticks)show(current.current);
      if(active.current)r=requestAnimationFrame(frame);
    }
    const leave=()=>blur(),hidden=()=>{if(document.hidden)leave();};
    window.addEventListener('blur',leave);
    document.addEventListener('visibilitychange',hidden);
    r=requestAnimationFrame(frame);
    return ()=>{
      cancelAnimationFrame(r);
      window.removeEventListener('blur',leave);
      document.removeEventListener('visibilitychange',hidden);
    };
  },[live,real]);
  useEffect(()=>{
    if(canvas.current)paintDawn(canvas.current.getContext('2d'),p,mode,s,
      {aim:cursor.current,piece,time:reduced()?0:s.turn*.35});
  },[p,mode,s,piece,stage]);
  const command=useEffectEvent(e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const k=e.key.toLowerCase();
    let action=arrows[k]||k.toUpperCase();
    if(mode==='kart'&&arrows[k])action={U:'C',L:'L',D:'B',R:'R'}[action];
    const cancel=k==='escape'||k==='p';
    if(!cancel&&(!live||(!cmd[mode].some(([key])=>action===key)&&!(mode==='tactics'&&['1','2'].includes(k)))))return;
    e.stopPropagation();e.preventDefault();
    if(!e.repeat){if(cancel)back();else input(action);}
  });
  useEffect(()=>{
    const onKey=e=>command(e);
    document.addEventListener('keydown',onKey,true);
    return ()=>document.removeEventListener('keydown',onKey,true);
  },[]);
  const brief=stage==='brief'||stage==='pause';
  const success=stage==='won';
  return <div className="po-window dl-window" data-dawn-mode={mode} data-dawn-stage={stage} data-dawn-turn={s.turn}>
    <header>
      <div><small>{p.post.place[i]} · {p.slot}</small><h2 tabIndex="-1" ref={heading}>{names[mode][i]}</h2></div>
      <button data-dawn-back onClick={back}>{live?'Pause':stage==='pause'?t('Reprendre','Resume'):t('Carte','Map')}</button>
    </header>
    <div className="dl-layout">
      <section>
        <div className="dl-board" style={{backgroundImage:'url("'+img+'")'}}>
          {mode==='rpg'&&<img className="dl-lise" alt="Lise" src={lise}/>}
          <canvas width="1000" height="560" ref={canvas} aria-label={names[mode][i]}
            onPointerMove={e=>point(e,false)} onPointerDown={e=>point(e,true)}/>
        </div>
        <Readout s={s} p={p} i={i} mode={mode}/>
        {live&&<div className="dl-pad">
          {mode==='tactics'&&[0,1].map(n=><button key={n} data-dawn-unit={n+1} aria-pressed={piece===n} onClick={()=>select(n)}>
            {n+1} · {n?t('Témoin','Witness'):t('Lise','Lise')}</button>)}
          {cmd[mode].map(([key,fr,en])=>{
            const locked=mode==='rpg'?!play.rpg(p,s,key):mode==='fps'?key==='G'&&!s.shield:mode==='tactics'?key==='X'&&!s.flare:false;
            return <button key={key} data-dawn-key={key} disabled={locked}
              aria-pressed={mode==='kart'?'LCR'.indexOf(key)===s.lane:undefined} onClick={()=>input(key)}>
              {mode!=='kart'&&(mode!=='tactics'||'XW'.includes(key))&&<b>{key}</b>}{t(fr,en)}
            </button>;
          })}
        </div>}
      </section>
      <aside>
        {brief?<><small>{stage==='pause'?'Pause':p.post.author}</small>
          <Instructions mode={mode} i={i}/>
          <button data-dawn-go className="po-go" onClick={()=>start()}>{s.turn||stage==='pause'?t('Reprendre','Resume'):t('Commencer','Start')} →</button>
          {(s.turn>0||stage==='pause')&&<button data-dawn-restart onClick={()=>start(true)}>{t('Recommencer','Restart')}</button>}
          {stage==='pause'&&<button data-dawn-exit onClick={exit}>{t('Carte · partie sauvegardée','Map · progress saved')}</button>}
        </>:live?<>{!real&&<button data-dawn-hint onClick={hint}>{t('Indice','Hint')} · {advice||'?'}</button>}
          <Instructions mode={mode} i={i}/>
          <p className="po-caption">{t('P ou Échap pour suspendre et sauvegarder.','P or Escape to pause and save.')}</p>
        </>:<>
          <small>{success?t('Relais franchi','Relay cleared'):t('Le quai attend','Platform on hold')}</small>
          <h3>{success?[
            t('Le portier rend les deux clefs.','The doorkeeper returns both keys.'),
            t('Les témoins ont ouvert le passage.','The witnesses opened the crossing.'),
            t('La sacoche atteint la verrière.','The mailbag reaches the glass roof.'),
            t('Le quai est sauf.','The platform is safe.')
          ][legs.indexOf(mode)]:t('Essaie encore','Try again')}</h3>
          <p>{s.turn/(real?tickRate:1)} {real?'s':t('tours','turns')} · {s.hits} {t('coups reçus','hits taken')}</p>
          {!success&&<Instructions mode={mode} i={i}/>}
          <button className="po-go" data-dawn-done onClick={success?exit:()=>start(true)}>{success?t('Continuer','Continue'):t('Réessayer','Retry')} →</button>
        </>}
      </aside>
    </div>
  </div>;
}

export function DawnArchive({progress,visible,train,i,depart}){
  const log=useMemo(()=>dawnLedger(progress,visible,train),[progress,visible,train]);
  const t=(fr,en)=>i?en:fr;
  return <><details className="dl-archive">
    <summary>{title[i]} · {log.places} / {visible.length}</summary>
    <p>{t('Épreuves','Legs')} · {log.wins} / {visible.length*16} · {t('Parcours','Routes')} · {log.journeys} / {visible.length*4}</p>
    <p className="po-caption">{t('Chaque victoire sur le toit ouvre un parcours. Gagne les quatre épreuves du quai Zéro pour découvrir la place de Lise.','Every rooftop victory opens a route. Clear four legs at Platform Zero to discover Lise’s seat.')}</p>
    {log.places===visible.length&&<p data-dawn-all>{t('Les quais ont élu Lise première passagère du réseau. Son billet porte maintenant le sceau de chaque gare.','The platforms elected Lise the first passenger of the network. Every station has stamped her ticket.')}</p>}
    {log.journeys===visible.length*4&&<p data-dawn-complete>{t('Le registre est complet. Au dos, Lise inscrit sa première destination de vacances.','The register is complete. On its back Lise writes her first holiday destination.')}</p>}
    {log.stops.map(({post,runs,served})=><div key={post.id}>
      <strong>{served?'◆ ':''}{post.place[i]}</strong>
      {runs.map(r=><button key={r.slot} onClick={()=>depart(r.choice,post.id,r.box)} data-dawn-route={post.id+'-'+r.slot}>
        {r.slot} · {r.count}/4 {r.paused?'↻':''}
      </button>)}
    </div>)}
  </details>
  {log.journeys>0&&<SealAlbum progress={progress} log={log} total={visible.length} i={i} depart={depart}/>}
  </>;
}

export default function DawnLine({seal=false,post,box,choice,i,img,progress,update,close}){
  const p=useMemo(()=>timetable(post,box,choice),[post,box,choice]);
  const book=useMemo(()=>dawnBook(progress,p),[progress,p]);
  const [mode,pick]=useState(seal&&book.wins.length===legs.length?'seal':null),[art,zoom]=useState(false);
  const t=(fr,en)=>i?en:fr;
  const heading=useRef(null);
  const done=book.wins.length===legs.length;
  const finale=done&&post.id===lastPost;
  const illustration=finale?home:dawn;
  const caption=finale?t('La place côté fenêtre','The window seat'):title[i];
  useEffect(()=>{
    if(mode)return;
    heading.current.focus({preventScroll:true});heading.current.closest('.po-window').scrollTop=0;
    const back=e=>{
      if(e.key!=='Escape')return;
      e.stopPropagation();e.preventDefault();
      if(!e.repeat){if(art)zoom(false);else close();}
    };
    document.addEventListener('keydown',back,true);
    return ()=>document.removeEventListener('keydown',back,true);
  },[mode,close,art]);
  if(done&&mode==='seal')return <SealLine p={p} i={i} img={img} progress={progress} update={update} close={()=>pick(null)}/>;
  if(mode)return <Mission p={p} mode={mode} img={img} i={i} book={book} update={update} exit={()=>pick(null)}/>;
  return <div className="po-window dl-window" data-dawn-map={p.slot} data-dawn-count={book.wins.length}>
    <header>
      <div><small>{post.place[i]} · {p.slot}</small><h2 tabIndex="-1" ref={heading}>{title[i]}</h2></div>
      <button data-dawn-return onClick={()=>art?zoom(false):close()}>{t('Retour','Back')}</button>
    </header>
    {art?<div className="nt-gallery"><img className="po-full" src={illustration} alt={caption}/><a download={finale?'lise-retour.png':'aiguillage.png'} href={illustration}>{t('Illustration','Artwork')} ↓</a></div>:
      <div className="po-body">
        <div>
          <button className="po-scene" data-dawn-art onClick={()=>zoom(true)}><img src={illustration} alt={caption}/><span>{caption} +</span></button>
          <div className="po-note">
            <small>{post.author} · {done?t('Réponse','Reply'):t('Voie perdue','Lost track')}</small>
            <p>{dawnLetters[post.id][Number(done)][i]}</p>
            {done&&<p data-dawn-ending>{p.bell?t('La cloche rappelle les voyageurs.','The bell calls the travellers back.'):t('Le voile protège le dernier passager.','The veil shelters the last passenger.')} {p.publicRun?t('La ville reçoit le plan du nouveau quai.','The city receives a map of the new platform.'):t('Lise confie la clef au seul témoin.','Lise gives the key to the witness alone.')}</p>}
          </div>
        </div>
        <aside>
          <small>{t('Feuille de route','Itinerary')} · {book.wins.length} / 4</small>
          <p className="po-caption">{p.publicRun?t('A · Frappe renforcée, cinq munitions.','A · Stronger strike, five rounds.'):t('B · Soin au combat, un colis de moins.','B · Battle heal, one fewer parcel.')} {p.bell?t('Cloche · Brèche puissante, recharge rapide.','Bell · Strong breach, quick reload.'):t('Voile · Plus de vie, écran prolongé.','Veil · More life, longer shield.')}</p>
          {legs.map((m,n)=><button key={m} data-dawn-select={m} disabled={n>book.wins.length} onClick={()=>pick(m)}
            className={'dl-card '+(n===book.wins.length?'po-go':'')}>
            <b>{icons[m]}</b><span>{names[m][i]}</span><strong>{book.wins[n]?'✓ '+(timed(m)?book.wins[n].turn/tickRate+' s':book.wins[n].turn+' '+t('t.','t.')):book.draft?.mode===m?'↻':n>book.wins.length?'—':'→'}</strong>
          </button>)}
          {done&&<button className="po-go" data-seal-open onClick={()=>pick('seal')}>{t('Les passeurs du revers','Couriers of the reverse')} →</button>}
        </aside>
      </div>}
  </div>;
}
