import test from 'node:test';
import assert from 'node:assert/strict';
import {districts} from './fixtures/mosaicDistricts.mjs';
import {getMosaicCityLayout} from '../src/game/mosaicCityLayout.js';
import {localClimate} from '../src/game/mosaicCityClimate.js';
import {causticTile,shadeFacade,standing,streetLight,streetSun} from '../src/game/mosaicStreetLight.js';
import {MOSAIC_PERSON_FOOT_OFFSET} from '../src/game/mosaicCityRuntime.js';

const worlds=districts.filter(d=>d.universe);
const home=worlds.find(d=>d.universe==='Thalassa Mnémique');

test('only freestanding decor can cast onto the road and every profile gets a solar arc',()=>{
  let coast=0,total=0;
  const families=new Set();
  for(const d of worlds){
    const layout=getMosaicCityLayout(d,{});
    const props=layout.landmarks.filter(standing);
    assert.ok(props.length>=30&&props.length<=41,d.universe);
    assert.equal(props.some(p=>p.kind==='gate'),false);
    assert.equal(new Set(props.map(p=>p.id)).size,props.length);
    total+=props.length;
    const profile=localClimate(d,750).profile;
    families.add(profile.family);
    const [rise,mid,set,night]=[390,750,1110,1335].map(t=>streetSun(localClimate(d,t),false));
    assert.ok(rise.slope>0&&set.slope<0&&Math.abs(mid.slope)<1e-8);
    assert.ok(Math.abs(rise.slope+set.slope)<1e-8);
    assert.ok(mid.shadow>rise.shadow&&rise.shadow>night.shadow);
    assert.ok(mid.glass===0&&night.glass===1&&night.contact>mid.contact);
    if(mid.water){
      coast++;
      assert.ok(mid.reflection>0&&mid.caustics>night.caustics&&night.caustics>0);
    }else assert.equal(rise.caustics,0);
    assert.deepEqual(streetSun(localClimate(d,1439),false),streetSun(localClimate(d,1440),false));
  }
  assert.deepEqual([worlds.length,families.size,coast,total],[525,27,35,18202]);
});

test('rain weakens shadows and brings up the mirror over twelve minutes, independently of missions',()=>{
  const dry=Object.freeze({...localClimate(home,720),profile:{family:'village'},weather:'rain',previous:'clear'});
  const [a,b,c]=[0,6,12].map(i=>streetSun({...dry,absolute:720+i,minute:720+i}));
  assert.equal(a.reflection,0);
  assert.ok(c.reflection>b.reflection&&b.reflection>a.reflection);
  assert.ok(c.shadow<b.shadow&&b.shadow<a.shadow);
  assert.equal(streetSun({...dry,absolute:732},false).reflection,0);
  assert.equal(streetSun({...dry,absolute:732},false).shadow,a.shadow);
  assert.equal(streetSun({...dry,absolute:732,weather:'eclipse'}).reflection,0);
  assert.equal(streetSun({...dry,absolute:732,weather:'mist'}).caustics,0);
  assert.equal(streetSun({...dry,absolute:732,weather:'clear',previous:'rain'}).reflection,0);
});

test('refracted light concentrates in a minority of cells and is repeatable without random state',()=>{
  const tile=causticTile();
  assert.equal(tile.length,128*128*4);
  assert.deepEqual(tile,causticTile());
  const alpha=tile.filter((_,i)=>i%4===3);
  assert.ok(alpha.some(v=>v>100));
  assert.ok(Math.max(...alpha)<=126);
  assert.ok(alpha.filter(v=>v===0).length>alpha.length/2);
  assert.ok(alpha.filter(v=>v>0).length>alpha.length/8);
});

test('a standard frame or unlit lobby neither samples the screen nor allocates a surface',()=>{
  const doc={documentElement:{dataset:{}},createElement(){assert.fail('lighting surface allocated');}};
  const ctx={canvas:{ownerDocument:doc}};
  const climate=localClimate(home,800);
  for(const mode of [undefined,0,16,'bogus']){
    doc.documentElement.dataset.gameEffects=mode;
    assert.equal(streetLight(ctx,home,{},climate),null);
  }
  assert.equal(streetLight(ctx,home,{},climate,{mask:0}),null);
  assert.equal(streetLight(ctx,districts[0],{},null,{mask:15}),null);
  assert.equal(streetLight({},home,{},climate,{mask:15}),null);
});

test('a window cannot redraw a cutaway above the player',()=>{
  const b={id:'shop'},p={x:83,y:25,w:70,h:108,base:133,tint:{}};
  const lights={lamps:8,sun:{glass:.9},plates:new Map([[b.id,p]])};
  const draws=[];
  const ctx={save(){},restore(){},drawImage(...a){draws.push(a);}};
  shadeFacade(ctx,null,b);
  shadeFacade(ctx,{...lights,lamps:0},b);
  shadeFacade(ctx,lights,b,{x:125,y:110-MOSAIC_PERSON_FOOT_OFFSET});
  shadeFacade(ctx,lights,{id:'unknown'});
  assert.equal(draws.length,0);
  shadeFacade(ctx,lights,b,{x:242,y:110});
  assert.deepEqual(draws,[[p.tint,83,25,70,108]]);
});
