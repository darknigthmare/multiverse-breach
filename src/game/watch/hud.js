import { watchTurns,watches,watchNeedles } from './round.js';
import { cardinal,dialYaw,wrapAngle } from './view.js';
import { roomHud } from './roomHud.js';
import { watchInterface } from './markup.js';
import { watchCrest,paintWatchMap } from './map.js';

const panels=['walk','mechanism','gallery','exhibit','floor','retryTour','map','pause','reset','complete'];
const messages={
  furniture:['Allée fermée. Consulte le plan.','Blocked aisle. Check the map.'],
  galleryFull:['Carnet plein. Annule une action ou reprends la visite.','Notebook full. Undo a move or restart the tour.'],
  approachBench:['Suis le chemin doré jusqu’à un établi.','Follow the gold path to a workbench.'],
  approachCase:['Suis le chemin doré. G te guide.','Follow the gold path. Press G for guidance.'],
  blocked:['Passage fermé. Essaie une autre rue.','No passage. Try another street.'],
  stopped:['Guidage interrompu','Guide stopped'],
  registered:['Vigie en service','Post restored'],
  amber:['● Feu ambre','● Amber flame'],
  blue:['◆ Feu bleu','◆ Blue flame'],
  wrongFlame:['Change de feu sur un levier. G te guide.','Change flame at a switch. G shows the way.'],
  here:['Tu es déjà sur place.','You are already here.'],
  ready:['À portée du pupitre','At the console'],
  undo:['Dernière action annulée','Last move undone'],
  limit:['Limite du carnet. Annule des gestes ou recommence.','Journal full. Undo moves or restart.'],
  unsaved:['Sauvegarde indisponible sur cet appareil','Saving unavailable on this device'],
  photo:['Photo enregistrée','Photo saved'],
  photoError:['Photo indisponible','Photo unavailable'],
  new:['Départ du portique','Leaving the gate']
};

