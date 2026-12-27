import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { applyPlayerAppearance } from '../src/game/wardrobe.js';
import { crossingSuits } from '../src/game/crossingSuits.js';
import { getExtinctionViewLayout } from '../src/game/extinctionViewLayout.js';
import { bracerView,bracerPlacement } from '../src/game/crossingBracers.js';
import { bracerStyles } from '../src/game/crossingBracerArt.js';
import { isExtinctionCombatant,getExtinctionViewmodel } from '../src/game/extinctionContent.js';
import { getExtinctionFighterProfile } from '../src/game/extinctionFighterProfiles.js';
import { getExtinctionSchematicView } from '../src/game/extinctionSchematicView.js';

function equip(actor,guest=0) {
  return applyPlayerAppearance(actor,crossingSuits(actor)[guest].id);
}
function prepare(actor){
  const signature=getExtinctionFighterProfile(actor).signature;
  return {heroId:actor.id,runId:26,t:10,weapon:{type:'pistol',ammo:6,maxAmmo:6},
    protocols:{profile:signature,ownerId:actor.id,runId:26,activeFrames:0,cooldowns:{simple:0}}};
}
test('both Crossing suits reflect the real delivery of every eligible FPS combatant without replacing authorship',()=>{
  let actors=0,excluded=0;
  const styles=new Set();
  for(const hero of [createPlayerHero(),...HEROES_DB]){
    const state=prepare(hero);
    assert.equal(bracerView(hero,state),null);
    const before=JSON.stringify(state);
    for(const variant of [0,1]){
      const dressed=equip(hero,variant);
      const hand=bracerView(dressed,state);
      if(!isExtinctionCombatant(hero)){
        assert.equal(hand,null);
        assert.equal(bracerView(dressed,{...state,weapon:{type:'rocket'}}),null);
        excluded++;continue;
      }
      assert.equal(hand.item.heroId,hero.id);
      assert.equal(hand.item.guest,Boolean(variant));
      assert.equal(hand.view.style,getExtinctionSchematicView(state).style);
      assert.equal(hand.phase,'idle');
      assert.equal(getExtinctionViewmodel(dressed).src,'');
      styles.add(hand.view.style);
      for(const [type,style] of [['rocket','launcher'],['shotgun','scatter'],['plasma','plasma']]){
        const swap=bracerView(dressed,{...state,weapon:{type,ammo:2}});
        assert.equal(swap.view.style,style);assert.equal(swap.view.source,'pickup');
        styles.add(swap.view.style);
      }
      actors++;
    }
    assert.equal(JSON.stringify(state),before);
  }
  assert.equal(actors,1811*2);assert.equal(excluded,101*2);
  assert.deepEqual([...styles].sort(),Object.keys(bracerStyles).sort());
});
test('a stale action, source scene or borrowed costume cannot supply the projection',()=>{
  const actor=equip(HEROES_DB.find(h=>h.id==='neris_vale'));
  const state=prepare(actor);
  assert.ok(bracerView(actor,state));
  for(const changes of [{heroId:'another'},{runId:52},{protocols:null},{weapon:{type:'invalid'}}]){
    assert.equal(bracerView(actor,{...state,...changes}),null);
  }
  for(const changes of [{sourceLocked:true},{sourceSceneId:'locked'},{nonCombat:true},{universe:''},
    {activeSkin:{id:'nexus-crossing-v1:oryn_pell:home',kind:'crossing'}}]){
    assert.equal(bracerView({...actor,...changes},state),null);
  }
});
test('recoil, pickup recovery, reload and empty state follow simulation ticks even with the session paused',()=>{
  const actor=equip(HEROES_DB.find(h=>h.id==='neris_vale'),1);
  const state=prepare(actor);
  const run={...state,t:66,ammo:2,muzzle:3,lastFireTime:61,weapon:{type:'rocket',ammo:2,fireRate:2}};
  const inspect=changes=>bracerView(actor,{...run,...changes});
  assert.equal(inspect().phase,'attack');
  assert.deepEqual(inspect({paused:true}),inspect());
  assert.equal(inspect({muzzle:0}).phase,'recovery');
  assert.equal(inspect({reloadPulse:30}).phase,'reload');
  const empty={weapon:{...run.weapon,ammo:0},t:200};
  assert.equal(inspect(empty).phase,'empty');
  assert.equal(bracerView(actor,run,true).phase,'idle');
  assert.equal(bracerView(actor,{...run,...empty},true).phase,'empty');
  assert.equal(bracerView(actor,run,true).frame,0);
  assert.notEqual(inspect({reloadPulse:5}).frame,inspect({reloadPulse:30}).frame);
  state.protocols.activeSlot='simple';state.protocols.activeFrames=20;
  assert.equal(bracerView(actor,state).phase,'attack');
  state.protocols.activeSlot='secondary';
  assert.equal(bracerView(actor,state).phase,'idle');
});

test('short screens keep a readable hand inside the HUD clearance, away from the reticle',()=>{
  for(const [width,height,dock] of [[931,430,315],[844,390,290],[390,844,620],[320,220,128],[1280,920,790]]){
    const viewport={width,height,left:0,top:0};
    const layout=getExtinctionViewLayout(viewport,width,height,[
      {left:0,top:dock,width,height:height-dock},
      {left:0,top:0,width:width/3,height:50}
    ]);
    for(const vx of [-90,0,90]){
      const box=bracerPlacement(width,height,{vx},layout);
      assert.ok(box);
      assert.ok(box.x>=0&&box.y>=0&&box.x+box.w<=width+.01&&box.y+box.h<=dock-7.99);
      assert.ok(box.y>=height*.52-.01||box.x+box.w<=width/2-17.99||box.x>=width/2+17.99);
      assert.ok(Math.abs(box.w/box.h-160/140)<.001);
      assert.ok(Math.abs(box.h-140*box.scale)<.001);
      if(height>=390)assert.ok(box.y>=height*.52-.01&&box.h>=52);
    }
  }
  assert.equal(bracerPlacement(0,0,{},null),null);
  assert.equal(bracerPlacement(100,100,{},{side:[],lower:[],unitsPerCssPixel:1}),null);
});
