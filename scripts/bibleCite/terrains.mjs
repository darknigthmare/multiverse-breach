import {makePassages} from '../../src/game/kart/kartPassages.js';
import {outerArchitecture} from '../../src/game/mosaicOuterArchitecture.js';
// Take a compact snapshot from the same factories used by the six modes.
// Load this AFTER districtRoutes has written the current street survey.
import { readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { extname } from 'node:path';
import { rolldown } from 'rolldown';
import { fileURLToPath } from 'node:url';
import { guildColors } from '../../src/game/mosaicCounter.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { districtMissions, suturePlan } from '../../src/game/districtRpgMissions.js';
import { huntSpecies } from '../../src/game/districtHunts.js';
import { districtSiteFor } from '../../src/game/districtRpgSites.js';
import { getUniverseHubId } from '../../src/game/mosaicCityAtlas.js';
import { getExtinctionArena } from '../../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../../src/game/extinctionResonance.js';
import { getKartUniverseTracks, getKartUniverseTrackId } from '../../src/game/kart/kartTracks.js';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';

// Same resolution as in the tactical engine tests.
const hook=registerHooks({
  resolve(specifier,context,next){
    if(!specifier.startsWith('.'))return next(specifier,context);
    const result=next(extname(specifier)?specifier:specifier+'.js',context);
    return specifier.endsWith('.json')?{...result,importAttributes:{type:'json'}}:result;
  }
});
const {getUniverseTacticsBattlefield}=await import('../../src/game/tacticsBattlefields.js');
const {createSmashArena}=await import('../../src/game/smashArenas.js');
const {fighterArena,fighterFieldChoices}=await import('../../src/game/fighterArena.js');
hook.deregister();

const pair=value=>value && [value.fr,value.en];
const xy=({x,y})=>[+x.toFixed(2),+y.toFixed(2)];
const box=o=>[...xy(o),+o.w.toFixed(2),+o.h.toFixed(2)];
const types=['normal','lightCover','heavyCover','hazard','heal','portalSpawn','artifact','objective','blocked'];
const tracks=getKartUniverseTracks();
function kart(world){
  const t=tracks[getKartUniverseTrackId(world)];
  if(t?.universe!==world)throw Error('Missing circuit '+world);
  const mid=(i)=>{
    const a=t.waypoints[i],b=t.waypoints[(i+1)%t.waypoints.length];
    return xy({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  };
  return {name:pair(t.name),intro:pair(t.description),laps:t.laps,width:t.roadWidth,
    course:t.waypoints.map(xy),start:xy(t.start),pads:t.boostPads.map(xy),hazards:t.hazards.map(xy),
    gates:makePassages(t).gates.map(g=>[...xy(g),g.angle,g.name]),
    turns:t.rallyProfile?.map(p=>mid(p.segment)),accent:t.environment.accent};
}
function tactics(universe){
  const t=getUniverseTacticsBattlefield({universe,mode:'Tactics'},{allowDefault:true});
  if(!t?.surfaces.length)throw Error('Missing board '+universe);
  const layers=[...new Set(t.surfaces.map(s=>s.layerId))];
  const cells=t.surfaces.map(s=>{
    const tag=types.indexOf(s.type);
    if(tag<0)throw Error(s.type);
    const flags=[t.heroSpawns,t.monsterSpawns,t.obstacles,t.extractionZone,t.pickupSpawns,t.bossSpawns]
      .reduce((n,list,i)=>list?.some(p=>p.surfaceId===s.id)?n+(1<<i):n,0);
    const goal=t.citySector?.goals.findIndex(p=>p.surfaceId===s.id) ?? -1;
    return [s.x,s.y,s.z,layers.indexOf(s.layerId),tag,flags,...(goal>=0?[goal+1]:[])];
  });
  return {name:pair(t.label),intro:pair(t.scenario),objective:t.objective,cols:t.cols,rows:t.rows,layers,cells};
}
function fps(world,mode){
  const a=createExtinctionResonance(getExtinctionArena(mode),world);
  if(a.universe!==world || !a.circles.length)throw Error('Missing arena '+world);
  return {name:pair(a.name),accent:a.accent,area:[a.minX,a.minY,a.maxX,a.maxY],
    walls:a.obstacles.map(w=>[...box(w),+(w.id===a.link?.wall.id)]),gates:a.gates.map(g=>[g.wx,g.wy,g.id]),
    pads:a.boostPads.map(box),circles:a.circles.map(c=>[c.wx,c.wy,c.radius,pair(c.call),pair(c.label)]),
    bonus:pair(a.link?.benefit),reverse:pair(a.link?.reverseBenefit)};
}
const bonus=({atb,reset,charge,heal,delay,shield,pressure})=>({atb,reset,charge,heal,delay,shield,pressure});
const sutures=new Map(districtMissions(Object.keys(interiorPlans)).map(s=>[s.universe,s]));
function rpg(world){
  const {title,nodes,color,link,material,biome}=districtSiteFor(world);
  const stage=sutures.get(world),p=suturePlan(stage),room=interiorFor(world);
  const suture=p?{id:stage.id,name:pair(stage.displayName),event:p.event.slice(4),period:p.period,start:p.start}:null;
  return {name:title,hunt:huntSpecies[room.mode],sky:{universe:world,architecture:outerArchitecture[world]||['pagoda','inn'],material,biome,color,mode:room.mode,colors:guildColors(room),seed:room.seed},suture,nodes:nodes.map(n=>[n.place,n.next,bonus(n)]),accent:color,link:bonus(link)};
}
function extras(world){
  const arena=fighterArena(world,null,960);
  const a=createSmashArena({mode:'Smash',isCustomBattle:true,universe:world},1040,460);
  const {field}=arena,{realm}=a;
  if(!realm || !field)throw Error('Missing arena for '+world);
  return {
    melee:{name:pair(realm.title||a.label),accent:realm.accent,intro:pair(realm.hint),first:realm.first,
      decks:a.platforms.map(p=>[p.x1,p.x2,p.y]),marks:realm.marks?.map(m=>[m.x,m.y,pair(m.label)])},
    duel:{name:pair(field.place),accent:arena.color,lanes:arena.lanes.map(l=>[l.left,l.right,l.direction,l.reach?.short,l.reach?.long]),
      intro:['fr','en'].map(lang=>fighterFieldChoices(field,lang)),rule:pair(field.district?.instruction)}
  };
}
const rows=Object.keys(interiorPlans).sort((a,b)=>a.localeCompare(b,'fr')).map(world=>({
  world,id:getUniverseHubId(world),...extras(world),kart:kart(world),tactics:tactics(world),rpg:rpg(world),
  fps:['extraction','last_signal','infestation','hunt'].map(mode=>fps(world,mode))
}));
if(rows.length!==525)throw Error('Unexpected survey size');
const pack=await rolldown({input:fileURLToPath(new URL('sprites.js',import.meta.url))});
let sprites;
try{
  const {output}=await pack.generate({format:'iife',name:'DistrictSprites',minify:true});
  if(output.length!==1)throw Error('The atlas needs one portable renderer');
  sprites=output[0].code;
}finally{await pack.close();}
const html=readFileSync(new URL('terrains.html',import.meta.url),'utf8')
  .replace('@@runtime@@',()=>sprites+'\n'+readFileSync(new URL('terrainMaps.js',import.meta.url),'utf8'))
  .replace('@@data@@',()=>JSON.stringify(rows).replaceAll('<','\\u003c'));
const dest=new URL('../../docs/bible/terrains.html',import.meta.url);
if(process.argv.includes('--check')){
  if(readFileSync(dest,'utf8')!==html)throw Error('Run npm run bible:cite to update terrains.html');
}else writeFileSync(dest,html);
console.log('terrains.html ·',rows.length,'univers ·',Buffer.byteLength(html),'octets');
