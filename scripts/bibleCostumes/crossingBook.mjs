import { readFileSync,writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { HEROES_DB } from '../../src/game/heroes.js';
import { createPlayerHero } from '../../src/game/playerHero.js';
import { crossingSuits,crossingFittings } from '../../src/game/crossingSuits.js';
import { getExtinctionFighterProfile } from '../../src/game/extinctionFighterProfiles.js';
import { isExtinctionCombatant } from '../../src/game/extinctionContent.js';
import { primaryStyle } from '../../src/game/extinctionSchematicView.js';
import { SPRITE_PALETTES } from '../../src/game/spritePalette.js';

export function crossingRecords(){
  return [createPlayerHero(),...HEROES_DB].map(actor=>({
    id:actor.id,name:actor.name,world:actor.universe,original:!!crossingFittings[actor.id],
    delivery:isExtinctionCombatant(actor)?primaryStyle(getExtinctionFighterProfile(actor).signature?.actions?.simple?.kind):null,pair:crossingSuits(actor)
  }));
}
const art=new URL('../../src/game/crossingSuitArt.js',import.meta.url);
const template=new URL('./crossings.html',import.meta.url);
export const crossingOutput=new URL('../../docs/bible/passeurs.html',import.meta.url);
export function crossingSource(){
  const data=JSON.stringify({cast:crossingRecords(),colours:SPRITE_PALETTES}).replaceAll('<','\\u003c');
  const source=url=>readFileSync(url,'utf8').replace(/^import .*?;\n/,'')
    .replaceAll('export const ','const ').replaceAll('export function ','function ');
  const bracer=source(new URL('../../src/game/crossingBracerArt.js',import.meta.url));
  const pilot=source(new URL('../../src/game/kart/kartPilotArt.js',import.meta.url));
  const walker=source(new URL('../../src/game/crossingWalker.js',import.meta.url));
  const code=source(art)+'\n'+bracer+'\nconst {pilotActions,paintSeatedPilot,pilotSheet}=(()=>{\n'+pilot+
    '\nreturn {pilotActions,paintSeatedPilot,pilotSheet};})();'+
    '\nconst {paintWalker,walkerSheet,walkRows}=(()=>{\n'+walker+
    '\nreturn {paintWalker,walkerSheet,walkRows};})();';
  return code+'\nconst {cast,colours}='+data+';\n';
}
export function renderCrossingBook(){
  const html=readFileSync(template,'utf8').replace('{{SOURCE}}',()=>crossingSource());
  if(Buffer.byteLength(html)>=4000000)throw Error('Atelier supérieur à 4 Mo.');
  return html;
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const html=renderCrossingBook();
  if(process.argv.includes('--check')){
    if(html!==readFileSync(crossingOutput,'utf8'))throw Error('Rebâtir les passeurs avec npm run bible:costumes');
  }else writeFileSync(crossingOutput,html);
  console.log('passeurs.html · '+Buffer.byteLength(html)+' octets');
}
