import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { worksiteRoute } from './fixtures/worksiteRoute.mjs';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import {
  advanceMosaicPlayer, getMosaicSceneObstacles, isMosaicPositionBlocked, isMosaicSegmentClear, planMosaicPath
} from '../src/game/mosaicCityRuntime.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import {
  trialSummary, commandCounter, districtTrial, interactDistrictTrial, trialInReach, trialPoint, trialReading, visitWorksite
} from '../src/game/mosaicDistrictTrials.js';
import { filterCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { counterOutfit } from '../src/game/mosaicCounter.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import {
  enterWorksite, equippedBrooch, transactWorksite, verifyWorksite, wingEntrance, wingForDoor,
  worksiteFor, worksitePlan, worksiteRecord, worksiteStep
} from '../src/game/mosaicWorksites.js';

const worlds=districts.filter(d=>d.universe);
const claim=(site,expert,moves=worksiteRoute(site,expert))=>({
  type:'finishWorksite',world:site.world,door:site.id,moves,expert
});

test('both wings are accessible from the street with each shortcut state',t=>{
  let arrivals=0,steps=0;
  for(const d of worlds)for(const open of [false,true]){
    const progress={cityRelays:{[d.id]:{A:open,B:open}}};
    const layout=getMosaicCityLayout(d,progress);
    const obstacles=[...getMosaicSceneObstacles(d,d.zones),...getMosaicLayoutObstacles(layout)];
    const lang=open?'en':'fr';
    const trial=districtTrial(d,layout,scenicStops(d,layout,obstacles,lang));
    assert.equal(layout.gate.opened,open);
    for(const wing of [0,1]){
      const run=visitWorksite(trial,d,layout,obstacles,wing);
      const label=d.universe+' #'+wing+' '+lang;
      assert.ok(run?.site && run.counter && run.roomOnly && !run.depths,label);
      const point=trialPoint(run);
      assert.equal(wingForDoor(d.universe,point.id),wing,label);
      const target=wingEntrance(layout.landmarks.find(l=>l.id===point.id),wing);
      assert.deepEqual({x:point.x,y:point.y},target,label);
      assert.equal(isMosaicPositionBlocked(point,obstacles),false,label);
      const path=planMosaicPath(d.spawn,point,d,obstacles);
      assert.deepEqual(path.at(-1),target,label);
      for(const [i,p] of path.entries())assert.ok(isMosaicSegmentClear(path[i-1]||d.spawn,p,obstacles),label);
      const state={player:{...d.spawn},keys:{},npcs:[],obstacles,destination:point};
      for(let f=0;f<800 && state.destination;f++){
        advanceMosaicPlayer(state,d,50);
        steps++;
      }
      assert.equal(state.destination,null,label);
      assert.ok(trialInReach(run,state.player,obstacles),label);
      assert.ok(trialReading(run,state.player,obstacles,lang).title.includes(run.site.name[+open]),label);
      const cmd=claim(run.site,false);
      assert.equal(interactDistrictTrial(run,progress,d.id,state.player,obstacles,cmd),null,label);
      assert.equal(commandCounter(run,progress,d.id,d.spawn,obstacles,cmd),null,label);
      assert.equal(commandCounter(run,progress,d.id,state.player,obstacles,{type:'wearSuit'}),null,label);
      const earned=commandCounter(run,progress,d.id,state.player,obstacles,cmd);
      assert.equal(earned?.cityWorksites[d.id][wing].normal,cmd.moves,label);
      assert.equal(earned.cityRelays,progress.cityRelays,label);
      assert.equal(earned.districtTrials,undefined,label);
      arrivals++;
    }
  }
  assert.equal(arrivals,2100);
  t.diagnostic(arrivals+' walks, '+steps+' frames');
});

