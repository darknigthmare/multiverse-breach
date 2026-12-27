import assert from 'node:assert/strict';
import test from 'node:test';
import {ExtinctionPractice,practiceTargets} from '../src/game/extinctionPractice.js';
import {extinctionFootprint} from '../src/game/extinctionAssaultHud.js';
import {constructPose} from '../src/game/extinctionConstructs.js';

function escape(drill){
  const n=drill.target.id;
  const direction=n==='extraction'?'up':['rush','sniper','last_signal'].includes(n)?'right':'down';
  const ticks=direction==='right'?17:n==='drain'?38:31;
  drill.start();
  for(let i=0;i<ticks;i++)drill.step({[direction]:true});
  assert.equal(drill.danger,false,n);
  while(drill.status==='dodge')drill.step();
  assert.equal(drill.status,'counter',n);
  assert.equal(drill.state.hp,100,n);
  return direction;
}

for(const level of ['standard','veteran'])test(level+' · every lesson accepts a real dodge and return to the firing line',()=>{
  assert.equal(practiceTargets.length,9);
  for(const entry of practiceTargets){
    const original=JSON.stringify(entry);
    const drill=new ExtinctionPractice(entry,level);
    const {strike}=drill;
    assert.equal(strike.key,entry.pattern);
    assert.equal(strike.impact-strike.started,Math.round(entry.spec.charge*(level==='standard'?1:.79)));
    assert.ok(extinctionFootprint(strike).every(poly=>poly.length>=4&&poly.every(p=>Number.isFinite(p.wx+p.wy))));
    assert.equal(constructPose(drill.state.enemies[0],drill.state.t,drill.state.assault).phase,'windup');
    assert.equal(drill.danger,true);
    drill.start();
    while(drill.active)drill.step({fire:true});
    assert.equal(drill.result,'hit');
    assert.equal(drill.score,0);
    assert.ok(drill.state.hp<100);
    drill.reset();
    escape(drill);
    while(drill.active)drill.step();
    assert.equal(drill.result,'late');
    assert.equal(drill.state.assault.hits,0);
    assert.equal(drill.state.assault.dodges,1);
    drill.reset();
    if(escape(drill)==='right'){
      assert.equal(drill.aligned,false);
      drill.step({fire:true});
      assert.equal(drill.misses,1);
      for(let j=0;j<17;j++)drill.step({left:true});
    }
    assert.equal(drill.aligned,true);
    drill.step({fire:true});
    assert.equal(drill.result,'clear');
    assert.ok(drill.score>0&&drill.score<=100);
    assert.equal(JSON.stringify(entry),original);
    const settled=JSON.stringify(drill);
    for(let i=0;i<45;i++)drill.step({fire:true});
    assert.equal(JSON.stringify(drill),settled);
  }
});
test('A timed jump clears a quake, with no free inputs or countdown changes under pause',()=>{
  const game=new ExtinctionPractice(practiceTargets.find(t=>t.id==='quake'));
  game.start();
  while(game.remaining>17)game.step();
  game.pause();
  const frozen=JSON.stringify(game);
  for(let i=0;i<150;i++)game.step({jump:true});
  assert.equal(JSON.stringify(game),frozen);
  game.start();
  game.step({jump:true});
  while(game.status==='dodge')game.step();
  assert.equal(game.status,'counter');
  assert.equal(game.state.assault.dodges,1);
  game.step({fire:true});
  assert.equal(game.result,'clear');
  game.reset();
  assert.equal(game.positions.length,1);
  assert.equal(game.impactIndex,null);
  assert.equal(game.status,'ready');
});
