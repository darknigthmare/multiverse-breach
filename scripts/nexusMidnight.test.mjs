import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { NEXUS_MIDNIGHT, nexusOutfitsFor, resolveNexusOutfit } from '../src/game/nexusEditions.js';
import { patrolSvg } from '../src/game/nexusPatrolArt.js';
import { midnightPose } from '../src/game/nexusPatrolFrames.js';
import { getHeroSpriteSheetSources } from '../src/game/spriteAssets.js';
import { writeNexusGear } from '../src/game/wardrobeAccessories.js';
import { applyPlayerAppearance, wardrobeAccessories, wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { filterWardrobeEntries } from '../src/game/wardrobeProduction.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';

const actors=[createPlayerHero(),...HEROES_DB];

test('the 81 couriers retain the identity, face and tools of the corresponding original wearers',()=>{
  assert.equal(NEXUS_MIDNIGHT.length,81);
  assert.equal(new Set(NEXUS_MIDNIGHT.map(d=>d.patrol.brooch)).size,24);
  assert.equal(new Set(NEXUS_MIDNIGHT.map(d=>d.patrol.body)).size,6);
  assert.equal(new Set(NEXUS_MIDNIGHT.map(d=>d.patrol.night[0])).size,9);
  assert.equal(new Set(NEXUS_MIDNIGHT.map(d=>d.patrol.night[1])).size,8);
  for(const locale of ['fr','en'])for(const field of ['story','name']){
    assert.equal(new Set(NEXUS_MIDNIGHT.map(d=>d[field][locale])).size,81);
  }
  assert.equal(filterWardrobeEntries(NEXUS_MIDNIGHT,'messagers de minuit').length,81);
  const knownHeroIds=actors.map(actor=>actor.id);
  for(const item of NEXUS_MIDNIGHT){
    const hero=actors.find(a=>a.id===item.heroId);
    const collection=nexusOutfitsFor(hero);
    assert.equal(collection.length,4);
    assert.equal(collection[3],item);
    for(const field of ['hair','face','tool'])assert.equal(item.patrol[field],collection[2].patrol[field]);
    assert.ok(item.patrol.brooch>=0);
    assert.equal(resolveNexusOutfit({...hero,universe:'wrong'},item.id),null);
    assert.equal(resolveNexusOutfit({...hero,id:'wrong'},item.id),null);
    const [beacon,wake]=wardrobeAccessories(hero);
    const key=writeNexusGear(hero,{outfit:item.id,beacon:beacon.id,wake:wake.id});
    const save=sanitizeSaveCore({heroSkins:{[hero.id]:key},unlockedHeroes:[hero.id]}, {knownHeroIds});
    const dressed=applyPlayerAppearance(hero,save.heroSkins[hero.id],{}, {paletteId:SPRITE_PALETTES[0].id});
    assert.equal(dressed.nexusOutfitId,item.id);
    assert.equal(dressed.nexusGear.beacon.id,beacon.id);
    assert.equal(dressed.nexusGear.wake.id,wake.id);
    assert.equal(dressed.spritePalette.id,SPRITE_PALETTES[0].id);
    assert.equal(dressed.special,hero.special);
    assert.equal(dressed.stats,hero.stats);
    assert.equal(wardrobeSelectionStatus(hero,key),'ANIMATED_COURIER');
    assert.equal(applyPlayerAppearance(hero,key,{}, {sourceLocked:true}),hero);
    for(const context of ['nexus','melee','auto'])assert.equal(getHeroSpriteSheetSources(dressed,context)[0],item.src);
  }
});

test('each courier has a distinct complete first silhouette and four separable drawing planes',async()=>{
  const masks=new Set();
  for(const {patrol,src} of NEXUS_MIDNIGHT){
    const svg=await readFile(new URL('../public'+src,import.meta.url));
    assert.equal(svg.toString(),patrolSvg(patrol,0,0));
    const mask=(await sharp(svg).extractChannel('alpha').raw().toBuffer()).map(x=>Number(x>90));
    masks.add(mask.toString('base64'));
    assert.equal(Math.floor(mask.lastIndexOf(1)/240),292);
    const paths=layer=>patrolSvg(patrol,4,4,layer).match(/<path [^>]+>/g);
    assert.deepEqual(['back','body','gear','light'].flatMap(paths),paths('all'));
  }
  assert.equal(masks.size,81);
});

test('all eight rows articulate in eight steps with the combat impact sampled from the live action',()=>{
  for(const [row,state] of ['idle','run','attack','defense','special','hit','jump','dead'].entries()){
    assert.equal(midnightPose({state},0).row,row);
    const rig=NEXUS_MIDNIGHT[row].patrol;
    assert.equal(new Set(Array.from({length:8},(_,k)=>patrolSvg(rig,row,k))).size,8);
  }
  assert.deepEqual(midnightPose({state:'dead'},8),{row:7,col:7});
  assert.deepEqual(midnightPose({state:'cast',presentationProgress:.65,presentationImpactProgress:.65},840),{row:4,col:4});
});
