import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_SUN, SHADOW_SIZE, MAX_PARTICLES, writeKartParticles, lightMatrix } from '../../src/game/kart/kartLighting.js';
import { transformPoint4 } from '../../src/game/kart/kart3DMath.js';

const terrain = (x,z) => 19 + x * .02 + z * .01;
const player = {x:270, y:212, angle:.3, drift:.45, speed:190};
test('Light follows the grid and preserves sun projection on a texel-aligned frustum', () => {
  for(const size of [SHADOW_SIZE,768,512])for (const angle of [0,.5,2,Math.PI,-Math.PI,4,5.78]) {
    const m = lightMatrix({...player,angle}, terrain,KART_SUN,size);
    const world = [player.x, terrain(player.x,player.y), player.y];
    const a = transformPoint4(m,world);
    const b = transformPoint4(m,world.map((v,i)=>v+KART_SUN[i]*80));
    assert.ok(a.slice(0,3).every(v=>Math.abs(v)<.4));
    assert.ok(b[2]<a[2]);
    for (const i of [0,1]) {
      assert.ok(Math.abs(a[i]-b[i])<1e-5);
      const texels = m[12+i]*size/2;
      assert.ok(Math.abs(texels-Math.round(texels))<.00002);
    }
  }
});
test('Wheel spray respects the terrain, lift, drift, surface and paused simulation clock',()=>{
  const data = new Float32Array(8*MAX_PARTICLES);
  const draw = (extra, surface='road', active=true)=>writeKartParticles(data,{
    time:1.75, player:Object.freeze({...player,...extra}), getSurfaceAt:()=>surface
  },terrain,active);
  assert.equal(draw({}),24);
  const copy = data.slice();
  assert.equal(draw({}),24);
  assert.deepEqual(data,copy);
  for(let i=0;i<24*8;i+=8)assert.ok(data[i+1]>terrain(data[i],data[i+2]));
  assert.equal(draw({air:.2}),0);
  assert.equal(draw({speed:1}),0);
  assert.equal(draw({drift:0}),0);
  assert.equal(draw({drift:0},'ice'),24);
  assert.equal(draw({drift:0},'slow'),24);
  assert.equal(draw({},'ice',false),0);
  const particles = Array.from({length:200},(_,x)=>({x,y:1,color:'#ffaa44',life:.1}));
  assert.equal(writeKartParticles(data,{player,particles},terrain,true),MAX_PARTICLES);
  assert.equal(data[0],120);
});