test('both ranks are solvable, replayed and saved independently for every entrance',t=>{
  const counts={},boards=new Set();
  for(const {id,universe} of worlds){
    const room=interiorFor(universe);
    let progress={cityOutfit:{suit:'keep'}};
    for(const wing of [0,1]){
      const site=worksiteFor(room,wing);
      const transact=cmd=>transactWorksite(progress,id,room,wing,cmd);
      const normal=claim(site,false),master=claim(site,true);
      const pin={type:'wearBrooch',world:universe,door:site.id};
      counts[site.kind]=(counts[site.kind]||0)+1;
      for(const pair of [site.location,site.caption,site.name,site.destination,site.article])
        assert.ok(pair[0] && pair[1],universe);
      for(const cmd of [normal,master]){
        const plan=worksitePlan(site,cmd.expert);
        boards.add(JSON.stringify({...plan,site:null}));
        const moves=cmd.moves;
        assert.ok(verifyWorksite(plan,moves),universe);
        assert.ok(!verifyWorksite(plan,moves.slice(1)),universe);
        assert.ok(!verifyWorksite(plan,moves+moves[0]),universe);
        assert.ok(!verifyWorksite(plan,moves.repeat(plan.limit)),universe);
        const s=enterWorksite(plan);
        assert.equal(worksiteStep(plan,s,'constructor'),s);
        assert.equal(worksiteStep(plan,{...s,turn:plan.limit},moves[0]).turn,plan.limit);
      }
      assert.equal(transact(master),null);
      assert.equal(transact(pin),null);
      assert.equal(transact({...normal,expert:0}),null);
      assert.equal(transact({...normal,world:'wrong'}),null);
      assert.equal(transact({...normal,door:worksiteFor(room,1-wing).id}),null);
      assert.equal(transactWorksite(progress,'wrong',room,wing,normal),null);
      progress=transact(normal);
      assert.equal(transact(pin),null);
      progress=transact(master);
      assert.deepEqual(transact(normal),progress);
      progress=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(transact(pin))));
      assert.deepEqual(worksiteRecord(progress,id,room,wing),{normal:normal.moves.length,master:master.moves.length});
      assert.equal(equippedBrooch(progress),site);
      assert.equal(counterOutfit(progress).brooch.wing,wing);
      assert.equal(equippedBrooch(transact(pin)),null);
      assert.equal(progress.cityOutfit.suit,'keep');
      for(const patch of [{normal:''},{master:'broken'},{world:'wrong'},{door:'wrong'}]){
        const entry={...progress.cityWorksites[id][wing],...patch};
        assert.equal(equippedBrooch({...progress,cityWorksites:{[id]:{[wing]:entry}}}),null);
      }
    }
    assert.ok(worksiteRecord(progress,id,room,0).master);
  }
  assert.equal(boards.size,2100);
  assert.deepEqual(counts,{beam:262,current:263,cargo:282,glide:243});
  t.diagnostic(boards.size+' distinct starting configurations');
});

test('atlas groups validated services, available masteries and brooches by district',()=>{
  const district=worlds[0],room=interiorFor(district.universe);
  const site=worksiteFor(room,0);
  const list=(progress,filter,query='')=>filterCityAtlas({
    entries:[{district,views:[],challenge:trialSummary(district,progress,'fr')},{district:{},views:[]}]
  },{filter,query}).length;
  const normal=transactWorksite({},district.id,room,0,claim(site,false));
  const mastered=transactWorksite(normal,district.id,room,0,claim(site,true));
  assert.equal(list({},'services'),1);
  assert.equal(list({},'masterWings'),0);
  assert.equal(list(normal,'masterWings',site.name[0]),1);
  assert.equal(list(normal,'masterWings',worksiteFor(room,1).name[0]),0);
  assert.equal(list(normal,'pins'),0);
  assert.equal(list(mastered,'masterWings'),0);
  assert.equal(list(mastered,'pins'),1);
  assert.equal(list(mastered,'services'),1);
  const second=worksiteFor(room,1);
  assert.equal(list(transactWorksite(mastered,district.id,room,1,claim(second,false)),'services'),0);
  for(const mutation of [{world:worlds[1].universe},{normal:'?'},{master:'?'}]){
    const fake=structuredClone(mastered);
    Object.assign(fake.cityWorksites[district.id][0],mutation);
    assert.equal(list(fake,'pins'),0);
  }
});
