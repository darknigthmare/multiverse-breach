import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles, advanceMosaicPlayer, planMosaicPath, isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { districtTrial, districtTrialStride, interactDistrictTrial, openArch, startDistrictTrial,
  stepDistrictTrial, trialPoint, trialRecord, trialReading } from '../src/game/mosaicDistrictTrials.js';

const make = (name, open = false) => {
  const d = districts.find(d => d.universe === name);
  const layout = getMosaicCityLayout(d, {cityRelays:{[d.id]:{A:open,B:open}}});
  const obstacles = [...getMosaicLayoutObstacles(layout), ...getMosaicSceneObstacles(d, d.zones)];
  const trial = districtTrial(d,layout,scenicStops(d,layout,obstacles,open ? 'en':'fr'));
  return {d, trial, obstacles};
};

const seed = {cityPhotos:{other:['sign']}, districtTrials:{future:{version:5}}, cityFlows:{track:{out:{ms:100,chain:1}}}};
function play(world, progress = seed, dt = 25) {
  const {d,trial,obstacles} = world;
  let run = startDistrictTrial(trial,d.id,progress);
  const state = {player:{...d.spawn},obstacles,keys:{},npcs:[]};
  let ticks = 0;
  while (run) {
    const current = trialPoint(run);
    const n = run.next;
    state.destination = current;
    assert.ok(!isMosaicPositionBlocked(current,obstacles), d.universe+' '+current.fr);
    assert.ok(planMosaicPath(state.player,current,d,obstacles).length,d.universe+' '+current.fr);
    do {
      assert.ok(++ticks < 5000,d.universe+' stalled at '+current.en);
      const from = {...state.player};
      advanceMosaicPlayer(state,d,dt,districtTrialStride(run,from));
      const change = current.interact
        ? !state.destination && interactDistrictTrial(run,progress,d.id,state.player,obstacles)
        : stepDistrictTrial(run,progress,{districtId:d.id,elapsedMs:dt,from,to:state.player,obstacles});
      if (change) {
        run = change.run;
        if (change.progress) progress = normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(change.progress)));
      }
    } while (run && run.next===n);
    if (run && trial.id !== 'motorball') {
      const resumed = startDistrictTrial(trial,d.id,progress);
      assert.equal(resumed.next,run.next);
      run = resumed;
    }
  }
  assert.equal(trialRecord(progress,d.id,trial).complete,true);
  for (const key of ['cityPhotos','cityFlows']) assert.deepEqual(progress[key],seed[key]);
  assert.deepEqual(progress.districtTrials.future,seed.districtTrials.future);
  return progress;
}

test('airlock uses continuous stationary time and ignores invalid or paused steps', () => {
  const world = make('GTFO');
  const {d,trial,obstacles} = world;
  let run = startDistrictTrial(trial,d.id,seed);
  const p = trialPoint(run);
  const step = {districtId:d.id, elapsedMs:50, from:p,to:p,obstacles};
  for (let n=0;n<21;n++) run = stepDistrictTrial(run,seed,step).run;
  assert.equal(run.held,1050);
  assert.match(trialReading(run,p,obstacles,'fr').title,/95 %/);
  for (const bad of [{elapsedMs:0},{elapsedMs:100},{from:d.spawn},{districtId:'elsewhere'}])
    assert.equal(stepDistrictTrial(run,seed,{...step,...bad}),null);
  assert.equal(stepDistrictTrial(run,seed,{...step,to:{...p,x:p.x+1}}).run.held,0);
  assert.equal(stepDistrictTrial(run,seed,step).run.next,1);
  play(world);
  play(make('GTFO',true));
});

