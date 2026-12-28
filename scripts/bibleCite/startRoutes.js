import {getUniverseHubId} from '../../src/game/mosaicHubId.js';
import {districtHorizon,horizonWorlds} from '../../src/game/architecturalHorizons.js';
import {paintDistrictHorizon} from '../../src/game/rooftopArt.js';
import {paintCrossingSuit} from '../../src/game/crossingSuitArt.js';
import {KART_ROSTER} from '../../src/game/kart/kartRoster.js';
import {crossingSuits} from '../../src/game/crossingSuits.js';

// Maps use exact world and roster ids. No access to a player save or browser
// storage. History back and links shared with a second browser both work.
const by=id=>document.getElementById('route-'+id);
const worlds=horizonWorlds();
const pilots=KART_ROSTER.map(({heroId:id,name,universe})=>({id,name,universe,pair:crossingSuits({id,universe})}));
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const fields=worlds.map(world=>{
  const {fr,en}=districtHorizon(world);
  return norm([world,fr,en].join(' '));
});
const params=new URLSearchParams(location.search);
const first='Thalassa Mnémique';
const list=by('world'),pilot=by('driver'),suit=by('suit'),locale=by('lang');
const front=by('view'),field=by('search');
let world=worlds.includes(params.get('world'))?params.get('world'):first;
let group=worlds;
const local=()=>pilots.find(p=>p.universe===world);
let guide=pilots.find(p=>p.id===params.get('driver'))||local()||pilots[0];
const current=()=>({world,driver:guide.id,suit:suit.value,lang:locale.value});

function postcard(look,item){
  const c=front.getContext('2d');
  c.setTransform(2,0,0,2,0,0);
  c.clearRect(0,0,864,288);
  paintDistrictHorizon(c,world);
  const x=look.focus[0]>432?142:722;
  const [ink,,,lit,gold,stone]=look.palette;
  c.save();
  c.translate(x,259);
  if(x>432)c.scale(-1,1);
  function polygon(fill,...points){
    c.fillStyle=fill;c.beginPath();
    for(const [u,v] of points)c.lineTo(u,v);
    c.closePath();c.fill();
  }
  // An observation platform in front of the existing five panorama layers.
  for(const [u,v] of [[-117,-18],[-79,-34],[-28,-40],[37,-34],[86,-21],[116,-6]]){
    c.fillStyle=ink;c.fillRect(u-4,v-49,8,50);
    c.fillStyle=gold;c.fillRect(u-3,v-46,6,9);
  }
  for(const [tone,dy] of [[ink,0],[lit,-2]]){
    c.beginPath();c.moveTo(-168,-60+dy);
    c.bezierCurveTo(-85,-85+dy,-33,-116+dy,119,-53+dy);
    c.strokeStyle=tone;c.lineWidth=dy?1.7:7;c.stroke();
  }
  polygon(ink,[-162,34],[-162,-5],[-40,-43],[21,-43],[122,-5],[122,6],[38,41]);
  polygon(stone,[-162,-4],[-40,-40],[21,-40],[118,-5],[16,34],[-83,34]);
  polygon(lit,[-161,0],[-162,-4],[-18,31],[-24,32]);
  polygon(gold,[122,-5],[122,0],[47,34],[39,34]);
  c.fillStyle='#02031299';c.beginPath();c.ellipse(0,0,53,9,0,0,Math.PI*2);c.fill();
  c.scale(1.47,1.47);
  c.translate(-100,-172);
  paintCrossingSuit(c,item,0,2);
  c.restore();
  front.setAttribute('aria-label',world+' · '+look.fr+' · '+guide.name+' · '+item.name.fr);
}
function display(update=true){
  const look=districtHorizon(world);
  const item=guide.pair[Number(suit.value==='cross')];
  const query=current();
  const url=page=>page+'.html?'+new URLSearchParams(query);
  by('caption').textContent=look[locale.value];
  by('record').textContent=(worlds.indexOf(world)+1).toString().padStart(3,'0')+' / '+worlds.length;
  by('host').textContent=guide.universe+' · '+item.name[locale.value];
  by('sun').href=url('cite')+'&hour=18:30#'+getUniverseHubId(world);
  by('lanes').href=url('interieurs')+'&arcades=1&venelles=1';
  by('lookout').href=url('belvederes');
  by('heights').href=url('promenades');
  by('vigies').href=url('vigies');
  by('post').href=url('promenades')+'&traverse=1';
  by('race').href=url('pilotage');
  by('coach').href=url('carrosseries');
  by('tournee').href=url('tournee');
  by('register').href=url('progression');
  by('patterns').href=url('patrons');
  by('wardrobe').href=url('passeurs')+'#'+guide.id;
  by('pilot').href=url('passeurs')+'&pilot#'+guide.id;
  by('fps').href=url('bestiaire');
  by('glove').href=url('passeurs')+'&fps#'+guide.id;
  by('volume').href=url('gantelets');
  by('enamel').href=url('extinction')+'&maps&sky=night';
  by('card').href='terrains.html?lang='+locale.value+'#'+encodeURIComponent(world);
  by('native').hidden=!local() || guide.universe===world;
  if(local())by('native').textContent='Inviter '+local().name;
  postcard(look,item);
  if(!update)return;
  // Some browsers disallow changing the query of a file: page.
  try{
    const path=new URL(location.href);
    for(const [key,value] of Object.entries(query))path.searchParams.set(key,value);
    history.replaceState(null,'',path);
  }catch{ /* The direct activity links still carry the selection. */ }
}
function filter(save=true){
  const text=norm(field.value);
  group=worlds.filter((_,k)=>fields[k].includes(text));
  list.replaceChildren(...group.map(name=>new Option(name,name)));
  list.disabled=!group.length;
  by('next').disabled=by('prev').disabled=group.length<2;
  by('count').textContent=group.length?'Univers · '+group.length:'Aucun résultat';
  if(group.length){
    if(!group.includes(world))world=group[0];
    list.value=world;
    display(save);
  }else list.add(new Option('Essaie un autre nom',''));
}
for(const p of pilots)pilot.add(new Option(p.name,p.id));
pilot.value=guide.id;
locale.value=params.get('lang')==='en'?'en':'fr';
suit.value=params.get('suit')==='cross'?'cross':'home';
field.addEventListener('input',()=>filter());
list.addEventListener('change',()=>{world=list.value;display();});
for(const [id,direction] of [['next',1],['prev',-1]]){
  by(id).addEventListener('click',()=>{
    world=group[(list.selectedIndex+direction+group.length)%group.length];
    list.value=world;display();
  });
}
pilot.addEventListener('change',()=>{guide=pilots[pilot.selectedIndex];display();});
by('native').addEventListener('click',()=>{
  guide=local()||guide;pilot.value=guide.id;display();
});
for(const element of [suit,locale])element.addEventListener('change',()=>display());
filter(false);
