import { approachPoint } from './registerArenaArt.js';
import { benchFrame } from './registerBenchArt.js';
import { craftBrief } from './craftBrief.js';
import { roomFrame,dialFrame } from './registerRoomArt.js';
import { glassPlate,registerPlan,lightFrame } from './registerArt.js';

const by=id=>document.getElementById(id);
const {summary,rows}=JSON.parse(by('data').textContent);
const query=new URLSearchParams(location.search);
const bilingual=[...document.querySelectorAll('[data-en]')].map(e=>[e,e.textContent]);
const tabs=[...document.querySelectorAll('[data-map]')];
const groups=[
  ['all','Tous','All',()=>true],
  ['origin','Univers originaux','Original worlds',r=>r.original],
  ['visitor','Autres univers','Other worlds',r=>!r.original],
  ['hunt','Envol','Flight',r=>r.lower.kind==='hunt'],
  ['beat','Résonance','Resonance',r=>r.lower.kind==='beat'],
  ['tide','Marée','Tide',r=>r.lower.kind==='tide'],
  ['four','Quatre vigies','Four posts',r=>r.walk.posts.length===4],
  ['water','Embruns ou plancton','Spray or plankton',r=>['plankton','spray'].includes(r.course.weather)],
  ['rain','Pluie','Rain',r=>r.course.weather==='rain']
];
const parts=[['all','Assemblage','All layers'],['lead','Plomb','Lead'],['panes','Verre','Panes'],['light','Éclats','Glints']];
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const catalog=new Map(rows.map(r=>[r,fold([
  r.name,r.title,r.motif,r.arena.title,r.arena.lots.map(s=>s.title),r.arena.circles.map(s=>s.call),r.lanes.title,r.lanes.incident,r.lanes.line,r.lower.title,r.upper.title,
  r.lower.labels,r.upper.labels,r.walk.title,r.walk.posts.map(p=>[p.name,p.tool]),
  r.course.place,r.course.title,r.course.bridge[4],r.course.tunnel[4],r.course.sectors.map(g=>g.title)
].flat(5).join(' '))]));
const pick=(values,key,otherwise)=>values.some(s=>s[0]===query.get(key))?query.get(key):otherwise;
let item=rows.find(r=>r.name===query.get('world'))||rows.find(r=>r.name==='Thalassa Mnémique');
let list=rows,lang=query.get('lang')==='en'?1:0;
let mode=tabs.some(b=>b.dataset.map===query.get('map'))?query.get('map'):'hall';
let groupKey=pick(groups,'filter','all'),part=pick(parts,'pane','all'),highlight=-1;
const t=(fr,en)=>lang?en:fr;
const L=pair=>pair[lang]||pair[0];
const numberText=n=>n.toLocaleString(t('fr-FR','en-GB'));
const time=steps=>(steps/60).toFixed(2).replace('.',t(',','.'))+' s';
const pad=n=>String(n).padStart(3,'0');
let scrollWorld=null,action=0;
const turn=()=>Number(by('turn').value);
const frame=()=>inRoom()?currentStep():mode==='lanterns'?action:turn();
const say=(key,s)=>{by(key).textContent=s;};
const el=(tagName,text)=>{const a=document.createElement(tagName);a.textContent=text;return a;};
const labels=(name,entries,value)=>{
  by(name).replaceChildren(...entries.map(([key,a,b])=>new Option(t(a,b),key)));
  by(name).value=value;
};
const kind=k=>L({hunt:['Envol','Flight'],beat:['Résonance','Resonance'],tide:['Marée','Tide']}[k]);
const direction=k=>L([['Gauche','Left'],['Centre','Centre'],['Droite','Right']][k+1]);
const toolName=k=>L({rain:['Pluie','Rain'],sand:['Sable','Sand'],motes:['Poussières','Motes'],
  leaves:['Feuilles','Leaves'],sparks:['Étincelles','Sparks'],confetti:['Confettis','Confetti'],
  spray:['Embruns','Spray'],plankton:['Plancton','Plankton'],snow:['Neige','Snow'],embers:['Braises','Embers']}[k]);