export function watchHud(root,plan,lang){
  const doc=root.ownerDocument,fr=lang==='fr',k=fr?0:1,t=(a,b)=>fr?a:b;
  const dir=fr?['Nord','Est','Sud','Ouest']:['North','East','South','West'];
  const unit=t('pas','steps'),entry=t('Portique de départ','Entrance gate');
  const flame=t(['● Ambre','◆ Bleu'],['● Amber','◆ Blue']);
  const lever=t('Levier ','Switch ');
  const call=t(['Passer à l’ambre','Passer au bleu'],['Switch to amber','Switch to blue']);
  const round=plan.lanterns?t('Ronde des allumeurs','Lamplighter rounds'):t('Ronde des vigies','Watch rounds');
  root.innerHTML=watchInterface(fr,plan.lanterns);
  root.classList.add('vigies');
  root.tabIndex=-1;
  root.dataset.vigies=plan.id;
  root.dataset.round=plan.mode;
  const refs={};
  for(const el of root.querySelectorAll('[data-watch-ref]'))refs[el.dataset.watchRef]=el;
  const buttons=Array.from(root.querySelectorAll('button[data-via]'));
  const all=via=>buttons.filter(b=>b.dataset.via===via);
  const controls=Object.fromEntries(panels.map(key=>[key,
    Object.fromEntries([...refs[key].querySelectorAll('button[data-via]')].map(b=>[b.dataset.via,b]))]));
  const gears=[...root.querySelectorAll('[data-gear]')];
  let lastPanel='',revision=-1,lastBearing='',lastNav='',timer;
  const set=(key,value)=>{if(refs[key].textContent!==value)refs[key].textContent=value;};
  const label=(b,value)=>{b.querySelector('span').textContent=value;};
  const gallery=roomHud(plan,k,root,refs,controls,set,label);
  const dirs=['N','E','S',fr?'O':'W'];
  watchCrest(refs.crest.getContext('2d'),plan.world);
  set('district',plan.world);
  set('mapTitle',plan.street.title[k]);
  set('endingTitle',plan.street.title[k]);
  set('ending',plan.street.final[k]);
  const stages=[],stations=[],switches=[];
  for(const [i,p] of [...plan.posts,null].entries()){
    const mark=doc.createElement('i');
    stages.push(mark);refs.stages.append(mark);
    const button=doc.createElement('button');
    button.type='button';
    button.dataset.destination=String(p?.at??plan.street.initial);
    const key=doc.createElement('b'),name=doc.createElement('span');
    key.textContent=p?String(i+1):'◆';
    name.textContent=p?(plan.lanterns?flame[p.phase]+' · ':'')+p.name[k]:entry;
    if(p&&plan.lanterns)button.dataset.tone=String(p.phase);
    button.append(key,name);
    refs.stops.append(button);stations.push(button);
  }
  for(const [i,tile] of (plan.switches||[]).entries()){
    const b=doc.createElement('button');
    b.type='button';
    b.textContent='ABC'[i];
    b.setAttribute('aria-label',lever+b.textContent);
    b.dataset.destination=String(tile);
    refs.switches.append(b);
    switches.push(b);
  }
  function toast(message){
    clearTimeout(timer);
    const text=messages[message]?.[k]||'';
    set('notice',text);
    if(text)timer=setTimeout(()=>set('notice',''),message==='unsaved'?5900:1910);
  }
  function needles(snap){
    const {post,s,selected,hint,notice}=snap;
    const device=watches[post.code],goal=watchNeedles(post.goal),current=watchNeedles(s.dials);
    const ready=s.dials===post.goal;
    set('machine',device.name[k]+' · '+t('Palier ','Level ')+post.h);
    set('site',post.name[k]);
    set('note',device.note[k]);
    const see=hint?watchTurns.indexOf(hint):-1;
    for(let i=0;i<3;i++){
      const n=current[i],wanted=goal[i],ok=n===wanted;
      gears[i].dataset.selected=String(i===selected);
      gears[i].dataset.aligned=String(ok);
      set('part'+i,device.parts[i][k]);
      refs['needle'+i].style.transform='rotate('+n*90+'deg)';
      refs['target'+i].style.transform='rotate('+wanted*90+'deg)';
      const text=dirs[n]+(ok?' ✓ ':' → ')+dirs[wanted];
      set('value'+i,text);
      for(const j of [i,i+3]){
        const b=controls.mechanism[watchTurns[j]];
        b.dataset.hint=String(j===see);
        b.setAttribute('aria-label',device.parts[i][k]+' · '+dir[n]+t(' vers ',' to ')+dir[wanted]+
          (j<3?t(' · sens horaire',' · clockwise'):t(' · sens inverse',' · counterclockwise')));
      }
    }
    const names=device.gears[selected].map((n,i)=>n&&i!==selected?device.parts[i][k]:null).filter(Boolean);
    let note=t('Aligne les trois aiguilles sur les marques dorées.','Match the three needles with the gold marks.');
    if(names.length)note+=' '+device.parts[selected][k]+t(' entraîne aussi ',' also turns ')+names.join(t(' et ',' and '))+'.';
    if(notice==='misaligned')note=t('Vérifie les trois directions avant de valider.','Check all three directions before confirming.');
    if(hint)note=t('Tourne ','Turn ')+device.parts[see%3][k]+(see<3?t(' d’un cran vers la droite.',' one step clockwise.'):t(' d’un cran vers la gauche.',' one step counterclockwise.'));
    if(ready)note=t('Trois repères alignés. Valide la mise en service.','All three marks align. Confirm the repair.');
    set('hint',note);
    controls.mechanism.use.dataset.ready=String(ready);
    controls.mechanism.guide.disabled=ready;
  }
  function changePanel(panel){
    if(panel===lastPanel)return;
    toast('');
    for(const key of panels)refs[key].hidden=key!==panel;
    refs.cover.hidden=panel==='walk'||panel==='gallery';
    root.dataset.panel=panel;
    if(lastPanel&&root.contains(doc.activeElement)){
      if(panel==='pause')controls.pause.resume.focus({preventScroll:true});
      else root.focus({preventScroll:true});
    }
    lastPanel=panel;
  }
  function sync(snap){
    const {s,yaw,post,route,panel,atTarget,record,walk,notice,queue}=snap;
    const count=plan.posts.length;
    const direction='URDL'.indexOf(route?.[0]);
    const nextSwitch=plan.switches?.indexOf(snap.target)??-1,here=plan.switches?.indexOf(s.at)??-1;
    const heading=cardinal(yaw),target=nextSwitch<0?post?.name[k]||entry:
      lever+'ABC'[nextSwitch]+' · '+call[1-s.phase];
    const angle=Math.round(wrapAngle(dialYaw(Math.max(0,direction))-yaw)*180/Math.PI);
    const bearing=[direction,heading,angle,route?.length].join();
    if(bearing!==lastBearing){
      refs.arrow.style.transform='rotate('+angle+'deg)';
      refs.arrow.hidden=atTarget;
      set('bearing',atTarget?t('Sur place','Arrived'):dir[heading]+' · '+(route?.length||0)+' '+unit);
      lastBearing=bearing;
    }
    const nav=[s.at,s.index,s.phase,Math.round(yaw*18),snap.guideTo,panel].join();
    if(nav!==lastNav){
      if(panel==='walk')paintWatchMap(refs.radar.getContext('2d'),plan,snap,true);
      if(panel==='map')paintWatchMap(refs.chart.getContext('2d'),plan,snap);
      lastNav=nav;
    }
    gallery.paint(snap);
    if(revision===snap.revision)return;
    revision=snap.revision;
    const ownedFocus=root.contains(doc.activeElement);
    const signed=panel==='gallery'&&snap.station?.visit?.state.finish&&root.dataset.tourDone!=='true';
    changePanel(panel);
    Object.assign(root.dataset,{at:String(s.at),index:String(s.index),complete:String(s.finish),
      remaining:String(queue.length),actions:String(walk.length),ready:String(atTarget),
      par:String(plan.par),best:String(record?.best?.length||0),dials:String(s.dials),hint:snap.hint});
    const meter=s.index+' / '+count;
    if(plan.lanterns){
      root.dataset.flame=String(s.phase);
      root.dataset.switch=here<0?'':'ABC'[here];
      for(const [j,b] of switches.entries())b.dataset.ready=String(j===nextSwitch);
      set('place',flame[s.phase]+' · '+meter+' · '+plan.world);
    }else{
      delete root.dataset.flame;
      delete root.dataset.switch;
      set('place',plan.world+' · '+meter);
    }
    set('objective',target);
    set('mapMeta',round+' · '+meter+(plan.lanterns?' · '+flame[s.phase]:''));
    const score=walk.length+' '+t('actions','moves')+' · '+t('Objectif ','Target ')+plan.par+
      (record?.best?t(' · Record ',' · Best ')+record.best.length:'');
    set('score',score);
    set('result',score);
    set('seal',walk.length===plan.par?t('★ Ronde parfaite','★ Perfect round'):t('Ronde accomplie','Round complete'));
    set('location',atTarget?(post?watches[post.code].name[k]:entry):
      queue?t('Guidage en cours','Following route'):t('Palier ','Level ')+plan.street.height[s.at]);
    set('status',atTarget?(post?t('Ouvre le pupitre','Open the console'):t('Scelle le carnet','Seal your journal')):
      queue?t('Déplace-toi pour reprendre la main','Move to take over'):t('Glisse pour regarder','Drag to look around'));
    label(controls.walk.use,atTarget?(post?t('Régler','Adjust'):t('Terminer','Finish')):t('Orienter','Face route'));
    if(here>=0){
      set('location',lever+'ABC'[here]);
      set('status',call[1-s.phase]);
      label(controls.walk.use,s.phase?t('Feu ambre','Amber'):t('Feu bleu','Blue'));
    }else if(plan.lanterns&&post&&!atTarget&&!queue){
      set('location',flame[post.phase]+' · '+post.name[k]);
      set('status',nextSwitch<0?t('Rejoins le pupitre','Reach the console'):t('Change de feu au levier','Switch the flame'));
    }
    controls.walk.use.dataset.ready=String(atTarget||here>=0);
    label(controls.walk.guide,queue?t('Arrêter','Stop'):t('Guider','Guide'));
    controls.walk.guide.disabled=atTarget&&!queue;
    for(const b of all('undo'))b.disabled=!walk;
    for(let i=0;i<=count;i++){
      const value=i<s.index||s.finish?'done':i===s.index?'now':'later';
      stages[i].dataset.status=value;
      stations[i].dataset.status=value==='now'&&nextSwitch>=0?'later':value;
    }
    if(panel==='mechanism')needles(snap);
    gallery.sync(snap);
    // Signing hides the action bar without changing panel. Keep keyboard
    // and controller input here even if a focused button became disabled.
    if(ownedFocus&&(signed||!root.contains(doc.activeElement)))root.focus({preventScroll:true});
    if(notice&&notice!=='ready')toast(notice);
  }
  return {refs,sync,toast,dispose(){clearTimeout(timer);root.replaceChildren();}};
}
