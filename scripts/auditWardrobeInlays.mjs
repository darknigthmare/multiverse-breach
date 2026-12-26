import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { getHeroSpriteSheetSources,getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { getQuarantinedCanonSprite } from '../src/game/runtimeSpriteQuarantine.js';
import { nexusStandIn } from '../src/game/nexusStandIns.js';
import { wardrobeInsignia } from '../src/game/wardrobe.js';
import { planInlay,inlayKeys,embroiderSheet } from '../src/game/wardrobeInlays.js';

const hash=buffer=>createHash('sha256').update(buffer).digest('hex');
const failures=[];
let actors=0,standIns=0,sheets=0,comparisons=0;
sharp.concurrency(1);
for(const actor of [createPlayerHero(),...HEROES_DB]){
  const paths=new Set(['nexus','melee','rpg','tactics'].map(c=>getHeroSpriteSheetSources(actor,c)[0]).filter(Boolean));
  if(!paths.size){
    assert.ok(nexusStandIn(getQuarantinedCanonSprite(actor)));
    standIns++;
    continue;
  }
  const options=[...inlayKeys.map(k=>planInlay(actor,k)),...wardrobeInsignia(actor)];
  for(const path of paths){
    const layout=getSpriteSheetLayout(path);
    const {data,info:{width,height}}=await sharp((process.env.PALETTE_PUBLIC_DIR||'public')+path)
      .resize(384,384,{fit:'inside',kernel:'nearest',withoutEnlargement:true})
      .toColourspace('srgb').ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const seen=new Set([hash(data)]);
    for(const item of options){
      const samples=Buffer.from(data);
      const n=embroiderSheet(samples,width,height,layout,item);
      const digest=hash(samples);
      if(!n || seen.has(digest))failures.push({id:actor.id,path,key:item.id||item.key,n});
      seen.add(digest);
      for(let j=3;j<samples.length;j+=4)if(samples[j]!==data[j])throw Error('alpha '+actor.id);
      comparisons++;
    }
    sheets++;
  }
  actors++;
  if(actors%200===0)console.log(actors,failures.length);
}
console.log({actors,standIns,sheets,comparisons,failures:failures.length},failures.slice(0,20));
assert.equal(failures.length,0);