function metrics(){
  say('range',t('Couverture du jeu par critère','Game coverage by criterion')+'   /   '+summary.districts+t(' quartiers',' districts'));
  const all=summary.districts;
  const counts=[
    [t('Vitraux avec motif propre','Distinct glass designs'),summary.glass,all],
    [t('Plans d’intérieur distincts','Distinct indoor layouts'),summary.levels,2*all],
    [t('Portes des trois salles','Doors to the three rooms'),summary.doors,3*all],
    [t('Ordres de service possibles','Feasible stop sequences'),summary.rides,54*all],
    [t('Arrêts de navette','Shuttle stops'),summary.stops,6*all],
    [t('Repères de piste avec pupitre dans la rue','Track landmarks with street controls'),summary.marks,1588],
    [t('Secteurs de rue sur la piste','Street sectors along the track'),summary.sectors,9*all],
    [t('Arènes locales du FPS','Local FPS fields'),summary.fields,4*all],
    [t('Adresses en bord d’arène','Perimeter addresses'),summary.perimeter,14*all],
    [t('Accès à pied en FPS','FPS approaches on foot'),summary.approaches,16*all],
    [t('Tours du courrier','Courier laps'),summary.replays,all],
    [t('Plans des allumeurs avec feux placés à la main','Lamplighter charts with hand-placed signals'),summary.lightPlans,all],
    [t('Tournées des allumeurs rejouées','Lamplighter routes replayed'),summary.lightRoutes,all],
    [t('Passerelles des allumeurs','Lamplighter crossings'),summary.lightGates,3111],
    [t('Plans d’atelier distincts','Distinct workshop layouts'),summary.workshops,summary.marks],
    [t('Visites avec retour au pupitre','Tours returning to the desk'),summary.visits,summary.marks],
    [t('Vitrines reliées aux ateliers','Displays linked to workshops'),summary.displays,3*summary.marks],
    [t('Restaurations avec trajet distinct','Distinct restoration routes'),summary.restorations,summary.marks],
    [t('Établis avec point d’accès','Benches with approach tiles'),summary.benches,4*summary.marks],
    [t('Faces de socle à comparer','Base faces to compare'),summary.impressions,16*summary.marks]
  ];
  by('metrics').replaceChildren(...counts.map(([name,n,total])=>{
    const row=el('tr','');
    const pct=n===total?'100':(100*n/total).toFixed(2).replace('.',t(',','.'));
    row.append(el('td',name),el('td',numberText(n)+' / '+numberText(total)),el('td',pct+' %'));
    return row;
  }));
}
function language(){
  document.documentElement.lang=t('fr','en');
  by('lang').value=t('fr','en');
  document.title=t('Registre des quartiers','District register')+' · Multiverse Breach';
  for(const [e,fr] of bilingual)e.textContent=t(fr,e.dataset.en);
  by('prev').setAttribute('aria-label',t('Quartier précédent','Previous district'));
  by('next').setAttribute('aria-label',t('Quartier suivant','Next district'));
  labels('group',groups,groupKey);
  labels('pane',parts,part);
  say('note',t('Les cartes et les exports fonctionnent hors ligne. Garde les autres pages de la Bible dans le même dossier.',
    'Maps and exports work offline. Keep the other guide pages in the same folder.'));
  metrics();
}
function params(){
  const q=new URLSearchParams({world:item.name,lang:t('fr','en')});
  for(const key of ['driver','suit','rig'])if(query.get(key))q.set(key,query.get(key));
  return q;
}
let roomWorld=null,lot=1,visit=0,rotation=0;
const selectedRoom=()=>item.rooms[lot-1];
let glassStep=0,glassFace=0,glassSide='all';
const inRoom=()=>mode==='artisans'||mode==='rooms';
const currentStep=()=>mode==='artisans'?glassStep:visit;
const currentSetting=()=>mode==='artisans'?glassFace:rotation;
const drawing=()=>registerPlan(item,mode,highlight,frame(),lot,currentSetting(),lang);
function benchTab(room){
  const {walk,calls,benches}=room.artisans;
  function stop(n,i){
    return t('Geste ','Move ')+(n+1)+' · '+(i===4?t('Signer','Sign in'):t('Face ','Face ')+('abcd'.indexOf(walk[n])+1));
  }
  const action=i=>calls.find(q=>q[1]===i)[0];
  const sign=t('Pupitre','Console');
  points([...benches.map((b,i)=>[i+1,L(b.name),stop(action(i),i)]),['◆',sign,stop(action(4),4)]]);
}

function benchNow(){
  const room=selectedRoom(),{walk}=room.artisans;
  const s=benchFrame(room,glassStep,glassFace,highlight),p=item.walk.posts[room.post];
  const action=s.done?t('Vitrail signé','Signed window'):s.next==='E'?t('Signer','Sign in'):
    'abcd'.includes(s.next)?t('Poser la face ','Fit face ')+('abcd'.indexOf(s.next)+1):
      t(['Nord','Est','Sud','Ouest'],['North','East','South','West'])['URDL'.indexOf(s.next)];
  const url='vigies.html?'+params()+'&atelier='+lot;
  caption(L(p.name),L(s.bench.name)+'   /   '+walk.length+t(' gestes',' moves'),
    t('Touche un meuble pour rejoindre sa marque au sol. Le vitrail montre les pièces posées. Compare la grille dorée à la face bleue. Les écarts sont cerclés de rouge.',
      'Pick a bench to reach its floor mark. The window shows the fitted pieces. Compare the gold grid with the blue face. Red squares show differences.'),
    L(craftBrief[s.bench.item]),t('Restaurer à partir d’ici','Restore from here'),url+'&artisan=libre&pas='+s.n,
    t('Voir la face en 3D','Inspect the face in 3D'),url+'&artisan='+(s.index+1)+'&face='+(s.face+1));
  by('visit').value=String(glassStep);by('setting').value=String(glassFace);
  by('visit-back').disabled=!glassStep;by('visit-next').disabled=s.done;
  by('click-back').disabled=by('click-next').disabled=false;
  say('visit-count',glassStep+' / '+walk.length+' · '+action);
  say('turn-count',t('Établi ','Bench ')+(s.index+1)+' · '+(s.face+1)+' / 4');
  say('reading',L(s.bench.name)+' · '+(s.errors?s.errors+t(' écarts',' differences'):
    t('Motifs identiques','Exact match'))+' · '+Math.min(s.count,4)+t(' / 4 fragments posés',' / 4 panes fitted'));
  for(const b of by('bench-zoom').querySelectorAll('button')){
    b.setAttribute('aria-pressed',String(b.dataset.view===glassSide));
  }
  by('plate').dataset.view=glassSide;
  const svg=by('plate').firstElementChild;
  if(glassSide!=='all'){
    const box=glassSide==='glass'?[622,19,316,602]:[20,20,600,600];
    svg.setAttribute('viewBox',box.join(' '));
    svg.setAttribute('width',String(box[2]));
    svg.setAttribute('height',String(box[3]));
  }
}

