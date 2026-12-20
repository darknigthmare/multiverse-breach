import test from 'node:test';
import assert from 'node:assert/strict';
import districtsArt from '../src/game/mosaicCivicCores.js';
import { extendMosaicDistrict } from '../src/game/mosaicOuterDistrict.js';
import { getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { advanceMosaicPlayer, getMosaicSceneObstacles, isMosaicPositionBlocked, isMosaicSegmentClear } from '../src/game/mosaicCityRuntime.js';
import { districts } from './fixtures/mosaicDistricts.mjs';

for (const [universe, core] of Object.entries(districtsArt)) {
  test(universe + ' has an open loop round the lock and both observation decks', () => {
    const district = districts.find(d => d.universe === universe);
    const plan = core.plan(district);
    const layout = extendMosaicDistrict(district, plan);
    const obstacles = getMosaicLayoutObstacles(layout);
    const gate = layout.landmarks.find(item => item.kind === 'gate');
    const unlocked = obstacles.filter(b => b.id !== 'landmark-pass');
    assert.ok(isMosaicPositionBlocked(gate, obstacles));
    assert.ok(!isMosaicPositionBlocked(gate, unlocked));
    assert.equal(layout.flow.points.length, 5);
    assert.ok(plan.landmarks.length >= 13);
    for (const id of Object.keys(core.sprites)) assert.ok(plan.landmarks.some(b => b.id === id), id);
    for (const road of layout.paths) {
      const trail = road.points.map(([x, y]) => ({ x, y }));
      for (let i = 1; i < trail.length; i++) {
        assert.ok(isMosaicSegmentClear(trail[i-1], trail[i], unlocked), road.id);
      }
    }
    const views = district.place.views;
    const stops = [
      ...layout.sites, ...layout.flow.points, ...layout.promenades,
      ...[0,2,4].map(i => ({ x: views[i], y: views[i+1] })),
      ...district.zones.map(b => ({x: b.x+b.w/2, y: b.y+b.h/2+32})), {x:820,y:910}
    ];
    assert.equal(stops.length, 20);
    const solid = obstacles.concat(getMosaicSceneObstacles(district, district.zones));
    for (const target of stops) {
      const walk = { player: {...district.spawn}, destination:target, obstacles:solid };
      for (let i=0; i<600 && walk.destination; i++) advanceMosaicPlayer(walk,district,50);
      assert.ok(Math.hypot(walk.player.x-target.x,walk.player.y-target.y)<2, JSON.stringify(target));
    }
  });
}
