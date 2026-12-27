import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { kartTopography } from '../../src/game/kart/kartTopography.js';
import { startGantry } from '../../src/game/kart/kartGantry.js';
import { launchSignal,catchLaunch,launchEarly,launchLate,startTime } from '../../src/game/kart/kartLaunch.js';
import { KartLesson } from '../../src/game/kart/kartSchool.js';
import { EngineRace } from '../../src/game/engineRace.js';

globalThis.Image=class {complete=false;naturalWidth=0;};
const tracks=Object.values(getKartUniverseTracks());
test('The 525 gates fit the same drivable corridor. Start lights are tagged on both sides and panels stay separate',t=>{
  const silhouettes=new Set();
  const counts=[];
  for(const track of tracks){
    const plan=kartTopography(track),{gate,signs}=startGantry(track,track.environment,plan);
    assert.ok(signs.positions.length);
    const bulbs=new Set();
    counts.push(gate.positions.length/9);
    for(const piece of [gate,signs]){
      assert.equal(piece.positions.length,piece.normals.length);
      assert.equal(piece.colors.length*3,piece.positions.length*4);
      assert.ok([...piece.positions,...piece.colors,...piece.normals].every(Number.isFinite));
      for(let i=0,k=3;i<piece.positions.length;i+=3,k+=4){
        const x=piece.positions[i],y=piece.positions[i+1],z=piece.positions[i+2];
        assert.ok(y>=-14&&y<102&&Math.abs(z)<12,track.universe);
        if(y<44)assert.ok(Math.abs(x)>track.roadWidth/2,track.universe);
        if(piece.colors[k]>1){
          assert.ok(Math.abs(x)<15&&y>46&&y<54);
          bulbs.add(piece.colors[k]*Math.sign(z));
        }
      }
    }
    assert.deepEqual(bulbs,new Set([-2,-3,-4,2,3,4]));
    silhouettes.add(JSON.stringify([gate.positions,gate.colors]));
  }
  t.diagnostic('Vertices and colour variants '+silhouettes.size+' · triangles '+Math.min(...counts)+'…'+Math.max(...counts));
  assert.equal(silhouettes.size,525);
});

test('The throttle must cross the interval, including after releasing an early press. Braking cancels an armed launch',()=>{
  for(const countdown of [launchLate,launchEarly,1.5,startTime]){
    assert.equal(catchLaunch({countdown},true,false),false);
  }
  assert.equal(catchLaunch({countdown:.45},true,false),true);
  assert.equal(catchLaunch({countdown:.45,launchHeld:true},true,false),false);
  assert.equal(catchLaunch({countdown:.05,startBoostWindow:true},true,false),true);
  assert.equal(catchLaunch({countdown:.05,startBoostWindow:true},true,true),false);
  assert.equal(launchSignal({countdown:.45,launchHeld:true}).id,'release');
  assert.equal(launchSignal({countdown:.45}).id,'go');
  assert.equal(launchSignal({countdown:.45,startBoostWindow:true}).id,'hold');
  assert.equal(launchSignal({countdown:.12}).id,'late');
  assert.equal(launchSignal({countdown:0,time:0}).id,'clear');
  assert.equal(launchSignal({countdown:0,time:1}).id,'off');
});

test('All 525 grids support a perfect start, a false start and recovery. Replay preserves both lamps and input',t=>{
  let runs=0;
  for(const track of tracks){
    const lesson=new KartLesson(track.id,undefined,2);
    const e=lesson.engine;
    const start=e.player.x;
    for(const [key,control] of [
      ['early',()=>({up:true})],
      ['launch',n=>({up:n>1.5||n<.455})],
      ['late',n=>({up:n<.16})],
      ['released',n=>({up:n<.455&&n>.14})],
      ['brake',n=>({up:n<.455,down:n<.12})],
      ['idle',()=>({})],
      ['launch',n=>({throttle:n<.455?.7:0})]
    ]){
      lesson.restart(2);
      assert.equal(e.launchHeld,false);
      assert.equal(e.countdown,startTime);
      assert.equal(lesson.cue().signal.id,'one');
      lesson.start();
      while(lesson.phase==='drive'&&lesson.samples.length<162)lesson.step(control(e.countdown));
      assert.equal(lesson.reason,key);
      const success=key==='launch';
      assert.equal(e.startBoostWindow,success);
      assert.equal(e.player.x,start);
      assert.equal(e.player.speed,success?176:0);
      assert.equal(e.player.boost,success?.95:0);
      assert.equal(lesson.score,success?100:0);
      assert.equal(lesson.cue(1).signal.id,lesson.samples[1].launchHeld?'release':'one');
      const sample=lesson.stateAt(140);
      assert.equal(launchSignal(sample).id,lesson.cue(140).signal.id);
      if(success){
        assert.equal(launchSignal(sample).id,'hold');
        assert.equal(launchSignal(lesson.stateAt(126)).id,'go');
      }
      assert.equal(lesson.cue().signal.id,'clear');
      assert.equal(e.countdown,0);assert.ok(!e.finished);
      runs++;
    }
    lesson.restart(0);
    assert.equal(e.launchLesson,false);
    assert.equal(e.startBoostWindow,false);
    assert.equal(lesson.plan.gates.length,2);
    lesson.dispose();
  }
  assert.equal(runs,3675);
  t.diagnostic(runs+' launches across '+tracks.length+' grids');
});

test('Training and the race agree at every countdown tick, including a manual pause',()=>{
  const id=tracks[0].id;
  const school=new KartLesson(id,undefined,2),race=new EngineRace(960,540,undefined,id);
  school.start();
  for(let n=0;race.countdown>0&&n<162;n++){
    const up=n<56||n>=129;
    const keys={up};
    if(n===100){
      const seconds=school.engine.countdown;
      school.pause();school.step({up:true});school.step();
      assert.equal(school.engine.countdown,seconds);
      school.start();
    }
    race.setInput(keys);race.update(1/60);
    school.step(keys);
    assert.equal(race.countdown,school.engine.countdown);
    assert.equal(launchSignal(race),launchSignal(school.engine));
    assert.equal(race.startBoostWindow,school.engine.startBoostWindow);
  }
  assert.equal(school.reason,'launch');
  assert.ok(race.player.speed>170&&race.player.boost>.9);
  race.dispose();school.dispose();
});

test('The retro camera frames the crown and the lamp board on the grid, then eases into a normal chase',()=>{
  for(const track of tracks){
    const lesson=new KartLesson(track.id,undefined,2);
    const e=lesson.engine;
    const {p}=e.getProjectedTrackSegments().ornaments.find(entry=>entry.gantry);
    assert.ok(p.y-p.roadScale*(.71+.28*p.t)*102>44,track.universe);
    assert.ok(p.y-p.roadScale*44>200,track.universe);
    const grid=e.getRearRoadVisualWidth(p.t);
    e.launchLesson=false;
    for(const time of [0,.001,.12,.25,.5,.52,.9]){
      const previous=e.getRearRoadVisualWidth(p.t);
      e.time=time;
      const next=e.getRearRoadVisualWidth(p.t);
      assert.ok(next>=grid&&next>=previous&&next<grid*2.7);
      if(time===.9)assert.equal(previous,next);
    }
    lesson.dispose();
  }
});
