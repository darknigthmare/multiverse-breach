import { colorRgba } from './kart/kart3DMath.js';
import { localProfile } from './mosaicCityClimate.js';
import { MISSION_BIOMES, CITY_SATELLITES } from './mosaicPlaceProfiles.js';
import { districtHorizon } from './architecturalHorizons.js';
import { paintDistrictHorizon } from './rooftopArt.js';
import { localAir, sceneDaylight } from './sceneDaylight.js';

const tau=2*Math.PI;
const airByFamily={
  metro:'rain',dream:'motes',ruins:'sand',neon:'rain',forest:'leaves',shrine:'blossom',
  foundry:'sparks',orbital:'motes',manor:'motes',lab:'motes',frost:'snow',noir:'rain',
  village:'blossom',citadel:'rain',arena:'motes',stage:'confetti',island:'spray',harbor:'spray',
  desert:'sand',highland:'leaves',cavern:'motes',volcanic:'embers',garden:'blossom',
  meadow:'leaves',underwater:'plankton',cloud:'embers',board:'motes'
};
const localFields={
  'Nexus de Convergence':'motes','Méridien Creux':'sparks','Thalassa Mnémique':'plankton',
  'The Crownless Sea':'spray','Infernum: Nine Pits':'embers','Valedor: The Shattered Crown':'sparks',
  'Meridian Clockwork':'sparks','Mythos Primordia':'motes','Aevum Fracture':'motes'
};
const airByArena={extraction:'motes',last_signal:'sparks',infestation:'spores',hunt:'embers'};

export function fieldProfile(arena,home) {
  const universe=arena.universe||home||'';
  const place=CITY_SATELLITES[universe]||{biome:MISSION_BIOMES[universe]};
  const family=localProfile({id:universe,place,universe}).family;
  const design=districtHorizon(universe);
  const air=localAir[universe]||localFields[universe]||airByFamily[family]
    ||(arena.localMode==='surge'?'spray':airByArena[arena.id]||'motes');
  return {universe,design,air,family,
    sky:colorRgba(design?.palette[1]||'#495376').slice(0,3),
    haze:colorRgba(design?.palette[2]||arena.accent||'#a7c7d5').slice(0,3)};
}

// Fixed directions are exact. A moving sun changes the depth map at most
// eight times a second, even on high-refresh monitors. Materials still scroll
// at simulation rate. The solar clock never writes to the run or the City.
export function fieldLight(profile,ticks,still,data) {
  const seconds=still?0:Math.max(0,Number(ticks)||0)/60;
  const time=Math.floor(seconds*8)/8;
  const light=sceneDaylight(profile.sky,profile.haze,profile.air,time,still,data);
  const [x,y,z]=light.sun;
  return {...light,seconds,sun:[x,-z,y]};
}

export function prepareFieldSky(world,home,doc){
  const key=world.arena.universe||home||'';
  if(world.field?.universe===key)return;
  const profile=world.field=fieldProfile(world.arena,home);
  if(!profile.design||!doc?.createElement||typeof Path2D==='undefined')return;
  // A single view due north, surrounded by an alternating skyline. The
  // adjacent sectors omit the monument, so no second copy appears in a turn.
  for(const name of ['front','side']){
    const tile=doc.createElement('canvas');
    tile.width=864;tile.height=288;
    const c=tile.getContext('2d');
    if(!c)continue;
    paintDistrictHorizon(c,key,'distance');
    if(name==='front')paintDistrictHorizon(c,key,'monument');
    paintDistrictHorizon(c,key,'quay');
    profile[name]=tile;
  }
}

function rgb(col){
  return 'rgb('+col.map(c=>Math.round(c*255)).join(',')+')';
}
function skyDisc(ctx,light,angle,width,height){
  // Looking north is +Y on the arena floor.
  const [x,y,z]=light.sun;
  const forward=Math.sin(angle)*x+Math.cos(angle)*y;
  if(forward<=0)return;
  const focal=.78*width,px=width/2+focal*(Math.cos(angle)*x-Math.sin(angle)*y)/forward;
  const py=height/2-focal*z/forward,r=width*.023;
  if(py<-r*6||px<-r*6||px>width+r*6)return;
  const glow=ctx.createRadialGradient(px,py,0,px,py,r*6);
  glow.addColorStop(0,light.night>.5?'#caf9ff':'#fffedd');
  glow.addColorStop(.155,light.night>.5?'#f0fdff':'#fff5b7');
  glow.addColorStop(.16,light.night>.5?'#b3dfff72':'#ffd4779a');
  glow.addColorStop(1,'#ffec9700');
  ctx.fillStyle=glow;
  ctx.fillRect(px-r*6,py-r*6,r*12,r*12);
}

export function drawFieldSky(ctx,world,state,hasBackdrop) {
  const {width:w,height:h,field,air}=world;
  if(!air&&!field?.front)return;
  ctx.save();
  if(air){
    const sky=ctx.createLinearGradient(0,0,0,h*.53);
    sky.addColorStop(0,rgb(air.sky));
    sky.addColorStop(1,rgb(air.haze));
    ctx.globalAlpha=hasBackdrop?.26+.22*air.night:1;
    ctx.fillStyle=sky;ctx.fillRect(-12,-12,w+24,h+24);
    ctx.globalAlpha=hasBackdrop?.53:1;
    skyDisc(ctx,air,state.angle,w,h);
  }
  if(field?.front&&field.side){
    const scale=Math.min(w/1050,h/545);
    const span=864*scale;
    // Keep an even number of sectors for the mirrored seams. A full turn
    // returns precisely to the original location, including negative yaw.
    const yaw=state.angle/tau-Math.round(state.angle/tau);
    const origin=w*.5-yaw*8*span-field.design.focus[0]*scale;
    const y=h*.53-scale*215;
    const lo=Math.floor((-12-origin)/span),hi=Math.ceil((w+12-origin)/span);
    ctx.globalAlpha=hasBackdrop?.67:.93;
    for(let i=lo;i<hi;i++){
      const left=Math.round(origin+i*span),right=Math.round(origin+(i+1)*span);
      const flip=i%2!==0;
      ctx.save();
      ctx.translate(flip?right:left,y);
      if(flip)ctx.scale(-1,1);
      ctx.drawImage(i%8===0?field.front:field.side,0,0,right-left,288*scale);
      ctx.restore();
    }
    const fog=ctx.createLinearGradient(0,h*.22,0,h*.57);
    fog.addColorStop(0,'#1b235000');
    fog.addColorStop(1,air?rgb(air.haze):field.design.palette[2]);
    ctx.globalAlpha=.42;
    ctx.fillStyle=fog;ctx.fillRect(0,0,w,h);
  }
  ctx.restore();
}
