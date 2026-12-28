import { originalGloves } from './gloveCatalogue.js';
import { gloveStill,gloveStrip,gloveArchive,gloveCanvas,gloveSet,oneGlove } from './gloveKit.js';
import { png } from './sheets.js';
import { gauntletPattern } from '../../src/game/gauntlet/patterns.js';
import { worldPin } from '../../src/game/gauntlet/insignia.js';
import { gauntletModel } from '../../src/game/gauntlet/model.js';
import { gauntletLayers } from '../../src/game/gauntlet/plates.js';
import { gauntletPlates } from '../../src/game/gauntlet/lighting.js';
import { bracerStyles,bracerMotions } from '../../src/game/crossingBracerArt.js';
import { crossingParts,fitRig,rigCode } from '../../src/game/crossingParts.js';

const $=key=>document.getElementById(key);
const canvas=$('view'), ctx=canvas.getContext('2d');
const cast=originalGloves();
const query=new URLSearchParams(location.search);
const first=cast.find(o=>o.id===query.get('driver'))||cast.find(o=>o.world===query.get('world'))||
  cast.find(o=>o.id==='neris_vale');
const modes=['fps','bench','insignia'],lights=['day','dusk','night','dawn'];
const styles=Object.keys(bracerStyles),layers=[...gauntletPlates,...gauntletLayers];
const moment=['Repos','Action','Récupération','Recharge','À vide'];
const momentEn=['Idle','Attack','Recovery','Reload','Empty'];
const heads=['Impulse','Scatter','Contact','Orb','Beam','Fan','Control','Focus','Thrust','Support','Launcher','Plasma'];
const plateFR=['Éclairée','Albédo','Normales','Profondeur','Occlusion','Ombres','Rugosité','Métal','Émission',
  'Transmission','Manche','Main','Garde et sceau','Outil','Éclat','Main gauche','Insigne','Halo extérieur'];
const plateEN=['Lit','Albedo','Normals','Depth','Occlusion','Shadows','Roughness','Metalness','Emission',
  'Transmission','Sleeve','Hand','Guard and seal','Tool','Flash','Left hand','World pin','Outer glow'];
