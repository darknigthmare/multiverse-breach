import { mountBalcony } from '../../src/game/kart/balconyMount.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { KART_ROSTER,getKartHero } from '../../src/game/kart/kartRoster.js';
import { gridUniform } from '../../src/game/kart/kartDriverPalette.js';
import { crossingSuits } from '../../src/game/crossingSuits.js';
import { crossingParts,fitRig,rigCode } from '../../src/game/crossingParts.js';
import { qualityModes,skyModes } from '../../src/game/graphicsProfile.js';
import { buildKartMesh } from '../../src/game/kart/kartModel.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { coachPlate,paintModel } from './coachKit.js';
import { postTime } from '../../src/game/kart/balconyPost.js';

const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const ride=$('ride'),garage=$('garage'),page=document.documentElement;
const courses=new Map(Object.values(getKartUniverseTracks()).map(t=>[t.universe,t]));
const roster=new Map(KART_ROSTER.map(car=>{
  const hero=getKartHero(car.heroId),suits=crossingSuits(hero).slice();
  return [car.heroId,{hero,car,suits}];
}));
const colors=['color','accent','detailColor'],seams=['helm','pack','tool'];
const options=['quarters','coachwork','edges','weather','still'];
const effects=['relief','mirror','air','bloom'];
const bilingual=[...document.querySelectorAll('[data-en]')].map(e=>[e,e.textContent]);
const choices={
  camera:[['chase','Poursuite','Chase'],['overview','Vue aérienne','Overhead'],['2d','Route 2D','2D road']],
  sky:[['cycle','Cycle','Cycle'],['day','Jour','Day'],['dusk','Soir','Evening'],['night','Nuit','Night'],['dawn','Aube','Dawn']],
  quality:[['auto','Automatique','Automatic'],['quality','Qualité','Quality'],['balanced','Équilibré','Balanced'],['performance','Rapide','Fast']]
};
const records={
  getItem(key){return window.localStorage.getItem('bible.'+key);},
  setItem(key,value){window.localStorage.setItem('bible.'+key,value);}
};
const match=(keys,value,otherwise)=>keys.includes(value)?value:otherwise;
const fold=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const num=(n,lang)=>String(n).replace('.',lang==='en'?'.':',');
let game,active,language,drawing;
const t=(fr,en)=>language==='en'?en:fr;
const preset=()=>{
  const driver=roster.get(query.get('driver'))?.car||
    KART_ROSTER.find(c=>c.universe===query.get('world'))||roster.get('neris_vale').car;
  const suit=query.get('suit')==='cross'?'cross':'home';
  const base=roster.get(driver.heroId).suits[Number(suit==='cross')];
  const local=courses.has(driver.universe)?driver.universe:'Thalassa Mnémique';
  const state={
    world:courses.has(query.get('world'))?query.get('world'):local,
    driver:driver.heroId,suit,lang:query.get('lang')==='en'?'en':'fr',
    rig:rigCode(fitRig(base,query.get('rig')).rig),
    sky:match(skyModes,query.get('sky'),'cycle'),
    quality:match(qualityModes,query.get('quality'),'auto'),
    camera:match(['2d','overview'],query.get('camera'),'chase'),
    effects:/^(?:[0-9]|1[0-5])$/.test(query.get('effects'))?Number(query.get('effects')):15
  };
  for(const name of options)state[name]=+(name==='still'?query.get(name)==='1':query.get(name)!=='0');
  for(const name of colors){
    const hex=query.get(name);
    state[name]=/^[0-9a-f]{6}$/i.test(hex)?hex.toLowerCase():driver[name].slice(1);
  }
  return state;
};

function sample(state){
  const {car,hero,suits}=roster.get(state.driver);
  const suit=fitRig(suits[Number(state.suit==='cross')],state.rig);
  const spec=gridUniform(car,state.suit,hero);
  for(const name of colors)spec[name]='#'+state[name];
  return {spec,suit,hero};
}

function select(id,items,chosen){
  $(id).replaceChildren(...items.map(([value,label])=>new Option(label,value)));
  $(id).value=String(chosen);
}
function details(){
  const track=courses.get($('world').value);
  $('apply').disabled=!track;
  $('course').textContent=track?.name[language]||'';
  $('route-line').textContent=track?t('Courrier','Courier')+'   ·   '+num((postTime(track.id)/60).toFixed(2),language)+' s':'';
}
function route(previous){
  const word=fold($('find').value);
  const names=[...courses.values()].filter(c=>fold(c.universe+' '+c.name.fr+' '+c.name.en).includes(word))
    .map(c=>c.universe).sort((a,b)=>a.localeCompare(b,language));
  select('world',names.map(n=>[n,n]),names.includes(previous)?previous:names[0]||'');
  $('found').textContent=names.length?names.length+' / '+courses.size+t(' quartiers',' districts'):t('Essaie un autre nom.','Try another name.');
  details();
}
function loadGear(driver,suit,code){
  const suits=roster.get(driver).suits;
  select('suit',suits.map((s,i)=>[i?'cross':'home',s.name[language]]),suit);
  const item=fitRig(suits[Number(suit==='cross')],code);
  for(const [i,name] of seams.entries()){
    select(name,crossingParts[i].map(([fr,en],k)=>[k,t(fr,en)]),item.rig[i]);
  }
}
function restore(){
  const driver=$('driver').value;
  loadGear(driver,$('suit').value);
  for(const name of colors)$(name).value=roster.get(driver).car[name];
}
function fields(){
  const state={lang:$('lang').value,rig:rigCode(seams.map(name=>Number($(name).value)))};
  for(const name of ['world','driver','suit','camera','sky','quality'])state[name]=$(name).value;
  for(const name of options)state[name]=+$(name).checked;
  for(const name of colors)state[name]=$(name).value.slice(1);
  state.effects=effects.reduce((mask,k,i)=>mask+(+$(k).checked<<i),0);
  return state;
}
function labels(lang){
  language=lang;page.lang=lang;
  for(const [e,fr] of bilingual)e.textContent=t(fr,e.dataset.en);
  document.title=t('Les neuf balcons','Nine balconies')+' · Multiverse Breach';
  $('full').title=t('Plein écran','Full screen');
  $('full').setAttribute('aria-label',$('full').title);
}
function panel(s){
  labels(s.lang);$('lang').value=language;
  route(s.world);
  const drivers=[...roster.values()].map(({car})=>[car.heroId,car.name+' · '+car.universe]);
  select('driver',drivers.sort((a,b)=>a[1].localeCompare(b[1],language)),s.driver);
  loadGear(s.driver,s.suit,s.rig);
  for(const [name,list] of Object.entries(choices))select(name,list.map(([k,a,b])=>[k,t(a,b)]),s[name]);
  for(const name of colors)$(name).value='#'+s[name];
  for(const name of options)$(name).checked=!!s[name];
  for(const [i,name] of effects.entries())$(name).checked=!!(s.effects&(1<<i));
  preview();
}