function seekBench(i){
  if(!Number.isInteger(i)||i<0||i>4)return;
  highlight=i;
  glassStep=selectedRoom().artisans.calls.find(q=>q[1]===i)[0];
  Array.from(by('points').children).forEach((li,k)=>li.firstChild.setAttribute('aria-pressed',String(i===k)));
  draw();
}
for(const button of by('bench-zoom').querySelectorAll('button')){
  button.onclick=()=>{glassSide=button.dataset.view;draw();};
}

function workshops(r){
  if(roomWorld!==r.name){
    const value=(key,lo,hi)=>{
      const s=query.get(key);
      return roomWorld===null&&/^\d{1,2}$/.test(s)?Math.max(lo,Math.min(hi,Number(s))):lo;
    };
    lot=value('atelier',1,r.rooms.length);
    const first=roomWorld===null&&query.get('map')===mode;
    if(first&&mode==='artisans'){
      glassStep=value('pas',0,selectedRoom().artisans.walk.length);
      glassFace=value('face',1,4)-1;
      highlight=value('artisan',0,5)-1;
      if(highlight>=0&&!query.has('pas')){
        glassStep=selectedRoom().artisans.calls.find(q=>q[1]===highlight)[0];
      }
      glassSide=['floor','glass'].includes(query.get('side'))?query.get('side'):'all';
    }else{
      glassStep=glassFace=0;
      glassSide='all';
    }
    visit=first&&mode==='rooms'?value('step',0,selectedRoom().walk.length):0;
    rotation=value('cran',0,selectedRoom().dials.length);
    roomWorld=r.name;
  }
  by('workshop').replaceChildren(...r.rooms.map(w=>new Option(w.lot+' · '+L(r.walk.posts[w.post].name),w.lot)));
  by('workshop').value=String(lot);
  const a=selectedRoom(),p=r.walk.posts[a.post];
  const maker=mode==='artisans';
  say('visit-label',maker?t('Restauration','Restoration'):t('Visite','Tour'));
  say('setting-label',maker?t('Face du socle','Pedestal face'):t('Réglage','Dial adjustment'));
  by('click-back').setAttribute('aria-label',maker?t('Face précédente','Previous face'):t('Cran précédent','Previous notch'));
  by('click-next').setAttribute('aria-label',maker?t('Face suivante','Next face'):t('Cran suivant','Next notch'));
  by('visit').max=String(maker?a.artisans.walk.length:a.walk.length);
  by('setting').max=String(maker?3:a.dials.length);
  if(maker){benchTab(a);return;}
  const names=t(['Maquette','Vitrail','Transmission','Pupitre'],['Scale model','Stained glass','Gear train','Console']);
  caption(L(p.name),L(p.tool)+'   /   '+a.cells+t(' cases · ',' tiles · ')+a.walk.length+t(' gestes',' moves'),
    t('Le trait ambre mène à la prochaine vitrine. Les points bleus marquent le trajet parcouru. Les volets clairs signalent les paliers surélevés.',
      'The amber line leads to the next case. Blue dots mark visited tiles. Light slats denote raised landings.'),
    L(a.note),t('Marcher à partir d’ici','Walk from here'),'',
    t('Régler le pupitre','Adjust console'),'');
  points(a.calls.map(([n,i])=>[i===3?'◆':i+1,names[i],
    t('Geste ','Move ')+(n+1)+' · '+(i===3?t('Signer le carnet','Sign in'):L(a.notes[i]))]));
}
function visitNow(){
  const a=selectedRoom(),s=roomFrame(a,visit),d=dialFrame(a,rotation);
  const action=s.next==='E'?(s.target===3?t('Signer','Sign in'):t('Examiner la vitrine ','Inspect display ')+(s.target+1)):
    s.done?t('Carnet signé','Signed in'):t(['Nord','Est','Sud','Ouest'],['North','East','South','West'])['URDL'.indexOf(s.next)];
  say('visit-count',visit+' / '+a.walk.length+' · '+action);
  say('turn-count',rotation+' / '+a.dials.length+' · '+(d.shaft<0?t('Aligné','Aligned'):
    L(a.parts[d.shaft])+' '+(d.key===d.key.toUpperCase()?'↶':'↷')));
  const compass=t(['N','E','S','O'],['N','E','S','W']);
  const needles=d.current.map((n,i)=>L(a.parts[i])+' '+compass[n]+(n===d.goal[i]?' ✓':' → '+compass[d.goal[i]]));
  say('reading',needles.join('   /   '));
  by('visit').value=String(visit);
  by('setting').value=String(rotation);
  by('visit-back').disabled=!visit;by('visit-next').disabled=s.done;
  by('click-back').disabled=!rotation;by('click-next').disabled=d.shaft<0;
  const url='vigies.html?'+params()+'&atelier='+lot+(rotation?'&cran='+rotation:'');
  by('play').href=url+'&visite='+visit;
  const pin=highlight<0?3:a.calls[highlight][1];
  by('extra').href=url+(pin<3?'&vitrine='+(pin+1):'');
  say('extra',pin<3?t('Examiner en 3D','Inspect in 3D'):t('Régler le pupitre','Adjust console'));
}
function moveVisit(n){
  if(mode==='artisans')glassStep=Math.max(0,Math.min(selectedRoom().artisans.walk.length,n));
  else visit=Math.max(0,Math.min(selectedRoom().walk.length,n));
  highlight=-1;
  for(const li of by('points').children)li.firstChild.setAttribute('aria-pressed','false');
  draw();
}
function moveSetting(n){
  if(mode==='artisans')glassFace=(n+4)%4;
  else rotation=Math.max(0,Math.min(selectedRoom().dials.length,n));
  draw();
}

