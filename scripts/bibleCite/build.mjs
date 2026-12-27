import './districtRoutes.mjs';
import { lineBook } from './lineBook.mjs';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DLC_PACK_MANIFESTS } from '../../DLC/index.js';
import { ORIGINAL_CITY_PLACES } from '../../src/game/mosaicOriginalPlaces.js';
import originalManifest from '../../src/game/originalUniversesManifest.json' with { type: 'json' };
import { originalWalk } from '../../src/game/mosaicOriginalWalks.js';
import { getCustomCityCore, MOSAIC_DISTRICT_SIZE } from '../../src/game/mosaicCustomCores.js';
import { MOSAIC_CHARACTER_MISSIONS } from '../../src/game/mosaicCharacterMissions.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { counterItems, guildFor } from '../../src/game/mosaicCounter.js';
import { guardianOrders } from '../../src/game/mosaicGuardians.js';
import { localProfile, localConditions } from '../../src/game/mosaicCityClimate.js';
import { rolldown } from 'rolldown';
import { HEROES_DB } from '../../src/game/heroes.js';
import { getUniverseHubPlace } from '../../src/game/mosaicUniversePlaces.js';

const worlds = [...new Set(HEROES_DB.map(h=>h.universe))].sort((a,b)=>a.localeCompare(b,'fr'));
const sources = JSON.parse(readFileSync(new URL('references.json',import.meta.url),'utf8'));

const records = worlds.map(universe => {
  const {name, biome, mood, type, landmark, lookout, views} = getUniverseHubPlace(universe);
  const pack = DLC_PACK_MANIFESTS.find(p => p.universe === universe);
  const local = pack?.modules.some(m=>m.path==='data/mosaicUniversePlaces.js');
  const file = local ? pack.directory+'/data/mosaicUniversePlaces.js'
    : universe==='Nexus de Convergence' ? 'src/game/mosaicUniversePlaces.js'
    : Object.hasOwn(ORIGINAL_CITY_PLACES,universe) ? 'src/game/mosaicOriginalPlaces.js' : 'src/game/mosaicPlaceProfiles.js';
  if (!existsSync(new URL('../../'+file,import.meta.url))) throw Error('Missing local reference '+file);
  const original = Boolean(originalWalk(universe));
  const stageId = ORIGINAL_CITY_PLACES[universe]?.stageId;
  const world = originalManifest.universes.find(w => w.universe===universe);
  const stage = world?.stages.find(entry => entry.id===stageId);
  if(world && !stage) throw Error('Missing local stage for '+universe);
  const concept = stage ? {
    file:'public/images/oc-worlds/v2/'+world.key+'/stages/'+stageId+'.png',
    note:stage.setting.fr,
    colors:world.visual.colors
  } : null;
  return [universe,{name,biome,mood,type,landmark,lookout,views},file,sources[universe] || [],original,concept];
});
for(const [universe, refs] of Object.entries(sources)) {
  if(!worlds.includes(universe) || !refs.length) throw Error('Unknown world or empty source list '+universe);
  for(const [url,label,note,scope] of refs) {
    if(new URL(url).protocol!=='https:' || !label || !note || !['lieu','univers'].includes(scope)) throw Error('Invalid source for '+universe+' '+url+' '+scope);
  }
}
// The overview must report the same catalogue as the offline map.
const adapted = records.filter(record => !record[4]);
const localPacks = DLC_PACK_MANIFESTS.filter(p => p.modules.some(m => m.path==='data/mosaicUniversePlaces.js'));
const hosted = new Set(MOSAIC_CHARACTER_MISSIONS.map(m=>m.universe));
const counters = worlds.map(interiorFor).filter(room=>room && guildFor(room,'fr').name && guardianOrders[room.mode]).length;
const counts = {
  contracts: worlds.filter(name=>hosted.has(name)).length,
  counters,
  goods: counters*counterItems.length,
  climates: worlds.filter(universe=>{
    const district={id:universe,universe,place:getUniverseHubPlace(universe)};
    const {family,cycle}=localProfile(district);
    return family && cycle.length && cycle.every(key=>localConditions[key]);
  }).length,
  localPacks: localPacks.length,
  localCentres: localPacks.filter(({universe}) => getCustomCityCore({universe,...MOSAIC_DISTRICT_SIZE})).length,
  total: worlds.length,
  custom: worlds.filter(universe => getCustomCityCore({ universe, ...MOSAIC_DISTRICT_SIZE })).length,
  originals: records.length - adapted.length,
  originalCentres: records.filter(([universe,,,,original]) => original && getCustomCityCore({universe,...MOSAIC_DISTRICT_SIZE})).length,
  adapted: adapted.length,
  documented: adapted.filter(record => record[3].length).length,
  places: adapted.filter(record => record[3].some(ref => ref[3]==='lieu')).length
};
const index = new URL('../../docs/bible/index.html',import.meta.url);
const overview = readFileSync(index,'utf8');
const marker = /^const cityCounts = .*;$/m;
if(!marker.test(overview)) throw Error('Missing cityCounts line in the bible overview');
const updated = overview.replace(marker, 'const cityCounts = '+JSON.stringify(counts)+';');
const bundle = await rolldown({input:fileURLToPath(new URL('tour.mjs',import.meta.url))});
try {
  const {output} = await bundle.generate({format:'iife',minify:true});
  if(output.length!==1) throw Error('Expected a single offline script');
  const template = readFileSync(new URL('guide.html',import.meta.url),'utf8');
  const guide = template.replace('@@places@@',()=>JSON.stringify(records).replaceAll('<','\\u003c'))
    .replace('@@line@@',()=>lineBook(records))
    .replace('@@tour@@',()=>output[0].code.replace(/<\/script/gi,'<\\/script'));
  const dest = new URL('../../docs/bible/cite.html',import.meta.url);
  if(process.argv.includes('--check')) {
    if(overview!==updated || readFileSync(dest,'utf8')!==guide) throw Error('Run npm run bible:cite to refresh the city tour');
  } else {
    writeFileSync(dest,guide);
    if(overview!==updated) writeFileSync(index,updated);
  }
  console.log(worlds.length,'quartiers ·',Buffer.byteLength(guide),'octets');
} finally { await bundle.close(); }

// Use the in-game renderer and the active review list, without loading
// quarantined body sheets into the offline gallery.
const crew = await rolldown({input:fileURLToPath(new URL('crew.mjs',import.meta.url))});
try {
  const {output} = await crew.generate({format:'iife',minify:true});
  if(output.length!==1)throw Error('Expected a single offline gallery script');
  const template=readFileSync(new URL('crew.html',import.meta.url),'utf8');
  const html=template.replace('@@crew@@',()=>output[0].code.replace(/<\/script/gi,'<\\/script'));
  const dest=new URL('../../docs/bible/doublures.html',import.meta.url);
  if(process.argv.includes('--check')){
    if(readFileSync(dest,'utf8')!==html)throw Error('Run npm run bible:cite to refresh the gallery');
  }else writeFileSync(dest,html);
  console.log('doublures.html ·',Buffer.byteLength(html),'octets');
} finally { await crew.close(); }
