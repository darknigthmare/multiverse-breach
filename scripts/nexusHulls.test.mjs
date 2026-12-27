import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { fieldUniforms } from '../src/game/expeditionMantles.js';
import { sentinelFor } from '../src/game/crewSentinel.js';
import { hullsFor, resolveHull, hullPose } from '../src/game/nexusHullPlans.js';
import { applyPlayerAppearance, wardrobeSelectionStatus, wardrobeAccessories } from '../src/game/wardrobe.js';
import { writeNexusGear } from '../src/game/wardrobeAccessories.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';

const actors=[createPlayerHero(),...HEROES_DB];
const wearers=actors.filter(actor=>hullsFor(actor).length);

test('two full original alternatives per active stand-in over five mechanical builds',()=>{
  const models=actors.flatMap(hullsFor);
  assert.equal(wearers.length,19);
  assert.equal(models.length,38);
  for(const field of ['id','name','story'])assert.equal(new Set(models.map(item=>item[field].fr||item[field])).size,38);
  assert.equal(new Set(models.map(item=>item.build)).size,5);
  for(const hero of actors){
    const choices=hullsFor(hero);
    const fallback=sentinelFor(hero);
    assert.equal(choices.length,fallback?2:0);
    for(const choice of choices){
      assert.equal(choice.agent,fallback.suit.name);
      assert.equal(choice.gear,fallback.suit.gear);
      assert.equal(resolveHull(hero,choice.id),choice);
      assert.equal(resolveHull({...hero,universe:'wrong'},choice.id),null);
      assert.equal(resolveHull({...hero,sourceSceneId:'locked'},choice.id),null);
      assert.equal(resolveHull({...hero,sourceLocked:true},choice.id),null);
      assert.equal(resolveHull(hero,choice.id+':swap'),null);
      assert.equal(resolveHull(wearers.find(h=>h!==hero),choice.id),null);
    }
  }
});

test('both bodies survive the save envelope and retain gameplay, colour and independent accessories',()=>{
  const knownHeroIds=actors.map(hero=>hero.id);
  for(const hero of wearers){
    const id=hero.id;
    for(const choice of hullsFor(hero)){
      const beacon=wardrobeAccessories(hero)[0].id;
      const key=writeNexusGear(hero,{outfit:choice.id,beacon,wake:null});
      const saved=sanitizeSaveCore({heroSkins:{[id]:key},unlockedHeroes:[id]}, {knownHeroIds});
      const dressed=applyPlayerAppearance(hero,saved.heroSkins[id],{}, {paletteId:SPRITE_PALETTES[0].id});
      assert.equal(dressed.sentinelId,choice.id,id);
      assert.equal(dressed.nexusGear.beacon.id,beacon);
      assert.equal(dressed.stats,hero.stats);
      assert.equal(dressed.special,hero.special);
      assert.equal(dressed.spritePalette.id,SPRITE_PALETTES[0].id);
      assert.equal(wardrobeSelectionStatus(hero,key),'CREW_BODY');
      assert.equal(applyPlayerAppearance(hero,key,{}, {sourceLocked:true}),hero);
    }
    assert.equal(wardrobeSelectionStatus(hero,sentinelFor(hero).id),'CREW_SENTINEL');
    assert.equal(wardrobeSelectionStatus(hero,fieldUniforms(hero)[0].id),'ADAPTED_UNIFORM');
  }
});

test('eight action rows honour cast impact and freeze the collapsed pose',()=>{
  ['idle','run','jump','attack','special','defense','hit','dead'].forEach((state,row)=>{
    assert.equal(hullPose({state},0).row,row);
  });
  assert.equal(hullPose({state:'ko'},0).frame,7);
  assert.equal(hullPose({state:'cast',presentationProgress:.75,presentationImpactProgress:.75},0).frame,4);
  assert.equal(hullPose({state:'move'},4).frame,1);
});