let fieldWorld=null,fieldMission=0,fieldGoal=1,fieldLot=1,fieldPercent=0,fieldSide='all';
const fieldData=()=>item.arena.missions[fieldMission];
const fieldDrawing=()=>registerPlan(item,'arena',fieldLot-1,fieldMission,fieldGoal,fieldPercent,lang);
function fieldSelect(n){
  if(n<1||n>14||!Number.isInteger(n))return;
  fieldLot=n;
  highlight=fieldLot-1;
  by('field-lot').value=String(n);
  for(const [i,b] of [...by('points').querySelectorAll('button')].entries())b.setAttribute('aria-pressed',String(i===highlight));
  draw();
}
function fieldTabs(row){
  const a=row.arena;
  if(fieldWorld===null){
    const read=(key,max,base)=>{
      const s=query.get(key);
      return /^\d{1,3}$/.test(s)?Math.min(max,Math.max(base,Number(s))):base;
    };
    fieldMission=Math.max(0,a.missions.findIndex(g=>g.id===query.get('mission')));
    fieldGoal=read('goal',4,1);fieldLot=read('lot',14,1);fieldPercent=read('at',100,0);
    if(['street','floor'].includes(query.get('side')))fieldSide=query.get('side');
  }
  fieldWorld=row.name;
  highlight=fieldLot-1;
  by('field-mission').replaceChildren(...a.missions.map((m,i)=>new Option(L(m.title),i)));
  by('field-mission').value=String(fieldMission);
  const names=a.circles.map((c,i)=>(i+1)+' · '+L(c.call)+'   /   '+L(c.effect));
  names.push(t('Passage A','Gate A'),t('Passage B','Gate B'));
  by('field-goal').replaceChildren(...names.map((s,i)=>new Option(s,i+1)));
  by('field-goal').value=String(fieldGoal);
  by('field-lot').replaceChildren(...a.lots.map(s=>new Option(s.camera+' · '+L(s.title),s.camera)));
  by('field-lot').value=String(fieldLot);
  caption(L(a.title),t('Choisis un numéro sur le plan de gauche pour retrouver sa maquette dans le kit 3D. Sur la droite, le trait blanc contourne les obstacles et les tremplins. Le curseur suit le trajet depuis le départ.',
      'Choose a number on the left map to find its model in the 3D kit. On the right the white line avoids cover and launch pads. The slider follows the path from the start.'),
    t('Orange pour les monuments, bleu pour les façades et vert pour les jardins. Sur le terrain, les ronds verts indiquent les effets, le rose une porte de raccourci et les chevrons les tremplins.',
      'Orange marks monuments, blue marks façades and green marks gardens. On the field, green circles mark buffs, pink marks a shortcut shutter and chevrons mark pads.'),
    t('Chaque accès part du point initial au sol. Les ennemis et le chronomètre restent dans la mission.',
      'Each walk starts at ground level at the spawn point. Enemies and the timer remain in the mission.'),
    t('Ouvrir le kit 3D','Open the 3D kit'),'extinction.html?'+params(),
    t('Rejoindre les vigies','Walk the streets'),'vigies.html?'+params());
  const types={monument:t('Repère','Landmark'),house:t('Secteur','Sector'),garden:t('Jardin','Garden')};
  points(a.lots.map(s=>[s.camera,L(s.title),types[s.kind]+' '+s.number+'   ·   R'+String(s.camera).padStart(2,'0')]));
}
function fieldRead(){
  const m=fieldData(),w=m.walks[fieldGoal-1],s=approachPoint(w,fieldPercent);
  const metres=n=>n.toFixed(2).replace('.',t(',','.'));
  const axis=n=>metres(Math.abs(n)<.005?0:n);
  const label=metres(s.travelled)+' / '+metres(w.distance)+' m    ·    X '+axis(s.x)+'    Y '+axis(s.y);
  by('field-distance').value=String(fieldPercent);
  by('field-distance').setAttribute('aria-valuetext',label);
  say('field-location',label);
  const svg=by('plate').querySelector('svg');
  const [x,width]=fieldSide==='all'?[0,960]:fieldSide==='street'?[0,565]:[565,395];
  svg.setAttribute('viewBox',x+' 0 '+width+' 640');
  svg.setAttribute('width',String(width));
  for(const b of by('field-zoom').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.side===fieldSide));
  const link='extinction.html?'+params()+'&mission='+m.id;
  by('play').href=by('field-link').href=link+'&lot='+fieldLot;
  by('field-walk').href=link+'&walk='+fieldGoal;
}
function fieldJump(n){
  fieldPercent=n;
  draw();
}
by('field-start').onclick=()=>fieldJump(0);
by('field-end').onclick=()=>fieldJump(100);
by('field-distance').oninput=e=>fieldJump(Number(e.target.value));
by('field-goal').onchange=e=>{fieldGoal=Number(e.target.value);fieldJump(0);};
by('field-lot').onchange=e=>fieldSelect(Number(e.target.value));
by('field-mission').onchange=e=>{fieldMission=Number(e.target.value);fieldJump(0);};
for(const b of by('field-zoom').querySelectorAll('button'))b.onclick=()=>{fieldSide=b.dataset.side;draw();};
by('plate').addEventListener('click',e=>{
  if(mode==='arena')fieldSelect(Number(e.target.closest('[data-address]')?.dataset.address));
  if(mode==='artisans')seekBench(Number(e.target.closest('[data-bench]')?.dataset.bench)-1);
});

