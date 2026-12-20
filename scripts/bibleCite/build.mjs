import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { DLC_PACK_MANIFESTS } from '../../DLC/index.js';
import { ORIGINAL_CITY_PLACES } from '../../src/game/mosaicOriginalPlaces.js';
import { cityScript } from './offline.mjs';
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
  const original=Object.hasOwn(ORIGINAL_CITY_PLACES,universe)||['Nexus de Convergence','Thalassa Mnémique','Méridien Creux','Viridienne Ultime'].includes(universe);
  return [universe,{name,biome,mood,type,landmark,lookout,views},file,sources[universe] || [],original];
});
for(const [universe, refs] of Object.entries(sources)) {
  if(!worlds.includes(universe) || !refs.length) throw Error('Unknown world or empty source list '+universe);
  for(const [url,label,note,scope] of refs) {
    if(new URL(url).protocol!=='https:' || !label || !note || !['lieu','univers'].includes(scope)) throw Error('Invalid source for '+universe+' '+url+' '+scope);
  }
}
const root = new URL('../../',import.meta.url);
const script = cityScript(path => readFileSync(new URL(path,root),'utf8'));
// Parse the exact script destined for the file without running browser code.
new Script(script, { filename:'cite.html' });
const template = readFileSync(new URL('guide.html',import.meta.url),'utf8');
const guide = template.replace('@@places@@',()=>JSON.stringify(records).replaceAll('<','\\u003c'))
  .replace('@@tour@@',()=>script.replace(/<\/script/gi,'<\\/script'));
const dest = new URL('../../docs/bible/cite.html',import.meta.url);
if(process.argv.includes('--check')) {
  if(readFileSync(dest,'utf8')!==guide) throw Error('Run npm run bible:cite to refresh the city tour');
} else writeFileSync(dest,guide);
console.log(worlds.length,'quartiers ·',Buffer.byteLength(guide),'octets');
