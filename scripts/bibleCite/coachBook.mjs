import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { watchScript } from './watchBook.mjs';
import { garageModels } from './coachCatalogue.js';
import { cross3, normalize3, colorRgba } from '../../src/game/kart/kart3DMath.js';
import { NEXUS_KART_BODIES, axleSettings } from '../../src/game/kart/kartWorkshop.js';

// Freeze the two sets of overalls, the named vehicle inputs and only the
// vector operations needed by the modeller. No campaign or route database.
export function coachSource(read) {
  const json = value => JSON.stringify(value).replaceAll('<','\\u003c');
  const functions = (...list) => list.map(fn=>'export '+fn.toString()).join('\n')+'\n';
  const compact = {
    'scripts/bibleCite/coachCatalogue.js':'export function garageModels(){ return '+json(garageModels())+'; }\n',
    'src/game/kart/kartWorkshop.js':'export const NEXUS_KART_BODIES='+json(NEXUS_KART_BODIES)+';\n'+functions(axleSettings),
    'src/game/kart/kart3DMath.js':functions(cross3,normalize3,colorRgba)
  };
  const script = watchScript(path=>compact[path] || read(path),'scripts/bibleCite/coachReader.js');
  return read('scripts/bibleCite/coachBook.html').replace('@@game@@',()=>script);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const read = path => readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  const result = coachSource(read);
  const target = 'docs/bible/carrosseries.html';
  if (process.argv.includes('--check')) {
    if (result !== read(target)) throw Error('Run node scripts/bibleCite/coachBook.mjs to update '+target);
  } else writeFileSync(new URL('../../'+target,import.meta.url),result);
  console.log(target+' · '+Buffer.byteLength(result)+' bytes');
}
