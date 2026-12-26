import React, { useEffect, useRef, useState } from 'react';
import { counterItems, counterOutfit, counterRecord, guildColors, guildFor } from '../game/mosaicCounter.js';
import { counterStory } from '../game/mosaicCounterStories.js';
import { drawGuardianBattle, drawKeeper, guardianPortrait } from '../game/mosaicGuardianArt.js';
import { guardianArena, guardianFaces, guardianMove, startGuardian, strikePower, guardianHazard } from '../game/mosaicGuardians.js';
import { drawInteriorRoom } from '../game/mosaicInteriorArt.js';
import { paintScout } from '../game/mosaicInteriorPieces.js';
import { interiorColumn, interiorRow } from '../game/mosaicInterior.js';
import './MosaicCounter.css';

const keys={arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R',w:'U',z:'U',s:'D',a:'L',q:'L',d:'R',e:'E'};
const arrows=[['L','←','Gauche','Left'],['U','↑','Haut','Up'],['D','↓','Bas','Down'],['R','→','Droite','Right']];

function Meter({label,value,max,tone}){
  return <div className="mc-meter" style={{'--meter':tone}}>
    <span>{label}</span><b>{value}/{max}</b>
    <div>{Array.from({length:max},(_,i)=><i key={i} data-filled={i<value}/>)}</div>
  </div>;
}

function CounterScene({room,state,outfit,shop,preview,onTap}){
  const arena=guardianArena(room),canvas=useRef(null),floor=useRef(null);
  useEffect(()=>{
    const base=document.createElement('canvas');
    base.width=832;base.height=576;
    drawInteriorRoom(base.getContext('2d'),arena,false,guildColors(arena));
    floor.current=base;
  },[arena]);
  useEffect(()=>{
    const ctx=canvas.current.getContext('2d');
    if(state){drawGuardianBattle(ctx,arena,state,floor.current,outfit);return;}
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(floor.current,0,0);
    ctx.fillStyle='#061127b9';ctx.fillRect(0,0,832,576);
    const glow=ctx.createRadialGradient(416,245,0,416,245,359);
    glow.addColorStop(0,shop?'#ffc97991':'#62dfe584');glow.addColorStop(1,'#11193600');
    ctx.fillStyle=glow;ctx.fillRect(0,0,832,576);
    for(const [w,y,c] of [[432,441,'#080f21'],[395,425,'#547295'],[360,409,'#102136'],[360,405,'#e1c48b']]){
      ctx.fillStyle=c;ctx.fillRect(416-w/2,y,w,16);
    }
    if(shop){
      const palette=guildColors(room);
      const worn={...outfit};
      if(preview==='scarf')Object.assign(worn,{scarf:palette.scarf,stitch:palette.stitch});
      if(preview==='coat')Object.assign(worn,{coat:palette.coat,shade:palette.shade});
      if(preview==='orbit')worn.orbit=palette.orbit;
      ctx.translate(416,258);ctx.scale(5,5);paintScout(ctx,worn);
    }else guardianPortrait(ctx,room,416,249,7);
    ctx.restore();
  },[arena,room,shop,state,outfit,preview]);
  return <canvas ref={canvas} width="832" height="576" aria-hidden="true" onClick={onTap}/>;
}

export default function MosaicCounter({room,id,progress,lang,practice=false,sessionPaused=false,onDismiss,onCommand,onTone}){
  const dialog=useRef(null),portrait=useRef(null);
  const [view,setView]=useState('meet'),[talk,setTalk]=useState('remark');
  const [paused,setPaused]=useState(false),[history,setHistory]=useState([]);
  const [status,setStatus]=useState(''),[preview,setPreview]=useState('');
  const fr=lang==='fr',rec=counterRecord(progress,id,room),guild=guildFor(room,lang);
  const shop=view==='shop',fighting=view==='fight',state=history.at(-1)?.state;
  const story=counterStory(room,lang),outfit=counterOutfit(progress),colors=guildColors(room);
  const frozen=paused||sessionPaused;
  const won=fighting && !state.boss, lost=fighting && !state.life;
  const stance=talk==='tactic'?'spark':'ward';
  const power=fighting && strikePower(state);
  const danger=fighting && guardianHazard(guardianArena(room),state,state.at);
  const action=power?(fr?'Frapper':'Strike')+' −'+(power+Number(state.charged)):(fr?'Garde':'Guard');
  const record=expert=>rec[expert?'expert':'normal'];
  const turns=n=>n+' '+(fr?'tours':'turns');

  useEffect(()=>{
    if(sessionPaused)return;
    const node=dialog.current;
    const pause=()=>setPaused(true);
    const hide=()=>{if(document.hidden)pause();};
    node.showModal();
    window.addEventListener('blur',pause);
    document.addEventListener('visibilitychange',hide);
    return ()=>{
      node.close();window.removeEventListener('blur',pause);
      document.removeEventListener('visibilitychange',hide);
    };
  },[sessionPaused]);
  useEffect(()=>{
    const node=dialog.current;
    node.scrollTop=0;
    node.querySelector(frozen?'[data-mc-pause]':won?'[data-mc-claim]':lost?'[data-mc-undo]':
      fighting?'[data-mc-move="E"]':shop?'[data-mc-preview]':'[data-mc-talk]')?.focus({preventScroll:true});
  },[view,frozen,won,lost,fighting,shop]);
  useEffect(()=>{
    if(portrait.current)drawKeeper(portrait.current.getContext('2d'),room);
  },[view,room]);

  function back(){
    if(frozen){setPaused(false);return;}
    if(view==='meet'){onDismiss();return;}
    setView('meet');setPreview('');setHistory([]);setStatus('');
  }
  function begin(expert,choice=stance){
    if(frozen || (expert && !rec.normal))return;
    setHistory([{state:startGuardian(guardianArena(room),expert,choice)}]);
    setStatus('');setView('fight');
  }
  function claim(){
    if(!won || frozen)return;
    const proof={world:room.world,expert:state.expert,stance:state.stance,moves:history.slice(1).map(h=>h.key).join('')};
    if(!onCommand({type:'victory',proof}))return;
    const earned=!record(state.expert);
    setStatus((earned?(fr?'Victoire · +3 pièces':'Victory · +3 coins'):(fr?'Duel terminé':'Duel complete'))+' · '+turns(state.turn));
    setView('shop');setHistory([]);onTone?.('confirm');
  }
  function move(key){
    if(frozen || document.hidden || !fighting)return;
    setStatus('');
    if(key==='undo'){if(history.length>1)setHistory(history.slice(0,-1));return;}
    if(key==='reset'){begin(state.expert,state.stance);return;}
    if(won && key==='E'){claim();return;}
    if(lost||won)return;
    const next=guardianMove(guardianArena(room),state,key);
    if(next===state){setStatus(fr?'Passage bloqué':'Path blocked');return;}
    if(next.life<state.life)setStatus(fr?'Touché · −1 PV':'Hit · −1 HP');
    else if(next.boss<state.boss){
      onTone?.('confirm');
      setStatus((fr?'Impact · −':'Hit · −')+(state.boss-next.boss));
    }else if(key==='E')setStatus(danger?(fr?'Parade · frappe chargée':'Parry · strike charged'):(fr?'Garde tenue':'Guard held'));
    setHistory([...history,{state:next,key}]);
  }
  function keydown(event){
    if(event.altKey || event.ctrlKey || event.metaKey)return;
    const key=event.key.toLowerCase();
    const op=key==='escape'?'back':key==='p'?'pause':fighting?(keys[key]||({r:'reset',backspace:'undo'})[key]):null;
    if(!op)return;
    event.preventDefault();event.stopPropagation();
    if(event.repeat || sessionPaused)return;
    if(op==='back')back();
    else if(op==='pause')setPaused(p=>!p);
    else move(op);
  }
  function tap(e){
    if(!fighting || won || lost)return;
    const rect=e.currentTarget.getBoundingClientRect();
    const x=Math.floor(13*(e.clientX-rect.left)/rect.width)-interiorColumn(state.at);
    const y=Math.floor(9*(e.clientY-rect.top)/rect.height)-interiorRow(state.at);
    if(!x && !y)move('E');
    if(Math.abs(x)+Math.abs(y)===1)move(x?(x<0?'L':'R'):y<0?'U':'D');
  }
  function trade(item,owned,worn){
    if(frozen || !onCommand({type:owned?'wear':'buy',slot:item.slot}))return;
    setPreview('');onTone?.('confirm');
    setStatus(item[lang]+' · '+(worn?(fr?'Retiré':'Removed'):(fr?'Équipé':'Equipped')));
  }
  const talkText=talk==='memory'?story.memory:talk==='tactic'?story.tactic+' '+(fr?
    'Frappe depuis les losanges. Sur une case hachurée sans losange, la garde charge ta prochaine frappe.':
    'Strike from diamonds. Guard on a striped tile without a diamond to charge your next strike.'):story.remark;
  return <dialog className="mb-counter" ref={dialog} data-counter={view}
    data-round={state?.turn} aria-labelledby="counter-title" onKeyDown={keydown} onCancel={e=>{e.preventDefault();back();}}>
    <header>
      <div><small>{room.world} · {practice?(fr?'Entraînement':'Practice'):(fr?'Comptoir':'Counter')}</small>
        <h2 id="counter-title">{fighting?guild.name:room[lang]}</h2></div>
      <button type="button" data-mc-pause onClick={()=>setPaused(v=>!v)}>{paused?(fr?'Reprendre':'Resume'):'Pause'}</button>
      <button type="button" data-mc-back onClick={back}>{view==='meet'?(fr?'Sortir':'Leave'):(fr?'Retour':'Back')}</button>
    </header>
    <div className="mc-content" inert={frozen}>
      <div className="mc-portrait">
        <CounterScene room={room} state={state} outfit={outfit} shop={shop} preview={preview} onTap={tap}/>
        {!fighting && <div><small>{shop?(preview?(fr?'Aperçu':'Preview'):(fr?'Équipement porté':'Equipped')):(fr?'Gardien du quartier':'District guardian')}</small>
          <strong>{shop?guild.material:guild.name}</strong></div>}
      </div>
      <section>
        {view==='meet' && <>
          <div className="mc-keeper"><canvas ref={portrait} width="82" height="82" aria-hidden="true"/>
            <div><b>{story.name}</b><small>{story.role}</small></div>
            <strong>◆ {rec.balance}</strong></div>
          <p aria-live="polite">{talkText}</p>
          <div className="mc-choices">
            <button type="button" data-mc-talk="memory" aria-pressed={talk==='memory'} onClick={()=>setTalk('memory')}>{fr?'Raconte-moi ce lieu':'Tell me about this place'} · {story.cue}</button>
            <button type="button" data-mc-talk="tactic" aria-pressed={talk==='tactic'} onClick={()=>setTalk('tactic')}>{fr?'Comment le vaincre ?':'How do I beat it?'}</button>
          </div>
          <small>{stance==='ward'?(fr?'Protection · +1 PV au départ':'Protection · +1 starting HP'):(fr?'Étincelle · première frappe +1':'Spark · +1 on first strike')}</small>
          <button type="button" className="mc-primary" data-mc-start="normal" onClick={()=>begin(false)}>
            {fr?'Défier le gardien':'Challenge guardian'} · {rec.normal?turns(rec.normal):'+3 ◆'}</button>
          <button type="button" data-mc-start="expert" disabled={!rec.normal} onClick={()=>begin(true)}>
            {!rec.normal?(fr?'Expert après la victoire':'Win to unlock Expert'):'Expert · '+(rec.expert?turns(rec.expert):'+3 ◆')}</button>
          <button type="button" data-mc-shop onClick={()=>setView('shop')}>{fr?'Boutique':'Shop'} · {guild.material}</button>
        </>}
        {shop && <>
          <div className="mc-heading"><b>{fr?'Boutique':'Shop'}</b><strong data-mc-coins={rec.balance}>◆ {rec.balance}</strong></div>
          <p>{fr?'1 pièce pour la salle, 1 par sceau, 3 par difficulté vaincue. Tes couleurs suivent l’éclaireur dans toutes les salles.':
            'Earn 1 coin for the room, 1 per seal, 3 per difficulty beaten. Your scout wears these colours in every room.'}</p>
          <small>{practice?(fr?'Essai · salle et 3 sceaux prêtés':'Practice · room and 3 seals on loan'):
            (fr?'Sceaux de rue · ':'Street seals · ')+rec.seals+'/3'}</small>
          {counterItems.map((item,i)=>{
            const owned=Boolean(rec.owned & (1<<i)),worn=owned && progress.cityOutfit?.[item.slot]===id;
            return <div key={item.slot} className="mc-product">
              <button type="button" data-mc-preview={item.slot} aria-pressed={preview===item.slot} onClick={()=>setPreview(preview===item.slot?'':item.slot)}>
                <i style={{background:colors[item.slot]}}/>{item[lang]}</button>
              <button type="button" data-mc-buy={item.slot} disabled={!owned && rec.balance<item.cost} onClick={()=>trade(item,owned,worn)}>
                {owned?(worn?(fr?'Retirer':'Remove'):(fr?'Équiper':'Wear')):(fr?'Acheter ':'Buy ')+item.cost+' ◆'}</button>
            </div>;
          })}
          <output>{status || (fr?'Choisis un article pour l’essayer.':'Select an item to preview it.')}</output>
          <button type="button" className="mc-primary" data-mc-meet onClick={back}>{fr?'Revoir le gardien':'Return to guardian'}</button>
        </>}
        {fighting && <>
          <div className="mc-heading"><b>{(fr?'Tour ':'Turn ')+state.turn}{state.expert?' · Expert':''}</b>
            <strong>{guardianFaces[state.face][fr?0:1]}</strong></div>
          <div className="mc-life">
            <Meter label={fr?'Gardien':'Guardian'} value={state.boss} max={state.maxBoss} tone="#ff8f88"/>
            <Meter label={fr?'Éclaireur':'Scout'} value={state.life} max={state.maxLife} tone="#71eed6"/>
          </div>
          {won || lost?<p>{won?(fr?'Gardien vaincu. Confirme pour enregistrer ta victoire.':'Guardian beaten. Confirm to save your victory.'):
            (fr?'À terre. Annule le dernier tour ou réessaie.':'Downed. Undo the last turn or retry.')}</p>:
            <p>{fr?'E sur les losanges pour frapper, deux dégâts au contact. Hors zone, E bloque les hachures et charge ta frappe.':
              'E on diamonds to strike, double damage up close. Elsewhere E blocks striped attacks and charges your strike.'}</p>}
          <output>{won?turns(state.turn):lost?(fr?'Défaite':'Defeat'):
            [status,danger?(fr?'Tir imminent':'Incoming hit'):'',state.charged?(fr?'+1 chargé':'+1 charged'):''].filter(Boolean).join(' · ') || story.tactic}</output>
          {won?<button type="button" className="mc-primary" data-mc-claim onClick={claim}>
            {fr?'Valider la victoire':'Confirm victory'} {record(state.expert)?'':'+3 ◆'}</button>:
            !lost && <div className="mc-controls">
              {arrows.map(([key,icon,f,e])=><button type="button" data-mc-move={key} key={key} aria-label={fr?f:e} onClick={()=>move(key)}>{icon}</button>)}
              <button type="button" className="mc-primary" data-mc-move="E" onClick={()=>move('E')}>E · {action}</button>
            </div>}
          {!won && <div className="mc-actions">
            <button type="button" data-mc-undo disabled={!state.turn} onClick={()=>move('undo')}>{fr?'Annuler':'Undo'} ⌫</button>
            <button type="button" data-mc-reset onClick={()=>move('reset')}>{fr?'Rejouer':'Retry'} R</button>
          </div>}
        </>}
      </section>
    </div>
    {frozen && <div className="mc-frozen">{fr?'En pause':'Paused'}</div>}
  </dialog>;
}
