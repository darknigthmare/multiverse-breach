import test from 'node:test';
import assert from 'node:assert/strict';
import { fpsStick,stickReading } from '../src/game/extinctionStick.js';
import { createSceneInputs } from '../src/game/sceneInputs.js';

test('The FPS stick has eight balanced sectors, a dead zone and hysteresis on both boundaries',()=>{
  const counts=new Map();
  for(let i=0;i<3600;i++){
    const angle=Math.PI*i/1800;
    const c=Math.cos(angle),s=Math.sin(angle);
    const raw=stickReading(1e4*c,1e4*s);
    const {mask,x,y}=raw;
    assert.ok(mask>0&&mask<=15&&(mask&3)!==3&&(mask&12)!==12);
    counts.set(mask,(counts.get(mask)||0)+1);
    assert.ok(Math.abs(1-Math.hypot(x,y))<1e-10);
    assert.equal(stickReading(.4*c,.4*s).mask,mask);
    assert.equal(stickReading(.22*c,.22*s).mask,0);
    assert.equal(stickReading(.22*c,.22*s,mask).mask,mask);
    assert.equal(stickReading(.17*c,.17*s,mask).mask,0);
    assert.equal(stickReading(-c,-s).mask,((mask&10)>>1)|((mask&5)<<1));
  }
  assert.equal(counts.size,8);
  assert.ok([...counts.values()].every(v=>v>=410&&v<=490));
  assert.equal(stickReading(1,.38,2).mask,2);
  assert.equal(stickReading(1,.38,10).mask,10);
  assert.equal(stickReading(1,.2,10).mask,2);
  assert.equal(stickReading(Infinity,1,1).mask,0);
  assert.equal(stickReading(1,NaN).mask,0);
});

function fixture(){
  const keys=['forward','back','strafeLeft','strafeRight'];
  const inputs=createSceneInputs(keys);
  const registry=new Set();
  const events=[];
  let blocked=false,mask=0;
  const root={
    getBoundingClientRect:()=>({left:333,top:460,width:100,height:100}),
    focus:()=>{},
    setPointerCapture:id=>registry.add(id),
    hasPointerCapture:id=>registry.has(id),
    releasePointerCapture:id=>registry.delete(id)
  };
  const stick=fpsStick({source:'hud',isBlocked:()=>blocked,onPaint:v=>{mask=v.mask;},
    onInput:(name,key,active)=>{
      events.push([name,key,active]);
      if(active)assert.ok(inputs.hold(name,key));
      else assert.ok(inputs.release(name));
    }});
  function event(x,y,id=0,extra={}){
    return {pointerId:id,clientX:383+50*x,clientY:510+50*y,currentTarget:root,
      pointerType:'touch',buttons:1,button:0,preventDefault:()=>{},stopPropagation:()=>{},...extra};
  }
  return {inputs,stick,registry,events,root,event,mask:()=>mask,moving:inputs.snapshot,
    pause:()=>{blocked=true;},key:(key,down)=>stick.key(event(0,0,1,{key}),down)};
}

test('Moving the thumb, shooting and releasing another pointer keep independent physical owners',()=>{
  const {inputs,stick,registry,event,mask,moving,key,events}=fixture();
  inputs.hold('keyboard:w','forward');
  stick.down(event(0,0));
  assert.deepEqual([...registry],[0]);
  stick.move(event(1,-1));
  assert.deepEqual(moving(),{forward:true,strafeRight:true});
  assert.equal(mask(),6);
  stick.down(event(-1,1,8));
  stick.move(event(-1,1,8));
  stick.up(event(1,-1,8));
  assert.equal(mask(),6);
  for(let i=0;i<500;i++)stick.move(event(1,-.38-i%7/200));
  assert.equal(events.length,2);
  key('ArrowRight',true);
  key('ArrowRight',true);
  stick.move(event(0,1));
  assert.deepEqual(moving(),{forward:true,back:true,strafeRight:true});
  stick.up(event(0,1));
  stick.up(event(0,1));
  assert.equal(mask(),0);
  assert.deepEqual(moving(),{forward:true,strafeRight:true});
  stick.clearKeys();
  key('ArrowRight',false);
  assert.deepEqual(moving(),{forward:true});
  assert.equal(registry.size,0);
  inputs.clear();
});

test('Pause, disabled inputs, mouse release outside and lost capture cannot latch movement',()=>{
  for(const [x,y] of [[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]]){
    const {stick,registry,root,event,mask,moving,key,pause}=fixture();
    stick.down(event(x,y,7,{button:2}));assert.deepEqual(moving(),{});
    stick.down(event(x,y,7)); assert.notEqual(mask(),0);
    stick.move(event(x,y,7,{pointerType:'mouse',buttons:0}));
    assert.deepEqual(moving(),{});
    stick.down(event(x,y,1));
    stick.clearKeys();
    assert.notEqual(mask(),0);
    key('ArrowLeft',true);
    stick.clear();
    assert.equal(mask(),0);
    assert.equal(registry.size,0);
    assert.deepEqual(moving(),{});
    root.setPointerCapture=()=>{throw new Error('detached contact');};
    stick.down(event(x,y,15));assert.equal(mask(),0);
    delete root.setPointerCapture;
    stick.down(event(x,y,15));assert.notEqual(mask(),0);
    pause();
    stick.move(event(x,y,15));
    stick.down(event(x,y,2));key('ArrowUp',true);stick.clear();
    assert.deepEqual(moving(),{});
  }
});
