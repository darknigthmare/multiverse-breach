'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const fmt = n => Number(n.toFixed(3)).toLocaleString('fr-FR', { maximumFractionDigits: 3 });
const sec = ms => fmt(ms / 1000) + ' s';
const xy = p => '(' + fmt(p.x) + ' · ' + fmt(p.y) + ')';
const searchKey = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const { W, H, pool, missions, free, templates, labels, variants, intensities } = JSON.parse($('data').textContent);
const rows = [
  ...missions.map(m => ({...m, hash:'niveau-' + m.id})),
  ...free.map((w, i) => ({world:i, group:'Libre', name:w.name, hash:'libre-' + w.name, configs:w.configs, art:w.art})),
  ...templates.map(t => ({...t, group:'Gabarit', hash:'gabarit-' + t.id}))
];
const labelOf = m => m.group + (m.group === 'Libre' ? ' · 42 réglages' : ' · ' + m.id);
const list = a => a.map(esc).join(' · ');
const options = a => a.map((s,i) => '<option value="'+i+'">'+esc(s)+'</option>').join('');
for (const m of rows) {
  const w = free[m.world], a = pool[m.art];
  const c = pool[(m.config || m.configs[2])[0]];
  m.origin = w ? w.dlc ? 'DLC' : 'Socle' : 'Technique';
  m.type = c.trial == null ? 'Arène' : 'Épreuve';
  const local = pool[(m.config || m.configs[2])[2]];
  m.key = searchKey([local?.title,...(local?.names||[]),m.id,m.name,m.code,m.en,m.site,m.group,w?.name,m.allies,a?.reference,a?.scene,w?.place,c.name,c.id,pool[c.trial]?.type].join(' '));
}
$('group').insertAdjacentHTML('beforeend', [...new Set(rows.map(m => m.group))].map(g=>'<option>'+esc(g)+'</option>').join(''));
$('totals').textContent = missions.length + ' niveaux · ' + free.length + ' univers · ' + templates.length + ' gabarits';
let filtered, current, config, trial, field, realm, district, anchors, sequence, frame, activeDeck = 0, timer;
function filter() {
  const terms = searchKey($('search').value.trim()).split(/\s+/);
  filtered = rows.filter(m => ['origin','group','engine'].every(k => !$(k).value || $(k).value === m[k === 'engine' ? 'type' : k]) && terms.every(t=>m.key.includes(t)));
  $('index').innerHTML = filtered.map((m,i) => '<a href="#'+encodeURIComponent(m.hash)+'" data-row="'+i+'"><small>'+esc(labelOf(m))+'</small>'+esc(m.name)+'</a>').join('') || 'Aucun résultat. Essayez un autre titre ou numéro.';
  $('count').textContent = filtered.length + ' fiche' + (filtered.length===1?'':'s');
  syncIndex();
}
function syncIndex() {
  $('index').querySelector('[aria-current]')?.removeAttribute('aria-current');
  const i = filtered.indexOf(current);
  const link = $('index').querySelector('[data-row="'+i+'"]');
  if (link) {
    link.setAttribute('aria-current','page');
    const d = link.getBoundingClientRect().top - $('index').getBoundingClientRect().top;
    if (d < 0 || d + link.offsetHeight > $('index').clientHeight) $('index').scrollTop += d;
  } else $('index').scrollTop=0;
  $('prev').disabled = i <= 0;
  $('next').disabled = !filtered.length || i === filtered.length - 1;
}
for (const key of ['search','group','origin','engine']) $(key).oninput = filter;
$('clear').onclick = () => { for (const key of ['search','group','origin','engine']) $(key).value=''; filter(); };
for (const dir of ['prev','next']) $(dir).onclick = () => {
  const row = filtered[filtered.indexOf(current)+(dir==='next'?1:-1)];
  if (row) location.hash = encodeURIComponent(row.hash);
};
$('search').onkeydown = e => { if (e.key==='Enter' && filtered.length) location.hash = encodeURIComponent(filtered[0].hash); };
function stop() { cancelAnimationFrame(timer); timer = null; $('play').textContent='Lire'; }
function seek(t) { $('time').value = Math.round(t); paint(); }
$('time').oninput = () => { stop(); paint(); };
$('play').onclick = () => {
  if (timer) return stop();
  const start = performance.now() - (+$('time').value >= +$('time').max ? 0 : +$('time').value);
  let painted = 0;
  function run(now) {
    if (now-painted>=50) { seek(now-start); painted=now; }
    if (now-start>=+$('time').max) { stop(); seek(+$('time').max); }
    else timer = requestAnimationFrame(run);
  }
  $('play').textContent='Pause';
  timer = requestAnimationFrame(run);
};
$('reset').onclick=()=>{stop();seek(0);};
$('zoom').onclick=()=>{
  const zoom=$('map').classList.toggle('zoom');
  $('zoom').textContent=zoom?'Réduire':'Agrandir';
  $('zoom').setAttribute('aria-pressed',zoom);
};
$('print').onclick=()=>{stop();window.print();};
document.addEventListener('click', e => {
  const deck = e.target.closest('[data-deck]'), t = e.target.closest('[data-time]');
  if (deck) { stop(); activeDeck = +deck.dataset.deck; paint(); }
  if (t) { stop(); seek(+t.dataset.time); }
});
for (const id of ['players','tasks','items','hazards','grips','direction']) $(id).onchange = paint;
function navigate() {
  stop();
  let key = '';
  try { key = decodeURIComponent(location.hash.slice(1)); } catch {}
  current = rows.find(m=>m.hash === key) || rows[0];
  if (!filtered.includes(current)) $('clear').click();
  syncIndex();
  const w = free[current.world];
  $('identity').innerHTML = '<div class="tag">'+list([labelOf(current),current.origin,current.type])+'</div><h2>'+esc(current.name)+'</h2><div class="meta">'+list([current.config ? w?.name : null,current.allies,current.code,current.en].filter(Boolean))+'</div>';
  document.title = current.name + ' · Plateformes de Mêlée';
  $('choices').hidden = !current.configs;
  $('choices').innerHTML = current.configs ? '<select id="topology" aria-label="Géométrie">'+options(labels)+'</select><select id="variant" aria-label="Variante">'+options(['Narrative','Compétitive'])+'</select><select id="power" aria-label="Intensité demandée">'+options(['Effets coupés','Effets légers','Effets complets'])+'</select>' : '';
  if (current.configs) $('power').value = intensities.indexOf('full');
  configure();
  if (matchMedia('(max-width:820px)').matches && location.hash) $('identity').scrollIntoView();
  else scrollTo(0,0);
}
$('choices').onchange=configure;
function configure() {
  stop();
  const [ci,si,di] = current.config || current.configs[(+$('topology').value * variants.length + +$('variant').value) * intensities.length + +$('power').value];
  district = pool[di]; config = pool[ci]; trial = pool[config.trial]; realm = pool[config.realm]; field = pool[config.field];
  anchors = pool[config.anchors]; sequence = pool[si] || []; activeDeck=0;
  const dynamic = !!(district || realm || sequence.length || pool[config.maps[0]].some(p=>p.motion));
  $('time').max = Math.max(30000,district ? 4*district.period : 0,realm ? 4*realm.period : 0, (sequence.at(-1)?.[0] || 0) + 5000);
  $('timeline').hidden = !dynamic;
  $('itemsLabel').hidden = !!trial || current.items === false;
  $('hazardsLabel').hidden = !!trial;
  $('grips').parentElement.hidden = !!trial;
  $('grips').checked = false; $('items').checked = false;
  seek(0); describe();
}

