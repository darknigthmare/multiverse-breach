import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { applyPlayerAppearance,wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';
import { crossingSuits,crossingFittings,resolveCrossingSuit,wornCrossingSuit,crossingPose } from '../src/game/crossingSuits.js';
import { applyDriverPalettes,crossingDriverDirection } from '../src/game/kart/kartDriverPalette.js';
import { kartWorldMatrix } from '../src/game/kart/kart3DMath.js';
import { planInlay } from '../src/game/wardrobeInlays.js';

const actors=[createPlayerHero(),...HEROES_DB];
const suits=actors.flatMap(crossingSuits);
test('two sealed field suits per dossier, matched to the actual visiting workshop',()=>{
  assert.equal(actors.length,1912);
  assert.equal(suits.length,3824);
  assert.equal(new Set(suits.map(a=>a.id)).size,suits.length);
  assert.equal(new Set(suits.map(a=>a.host)).size,24);
  assert.equal(new Set(suits.map(a=>a.cut)).size,10);
  assert.equal(new Set(suits.map(a=>a.finish)).size,6);
  const fitted=actors.filter(a=>Object.hasOwn(crossingFittings,a.id));
  assert.equal(fitted.length,81);
  assert.equal(new Set(fitted.map(a=>crossingSuits(a)[0].rig.join())).size,81);
  for (const actor of actors) {
    const [home,guest]=crossingSuits(actor);
    assert.equal(home.host,'Nexus de Convergence');
    assert.equal(guest.host,planInlay(actor,'cross').host);
    assert.notEqual(guest.host,actor.universe);
    assert.notEqual(guest.rig[0],home.rig[0]);
    assert.notEqual(guest.rig[2],home.rig[2]);
    for (const item of [home,guest]) {
      assert.ok(item.name.fr && item.name.en);
      assert.ok(item.rig.every((v,k)=>Number.isInteger(v)&&v>=0&&v<[12,12,8,8][k]));
      assert.equal(resolveCrossingSuit(actor,item.id),item);
      for(const field of [{sourceLocked:true},{sourceSceneId:'intro'},{universe:'foreign'}]) {
        const locked={...actor,...field};
        assert.deepEqual(crossingSuits(locked),[]);
        assert.equal(resolveCrossingSuit(locked,item.id),null);
      }
    }
  }
});

test('both suits survive a saved palette and cannot transfer gameplay, identity or stats',()=>{
  const knownHeroIds=actors.map(a=>a.id),paletteId=SPRITE_PALETTES[0].id;
  for (const [i,actor] of actors.entries()) {
    const {id}=actor;
    const foreign=actors[(i+1)%actors.length];
    for(const piece of crossingSuits(actor)){
      const raw={heroSkins:{[id]:piece.id},heroPalettes:{[id]:paletteId},unlockedHeroes:[id]};
      const save=sanitizeSaveCore(JSON.parse(JSON.stringify(raw)),{knownHeroIds});
      const equipped=applyPlayerAppearance(actor,save.heroSkins[id],{}, {paletteId:save.heroPalettes[id]});
      assert.equal(equipped.spritePalette.id,paletteId);
      assert.equal(equipped.stats,actor.stats);
      assert.equal(equipped.special,actor.special);
      assert.equal(wornCrossingSuit(equipped),piece);
      assert.equal(wornCrossingSuit({...equipped,id:'battle-proxy',sourceHeroId:id}),piece);
      assert.equal(wornCrossingSuit({...equipped,sourceLocked:true}),null);
      assert.equal(wardrobeSelectionStatus(actor,piece.id),'CROSSING_SUIT');
      assert.equal(applyPlayerAppearance(actor,piece.id,{}, {sourceLocked:true}),actor);
      assert.equal(applyPlayerAppearance(foreign,piece.id,{}),foreign);
      assert.equal(resolveCrossingSuit(actor,piece.id+'x'),null);
      const car={heroId:id,universe:actor.universe,color:'#ee0505',stats:{grip:5}};
      const [painted]=applyDriverPalettes([car],[equipped]);
      assert.equal(painted.crossingDriver,piece.id);
      assert.equal(painted.spritePalette.id,paletteId);
      assert.equal(painted.color,car.color);
      assert.equal(painted.stats,car.stats);
      assert.equal(applyDriverPalettes([car],[{...equipped,sourceSceneId:'locked'}])[0],car);
    }
  }
});

test('poses follow impact, clamp a fall and retain a readable reduced-motion pose',()=>{
  for (const [row,state] of ['idle','walk','air','attack','special','parry','hit','dead'].entries()){
    assert.equal(crossingPose({state},0,false)[0],row);
    assert.deepEqual(crossingPose({state},8,true),crossingPose({state},152,true));
  }
  assert.deepEqual(crossingPose({state:'special',action:{elapsed:8,duration:20,hitAt:8}},1,false),[4,4]);
  assert.deepEqual(crossingPose({state:'ko'},140,false),[7,7]);
  assert.deepEqual(crossingPose({state:'unknown'},NaN,false),[0,0]);
});

test('the eight pilot facings follow the actual car, not the fixed track heading',()=>{
  const p={x:22,y:63,angle:0};
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    const eye=[p.x-110*Math.cos(a),30,p.y+110*Math.sin(a)];
    assert.equal(crossingDriverDirection(kartWorldMatrix(p),eye),i);
  }
  const drift={...p,angle:.32,steerInput:1,drift:1};
  const eye=[-120,80,p.y];
  assert.notEqual(crossingDriverDirection(kartWorldMatrix(drift),eye),0);
});
