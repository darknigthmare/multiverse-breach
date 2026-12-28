import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER,getKartHero } from '../../src/game/kart/kartRoster.js';
import { gridUniform,readGridUniform,saveGridUniform } from '../../src/game/kart/kartDriverPalette.js';
import { loadingSuit } from '../../src/game/kart/kartDriverSeat.js';
import { pilotAction,pilotActions } from '../../src/game/kart/kartPilotArt.js';
import { startingRivals } from '../../src/game/kart/kartStartingGrid.js';
import { lessonResolution } from '../../src/game/kart/kartClassroom.js';
import { KartLesson } from '../../src/game/kart/kartSchool.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';

test('Each grid choice dresses the four actual drivers independently, with the original tuning and paint',()=>{
  let fitted=0;
  for(const car of KART_ROSTER){
    const hero=getKartHero(car.heroId);
    assert.equal(gridUniform(car,'wardrobe',hero),car);
    for(const choice of ['home','cross']){
      const player=gridUniform(car,choice,hero);
      assert.equal(player.crossingDriver,'nexus-crossing-v1:'+hero.id+':'+choice);
      const unfit=spec=>{
        const {gridSuit,crossingDriver,...chassis}=spec;
        assert.equal(gridSuit,choice);
        assert.equal(crossingDriver,'nexus-crossing-v1:'+spec.heroId+':'+choice);
        return chassis;
      };
      assert.deepEqual(unfit(player),car);
      const dressed=startingRivals(car.universe,player);
      assert.deepEqual(dressed.map(r=>({...r,kartSpec:unfit(r.kartSpec)})),startingRivals(car.universe,car));
      fitted++;
    }
    for(const extra of [{universe:'Other'},{id:'missing'},{sourceSceneId:'lock'},{sourceLocked:true}]){
      assert.equal(gridUniform(car,'home',{...hero,...extra}),car);
    }
  }
  assert.equal(fitted,3824);
});

test('The crew preference is local, untrusted values and blocked storage leave the current wardrobe in place',()=>{
  const data=new Map();
  const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  for(const mode of ['home','cross','wardrobe','invalid']){
    assert.equal(saveGridUniform(mode,storage),true);
    assert.equal(readGridUniform(storage),mode==='invalid'?'wardrobe':mode);
  }
  const broken={getItem(){throw Error();},setItem(){throw Error();}};
  assert.equal(saveGridUniform('home',broken),false);
  assert.equal(readGridUniform(broken),'wardrobe');
  assert.equal(data.size,1);
});

test('Tilt, drift, jump, boost and braking respond to the vehicle state, with a still alternative',()=>{
  const poses=[{},{steerInput:-1},{steerInput:1},{steerInput:-1,drift:.5},{steerInput:1,drift:.5},
    {boost:.1},{brakeInput:true,boost:.2},{air:.5,boost:1},{air:.5,spin:1}];
  assert.equal(poses.length,pilotActions.length);
  for(const [k,p] of poses.entries()){
    assert.equal(pilotAction(p),k);
    assert.equal(pilotAction(p,true),0);
  }
});

test('A school replay reproduces braking and steering in both views without mutating its final time',()=>{
  const spec=KART_ROSTER[0];
  const pilot=gridUniform(spec,'home',getKartHero(spec.heroId));
  const lesson=new KartLesson(Object.values(getKartUniverseTracks())[0].id,pilot,0);
  lesson.start();
  for(let j=0;j<20;j++)lesson.step({right:true});
  lesson.step({down:true});
  const moment=lesson.samples.length-1;
  for(let i=0;i<725 && lesson.phase==='drive';i++)lesson.step();
  assert.equal(lesson.phase,'result');
  const end=lesson.engine.time;
  assert.equal(pilotAction(lesson.stateAt(moment).player),6);
  assert.equal(pilotAction(lesson.stateAt(moment-1).player),2);
  assert.equal(lesson.engine.time,end);
  lesson.restart();
  assert.equal(pilotAction(lesson.engine.player),0);
  lesson.dispose();
});

test('The retro classroom renders to physical screen size without changing its 16:9 mathematical projection',()=>{
  for(const [css,dpr,w] of [[320,1,320],[390,1,400],[390,2,784],[320,3,960],[1280,2,960],[0,2,960],[1,1,320]]){
    assert.deepEqual(lessonResolution(css,dpr),[w,w*9/16]);
    for(const scale of [.61,.81,1]){
      const [x,y]=lessonResolution(css,dpr,scale);
      assert.ok(x>=320&&x<=w&&x*9===y*16);
    }
  }
});

test('The loading pose is the same original pilot, never a substitute for an unresolved identity',()=>{
  let provisional=0, guarded=0;
  for (const spec of KART_ROSTER) {
    const suit=loadingSuit(spec);
    if (!suit) { guarded++; continue; }
    provisional++;
    assert.equal(suit.heroId,spec.heroId);
    assert.equal(suit.universe,spec.universe);
    assert.equal(suit.crossingDriver,'nexus-crossing-v1:'+spec.heroId+':home');
    const {gridSuit,crossingDriver,...unchanged}=suit;
    assert.equal(gridSuit,'home');
    assert.ok(crossingDriver);
    assert.deepEqual(unchanged,spec);
    for(const invalid of [{heroId:'unknown'},{universe:'studio'},{sourceSceneId:'lock'},
      {sourceLocked:true},{crossingDriver:suit.crossingDriver},{driverSprite:null},
      {driverSprite:{identity:'someone-else'}},{vehicleIdentity:{...spec.vehicleIdentity,model:'other'}},
      {vehicleIdentity:{...spec.vehicleIdentity,sourceKind:'other'}}]){
      assert.equal(loadingSuit({...spec,...invalid}),null);
    }
  }
  assert.equal(provisional,81);
  assert.equal(guarded,1831);
});
