import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rolldown } from 'rolldown';
import { HEROES_DB } from '../../src/game/heroes.js';
import { getUniverseHubPlace } from '../../src/game/mosaicUniversePlaces.js';

const worlds = [...new Set(HEROES_DB.map(h=>h.universe))].sort((a,b)=>a.localeCompare(b,'fr'));
const records = worlds.map(universe => {
  const {name, biome, mood, type, landmark, lookout, views} = getUniverseHubPlace(universe);
  return [universe,{name,biome,mood,type,landmark,lookout,views}];
});
const bundle = await rolldown({input:fileURLToPath(new URL('tour.mjs',import.meta.url))});
try {
  const {output} = await bundle.generate({format:'iife',minify:true});
  if(output.length!==1) throw Error('Expected a single offline script');
  const template = readFileSync(new URL('guide.html',import.meta.url),'utf8');
  const guide = template.replace('@@places@@',()=>JSON.stringify(records).replaceAll('<','\\u003c'))
    .replace('@@tour@@',()=>output[0].code.replace(/<\/script/gi,'<\\/script'));
  const dest = new URL('../../docs/bible/cite.html',import.meta.url);
  if(process.argv.includes('--check')) {
    if(readFileSync(dest,'utf8')!==guide) throw Error('Run npm run bible:cite to refresh the city tour');
  } else writeFileSync(dest,guide);
  console.log(worlds.length,'quartiers ·',Buffer.byteLength(guide),'octets');
} finally { await bundle.close(); }
