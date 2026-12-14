import assert from 'node:assert/strict';
import test from 'node:test';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { crossedChoice, routeLabels } from '../../src/game/kart/kartRoute.js';
import { createRaceGamepadState } from '../../src/game/raceSessionControls.js';

globalThis.Image = class { complete = false; naturalWidth = 0; };

function approach(engine, pad, kart = engine.player) {
  const { x, y, angle, roadAnchor } = pad;
  Object.assign(kart, { x: x - Math.cos(angle), y: y - Math.sin(angle), angle, speed: 180 });
  engine.reanchorKartRoute(kart, { segment: roadAnchor });
}

test('each course has reachable, paired choices on the intended segment, clear of existing pickups and hazards', () => {
  for (const id of Object.keys(RACE_TRACKS)) {
    const engine = new EngineRace(960, 540, () => {}, id);
    const { routeChoices, roadWidth, boostPads, itemBoxes, hazards, fragmentPickups, surfaceZones, objective } = engine.track;
    assert.deepEqual(routeChoices.map(pad => pad.pair), [0, 0, 1, 1], id);
    for (const pad of routeChoices) {
      const sibling = routeChoices.find(other => other.pair === pad.pair && other.side === -pad.side);
      assert.equal(sibling.progress, pad.progress, id);
      assert.notEqual(sibling.kind, pad.kind);
      const road = engine.getClosestRoadPoint(pad.x, pad.y);
      assert.equal(road.segment, pad.roadAnchor, id);
      assert.ok(Math.abs(road.distance + pad.r) < roadWidth * 0.5, id);
      assert.ok(road.distance > pad.r, 'centring the kart must leave both lines available');
      const clear = (object, r) => Math.hypot(object.x - pad.x, object.y - pad.y) >= r + pad.r;
      assert.ok(boostPads.every(other => clear(other, 34)), id);
      assert.ok(itemBoxes.every(other => clear(other, 32)), id);
      assert.ok(hazards.every(other => clear(other, other.r + 6 + roadWidth * 0.36)), id);
      assert.ok([...fragmentPickups, ...surfaceZones, ...(objective?.markers || [])].every(other => clear(other, other.r)), id);
    }
    engine.update(1 / 60);
    assert.ok(engine.opponents.every(k => k.progress < 0.5), 'a rear grid slot must not start a lap ahead');
  }
});

test('crossing a choice locks the other side only for that racer, until the next lap', () => {
  const e = new EngineRace(960, 540);
  e.countdown = 0;
  e.setInput({ up: true });
  const [boost, shield] = e.track.routeChoices;
  approach(e, boost);
  e.update(1 / 60);
  assert.equal(e.player.boost, 1.05);
  assert.ok(e.player.speed > 240);
  assert.equal(e.isRouteChoiceOpen(shield), false);
  assert.equal(e.isRouteChoiceOpen(shield, e.opponents[0]), true);
  approach(e, shield);
  e.update(1 / 60);
  assert.equal(e.player.gripTime, 0);
  assert.deepEqual(e.player.routeTotals, { boost: 1, shield: 0 });
  e.player.lap++;
  approach(e, shield);
  e.update(1 / 60);
  assert.equal(e.player.gripTime, 2.5);
  assert.equal(e.player.shield, 2.5);
  e.track.hazards = [{ x: e.player.x, y: e.player.y, r: 15, phase: 0 }];
  e.applyHazards(e.player);
  assert.equal(e.player.spin, 0);
  assert.equal(e.player.shield, 0);
  assert.equal(e.player.gripTime, 2.5);
  e.reset();
  assert.deepEqual(e.player.routeTotals, { boost: 0, shield: 0 });
  assert.equal(e.isRouteChoiceOpen(boost), true);
});

test('a lateral miss, wrong branch, backward movement, braking, jump or spin cannot trigger a pad', () => {
  const e = new EngineRace(960, 540);
  const [pad] = e.track.routeChoices;
  const p = { ...pad, x: 0, y: 0, angle: 0 };
  const kart = { x: 36, y: 0, routeSegment: pad.roadAnchor, speed: 310 };
  assert.equal(crossedChoice(p, -40, 0, kart), true, 'sample at intersection, even across a long step');
  assert.equal(crossedChoice(p, -40, p.r * 3, kart), false);
  assert.equal(crossedChoice(p, 36, 0, { ...kart, x: -40 }), false);
  for (const interrupt of [{ air: 0.1 }, { spin: 0.3 }, { speed: -20 }, { routeSegment: -1 }]) {
    assert.equal(crossedChoice(p, -40, 0, { ...kart, ...interrupt }), false);
  }
  e.countdown = 0;
  approach(e, pad);
  e.setInput({ down: true });
  e.update(1 / 60);
  assert.equal(e.isRouteChoiceOpen(pad), true);
});

