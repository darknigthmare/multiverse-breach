import test from 'node:test';
import assert from 'node:assert/strict';
import { classroomScenery } from '../../src/game/kart/kartClassroom.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { KartLesson } from '../../src/game/kart/kartSchool.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';

test('During a run and a replay the two scenery switches keep every recorded sample and the live position',()=>{
  const roster=KART_ROSTER.find(k=>k.heroId==='neris_vale');
  const id=Object.values(getKartUniverseTracks()).find(t=>t.universe===roster.universe).id;
  const dataset={gameCoachwork:'0',gameQuarters:'0'};
  for(let i=0;i<3;i++){
    const run=new KartLesson(id,roster,i),e=run.engine,raw=e.track;
    const appearance=classroomScenery(e,{documentElement:{dataset}});
    const fingerprint=()=>JSON.stringify([run.samples,run.score,run.marks,run.phase,run.reason,e.time,e.player,e.passages]);
    assert.equal(appearance({}),null);
    assert.equal(e.track,raw);
    const start=fingerprint();
    assert.equal(appearance({quarters:true,coachwork:true}),buildCoachMesh);
    const quarter=e.track.environment.quarter;
    assert.equal(quarter.sites.length,9);
    assert.ok(quarter.passages.seal);
    assert.ok(e.coachView.active(e.player));
    assert.equal(fingerprint(),start);
    run.start();
    for(let n=0;n<1152&&run.phase==='drive';n++){
      run.step({laneAssist:true});
      if(n%31)continue;
      const before=fingerprint();
      const enabled=n%62!==0;
      appearance({quarters:enabled,coachwork:!enabled});
      assert.equal(e.track.environment.quarter,enabled?quarter:undefined);
      assert.equal(fingerprint(),before);
    }
    assert.equal(run.phase,'result');
    const before=fingerprint();
    for(const frame of [8,0,run.samples.length-1,4]){
      const current=run.samples[frame];
      for(const quarters of [true,false,true])for(const coachwork of [false,true]){
        appearance({quarters,coachwork});
        const pose=run.stateAt(frame);
        assert.equal(pose.time,current.time);
        assert.equal(pose.track.environment.quarter,quarters?quarter:undefined);
        assert.equal(!!pose.coachView,coachwork);
        assert.equal(fingerprint(),before);
      }
    }
    appearance({});
    assert.equal(e.track,raw);
    assert.ok(!e.coachView);
    run.dispose();
  }
});
