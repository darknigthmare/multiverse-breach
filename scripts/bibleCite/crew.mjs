import { QUARANTINED_CANON_SPRITES } from '../../src/game/canonicalSpriteQuarantine.js';
import { HISTORICAL_P0_SPRITE_QUARANTINES } from '../../src/game/runtimeSpriteQuarantine.js';
import { drawNexusStandIn, drawStandInPortrait, drawCrewCell, crewRows, crewGrid } from '../../src/game/nexusStandInRenderer.js';
import { nexusStandIn } from '../../src/game/nexusStandIns.js';
import { SPRITE_PALETTES } from '../../src/game/spritePalette.js';

const roster=[...HISTORICAL_P0_SPRITE_QUARANTINES,...Object.values(QUARANTINED_CANON_SPRITES)];
const suits=roster.map(nexusStandIn).filter(Boolean).sort((a,b)=>a.build.localeCompare(b.build));
const kinds={
  bastion:['Bastion','Bulwark'],crawler:['Quadrupède','Crawler'],runner:['Éclaireur','Scout'],
  drifter:['Drone','Drone'],weaver:['Tisseur','Weaver']
};
const gear={
  signal:['Antenne de piste','Trail aerial','Trois échos successifs balisent le chemin.','Three successive echoes light the path.'],
  fan:['Éventail de prismes','Prism fan','Cinq facettes captent et dispersent un rayon.','Five facets catch and scatter a beam.'],
  pistons:['Vérins jumelés','Twin pistons','Les vérins se compriment avant de pousser le bélier.','The pistons compress, then drive the ram.'],
  arc:['Lame à impulsion','Pulse blade','Un revers dessine un croissant sous la lame.','A backhand traces a crescent beneath the blade.'],
  tandem:['Lames jumelles','Twin blades','Les deux sillages se croisent en plein élan.','The two trails cross in mid-swing.'],
  moons:['Quatre satellites','Four satellites','Les satellites élargissent leur orbite autour du foyer.','The satellites widen their orbit around the focus.'],
  streamer:['Ruban solaire','Solar ribbon','La vague parcourt le ruban jusqu’à son extrémité.','A wave travels to the end of the ribbon.'],
  shell:['Carapace de plongée','Diving shell','Trois bulles de décompression remontent du gant.','Three decompression bubbles rise from the glove.'],
  stacks:['Tuyères dorsales','Back vents','Les tuyères soufflent pendant la poussée du gantelet.','The vents fire as the gauntlet thrusts forward.'],
  pincer:['Pince de récupération','Salvage claw','Les mors se referment sur un éclat de métal.','The jaws snap shut on a metal shard.'],
  vent:['Buse de fusion','Fusion nozzle','Le jet blanc repousse le châssis sur ses appuis.','The white jet rocks the chassis back on its feet.'],
  coil:['Bobine de charge','Charging coil','Une décharge bifurque entre les électrodes.','A discharge forks between the electrodes.'],
  pack:['Module de levage','Lift module','Un crochet se déroule avant le rappel du câble.','A hook unwinds before the cable reels in.'],
  radar:['Écoute aérienne','Aerial scanner','Le faisceau balaie les trois couronnes du radar.','A sweep crosses all three radar rings.'],
  sail:['Voiles latérales','Side sails','Les voiles se soulèvent dans trois courants d’air.','The sails ride three streams of air.'],
  magnets:['Pinces magnétiques','Magnetic clamps','Les pinces ramènent quatre fragments à elles.','The clamps pull in four fragments.'],
  briar:['Couronne de ronces','Briar crown','Trois aiguilles sortent du sol à la suite du bras.','Three needles rise from the ground along the arm’s path.'],
  arch:['Arceau solaire','Sun arch','Huit éclats tournent au bord du disque solaire.','Eight sparks spin around the rim of the sun disk.'],
  feathers:['Aile de nacre','Pearl wing','Trois plumes de nacre partent en éventail.','Three pearl feathers fan out.']
};
const poses=[
  ['Repos','Idle'],['Course','Run'],['Saut','Jump'],['Attaque','Attack'],['Spéciale','Special'],
  ['Garde','Guard'],['Impact','Hit'],['K.-O.','KO'],['Portrait','Portrait']
];
const layers={all:['Assemblage','Composite'],gear:['Équipement dorsal','Back gear'],body:['Corps articulé','Articulated body'],effects:['Effets','Effects']};
const get=id=>document.getElementById(id);
const {width,height,x,y,frames}=crewGrid;
const query=new URLSearchParams(location.search);
let lang=query.get('lang')==='en'?1:0;
const t=(fr,en)=>lang?en:fr;
let selected=suits.find(s=>s.gear===query.get('gear')) || suits[0];
let facing=1,frame=4,playing=false,request,last=0;
const skin=()=>SPRITE_PALETTES[get('palette').value];
let rescue=query.get('rescue')==='1';
const outfit=suit=>rescue?'nexus-sentinel-v1:'+suit.gear:null;
const state=()=>get('pose').value;
const layer=()=>get('layer').value;
const period=()=>crewRows.find(([s])=>s===state())?.[1] || 7;
const cards=suits.map((s,i)=>{
  const el=document.createElement('button');
  el.type='button';
  el.dataset.gear=s.gear;
  el.innerHTML='<small>'+String(i+1).padStart(2,'0')+' <span></span></small><canvas width="250" height="180" aria-hidden="true"></canvas><strong>'+s.name+'</strong><em></em>';
  el.onclick=()=>{
    selected=s;
    refresh();
    get('pose').focus({preventScroll:true});
    get('focus').scrollIntoView({block:'start'});
  };
  el.className='card';
  get('gallery').append(el);
  return [s,el.querySelector('canvas').getContext('2d'),el];
});
const strip=Array.from({length:frames},(_,i)=>{
  const el=document.createElement('button');
  el.type='button';
  el.innerHTML='<canvas width="112" height="64" aria-hidden="true"></canvas>'+String(i+1);
  el.onclick=()=>{ play(false);frame=i;draw(); };
  get('sequence').append(el);
  return [el,el.querySelector('canvas').getContext('2d')];
});
function paint(ctx,phase){
  ctx.clearRect(0,0,width,height);
  if(state()==='hud') drawStandInPortrait(ctx,27,3,58,58,selected,{spritePalette:skin(),sentinelId:outfit(selected)});
  else drawCrewCell(ctx,selected,skin(),state(),phase,layer(),facing,outfit(selected));
}
function draw(){
  paint(get('large').getContext('2d'),frame);
  strip.forEach(([el],i)=>el.setAttribute('aria-pressed',String(i===frame)));
  const attack=['attack','special'].includes(state());
  for(const [suit,ctx] of cards){
    const actor={state:state(),sentinelId:outfit(suit),spritePalette:skin(),weaponType:suit.gear==='arc'?'lightsaber':'dual_lightsaber',weaponColor:'#7cdcff'};
    ctx.clearRect(0,0,250,180);
    if(state()==='hud')drawStandInPortrait(ctx,42,7,166,166,suit,actor);
    else drawNexusStandIn(ctx,125-(attack?27:0)*facing,168,suit,actor,frame*period(),facing,attack?148:164);
  }
}
function refresh(){
  const item=gear[selected.gear];
  const hud=state()==='hud';
  if(hud)play(false);
  get('focus').style.setProperty('--tint',(skin()?.colors || selected.colors).primaryColor);
  get('name').textContent=selected.name+' · '+item[lang];
  get('large').setAttribute('aria-label',get('name').textContent);
  get('description').textContent=t('Spéciale. ','Special. ')+item[lang+2];
  get('role').textContent=kinds[selected.build][lang]+' · '+(facing===1?'→':'←');
  const empty=layer()==='effects' && ['idle','run','jump','dead'].includes(state());
  get('info').textContent=empty&&!hud?t('Aucun effet sur cette ligne. Sélectionne Spéciale ou Garde.','This row has no effects. Select Special or Guard.'):
    t('PNG transparent de 8 × 8 cases de 112 × 64 px. Appui à 56, 56. Le portrait reste hors planche.','Transparent PNG with 8 × 8 cells of 112 × 64 px. Anchor at 56, 56. Portraits are excluded.');
  get('flip').textContent=t('Retourner','Flip')+(facing===1?' ←':' →');
  get('rescue').textContent=t('Secours','Rescue')+' '+(rescue?'◆':'◇');
  get('rescue').setAttribute('aria-pressed',String(rescue));
  get('play').disabled=hud;
  get('flip').disabled=hud;
  get('layer').disabled=hud;
  get('export').disabled=hud;
  get('meta').disabled=hud;
  get('sequence').style.display=hud?'none':'';
  for(const [s,,el] of cards){
    el.style.setProperty('--tint',(skin()?.colors || s.colors).primaryColor);
    el.setAttribute('aria-pressed',String(s===selected));
    el.querySelector('span').textContent=kinds[s.build][lang];
    el.querySelector('em').textContent=gear[s.gear][lang];
  }
  strip.forEach(([el,ctx],i)=>{
    el.setAttribute('aria-label',t('Image ','Frame ')+(i+1));
    paint(ctx,i);
  });
  draw();
}
function updateLabels(){
  document.documentElement.lang=t('fr','en');
  document.title=t('Doublures du Nexus','Nexus stand-ins')+' · Multiverse Breach';
  get('title').textContent=t('Doublures du Nexus','Nexus stand-ins');
  get('intro').textContent=t('Choisis une doublure dans la galerie. Isole un calque ou sélectionne une image pour arrêter le mouvement.',
    'Choose a stand-in from the gallery. Isolate a layer or select a frame to stop playback.');
  get('lang').textContent=t('English','Français');
  get('roster').textContent=t('Les 19 agents de terrain','The 19 field agents');
  get('help').innerHTML=t('<b>ART PENDING</b> signale que le sprite d’origine attend sa validation. Ces créations du Nexus assurent la relève.',
    '<b>ART PENDING</b> means the source sprite is awaiting review. These original Nexus agents stand in.');
  get('poseLabel').textContent=t('Posture','Pose');
  get('paletteLabel').textContent=t('Palette','Palette');
  get('layerLabel').textContent=t('Calque à exporter','Export layer');
  get('export').textContent=t('Planche PNG','PNG sheet');
  get('meta').textContent=t('Repères JSON','JSON anchors');
  get('gallery').setAttribute('aria-label',get('roster').textContent);
  get('sequence').setAttribute('aria-label',t('Huit images','Eight frames'));
  function options(id,values,initial){
    const old=get(id).value;
    get(id).replaceChildren(...values.map(([value,name])=>new Option(name,String(value))));
    get(id).value=old || initial;
  }
  options('pose',poses.map((name,i)=>[crewRows[i]?.[0] || 'hud',name[lang]]),'special');
  options('palette',[[-1,t('Origine','Default')],...SPRITE_PALETTES.map((p,i)=>[i,p.name[t('fr','en')]])],'-1');
  options('layer',Object.entries(layers).map(([v,n])=>[v,n[lang]]),'all');
  get('play').textContent=playing?'Pause':t('Animer','Play');
  refresh();
}
function step(n){
  if(!playing)return;
  if(n-last>=period()*1000/60){frame=(frame+1)%frames;draw();last=n;}
  request=requestAnimationFrame(step);
}
function play(next){
  playing=next;
  get('play').textContent=playing?'Pause':t('Animer','Play');
  cancelAnimationFrame(request);
  if(playing)request=requestAnimationFrame(step);
}
function sheet(){
  const canvas=document.createElement('canvas');
  canvas.width=width*frames;
  canvas.height=height*crewRows.length;
  const ctx=canvas.getContext('2d');
  for(const [j,[name]] of crewRows.entries())for(let i=0;i<frames;i++){
    ctx.save();
    ctx.translate(i*width,j*height);
    drawCrewCell(ctx,selected,skin(),name,i,layer(),facing,outfit(selected));
    ctx.restore();
  }
  return canvas;
}
function manifest(){
  return {
    id:'nexus-crew-'+selected.gear+(rescue?'-rescue':''),outfit:outfit(selected),agent:selected.name,build:selected.build,
    type:'original-stand-in',sourceApproval:false,
    source:['src/game/nexusStandIns.js','src/game/nexusStandInRenderer.js','src/game/nexusStandInMoves.js',...(rescue?['src/game/crewSentinel.js']:[])],
    layer:layer(),compositeOrder:['gear','body','effects'],palette:skin()?.id || 'origin',
    width:width*frames,height:height*crewRows.length,cell:{width,height},anchor:{x,y},facing,collision:false,
    ticksPerSecond:60,rows:crewRows.map(([name,ticks],row)=>({row,name,frames,ticksPerFrame:ticks}))
  };
}
function save(kind){
  const download=document.createElement('a');
  const data=manifest();
  download.download=data.id+'-'+data.layer+(facing===1?'-R':'-L')+'-'+get('palette').value+'.'+kind;
  download.href=kind==='png'?sheet().toDataURL('image/png'):'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(data,null,2));
  download.click();
}
get('pose').onchange=()=>{frame=state()==='special'?4:0;refresh()};
get('rescue').onclick=()=>{rescue=!rescue;refresh()};
get('palette').onchange=refresh;
get('layer').onchange=refresh;
get('flip').onclick=()=>{facing*=-1;refresh()};
get('play').onclick=()=>play(!playing);
get('lang').onclick=()=>{lang=1-lang;updateLabels()};
get('export').onclick=()=>save('png');
get('meta').onclick=()=>save('json');
document.addEventListener('visibilitychange',()=>{if(document.hidden)play(false)});
updateLabels();
