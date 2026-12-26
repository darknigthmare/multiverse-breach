import { QUARANTINED_CANON_SPRITES } from '../../src/game/canonicalSpriteQuarantine.js';
import { HISTORICAL_P0_SPRITE_QUARANTINES } from '../../src/game/runtimeSpriteQuarantine.js';
import { drawNexusStandIn, drawStandInPortrait } from '../../src/game/nexusStandInRenderer.js';
import { nexusStandIn } from '../../src/game/nexusStandIns.js';
import { SPRITE_PALETTES } from '../../src/game/spritePalette.js';
const roster=[...HISTORICAL_P0_SPRITE_QUARANTINES,...Object.values(QUARANTINED_CANON_SPRITES)];
const suits=roster.map(nexusStandIn).filter(Boolean).sort((a,b)=>a.build.localeCompare(b.build));
const kinds={bastion:'Bastion',crawler:'Quadrupède',runner:'Éclaireur',drifter:'Drone',weaver:'Tisseur'};
const get=id=>document.getElementById(id);
const gear={
 signal:'Antenne de piste',fan:'Éventail de prismes',pistons:'Vérins jumelés',arc:'Lame à impulsion',tandem:'Lames jumelles',
 moons:'Quatre satellites',streamer:'Ruban solaire',shell:'Carapace de plongée',stacks:'Tuyères dorsales',
 pincer:'Pince de récupération',vent:'Buse de fusion',coil:'Bobine de charge',pack:'Module de levage',
 radar:'Écoute aérienne',sail:'Voiles latérales',magnets:'Pinces magnétiques',briar:'Couronne de ronces',arch:'Arceau solaire',feathers:'Aile de nacre'
};
const gfx=suits.map((s,i)=>{
 const el=document.createElement('article');
 el.style.setProperty('--tint',s.colors.primaryColor);
 el.innerHTML='<header><b>'+String(i+1).padStart(2,'0')+'</b><span>'+kinds[s.build]+'</span></header><canvas width="250" height="180" aria-label="'+s.name+'"></canvas><h2>'+s.name+'</h2><p>'+gear[s.gear]+'</p>';
 get('gallery').append(el);
 return [s,el.querySelector('canvas').getContext('2d'),el];
});
const legend=document.createElement('aside');
legend.innerHTML='<b>'+suits.length+' doublures</b><h2>En révision</h2><p>« Art pending » signale que le sprite d’origine attend sa validation. Ces créations du Nexus assurent la relève.</p>';
get('gallery').append(legend);
for (const [i,p] of SPRITE_PALETTES.entries())get('palette').add(new Option(p.name.fr,String(i)));
let facing=1,tick=0,playing=false,last=0,frame;
function draw(){
 const state=get('pose').value, skin=SPRITE_PALETTES[get('palette').value];
 const attack=state==='attack'||state==='special';
 for (const [suit,ctx,el] of gfx) {
   const a={state,spritePalette:skin,weaponType:suit.gear==='arc'?'lightsaber':'dual_lightsaber',weaponColor:'#7cdcff'};
   el.style.setProperty('--tint',(skin?.colors||suit.colors).primaryColor);
   ctx.clearRect(0,0,250,180);
   if(state==='hud')drawStandInPortrait(ctx,42,7,166,166,suit,a);
   else drawNexusStandIn(ctx,125-(attack?21:0)*facing,168,suit,a,tick,facing,attack?157:168);
 }
}
function step(n){
 if(!playing)return;
 if(n-last>=1000/15){tick+=4;draw();last=n}
 frame=requestAnimationFrame(step);
}
get('pose').onchange=()=>{tick=0;draw()};
get('palette').onchange=draw;
get('flip').onclick=()=>{facing*=-1;draw()};
get('play').onclick=()=>{
 playing=!playing;
 get('play').textContent=playing?'Pause':'Animer';
 if(playing)frame=requestAnimationFrame(step);
 else cancelAnimationFrame(frame);
};
draw();
