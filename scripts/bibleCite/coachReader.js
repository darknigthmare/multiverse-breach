import { garageModels } from './coachCatalogue.js';
import { coachLayers, coachPlate, coachSignal, paintModel, fleetArchive, kartArchive } from './coachKit.js';
import { coachModel } from './coachModel.js';
import { sheet, png } from './sheets.js';
import { pilotActions } from '../../src/game/kart/kartPilotArt.js';
import { coachMaps } from '../../src/game/kart/kartCoachLight.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { rigCode, fitRig } from '../../src/game/crossingParts.js';

const $ = id=>document.getElementById(id);
const query = new URLSearchParams(location.search);
const roster = garageModels(), paints = ['color','accent','detailColor'];
const record = id=>roster.find(r=>r.car.heroId===id);
const pick = (list,key,fallback) => list.includes(query.get(key)) ? query.get(key) : fallback;
const int = (key,n) => Math.min(n,Math.max(0,Math.floor(+query.get(key) || 0)));
const initial = record(query.get('driver')) || roster.find(r=>r.car.universe===query.get('world')) || record('neris_vale');
const world = query.get('world') || initial.car.universe;
const labels = [
  ['Assemblage','Assembly'],['Coque derrière le pilote','Far body'],['Feux derrière le pilote','Far lights'],
  ['Pilote','Driver'],['Coque devant le pilote','Near body'],['Feux devant le pilote','Near lights'],
  ['Albédo','Albedo'],['Normales','Normals'],['Profondeur','Depth'],['Occlusion · rugosité · métal','Occlusion · roughness · metal'],
  ['Émission','Emission']
];
const lighting = {day:['Jour','Day',0],dusk:['Soir','Evening',.55],night:['Nuit','Night',1]};
const views = [['Dos','Rear'],['Arrière droit','Rear right'],['Droite','Right'],['Avant droit','Front right'],
  ['Face','Front'],['Avant gauche','Front left'],['Gauche','Left'],['Arrière gauche','Rear left']];
const ui = [...document.querySelectorAll('[data-en]')].map(e=>[e,e.textContent]);
const wheel = [], ctx = $('view').getContext('2d');
const fileButtons = [...$('files').querySelectorAll('button')];
let index = query.get('lang')==='en' ? 1 : 0;
let driver = initial.car.heroId, choice = pick(['home','cross'],'suit','home');
let action = int('pose',8), tick = int('angle',47), code = query.get('rig');
let layer = pick(coachLayers,'layer','all'), sky = pick(Object.keys(lighting),'sky','day');
let current, busy = false, cancelled = false, drag, pending, page = 0;
const language = () => index ? 'en':'fr';
const pair = (fr,en) => index ? en:fr;
const tenths = angle=>String(angle*7.5).replace('.',pair(',','.'))+'°';

function select(id,list,value) {
  $(id).replaceChildren(...list.map(([key,label])=>new Option(label,key)));
  $(id).value = String(value);
}

function languageMenu() {
  $('lang').value = language();
  document.documentElement.lang = language();
  document.title = pair('Carrosseries','Coachworks')+' · Multiverse Breach';
  for (const [el,fr] of ui) el.textContent = pair(fr,el.dataset.en);
  select('driver',roster.map(({car})=>[car.heroId,car.name+' · '+car.universe]),driver);
  select('suit',record(driver).suits.map((s,i)=>[i?'cross':'home',s.name[language()]]),choice);
  select('action',pilotActions.map((names,i)=>[i,names[index]]),action);
  select('light',Object.entries(lighting).map(([id,line])=>[id,line[index]]),sky);
  select('layer',coachLayers.map((name,i)=>[name,labels[i][index]]),layer);
  for (const [i,{button}] of wheel.entries()) button.setAttribute('aria-label',views[i][index]+' · '+i*45+'°');
}

function livery(restore) {
  for (const name of paints) {
    const input = restore && query.get(name);
    $(name).value = /^[0-9a-f]{6}$/i.test(input) ? '#'+input : record(driver).car[name];
  }
}

