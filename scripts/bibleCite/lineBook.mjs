import { readFileSync } from 'node:fs';
import { getUniverseHubId } from '../../src/game/mosaicHubId.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles, MOSAIC_DISTRICT_SIZE } from '../../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles } from '../../src/game/mosaicCityRuntime.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { arcadePlan } from '../../src/game/mosaicArcades.js';
import { lanesFor } from '../../src/game/mosaicLanes.js';
import { transitStory } from '../../src/game/mosaicLaneTransitStories.js';
import { streetStops } from '../../src/game/mosaicShuttleDrive.js';
import { courtGlass } from '../../src/game/mosaicCourtGlass.js';

const zones=[[405,812.5],[1460,812.5],[960,950],[600,650],[840,650],[1080,650]]
  .map(([x,y],id)=>({id,action:'mission',x:x-25,y:y-25,w:50,h:50}));

// The guided ride needs static silhouettes and a timetable, never quest
// history, personal records, the hero catalogue or actors from the save.
export function lineEntry([world,place]){
  const id=getUniverseHubId(world);
  const district={universe:world,id,place,label:place.name,...MOSAIC_DISTRICT_SIZE};
  const layout=getMosaicCityLayout(district,{});
  const stops=streetStops(district,layout).map(s=>[s.code,s.x,s.y,s.fr,s.en]);
  const plan=lanesFor(arcadePlan(interiorFor(world)));
  const {name,car,coda,passengers}=transitStory(plan);
  const obstacles=[...getMosaicSceneObstacles(district,zones),...getMosaicLayoutObstacles(layout)];
  const gate=obstacles.findIndex(o=>o.id==='landmark-'+layout.gate.id);
  if(gate<0||stops.length!==6||courtGlass(world).length!==9)throw Error('Missing stop or gate · '+world);
  return [world,[id,plan.edition,name,car,coda,passengers,plan.palette,plan.stamp,stops,gate,
    ...obstacles.map(o=>[o.x,o.y,o.w,o.h])]];
}

// A single inline ES module keeps local file URLs usable in offline mode.
// Only these named dependencies are shared. Area descriptions and artwork
// stay in the already compiled terrain. A new import must be handled here.
const imports=new Set(['mosaicCityRuntime','mosaicLaneStructure','mosaicTramArt',
  'mosaicCourtGlass','mosaicLaneTransitStories','sceneOptics']);
function source(name){
  const path=name==='lineWindow'?'./lineWindow.js':'../../src/game/'+name+'.js';
  const code=readFileSync(new URL(path,import.meta.url),'utf8');
  return code.replace(/^import \{ ([^{}\n]+) \} from '\.\/(\w+)\.js';$/gm,(_,bindings,dependency)=>{
    if(!imports.has(dependency))throw Error('Unknown line dependency '+dependency);
    return bindings.split(',').map(binding=>{
      const [key,alias]=binding.trim().split(' as ');
      return alias?'const '+alias+'='+key+';':'';
    }).join('');
  });
}

export function lineBook(records){
  const table=JSON.stringify(records.map(lineEntry));
  const panes=JSON.stringify(records.map(([world])=>[world,courtGlass(world)]));
  const engine=['mosaicCityRuntime','mosaicLaneStructure','mosaicTramArt',
    'mosaicShuttleDrive','mosaicCityShuttleArt','lineWindow'].map(source).join('\n');
  if(/^import\s/m.test(engine))throw Error('Unexpected import in offline shuttle');
  return [
    'const glass=new Map('+panes+');',
    'const courtGlass=world=>glass.get(world);',
    'const transitStory=plan=>plan.story;',
    'const {AIR,BLOOM,sceneEffects}=(()=>{',
    source('sceneOptics').replace(/^export /gm,''),
    'return {AIR,BLOOM,sceneEffects};})();',
    engine,
    'installLineWindow({table:'+table+',boardCityShuttle,stepCityShuttle,stopCell,stopPin,paintStation,',
    '  paintCityCar,paintCityStops,paintShuttlePath,MOSAIC_PERSON_FOOT_OFFSET});'
  ].join('\n').replace(/<\/script/gi,'<\\/script');
}
