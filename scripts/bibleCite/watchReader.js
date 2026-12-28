import { workshopPass,linkPass,passQuery } from './workshopPass.js';
import { roofRoom } from './roofRoom.js';
import { watchPackage } from './watchKit.js';
import { horizonWorlds } from '../../src/game/architecturalHorizons.js';
import { watchPlan,watchRecord,storeWatch } from '../../src/game/watch/round.js';
import { mountWatch } from '../../src/game/watch/mount.js';

const by=key=>document.getElementById(key);
const world=by('watch-world'),lang=by('lang'),root=by('watch'),dialog=by('optics');
const query=new URLSearchParams(location.search);
const names=horizonWorlds();
const memory=new Map();
const channels=['relief','mirror','air','bloom'];
const t=(a,b)=>lang.value==='fr'?a:b;
const set=(key,text)=>{by(key).textContent=text;};
let current,renderer,lanterns=query.get('lanterns')==='1';
const roofs=roofRoom({by,t,lang,prefs,query,project:()=>current,link});

let requested=passQuery(query),practice,changeTrial=false;

function labelPass(plan){
  const lot=by('work-lot'),view=by('work-view');
  by('logbar').toggleAttribute('data-practice',!!practice);
  root.toggleAttribute('data-practice',!!practice);
  if(practice){
    const exit=t('Reprendre ma ronde','Return to my round');
    by('home').setAttribute('aria-label',exit);
    by('home').title=exit;
    by('home').querySelector('span').textContent=t('Essai','Trial');
    set('name',t('Essai libre','Free trial'));
    set('local',t('L’essai reste en mémoire tant que cette page est ouverte. « Essai » en haut à gauche te ramène à ta ronde.',
      'This trial stays in memory while this page is open. Use “Trial” at top left to return to your round.'));
  }else by('home').removeAttribute('title');
  set('pass-title',t('Essayer un atelier','Try a workshop'));
  set('pass-lot',t('Atelier','Workshop'));
  set('pass-view',t('Point de départ','Start at'));
  set('pass-help',t('L’essai ne modifie ni ta ronde ni les records de tes visites. Garde le lien pour rouvrir le point de départ choisi.',
    'Your round and tour records are safe. Save the link to reopen the selected starting point.'));
  set('try-room',t('Ouvrir en essai libre','Start free trial'));
  set('return-round',t('Reprendre ma ronde','Return to my round'));
  by('return-round').hidden=!practice;
  lot.replaceChildren();view.replaceChildren();
  const k=lang.value==='fr'?0:1;
  for(const post of [...plan.posts].sort((a,b)=>a.index-b.index)){
    lot.add(new Option((post.index+1)+' · '+post.name[k],String(post.index+1)));
  }
  for(const [key,label] of [
    ['desk',t('Pupitre','Console')],['libre',t('Visite','Tour')],['plan',t('Plan','Floor plan')],
    ['piece1',t('Maquette','Scale model')],['piece2',t('Vitrail','Stained glass')],['piece3',t('Transmission','Gear train')],
    ['glass',t('Les quatre artisans','Four artisans')],['glassMap',t('Plan des établis','Workbench map')],
    ...[1,2,3,4].map(n=>['bench'+n,t('Établi ','Workbench ')+n])
  ])view.add(new Option(label,key));
  lot.value=String(requested?.lot||plan.posts[0].index+1);
  view.value=requested?.view==='step'?'libre':requested?.view==='glassStep'?'glass':requested?.view||'desk';
}
function trial(slot){
  requested=slot;
  changeTrial=true;
  if(dialog.open)dialog.close();
  else open();
}
by('try-room').addEventListener('click',()=>trial({lot:Number(by('work-lot').value),view:by('work-view').value}));
by('return-round').addEventListener('click',()=>trial(null));

