import { getExtinctionArena } from '../extinctionArena.js';
import { drawExtinctionWorld } from '../extinctionWorld.js';
import { ExtinctionWebGL } from '../extinctionWebGL.js';
import { horizonWorlds } from '../architecturalHorizons.js';
import { createFixedStepClock } from '../fixedStepClock.js';
import { approachLesson,approachGuide,paceStep,releaseApproach,walkLimit } from './pace.js';
import { approachBook } from './paceBook.js';
import { paceMarkup,paintTrail } from './paceHud.js';
import { paceControls } from './paceControls.js';

const fields=['extraction','last_signal','infestation','hunt'];
const labels=['1','2','A','B'];
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);

// Standalone modal used by both the game's practice desk and the field guide.
// The host's scene never supplies its evolving state, inventory or timers.
export function openApproaches(opts={},doc=document){
  const win=doc.defaultView,lang=opts.lang==='en'?'en':'fr',t=(a,b)=>lang==='en'?b:a;
  const dialog=doc.createElement('dialog');
  dialog.className='pa-approach';
  dialog.setAttribute('aria-label',t('Les quatre approches','Four approaches'));
  dialog.innerHTML=paceMarkup(t);
  const el=k=>dialog.querySelector('[data-pa="'+k+'"]');
  const button=k=>dialog.querySelector('[data-do="'+k+'"]');
  const area=k=>dialog.querySelector('.pa-'+k);
  const set=(e,v)=>{if(e.textContent!==v)e.textContent=v;};
  const pressed=(k,b)=>button(k).setAttribute('aria-pressed',String(b));
  const opt=(title,key)=>new win.Option(title,key);
  const fixed=(n,k=2)=>n.toFixed(k).replace('.',t(',','.'));
  const time=ticks=>fixed(ticks/60)+' s';
  const display=area('view'),context=display.getContext('2d',{alpha:false});
  const worlds=horizonWorlds().slice().sort((a,b)=>a.localeCompare(b,lang));
  const missions=fields.map(k=>getExtinctionArena(k));
  el('world').replaceChildren(...worlds.map(name=>opt(name,name)));
  el('mission').replaceChildren(...missions.map(a=>opt(a.name[lang],a.id)));
  el('world').value=worlds.includes(opts.home)?opts.home:'Nexus de Convergence';
  el('mission').value=fields.includes(opts.base)?opts.base:fields[0];
  const clock=createFixedStepClock(),book=approachBook(win,!!opts.bible);
  let lesson,arena,index=clamp(Number.isInteger(opts.number)?opts.number:1,1,4)-1;
  let live=true,suspended=false,signs=true,radar=true,webgl=opts.engine!==false;
  let dirty=true,request=0,bests=[],outcome=null,playback='',lastSize='';
  const renderer=new ExtinctionWebGL(()=>{dirty=true;});
  const playing=()=>!!lesson&&lesson.mode!=='ready'&&!lesson.state.paused&&!lesson.result&&!suspended;
  const controls=paceControls(dialog,act,playing);

  function choose(){
    const base=missions.find(m=>m.id===el('mission').value);
    arena=opts.field(base,el('world').value);
    bests=labels.map((_,i)=>book.read(arena,i));
    start('ready');
  }
  function start(mode){
    const sample=approachLesson(arena,index,mode,lang);
    if(!sample||mode==='review'&&!bests[index])return;
    clock.reset();controls.clear();
    playback=mode==='review'?bests[index].frames:'';
    lesson=sample;outcome=null;
    refresh();
  }
  function refresh(){
    const l=lesson,paused=l.state.paused,on=playing(),done=!!l.result,best=bests[index];
    const trial=l.mode==='run',demo=l.mode==='demo',review=l.mode==='review';
    const dest=index<2?(l.target.call?.[lang]||t('Cercle ','Circle ')+(index+1)):
      t('Passage ','Gate ')+labels[index];
    dialog.dataset.phase=done?l.result:paused?'pause':l.mode;
    dialog.dataset.goal=labels[index];
    dialog.dataset.assisted=l.assisted?'1':'0';
    dialog.dataset.mission=arena.id;
    dialog.dataset.world=arena.universe;
    dialog.dataset.stars=String(l.grade);
    const card=area('card');
    const wasPlaying=card.hidden;
    area('hud').hidden=!on;card.hidden=on;
    button('pause').hidden=!on;
    el('clock').hidden=!on;
    area('plot').hidden=on&&!radar;
    area('watch').hidden=!on||trial;
    button('take').hidden=!demo;
    area('controls').hidden=!trial;
    if(on){
      set(el('mode'),demo?t('Démonstration','Demo'):t('Record','Replay'));
      set(el('name'),labels[index]+'  ·  '+dest);
      set(el('controls'),l.assisted?t('Essai accompagné','Assisted run'):
        controls.pad?t('Stick gauche · marcher    /    Stick droit · tourner','Left stick · move    /    Right stick · turn'):
          t('ZQSD   /   ← → tourner   /   P pause','WASD   /   ← → turn   /   P pause'));
      display.focus({preventScroll:true});
    }else{
      set(el('name'),arena.universe);
      set(el('title'),dest);
      const stamp=paused?t('Pause','Paused'):demo?t('Démonstration','Demo'):review?t('Record','Replay'):
        l.result==='pad'?t('Tremplin touché','Pad triggered'):l.result==='time'?t('Temps écoulé','Time up'):
          done?l.assisted?t('Essai accompagné','Assisted run'):t('Arrivée','Finish'):t('Départ','Start');
      set(el('outcome'),stamp);
      set(el('ladder'),bests.filter(Boolean).length+' / 4');
      const info=el('result');
      if(done||paused){
        const score=!l.assisted&&l.grade?stars(l.grade)+'   ·   ':'';
        set(info,score+time(l.state.t)+'   ·   '+fixed(l.walked)+'\u00a0m'+
          (outcome?.improved?t('   ·   Nouveau record','   ·   New best'):'')+
          (outcome?.stored===false?t('   ·   Session uniquement','   ·   Session only'):''));
      }else set(info,arena.name[lang]+'   ·   '+fixed(l.route.distance)+'\u00a0m');
      const tips=l.result==='pad'?t('Contourne les chevrons bleus. Ils te font décoller.',
        'Go around the blue chevrons. They launch you into the air.'):
        l.assisted||review?t('Les démos et les reprises en cours de route ne comptent pas pour les records.',
          'Demos, takeovers and replays never set records.'):
          t('Atteins la cible à pied. Une étoile à l’arrivée, une sous ','Reach the target on foot. Earn a star for finishing, one within ')+
          time(l.fast)+t(' et une en parcourant au plus ',' and one for walking at most ')+fixed(l.route.distance*1.12)+' m.';
      set(el('tip'),(index<2?l.target.label[lang]+' · ':'')+tips);
      set(el('best'),best?stars(best.grade)+'   ·   '+time(best.ticks)+'   ·   '+fixed(best.metres)+'\u00a0m':'—');
      for(const [i,n] of labels.entries()){
        const key='goal-'+i,b=button(key),c=arena.circles[i];
        pressed(key,i===index);
        const title=c?c.call?.[lang]||t('Cercle ','Circle ')+n:t('Passage ','Gate ')+n;
        b.title=title;b.setAttribute('aria-label',title);
        set(b,n+(bests[i]?' ✓':''));
      }
      button('review').disabled=!best;
      button('resume').hidden=!paused;
      button('back').hidden=!paused;
      button('demo').hidden=button('review').hidden=paused;
      area('settings').hidden=area('targets').hidden=paused;
      set(button('run'),paused||done?t('Rejouer','Retry'):t('Démarrer','Start'));
      pressed('engine',webgl);pressed('signs',signs);pressed('radar',radar);
      if(wasPlaying||!dialog.contains(doc.activeElement)){
        area('pane').scrollTop=0;
        (paused?button('resume'):button('run')).focus({preventScroll:true});
      }
    }
    dirty=true;
  }

  function pause(value){
    const l=lesson;
    if(!l||l.result||l.mode==='ready'||l.state.paused===value)return;
    l.state.paused=value;controls.clear();clock.reset();refresh();
  }
  function stop(){
    if(!live)return;
    live=false;
    win.cancelAnimationFrame(request);
    observer?.disconnect();
    controls.dispose();renderer.dispose();
    dialog.close();dialog.remove();
    opts.quit?.();
  }
  function act(key){
    if(!live||suspended)return;
    if(key==='exit')return stop();
    if(key==='blur')return pause(true);
    if(key==='escape')return playing()?pause(true):lesson.state.paused?pause(false):stop();
    if(key==='pause')return pause(!lesson.state.paused);
    if(key==='resume')return pause(false);
    if(key==='run')return start('run');
    if(key==='accept'&&lesson.state.paused)return pause(false);
    if(key==='accept'&&!playing())return start('run');
    if(key==='take'||(key==='accept'&&lesson.mode==='demo')){
      if(releaseApproach(lesson)){controls.clear();refresh();}
      return;
    }
    if(key==='radar'||key==='signs'||key==='engine'){
      if(key==='radar')radar=!radar;
      if(key==='signs')signs=!signs;
      if(key==='engine')webgl=!webgl;
      refresh();return;
    }
    if(playing())return;
    if(key==='back')return start('ready');
    if(lesson.state.paused)return;
    if(key==='demo'||key==='review')return start(key);
    if(key==='next'||key==='prev'||key.startsWith('goal-')){
      index=key==='prev'?(index+3)%4:key==='next'?(index+1)%4:Number(key.slice(5));
      start('ready');
    }
  }
  function tick(){
    const l=lesson;
    if(!playing())return;
    const input=controls.frame();
    if(l.mode==='demo'&&(input.up||input.side||input.aim||input.turn)){
      releaseApproach(l);refresh();
    }
    if(l.mode==='review')input.frame=playback.slice(l.state.t*4,l.state.t*4+4);
    if(!paceStep(l,input)){start('ready');return;}
    dirty=true;
    if(l.result){
      outcome=book.save(l);
      if(outcome)bests[index]=outcome.best;
      controls.clear();clock.reset();refresh();
    }
  }

  function paint(){
    const l=lesson,s=l.state,route=approachGuide(l),flags=doc.documentElement.dataset;
    const max=flags.gameQuality==='performance'?760:flags.gameQuality==='balanced'?1024:1460;
    const ratio=Math.min(win.devicePixelRatio||1,max/Math.max(1,display.clientWidth),980/Math.max(1,display.clientHeight));
    const w=Math.max(1,Math.round(display.clientWidth*ratio)),h=Math.max(1,Math.round(display.clientHeight*ratio));
    if(w<2||h<2)return;
    if(lastSize!==w+'x'+h){lastSize=w+'x'+h;display.width=w;display.height=h;}
    drawExtinctionWorld(context,s,null,null,null,lang,signs?route:null,webgl?renderer:null);
    const gpu=webgl&&renderer.status==='ready';
    dialog.dataset.engine=gpu?'webgl':'canvas';
    dialog.dataset.tick=String(s.t);
    dialog.dataset.leg=String(l.leg);
    set(button('engine'),gpu?'WebGL':webgl?t('WebGL indisponible','WebGL unavailable'):t('Classique','Classic'));
    if(!area('plot').hidden)paintTrail(el('map'),l,signs);
    if(!playing())return;
    set(el('clock'),time(s.t));
    el('clock').dataset.soon=s.t>walkLimit-300?'1':'0';
    area('heading').hidden=!signs;
    if(signs){
      const offset=route.delta*180/Math.PI;
      set(el('direction'),'↑');
      el('direction').style.transform='rotate('+offset.toFixed(1)+'deg)';
      set(el('lead'),fixed(route.next,1)+'\u00a0m');
    }
  }
  function frame(now){
    if(!live)return;
    if(!suspended&&!doc.hidden){
      controls.poll();
      if(!live)return;
      const count=clock.advance(now,{paused:!playing()});
      for(let i=0;i<count&&playing();i++)tick();
      if(dirty){dirty=false;paint();}
    }
    request=win.requestAnimationFrame(frame);
  }
  const observer=win.ResizeObserver?new win.ResizeObserver(()=>{dirty=true;}):null;
  el('world').onchange=el('mission').onchange=choose;
  doc.body.append(dialog);
  dialog.showModal();
  observer?.observe(display);
  try{
    choose();button('run').focus({preventScroll:true});paint();
    request=win.requestAnimationFrame(frame);
  }catch(error){stop();throw error;}
  return {
    close:stop,
    suspend(value){
      if(!live||suspended===Boolean(value))return;
      if(value){pause(true);dialog.close();}
      else {dialog.showModal();dirty=true;}
      suspended=Boolean(value);clock.reset();controls.clear();
    }
  };
}