const skyFR=['Jour','Soir','Nuit','Aube'],skyEN=['Day','Dusk','Night','Dawn'];
const buttons=['still','turns','poses','glb','layers','motion','crate'];
const number=(key,max)=>Math.max(0,Math.min(max,Math.floor(+query.get(key)||0)));
const pick=(key,list,other)=>list.includes(query.get(key))?query.get(key):other;
const dye=key=>/^[0-9a-f]{6}$/i.test(query.get(key)||'')?'#'+query.get(key):null;
const clean=text=>text.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase();
const contextWorld=query.get('world')||first.world;
let member=first, filtered=cast,lang=pick('lang',['fr','en'],'fr'),guest=query.get('suit')==='cross';
let mode=pick('mode',modes,'fps'),angle=number('angle',7),phase=pick('phase',bracerMotions,'idle'),frame=number('frame',7);
let sky=pick('sky',lights,'day'),style=pick('style',styles,member.style),plate=pick('plate',layers,'lit');
let item=fitRig(member.suits[Number(guest)],query.get('rig'));
let primary=dye('ink'),secondary=dye('cloth');
let model=null,lastItem=null,playing=0,job=null,drag=null,checker=false;
const cache=new Map();
const copy=(fr,en)=>lang==='en'?en:fr;
const caption=key=>copy(plateFR,plateEN)[layers.indexOf(key)];
const hour=()=>copy(skyFR,skyEN)[lights.indexOf(sky)];
const nameOf=s=>lang==='en'?heads[styles.indexOf(s)]:bracerStyles[s];
function choose(id,options,current) {
  $(id).replaceChildren(...options.map(([value,name])=>new Option(name,String(value))));
  $(id).value=String(current);
}
function filter() {
  const needle=clean($('find').value||'');
  filtered=cast.filter(row=>clean([row.id,row.name,row.world].join(' ')).includes(needle));
  if(filtered.length&&!filtered.includes(member))return selectMember(filtered[0]);
  const list=filtered.length?filtered.map(o=>[o.id,o.name+' · '+o.world]):
    [['',copy('Aucun résultat','No match')]];
  choose('member',list,filtered.length?member.id:'');
  $('member').disabled=!filtered.length;
  $('prev').disabled=$('next').disabled=filtered.length<2;
  $('number').textContent=(filtered.indexOf(member)+1)+' / '+filtered.length;
}
function translate(){
  document.documentElement.lang=lang;
  document.title=copy('Atelier des gantelets','Gauntlet workshop')+' · Multiverse Breach';
  for(const node of document.querySelectorAll('[data-en]')){
    if(node.dataset.fr===undefined)node.dataset.fr=node.textContent;
    node.textContent=copy(node.dataset.fr,node.dataset.en);
  }
  $('find').placeholder=copy('Nom ou univers','Name or world');
  $('lang').value=lang;
  choose('phase',bracerMotions.map((key,i)=>[key,copy(moment,momentEn)[i]]),phase);
  choose('sky',lights.map((key,i)=>[key,copy(skyFR,skyEN)[i]]),sky);
  const packs=Array.from({length:9},(_,i)=>[i+1,(i+1)+' · '+cast[i*9].name+' – '+cast[i*9+8].name]);
  packs.push(['insignes',copy('Les 24 insignes','All 24 pins')]);
  choose('lot',packs,$('lot').value||1+Math.floor(cast.indexOf(member)/9));
  filter();
}
function selectMember(next) {
  member=next;
  style=member.style;
  $('lot').value=String(1+Math.floor(cast.indexOf(member)/9));
  item=member.suits[Number(guest)];
  primary=secondary=null;
  filter();
  refresh();
}
function updateLabels(){
  const personal=gauntletPattern(item), pin=worldPin(member.world);
  $('world').textContent=member.world;
  $('heading').textContent=mode==='insignia'?pin[lang]:personal[lang];
  $('pin').textContent=mode==='insignia'?copy('Garde · ','Guard · ')+personal[lang]:copy('Insigne · ','Pin · ')+pin[lang];
  $('finish').textContent=item.name[lang];
  $('host').textContent=copy('Atelier · ','Workshop · ')+item.host;
  $('code').textContent=rigCode(item.rig);
  for(const [i,row] of crossingParts.entries()){
    choose('rig'+i,row.map((label,j)=>[j,String(j+1).padStart(2,'0')+' · '+label[Number(lang==='en')]]),item.rig[i]);
  }
  $('primary').value=primary||item.accent;
  $('secondary').value=secondary||item.cloth;
  choose('style',styles.map(s=>[s,nameOf(s)+(s===member.style?copy(' · équipée',' · equipped'):'')]),style);
  $('style').disabled=mode==='insignia';
  const extra=['scatter','launcher','plasma'].includes(style);
  $('actionHint').textContent=mode==='insignia'?
    copy('La broche reprend le motif du monde d’origine.','The pin carries the emblem of the home world.'):style===member.style?
    copy('Action principale de ','Primary action of ')+member.name+'.':extra?
      copy('Forme d’une arme temporaire.','Temporary pickup form.'):
      copy('Étude de silhouette. Cette action reste indisponible en jeu pour ce porteur.',
           'Shape study. This action remains unavailable to this operator in play.');
  const available=mode==='insignia'?[...gauntletPlates,'insignia','halo']:layers;
  if(!available.includes(plate))plate='lit';
  choose('plate',available.map(s=>[s,caption(s)]),plate);
  for(const id of modes)$(id).setAttribute('aria-pressed',String(mode===id));
  $('home').setAttribute('aria-pressed',String(!guest));
  $('cross').setAttribute('aria-pressed',String(guest));
  $('checker').setAttribute('aria-pressed',String(checker));
  $('glass').classList.toggle('plain',checker);
  $('rotate').hidden=mode==='fps';
  canvas.dataset.mode=mode;
  $('hint').textContent=mode==='fps'?
    copy('Flèches gauche et droite pour changer de pose. La manche rejoint le bord du cadre.',
      'Use left and right to change frames. The sleeve meets the lower edge.'):
    copy('Glisse sur la vue ou utilise les flèches pour tourner. Espace lance ou arrête la lecture.',
      'Drag or use the arrow keys to turn. Space starts or stops playback.');
  $('scaleHint').textContent=copy(
    'Huit angles jusqu’à 640 × 560 par case. Les 40 poses utilisent des cases de 320 × 280. Les tailles ×3 et ×4 restent à leur résolution native.',
    'Eight views use up to 640 × 560 per cell. All 40 poses use 320 × 280 cells. Sizes ×3 and ×4 use their native resolution.');
  const link={driver:member.id,world:contextWorld,suit:guest?'cross':'home',lang};
  $('index').href='index.html?'+new URLSearchParams(link)+'#escale';
  $('classic').href='passeurs.html?'+new URLSearchParams(link)+'&fps#'+member.id;
}

