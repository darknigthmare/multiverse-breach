import React,{startTransition,useEffect,useEffectEvent,useRef,useState} from 'react';
import { boarding,canPlay,forecast,LIFE,MAX_SPARKS,moves,playTurn,saveTrain,trainFight,trainHint } from '../game/nightTrain.js';
import NightTicket from './NightTicket.jsx';
import NightRoof from './NightRoof.jsx';
import punch from '../assets/train-poincon.png';
import chime from '../assets/train-cloche.png';
import veil from '../assets/train-voile.png';
import './NightTrain.css';

const art={P:punch,C:chime,V:veil};
const names={
  P:['Le train des noms rayés','The train of crossed-out names'],
  C:['L’appel des voyageurs','Calling the roll'],V:['Le billet sans nom','A nameless ticket']
};
const controls={
  L:['←','Gauche','Left'],R:['→','Droite','Right'],G:['G','Parade','Parry'],F:['F','Tir','Fire'],
  X:['X','Salve','Volley'],B:['X','Refuge','Refuge']
};
const labels=(key,box)=>controls[key==='X'&&box==='B'?'B':key];
const meter=(title,value,total,color)=><div className="nt-meter">
  <span>{title}<b>{value}/{total}</b></span>
  <div><i style={{width:100*value/total+'%',background:color}}/></div>
</div>;

function Orders({t,box}){
  return <details className="nt-rules">
    <summary>{t('Règles et touches','Controls and rules')}</summary>
    <p>{t('Une action par tour. Les trois pistes sont numérotées de gauche à droite. Les croix rouges frappent après ton action, même si tu détruis une aile.','One action per turn. Lanes run from left to right. Red crosses hit after your action, even if you break a wing.')}</p>
    <p>{t('← → Déplace-toi d’une piste. Une esquive réussie donne 1 étincelle. Rejoindre la pointe dorée inflige 2 dégâts.','← → Move one lane. A safe move earns 1 spark. Moving onto the gold marker deals 2 damage.')}</p>
    <p>{t('F · Tire pour 1 dégât, ou 4 et une étincelle face à la pointe. G · Pare une attaque pour renvoyer 2 dégâts et gagner 2 étincelles. Impossible de parer deux fois de suite.','F · Deal 1 damage, or 4 and earn a spark when lined up with the marker. G · Parry an attack to reflect 2 damage and earn 2 sparks. You cannot parry twice in a row.')}</p>
    <p>{t('X · À 3 étincelles, protège-toi et ','X · At 3 sparks, protect yourself and ')}
      {box==='A'?t('inflige 6 dégâts.','deal 6 damage.'):t('inflige 4 dégâts et récupère 2 PV.','deal 4 damage and restore 2 HP.')}</p>
    <p>{t('Échap · Retour. Sauvegarde à chaque tour. Les meilleurs parcours donnent priorité aux coups évités puis à la vitesse.','Escape · Back. Each turn is saved. Best routes favour fewer hits, then speed.')}</p>
  </details>;
}

function Record({state,i}){
  return <div className="nt-record">
    <b>{state.hits===0?(i?'Flawless':'Sans faute'):(i?'Victory':'Victoire')}</b>
    <span>{state.turn} {i?'turns':'tours'} · {state.parries} {i?'parries':'parades'}</span>
  </div>;
}