function labels(){
  roofs.labels();
  const title=lanterns?t('Ronde des allumeurs','Lamplighter rounds'):t('Ronde des vigies','Watch rounds');
  const mode=by('lamps');
  mode.setAttribute('aria-pressed',String(lanterns));
  mode.setAttribute('aria-label',t('Ronde des allumeurs','Lamplighter rounds'));
  mode.title=lanterns?t('Retrouver la ronde des vigies','Return to watch rounds'):
    t('Prendre la lanterne et changer de ronde','Carry the lantern and switch rounds');
  mode.querySelector('span').textContent=t('Allumeurs','Lamplighters');
  document.title=title+' · Multiverse Breach';
  document.documentElement.lang=lang.value;
  by('logbar').setAttribute('aria-label',title);
  by('home').setAttribute('aria-label',t('Retour à la Bible','Return to the guide'));
  by('home').querySelector('span').textContent=t('Bible','Guide');
  world.setAttribute('aria-label',t('Quartier','District'));
  lang.setAttribute('aria-label',t('Langue','Language'));
  by('options').setAttribute('aria-label',t('Réglages graphiques','Graphics settings'));
  by('options').querySelector('span').textContent=t('Affichage','Display');
  set('name',title);
  set('setting-title',t('Affichage de la ronde','Display settings'));
  const keys=['engine','quality','sky',...channels,'weather','edges','still'];
  const captions=t(
    ['Rendu','Qualité','Heure','Relief et ombres douces','Reflets de l’eau','Brume, rayons et particules',
      'Halos et rendu filmique','Météo','Anticrénelage','Mouvements réduits'],
    ['Renderer','Quality','Time','Surface depth and soft shadows','Water reflections','Mist, rays and particles',
      'Bloom and filmic colours','Weather','Anti-aliasing','Reduce motion']);
  keys.forEach((key,i)=>{by(key).parentElement.querySelector('span').textContent=captions[i];});
  const menus=[
    t(['Automatique','Logiciel'],['Automatic','Software']),
    t(['Automatique','Haute','Équilibrée','Performances'],['Automatic','High','Balanced','Performance']),
    t(['Cycle','Aube','Midi','Couchant','Nuit'],['Cycle','Dawn','Noon','Dusk','Night'])
  ];
  menus.forEach((menu,i)=>menu.forEach((caption,j)=>{by(keys[i]).options[j].textContent=caption;}));
  set('local',t('Les rondes de la Bible restent sur cet appareil, séparément du jeu. En mode logiciel, arrête-toi pour voir les reflets des quais. Le vent est désactivé.',
    'These rounds stay on this device in a separate save from the game. Stand still for full reflections in software mode. Wind is disabled.'));
  set('apply',t('Reprendre','Resume'));
  set('glb',t('Quartier 3D · GLB','District 3D · GLB'));
  set('kit',t('Scène et calques · ZIP','Scene and layers · ZIP'));
}
function prefs(){
  const mask=channels.reduce((sum,key,i)=>sum+(by(key).checked?1<<i:0),0);
  return {gameQuality:by('quality').value,gameSky:by('sky').value,gameEffects:String(mask),
    gameWeather:by('weather').checked?'1':'0',gameEdges:by('edges').checked?'1':'0',
    gameMotion:by('still').checked?'reduced':'system'};
}
function link(){
  const p=new URLSearchParams();
  for(const key of ['driver','suit'])if(query.has(key))p.set(key,query.get(key));
  p.set('world',world.value);
  p.set('lang',lang.value);
  by('home').setAttribute('href','index.html?'+p+'#escale');
  if(lanterns)p.set('lanterns','1');
  if(practice)by('home').setAttribute('href','vigies.html?'+p);
  linkPass(p,requested);
  roofs.params(p);
  const data=prefs();
  for(const [key,value] of Object.entries({sky:data.gameSky,effects:data.gameEffects,
    weather:data.gameWeather,edges:data.gameEdges,still:by('still').checked?'1':'0',quality:data.gameQuality,
    engine:by('engine').value}))p.set(key,value);
  try{
    const url=new URL(location.href);
    url.search=p.toString();
    history.replaceState(null,'',url);
  }catch{ /* Local file URLs can disallow changes to the query. */ }
}
function slot(plan){return 'multiverse-bible-vigies-v'+plan.version+'.'+plan.slot;}
function read(plan){
  let entry=memory.get(plan.slot)||null;
  try{
    const raw=localStorage.getItem(slot(plan));
    if(raw&&raw.length<6000)entry=watchRecord(plan,JSON.parse(raw))||entry;
  }catch{ /* Storage may be disabled for a local file. */ }
  return entry;
}
function save(plan,before,walk){
  const progress={cityWatches:{[plan.slot]:read(plan)}};
  const next=storeWatch(progress,plan.world,before,walk);
  if(next===progress)return;
  const entry=next.cityWatches[plan.slot];
  memory.set(plan.slot,entry);
  try{localStorage.setItem(slot(plan),JSON.stringify(entry));}
  catch{return false;}
}
function open(){
  const plan=watchPlan(world.value,lanterns?'lanterns':'watch');
  const restore=practice&&practice.plan===plan&&!changeTrial;
  if(restore&&current)practice.park(current.session.snapshot());
  current?.dispose();
  current=null;
  if(!restore){
    practice=workshopPass(plan,requested);
    if(!practice)requested=null;
  }
  changeTrial=false;
  labels();labelPass(plan);link();
  renderer=by('engine').value;
  root.setAttribute('aria-label',plan.world+' · '+plan.street.title[lang.value==='fr'?0:1]);
  by('fault').hidden=true;
  try{
    current=mountWatch(root,plan,{
      lang:lang.value,book:true,software:renderer==='cpu',preferences:prefs,
      ...(practice?practice.options():{record:read(plan),save:(before,walk)=>save(plan,before,walk)}),
      exit:()=>by('home').click()
    });
    practice?.show(current);
    root.focus({preventScroll:true});
  }catch(error){
    by('fault').hidden=false;
    set('fault',t('Impossible d’afficher cette rue. Essaie le rendu logiciel.','Unable to open the street. Try the software renderer.')+' '+error.message);
  }
}
for(const key of ['sky','quality','engine']){
  const field=by(key),value=query.get(key);
  if([...field.options].some(o=>o.value===value))field.value=value;
}
const mask=query.has('effects')?Number(query.get('effects')):15;
if(Number.isInteger(mask)&&mask>=0&&mask<=15)channels.forEach((key,i)=>{by(key).checked=!!(mask&1<<i);});
for(const key of ['weather','edges','still'])if(query.has(key))by(key).checked=query.get(key)==='1';
for(const name of names)world.add(new Option(name,name));
world.value=names.includes(query.get('world'))?query.get('world'):'Thalassa Mnémique';
lang.value=query.get('lang')==='en'?'en':'fr';
world.addEventListener('change',open);
by('lamps').addEventListener('click',()=>{lanterns=!lanterns;open();});
lang.addEventListener('change',open);
function exportView(project){
  const desk=project?.session.snapshot().station;
  if(!desk)return {name:t('Quartier','District'),suffix:''};
  const item=desk.visit?.plaque??-1;
  const index=desk.room.post.index+1;
  if(desk.visit?.craft&&item>=0)return {bench:true,name:t('Établi','Workbench'),suffix:'-atelier-'+index+'-etabli-'+(item+1)};
  return {name:item<0?t('Atelier','Workshop'):t('Vitrine','Display'),
    suffix:'-atelier-'+index+(item<0?'':'-vitrine-'+(item+1))};
}
by('options').addEventListener('click',()=>{
  current?.pause(true);
  const {name,suffix,bench}=exportView(current);
  set('glb',name+' 3D · GLB');
  set('kit',bench?t('Établi et calques · ZIP','Bench and layers · ZIP'):suffix?t('Scène animée · ZIP','Animated scene · ZIP'):t('Scène et calques · ZIP','Scene and layers · ZIP'));
  const scene=root.querySelector('[data-watch-ref="scene"]'),canvas=scene?.querySelector('canvas');
  set('details',canvas?[(scene.dataset.backend==='webgl'?'WebGL':t('Logiciel','Software')),canvas.width+' × '+canvas.height,
    scene.dataset.quality,scene.dataset.instanced==='1'?t('Instances GPU','GPU instancing'):'',
    Number(scene.dataset.shadow)?t('Ombres ','Shadows ')+scene.dataset.shadow:'',
    Number(scene.dataset.mirror)?t('Miroir ','Mirror ')+scene.dataset.mirror:''].filter(Boolean).join(' · '):'');
  set('export-state','');
  by('workshops').open=false;
  dialog.showModal();
});
dialog.addEventListener('close',()=>{
  if(changeTrial||renderer!==by('engine').value||!current){open();return;}
  link();
  current.pause(false);
  root.focus({preventScroll:true});
});
let exporting=false;
async function saveScene(archive){
  if(exporting||!current)return;
  exporting=true;
  const project=current,{suffix,bench}=exportView(project);
  const oldLang=lang.value;
  let cancelled=false;
  function cancel(){cancelled=true;}
  dialog.addEventListener('close',cancel,{once:true});
  const valid=()=>!cancelled&&project===current&&oldLang===lang.value;
  function report(n,total){
    if(!valid())throw Error('Cancelled export');
    set('export-state',t('Planches et mouvements','Plates and motion')+' · '+n+' / '+total);
  }
  by('glb').disabled=by('kit').disabled=true;
  set('export-state',t('Préparation des surfaces…','Preparing textures…'));
  try{
    const blob=await watchPackage(project,prefs(),oldLang,archive,document,bench?report:undefined);
    if(!valid())return;
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.download=(project.scene.plan.lanterns?'allumeurs-':'vigies-')+project.scene.plan.id+suffix+(archive?'.zip':'.glb');
    link.href=url;dialog.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),4000);
    set('export-state',t('Fichier prêt','File ready')+' · '+Math.ceil(blob.size/1024)+' KiB');
  }catch(error){
    if(!valid())return;
    set('export-state',t('Export indisponible','Export unavailable')+' · '+error.message);
  }finally{
    dialog.removeEventListener('close',cancel);
    exporting=false;by('glb').disabled=by('kit').disabled=false;
  }
}
by('glb').addEventListener('click',()=>saveScene(false));
by('kit').addEventListener('click',()=>saveScene(true));
by('home').addEventListener('click',event=>{
  if(practice&&!event.ctrlKey&&!event.metaKey){
    event.preventDefault();
    trial(null);
  }else current?.session.flush();
});
open();
roofs.restore();
