import { readFileSync,writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { crossingRecords } from './crossingBook.mjs';
import { SPRITE_PALETTES } from '../../src/game/spritePalette.js';

const file=src=>new URL(src,import.meta.url);
const destination=file('../../docs/bible/patrons.html');
export function patternSource(){
  const cast=crossingRecords().filter(p=>p.original);
  if(cast.length!==81||cast.some(p=>!p.delivery||p.pair.length!==2))throw Error('Missing original suits');
  const source=src=>readFileSync(file(src),'utf8').replace(/^import .*?;\n/,'')
    .replaceAll('export const ','const ').replaceAll('export function ','function ');
  const game=src=>source('../../src/game/'+src+'.js');
  const block=(src,names)=>'const {'+names+'}=(()=>{\n'+game(src)+'\nreturn {'+names+'};})();';
  const data=JSON.stringify({cast,colours:SPRITE_PALETTES}).replaceAll('<','\\u003c');
  return [game('crossingSuitArt'),game('crossingParts'),game('crossingBracerArt'),
    block('crossingEnamel','finishSuit,suitPlates,suitFinishNames'),
    block('kart/kartPilotArt','pilotActions,paintSeatedPilot,pilotSheet,pilotCell,pilotSeat,pilotPlanes'),
    block('crossingWalker','paintWalker,walkerSheet,walkCell,walkPin,walkLayers'),
    source('./patternVectors.js'),source('./packPatterns.js'),'const {cast,colours}='+data+';'].join('\n');
}
export function renderPatterns(){
  return readFileSync(file('./patterns.html'),'utf8').replace('{{SOURCE}}',()=>patternSource());
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const html=renderPatterns();
  if(process.argv.includes('--check')){
    if(html!==readFileSync(destination,'utf8'))throw Error('Rebâtir les patrons avec npm run bible:costumes');
  }else writeFileSync(destination,html);
  console.log('patrons.html · '+Buffer.byteLength(html)+' octets');
}
