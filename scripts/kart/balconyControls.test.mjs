import test from 'node:test';
import assert from 'node:assert/strict';
import { balconyControls } from '../../src/game/kart/balconyControls.js';
import { cityCourier } from '../../src/game/kart/balconyLaunch.js';
import { BalconyLap } from '../../src/game/kart/balconyLap.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { applyKartLivery } from '../../src/game/kart/kartLivery.js';
import { walkingCrew } from '../../src/game/walkingCrew.js';

test('the city fits the borrowed original suit and the garage keeps paint through restart',()=>{
  let fitted=0;
  for(const pilot of walkingCrew()){
    for(const suit of pilot.pair){
      const car=cityCourier({localStorage:{getItem:()=>suit.id}});
      assert.equal(car.heroId,pilot.id);
      assert.equal(car.crossingDriver,suit.id);
      fitted++;
    }
  }
  assert.equal(fitted,162);
  const fallback=cityCourier({get localStorage(){throw Error('disabled');}});
  assert.equal(fallback.heroId,'arca_mirelle');
  const spec=applyKartLivery(fallback,{id:'test',color:'#f06944'});
  const lap=new BalconyLap(Object.keys(getKartUniverseTracks())[0],spec);
  for(let i=0;i<2;i++){
    assert.deepEqual(lap.engine.player.kartSpec.livery,spec.livery);
    assert.equal(lap.engine.player.kartSpec.crossingDriver,fallback.crossingDriver);
    lap.restart();
  }
  lap.dispose();
});

function target(){
  const hooks=new Map();
  return {
    addEventListener:(name,fn)=>hooks.set(name,fn),
    removeEventListener:(name,fn)=>{if(hooks.get(name)===fn)hooks.delete(name);},
    fire:(name,e)=>hooks.get(name)?.({target:{},preventDefault(){},stopPropagation(){},...e}),
    count:()=>hooks.size
  };
}

test('pad starts neutral, unrelated thumbs stay held, key release follows code and all hooks leave',()=>{
  const win=target(),root=target(),commands=[];
  root.ownerDocument={defaultView:win,activeElement:root};
  root.focus=()=>{};
  root.contains=v=>root===v;
  const input=balconyControls(root,{},()=>true,k=>commands.push(k));
  const pad={index:0,id:'balcony',buttons:[],mapping:'standard',axes:[1,0]};
  input.tick([pad]);
  assert.equal(input.waitForNeutral(),true);
  assert.equal(input.read().lane,0);
  pad.axes[0]=0;
  input.tick([pad]);
  assert.equal(input.waitForNeutral(),false);
  pad.axes[0]=-.9;
  pad.buttons[5]={pressed:true};
  input.tick([pad]);
  assert.equal(input.read().lane,-1);
  assert.equal(input.read().drift,true);
  input.tick([]);
  assert.deepEqual(commands,['pause']);
  assert.equal(input.read().drift,false);
  const press=(pointerId,pedal)=>root.fire('pointerdown',{
    button:0,pointerId,target:{closest:()=>({dataset:{pedal}})}
  });
  press(7,'left');press(8,'up');press(17,'left');
  assert.equal(input.read().lane,-1);
  assert.equal(input.read().gas,true);
  root.fire('pointercancel',{pointerId:7});
  assert.equal(input.read().lane,-1);
  root.fire('lostpointercapture',{pointerId:8});
  assert.equal(input.read().gas,false);
  root.fire('pointerup',{pointerId:17});
  root.fire('keydown',{key:'q',code:'KeyA'});
  root.fire('keydown',{key:'a',code:'KeyQ'});
  win.fire('keyup',{key:'A',code:'KeyA'});
  assert.equal(input.read().lane,-1);
  win.fire('keyup',{key:'Q',code:'KeyQ'});
  assert.equal(input.read().lane,0);
  root.fire('keydown',{key:'d',code:'KeyD'});
  input.stop();
  assert.equal(input.read().lane,0);
  input.dispose();
  assert.equal(root.count()+win.count(),0);
});
