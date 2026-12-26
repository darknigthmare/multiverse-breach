// Compact edition of the same host and support assignments as the costume bible.
import { readFileSync,writeFileSync } from 'node:fs';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { motifs } from './bibleCostumes/motifs.mjs';
import { ateliers, atelierFor } from './bibleCostumes/ateliers.mjs';
const hosts=Object.fromEntries(Object.entries(ateliers).map(([id,[host,,,,base,trim]])=>[id,[host,base,trim]]));
const wearers={};
for(const actor of [createPlayerHero(),...HEROES_DB]){
  const {id,universe}=actor;
  const [cut,motif]=motifs[id];
  const index=[...id].reduce((n,ch)=>(Math.imul(n,31)+ch.charCodeAt(0))>>>0,7);
  const dest=atelierFor(actor,cut,motif,index>>>5);
  const station=Object.keys(ateliers).find(k=>ateliers[k]===dest);
  if(!station || dest[0]===universe || Object.hasOwn(wearers,id))throw Error(id);
  wearers[id]=[universe,cut,station];
}
const text=JSON.stringify({hosts,wearers})+'\n';
const file=new URL('../src/game/wardrobeInlayPlans.json',import.meta.url);
if(process.argv.includes('--check')){
  if(readFileSync(file,'utf8')!==text)throw Error('Run node scripts/buildWardrobeInlays.mjs');
}else writeFileSync(file,text);
console.log(Object.keys(wearers).length,'supports and',Object.keys(hosts).length,'hosts');