function spec(){
  const skin=primary||secondary?{colors:{primaryColor:primary,secondaryColor:secondary}}:null;
  if(!model||lastItem!==item||model.style!==style){
    model=gauntletModel(item,style);lastItem=item;
  }
  const mask=Number($('relief').checked)+Number($('shine').checked)*2+Number($('bloom').checked)*8;
  return {member,item,style,model,mode,angle,sky,phase,frame,plate,mask,smooth:$('aa').checked,skin,
    scale:Number($('size').value)||1};
}
function stageURL(){
  const data=spec();
  const params=new URLSearchParams({driver:member.id,world:contextWorld,suit:guest?'cross':'home',
    rig:rigCode(item.rig),lang,mode,style,sky,phase,frame,angle,plate,scale:data.scale,fx:data.mask,
    aa:Number(data.smooth),checker:Number(checker)});
  if(primary)params.set('ink',primary.slice(1));
  if(secondary)params.set('cloth',secondary.slice(1));
  const outfit=new URLSearchParams({driver:member.id,world:contextWorld,suit:guest?'cross':'home',
    rig:rigCode(item.rig),lang,mode:'fps',sky,pose:bracerMotions.indexOf(phase),frame});
  for(const key of ['ink','cloth'])if(params.has(key))outfit.set(key,params.get(key));
  $('patterns').href='patrons.html?'+outfit;
  $('share').href='gantelets.html?'+params;
  if(!playing)try{history.replaceState(null,'','?'+params);}catch{ /* Local file URL is still available on the link. */ }
}
function draw(){
  const id=frame+':'+angle;
  let stored=cache.get(id);
  if(!stored){
    const data=gloveStill(spec(),{scale:2});
    const pixels=ctx.createImageData(data.width,data.height);
    pixels.data.set(data.pixels);
    stored={pixels,empty:!data.pixels.some((v,i)=>i%4===3&&v>0)};
    if(cache.size>=8)cache.delete(cache.keys().next().value);
    cache.set(id,stored);
  }
  ctx.putImageData(stored.pixels,0,0);
  $('empty').hidden=!stored.empty;
  $('tag').textContent=String(frame+1).padStart(2,'0')+' / 08';
  $('tagSky').textContent=hour().toUpperCase();
  $('angle').textContent=String(angle*45).padStart(3,'0')+'°';
  canvas.setAttribute('aria-label',[member.name,$('heading').textContent,caption(plate),
    copy(moment,momentEn)[bracerMotions.indexOf(phase)],frame+1].join(' · '));
  for(let i=0;i<8;i++)$('f'+i).setAttribute('aria-pressed',String(i===frame));
  stageURL();
  availability();
}
function availability(){
  for(const key of buttons)$(key).disabled=Boolean(job)||(key==='turns'&&mode==='fps')||(key==='still'&&!$('empty').hidden);
  $('play').disabled=Boolean(job);
  $('play').textContent=playing?'Pause':copy('Lire','Play');
  $('play').setAttribute('aria-pressed',String(Boolean(playing)));
  $('cancel').hidden=!job;
}
function stop(){
  if(playing)clearInterval(playing);
  playing=0;
}
function refresh(){
  stop();
  if(job)job.cancelled=true;
  else $('status').textContent='';
  cache.clear();
  updateLabels();
  draw();
}
function turn(step){
  if(mode==='fps')frame=(frame+step+8)%8;
  else angle=(angle+step+8)%8;
  if(job)job.cancelled=true;
  stop();draw();
}
function play(){
  if(job)return;
  if(playing){stop();stageURL();}
  else playing=setInterval(()=>{frame=(frame+1)%8;draw();},160);
  availability();
}

