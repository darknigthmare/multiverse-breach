// Bundle on demand in exportPanoramas.py. This uses exactly the local
// architecture, stop order, palette and car of the playable panoramic line.
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { arcadePlan } from '../../src/game/mosaicArcades.js';
import { scenicPlan, carFor } from '../../src/game/mosaicArcadesLine.js';
import { cabNames, paintLineLayers, paintScenicLine, scenicCar } from '../../src/game/mosaicArcadesLineArt.js';
import { worksiteDoor } from '../../src/game/mosaicWorksiteDoors.js';
import { districtSeal } from '../../src/game/mosaicArcadesSign.js';
import { MOSAIC_PERSON_FOOT_OFFSET } from '../../src/game/mosaicCityRuntime.js';
import { getUniverseHubId } from '../../src/game/mosaicHubId.js';

const board=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
export const worlds=Object.keys(interiorPlans);
function image(canvas,opaque=false,bordered=false){
  const c=canvas.getContext('2d');
  const {width:w,height:h}=canvas;
  const pixels=c.getImageData(0,0,w,h).data;
  let solid=false,transparent=false;
  for(let i=3;i<pixels.length;i+=4){
    const x=(i>>2)%w,y=(i>>2)/w|0;
    if(pixels[i]===255)solid=true;
    else transparent=true;
    if(bordered && (!x || !y || x===w-1 || y===h-1) && pixels[i])throw Error('Clipped sprite');
  }
  if(!solid || transparent===opaque || !c.getTransform().isIdentity)throw Error('Invalid layer');
  const data=canvas.toDataURL().split(',')[1];
  canvas.width=0;
  return data;
}

export function exportLine(world){
  const plan=arcadePlan(interiorFor(world)),kind=carFor(plan);
  const routes=[];
  for(const from of [0,1,2])for(const to of [0,1,2]){
    if(from===to)continue;
    const {track}=scenicPlan(plan,from,to);
    routes.push({from,to,track});
  }
  const car=board(128,80);
  scenicCar(car.getContext('2d'),plan,64,68);
  const district={universe:world,place:{biome:plan.biome}};
  const door=wing=>{
    const canvas=board(128,128);
    worksiteDoor(canvas.getContext('2d'),district,{id:plan.gates[wing].id,x:64,y:116-MOSAIC_PERSON_FOOT_OFFSET,w:0,h:0});
    return image(canvas,false,true);
  };
  const full=board(480,288),c=full.getContext('2d');
  const route=scenicPlan(plan,0,1),layers=paintLineLayers(c,plan,route,0);
  paintScenicLine(c,plan,{route,path:[1]},layers,{span:0,lane:1},1,0);
  const files={
    'vue.png':image(full,true),'ciel.png':image(layers.sky,true),'ville.png':image(layers.city),
    'navette.png':image(car,false,true),'porte-1.png':door(0),'porte-2.png':door(1)
  };
  const meta={world,id:getUniverseHubId(world),name:plan.name,vehicle:cabNames[kind],biome:plan.biome,
    seal:districtSeal(world).nodes,stops:plan.shops.map(s=>s.label),routes};
  return {files,meta};
}
