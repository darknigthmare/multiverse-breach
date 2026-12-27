import test from 'node:test';
import assert from 'node:assert/strict';
import { KartLesson } from '../../src/game/kart/kartSchool.js';
import { makePassages } from '../../src/game/kart/kartPassages.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { getKartForHero } from '../../src/game/kart/kartRoster.js';

const tracks=Object.values(getKartUniverseTracks());
const follow=run=>{
  const side=run.marks.length===0?run.plan.gates[0].side:0;
  run.step({laneAssist:true,left:side===-1,right:side===1});
};

test('both practice sections of every circuit use the actual gates, require steering, and are passable at 60 Hz',t=>{
  let sections=0,longest=0,poor=100,best=0;
  const forks=new Set();
  for(const track of tracks){
    const before=JSON.stringify(track);
    const run=new KartLesson(track.id);
    for(const n of [0,1]){
      const key=track.universe+' '+n;
      const real=makePassages(track).gates[n];
      run.restart(n);
      const [lead,finish]=run.plan.gates;
      assert.deepEqual(finish,{...real,id:1,side:0});
      assert.ok(finish.name.every(v=>v&&!['Pont','Bridge','Tunnel'].includes(v)),key);
      forks.add(lead.side);
      const e=run.engine;
      assert.equal(e.practice,true);
      assert.equal(e.opponents.length,0);
      assert.equal(e.objective,null);
      assert.equal(e.trial,null);
      assert.equal(e.rally,null);
      assert.equal(e.track.itemBoxes.length,0);
      assert.equal(e.track.hazards.length,0);
      const mark=e.projectRoadObject(lead,lead.index);
      assert.ok(mark,key);
      const ground=e.projectRallyRoad(run.plan.distance[0],lead.side*.25);
      assert.ok(Math.hypot(mark.x-ground.x,mark.y-ground.y)<.01,key);
      run.start();
      while(run.phase==='drive')run.step({laneAssist:true});
      assert.equal(run.score,0,key);
      assert.equal(run.reason,'wide',key);
      assert.equal(run.marks.length,1);
      run.restart();
      run.start();
      while(run.phase==='drive')follow(run);
      assert.equal(run.reason,'clear',key);
      assert.equal(run.marks.length,2,key);
      assert.ok(run.score>=1&&run.score<=100);
      assert.ok(run.marks.every(m=>m.hit&&Math.abs(m.across)<=m.gate.radius));
      assert.equal(run.score,Math.round(run.marks.reduce((sum,m)=>sum+m.score,0)*.5));
      assert.equal(e.finishReported,false);
      assert.equal(e.player.finished,false);
      assert.equal(e.player.item,null);
      assert.equal(e.fragmentsCollected,0);
      assert.ok(run.samples.length<=721);
      longest=Math.max(longest,run.samples.length-1);
      poor=Math.min(poor,run.score);best=Math.max(best,run.score);
      sections++;
    }
    run.dispose();
    assert.equal(run.samples.length,0);
    assert.equal(JSON.stringify(track),before,track.id);
  }
  assert.equal(forks.size,2);
  assert.equal(sections,1050);
  t.diagnostic(JSON.stringify({sections,longest,poor,best}));
});

test('the recording is a read-only projection of the selected car, and a suspended player cannot move it',()=>{
  const spec=getKartForHero('neris_vale');
  const run=new KartLesson(tracks[0].id,spec,1);
  assert.equal(run.engine.player.kartSpec.heroId,spec.heroId);
  run.step({left:true});
  assert.equal(run.samples.length,1);
  run.start();
  for(let n=0;n<41;n++)follow(run);
  run.pause();
  const snapshot=JSON.stringify(run.samples);
  for(let n=0;n<200;n++)run.step({down:true});
  assert.equal(JSON.stringify(run.samples),snapshot);
  assert.equal(run.stateAt(6),run.engine);
  run.start();
  while(run.phase==='drive')follow(run);
  assert.equal(run.reason,'clear');
  const receipt=JSON.stringify({samples:run.samples,player:run.engine.player,score:run.score});
  for(let j=run.samples.length-1;j>=0;j-=2){
    const posed=run.stateAt(j);
    assert.notEqual(posed,run.engine);
    assert.equal(posed.player.x,run.samples[j].x);
    assert.equal(posed.passages.seen,run.samples[j].seen);
    assert.ok(Number.isFinite(run.cue(j).distance));
    posed.getPlayerRoadAnchor();
    run.step({left:true});
  }
  assert.equal(JSON.stringify({samples:run.samples,player:run.engine.player,score:run.score}),receipt);
  run.restart(0);run.start();
  for(let j=0;j<800;j++)run.step({down:true});
  assert.equal(run.reason,'timeout');
  assert.equal(run.score,0);
  assert.equal(run.samples.length,721);
  run.dispose();
});