test('both colours can be linked on every circuit using only assisted steering from the grid', () => {
  for (const id of Object.keys(RACE_TRACKS)) {
    for (const kind of ['boost', 'shield']) {
      // Some exits must be taken before steering towards the next lane.
      // No forced crossings, position changes, time cuts or free boosts.
      const reachable = [330, 200].some(lookahead => {
        const race = new EngineRace(960, 540, () => {}, id, {}, null, null, { timeTrial: true });
        const { player, track } = race;
        const candidates = track.routeChoices.filter(pad => pad.kind === kind);
        for (let tick = 0; tick < 60 * 34 && !race.finished; tick++) {
          const target = candidates.find(pad => race.isRouteChoiceOpen(pad)
            && pad.progress > player.routeProgress
            && (pad.progress - player.routeProgress) * track.pathMetrics.totalLength < lookahead);
          race.setInput({ autoAccel: true, laneAssist: true, left: target?.side < 0, right: target?.side > 0 });
          race.update(1 / 60);
          if (player.routeLinks[kind]) return true;
        }
        return false;
      });
      assert.ok(reachable, `${id} · ${kind}`);
    }
  }
});

test('only two ordered, matching choices on the same lap extend a boost or shield once', () => {
  for (const kind of ['boost', 'shield']) {
    for (const action of ['match', 'other', 'reverse', 'newLap', 'brake']) {
      const race = new EngineRace(960, 540);
      race.countdown = 0;
      const { player, track } = race;
      const pads = track.routeChoices.filter(p => p.kind === kind);
      if (action === 'other') pads[0] = track.routeChoices.find(p => p.kind !== kind && !p.pair);
      if (action === 'reverse') pads.reverse();
      approach(race, pads[0]);
      race.update(1 / 60);
      assert.equal(race.isLinkedRoute(pads[1]), !['other', 'reverse'].includes(action));
      if (action === 'newLap') player.lap++;
      if (action === 'brake') race.setInput({ down: true });
      approach(race, pads[1]);
      race.update(1 / 60);
      const linked = Number(action === 'match');
      assert.equal(player.routeLinks[kind], linked, action);
      if (linked) {
        if (kind === 'boost') assert.ok(Math.abs(player.boost - 1.65) < 1e-8);
        else assert.equal(player.gripTime, 4);
        assert.equal(race.getTelemetry().routeLink, null);
      }
      const receipt = race.getRaceSummary().routeLinks;
      assert.notEqual(receipt, player.routeLinks);
      approach(race, pads[1]);
      race.update(1 / 60);
      assert.deepEqual(receipt, player.routeLinks);
      race.reset();
      assert.deepEqual(race.player.routeLinks, { boost: 0, shield: 0 });
    }
  }
});

test('the ritual credits both seals on portal entry before teleporting away, without a second payout', () => {
  const receipts = [];
  const race = new EngineRace(960, 540, result => receipts.push(result), 'portal_hairpin_ritual');
  race.setInput({ autoAccel: true, laneAssist: true });
  for (let i = 0; i < 5400; i++) race.update(1 / 60);
  assert.equal(receipts.length, 1);
  assert.equal(receipts[0].objectiveComplete, true);
  assert.equal(race.objective.collected, 2);
  race.reset();
  assert.equal(race.objective.collected, 0);
  assert.ok(race.objective.markers.every(p => !p.collected));
});

test('warnings follow driving direction, shielding and route progress before a choice', () => {
  const e = new EngineRace(960, 540);
  const [pad] = e.track.routeChoices;
  approach(e, pad);
  assert.equal(e.getRouteGuidance(), null);
  e.countdown = 0;
  const choice = e.getRouteGuidance();
  assert.equal(choice.type, 'choice');
  assert.equal(choice.left, pad.kind);
  assert.equal(routeLabels(choice, 'en')[1].text, 'SHIELD');
  assert.equal(routeLabels(choice, 'fr')[1].text, 'BOUCLIER');
  e.track.hazards = [{ progress: e.player.routeProgress }];
  assert.equal(e.getRouteGuidance().type, 'hazard');
  e.player.shield = 0.1;
  assert.equal(e.getRouteGuidance().type, 'choice');
  e.player.angle += Math.PI;
  assert.equal(e.getRouteGuidance().type, 'wrongWay');
  e.player.angle -= Math.PI;
  e.track.routeChoices = [];
  e.track.turns = [{ progress: pad.progress, angle: -1.53 }];
  assert.equal(routeLabels(e.getRouteGuidance(), 'fr')[0].text, '← VIRAGE SERRÉ');
});