function controls(){
  $('find').oninput=filter;
  $('member').onchange=()=>{
    const chosen=cast.find(o=>o.id===$('member').value);
    if(chosen)selectMember(chosen);
  };
  for(const [id,n] of [['prev',-1],['next',1]]){
    $(id).onclick=()=>{if(filtered.length)selectMember(filtered[(filtered.indexOf(member)+n+filtered.length)%filtered.length]);};
  }
  $('lang').onchange=()=>{lang=$('lang').value;translate();refresh();};
  for(const key of modes)$(key).onclick=()=>{mode=key;refresh();};
  for(const id of ['home','cross']){
    $(id).onclick=()=>{
      if(guest===(id==='cross'))return;
      guest=!guest;
      item=member.suits[Number(guest)];
      primary=secondary=null;
      refresh();
    };
  }
  $('phase').onchange=()=>{phase=$('phase').value;refresh();};
  $('sky').onchange=()=>{sky=$('sky').value;refresh();};
  $('style').onchange=()=>{style=$('style').value;refresh();};
  $('plate').onchange=()=>{plate=$('plate').value;refresh();};
  for(let i=0;i<3;i++)$('rig'+i).onchange=()=>{
    const rig=[0,1,2].map(n=>Number($('rig'+n).value));
    item=fitRig(member.suits[Number(guest)],rigCode(rig));refresh();
  };
  $('primary').onchange=()=>{primary=$('primary').value;refresh();};
  $('secondary').onchange=()=>{secondary=$('secondary').value;refresh();};
  $('reset').onclick=()=>{
    primary=secondary=null;
    style=member.style;
    item=member.suits[Number(guest)];
    refresh();
  };
  $('checker').onclick=()=>{
    checker=!checker;
    $('glass').classList.toggle('plain',checker);
    $('checker').setAttribute('aria-pressed',String(checker));
    stageURL();
  };
  for(const key of ['aa','relief','shine','bloom'])$(key).onchange=refresh;
  $('size').onchange=()=>{if(job)job.cancelled=true;stageURL();};
  $('lot').onchange=()=>{if(job?.lot)job.cancelled=true;};
  for(let i=0;i<8;i++)$('f'+i).onclick=()=>{if(job)job.cancelled=true;stop();frame=i;draw();};
  $('play').onclick=play;
  $('left').onclick=()=>turn(-1);
  $('right').onclick=()=>turn(1);
  canvas.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}
    if(e.key===' '&&!e.repeat){e.preventDefault();play();}
  };
  canvas.onpointerdown=e=>{
    if(e.button!==0||drag||mode==='fps')return;
    drag={id:e.pointerId,x:e.clientX};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)>Math.max(28,canvas.clientWidth/11)){
      drag.x=e.clientX;
      turn(dx>0?1:-1);
    }
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;};
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){stop();availability();drag=null;}
  });
  window.addEventListener('pagehide',()=>{
    stop();drag=null;if(job)job.cancelled=true;cache.clear();availability();
  });
  for(const key of buttons)$(key).onclick=()=>download(key);
  $('cancel').onclick=()=>{if(job)job.cancelled=true;};
}

async function download(key) {
  if(job)return;
  stop();stageURL();
  const ticket={cancelled:false,lot:key==='crate'};
  const data=spec();
  const lot=$('lot').value==='insignes'?'insignes':Number($('lot').value);
  let name=member.id+'-'+(guest?'cross':'home')+'-'+mode+'-'+style+'-'+phase+'-'+frame+'-'+plate;
  job=ticket;
  availability();
  const pause=async(i,n)=>{
    $('status').textContent=copy('Préparation','Preparing')+' · '+i+' / '+n;
    await new Promise(resolve=>setTimeout(resolve,0));
    if(ticket.cancelled)throw Error('Cancelled');
  };
  try{
    await pause(1,1);
    let blob,ext;
    if(key==='glb'){
      blob=new Blob([await oneGlove(document,data)],{type:'model/gltf-binary'});ext='glb';
    }else if(key==='still'){
      blob=new Blob([await png(gloveCanvas(document,gloveStill(data)))],{type:'image/png'});ext='png';
    }else if(key==='turns'||key==='poses'){
      blob=new Blob([await gloveStrip(document,data,key==='turns',pause)],{type:'image/png'});ext='png';
    }else if(key==='crate'){
      name='gantelets-'+lot;
      blob=await gloveSet(document,cast,lot,pause);ext='zip';
    }else{
      blob=await gloveArchive(document,data,key==='motion',pause);ext='zip';
    }
    if(ticket.cancelled)throw Error('Cancelled');
    const href=URL.createObjectURL(blob), link=document.createElement('a');
    link.download=name+(['crate','glb'].includes(key)?'':'-'+key)+'.'+ext;
    link.href=href;
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(href),30000);
    $('status').textContent=copy('Export prêt','Ready')+' · '+link.download;
  }catch{
    $('status').textContent=ticket.cancelled?copy('Export annulé','Cancelled'):
      copy('Export impossible. Essaie une case de 320 × 280.','Export failed. Try a 320 × 280 cell.');
  }finally{job=null;availability();}
}

const mask=query.has('fx')?number('fx',15):11;
$('aa').checked=query.get('aa')!=='0';
$('relief').checked=Boolean(mask&1);
$('shine').checked=Boolean(mask&2);
$('bloom').checked=Boolean(mask&8);
$('size').value=String(number('scale',4)||1);
checker=query.get('checker')==='1';
translate();controls();refresh();
