import test from 'node:test';
import assert from 'node:assert/strict';
import { KartBudget } from '../../src/game/kart/kartBudget.js';
import { initialTier,rasterSize } from '../../src/game/graphicsProfile.js';
import { createFixedStepClock } from '../../src/game/fixedStepClock.js';

function setup(mode){
  const budget=new KartBudget();
  const doc={hidden:false,documentElement:{dataset:{gameQuality:mode}}};
  let t=0;
  function feed(n,dt){
    let tier;
    for(let i=0;i<n;i++)tier=budget.sample(t+=dt,doc);
    return tier;
  }
  return {budget,doc,feed};
}

test('A slow foreground grid can leave the line without replaying a pause or fast-forwarding',()=>{
  const original=createFixedStepClock(),clock=createFixedStepClock({tolerateStalls:true});
  for(const sample of [original,clock]){
    assert.equal(sample.advance(0),0);
    assert.equal(sample.advance(1900),0);
  }
  let t=1900,total=0;
  for(let i=0;i<32;i++){
    t+=1290+i*15;
    assert.equal(original.advance(t),0);
    const count=clock.advance(t);
    assert.equal(count,6);
    total+=count;
  }
  assert.equal(total,192);
  assert.equal(clock.advance(t+=1540,{paused:true}),0);
  assert.equal(clock.advance(t+=3500),0);
  assert.equal(clock.advance(t+=1730,{speed:.5}),3);
  assert.equal(clock.advance(t+=50000),0);
  assert.equal(clock.advance(t+=2400),0);
  clock.reset();
  assert.equal(clock.advance(t+=2400),0);
  assert.equal(clock.advance(t+=2400),0);
  assert.equal(clock.advance(t+=20),1);
  assert.equal(clock.advance(t+=2400),0);
  assert.equal(clock.advance(t-=1000),0);
  assert.equal(clock.advance(t+=2400),0);
});

test('Successive stalls reach a lower backing resolution only in auto, even with no settings saved',()=>{
  for(const mode of [undefined,'auto']){
    const {budget,doc,feed}=setup(mode);
    const native=initialTier('quality'),speed=initialTier('performance');
    assert.equal(feed(1,0),native);
    assert.equal(feed(1,3000),native);
    assert.equal(feed(1,16),native);
    assert.equal(feed(1,1720),native);
    assert.equal(feed(1,2035),speed);
    assert.equal(feed(2,340),speed);
    const reduced=feed(1,460);
    assert.ok(budget.reduced);
    assert.equal(rasterSize(1208,864,reduced).width,483);
    assert.equal(feed(29,16),reduced);
    assert.equal(feed(1,16),speed);
    assert.equal(feed(90,16).name,'balanced');
    assert.equal(feed(120,16),native);
    feed(5,1900);
    assert.equal(budget.reduced,true);
    for(const choice of ['quality','balanced','performance']){
      doc.documentElement.dataset.gameQuality=choice;
      assert.equal(feed(12,1010),initialTier(choice));
      assert.equal(budget.reduced,false);
    }
  }
});

test('Context loss, visibility and stationary photos interrupt a run of expensive frames',()=>{
  const {feed,doc,budget}=setup('auto');
  const native=initialTier('quality');
  assert.equal(feed(1,0),native);
  for(let i=0;i<12;i++){
    assert.equal(feed(1,2240),native);
    if(i%2===0)budget.interrupt();
    else {
      doc.hidden=true;
      assert.equal(feed(2,1835),native);
      doc.hidden=false;
    }
  }
  assert.equal(feed(2,16),native);
  assert.equal(feed(30,40).name,'balanced');
  assert.equal(feed(30,30).name,'performance');
  budget.reset('auto');
  assert.equal(feed(6,10100),native);
});
