import {routeLink} from './guideRoute.js';
import {setupStreetLight,paintLitMap} from './streetLight.mjs';
import { getCityStory } from '../../src/game/mosaicCityStories.js';
import { setupGallery } from './gallery.mjs';
import { getCustomCityCore } from '../../src/game/mosaicCustomCores.js';
import { updateStudio } from './studio.mjs';
import {getUniverseHubId, getCityAtlas} from '../../src/game/mosaicCityAtlas.js';
import {MOSAIC_DISTRICT_SIZE, getMosaicCityLayout, getMosaicLayoutObstacles} from '../../src/game/mosaicCityLayout.js';
import {getMosaicSceneObstacles, planMosaicPath, MOSAIC_PERSON_FOOT_OFFSET} from '../../src/game/mosaicCityRuntime.js';
import {drawMosaicDistrictPlan} from '../../src/game/mosaicCityTerrain.js';
import {localMapInk} from '../../src/game/mosaicLocalMap.js';

const $ = id => document.getElementById(id);
const types = {
  orbital:'Stations orbitales', foundry:'Forges et usines', lab:'Laboratoires', metro:'Métropoles', noir:'Rues de nuit',
  neon:'Villes néon', harbor:'Ports', island:'Îles', forest:'Forêts', garden:'Jardins', ruins:'Ruines', citadel:'Citadelles',
  shrine:'Sanctuaires', desert:'Déserts', frost:'Glaces', volcanic:'Terres volcaniques', cavern:'Cavernes', meadow:'Prairies',
  village:'Villages', dream:'Mondes oniriques', stage:'Scènes', manor:'Manoirs', arena:'Arènes', highland:'Hautes terres'
};
const key = s => s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const worlds=JSON.parse($('data').textContent).map(([universe,place,file,refs,original,concept])=>({
  universe, place, file, refs, original, concept, id:getUniverseHubId(universe), label:place.name,
  search:key([universe,place.name,place.landmark,place.mood].join(' ')), ...MOSAIC_DISTRICT_SIZE
}));
for(const d of worlds) for(const lang of ['fr','en']) d.search+=' '+key(getCityAtlas(d,{},lang).views.map(v=>v.title).join(' '));
const centres=worlds.filter(getCustomCityCore);
setupGallery(centres,types,key);
const customCount=centres.length;
$('narrated').textContent='Panoramas racontés · '+worlds.filter(d=>getCityStory(d.universe)).length;
$('custom').textContent='Centres sur mesure · '+customCount;
$('original').textContent='Mondes originaux · '+worlds.filter(d=>d.original).length;
const plan=$('plan'), ctx=plan.getContext('2d');
const paper=document.createElement('canvas');
paper.width=plan.width;paper.height=plan.height;
const brush=paper.getContext('2d');
const origin={x:820,y:760};
const stops = [
  [405,812.5,'Codex','codex'],[1460,812.5,'Missions','mission'],[960,950,'Ancre','anchor'],
  ...[600,840,1080].map((x,i)=>[x,650,'Vitrine '+(i+1),'exhibit'])
].map(([x,y,title,action])=>({x,y,title,action}));
const counters=getMosaicSceneObstacles({},stops.map(({x,y,action},id)=>({id,action,x:x-22,y:y-10,w:44,h:20})));
let room, layout, filtered, places, obstacles, target=null;
const returnPoint={x:820,y:910,title:'Retour à la Galerie'};
const pressed=id=>$(id).getAttribute('aria-pressed')==='true';
function pin({x,y},label,fill) {
  ctx.save();
  ctx.translate(x,y+MOSAIC_PERSON_FOOT_OFFSET);
  ctx.strokeStyle='#07111d';ctx.lineWidth=5;
  ctx.fillStyle=fill;
  ctx.beginPath();ctx.arc(0,0,26,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='bold 27px system-ui';ctx.fillStyle='#061320';ctx.fillText(label,0,-1);
  ctx.restore();
}
function renderPath() {
  ctx.drawImage(paper,0,0);
  stops.forEach((s,i)=>pin(s,['C','M','S','I','II','III'][i],'#9cd9f1'));
  pin(returnPoint,'R','#e7b5ff');
  pin(origin,'D','#80ffd6');
  layout.promenades.forEach(p=>pin(p,'P'+p.number,'#ffc891'));
  const crossing=target?.course;
  $('course').setAttribute('aria-pressed',String(!!crossing));
  if(!target) {
    $('route').textContent=layout.flow.fr+' · '+layout.flow.points.length+' étapes · '+obstacles.length+' obstacles fixes';
    return;
  }
  const gates=layout.flow.points;
  const start=crossing?gates[0]:origin;
  let previous=start;
  const route=[];
  for(const stop of crossing?gates.slice(1):[target]) {
    const leg=planMosaicPath(previous,stop,room,obstacles);
    if(!leg.length) {
      $('route').textContent=target.title+' · aucun passage';
      return;
    }
    route.push(...leg);
    previous=leg.at(-1);
  }
  ctx.save();ctx.translate(0,MOSAIC_PERSON_FOOT_OFFSET);
  ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(start.x,start.y);
  let length=0,prev=start;
  for(const p of route) {
    ctx.lineTo(p.x,p.y);
    length+=Math.hypot(p.x-prev.x,p.y-prev.y);
    prev=p;
  }
  ctx.strokeStyle='#061522';ctx.lineWidth=14;ctx.stroke();
  ctx.strokeStyle='#ffdf77';ctx.lineWidth=7;ctx.stroke();
  ctx.beginPath();ctx.arc(prev.x,prev.y,30,0,Math.PI*2);ctx.stroke();ctx.restore();
  if(crossing) gates.forEach((g,i)=>pin(g,String(i+1),'#ffdf77'));
  $('route').textContent=target.title+' · '+Math.round(length)+(crossing?' unités entre les cinq étapes':' unités depuis l’arrivée');
}

function drawPaper(){
  if(!paintLitMap(brush,room,layout))drawMosaicDistrictPlan(brush,room,layout,{showSites:true});
}

function draw(reset=false) {
  const saved=pressed('open')?{cityRelays:{[room.id]:{A:true,B:true}}}:{};
  layout=getMosaicCityLayout(room,saved);
  obstacles=[...counters,...getMosaicLayoutObstacles(layout)];
  function exportMap(groundOnly) {
    const canvas=document.createElement('canvas');
    canvas.width=room.worldW;canvas.height=room.worldH;
    drawMosaicDistrictPlan(canvas.getContext('2d'),room,layout,{groundOnly});
    const link=document.createElement('a');
    const suffix=pressed('open')?'passage-ouvert':'passage-ferme';
    link.download=room.id+'-'+(groundOnly?'sol':'decor-'+suffix)+'.png';
    link.href=canvas.toDataURL();link.click();
  }
  $('baseLayer').onclick=()=>exportMap(true);
  $('districtLayer').onclick=()=>exportMap(false);
  drawPaper();
  places=[...layout.sites.map(s=>({...s,title:s.label+' · '+s.fr})),
    ...getCityAtlas(room,{},'fr').views,...stops,returnPoint,
    ...layout.promenades.map(p=>({...p,title:'P'+p.number+' · '+p.fr})),...layout.flow.points.map((p,i)=>({...p,title:layout.flow.fr+' · '+(i+1)}))];
  $('to').replaceChildren(new Option('Tracer un chemin…',''),...places.map((p,i)=>new Option(p.title,i)));
  const index=places.findIndex(p=>p.title===target?.title);
  if(index>=0) $('to').value=String(index);
  $('studioPlace').textContent=room.universe+' · '+room.label;
  updateStudio(room,layout,reset);
  renderPath();
}
function filter() {
  const words=key($('search').value.trim()).split(/\s+/);
  filtered=worlds.filter(d=>(!pressed('custom')||getCustomCityCore(d))
    &&(!pressed('narrated')||getCityStory(d.universe))
    &&(!pressed('original')||d.original)
    &&(!$('type').value||d.place.biome===$('type').value)&&words.every(w=>d.search.includes(w)));
  $('count').textContent=filtered.length+' / '+worlds.length+' quartiers';
  $('picker').replaceChildren(new Option('Choisir un quartier',''),...filtered.map(d=>new Option(d.universe,d.id)));
  $('places').replaceChildren(...filtered.map(d=>{
    const a=document.createElement('a');
    a.href='#'+d.id;
    const b=document.createElement('b'),sub=document.createElement('span');
    b.textContent=d.universe;sub.textContent=d.label;
    a.append(b,sub);
    return a;
  }));
  $('prev').disabled=$('next').disabled=!filtered.length;
  sync();
}
function sync() {
  $('picker').value=filtered.includes(room)?room.id:'';
  [...$('places').children].forEach((a,i)=>{
    const active=filtered[i]===room;
    a.setAttribute('aria-current',String(active));
    if(active) $('places').scrollTop=Math.max(0,a.offsetTop-$('places').offsetTop-100);
  });
}
function load() {
  room=worlds.find(d=>d.id===location.hash.slice(1))||worlds.find(d=>d.universe==='Naruto');
  if(!filtered.includes(room)) {
    if(!getCityStory(room.universe)) $('narrated').setAttribute('aria-pressed','false');
    if(!room.original) $('original').setAttribute('aria-pressed','false');
    if(!getCustomCityCore(room)) $('custom').setAttribute('aria-pressed','false');
    $('search').value=$('type').value='';
    filter();
  }
  target=null;
  $('open').setAttribute('aria-pressed','false');
  $('open').textContent='Ouvrir le raccourci';
  $('escale').href=routeLink('index',{world:room.universe},'#escale');
  $('world').textContent=room.universe;
  $('terrains').href='terrains.html?world='+encodeURIComponent(room.universe);
  $('practice').href='interieurs.html?world='+encodeURIComponent(room.universe);
  $('depths').href=$('practice').getAttribute('href')+'&depths=1';
  $('sanctum').href=$('practice').getAttribute('href')+'&sanctum=1';
  $('guardian').href=$('practice').getAttribute('href')+'&counter=1';
  $('surface').textContent=types[room.place.biome]+(getCustomCityCore(room)?' · Centre sur mesure':'');
  $('name').textContent=room.label;
  $('note').textContent=room.place.mood;
  const story=getCityStory(room.universe);
  $('story').open=false;
  $('story').hidden=!story;
  $('storyTitle').textContent=story?'Récit du panorama · '+getCityAtlas(room,{}).views[0].title:'';
  $('storyFr').textContent=story?.fr||'';
  $('storyEn').textContent=story?.en||'';
  document.documentElement.style.setProperty('--tone',localMapInk(room).accent);
  sync();draw(true);
  if(pressed('zoom')) centre();
}
function centre(point=origin) {
  const box=$('field');
  box.scrollTop=point.y-box.clientHeight/2;
  box.scrollLeft=point.x-box.clientWidth/2;
}
for(const [id,label] of Object.entries(types).sort((a,b)=>a[1].localeCompare(b[1],'fr'))) $('type').add(new Option(label,id));
$('search').oninput=filter;
$('search').onkeydown=e=>{if(e.key==='Enter'&&filtered.length)location.hash=filtered[0].id;};
$('type').onchange=filter;
for(const id of ['custom','original','narrated']) $(id).onclick=()=>{
  $(id).setAttribute('aria-pressed',String(!pressed(id)));
  filter();
  if(filtered.length && !filtered.includes(room)) location.hash=filtered[0].id;
};
$('picker').onchange=e=>{if(e.target.value)location.hash=e.target.value;};
for(const [id,delta] of [['prev',-1],['next',1]]) $(id).onclick=()=>{
  const i=filtered.indexOf(room);
  location.hash=filtered[(i===-1?0:i+delta+filtered.length)%filtered.length].id;
};
$('to').onchange=e=>{target=places[e.target.value];renderPath();};
$('toStory').onclick=()=>{
  const index=places.findIndex(p=>p.type==='vista'&&p.id==='horizon');
  if(index<0)return;
  target=places[index];
  $('to').value=String(index);
  renderPath();
  if(pressed('zoom')) centre(target);
  $('field').scrollIntoView({block:'center'});
};
$('course').onclick=()=>{
  target=target?.course?null:{course:true,title:layout.flow.fr};
  $('to').value='';
  renderPath();
};
$('open').onclick=()=>{
  $('open').setAttribute('aria-pressed',String(!pressed('open')));
  $('open').textContent=pressed('open')?'Fermer le raccourci':'Ouvrir le raccourci';
  draw();
};
$('zoom').onclick=()=>{
  const large=$('field').classList.toggle('zoomed');
  $('zoom').setAttribute('aria-pressed',String(large));
  $('zoom').textContent=large?'Vue entière':'Agrandir';
  if(large) centre();
};
$('locate').onclick=()=>{
  const item=layout.landmarks.find(p=>p.id===$('element').value);
  if(!item) return;
  if(!pressed('zoom')) $('zoom').click();
  renderPath();
  const {x,y,w,h}=item;
  ctx.save();
  ctx.translate(x,y+MOSAIC_PERSON_FOOT_OFFSET);
  for(const [color,width] of [['#061522',6],['#ffdf77',3]]) {
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.strokeRect(-w/2,-h/2,w,h);
  }
  ctx.restore();
  $('field').scrollIntoView({block:'center'});
  centre({x,y:y-48});
  $('zoom').focus({preventScroll:true});
};
plan.onclick=e=>{
  const r=plan.getBoundingClientRect();
  const x=(e.clientX-r.left)*plan.width/r.width, y=(e.clientY-r.top)*plan.height/r.height-MOSAIC_PERSON_FOOT_OFFSET;
  const index=places.findIndex(p=>Math.hypot(x-p.x,y-p.y)<32);
  target=places[index]||{x,y,title:'Point choisi'};
  $('to').value=index===-1?'':String(index);
  renderPath();
};
$('jump').onclick=e=>{e.preventDefault();$('studio').focus();$('studio').scrollIntoView();};
$('back').onclick=()=>{$('field').scrollIntoView();$('jump').focus({preventScroll:true});};
setupStreetLight(()=>{drawPaper();renderPath();},()=>({room,layout}));
window.onhashchange=load;
filter();load();