function updateLinks() {
  const params = new URLSearchParams({world,driver,suit:choice,lang:language()});
  $('home').href = 'index.html?'+params+'#escale';
  $('school').href = 'pilotage.html?'+params;
  const rig = rigCode(current.suit.rig);
  params.set('rig',rig);
  params.set('pose',action);
  const target = 'patrons.html?'+params+'&mode=kart&frame='+Math.round(tick/6)%8;
  $('patterns').href = target;
  $('rig').href = target;
  $('rig').textContent = pair('Patron ','Pattern ')+rig;
  params.set('sky',sky); params.set('angle',tick); params.set('layer',layer);
  params.set('grid',+$('grid').checked); params.set('finish',+$('finish').checked);
  params.set('size',$('size').value);
  for (const name of paints) params.set(name,$(name).value.slice(1));
  $('balcony').href = 'tournee.html?'+params;
  try { history.replaceState(null,'','?'+params); } catch { /* local file links still work */ }
}

function swatch(plan,spec) {
  const c = $('emblem').getContext('2d');
  c.clearRect(0,0,25,25); c.fillStyle = '#ffda8b';
  plan.mark.forEach((bits,y)=>{
    for (let x=0; x<5; x++) if (bits & (16>>x)) c.fillRect(x*5,y*5,5,5);
  });
  const samples = $('swatches').children;
  for (const [i,name] of paints.entries()) samples[i].style.backgroundColor=spec[name];
}

function draw(c,sample,angle,size,part) {
  const view = coachPlate(document,sample.mesh,angle,size,sample.mask,sample.night,coachMaps.includes(part));
  const signal = coachSignal(sample.action);
  paintModel(c,{...sample,direction:angle},view,part,sample.action,signal);
  if (c === ctx) {
    const lights = part === 'frontLight' || part === 'backLight';
    const empty = lights && !view.frame.light(part === 'frontLight',signal);
    $('hidden-layer').hidden = !empty;
  }
}

function rotate() {
  $('angle').value = String(tick);
  $('heading').textContent = tenths(tick);
  const nearest = Math.round(tick/6)%8;
  const name = views[nearest][index]+' · '+tenths(tick);
  $('angle').setAttribute('aria-valuetext',name);
  $('view').setAttribute('aria-label',current.spec.kartName[language()]+' · '+name+' · '+$('layer').selectedOptions[0].textContent);
  for (const [i,{button}] of wheel.entries()) button.setAttribute('aria-pressed',String(i===nearest));
  ctx.clearRect(0,0,512,512);
  draw(ctx,current,tick/6,512,layer);
  updateLinks();
}

function refresh() {
  const { car,suits } = record(driver);
  const spec = { ...car };
  for (const name of paints) spec[name] = $(name).value;
  const suit = fitRig(suits[+(choice==='cross')],code);
  const plan = coachPlan(spec), mesh = buildCoachMesh(spec);
  current = { doc:document,spec,mesh,suit,action,mask:$('finish').checked?15:0,night:lighting[sky][2] };
  $('model').textContent = spec.kartName[language()];
  $('universe').textContent = spec.name+'   /   '+spec.universe;
  $('signature').textContent = plan[language()];
  $('hardware').textContent = (index ? spec.vehicleIdentity.motifs.map(name=>name.replaceAll('-',' ')) : spec.vehicleIdentity.recognition).join(' · ');
  $('lens').textContent = [action===5 ? 'Turbo' : action===6 ? pair('Frein','Brake') : pair('Position','Running'),
    mesh.positions.length/9+' faces'].join(' · ');
  $('stage').classList.toggle('grid',$('grid').checked || layer!=='all');
  $('status').textContent = '';
  swatch(plan,spec);
  rotate();
  // Paint secondary views over consecutive frames. A new selection
  // supersedes all remaining work for the previous vehicle.
  const ticket = ++page;
  let j = 0;
  function preview() {
    if (ticket !== page) return;
    if (busy) { requestAnimationFrame(preview); return; }
    const c = wheel[j].mini.getContext('2d');
    c.clearRect(0,0,128,128);
    draw(c,current,j,128,'all');
    if (++j<8) requestAnimationFrame(preview);
  }
  requestAnimationFrame(preview);
}

function adjust(value) {
  if (busy) return;
  tick = (Math.round(value)%48+48)%48;
  if (!pending) pending = requestAnimationFrame(()=>{
    pending = 0;
    rotate();
  });
}