function address(){
  const p=params();
  by('home').href='index.html?'+p+'#escale';
  p.set('map',mode);
  if(groupKey!=='all')p.set('filter',groupKey);
  if(part!=='all')p.set('pane',part);
  if(turn())p.set('turn',String(turn()));
  if(mode==='artisans'){
    p.set('atelier',String(lot));
    if(glassStep)p.set('pas',String(glassStep));
    if(glassFace)p.set('face',String(glassFace+1));
    if(highlight>=0)p.set('artisan',String(highlight+1));
    if(glassSide!=='all')p.set('side',glassSide);
  }
  if(mode==='rooms'){
    p.set('atelier',String(lot));
    if(visit)p.set('step',String(visit));
    if(rotation)p.set('cran',String(rotation));
  }
  if(mode==='arena'){
    p.set('mission',fieldData().id);
    p.set('lot',String(fieldLot));p.set('goal',String(fieldGoal));
    if(fieldPercent)p.set('at',String(fieldPercent));
    if(fieldSide!=='all')p.set('side',fieldSide);
  }
  if(mode==='lanterns'&&action)p.set('step',String(action));
  if(by('find').value)p.set('q',by('find').value);
  try{history.replaceState(null,'','?'+p);}catch{ /* Local links keep working. */ }
}
function draw(){
  by('plate').innerHTML=mode==='arena'?fieldDrawing():drawing();
  by('field-panel').hidden=mode!=='arena';
  if(mode==='arena')fieldRead();
  delete by('plate').dataset.view;
  by('tour').hidden=!inRoom();
  by('bench-zoom').hidden=mode!=='artisans';
  if(mode==='artisans')benchNow();
  if(mode==='rooms')visitNow();
  by('walkthrough').hidden=mode!=='lanterns';
  if(mode==='lanterns')describeStep();
  by('timeline').hidden=mode!=='hall';
  if(mode==='hall'){
    const n=item.lower.pivots.filter(([,phase])=>(turn()+phase)%6<3).length;
    say('sequence',turn()+'   ·   '+n+'/'+item.lower.pivots.length+t(' cases ouvertes',' tiles open'));
  }
  address();
}