test('both guided lines can be driven from the actual start, including real gate receipts and frozen lap splits', () => {
  const id = Object.keys(RACE_TRACKS).find(key => key.startsWith('kart-nexus-de-convergence-'));
  for (const left of [true, false]) {
    const results = [];
    const e = new EngineRace(960, 540, result => results.push(result), id);
    e.setInput({ laneAssist: true, autoAccel: true, left, right: !left });
    for (let n = 0; n < 350 && e.isRouteChoiceOpen(e.track.routeChoices[0]); n++) e.update(1 / 60);
    assert.deepEqual(e.player.routeTotals, { boost: Number(left), shield: Number(!left) });
    e.setInput({ laneAssist: true, autoAccel: true });
    for (let n = 0; n < 9000 && !e.finished; n++) e.update(1 / 60);
    assert.equal(results.length, 1);
    const [result] = results;
    assert.equal(result.lapTimes.length, e.track.laps);
    assert.ok(result.lapTimes.every(t => t > 0));
    assert.ok(Math.abs(result.lapTimes.reduce((sum, t) => sum + t, 0) - result.time) < 1e-8);
    assert.deepEqual(result.routeTotals, e.player.routeTotals);
    assert.notEqual(result.routeTotals, e.player.routeTotals);
    assert.notEqual(result.lapTimes, e.player.lapTimes);
  }
});

test('guidance only charges a requested drift while the kart is actually turning', () => {
  const e = new EngineRace(960, 540);
  e.setInput({ laneAssist: true, space: true, left: true });
  Object.assign(e.player, { speed: 220, steerInput: 0, driftCharge: 0.1 });
  e.updateDrift(e.player, e.getPlayerInput(), 1 / 60);
  assert.equal(e.player.driftCharge, 0.1);
  e.player.steerInput = -0.2;
  e.updateDrift(e.player, e.getPlayerInput(), 1 / 60);
  assert.ok(e.player.driftCharge > 0.1);
});

function pad(steer = 0, pressed = []) {
  return { index: 0, id: 'QA', axes: [steer], mapping: 'standard',
    buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: pressed.includes(i), value: pressed.includes(i) ? 1 : 0 })) };
}

test('standard gamepads apply dead zone, proportional triggers and independent item/recovery press edges', () => {
  const controls = createRaceGamepadState();
  assert.equal(controls.read([pad(0.5, [2])]).item, undefined);
  assert.equal(controls.read([pad(0.11)]).steer, 0);
  const active = pad(-0.58, [2, 3]);
  active.buttons[7].value = 0.45;
  const sample = controls.read([null, active]);
  assert.ok(Math.abs(sample.steer + 0.5) < 1e-6);
  assert.equal(sample.throttle, 0.45);
  assert.equal(sample.item, true);
  assert.equal(sample.recover, true);
  const held = controls.read([active]);
  assert.equal(held.item, false);
  assert.equal(held.recover, false);
  assert.equal(controls.read([pad(-0.8, [15])]).steer, 1);
  assert.equal(controls.read([active]).item, true);
});

test('a disconnected gamepad cancels its drift unless another control still owns it, and pause requires neutral input', () => {
  for (const space of [true, false]) {
    const e = new EngineRace(960, 540);
    e.countdown = 0;
    Object.assign(e.player, { speed: 180, driftCharge: 1.2, drift: 0.8 });
    e.setInput({}, { gamepads: [pad()] });
    e.setInput({ right: true }, { gamepads: [pad(-1, [5, 6, 7])] });
    assert.equal(e.getPlayerInput().turn, 1);
    assert.equal(e.getPlayerInput().brake, true);
    assert.equal(e.getPlayerInput().drift, true);
    e.setInput({ space }, { gamepads: [] });
    assert.equal(e.player.driftCharge, space ? 1.2 : 0);
    e.update(1 / 60);
    assert.equal(e.player.boost, 0);
    e.setInput({}, { cancel: true });
    e.setInput({}, { gamepads: [pad(-1, [7])] });
    assert.equal(e.getPlayerInput().accel, false);
    e.setInput({}, { gamepads: [pad()] });
    e.setInput({}, { gamepads: [pad(-1, [7])] });
    assert.equal(e.getPlayerInput().accel, true);
  }
});
