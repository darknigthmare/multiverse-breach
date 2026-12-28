import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import { ridgePlan,ridgeX,ridgeY,ridgeRoute,ridgeStart,ridgeReplay } from '../src/game/mosaicRidges.js';
import { relays } from '../src/game/watch/lanternCharts.js';
import { lanternStreet } from '../src/game/watch/lanternStreet.js';

const worlds=Object.keys(KART_CURATED_TRACK_DESIGNS);
const distance=(a,b)=>Math.hypot(ridgeX(a)-ridgeX(b),ridgeY(a)-ridgeY(b));

test('The 501 new signal charts leave the first 24 street surveys and all saved paths intact',()=>{
  const charts=new Set(),grids=new Set(),routes=new Set();
  let lamps=0,changed=0,stairs=0,tiles=0,bridges=0;
  assert.equal(lanternStreet(''),null);
  for(const world of worlds){
    const first=ridgePlan(world),floor=first.floor.join(''),path=ridgeRoute(first,ridgeStart(first));
    const street=lanternStreet(world);
    assert.equal(lanternStreet(world),street);
    assert.equal(first.floor.join(''),floor);
    assert.ok(ridgeReplay(first,path)?.finish,world);
    if(!first.view.room){
      assert.equal(first,street);
    }else{
      const positions=relays[first.view.key];
      assert.deepEqual(positions,street.sites.map(s=>[ridgeX(s.centre),ridgeY(s.centre),s.phase]));
      charts.add(JSON.stringify(positions.map(([x,y])=>[x,y])));
      assert.notEqual(first.floor,street.floor);
      assert.notEqual(floor,street.floor.join(''));
      for(const [i,s] of street.sites.entries()){
        const before=first.sites[i];
        assert.notEqual(s.centre,before.centre);
        assert.equal(s.prop,before.prop);
        assert.equal(s.h,before.h);
        assert.ok(s.phase===0||s.phase===1);
        changed+=Number(s.phase!==before.phase);
        for(const other of street.sites.slice(0,i))assert.ok(distance(s.centre,other.centre)>=8,world);
        for(const pad of [street.initial,...street.levers])assert.ok(distance(s.at,pad)>=3,world);
      }
    }
    const reached=new Set([street.initial]);
    for(const at of reached)for(let k=0;k<4;k++){
      const to=street.neighbours[at*4+k];
      if(to>=0&&!street.gates[to])reached.add(to);
    }
    assert.equal(reached.size,street.tiles.length-street.bridges.length,world);
    for(const at of street.levers)assert.ok(reached.has(at),world);
    for(const s of street.sites){
      assert.ok(reached.has(s.at),world);
      assert.equal(street.height[s.at],s.h,world);
      assert.equal(street.height[s.centre],s.h,world);
    }
    for(const at of street.tiles)for(let k=0;k<4;k++){
      const to=street.neighbours[at*4+k];
      if(to<0)continue;
      assert.equal(street.neighbours[to*4+(k+2)%4],at,world);
      const rise=street.height[to]-street.height[at];
      assert.ok(Math.abs(rise)<=1,world);
      if(rise>0)stairs++;
    }
    const route=ridgeRoute(street,ridgeStart(street));
    assert.ok(ridgeReplay(street,route)?.finish,world);
    grids.add(street.floor.join(''));routes.add(route);
    lamps+=street.sites.length;tiles+=street.tiles.length;bridges+=street.bridges.length;
  }
  assert.equal(Object.keys(relays).length,501);
  assert.equal(charts.size,501);
  assert.equal(grids.size,525);
  assert.equal(routes.size,525);
  assert.deepEqual({lamps,changed,stairs,tiles,bridges},{lamps:1588,changed:801,stairs:101481,tiles:289643,bridges:3111});
});