function points(items){
  by('points').replaceChildren();
  const buttons=[];
  for(const [i,[key,title,sub]] of items.entries()){
    const button=el('button',''),row=el('li',''),titleBox=el('span',title);
    button.type='button';
    if(sub)titleBox.append(el('small',sub));
    button.append(el('b',key),titleBox);
    button.setAttribute('aria-pressed',String(i===highlight));
    button.addEventListener('click',()=>{
      if(mode==='arena'){fieldSelect(i+1);return;}
      if(mode==='artisans'){seekBench(i);return;}
      highlight=highlight===i?-1:i;
      if(mode==='rooms')visit=selectedRoom().calls[i][0];
      if(mode==='lanterns')action=item.lanterns.calls[i][0];
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===highlight)));
      draw();
    });
    row.append(button);buttons.push(button);by('points').append(row);
  }
}
function caption(title,note,key,memo,first,page,alternate,second){
  say('where',title);say('notes',note);say('key',key);say('memo',memo);
  say('play',first);by('play').href=page;
  say('extra',alternate);by('extra').href=second;
}
function house(r,floor){
  const level=floor?r.upper:r.lower;
  const advice={
    hunt:t('Intercepte les trois lucioles qui tournent autour des socles.','Intercept the three fireflies circling the plinths.'),
    beat:t('Accorde chaque socle pendant son éclair doré.','Tune each plinth during its golden flash.'),
    tide:t('Rapporte chaque goutte à la vasque avant de repartir.','Return each drop to the basin before setting off again.')
  };
  const page='interieurs.html?'+params()+'&arcades=';
  caption(L(level.title),floor?t('Accepte la commande au premier comptoir, trouve la pièce à l’établi, livre-la et redescends par H.',
    'Take an order at the first desk, find the part at the bench, deliver it and take H back downstairs.'):kind(level.kind)+' · '+advice[level.kind],
    floor?t('A, B, C indiquent où te placer devant les comptoirs. Le carré doré est le meuble. H marque l’escalier.',
      'A, B and C mark standing positions at the desks. Gold squares are furniture. H marks the stairs.'):
      t('A, B et C sont les socles. X marque le vitrail. Une ligne rose ferme le pont, des traverses dorées l’ouvrent. Les trois seuils sont au sud.',
        'A, B and C are the plinths. X marks the window. A pink line closes the bridge. Gold boards open it. The three doors are on the south side.'),
    t('Dans la rue, B rejoint la porte puis B entre. ','In the street, press B to approach, then B again to enter. ')+
      (floor?t('Une fois le vitrail allumé, utilise H.','Once the window is lit, use H.'):t('T laisse passer un tour.','T waits one turn.')),
    t('Entrée ouest','West entrance'),page+'1',t('Entrée est','East entrance'),page+'2');
  points(level.sites.map((at,i)=>['ABC'[i],L(level.labels[i]),t('Case ','Tile ')+(at%17)+' / '+Math.floor(at/17)]));
}
function lane(r){
  const s=r.lanes;
  caption(L(s.line),L(s.title)+' · '+L(s.incident),
    t('D indique le dépôt. Le tracé turquoise suit le service optimal après les deux votes. Les deux passerelles colorées marquent les ouvrages.',
      'D marks the depot. The turquoise line follows an optimal service after both votes. The two coloured crossings mark the works.'),
    s.target+t(' cases · ',' tiles · ')+s.trips+t(' services possibles',' possible routes')+'   /   D → '+s.order.map(i=>i||'D').join(' → '),
    t('Entrer dans la venelle','Enter the alley'),'interieurs.html?'+params()+'&arcades=1&venelles=1',
    t('Voir la ligne en ville','View the city route'),'cite.html?'+params()+'&line=1#'+r.id);
  points(s.stops.map(([at,name],i)=>[i||'D',L(name),i?t('Arrêt ','Stop ')+
    (s.order.indexOf(i)+1)+'   ·   '+(at%23)+' / '+Math.floor(at/23):s.works.map(L).join(' · ')]));
}
function hill(r){
  const w=r.walk;
  caption(L(w.title),w.steps+t(' cases accessibles · ',' reachable tiles · ')+w.bridges+t(' passerelles · ',' bridges · ')+
    w.posts.length+t(' vigies',' posts'),
    t('Les cases claires sont les plus hautes. Chaque rond indique la couleur du feu. Son point blanc marque la dalle d’intervention. Les losanges permettent de changer de couleur.',
      'Lighter tiles are higher. Each circle shows the beacon colour. The white dot marks where to stand. Diamonds switch colours.'),
    t('Minimum · ','Minimum · ')+w.par+t(' actions en randonnée, ',' moves on the high walk, ')+w.round+t(' en ronde.',' on the round.'),
    t('Explorer en 3D','Explore in 3D'),'vigies.html?'+params(),t('Hauts chemins','High walk'),'promenades.html?'+params());
  points(w.posts.map((p,i)=>[i+1,L(p.name),L(p.tool)+'   /   '+t('Palier ','Level ')+p.level+
    '   /   '+p.turns+t(' crans',' clicks')]));
}
function lamps(r){
  const w=r.lanterns;
  if(scrollWorld!==r.name){
    const value=query.get('step');
    action=scrollWorld===null&&/^\d{1,3}$/.test(value)?Math.min(w.walk.length,Number(value)):0;
    scrollWorld=r.name;
  }
  by('lamp-step').max=String(w.walk.length);
  caption(L(r.walk.title),w.steps+t(' cases · ',' tiles · ')+w.gates.length+t(' passages · ',' crossings · ')+
    w.walk.length+t(' actions',' moves'),
    t('Les carrés A, B et C changent la flamme. Les croix bloquent le passage. Le trait plein mène au prochain geste. Les pointillés retracent tes pas.',
      'Squares A, B and C switch the flame. Crosses block the way. The solid line leads to the next action. Dots show previous steps.'),
    t('Choisis un arrêt pour voir le geste sur le plan. Le parcours de démonstration garde tes records intacts.',
      'Choose a stop to see the action on the map. The demonstration leaves your records intact.'),
    t('Prendre la lanterne','Take the lantern'),'vigies.html?'+params()+'&lanterns=1',
    t('Ronde des vigies','Watch rounds'),'vigies.html?'+params());
  points(w.calls.map(([n,key])=>{
    const prefix=t('Action ','Move ')+n+'  /  ';
    if(key==='D')return [key,t('Portique','Gate'),prefix+t('Sceller le carnet','Seal the journal')];
    if('ABC'.includes(key))return [key,t('Levier ','Switch ')+key,prefix+
      (lightFrame(r,n).phase?t('Passer à l’ambre','Switch to amber'):t('Passer au bleu','Switch to blue'))];
    const j=Number(key)-1,p=r.walk.posts[j];
    return [key,L(p.name),prefix+L(p.tool)+' · '+(w.posts[j].phase?t('Bleu','Blue'):t('Ambre','Amber'))];
  }));
}

function describeStep(){
  const w=item.lanterns,s=lightFrame(item,action);
  const which=w.switches.indexOf(s.at);
  const length=w.walk.length;
  const tone=s.phase?t('◆ Bleu','◆ Blue'):t('● Ambre','● Amber');
  by('lamp-step').value=String(action);
  by('before-call').disabled=by('step-back').disabled=!action;
  by('after-call').disabled=by('step-forward').disabled=action===length;
  say('position',tone+'    ·    '+action+' / '+length);
  by('position').dataset.tone=String(s.phase);
  const names=t(['Nord','Est','Sud','Ouest'],['North','East','South','West']);
  const dial=n=>[0,2,4].map(bit=>'↑→↓←'[n>>bit&3]).join(' ');
  let message='';
  if(s.finish)message=t('Ronde parfaite. Retour au portique.','Perfect round. Back at the gate.');
  else if(s.inside){
    if(s.next==='E')message=t('E · Valider la vigie','E · Confirm the repair');
    else{
      const k='abcABC'.indexOf(s.next);
      message=(k<3?'':t('Maj + ','Shift + '))+(k%3+1)+(k<3?t(' · Sens horaire',' · Clockwise'):t(' · Sens inverse',' · Counterclockwise'));
    }
  }else if(s.next==='E'){
    if(which>=0)message='E · '+t('Levier ','Switch ')+'ABC'[which]+' · '+
      (s.phase?t('Passer à l’ambre','Switch to amber'):t('Passer au bleu','Switch to blue'));
    else message=s.index<w.posts.length?'E · '+L(item.walk.posts[s.index].tool):t('E · Sceller le carnet','E · Seal your journal');
  }else message=names['URDL'.indexOf(s.next)]+' · '+(s.route.length-1)+t(' pas jusqu’au prochain arrêt',' steps to next stop');
  say('lamp-action',message);
  by('compass').hidden=!s.inside;
  say('compass',s.inside?dial(s.dials)+'    /    '+t('Cible ','Goal ')+dial(s.goal):'');
}

