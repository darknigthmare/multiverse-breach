import {interiorPlans} from '../../src/game/mosaicInteriorPlans.js';
import {interiorFor} from '../../src/game/mosaicInterior.js';
import {arcadePlan} from '../../src/game/mosaicArcades.js';
import {lanesFor,enterLanes} from '../../src/game/mosaicLanes.js';
import {laneWorks} from '../../src/game/mosaicLanesStories.js';
import {laneSize,paintLaneSky,paintLaneFloor,paintLaneArchitecture,lanePoint} from '../../src/game/mosaicLanesArt.js';
import {paintLaneBuilding} from '../../src/game/mosaicLaneBuildings.js';
import {carHeadings,carFrame,carPivot,paintTram} from '../../src/game/mosaicTramArt.js';
import {tramLine} from '../../src/game/mosaicLaneTransit.js';
import {transitStory} from '../../src/game/mosaicLaneTransitStories.js';
import {getUniverseHubId} from '../../src/game/mosaicHubId.js';

export const worlds=Object.keys(interiorPlans);
const board=document.createElement('canvas');
function render(draw,dim=laneSize,opaque=false) {
  [board.width,board.height]=dim;
  const c=board.getContext('2d',{willReadFrequently:true});
  c.save();draw(c);c.restore();
  const {width:w,height:h}=board;
  const rgba=c.getImageData(0,0,w,h).data;
  let transparent=false,solid=false;
  for(let i=3;i<rgba.length;i+=4) {
    if(rgba[i]===255)solid=true;
    if(rgba[i]===0)transparent=true;
    if(dim!==laneSize && rgba[i]!==0) {
      const px=i>>>2;
      if(px%w===0 || px%w===w-1 || px<w || px>=w*(h-1))throw Error('Clipped facade');
    }
  }
  if(!solid || transparent===opaque)throw Error('Incorrect layer opacity');
  return board.toDataURL().split(',')[1];
}
export const tramLayers=['navette-coque','navette-places','navette-toit','navette'];
export function exportTram(world) {
  const plan=lanesFor(arcadePlan(interiorFor(world)));
  const {stops,legs,target,direction}=tramLine(plan);
  const seats=[[0],[1],[2],[null,0],[null,1],[null,2]];
  const metadata={world,id:getUniverseHubId(world),...transitStory(plan),stops,legs,target,direction,
    carHeadings,carFrame,carPivot,seats};
  const images={};
  const [w,h]=carFrame;
  for(const [k,layer] of ['hull','seats','canopy','all'].entries()){
    const rows=layer==='seats'?seats:[[0,1]];
    images[tramLayers[k]]=render(c=>{
      for(const [j,row] of rows.entries())for(const [i,d] of carHeadings.entries()){
        c.save();c.translate(carPivot[0]+i*w,carPivot[1]+j*h);
        paintTram(c,plan,d,row,layer);c.restore();
      }
    },[w*4,h*rows.length]);
  }
  return {metadata,images};
}

export function exportLane(world,complete=false) {
  const plan=lanesFor(arcadePlan(interiorFor(world)));
  const {world:name,title,incident,options,biome,palette,order,buildings,works,street,rooms}=plan;
  const local=Object.hasOwn(laneWorks,world);
  const metadata={world:name,id:getUniverseHubId(world),local,edition:plan.edition,banks:plan.banks,title,incident,options,biome,palette,order,
    buildings:buildings.map(b=>({...b,origin:lanePoint({room:-1},b.at)})),works,street,rooms,dimensions:laneSize,anchor:[124,270],facade:[336,336]};
  const images={};
  for(const b of buildings) {
    images['facade-'+'ABC'[b.k]]=render(c=>{
      c.translate(...metadata.anchor);
      c.lineJoin='round';
      paintLaneBuilding(c,plan,b);
    },metadata.facade);
  }
  if(local || complete)for(const [key,room,done] of [['rue',-1,0],['livree',-1,3],['A',0,0],['B',1,0],['C',2,0]]) {
    const s={...enterLanes(plan,done),room};
    if(key==='rue' || room===0) {
      images[room===-1?'ciel':'fond-interieur']=render(c=>paintLaneSky(c,plan,s),laneSize,true);
    }
    images[key+'-sol']=render(c=>paintLaneFloor(c,plan,s,false));
    images[key+'-architecture']=render(c=>paintLaneArchitecture(c,plan,s));
  }
  return {metadata,images};
}
