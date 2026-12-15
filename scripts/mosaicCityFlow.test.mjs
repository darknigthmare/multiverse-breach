import test from 'node:test';
import assert from 'node:assert/strict';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { cityFlowPoint, advanceCityFlow, startCityFlow, cityFlowBest, cityFlowSpeed } from '../src/game/mosaicCityFlow.js';
import { advanceMosaicPlayer, isMosaicPositionBlocked, isMosaicSegmentClear, planMosaicPath } from '../src/game/mosaicCityRuntime.js';
import { MOSAIC_CHARACTER_MISSIONS, normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { districts, obstaclesFor } from './fixtures/mosaicDistricts.mjs';

test('the local street networks preserve every cargo, mission and lantern coordinate and all the entry points', t => {
  const protectedPoints = [{x:395,y:160},{x:1480,y:165},{x:1240,y:1040},{x:820,y:910}];
  function collect(value) {
    if (!value || typeof value !== 'object') return;
    if (Number.isFinite(value.x) && Number.isFinite(value.y)) protectedPoints.push(value);
    Object.values(value).forEach(collect);
  }
  collect(MOSAIC_CHARACTER_MISSIONS);
  const shapes = new Set(), themes = new Set();
  for (const district of districts.filter(d => d.universe)) {
    const layout = getMosaicCityLayout(district);
    const solid = getMosaicLayoutObstacles(layout);
    for (const point of protectedPoints) {
      assert.ok(!isMosaicPositionBlocked(point, solid), district.id + ' ' + point.x + ',' + point.y);
    }
    const noGate = solid.filter(item => item.id !== 'landmark-' + layout.gate.id);
    for (const { points, id } of layout.paths) {
      const walk = points.map(([x, y]) => ({ x, y }));
      for (let i = 1; i < walk.length; i++) {
        assert.ok(isMosaicSegmentClear(walk[i - 1], walk[i], noGate), district.id + ' ' + id);
      }
    }
    const coords = JSON.stringify(solid);
    shapes.add(coords);
    themes.add(layout.flow.fr);
    assert.equal(JSON.stringify(getMosaicLayoutObstacles(getMosaicCityLayout({ ...district, label: 'EN' }))), coords);
    assert.ok(layout.landmarks.length >= 10, district.id);
  }
  t.diagnostic(shapes.size + ' distinct footprints, ' + themes.size + ' avenue themes');
  assert.equal(themes.size, districts.filter(d => d.universe).length);
  assert.equal(shapes.size, districts.filter(d => d.universe).length);
});

test('a run needs movement in the correct district and order, never loses progress on a missed link', () => {
  const d = districts[0], { flow } = getMosaicCityLayout(d);
  const run = startCityFlow(d);
  const step = (r, to, tick, extra) => advanceCityFlow(r, flow, {},
    { districtId: d.id, from: { ...to, x: to.x - 2 }, to, elapsedMs: 50, tick, ...extra });
  const [a, b] = flow.points;
  for (const extra of [{districtId:'other'}, {from:a}, {elapsedMs:0}, {elapsedMs:51}, {from:b}, {tick:NaN}]) {
    assert.equal(step(run, a, 100, extra), null);
  }
  assert.equal(step(run, b, 100), null);
  const ready = step(run, a, 110);
  assert.equal(ready.event, 'ready');
  assert.equal(ready.run.start, null);
  const started = step(ready.run, a, 5000).run;
  assert.equal(started.start, 5000);
  assert.ok(cityFlowSpeed(started, 5010) > 2.35);
  assert.equal(cityFlowSpeed(started, started.until + 1), 2.35);
  const missed = step(started, b, started.until + 1);
  assert.equal(missed.event, 'restart');
  assert.equal(missed.run.next, 2);
  assert.equal(missed.run.chain, 0);
  assert.equal(step(missed.run, b, started.until + 20), null);
  assert.equal(cityFlowBest({cityFlows:{atrium:{out:{ms:0,chain:5}}}}, 'atrium', false), null);
});

test('walk both directions through every ring with closed gates and save two separate scores', t => {
  let score = { activeId: 'old-report', cityRelays: { atrium: {A:true} } };
  let count = 0, perfect = 0;
  for (const district of districts) {
    const { flow } = getMosaicCityLayout(district);
    const obstacles = obstaclesFor(district);
    for (const p of flow.points) assert.ok(!isMosaicPositionBlocked(p, obstacles), district.id + ' ' + JSON.stringify(p));
    for (const reverse of [false, true]) {
      let run = startCityFlow(district, reverse);
      const state = { player: { ...district.spawn }, obstacles };
      let tick = 0;
      for (let ring = 0; ring < 5; ring++) {
        const point = cityFlowPoint(flow, run);
        const route = planMosaicPath(state.player, point, district, obstacles);
        assert.ok(route.length > 0, district.id + ' ring ' + ring);
        for (const [i, target] of route.entries()) {
          assert.ok(isMosaicSegmentClear(route[i - 1] || state.player, target, obstacles));
        }
        state.destination = point;
        for (let f = 0; f < 410 && run?.next === ring; f++) {
          const from = { x: state.player.x, y: state.player.y };
          tick += 3;
          const elapsedMs = 50;
          advanceMosaicPlayer(state, district, elapsedMs, cityFlowSpeed(run, tick));
          const change = advanceCityFlow(run, flow, score, { tick, elapsedMs, from, to: state.player, districtId: district.id });
          if (!change) continue;
          run = change.run;
          if (ring < 4) assert.ok(!change.progress);
          if (change.progress) score = change.progress;
        }
        assert.equal(run?.next ?? 5, ring + 1, [district.id, reverse, ring, JSON.stringify(state.player)].join(' '));
      }
      assert.equal(run, null);
      const best = cityFlowBest(score, district.id, reverse);
      assert.ok(best.ms > 0);
      if (best.chain === 4) perfect++;
      count++;
    }
  }
  const saved = sanitizeSaveCore(JSON.parse(JSON.stringify({activityProgress:{ mosaicCharacterMissions: score }})));
  const restored = normalizeMosaicCharacterMissions(saved.activityProgress.mosaicCharacterMissions);
  assert.deepEqual(restored.cityFlows, score.cityFlows);
  assert.equal(restored.activeId, 'old-report');
  assert.deepEqual(restored.cityRelays, score.cityRelays);
  assert.equal(count, districts.length * 2);
  t.diagnostic(count + ' crossings completed and reloaded, ' + perfect + ' continuous chains');
});