function seekStep(n){
  action=Math.max(0,Math.min(item.lanterns.walk.length,n));
  highlight=-1;
  for(const li of by('points').children)li.firstChild.setAttribute('aria-pressed','false');
  draw();
}

function seekCall(delta){
  const w=item.lanterns,stops=[0,...w.calls.map(([n])=>n),w.walk.length];
  const next=delta>0?stops.find(n=>n>action):stops.reverse().find(n=>n<action);
  if(next!=null)seekStep(next);
}

function kart(r){
  const c=r.course;
  caption(L(c.title),toolName(c.weather)+' · '+t('Temps du courrier ','Courier time ')+time(c.courier),
    t('Le pont est jaune, le tunnel mauve. D marque le départ. Pilote à gauche sous les portes ambre, au centre sous les vertes et à droite sous les bleues.',
      'The bridge is yellow and the tunnel purple. D marks the grid. Take amber gates on the left, green in the centre and blue on the right.'),
    L(c.bridge[4])+'   /   '+L(c.tunnel[4]),t('Piloter','Drive'),'tournee.html?'+params(),
    t('École de pilotage','Driving school'),'pilotage.html?'+params());
  points(c.sectors.map((g,i)=>[i+1,L(g.title),direction(g.line)]));
}
function credits(r){
  say('provenance',r.course.place+' · '+t('Les liens de conception proviennent du dépôt. La correspondance visuelle avec le lieu de référence reste à examiner. Les plans sont des schémas des parcours jouables.',
    'Design links come from the repository. Visual correspondence to the reference location is pending review. Maps are diagrams of playable routes.'));
  const base='https://github.com/darknigthmare/multiverse-breach/blob/gameplay-continuation/src/game/';
  const extra=r.original?'originalUniversesManifest.json':'kart/kartTrackDesigns.js';
  const sources=[...new Set([base+extra,...r.sources,base+(r.newGlass?'mosaicCourtDrawings.js':'mosaicCourtGlass.js')])];
  if(mode==='arena')sources.push(base+'extinctionWard/plan.js',base+'extinctionWard/streets.js',base+'extinctionWard/footpaths.js');
  if(mode==='artisans')sources.push(base+'watch/shopFloor.js',base+'watch/craftDetails.js',base+'watch/glassPieces.js',base+'watch/glassTour.js');
  if(mode==='rooms')sources.push(base+'watch/roomPlans.js',base+'watch/roomOrders.js',base+'watch/roomTour.js',base+'watch/roomWorks.js');
  if(mode==='lanterns')sources.push(base+'watch/lanternCharts.js',base+'watch/lanternPath.js');
  by('links').replaceChildren(...sources.map((href,i)=>{
    const label=href.includes('github.com/')?href.split('/').pop():href.split('/')[2];
    const a=el('a',(i+1)+'   /   '+label);a.href=href;a.rel='noopener noreferrer';a.target='_blank';return a;
  }));
}
function paint(){
  by('world').value=item.id;
  say('district',item.name);
  say('title',L(item.title)+' · '+t('Vitrail ','Glass ')+item.motif);
  say('era',pad(list.indexOf(item)+1)+' / '+pad(list.length)+'    ·    '+
    (item.original?t('Univers original','Original world'):t('Quartier adapté','Adapted district')));
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.map===mode));
  by('mark').innerHTML=glassPlate(item,part);
  if(mode==='floor'||mode==='hall')house(item,mode==='floor');
  if(mode==='lane')lane(item);
  if(mode==='walk')hill(item);
  if(mode==='lanterns')lamps(item);
  if(mode==='kart')kart(item);
  if(inRoom())workshops(item);
  if(mode==='arena')fieldTabs(item);
  credits(item);draw();
}
function filter(){
  const word=fold(by('find').value),search=groups.find(g=>g[0]===groupKey)[3];
  list=rows.filter(r=>search(r)&&catalog.get(r).includes(word)).sort((a,b)=>a.name.localeCompare(b.name,t('fr','en')));
  by('world').replaceChildren(...list.map(r=>new Option(r.name,r.id)));
  by('prev').disabled=by('next').disabled=list.length<2;
  by('world').disabled=by('download').disabled=by('register').hidden=!list.length;
  by('empty').hidden=!!list.length;
  say('counts',list.length+' / '+rows.length);
  if(list.length){
    if(!list.includes(item)){
      item=list[0];
      highlight=-1;
    }
    paint();
  }else address();
}
function jump(n){
  if(!list.length)return;
  item=list[(list.indexOf(item)+n+list.length)%list.length];highlight=-1;paint();
}