function install() {
  for (let i=0; i<8; i++) {
    const button = document.createElement('button'), mini = sheet(document,128,128);
    button.append(mini,i*45+'°');
    button.onclick = ()=>adjust(i*6);
    $('compass').append(button);
    wheel.push({ button,mini });
  }
  $('grid').checked = query.get('grid')==='1';
  $('finish').checked = query.get('finish')!=='0';
  $('size').value = pick(['256','384'],'size','256');
  $('lang').onchange = ()=>{ index = +($('lang').value==='en'); languageMenu(); refresh(); };
  $('driver').onchange = ()=>{
    driver = $('driver').value;
    code = null;
    livery(false);
    languageMenu();
    refresh();
  };
  $('suit').onchange = ()=>{ choice=$('suit').value; code=null; refresh(); };
  $('layer').onchange = ()=>{ layer=$('layer').value; refresh(); };
  $('action').onchange = ()=>{ action=+$('action').value; refresh(); };
  $('light').onchange = ()=>{ sky=$('light').value; refresh(); };
  $('size').onchange = updateLinks;
  $('grid').onchange = ()=>{
    $('stage').classList.toggle('grid',$('grid').checked || layer!=='all');
    updateLinks();
  };
  $('finish').onchange = refresh;
  for (const name of paints) $(name).onchange = refresh;
  $('reset').onclick = ()=>{ livery(false); refresh(); };
  $('angle').oninput = ()=>adjust(+$('angle').value);
  $('prev').onclick = ()=>adjust(tick-6);
  $('next').onclick = ()=>adjust(tick+6);
  $('view').onkeydown = event=>{
    const d = {ArrowLeft:-1, ArrowRight:1, ArrowDown:-6, ArrowUp:6}[event.key];
    if (d) { event.preventDefault(); adjust(tick+d); }
  };
  $('view').onpointerdown = event=>{
    if (busy || !event.isPrimary || event.button!==0) return;
    drag = { tick,x:event.clientX, id:event.pointerId };
    $('view').setPointerCapture(event.pointerId);
  };
  $('view').onpointermove = event=>{
    if (drag?.id === event.pointerId) adjust(drag.tick + (event.clientX-drag.x)*48/$('view').clientWidth);
  };
  $('view').onlostpointercapture = $('view').onpointercancel = ()=>{ drag = null; };
  for (const button of fileButtons) button.onclick = ()=>download(button.id);
  $('cancel').onclick = ()=>{ cancelled = true; };
  languageMenu();
  livery(true);
  refresh();
}

function lock(value) {
  busy = value;
  for (const {button} of wheel) button.disabled = value;
  for (const button of fileButtons) button.disabled = value;
  for (const key of ['settings','lang','size']) $(key).disabled = value;
  $('cancel').hidden = !value;
  $('files').setAttribute('aria-busy',String(value));
}

async function progress(n,count) {
  $('status').textContent = pair('Préparation','Preparing')+' · '+n+' / '+count;
  await new Promise(resolve=>requestAnimationFrame(resolve));
  if (cancelled) throw Error('cancelled');
}

async function download(kind) {
  if (busy) return;
  if (pending) { cancelAnimationFrame(pending); pending=0; rotate(); }
  cancelled = false;
  lock(true);
  try {
    const size = +$('size').value;
    const { spec,mesh,suit } = current;
    const stem = [spec.heroId, choice, rigCode(suit.rig), action].join('-');
    let blob, name;
    if (kind === 'still') {
      name = stem+'-'+tick+'-'+layer+'.png';
      blob = new Blob([await png($('view'))],{type:'image/png'});
    } else if (kind === 'sheet') {
      name = stem+'-'+layer+'-8.png';
      const canvas = sheet(document,size*8,size), c = canvas.getContext('2d');
      for (let d=0; d<8; d++) {
        await progress(d+1,8);
        c.save(); c.translate(d*size,0);
        draw(c,current,d,size,layer);
        c.restore();
      }
      blob = new Blob([await png(canvas)],{type:'image/png'});
    } else if (kind === 'glb') {
      name = stem+'.glb';
      blob = new Blob([coachModel(spec,mesh,coachSignal(action))],{type:'model/gltf-binary'});
    } else if (kind === 'kit') {
      name = stem+'-'+size+'.zip';
      blob = await kartArchive({...current,size},progress);
    } else {
      name = 'multiverse-breach-81-karts.zip';
      blob = await fleetArchive(roster,progress);
    }
    if (cancelled) throw Error('cancelled');
    const link = document.createElement('a');
    link.download = name;
    const href = URL.createObjectURL(blob);
    link.href = href;
    document.body.append(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(href),30000);
    $('status').textContent = name+' · '+Math.ceil(blob.size/1024)+pair(' Kio',' KiB');
  } catch (error) {
    $('status').textContent = cancelled ? pair('Export annulé.','Export cancelled.') :
      pair('Échec de l’export. Essaie une case de 256 px.','Export failed. Try a 256 px cell.');
    if (!cancelled) console.error(error);
  } finally { lock(false); }
}

install();
