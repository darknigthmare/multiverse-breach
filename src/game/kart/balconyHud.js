import { KART_MODEL_SCALE } from './kartModel.js';
import { balconyLimit } from './balconyLap.js';
import { balconyPanel } from './balconyPanel.js';
import { postStamps,postTime } from './balconyPost.js';
import { balconyMap } from './balconyDisplay.js';

export function balconyHud(root,lap,lang){
  const fr=lang==='fr';
  const t=(a,b)=>fr?a:b;
  const names=[t('Gauche','Left'),t('Centre','Centre'),t('Droite','Right')];
  const arrows=['«','◇','»'];
  root.innerHTML=balconyPanel(fr);
  const elements=key=>Object.fromEntries([...root.querySelectorAll('['+key+']')].map(e=>[e.getAttribute(key),e]));
  const refs=elements('data-bal'),buttons=elements('data-bal-run'),pedals=elements('data-pedal');
  const map=refs.map.getContext('2d');
  const id=lap.engine.track.id;
  const text=(key,value)=>{
    if(refs[key].textContent!==value)refs[key].textContent=value;
  };
  const time=f=>(f/60).toFixed(2).replace('.',fr?',':'.')+' s';
  const line=score=>score.hits+'/9 · '+score.points+'/900 · '+time(score.frames);
  text('label',t('Kart  /  Les neuf balcons','Kart  /  Nine balconies'));
  text('venue',lap.engine.track.universe);
  text('demoText',t('Démonstration','Demo'));
  text('againText',t('Recommencer','Restart'));
  text('replayText',t('Revoir le record','Watch best lap'));
  text('photoText','Photo');
  text('shareText',t('Exporter le record','Export best'));
  text('exitText',t('Retour','Back'));
  let previous='',notice='';
  function cards(){
    for(const g of lap.gates){
      const m=lap.marks[g.id],at=g.lane+1;
      const state=m?m.points?'hit':'miss':g===lap.target?'current':'next';
      const label=(g.id+1)+' · '+g.block.title[fr?0:1]+' · '+names[at]+(m?' · '+m.points+'/100':'');
      const value=m?m.points||'×':arrows[at];
      for(const type of ['dot','seal']){
        const el=refs[type+g.id];
        el.dataset.line=String(at);el.dataset.state=state;
        el.title=label;el.setAttribute('aria-label',label);
        el.textContent=type==='dot'?(m?m.points?'✓':'×':''):String(value);
      }
    }
  }
  function race(mode,reference){
    const g=lap.target,m=lap.marks.at(-1),n=lap.marks.length;
    const player=lap.engine.player,held=lap.pedals,at=g?g.lane+1:1;
    text('hits',lap.hits+' / 9');
    text('symbol',g?arrows[at]:'⚑');
    text('target',g?(n+1)+' · '+names[at]:t('Arrivée','Finish'));
    text('house',g?g.block.title[fr?0:1]:lap.engine.track.universe);
    text('distance',lap.metres+' m');
    refs.cue.dataset.line=String(at);
    text('clock',time(lap.frames));
    const remaining=Math.ceil((balconyLimit-lap.frames)/60);
    text('remaining',remaining<=10?t('Reste ','Left ')+remaining+' s':lap.points+' pts');
    refs.remaining.dataset.urgent=remaining<=10?'1':'0';
    refs.report.hidden=!m||lap.frames-m.frame>56;
    if(!refs.report.hidden){
      refs.report.dataset.miss=m.points?'0':'1';
      text('result',m.points?'+'+m.points+' pts':t('Manqué','Miss'));
      const compare=reference?.splits[n-1];
      const delta=m.frame-compare;
      text('delta',compare?(delta>0?'+':delta<0?'−':'±')+time(Math.abs(delta)):
        m.points>89?t('Dans l’axe','Dead centre'):'');
    }
    text('kind',mode==='demo'?t('Démo','Demo'):mode==='replay'?t('Relecture','Replay'):t('Pilotage','Driving'));
    const after=lap.gates[n+1];
    text('step',names[held.steer+1]);
    text('upcoming',g?t('Puis ','Next ')+(after?arrows[after.lane+1]+' '+names[after.lane+1]:t('arrivée','finish')):'');
    text('speed',Math.round(player.speed*3.6/KART_MODEL_SCALE)+' km/h');
    text('pedal',held.down?t('Frein','Brake'):player.boost>0?'Turbo':held.space&&player.driftCharge>0?
      t('Glisse','Drift')+' '+Math.round(player.driftCharge*10)/10+' s':held.up?t('Plein gaz','Full gas'):t('Croisière','Cruise'));
    for(const [key,el] of Object.entries(pedals)){
      const down=key==='left'?held.steer<0:key==='right'?held.steer>0:held[key];
      el.setAttribute('aria-pressed',String(down));
      el.disabled=mode!=='drive';
    }
    if(map)balconyMap(map,lap);
  }
  function passport(book){
    const labels=['9/9','765 pts','< '+time(postTime(id))];
    const stamps=postStamps(id,book);
    root.dataset.stamps=String(stamps.filter(Boolean).length);
    ['round','centre','express'].forEach((key,i)=>{
      refs[key].dataset.earned=stamps[i]?'1':'0';
      text(key,(stamps[i]?'✓ ':'○ ')+labels[i]);
      refs[key].title=[t('Les neuf balcons','All nine gates'),t('Précision sur un tour complet','Accuracy on a clean lap'),
        t('Battre le courrier à 9/9','Beat the courier with 9/9')][i];
    });
  }
  function menu(mode,book,display,outcome,match){
    passport(book);
    const {phase}=lap,pause=phase==='pause',timeout=phase==='timeout',ready=phase==='ready';
    const finish=phase==='finish';
    const camera=display.view==='overview'?t('Vue du ciel','Overview'):display.view==='2d'?t('Vue 2D','2D view'):t('Poursuite 3D','3D chase');
    const activity=mode==='demo'?t('Démo','Demo'):mode==='replay'?t('Relecture','Replay'):t('Tour','Lap');
    text('heading',ready?t('Neuf balcons, un tour','Nine balconies, one lap'):
      pause?activity+' · Pause':timeout?t('Temps écoulé','Time up'):
      lap.hits===9?t('Tournée complète','All nine delivered'):t('Tour terminé','Lap complete'));
    text('identity',[lap.engine.player.name,lap.engine.track.name?.[lang]||lap.engine.track.universe].join(' · '));
    text('summary',ready?t('3 voies · 45 s','3 lanes · 45 s'):activity+' · '+line(lap));
    text('best',book.best?(outcome?.improved?t('Nouveau record ','New best '):t('Record ','Best '))+line(book.best)+
      (book.quick&&book.quick!==book.best?t(' · Chrono ',' · Fastest ')+time(book.quick.frames):''):'');
    text('help',finish||timeout?
      (outcome&&!outcome.saved?t('Mémoire locale indisponible. Record conservé jusqu’à la fermeture.','Storage unavailable. Best kept until you leave.'):
      mode!=='drive'?t('Lecture seule. Lance ton tour pour inscrire un record.','Playback only. Drive your own lap to set a best.'):
      t('Classement par balcons, puis précision, puis temps.','Ranked by deliveries, then accuracy, then time.')):
      t('Maintiens ← ou → pour les flèches. Relâche pour le losange. Le kart avance seul. ↑ accélère, ↓ freine. À pleine vitesse, tiens Espace en virage puis relâche pour le turbo.',
      'Hold ← or → for arrows. Release for a diamond. Cruise is automatic. ↑ accelerates, ↓ brakes. At speed, hold Space on a bend then release for a boost.'));
    buttons.again.hidden=!pause;
    buttons.photo.hidden=ready;
    const rival=match.rival;
    const post=match.post&&rival===match.post;
    text('challenge',rival?(post?t('Courrier ','Courier '):t('Défi ','Challenge '))+line(rival):'');
    text('postText',post?t('Retirer le courrier','Drop courier'):t('Défier le courrier','Race the courier'));
    buttons.post.hidden=pause;
    buttons.post.setAttribute('aria-pressed',String(!!post));
    text('ghostText',t('Fantôme ','Ghost ')+(match.enabled?t('actif','on'):t('coupé','off')));
    text('rivalText',rival&&!post?t('Retirer le défi','Drop challenge'):t('Ouvrir un défi','Open challenge'));
    text('replayText',rival?t('Voir le tour','View lap'):t('Revoir le record','Watch best lap'));
    buttons.ghost.hidden=!book.best&&!rival;
    buttons.ghost.setAttribute('aria-pressed',String(match.enabled));
    buttons.share.hidden=!book.best;
    buttons.rival.hidden=pause;
    buttons.replay.hidden=buttons.ghost.hidden;
    buttons.camera.disabled=display.fallback;
    text('goText',pause?t('Reprendre','Resume'):ready?t('Piloter','Drive'):t('Nouveau tour','New lap'));
    text('cameraText',camera);
    text('status',notice||[display.fallback?t('3D indisponible · 2D active','3D unavailable · 2D active'):'',
      t('Manette · stick, RT, LT, RB, Start','Gamepad · stick, RT, LT, RB, Start')].filter(Boolean).join(' · '));
  }
  function sync(mode,book,display,reference,outcome,match){
    const driving=lap.phase==='drive';
    const key=[lap.phase,mode,lap.marks.length].join('/');
    if(key!==previous){
      if(lap.phase!==previous.split('/')[0]){
        notice='';
        refs.menu.scrollTop=0;
      }
      previous=key;
      root.dataset.mode=mode;root.dataset.phase=lap.phase;
      refs.race.hidden=!driving;refs.curtain.hidden=driving;
      cards();
    }
    root.dataset.hits=String(lap.hits);
    root.dataset.frame=String(lap.frames);
    root.dataset.view=display.view;
    if(driving)race(mode,reference);
    else menu(mode,book,display,outcome,match);
  }
  return {refs,sync,feedback(value){notice=value;},notice(ok){notice=ok?t('Photo PNG exportée','PNG photo exported'):t('Photo indisponible','Photo unavailable');},
    dispose(){root.replaceChildren();}};
}