function file(name,body,type){
  try{
    const url=window.URL.createObjectURL(new Blob([body],{type:type+';charset=utf-8'}));
    const a=document.createElement('a');
    a.download=name;a.href=url;
    document.body.append(a);a.click();a.remove();
    window.setTimeout(()=>window.URL.revokeObjectURL(url),2000);
    say('note',t('Fichier préparé · ','File ready · ')+name);
  }catch{say('note',t('Ce navigateur empêche la création du fichier.','This browser blocked the export.'));}
}
function csv(){
  const col=(s)=>{
    const x=String(s);
    return '"'+(/^[=+@\-\s]/.test(x)?"'":'')+x.replaceAll('"','""')+'"';
  };
  const labels=[
    ['Quartier','District'],['Vitrail','Glass'],['Travée','Arcade'],['Atrium','Atrium'],['Épreuve','Trial'],
    ['Étage','Upper floor'],['Venelle','Alley'],['Ligne','Shuttle'],['Distance minimale','Minimum distance'],
    ['Hauts chemins','High walk'],['Cases','Tiles'],['Ponts','Bridges'],['Vigies','Posts'],['Minimum marche','Min. walk'],
    ['Minimum ronde','Min. round'],['Circuit','Track'],['Pont','Bridge'],['Tunnel','Tunnel'],['Météo','Weather'],
    ['Temps en centièmes','Time in centiseconds'],['Cases des allumeurs','Lamplighter tiles'],
    ['Passages','Crossings'],['Bascules','Flips'],['Minimum allumeurs','Min. lamp route'],
    ['Ateliers','Workshops'],['Cases praticables en atelier','Workshop tiles'],['Vitrines','Displays'],
    ['Gestes de visite','Tour actions'],['Crans','Notches'],['Établis','Benches'],['Gestes de restauration','Restoration actions'],
    ['Arènes','Fields'],['Adresses FPS','FPS addresses'],['Accès à pied','Walks on foot'],['Vérification visuelle','Visual review'],['ID','ID']
  ];
  const payload=[labels.map(L),...list.map(r=>[
    r.name,r.motif,L(r.title),L(r.lower.title),kind(r.lower.kind),L(r.upper.title),L(r.lanes.title),
    L(r.lanes.line),r.lanes.target,L(r.walk.title),r.walk.steps,r.walk.bridges,r.walk.posts.length,r.walk.par,
    r.walk.round,L(r.course.title),L(r.course.bridge[4]),L(r.course.tunnel[4]),toolName(r.course.weather),
    Math.round(r.course.courier*100/60),r.lanterns.steps,r.lanterns.gates.length,
    r.lanterns.calls.length-r.lanterns.posts.length-1,r.lanterns.walk.length,
    r.rooms.length,r.rooms.reduce((n,w)=>n+w.cells,0),3*r.rooms.length,
    r.rooms.reduce((n,w)=>n+w.walk.length,0),r.rooms.reduce((n,w)=>n+w.dials.length,0),
    4*r.rooms.length,r.rooms.reduce((n,w)=>n+w.artisans.walk.length,0),
    r.arena.missions.length,r.arena.lots.length,r.arena.missions.reduce((n,m)=>n+m.walks.length,0),
    t('À examiner','Pending'),r.id
  ])];
  file('quartiers-'+list.length+'-'+t('fr','en')+'.csv','\ufeff'+payload.map(row=>row.map(col).join(';')).join('\r\n')+'\r\n','text/csv');
}

by('turn').value=/^[0-5]$/.test(query.get('turn'))?query.get('turn'):'0';
by('find').value=(query.get('q')||'').slice(0,160);
by('workshop').addEventListener('change',()=>{
  lot=Number(by('workshop').value);visit=rotation=glassStep=glassFace=0;highlight=-1;paint();
});
by('visit').addEventListener('input',()=>moveVisit(Number(by('visit').value)));
by('visit-back').addEventListener('click',()=>moveVisit(currentStep()-1));
by('visit-next').addEventListener('click',()=>moveVisit(currentStep()+1));
by('setting').addEventListener('input',()=>moveSetting(Number(by('setting').value)));
by('click-back').addEventListener('click',()=>moveSetting(currentSetting()-1));
by('click-next').addEventListener('click',()=>moveSetting(currentSetting()+1));
by('turn').addEventListener('input',draw);
by('lamp-step').addEventListener('input',()=>seekStep(Number(by('lamp-step').value)));
by('step-back').addEventListener('click',()=>seekStep(action-1));
by('step-forward').addEventListener('click',()=>seekStep(action+1));
by('before-call').addEventListener('click',()=>seekCall(-1));
by('after-call').addEventListener('click',()=>seekCall(1));
by('find').addEventListener('input',filter);
by('lang').addEventListener('change',()=>{lang=by('lang').value==='en'?1:0;language();filter();});
by('group').addEventListener('change',()=>{groupKey=by('group').value;filter();});
by('pane').addEventListener('change',()=>{part=by('pane').value;by('mark').innerHTML=glassPlate(item,part);address();});
by('world').addEventListener('change',()=>{item=list.find(r=>r.id===by('world').value);highlight=-1;paint();});
by('prev').addEventListener('click',()=>jump(-1));
by('next').addEventListener('click',()=>jump(1));
for(const tab of tabs)tab.addEventListener('click',()=>{mode=tab.dataset.map;highlight=-1;paint();});
by('download').addEventListener('click',csv);
by('glass').addEventListener('click',()=>file(item.id+'-vitrail-'+part+'.svg',glassPlate(item,part),'image/svg+xml'));
by('save').addEventListener('click',()=>{
  if(mode==='arena'){
    const name=[item.id,fieldData().id,'r'+fieldLot,'p'+fieldGoal,fieldPercent].join('-');
    file(name+'.svg',fieldDrawing(),'image/svg+xml');return;
  }
  const suffix=mode==='artisans'?'-'+lot+'-'+glassStep+'-'+(glassFace+1):mode==='rooms'?'-'+lot+'-'+visit+'-'+rotation:mode==='hall'||mode==='lanterns'?'-'+frame():'';
  file(item.id+'-'+mode+suffix+'.svg',drawing(),'image/svg+xml');
});
by('raw').addEventListener('click',()=>file(item.id+'.json',JSON.stringify(item,null,2)+'\n','application/json'));
language();
filter();
