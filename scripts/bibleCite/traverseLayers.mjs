import { streetPlate,frontageBrief } from './streetBrief.js';
import { getUniverseHubId } from '../../src/game/mosaicHubId.js';
import { localClimate } from '../../src/game/mosaicCityClimate.js';
import { traversePlan,traverseStart,runTraverse,jumpPreview,packTraverse,traverseKey,span } from '../../src/game/mosaicTraverse.js';
import { traverseLayers,paintTraverse } from '../../src/game/mosaicTraverseArt.js';
import { streetStyles } from '../../src/game/mosaicStreetFronts.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { arcadePlan } from '../../src/game/mosaicArcades.js';
import { lanesFor } from '../../src/game/mosaicLanes.js';
import { transitStory } from '../../src/game/mosaicLaneTransitStories.js';
import { ridgePlan } from '../../src/game/mosaicRidges.js';
import { dispatches } from '../../src/game/districtDispatch/index.js';
import { firstStreets } from '../../src/game/districtDispatch/firstStreets.js';
export const worlds=[...Object.keys(firstStreets),...Object.keys(dispatches)];
export function design(world,phase=1,west=false){
  const lane=lanesFor(arcadePlan(interiorFor(world))),plan=traversePlan(world,west);
  const id=getUniverseHubId(world);
  const clock=localClimate({id,universe:world,place:{biome:lane.biome}},[387,744,1107,1364][phase]);
  const art=traverseLayers(document,lane,plan,{clock,effects:15,weather:true});
  const sky=ridgePlan(world),tram=transitStory(lane);
  const keys=[],poses=[];
  let s=traverseStart(plan);
  while(!s.finish&&s.tick<700){
    const jump=jumpPreview(plan,s,plan.dir)?.perfect;
    const input=traverseKey(plan.dir,jump);
    const p=runTraverse(plan,s,input);
    if(p.mask!==s.mask)poses.push(p);
    s=p;keys.push(input);
  }
  if(!s.finish||s.perfect!==7)throw Error(world+' incomplete');
  const sectors=streetPlate(world);
  const data={world,id,west,street:plan.code,span,startX:plan.startX,exitX:plan.endX,phase,
    incident:lane.incident,works:lane.options,tram,sectors,
    briefs:sectors.map(b=>['fr','en'].map(lang=>frontageBrief(lane,b,lang,west))),summit:sky.title,final:sky.final,
    blocks:plan.blocks.map(b=>({...b,style:streetStyles[b.kind]})),
    run:{code:packTraverse(keys),ticks:s.tick,stops:poses.map(p=>p.tick)}};
  function render(frame=0){
    const shot=document.createElement('canvas');
    shot.width=960;shot.height=540;
    const p=poses[frame]||traverseStart(plan);
    paintTraverse(shot.getContext('2d'),art,p,{},{});return shot;
  }
  return {data,art,render};
}
