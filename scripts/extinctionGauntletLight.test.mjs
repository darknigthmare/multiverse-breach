import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { crossingSuits } from '../src/game/crossingSuits.js';
import { bracerStyles } from '../src/game/crossingBracerArt.js';
import { gauntletModel } from '../src/game/gauntlet/model.js';
import { gauntletStudio } from '../src/game/gauntlet/studio.js';
import { gauntletPlates } from '../src/game/gauntlet/lighting.js';
import { gauntletLayers,gauntletLayer } from '../src/game/gauntlet/plates.js';

const [home,cross]=crossingSuits(HEROES_DB.find(o=>o.id==='neris_vale'));

function checkStack(plate){
  assert.equal(plate.pixels.length,plate.width*plate.height*4);
  const stack=new Uint32Array(plate.owner.length);
  const counts={};
  for(const name of gauntletLayers){
    const sheet=gauntletLayer(plate,name);
    const layer=new Uint32Array(sheet.pixels.buffer);
    let count=0;
    for(let i=0;i<layer.length;i++){
      if(layer[i]===0)continue;
      if(stack[i]!==0)throw Error('Overlapping ink in '+name);
      count++;
      stack[i]=layer[i];
    }
    counts[name]=count;
  }
  assert.ok(new Uint32Array(plate.pixels.buffer).every((v,i)=>v===stack[i]));
  assert.equal(gauntletLayer(plate,'invalid'),null);
  assert.ok(counts.insignia>150);
  assert.ok(counts.sleeve>2000&&counts.hand>100&&counts.trim>200&&counts.tool>700);
  return counts;
}

test('Z-tested pieces reconstruct the complete cell after antialiasing and bloom',()=>{
  let i=0;
  for(const style of Object.keys(bracerStyles)){
    const item=i%2?home:cross;
    const phase=i%3===0?'attack':i%3===1?'reload':'empty';
    const model=gauntletModel(item,style);
    const skin=i%2?{colors:{primaryColor:'#91dfea',secondaryColor:'#e93512'}}:null;
    const studio=gauntletStudio(model,item,phase,4,{skin,smooth:i%2===0,sky:['dawn','day','dusk','night'][i%4]});
    const {pulse,loader,halo}=checkStack(studio.paint('lit',true));
    assert.equal(pulse>0,phase==='attack');
    assert.equal(loader>0,phase==='reload');
    if(phase==='attack')assert.ok(halo>0);
    if(style==='launcher')assert.equal(halo,0);
    i++;
  }
});

test('the ten plates, moving self-shadow and directional light follow the same lens',()=>{
  const model=gauntletModel(cross,'beam');
  const studio=gauntletStudio(model,cross,'idle',4);
  const night=gauntletStudio(model,cross,'idle',4,{sky:'night'});
  const values=Object.fromEntries(gauntletPlates.map(name=>[name,studio.paint(name).pixels]));
  const normal=values.normal;
  let active=0,partial=0,min=1,max=1,shadow=0;
  for(let i=0;i<normal.length;i+=4) {
    if(!normal[i+3])continue;
    if(normal[i+3]<255){partial++;continue;}
    const r=Math.hypot(normal[i]/127.5-1,normal[i+1]/127.5-1,normal[i+2]/127.5-1);
    min=Math.min(min,r);max=Math.max(max,r);
    if(values.shadow[i]<220)shadow++;
    active++;
  }
  assert.ok(active>10000&&partial>200);
  assert.ok(min>.992&&max<1.008);
  assert.ok(shadow>220);
  for(const name of ['albedo','height','normal','metal','roughness','occlusion','transmission','emission']){
    const b=night.paint(name).pixels;
    assert.ok(values[name].every((v,i)=>v===b[i]));
  }
  for(const name of ['shadow','lit']){
    const b=night.paint(name).pixels;
    assert.ok(values[name].some((v,i)=>v!==b[i]));
  }
  assert.equal(studio.paint('invalid'),null);
  assert.equal(gauntletStudio(model,cross,'none',1),null);
  assert.equal(gauntletStudio(model,cross,'attack',Infinity),null);
  assert.equal(gauntletLayer(studio.paint(),'pulse'),null);
});

test('each relevant lighting switch is effective independently, colour stays out of the relief',()=>{
  const model=gauntletModel(home,'beam');
  const draw=(mask,opts={})=>gauntletStudio(model,home,'attack',3,{mask,smooth:false,...opts});
  const base=draw(0).paint('lit',true);
  assert.equal(checkStack(base).halo,0);
  for(const mask of [1,2,8]){
    const cell=draw(mask).paint('lit',true);
    assert.ok(cell.pixels.some((v,i)=>v!==base.pixels[i]));
    assert.equal(checkStack(cell).halo>0,mask===8);
  }
  const dyed=draw(15,{skin:{colors:{primaryColor:'#553b9c',secondaryColor:'#fe3947'}}});
  for(const name of ['normal','height','albedo','shadow']){
    const a=draw(15).paint(name).pixels, b=dyed.paint(name).pixels;
    assert.equal(a.some((v,i)=>v!==b[i]),name==='albedo');
  }
});
