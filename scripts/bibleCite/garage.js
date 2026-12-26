import { kartFitLabels } from '../../src/game/kart/kartWorkshop.js';
import { buildKartMesh } from '../../src/game/kart/kartModel.js';
import { rasterKartMesh } from '../../src/game/kart/kartProjection.js';

const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const models=JSON.parse($('models').textContent);
const names=[...new Set(models.map(m=>m.universe))].sort((a,b)=>a.localeCompare(b,'fr'));
const key=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const search=models.map(m=>key([m.name,m.universe,m.heroId,m.kartName.fr,m.kartName.en,
  ...kartFitLabels(m.vehicleIdentity.fit,'fr'),...kartFitLabels(m.vehicleIdentity.fit,'en')].join(' ')));
let en=query.get('lang')==='en',angle=1;
const t=(fr,english)=>en?english:fr;
const cards=[];
function rotate(i){
  angle=(i+8)%8;
  $('angles').value=String(angle);
  for(const card of cards){
    const hero=card.node.querySelector('.stage canvas');
    hero.getContext('2d').clearRect(0,0,128,128);
    hero.getContext('2d').drawImage(card.sheet,128*angle,0,128,128,0,0,128,128);
    card.node.querySelectorAll('.views button').forEach((b,j)=>b.setAttribute('aria-pressed',j===angle));
    card.node.querySelector('.stage span').textContent=card.letter+' / 0'+(angle+1);
  }
}
function refresh(card){
  const m=models[card.choice.value];
  if(!m)return;
  const name=m.kartName[t('fr','en')],fit=m.vehicleIdentity.fit;
  const mesh=buildKartMesh(m),ctx=card.sheet.getContext('2d');
  card.node.style.setProperty('--tone',m.accent);
  card.node.querySelector('h2').textContent=name;
  card.node.querySelector('small').textContent=m.universe;
  card.node.querySelector('strong').textContent=fit&&!fit.edition?t('Assemblage Nexus','Nexus assembly'):
    fit?t('Édition arrière','Tail edition'):t('Modèle historique','Original model');
  const parts=kartFitLabels(fit,t('fr','en'));
  card.node.querySelector('p').textContent=[m.vehicleIdentity.model,m.vehicleIdentity.variant,...parts].filter(Boolean).join(' · ');
  const link=card.node.querySelector('a');
  link.href='terrains.html?world='+encodeURIComponent(m.universe)+(en?'&lang=en':'');
  link.textContent=t('Voir le circuit →','View circuit →');
  card.node.querySelector('.png').textContent=t('Planche PNG ↓','PNG sheet ↓');
  const hero=card.node.querySelector('.stage canvas');
  hero.setAttribute('aria-label',name);
  hero.getContext('2d').clearRect(0,0,128,128);
  const views=card.node.querySelector('.views');
  views.replaceChildren();
  for(let i=0;i<8;i++){
    const image=new ImageData(rasterKartMesh(mesh,i),128,128);
    ctx.putImageData(image,i*128,0);
    const button=document.createElement('button'),c=document.createElement('canvas');
    c.width=c.height=128;
    c.getContext('2d').putImageData(image,0,0);
    button.append(c);
    button.onclick=()=>rotate(i);
    button.setAttribute('aria-label',card.letter+' · '+$('angles').options[i].text);
    views.append(button);
  }
}
function populate(){
  const words=key($('query').value).split(/\s+/);
  const pool=models.map((m,i)=>i).filter(i=>(!$('world').value||$('world').value===models[i].universe) && words.every(w=>search[i].includes(w)));
  $('count').textContent=pool.length+' / '+models.length+t(' pilotes',' drivers');
  $('bay').hidden=!pool.length;
  $('none').hidden=!!pool.length;
  for(const [j,card] of cards.entries()){
    const current=card.choice.value;
    let idx=current!=='' && pool.includes(Number(current))?Number(current):pool[j]??pool[0];
    if(j===1 && pool.length>1 && String(idx)===cards[0].choice.value)idx=pool.find(i=>i!==idx);
    card.choice.setAttribute('aria-label',t('Pilote ','Driver ')+card.letter);
    card.choice.replaceChildren(...pool.map(i=>new Option(models[i].name+' · '+models[i].universe,i,false,i===idx)));
    card.node.hidden=pool.length===1 && j===1;
    refresh(card);
  }
  rotate(angle);
}
for(const letter of ['A','B']){
  const node=$('card').content.firstElementChild.cloneNode(true),choice=node.querySelector('select');
  const sheet=document.createElement('canvas');
  sheet.width=1024;sheet.height=128;
  const card={node,choice,sheet,letter};
  cards.push(card);$('bay').append(node);
  choice.onchange=()=>{refresh(card);rotate(angle);};
  node.querySelector('.png').onclick=()=>{
    const a=document.createElement('a');
    a.href=sheet.toDataURL();a.download=models[choice.value].heroId+'-kart.png';a.click();
  };
}
function translate(){
  document.documentElement.lang=en?'en':'fr';
  const recent=$('world').options.length?$('world').value:query.get('world');
  $('world').replaceChildren(new Option(t('Tous les univers','All worlds'),''),...names.map(n=>new Option(n,n,false,n===recent)));
  $('angles').replaceChildren(...[
    ['Arrière','Rear'],['Arrière droit','Rear right'],['Droite','Right'],['Avant droit','Front right'],
    ['Avant','Front'],['Avant gauche','Front left'],['Gauche','Left'],['Arrière gauche','Rear left']
  ].map(([fr,english],i)=>new Option(t(fr,english),i)));
  $('lang').textContent=t('English','Français');
  $('angles').setAttribute('aria-label',t('Orientation','Orientation'));
  $('prev').setAttribute('aria-label',t('Tourner à gauche','Rotate left'));
  $('next').setAttribute('aria-label',t('Tourner à droite','Rotate right'));
  $('what').textContent=t('Pilote, kart ou pièce','Driver, kart or part');
  $('where').textContent=t('Univers','World');
  $('title').textContent=t('Garage du Nexus','Nexus garage');
  $('none').textContent=t('Aucun kart dans cette sélection.','No karts match this filter.');
  $('note').textContent=t('Projection du modèle de jeu · Huit vues synchronisées · PNG transparent de 1 024 × 128 sans pilote.',
    'In-game mesh projection · Eight synchronised views · Transparent 1,024 × 128 PNG without driver.');
  populate();
}
$('lang').onclick=()=>{en=!en;translate();};
$('query').oninput=populate;$('world').onchange=populate;
$('angles').onchange=()=>rotate(+$('angles').value);
$('prev').onclick=()=>rotate(angle-1);$('next').onclick=()=>rotate(angle+1);
translate();
