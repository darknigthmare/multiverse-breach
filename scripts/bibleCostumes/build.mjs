// Run from the repository root with node scripts/bibleCostumes/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { wardrobeInsignia, wardrobeInlays } from '../../src/game/wardrobe.js';
import { inlaySample } from '../../src/game/wardrobeInlays.js';
import { expeditionMantles } from '../../src/game/expeditionMantles.js';
import { NEXUS_WATCH } from '../../src/game/nexusWatch.js';
import { NEXUS_TIDES } from '../../src/game/nexusTides.js';
import { fieldTailoring } from '../../src/game/fieldTailoring.js';
import { dossiers } from './dossiers.mjs';

export const output = new URL('../../docs/bible/costumes.html', import.meta.url);

function samplesFor(records){
  const fabric={},maps={},mantles={};
  for(const row of records){
    if(!row.id || !row.universe)continue;
    const choices=expeditionMantles(row);
    if(choices.length)mantles[row.id]=choices;
    const finishes=[...wardrobeInlays(row),...wardrobeInsignia(row)];
    maps[row.id]=finishes.map(item=>{
      const key=item.stamp+'-'+(item.key==='nexus' && ['armure','machine'].includes(item.cut)?1:0);
      if(!Object.hasOwn(fabric,key)){
        const name=item.sourceName?'Insigne A.R.C.A. · '+item.sourceName.fr:item.name.fr;
        fabric[key]=[name,item.cloth,item.thread,inlaySample(item),item.key,item.mark];
      }
      return key;
    });
  }
  const tides={};
  for(const outfit of [...NEXUS_TIDES,...NEXUS_WATCH]){
    const svg=readFileSync(new URL('../../public'+outfit.src,import.meta.url),'utf8');
    if(/<(?!svg\b|g\b|path\b|circle\b|\/(svg|g|circle|path)>)|\bon\w+\s*=|href=|url\(/i.test(svg))throw Error(outfit.src);
    const plate={name:outfit.name.fr,story:outfit.story.fr,svg};
    if(NEXUS_WATCH.includes(outfit)){
      tides[outfit.heroId].watch=plate;
      continue;
    }
    const variants=['convergence','expedition','nocturne','commando'].map(key=>{
      const {matrix,layers}=fieldTailoring(outfit,key);
      return {matrix,layers};
    });
    tides[outfit.heroId]={...plate,variants};
  }
  return JSON.stringify({fabric,maps,mantles,tides}).replaceAll('<','\\u003c');
}

export function render(records) {
  const page = readFileSync(new URL('./compendium.html', import.meta.url), 'utf8');
  const data = JSON.stringify(records).replaceAll('<', '\\u003c');
  const brush=['mantlePixels','wardrobeGearPixels'].map(src=>
    readFileSync(new URL('../../src/game/'+src+'.js',import.meta.url),'utf8').replaceAll('export function ', 'function ')
  ).join('\n');
  const html = page.replace('{{PIXELS}}',()=>brush).replace('{{SAMPLES}}', () => samplesFor(records)).replace('{{DOSSIERS}}', () => data);
  if (Buffer.byteLength(html) >= 4_000_000) throw Error('Le recueil dépasse le budget de 4 Mo.');
  return html;
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const records = dossiers();
  const html = render(records);
  mkdirSync(new URL('./', output), { recursive: true });
  writeFileSync(output, html);
  console.log(records.length, 'fiches ·', Buffer.byteLength(html), 'octets');
}
