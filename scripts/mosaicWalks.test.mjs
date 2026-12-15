import test from 'node:test';
import assert from 'node:assert/strict';
import { districts, obstaclesFor } from './fixtures/mosaicDistricts.mjs';
import { getMosaicCityLayout, MOSAIC_DISTRICT_SIZE } from '../src/game/mosaicCityLayout.js';
import { discoverPromenade } from '../src/game/mosaicCityAtlas.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { isMosaicSegmentClear, isMosaicPositionBlocked, advanceMosaicPlayer } from '../src/game/mosaicCityRuntime.js';

const worlds = districts.filter(d=>d.universe);
const village = worlds.find(d=>d.universe==='Naruto');

test('Konoha has three passable bridges with solid riverbanks in between, and accessible Academy, baths and training lane', () => {
  const layout = getMosaicCityLayout(village);
  const obstacles = obstaclesFor(village);
  assert.deepEqual(MOSAIC_DISTRICT_SIZE,{worldW:2880,worldH:1800});
  assert.equal(layout.flow.points.length,5);
  for(const name of ['office','academy','ramen','bath','training']) {
    const b=layout.landmarks.find(p=>p.id===name);
    assert.ok(b && isMosaicPositionBlocked(b,obstacles),name);
    assert.ok(!isMosaicPositionBlocked({x:b.x,y:b.y+b.h/2+26},obstacles),name);
  }
  for(const y of [511,1053,1540]) assert.ok(isMosaicSegmentClear({x:1900,y},{x:2160,y},obstacles));
  for(const y of [373,730,1250,1706]) assert.ok(!isMosaicSegmentClear({x:1900,y},{x:2160,y},obstacles));
  assert.equal(discoverPromenade({},layout,{districtId:village.id,distance:0}),null);
  const stop=layout.promenades[0], from={x:stop.x-2,y:stop.y};
  assert.equal(discoverPromenade({},layout,{districtId:village.id,distance:55,from,to:stop,obstacles}),null);
  assert.equal(discoverPromenade({},layout,{districtId:village.id,distance:2,from,to:stop,
    obstacles:[{x:stop.x-1,y:stop.y-1,w:2,h:2}]}),null);
});

test('three stops per world are stamped only through movement, survive a save and never reset the original atlas', t=>{
  const oldAtlas = { [village.id]:['horizon','showcase','residents'] };
  let progress={cityAtlas:oldAtlas}, count=0;
  for(const room of worlds) {
    const layout=getMosaicCityLayout(room);
    assert.equal(layout.promenades.length,3,room.universe);
    const obstacles=obstaclesFor(room);
    const state={player:{...room.spawn},obstacles};
    for (const goal of layout.promenades) {
      state.destination = goal;
      for(let f=0;f<1050 && state.destination;f++) {
        const from={x:state.player.x,y:state.player.y};
        const distance=advanceMosaicPlayer(state,room,50);
        const step={districtId:room.id,distance,from,to:state.player,obstacles,tick:f*3};
        const visit=discoverPromenade(progress,layout,step);
        if(visit) {
          progress=visit.progress;
          assert.equal(discoverPromenade(progress,layout,step),null);
          count++;
        }
      }
      assert.ok(Math.hypot(goal.x-state.player.x,goal.y-state.player.y)<3,room.universe+' '+goal.id);
    }
    assert.ok(getMosaicCityLayout(room,progress).promenades.every(p=>p.seen));
  }
  const save=sanitizeSaveCore(JSON.parse(JSON.stringify({activityProgress:{mosaicCharacterMissions:progress}})));
  const restored=normalizeMosaicCharacterMissions(save.activityProgress.mosaicCharacterMissions);
  assert.deepEqual(restored.cityAtlas,oldAtlas);
  assert.deepEqual(restored.cityPromenades,progress.cityPromenades);
  assert.equal(count,worlds.length*3);
  t.diagnostic(count+' promenade stamps earned and restored');
});
