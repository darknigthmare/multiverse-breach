// Keep the portable battle planner independent of the street renderer.
// Coordinates and text come from the playable city, never guessed place names.
import { readFileSync, writeFileSync } from 'node:fs';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { getUniverseHubPlace } from '../../src/game/mosaicUniversePlaces.js';
import { getMosaicCityLayout, MOSAIC_DISTRICT_SIZE } from '../../src/game/mosaicCityLayout.js';
import { localMapInk } from '../../src/game/mosaicLocalMap.js';

const lines=[];
const encode=p=>[p.fr,p.en,p.x,p.y];
for(const universe of Object.keys(interiorPlans).sort()){
  const place=getUniverseHubPlace(universe);
  const district={id:'district',universe,place,...MOSAIC_DISTRICT_SIZE};
  const {flow,sites,promenades}=getMosaicCityLayout(district);
  const {paper,street,structure,accent,hatch}=localMapInk(district);
  const points=[sites[0],promenades[1],sites[1]];
  if(!flow.fr || !flow.en || points.some(p=>!p.fr || !p.en || !p.x || !p.y))throw Error(universe);
  lines.push('  '+JSON.stringify(universe)+': '+JSON.stringify([[flow.fr,flow.en],place.biome,
    [paper,street,structure,accent,hatch],points.map(encode),flow.points.map(p=>[p.x,p.y])]));
}
const dest=new URL('../../src/game/districtRoutes.json',import.meta.url);
const data='{\n'+lines.join(',\n')+'\n}\n';
if(process.argv.includes('--check')){
  if(readFileSync(dest,'utf8')!==data)throw Error('Refresh district routes via npm run bible:cite');
}else writeFileSync(dest,data);
console.log(lines.length,'district routes');
