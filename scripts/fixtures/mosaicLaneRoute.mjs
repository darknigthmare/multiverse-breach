import assert from 'node:assert/strict';
import { enterLanes,laneGoal,lanePath,laneStep,replayLane } from '../../src/game/mosaicLanes.js';

export function route(plan,done,vote) {
  let s=enterLanes(plan,done),moves='';
  while(!s.finish) {
    const {at,action}=laneGoal(plan,s);
    const path=lanePath(plan,s,at);
    assert.notEqual(path,null,[plan.world,s.room,s.at,at].join(' · '));
    assert.notEqual(action,'X',plan.world);
    for(const key of path+(action==='vote'?vote:action)) {
      s=laneStep(plan,s,key);
      moves+=key;
      assert.ok(s,plan.world+' '+moves);
    }
  }
  assert.equal(s.finish,vote);
  assert.deepEqual(replayLane(plan,moves,done),s);
  return moves;
}
