import test from 'node:test';
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {nexusStandIn} from '../src/game/nexusStandIns.js';
import {getQuarantinedCanonSprite} from '../src/game/runtimeSpriteQuarantine.js';
import {fieldMove, specialFrame} from '../src/game/nexusStandInMoves.js';
import {crewGrid, crewRows, drawCrewCell} from '../src/game/nexusStandInRenderer.js';
import {SPRITE_PALETTES} from '../src/game/spritePalette.js';

register('./sourceSceneTestLoader.mjs',import.meta.url);
const {standInFrame}=await import('./paletteFallbackAudit.mjs');
const {HEROES_DB}=await import('../src/game/heroes.js');
const {beginMeleeSuper,tickMeleeCombatActor}=await import('../src/game/melee/meleeCombatRuntime.js');
const {EngineRpg}=await import('../src/game/engineRpg.js');
const entries=HEROES_DB.map(actor=>[actor,nexusStandIn(getQuarantinedCanonSprite(actor))]).filter(([,suit])=>suit);
const frames=Array.from({length:crewGrid.frames},(_,i)=>i);

test('19 different trajectories, articulated bodies, back gear, and local effect tracks',()=>{
  assert.equal(entries.length,19);
  const tracks=new Set(),gestures=new Set();
  for(const [actor,suit] of entries){
    tracks.add(JSON.stringify(frames.map(i=>fieldMove(suit.gear,i))));
    const moves=frames.map(i=>standInFrame({...actor,state:'special'},'nexus',i*4));
    assert.equal(new Set(moves.map(m=>JSON.stringify(m))).size,8,suit.name);
    const layer=(key,i,skin)=>{
      const tiles=[];
      const ctx={
        save(){},restore(){},translate(){},scale(){},
        fillRect(...rect){tiles.push([this.fillStyle,...rect]);}
      };
      drawCrewCell(ctx,suit,skin,'special',i,key);
      return tiles;
    };
    for(const i of frames){
      const combined=layer('all',i);
      assert.deepEqual(combined,['gear','body','effects'].flatMap(key=>layer(key,i)));
      const skin=layer('body',i,SPRITE_PALETTES[1]),base=layer('body',i);
      assert.notDeepEqual(base,skin);
      assert.deepEqual(base.map(t=>t.slice(1)),skin.map(t=>t.slice(1)),suit.name);
    }
    gestures.add(JSON.stringify(frames.map(i=>layer('effects',i).map(t=>t.slice(1)))));
  }
  assert.equal(tracks.size,19);
  assert.equal(gestures.size,19);
  assert.deepEqual(crewRows.map(([name])=>name),['idle','run','jump','attack','special','defense','hit','dead']);
});

test('Melee super hits on the actor’s own impact frame once, then relinquishes the pose',()=>{
  for(const [hero,suit] of entries){
    const actor={...hero,state:'idle',currentHp:100,specialCharge:100,grounded:true,facing:1};
    assert.ok(beginMeleeSuper(actor,{name:'Crew check',duration:.9,hitAt:.32}),suit.name);
    assert.equal(actor.specialCharge,0);
    const expected=standInFrame({...hero,state:'special'},'melee',16);
    let hits=0;
    for(let i=0;i<60;i++){
      tickMeleeCombatActor(actor,1/60,{resolveActionHit(unit){
        hits++;
        assert.equal(specialFrame(unit,0),4);
        assert.deepEqual(standInFrame(unit,'melee',837),expected);
        return 1;
      }});
    }
    assert.equal(hits,1);
    assert.equal(actor.action,null);
    assert.notEqual(actor.state,'special');
  }
});

test('RPG cast time, interrupted animation, early or late impact and end-of-battle freeze',()=>{
  for(const [hero] of entries){
    const live={...hero,currentHp:100,state:'special',rpgSpecialDurationTicks:80,stateTimer:44,rpgSpecialImpactProgress:.45};
    const view=over=>EngineRpg.prototype.getRpgPresentationActor.call({gameOver:over},live);
    const before=structuredClone(live);
    assert.deepEqual(standInFrame(view(false),'rpg',71),standInFrame({...hero,state:'special'},'rpg',16));
    assert.deepEqual(standInFrame(view(true),'rpg',73),standInFrame({...hero,state:'special'},'rpg',28));
    assert.deepEqual(live,before);
    const hurt={...live,state:'hit'};
    assert.deepEqual(standInFrame(hurt,'rpg',7),standInFrame({...hero,state:'hit'},'rpg',7));
  }
  for(const impact of [.1,.45,.6,.93]){
    const phases=Array.from({length:201},(_,i)=>specialFrame({presentationProgress:i/200,presentationImpactProgress:impact},0));
    assert.equal(phases[Math.round(200*impact)],4);
    assert.deepEqual([...new Set(phases)],frames);
  }
  assert.equal(specialFrame({presentationProgress:NaN},8),2);
});

test('Tactics uses its 35-tick turn or source action without polling a wall clock',()=>{
  const actor={gridX:1,gridY:0,state:'special'};
  const phases=Array.from({length:35},(_,i)=>specialFrame({...actor,stateTimer:35-i},500));
  assert.deepEqual([...new Set(phases)],frames);
  const source={...actor,stateTimer:2,sourceTacticsActionWave16:{elapsed:.8,duration:1,hitAt:.8}};
  assert.equal(specialFrame(source,14),4);
});