test('seven tuned arches require interaction and can only carry a player standing at an unlocked arch', () => {
  const world = make('Hexen');
  const {d,trial,obstacles} = world;
  const run = startDistrictTrial(trial,d.id,seed);
  assert.equal(new Set(trial.points.map(p=>p.color)).size,7);
  const [a,b] = trial.points;
  assert.equal(interactDistrictTrial(run,seed,d.id,b,obstacles),null);
  assert.equal(interactDistrictTrial(run,seed,'other',a,obstacles),null);
  assert.equal(interactDistrictTrial(run,seed,d.id,{x:a.x+42,y:a.y},[{x:a.x+20,y:a.y-10,w:4,h:20}]),null);
  const saved = play(world);
  play(make('Hexen',true));
  const hop = (player,id,status,progress=saved) => openArch(trial,{player,obstacles,...status},d.id,progress,id);
  assert.equal(hop(a,b.id,{},seed),null);
  assert.equal(hop(a,a.id),null);
  assert.equal(hop(d.spawn,b.id),null);
  assert.equal(hop(a,'out-of-map'),null);
  const occupied = {npcs:[{...b,hero:{id:123}}]};
  assert.equal(hop(a,b.id,occupied),null);
  assert.equal(hop(a,b.id,{...occupied,pendingInteraction:{type:'npc',id:123}}),null);
  assert.equal(districtTrial(d,{},[]),null);
  for (const active of ['flowRun','relayRun','trialRun']) assert.equal(hop(a,b.id,{[active]:run}),null);
  for (const src of trial.points) for (const target of trial.points)
    if (src !== target) assert.equal(hop(src,target.id),target);
});

test('Motorball times the complete lap including pit service and keeps all sectors from the fastest attempt', () => {
  const world=make('Gunnm');
  const {trial,d,obstacles}=world;
  assert.equal(trial.points.length,16);
  let run = startDistrictTrial(trial,d.id,seed);
  const start = trialPoint(run);
  const frame = {districtId:d.id, elapsedMs:50, from:start,to:start,obstacles};
  run = stepDistrictTrial(run,seed,frame).run;
  assert.equal(run.next,1);
  assert.equal(stepDistrictTrial(run,seed,frame).run.ms,0);
  assert.ok(districtTrialStride(run,start) > districtTrialStride(run,d.spawn));
  assert.equal(stepDistrictTrial(run,seed,{...frame,to:trial.points[2]}),null);
  const box = trial.points.findIndex(p=>p.hold);
  const pit = {...run,next:box,started:true,ms:10000,held:950};
  const parked = {...frame,from:trialPoint(pit),to:trialPoint(pit)};
  assert.equal(stepDistrictTrial(pit,seed,parked).run.next,box+1);
  assert.equal(stepDistrictTrial(pit,seed,{...parked,to:{...parked.to,x:parked.to.x+2}}).run.held,0);
  const slow = play(world,seed,50);
  const saved = play(make('Gunnm',true),seed,1000/60);
  const lap = trialRecord(saved,d.id,trial);
  assert.ok(lap.splits[0]>0 && lap.splits[1]>lap.splits[0] && lap.bestMs>lap.splits[1]+1000);
  const best = trialRecord(slow,d.id,trial).bestMs < lap.bestMs ? slow : saved;
  const slower = {...run,started:true,ms:90000,next:trial.points.length-1,splits:[14000,25000]};
  const result = stepDistrictTrial(slower,best,{...frame,from:{...start,x:start.x+1}});
  assert.equal(result.event,'finish');
  assert.equal(result.record,false);
  assert.equal(result.progress,undefined);
  assert.deepEqual(trialRecord({districtTrials:{[d.id]:{id:'motorball',splits:[1,3,2]}}},d.id,trial),{next:0});
});

test('all fifty local itineraries use distinct scenery and resume between every action in both languages', async t => {
  const { localErrands } = await import('../src/game/mosaicLocalErrands.js');
  const { getCityAtlasIndex, filterCityAtlas } = await import('../src/game/mosaicCityAtlas.js');
  const names = Object.keys(localErrands);
  assert.equal(names.length,50);
  let progress = seed;
  for (const name of names) {
    const entry = make(name);
    assert.equal(entry.trial.points.length,3,name);
    assert.equal(new Set(entry.trial.points.map(p=>p.id)).size,3);
    for (const p of entry.trial.points) assert.ok(p.fr && p.en && p.fr!==p.en, name);
    progress = play(entry,progress);
    play(make(name,true));
  }
  const index = getCityAtlasIndex(districts,progress);
  const open = filterCityAtlas(index,{filter:'unfinishedTrials'});
  assert.equal(open.length,3);
  assert.equal(filterCityAtlas(index,{filter:'challenges'}).length,53);
  assert.equal(filterCityAtlas(index,{filter:'challenges',query:'absence en 3-3'})[0].district.universe,'Another');
  assert.equal(filterCityAtlas(getCityAtlasIndex([open[0].district],progress),{filter:'challenges'}).length,1);
  t.diagnostic('150 actions, closed and open gates, 53 challenges in atlas');
});