export default function NightTrain({post,box,i,visible,img,update,book,close,jump,depart}){
  const t=(fr,en)=>i?en:fr;
  const fight=trainFight(post,box);
  const {script,final,guardian}=fight;
  const record=book.rows.get(post.id)[box];
  const [state,setState]=useState(()=>record.draft||record.latest||boarding(fight));
  const [brief,setBrief]=useState(()=>!record.draft&&!record.latest);
  const [picture,view]=useState(null);
  const [hint,suggest]=useState('');
  const heading=useRef(null);
  const locked=final&&book.missing.length>0;
  const phase=locked?'locked':picture?'art':brief?'brief':state.status;
  const cue=forecast(fight,state);
  const chapter=visible.indexOf(post)+1;
  const currentArt=final&&state.status==='won'?state.fork:'P';
  const power=labels('X',box)[i+1];
  const canResume=phase==='fight'||phase==='fork';
  useEffect(()=>{
    heading.current.focus({preventScroll:true});
    heading.current.closest('.po-window').scrollTop=0;
  },[phase]);
  function commit(next){
    if(!next)return;
    setState(next);suggest('');setBrief(false);
    const store=()=>update(prev=>saveTrain(prev,visible,post.id,box,next.path));
    if(['won','lost'].includes(next.status))store();
    else startTransition(store);
  }
  function act(key){
    if(!canResume)return;
    commit(playTurn(fight,state,key));
  }
  function restart(){commit(boarding(fight));}
  function review(s){
    setState(s);suggest('');setBrief(false);
  }
  const history=record.latest&&<button data-night-history onClick={()=>review(record.latest)}>
    {t('Relire mes victoires','Review victories')}
  </button>;
  function back(){
    if(picture)view(null);
    else close();
  }
  const command=useEffectEvent(e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const key=e.key.toLowerCase(), action={arrowleft:'L',arrowright:'R',f:'F',g:'G',x:'X',c:'C',v:'V'}[key];
    if(key!=='escape'&&!(action&&canResume))return;
    e.stopPropagation();e.preventDefault();
    if(e.repeat)return;
    if(key==='escape')back();
    else act(action);
  });
  useEffect(()=>{
    const onKey=e=>command(e);
    document.addEventListener('keydown',onKey,true);
    return ()=>document.removeEventListener('keydown',onKey,true);
  },[]);
  function help(){
    const path=trainHint(fight,state)||trainHint(fight,state,'V');
    if(!path)return suggest(t('La gare est trop proche. Recommence le combat.','Too close to the station. Restart this fight.'));
    const [key,fr,en]=labels(path[0],box);
    suggest(key+' · '+t(fr,en));
  }
  const event=state.event;
  const hazard=[0,1,2].filter(l=>cue.mask&(1<<l)).map(n=>n+1).join(' · ');
  const rule=cue.pierce?t('Perforation · ignore la parade','Piercing · bypasses parry'):
    cue.drain?t('Décharge · perte des étincelles si touché','Drain · lose sparks on hit'):
    cue.tracking?t('Poursuite · ta voie est visée','Tracking · your lane is targeted'):
    t('Cisaille','Shears');
  const panel=<button className="po-scene" data-night-art={currentArt} onClick={()=>view(currentArt)}>
    <img alt={names[currentArt][i]} src={art[currentArt]}/><span>{names[currentArt][i]} +</span>
  </button>;
  const focus=state.lane===cue.target;
  const turns=fight.limit-state.turn;
  return <div className="po-window nt-window" data-po-page="night" data-po-world={post.id} data-night-state={phase} data-night-box={box}>
    <header>
      <div>
        <small>{t('Quai Zéro','Platform Zero')} · {String(chapter).padStart(2,'0')} / {visible.length} · {box}</small>
        <h2 tabIndex="-1" ref={heading}>{phase==='art'?names[picture][i]:canResume?script.name[i]:names.P[i]}</h2>
      </div>
      <button onClick={back} data-night-back>{t('Retour','Back')}</button>
    </header>
    {phase==='art'?<div className="nt-gallery">
      <img className="po-full" src={art[picture]} alt={names[picture][i]}/>
      <a href={art[picture]} download={'quai-zero-'+picture+'.png'}>{t('Illustration','Artwork')} ↓</a>
    </div>:phase==='locked'?<div className="po-body">
      <div>{panel}</div>
      <aside>
        <h3>{t('Les verrous de la locomotive','The engine locks')}</h3>
        <p>{t('Une victoire par gardien visible ouvre le passage. Chaque bouton rejoint sa lettre.','Defeat each visible guardian once to open the way. Select a letter below.')}</p>
        {book.missing.map(p=><button key={p.id} data-night-lock={p.id} onClick={()=>jump(p.id)}>{p.place[i]} →</button>)}
      </aside>
    </div>:phase==='brief'?<div className="po-body">
      <div>
        {panel}
        <div className="po-note">
          <small>{post.author} · {post.place[i]}</small>
          <p>{script.approach[i]}</p>
        </div>
      </div>
      <aside>
        <small>{guardian?t('Gardien','Guardian'):t('Interception','Intercept')} · {fight.stages.length} {t('phases','phases')}</small>
        <h3>{script.name[i]}</h3>
        <p>{t('Le Poinçon raye les passagers du registre avant leur arrivée. Depuis le quai, guide l’hirondelle de Lise sur le toit du train. Brise ses ailes mécaniques avant la gare.','The Punch crosses passengers off the list before they arrive. Guide Lise’s swallow along the train roof from the platform. Break the clockwork wings before the station.')}</p>
        <b>{box} · {power} · {fight.limit} {t('tours','turns')}</b>
        <button data-night-board className="po-go" onClick={()=>state.turn?setBrief(false):restart()}>{state.turn?t('Reprendre','Resume'):t('Monter sur le toit','Climb onto the roof')} →</button>
        {history}
        {state.turn>0&&<button data-night-retry onClick={restart}>{t('Recommencer','Restart')}</button>}
        <Orders t={t} box={box}/>
      </aside>
    </div>:phase==='fork'?<div className="po-body" data-night-fork>
      <div>
        {panel}
        <div className="po-note">
          <small>{t('La passagère','The passenger')}</small>
          <p>{final?t('« Un nom suffit pour faire revenir quelqu’un. Mais que fait-on de ceux qui en ont changé ? »','“A name can bring someone back. But what about those who changed theirs?”'):
            t('« Les noms s’effacent. Faut-il les appeler à voix haute ou garder une place pour ceux qui voyagent en secret ? »','“Names are fading. Shall we call them out loud or save a seat for those travelling in secret?”')}</p>
        </div>
      </div>
      <aside>
        <small>{t('Aile brisée · Décision','Wing broken · Decision')}</small>
        <h3>{t('À qui confier le registre ?','Who should keep the list?')}</h3>
        <button className="nt-choice" data-night-move="C" onClick={()=>act('C')}>
          <strong>{t('C · Sonner la cloche','C · Ring the bell')}</strong>
          {t('Lise fait l’appel. Charge complète et +1 dégât de parade.','Lise calls the roll. Full charge and +1 parry damage.')}
        </button>
        <button className="nt-choice" data-night-move="V" onClick={()=>act('V')}>
          <strong>{t('V · Tirer le voile','V · Draw the veil')}</strong>
          {t('La passagère protège les anonymes. +3 PV et −1 dégât subi par coup.','The passenger shelters the unnamed. +3 HP and −1 incoming damage per hit.')}
        </button>
        <p className="po-caption">{t('Ton choix change la fin du trajet. Tu peux conserver les deux versions en rejouant.','Your choice changes the ending. Replay to keep both versions.')}</p>
      </aside>
    </div>:phase==='fight'?<div className="nt-fight" data-night-turn={state.turn}>
      <section>
        <div className="nt-hud">
          {meter(t('Train','Train'),state.hp,LIFE,'#7cf2cd')}
          {meter(t('Aile','Wing')+' '+(state.phase+1)+'/'+fight.stages.length,state.foe,fight.stages[state.phase],'#ff9883')}
        </div>
        <NightRoof fight={fight} state={state} cue={cue} img={img}/>
        <div className="nt-strip"><b>{t('Voie','Lane')} {state.lane+1}</b>
          <span>{turns} {t('tours restants','turns left')}</span>
          <b aria-label={t('Étincelles','Sparks')+' '+state.energy+'/'+MAX_SPARKS}>{'◆'.repeat(state.energy)}{'◇'.repeat(MAX_SPARKS-state.energy)}</b>
        </div>
        <div className="nt-pad">
          {moves.map(key=><button key={key} disabled={!canPlay(state,key)} onClick={()=>act(key)} data-night-move={key}>
            <strong>{labels(key,box)[0]}</strong>{labels(key,box)[i+1]}
          </button>)}
        </div>
      </section>
      <aside>
        <div className="nt-cue" role="status">
          <span>{rule} · {cue.power-Number(state.fork==='V')} {t('dégâts','damage')}</span>
          <b>{t('Attaque sur','Attack on')} {hazard}</b>
          <span>{t('Pointe dorée','Gold marker')} {cue.target+1} · {t('Tir','Fire')} −{focus?4:1}</span>
        </div>
        <div className="nt-log" aria-live="polite">
          {hint?<b>{hint}</b>:!event?(state.fork?names[state.fork][i]:t('Évite les croix rouges ou pare. Vise la pointe dorée.','Dodge red crosses or parry. Aim at the gold marker.')):
            [event.parry?t('Parade','Parry'):null,event.damage?t('Train','Train')+' −'+event.damage:null,
              event.heal?'+'+event.heal+t(' PV',' HP'):null,event.drained?t('Décharge','Drain'):null,
              event.dealt?t('Aile','Wing')+' −'+event.dealt:null,event.broken?t('Aile brisée','Wing broken'):null].filter(Boolean).join(' · ')||t('Aucun dégât','No damage')}
        </div>
        <div className="nt-tools">
          <button data-night-hint onClick={help}>{t('Aide','Hint')}</button>
          <button data-night-brief onClick={()=>setBrief(true)}>{t('Briefing','Briefing')}</button>
        </div>
        <Orders t={t} box={box}/>
        <p className="po-caption">{post.place[i]} · {power}{state.fork?' · '+names[state.fork][i]:''}</p>
      </aside>
    </div>:phase==='lost'?<div className="po-body">
      <div>{panel}</div>
      <aside>
        <small>{post.author} · {script.name[i]}</small>
        <h3>{state.hp?t('Le train est entré en gare','The train reached the station'):t('Le fil a lâché','The wire snapped')}</h3>
        <p>{t('Ton timbre et ta ligne de cuivre restent acquis. Pare sur une croix rouge puis utilise ton pouvoir à trois étincelles.','Your stamp and copper line are safe. Parry on a red cross, then use your power at three sparks.')}</p>
        {history}
        <button data-night-retry onClick={restart} className="po-go">{t('Recommencer','Retry')}</button>
      </aside>
    </div>:<div className="po-body" data-night-win={state.fork}>
      <div>
        {final?panel:<img src={img} className="nt-place" alt={post.place[i]}/>}
        <div className="po-note">
          <small>{post.author} · {post.place[i]}</small>
          <p>{script[state.fork==='C'?'open':'shelter'][i]}</p>
        </div>
      </div>
      <aside>
        <small>{script.name[i]} · {box}</small>
        <h3>{names[state.fork][i]}</h3>
        <Record state={state} i={i}/>
        <button data-dawn-launch={state.fork} className="dl-launch" onClick={()=>depart(state.fork)}>
          {t('Les aiguillages de l’aube','The dawn switches')} · {box}{state.fork} →
        </button>
        <NightTicket post={post} fight={fight} result={state} i={i}/>
        {final&&record.C&&record.V&&<p data-night-coda>{t('Au dernier arrêt, la machine perce une étoile dans le billet de Lise. Cette fois, le billet est valable pour le retour.','At the last stop, the machine punches a star in Lise’s ticket. This time the ticket is good for the journey home.')}</p>}
        <div className="po-actions">
          {['C','V'].map(k=>record[k]&&<button key={k} data-night-read={k} aria-pressed={k===state.fork}
            onClick={()=>setState(record[k])}>{names[k][i]}</button>)}
          <button onClick={()=>view('P')}>{t('Le Poinçon','The Punch')} +</button>
        </div>
        {record.draft&&record.draft.status!=='lost'&&<button data-night-resume onClick={()=>review(record.draft)}>{t('Reprendre le combat','Resume battle')}</button>}
        <button data-night-retry onClick={restart}>{t('Rejouer','Replay')}</button>
        <button className="po-go" onClick={back}>{t('Retour au quai','Back to platform')}</button>
      </aside>
    </div>}
  </div>;
}