function preview(){
  const state=fields();
  const linked=new URLSearchParams({...state,world:state.world||active.world});
  $('works').href='carrosseries.html?'+linked;
  $('patterns').href='patrons.html?'+linked+'&mode=kart';
  $('school').href='pilotage.html?'+linked;
  if(drawing)window.cancelAnimationFrame(drawing);
  drawing=window.requestAnimationFrame(()=>{
    drawing=null;
    const {spec,suit}=sample(state);
    const model=spec.kartName[language];
    $('model').textContent=model;
    $('finish').textContent=state.coachwork?coachPlan(spec)[language]:t('Modèle de base','Standard kart');
    $('code').textContent=state.rig;
    const mesh=state.coachwork?buildCoachMesh(spec):buildKartMesh(spec);
    const night=state.sky==='night'?1:['dawn','dusk'].includes(state.sky)?.55:0;
    const view=coachPlate(document,mesh,1,256,state.effects,night);
    const c=$('sample').getContext('2d');
    c.clearRect(0,0,256,256);
    paintModel(c,{doc:document,suit,direction:1},view,'all',0,0);
    $('sample').setAttribute('aria-label',spec.name+' · '+model+' · '+suit.name[language]);
  });
}
function stand(){
  if(garage.open)return;
  game.pause(true);$('find').value='';
  panel(active);
  garage.showModal();
  garage.scrollTop=0;
}
function closeStand(){
  if(drawing)window.cancelAnimationFrame(drawing);
  drawing=null;
  garage.close();labels(active.lang);
  game.pause(false);ride.focus({preventScroll:true});
}
function grid(state){
  game?.dispose();
  active=state;
  labels(state.lang);
  const {spec,suit,hero}=sample(state);
  // Only the book's private school catalogue is mutable here. A fresh copy
  // of each factory fitting is kept in roster, even after several restarts.
  crossingSuits(hero)[Number(state.suit==='cross')]=suit;
  Object.assign(page.dataset,{
    gameQuality:state.quality,gameEffects:String(state.effects),gameSky:state.sky,
    gameQuarters:String(state.quarters),gameCoachwork:String(state.coachwork),
    gameWeather:String(state.weather),gameEdges:String(state.edges),gameMotion:state.still?'reduced':'system'
  });
  const params=new URLSearchParams(state);
  $('route').textContent=state.world+'   /   ';
  $('crew').textContent=spec.name;
  $('to-book').href='index.html?'+params+'#escale';
  try{history.replaceState(null,'','?'+params);}catch{ /* Local file URLs can be read-only. */ }
  game=mountBalcony(ride,courses.get(state.world).id,spec,{
    lang:state.lang,storage:records,camera:state.camera,quality:'standard',exit:stand
  });
  ride.focus({preventScroll:true});
}

$('pit').addEventListener('click',stand);
$('cancel').addEventListener('click',closeStand);
garage.addEventListener('cancel',e=>{e.preventDefault();closeStand();});
$('settings').addEventListener('submit',e=>{
  e.preventDefault();
  const next=fields();
  if(!courses.has(next.world))return;
  closeStand();grid(next);
});
$('lang').addEventListener('change',()=>panel(fields()));
$('driver').addEventListener('change',()=>{restore();preview();});
$('restore').addEventListener('click',()=>{restore();preview();});
$('suit').addEventListener('change',()=>{loadGear($('driver').value,$('suit').value);preview();});
$('find').addEventListener('input',()=>{route($('world').value||active.world);preview();});
$('world').addEventListener('change',()=>{details();preview();});
for(const k of [...seams,...options,...effects,'camera','sky','quality'])$(k).addEventListener('change',preview);
for(const k of colors)$(k).addEventListener('input',preview);

if(document.fullscreenEnabled&&page.requestFullscreen){
  $('full').hidden=false;
  $('full').addEventListener('click',async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await page.requestFullscreen();
    }catch{ /* Screen policy can change after the button was shown. */ }
    ride.focus({preventScroll:true});
  });
  document.addEventListener('fullscreenchange',()=>{
    $('full').setAttribute('aria-pressed',String(!!document.fullscreenElement));
    game.redraw();
  });
}
window.addEventListener('pagehide',e=>{
  if(e.persisted)game.pause(true);
  else game.dispose();
});
window.addEventListener('pageshow',e=>{if(e.persisted&&!garage.open)game.pause(false);});
grid(preset());