const colors = { hero:'#86c9ff', enemy:'#ff8090', objective:'#ffc76a', item:'#e2a4ff', main:'#68f1da', soft:'#a1aecb' };
function draw(time, trace) {
  const { decks, effect, lane, active, focus, warning } = frame;
  const rect = (x,y,w,h,c,alpha=1,extra='') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" opacity="'+alpha+'" '+extra+'/>';
  const line = (x,y,x2,y2,c,width=1,dash='') => '<line x1="'+x+'" x2="'+x2+'" y1="'+y+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
  const text = (x,y,s,c='#7e9bb4',size=14) => '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-family="monospace" fill="'+c+'">'+esc(s)+'</text>';
  const pin = (x,y,name,color,r=0) => '<g><title>'+esc(name)+' '+xy({x,y})+'</title>'+(r?'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" fill-opacity=".09" stroke="'+color+'" stroke-dasharray="4 4"/>':'')+
    '<path d="M'+x+' '+y+' l-7 -13 7 -7 7 7Z" fill="'+color+'" stroke="#081322"/>'+text(x+8,y-9,name,color,15)+'</g>';
  let out = '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Plan coté des appuis et objectifs"><defs><pattern id="mesh" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#1b334a"/></pattern></defs>'+rect(0,0,W,H,'url(#mesh)');
  for(let x=0;x<W;x+=80) out+=text(x+5,18,x);
  for(let y=80;y<H;y+=80) out+=text(5,y-4,y);
  const edge = trial ? 24 : 20;
  for(const x of [edge,W-edge]) out+=line(x,0,x,H,'#59788f',1,'4 5');
  if($('hazards').checked && !trial) {
    for (const h of anchors.hazards) out+=rect(h.x1,h.y-20,h.x2-h.x1,40,colors.enemy,.22);
    if(effect && effect.third!=null) out+=rect(W*effect.third/3,0,W/3,H,colors.enemy,effect.warning?.12:.32);
    if(realm && ['steam','siren','janus','lighthouse','gaze'].includes(realm.rule) && (warning || active || realm.rule==='lighthouse')) {
      const radius = realm.rule==='janus'?.23:realm.rule==='gaze'?.002:.105;
      const low = realm.rule==='steam'?decks[0].y-22:0;
      out+=rect(W*(lane-radius),low,W*radius*2,H-low,realm.rule==='janus'?colors.main:colors.enemy,active?.29:.12);
    }
    if(focus) out+=rect(focus.x1,focus.y-6,focus.x2-focus.x1,12,colors.objective,.75);
  }
  if ($('tasks').checked && config.goal==='capture') out+=focus ? rect(focus.x1,focus.y-8,focus.x2-focus.x1,14,colors.objective,.5) : rect(W*.39,H*.32,W*.22,H*.26,colors.objective,.18);
  for(const p of decks) {
    const {x1,x2,y,motion:m,index:i} = p;
    const height = p.kind==='main'?18:12;
    const color = p.kind==='soft'?colors.soft:colors.main;
    const strong = i===activeDeck;
    if (m) {
      const dx=m.axis==='x'?m.range:0,dy=m.axis==='y'?m.range:0;
      out+=rect(p.baseX1-dx,p.baseY-dy-height/2,x2-x1+2*dx,height+2*dy,'none',.5,'stroke="'+color+'" stroke-dasharray="5 4"');
    }
    out+='<g data-deck="'+i+'"><title>P'+(i+1)+' · '+fmt(x2-x1)+' px</title>';
    if (p.hidden) out+=line(x1,y,x2,y,colors.enemy,2,'6 6');
    else {
      out+=trial?rect(0,y+10,W,H-y-10,color,.24):rect(x1,y-height/2,x2-x1,height,color,strong?.52:.23,'stroke="'+color+'"');
      out+=line(x1,y,x2,y,color,strong?3:1.8);
      if ($('grips').checked && !trial) for(const x of [x1-13,x2-1]) out+=rect(x,y+4,14,38,colors.item,.48);
    }
    out+=rect(x1,y-12,x2-x1,30,'transparent')+text(x1+3,y+28,'P'+(i+1),p.hidden?colors.enemy:strong?'white':color,18)+'</g>';
    if ($('tasks').checked) {
      if (field && p.kind==='main') for(const r of field.pads) out+=rect((r-.04)*W,y-4,.08*W,8,colors.objective);
      for(const [index,r] of p.marks||[]) out+=pin(x1+(x2-x1)*r,y,'M'+(index+1),colors.objective,0);
    }
  }
  if ($('tasks').checked && district) {
    for(const [i,[,x,y,half]] of district.plans[frame.layout].entries()){
      const ready=frame.lit===null || frame.lit===i;
      const color=ready?colors.objective:'#a3b6ca';
      out+=rect(x-half,y+2,2*half,6,color,ready&&!frame.wait?.95:.3);
      out+=text(x-5,y+42,'AB'[i]+(ready?frame.wait?' …':' ◆':' ×'),color,18);
    }
  }
  if ($('players').checked) for (const [name,p,color] of starts()) out+=pin(p.x,p.y,name,color);
  if ($('items').checked && current.items!==false) anchors.pickups?.forEach((p,i)=>{out+=pin(p.x,p.y,'I'+(i+1),colors.item);});
  if ($('tasks').checked) targets().forEach((p,i)=>{out+=pin(p.x,p.y,'O'+(i+1),colors.objective,p.radius);});
  if (trace) out+='<polyline points="'+trace.points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="white" stroke-width="2.4" stroke-dasharray="6 4"/>';
  $('map').innerHTML=out+'</svg>';
}
function starts() {
  const s = anchors.spawns;
  return [...s.heroes.map((p,i)=>['H'+(i+1),p,colors.hero]),...(s.enemies||[]).map((p,i)=>['E'+(i+1),p,colors.enemy]),...(s.boss?[['B',s.boss,colors.enemy]]:[])];
}
function targets() { return [...anchors.nodes,...(anchors.special||[])]; }
function paint() {
  const time = +$('time').value;
  frame = referenceFrame(pool,config,sequence,time);
  const { decks, layout, effect, focus, warning, active }=frame;
  if (district) {
    frame.lit=district.count>1 ? null : (district.first + Math.floor(time/district.period)) % 2;
    frame.wait=district.window && district.period-time%district.period>district.window;
  }
  if (!decks[activeDeck] || decks[activeDeck].hidden) activeDeck=0;
  const p=decks[activeDeck];
  const trace = $('direction').value ? jumpTrace(W,H,config,field,decks,p,+$('direction').value) : null;
  $('elapsed').textContent=sec(time);
  draw(time,trace);
  $('legend').innerHTML = [['main',trial?'Sol':'Sol ou ancre'],['soft','Traverse'],['hero','Héro·ïne'],['enemy','Adversaire ou danger'],['objective','Objectif ou effet'],['item','Objet ou prise']]
    .filter(([k])=>!trial||['main','hero','objective'].includes(k))
    .map(([k,s])=>'<span><i style="--swatch:'+colors[k]+'"></i>'+s+'</span>').join('')+
    '<p>1 040 × 460 px · origine en haut à gauche · X vers la droite · Y vers le bas · valeurs arrondies au millième</p>';
  const status = [config.name || trial.title,config.topology,
    config.intensity && ({off:'Effets désactivés',light:'Intensité légère',full:'Intensité complète'})[config.intensity],
    config.maps.length>1?'Plan '+(layout+1):'',
    district ? (frame.lit===null?'A et B':(frame.wait?'En attente · ':'Borne active · ')+'AB'[frame.lit]) + ' · '+sec(district.period-time%district.period):'',
    realm ? (warning?'Alerte locale':active?'Impulsion locale':'Cycle '+(frame.cycle+1))+(focus?' · P'+(focus.index+1):''):'',
    effect ? (effect.warning?'Annonce ':'Activation ')+effect.event.id:''].filter(Boolean);
  const lines = decks.map(d => {
    const m=d.motion;
    const move=m?m.axis.toUpperCase()+' ±'+m.range+' px · '+sec(m.periodMs)+' · φ '+fmt(m.phase||0):'—';
    const cells=[d.hidden?'Retiré':d.kind==='main'||trial?'Sol':d.kind==='anchor'?'Ancre':'Traverse',fmt(d.x1),fmt(d.x2),fmt(d.y),fmt(d.x2-d.x1),d.passThrough?'Oui':'Non',move];
    return '<tr class="'+(p===d?'selected':'')+'"><td><button data-deck="'+d.index+'" aria-pressed="'+(d===p)+'">P'+(d.index+1)+'</button></td>'+cells.map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>';
  });
  const marks=decks.flatMap(d=>(d.marks||[]).map(([index,r])=>'M'+(index+1)+' sur P'+(d.index+1)+' '+xy({x:d.x1+r*(d.x2-d.x1),y:d.y})));
  if(district) district.plans[layout].forEach(([slot,x,y,half],i)=>{
    marks.push('AB'[i]+' · '+district.names[i]+' sur P'+(slot+1)+' '+xy({x,y})+' ±'+fmt(half)+' px');
  });
  $('live').innerHTML='<section><h3>'+list(status)+'</h3><div class="scroll"><table><thead><tr><th>Appui</th><th>Fonction</th><th>X₁</th><th>X₂</th><th>Y pieds</th><th>Largeur</th><th>Descente</th><th>Course · période · rad</th></tr></thead><tbody>'+lines.join('')+'</tbody></table></div>'+
    '<p class="minor">Sélectionnez un appui puis une direction de saut. Les pointillés délimitent la course des éléments mobiles.</p>'+
    (marks.length?'<p>'+list(marks)+'</p>':'')+
    (trace?'<p><b>P'+(p.index+1)+' → '+(trace.land?'P'+(trace.land.index+1):'hors du plateau')+'</b> · '+(trace.points.length-1)+' pas'+(trace.pad?' · tremplin':'')+'. Saut simple depuis le milieu, appuis figés, direction constante, sans saisie ni rattrapage. Indication de portée uniquement.</p>':'')+'</section>';
}
const rules = {
  acid:'−6 PV à découvert. Abri sous une traverse si les pieds dépassent sa ligne de 8 px.',
  steam:'À moins de 22 px au-dessus du sol ou plus bas, −3 PV et impulsion −9 sur la bande.',
  siren:'−10 PV et impulsion −4 dans la bande.',
  gaze:'Face au miroir et debout, lenteur pendant 2,8 s.',
  janus:'Vitesse accrue pendant 2,6 s dans la demi-largeur de 239,2 px.',
  consensus:'Les traverses occupées départagent les camps par nombre de combattants. +15 de charge au camp majoritaire.',
  lighthouse:'Faisceau mobile entre 16 et 84 % de largeur pendant le cycle. En hauteur, −5 PV et impulsion −3. En bas, lenteur pendant 1,5 s en fin de cycle.',
  bargain:'P2 donne 24 de charge et 1,7 s de lenteur. P3 donne 2,5 s de vitesse. Disponible tout le cycle.',
  pages:'Impulsion verticale de 94 % du saut normal sur la page désignée.',
  pendulum:'Impulsion verticale de 82 % du saut normal sur le contrepoids désigné.',
  bells:'Vitesse accrue pendant 3 s sur la traverse désignée, disponible tout le cycle.',
  lantern:'Une traverse disparaît à chaque alternance. L’autre accélère pendant 1,8 s dès le début du cycle.',
  midnight:'Les balcons changent de hauteur et portent leurs occupants. Le bonus suit quatre cycles, +12 de charge, 3,2 s de vitesse, +24 de charge puis 3,2 s de vitesse.',
  relay:'+14 de charge au contact du relais.', reactor:'+22 de charge sur le pavillon.', sun:'+8 de charge sur la dalle désignée, disponible tout le cycle.',
  song:'Au retrait, les occupants reçoivent 15 de charge ou 2,2 s de vitesse selon la graine et le cycle.',
  bifrost:'Le tronçon désigné se retire pendant l’impulsion.', sand:'La colonne centrale se retire pendant l’impulsion.',
  torii:'La traverse désignée se retire pendant l’impulsion.', breath:'La passerelle basse se retire pendant l’impulsion.'
};
const goals = {
  elimination:'Élimination avec effectif fixe. Aucun nœud de mission.',
  protect:'Ancre de 100 PV. À moins de R + 12, chaque ennemi retire 5 PV tous les 28 pas. À moins de R + 18, chaque allié rend 3 PV tous les 90 pas hors impact.',
  capture:'Contrôle par pas de simulation, +0,18 par allié et −0,12 par adversaire dans la zone.',
  collect:'Entrer dans le rayon du fragment donne 20 de charge.',
  portals:'Chaque portail se ferme à 100. +0,7 par allié à moins de R, −0,35 par ennemi à moins de R + 8, à chaque pas.',
  tempo:'Éviter les dangers actifs. Le tempo évolue de +0,09 ou −0,22 par pas.',
  cleanse:'Purge liée aux éliminations et à la pression des dangers.',
  hunt:'Traque de la cible dominante, marquée tous les 180 pas.',
  survival:'Tenir dans la durée. +8 de charge tous les 180 pas.',
  boss:'La progression dépend des PV du boss et des vagues.', waves:'Progression par vagues successives.',
  overload:'Surcharge du boss tous les 180 pas.'
};
const material = {
  nexus:'joints de relais lumineux', coliseum:'gradins à dalles massives', cyber:'rails conducteurs', palimpsest:'strates effacées à bords lumineux',
  hive:'nervures organiques', lab:'plaques techniques étanches', arcane:'dalles à incrustations', duel:'panneaux de piste',
  horror:'revêtement érodé', jungle:'fibres et écorces', war:'tôles de passerelle', concert:'praticables de scène',
  city:'acrotères de toit', absurd:'blocs colorés', asphalt:'bitume', wood:'planches', stone:'pierre taillée',
  crater:'roche criblée', infernal:'scories', alloy:'alliage', industrial:'plaques rivetées', circuit:'circuits', organic:'membranes',
  steel:'acier brossé', concrete:'béton', hangar:'bandes de quai', alchemy:'incrustations métalliques', glass:'verre stratifié',
  dungeon:'blocs maçonnés', moss:'mousse', prison:'caillebotis', armor:'plaques imbriquées', ninja:'lattes', wetStone:'pierre humide',
  roots:'racines', sand:'grès', miniature:'relief miniature', studio:'plancher de studio'
};
const stamp = (t,s) => '<button data-time="'+t+'">'+esc(s)+'</button>';
const paragraph = s => s ? '<p>'+esc(s)+'</p>' : '';
const card = (title,html) => '<section><h3>'+esc(title)+'</h3>'+html+'</section>';
function describe() {
  const w=free[current.world], art=pool[current.art], theme=pool[config.theme], events=pool[config.events];
  const decks=pool[config.maps[0]];
  const boot=starts().map(([name,p])=>{
    const on=decks.findIndex(d=>p.x>=d.x1 && p.x<=d.x2 && p.y-3<=p.y && p.y<=d.y+5);
    const below=decks.some(d=>p.x>=d.x1&&p.x<=d.x2&&p.y<d.y);
    return esc(name+' '+xy(p))+' '+(on>=0?'· P'+(on+1):'<span class="warn">'+(below?'· en hauteur':'· sans appui dessous')+'</span>');
  });
  const notes = targets().map((p,i)=>list(['O'+(i+1),p.name||p.type,xy(p),p.radius?'R '+fmt(p.radius):'',p.gatedBy?'après '+p.gatedBy:'',p.requiresGuard?'garde requise':'',p.requiredProgress?'× '+p.requiredProgress:'',p.id].filter(Boolean)));
  const objective = trial ? trial.objective : current.id===3?'Après trois vagues, rejoindre le point de secours puis la sortie avec la personne sauvée. Le boss reste en vie.':
    current.id===10?'Trois cristaux de soin de 60 PV. Le point faible reste à 64 px au-dessus de l’ancre du boss et devient vulnérable à l’ouverture.':goals[config.goal];
  let law = paragraph(objective);
  if (trial) {
    const counts = new Map();
    for (const o of anchors.nodes) counts.set(o.kind,(counts.get(o.kind)||0)+1);
    law='<p class="minor">Consigne du récit</p>'+law+'<p><b>Repères réellement chargés</b> · '+list([...counts].map(([name,n])=>n+' × '+name))+'</p>';
    if (trial.type==='escape-evidence' && trial.forbidAttacks) {
      const high=anchors.nodes.filter(o=>o.kind==='evidence' && o.y<decks[0].y-50);
      law+=paragraph('Indices libres d’ordre. Sauter pour atteindre les repères hauts ('+high.map(o=>o.name).join(', ')+'). Rejoindre la sortie après le dernier indice.');
    }
    const mistakes = !trial.forbidAttacks || anchors.nodes.some(o=>o.requiresGuard);
    law+=paragraph(trial.type+' · '+sec(trial.timeLimitFrames*1000/60)+(mistakes?' · échec à '+trial.mistakeLimit+' erreurs.':'.')+(trial.orderedObjects?' Respecter l’ordre.':''));
    law+=paragraph(trial.type==='survive'?'Présence dans un rayon horizontal de 82 px. La zone change tous les '+trial.activeZoneIntervalFrames+' pas. Durée de '+trial.durationFrames+' pas, participation minimale de '+fmt(trial.requiredParticipationRatio*100)+' %.':
      'Ramassage, indices, étapes et extraction à 50 px en distance directe. Les étapes suivent leur ordre.'+(trial.forbidAttacks?' Actions offensives bloquées.':' Interaction légère à 76 px. Capacités orientées de portée '+(trial.type==='hit-targets'?'160, 220 ou 260':'76, 92 ou 110')+' px.'));
  } else {
    if (config.target) law+=paragraph('Jauge de terrain · '+config.target+' unités. '+(config.mission&&['survival','capture','collect','portals'].includes(config.goal)?'Objectif requis pour conclure cette mission.':'La jauge seule ne décrit pas toutes les conditions de victoire.'));
    if (config.goal==='capture') law+=paragraph(realm?'La zone suit l’appui désigné, de Y − 8 à Y + 6.'+(config.mission?' Un seul occupant compté par camp.':''):'Zone fixe de (405,6 · 147,2) à (634,4 · 266,8).');
    if(field) law+=paragraph(field.hint[0]) + paragraph('Marques M1 à M'+field.count+' à usage unique. Héros actif posé, vitesse verticale nulle, tolérance horizontale ±33,28 px et verticale ±1 px. '+
      ({crystal:'+15 de charge et trois boucliers.',memory:'+25 de charge pour les membres vivants de l’équipe. M1 en vague 2, M2 en vague 3.',line:'+15 de charge et +20 de contrôle.',lock:'+15 de charge par verrou. Les trois propositions suivent les pertes de 25, 50 et 75 % des PV du boss.'})[field.type])+
      paragraph('Tremplin sur sol principal, X '+field.pads.map(r=>fmt(r*W)).join(' et ')+' ±41,6 px. Saut vers Y ≈ '+fmt(H*(field.type==='line'?.22:.33))+' avant collision.');
  }
  const physics = paragraph('Pas de simulation de 1/60 s. Gravité +'+fmt(config.gravity)+' px/pas² ajoutée avant le déplacement. Saut '+fmt(config.jump)+' px/pas. Vitesse horizontale de base '+(trial?'2,8':'4')+' px/pas.')+
    paragraph(trial?'Pieds à Y = '+decks[0].y+', X de 24 à 1 016. Le trait visible est 10 px plus bas. Tous les repères O sont interactifs et non porteurs.':
      'Pieds de X = 20 à 1 020. Appui entre X₁ et X₂ inclus, de Y − 3 à Y + 5 avec vitesse verticale ≥ −0,2. Réception en descente dès Y − 2 si les pieds étaient au plus à Y + 5. Bas + saut traverse les appuis signalés.')+
    (!trial?paragraph('Saut aérien à 82 % et chute rapide à gravité ×1,75. En descente, la prise va de 13 px à l’extérieur à 1 px à l’intérieur, entre Y + 4 et Y + 42. À Y > 532, sortie sous réserve des récupérations et exceptions du mode.'): '');
  let details='';
  if(district) {
    const scale=config.intensity==='light'?.5:1;
    const reward={guard:'+'+28*scale+' de garde',speed:'vitesse +15 % pendant '+sec(2500*scale),recovery:'recharge réduite de '+sec(1500*scale)};
    details+=card(district.title+' · '+sec(district.period),paragraph(district.task)+
      paragraph('+'+district.charge*scale+' de spécial et '+reward[district.reward]+'. Chaque combattant peut réussir une fois par cycle. Une interruption efface son trajet en cours.')+
      '<div class="plate">'+[0,1,2,3].map(i=>stamp((i+1)*district.period-(district.window||district.period),'Cycle '+(i+1))).join('')+'</div>');
  }
  if(realm) details+=card('Cycle local · '+sec(realm.period),paragraph(realm.hint)+paragraph(rules[realm.rule])+
    paragraph('Alerte pendant 1,25 s puis impulsion pendant les 1,05 dernières secondes. Un bonus ou impact par acteur et par cycle. Les bandes de vapeur, de sirène et de phare ont un demi-écart de 109,2 px.'+(config.intensity==='light'?' Les charges, dégâts, durées des statuts et impulsions de danger sont réduits de moitié.':''))+
    '<div class="plate">'+[0,1,2,3].map(i=>stamp(i*realm.period+realm.period-1050,'Impulsion '+(i+1))).join('')+'</div>');
  if(sequence.length) {
    const scale=config.intensity==='light'?.55:1;
    details+=card('Chronologie de référence',paragraph('Temps de jeu actif, hors pause et décompte. Le scénario local utilise la graine par défaut. Une autre graine ou une synchronisation réseau peut changer cette séquence.')+
      '<div class="plate">'+sequence.map(([t,i,third,map])=>stamp(t,sec(t)+' · '+({weather:'Météo',damage:'Tiers '+(third+1),assist:'Soutien',layout:'Plan '+(map+1)})[events[i].effect])).join('')+'</div>'+
      events.map(e=>{
        const action=e.effect==='damage'?'Tiers indiqué sur toute la hauteur. '+fmt(e.damageRatio*100*scale)+' % des PV max, poussée '+fmt(e.knockback*scale)+'.':
          e.effect==='layout'?'Changer les appuis au signal. Une prise ne survit que sur le même bord à la même hauteur.':
          e.effect==='weather'?'Décor seul.':e.assistKind==='office-tempo'?'Ralentissement adverse, +'+fmt(e.heroCharge*scale)+' de charge.':
          'Accélération alliée pendant '+sec(e.heroSpeedMs)+' et perte adverse de '+fmt(e.damageRatio*scale*100)+' % des PV max.';
        return paragraph(e.id+' · annonce '+sec(e.telegraphMs)+' · action '+sec(e.activeMs)+' · délai '+sec(e.cooldownMs*(config.intensity==='light'?1.45:1))+' · '+e.maxOccurrences+' fois au plus. '+action);
      }).join(''));
  }
  if (anchors.hazards?.length) details+=card('Bandes de danger',paragraph('À partir du pas 60, impact tous les 30 pas si le reste de la division par la cadence est inférieur à 48 et si la distance verticale est inférieure à 20 px. Les bandes montrent toute l’emprise possible.')+
    anchors.hazards.map(h=>paragraph(h.id+' · X '+fmt(h.x1)+'–'+fmt(h.x2)+' · Y '+fmt(h.y)+' · cadence '+(h.cadence||120)+' pas · −'+fmt(h.damage*(config.intensity==='light'?.5:1))+' PV · poussée X ±'+(h.knockX||0)+' et Y '+(h.knockY||'≤ −3')+(h.status?' · '+h.status+' pendant 180 pas':'')+'.')).join(''));
  $('schedule').innerHTML='<div class="grid">'+card('Règle de terrain',law)+card('Appuis et limites',physics)+details+'</div>';
  const site=current.site||current.anchor||trial?.anchor||art?.reference||w?.place||art?.scene||config.name||current.name;
  const title=trial?'Production du sol':'Production des plateformes';
  const cuts=config.maps.map((map,i) => {
    const surfaces = pool[map].map((p,slot) => {
      const m=p.motion, dx=m?.axis==='x'?m.range:0, dy=m?.axis==='y'?m.range:0;
      const yValues=realm?.cycles.map(c=>c.y[slot]??p.y)||[p.y];
      const lower=Math.max(...yValues)+dy, upper=Math.min(...yValues)-dy;
      const live = realm?.cycles.some(c=>c.hidden===slot || c.activeHidden===slot);
      const half=p.kind==='main'?9:6;
      return 'P'+(slot+1)+' · '+fmt(p.x2-p.x1)+' × '+(2*half)+' px · X '+fmt(p.x1-dx)+'–'+fmt(p.x2+dx)+' · Y '+fmt(upper-half)+'–'+fmt(lower+half)+
        (live?' · prévoir état absent et préavis':'')+(p.marks?' · repère sur calque enfant':'');
    });
    return '<p><b>Plan '+(i+1)+'</b> · enveloppes des corps hors contour et halo</p><ul>'+surfaces.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';
  });
  const generated=theme?paragraph('Adapter le motif « '+material[theme.material]+' » au lieu indiqué. Le code matière est '+theme.material+'. '+(theme.platformTexture?'Texture de profil « '+theme.platformTexture+' ».':''))+
    '<div class="plate">'+[theme.accent,theme.secondary,theme.danger,theme.surface?.base,theme.surface?.shadow].filter(Boolean).map(c=>'<i style="--swatch:'+esc(c)+'"></i><code>'+esc(c)+'</code>').join('')+'</div>'+
    paragraph('Préparer une tuile sans couture pour le dessus et la tranche, sans éléments d’interface. Centrer le corps sur la ligne de collision. Sol de 18 px avec contour de 3 px, autres appuis de 12 px avec contour de 2 px. Garder les deux prises dégagées et les vides lisibles.')+
    paragraph('Livrer le fond sans surfaces jouables. Séparer les extrémités, les repères interactifs et les effets. Le moteur actuel répète un motif par rectangle et trace son contour séparément. Ne pas cuire la course, les changements de plan ou les alertes dans la texture.')+
    paragraph('Ordre de rendu déclaré, sous réserve de chargement · '+[w?.texture,w?.atlas && w.atlas+' (quart supérieur droit)', 'motif procédural du thème'].filter(Boolean).join(' → ')+'.')+
    '<details><summary>Découpe et emprises par appui</summary>'+cuts.join('')+'</details>':
    paragraph('Préparer un seul sol continu sur 1 040 px, ligne physique à '+decks[0].y+' px et bande sombre à partir de '+(decks[0].y+10)+' px. Le moteur dessine cette bande et son trait cyan. Réserver les textures du lieu au décor et garder dégagés tous les repères O, même en hauteur.');
  const brief=paragraph(current.prompt)+paragraph('Ancrage de travail · '+site)+
    paragraph(art?.anchor && art.anchor!==site?art.anchor:null)+paragraph(w?.place && w.place!==site?'Référence générale de l’univers · '+w.place+'. '+(w.motif||''):null)+
    paragraph(art?.scene && art.scene!==site?'Référence d’ambiance · '+art.scene+'. Les effets du fond ne créent aucun appui.':null)+
    (art?.blocked?'<p class="warn">Profil signalé comme bloqué à la génération. Vérifier la référence avant production.</p>':'')+
    paragraph('Vue latérale orthographique. Ces cotes décrivent la collision. Les indications graphiques restent à valider avec les références du lieu.');
  const items=anchors.pickups?.map((p,i)=>'I'+(i+1)+' '+xy(p));
  $('production').innerHTML=card('Implantation initiale',paragraph('Coordonnées des emplacements prévus avant animation. Les effectifs et les apparitions effectives dépendent de la partie.')+
    '<p>'+boot.join(' · ')+'</p>'+(notes.length?'<ul>'+notes.map(n=>'<li>'+n+'</li>').join('')+'</ul>':'')+
    (current.items===false||!items?'':paragraph('Positions possibles si les objets sont actifs · '+items.join(' · '))))+
    '<div class="grid">'+card('Lieu et références',brief)+card(title,generated)+'</div>'+
    card('Périmètre de la fiche',paragraph(current.configs?'Les 42 combinaisons par univers incluent le réglage automatique et six géométries imposées. La variante compétitive coupe les événements. Une traverse peut conserver son mouvement. Les points de départ viennent du gabarit d’origine. Le nom du premier adversaire peut infléchir la sélection automatique, ici sans adversaire nommé.':
      current.group==='Gabarit'?'Gabarit moteur isolé sans contexte de mission. Les règles scénarisées et la sélection de l’univers peuvent le modifier.':'Mission projetée avant filtrage par la sauvegarde. Les renvois pacifiques utilisent le moteur d’épreuve. Un DLC désactivé peut forcer le terrain de base.')+
      paragraph('Les schémas sont autonomes. Aucun fichier de texture, décor ou personnage n’est chargé. Les variantes partagées ne constituent pas des niveaux supplémentaires.'));
}
filter();
window.onhashchange=navigate;
navigate();
