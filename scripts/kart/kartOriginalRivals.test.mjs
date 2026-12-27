import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER,getKartForHero } from '../../src/game/kart/kartRoster.js';
import { startingRivals } from '../../src/game/kart/kartStartingGrid.js';
import { panoramaSlot,projectPanorama } from '../../src/game/kart/kartPanorama.js';
import { originalHorizons } from '../../src/game/originalHorizons.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { courtGlass } from '../../src/game/mosaicCourtGlass.js';

test('the 24 original venues field local drivers with no duplicate pilot or shared race paint',()=>{
  let worlds=0,local=0;
  const roster=KART_ROSTER.filter(s=>Object.hasOwn(originalHorizons,s.universe));
  assert.equal(roster.length,81);
  for(const world of Object.keys(originalHorizons)){
    const home=roster.filter(s=>s.universe===world);
    for(const pilot of [...home,getKartForHero('arca_mirelle')]){
      const rivals=startingRivals(world,pilot);
      assert.equal(new Set([pilot.heroId,...rivals.map(k=>k.kartSpec.heroId)]).size,4);
      assert.equal(new Set([pilot.color,...rivals.map(k=>k.color)].map(c=>c.toLowerCase())).size,4);
      assert.deepEqual(rivals.map(r=>[r.id,r.laneOffset,r.maxSpeed]),[
        ['bastion',-26,244],['loom',22,252],['sable',8,238]]);
      assert.equal(rivals.filter(r=>r.kartSpec.universe===world).length,
        Math.min(3,home.filter(h=>h.heroId!==pilot.heroId).length));
      for(const {kartSpec,name,color} of rivals){
        const source=getKartForHero(kartSpec.heroId);
        assert.equal(kartSpec.dimensions,source.dimensions);
        assert.equal(kartSpec.name,name);
        assert.equal(kartSpec.color,color);
        assert.equal(kartSpec.driverSprite,source.driverSprite);
        if(kartSpec.universe===world)local++;
      }
    }
    worlds++;
  }
  assert.equal(worlds,24);
  assert.ok(local>=216);
});
test('all route beacons have a local nine-row pattern and a four-seat grid for every pilot',()=>{
  const tracks=Object.values(getKartUniverseTracks());
  assert.equal(tracks.length,525);
  for(const track of tracks)assert.equal(courtGlass(track.universe).length,9);
  for(const pilot of KART_ROSTER) {
    const rivals=startingRivals(pilot.universe,pilot);
    assert.equal(new Set([pilot.heroId,...rivals.map(r=>r.kartSpec.heroId)]).size,4);
    assert.deepEqual(rivals,startingRivals(pilot.universe,pilot));
  }
});
test('panorama wraps at the same azimuth for full turns and crops without a hole in the 2D sky',()=>{
  for(let n=-35;n<=35;n++){
    const angle=Math.PI*n/16;
    assert.equal(panoramaSlot(angle,angle),.5);
    assert.ok(Math.abs(panoramaSlot(angle,0)-panoramaSlot(angle+Math.PI*2,0))<1e-8);
    const draws=[];
    const c={save(){},restore(){},drawImage(...args){draws.push(args);}};
    projectPanorama(c,{width:2048,height:256},angle,900,144);
    let next=0;
    for(const [,sx,,sw,,dx,,dw] of draws){
      assert.ok(sx>=0&&sw>0&&sx+sw<=2048+.001);
      assert.equal(dx,next);next=dx+dw;
    }
    assert.ok(Math.abs(next-900)<.001);
  }
});
