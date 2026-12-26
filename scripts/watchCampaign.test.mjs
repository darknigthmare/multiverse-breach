import { test } from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import {
  beginWatch, watchStep, watchForecast, watchPlan, watchLedger, watchEquipment, verifyWatch, transactWatch
} from '../src/game/watchCampaign.js';
import { watchRoute } from './fixtures/watchRoute.mjs';

const worlds = Object.keys(interiorPlans);
const finish = (route, orders) => ({ type: 'finish', route, orders });
const buy = slot => ({ type: 'buy', slot });
const equip = slot => ({ type: 'equip', slot });
const reload = value => JSON.parse(JSON.stringify(value));

test('each district offers two localized rescues, both paths from every starting marker', t => {
  assert.equal(worlds.length, 525);
  const modes = new Set(), modules = new Set();
  let solutions = 0;
  for (const world of worlds) {
    const plan = watchPlan(world);
    assert.equal(plan.room.mode, interiorPlans[world][1]);
    assert.equal(plan.site.universe, world);
    modes.add(plan.room.mode);
    assert.equal(plan.gear.length, 2);
    assert.notEqual(plan.gear[0].type, plan.gear[1].type);
    for (const gear of plan.gear) modules.add(gear.type);
    for (const pair of [plan.title, plan.intro, plan.archive, ...plan.gear.flatMap(g => [g.names, g.effects])]) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every(s => typeof s === 'string' && s.trim()), world);
    }
    for (const route of [0, 1]) for (const first of [0, 1, 2]) for (const link of [false, true]) {
      const label = [world, route, first, link].join(' / ');
      const orders = watchRoute(plan, route, null, first, link);
      let s = beginWatch(plan, route);
      let pairs = 0, legs = 0;
      for (const [action, marker] of orders) {
        const f = watchForecast(plan, s);
        assert.ok(f && s.hp > 0 && s.local < 8, label);
        if (!s.local) {
          assert.equal(marker, first, label);
          assert.equal(s.copied, false, label);
          legs++;
        } else if (s.local === 1) {
          assert.equal(f.next, plan.site.nodes[first].next, label);
          assert.notEqual(marker, first, label);
          assert.equal(marker === f.next, link, label);
          pairs++;
        } else assert.equal(marker, null, label);
        const after = watchStep(plan, s, action, marker);
        assert.equal(after.turn, s.turn + 1, label);
        assert.equal(after.log.link, s.local === 1 && link, label);
        assert.ok(after.hp > 0 && after.hp <= after.maxHp, label);
        assert.ok(after.charge >= 0 && after.charge <= 100, label);
        if (after.leg > s.leg) {
          assert.ok(s.step + after.log.gain >= f.target, label);
          if (route) assert.ok(s.copied || action === 'mend' || after.log.link, label);
          assert.equal(after.local, 0, label);
          assert.deepEqual(after.bound, [], label);
        }
        s = after;
      }
      assert.equal(pairs, 2, label);
      assert.equal(legs, 2, label);
      assert.equal(s.leg, 2, label);
      assert.equal(watchForecast(plan, s), null);
      assert.equal(watchStep(plan, s, 'move', first), s);
      assert.ok(verifyWatch(plan, route, null, orders), label);
      solutions++;
    }
  }
  assert.equal(solutions, 6300);
  assert.equal(modes.size, 9);
  assert.equal(modules.size, 6);
  t.diagnostic(solutions + ' completed rescues without equipped gear');
});

test('one credit per sealed route, best time only, independent districts and persistent purchases', () => {
  const world = 'Halo', plan = watchPlan(world), other = 'Resident Evil';
  const original = { campaign: { left: 3 }, coins: 123, inventory: ['badge'] };
  const initial = reload(original);
  const slow = watchRoute(plan, 1, null, 0, false), fast = watchRoute(plan, 1);
  assert.ok(fast.length < slow.length);
  const act = (p, cmd) => transactWatch(p, world, worlds, cmd);
  assert.equal(act(initial, buy(0)), null);
  assert.equal(act(initial, equip(1)), null);
  const first = act(initial, finish(1, slow));
  assert.deepEqual(initial, original);
  assert.deepEqual(watchLedger(first, world), { done: 1, coins: 1, owned: [], best: [0, slow.length] });
  const improved = act(reload(first), finish(1, fast));
  assert.deepEqual(act(improved, finish(1, slow)), improved);
  assert.deepEqual(act(improved, finish(1, fast)), improved);
  assert.equal(watchLedger(improved, world).best[1], fast.length);
  for (const slot of [2, -1, 0.1, '1', null]) assert.equal(act(improved, buy(slot)), null);
  const bought = act(improved, buy(1));
  assert.equal(act(bought, buy(0)), null);
  assert.equal(act(bought, equip(0)), null);
  const won = act(reload(bought), finish(0, watchRoute(plan, 0)));
  assert.equal(act(won, buy(1)), null);
  const both = reload(act(won, buy(0)));
  const ledger = watchLedger(both, world);
  assert.deepEqual(ledger.owned, [0, 1]);
  assert.equal(ledger.done, 2);
  assert.equal(ledger.coins, 0);
  const equipped = reload(act(both, equip(0)));
  assert.deepEqual(watchEquipment(equipped, worlds), plan.gear[0]);
  const replaced = act(equipped, equip(1));
  assert.deepEqual(watchEquipment(replaced, worlds), plan.gear[1]);
  const removed = act(replaced, equip(1));
  assert.equal(watchEquipment(removed, worlds), null);
  assert.equal(watchLedger(removed, other).done, 0);
  const another = transactWatch(removed, other, worlds, finish(0, watchRoute(watchPlan(other), 0)));
  assert.equal(watchLedger(another, other).coins, 1);
  assert.deepEqual(watchLedger(another, world), ledger);
  for (const key of Object.keys(original)) assert.deepEqual(another[key], original[key]);
});

test('a proof requiring a specific module only passes while its source is visible, bought and equipped', () => {
  const source = worlds.find(w => watchPlan(w).gear.some(g => g.type === 'charge'));
  const origin = watchPlan(source), target = watchPlan('Ado');
  const slot = origin.gear.findIndex(g => g.type === 'charge');
  const proof = watchRoute(target, 0, 'charge');
  assert.equal(verifyWatch(target, 0, null, proof), false);
  assert.equal(verifyWatch(target, 0, 'charge', proof), true);
  const action = { ...finish(0, proof), gear: 'charge' };
  const cleared = transactWatch({}, source, worlds, finish(0, watchRoute(origin, 0)));
  assert.equal(transactWatch(cleared, target.world, worlds, action), null);
  const forged = { ...cleared, watchModule: { world: source, slot } };
  assert.equal(watchEquipment(forged, worlds), null);
  const paid = transactWatch(cleared, source, worlds, buy(slot));
  const valid = reload(transactWatch(paid, source, worlds, equip(slot)));
  assert.ok(transactWatch(valid, target.world, worlds, action));
  const visible = [target.world];
  assert.equal(watchEquipment(valid, visible), null);
  assert.equal(transactWatch(valid, target.world, visible, action), null);
  assert.equal(transactWatch(valid, source, visible, equip(slot)), null);
  assert.equal(transactWatch(valid, source, visible, finish(1, watchRoute(origin, 1))), null);
  assert.equal(watchEquipment(valid, worlds).type, 'charge');
});

test('truncated, extended, illegal, reordered and malformed proofs cannot seal a route', () => {
  const plan = watchPlan('Halo'), proof = watchRoute(plan, 0);
  const bad = [null, {}, [], proof.slice(1), proof.slice(0, -1), [...proof, ['move', 0]],
    Array(17).fill(['move', 0]), proof.toReversed()];
  for (const [index, order] of [
    [0, null], [0, ['move']], [0, ['move', 0, 1]], [0, ['cheat', 1]],
    [0, ['burst', 0]], [0, ['move', '0']], [0, ['move', 3]], [0, ['move', -1]],
    [0, ['move', null]], [0, ['move', .5]], [1, ['move', proof[0][1]]], [2, ['move', 0]]
  ]) bad.push(proof.with(index, order));
  for (const orders of bad) {
    assert.equal(verifyWatch(plan, 0, null, orders), false);
    assert.equal(transactWatch({}, plan.world, worlds, finish(0, orders)), null);
  }
  for (const route of [-1, 2, null, '1']) {
    assert.equal(beginWatch(plan, route), null);
    assert.equal(verifyWatch(plan, route, null, proof), false);
  }
  for (const name of ['', '__proto__', 'constructor', null]) {
    assert.equal(watchPlan(name), null);
    assert.equal(transactWatch({}, name, [name], finish(0, proof)), null);
  }
  assert.equal(transactWatch({}, plan.world, worlds, { type: 'grant' }), null);
});

function play(plan, route, gear, orders) {
  let s = beginWatch(plan, route, gear);
  for (const [action, marker = null] of orders) {
    Object.freeze(s.bound);
    Object.freeze(s);
    const after = watchStep(plan, s, action, marker);
    assert.notEqual(after, s, plan.world + ' rejected ' + action + ' on turn ' + (s.turn + 1));
    s = after;
  }
  return s;
}

test('the archive requires a copy even at the exit, a repair recovers it and the next leg needs a fresh copy', () => {
  const plan = watchPlan('Halo');
  const orders = [['move', 0], ['move', 2], ['burst'], ['move']];
  const atExit = play(plan, 1, null, orders);
  assert.equal(atExit.step, watchForecast(plan, atExit).target);
  assert.equal(atExit.leg, 0);
  assert.equal(atExit.copied, false);
  assert.equal(watchStep(plan, atExit, 'burst'), atExit);
  const hurt = watchStep(plan, atExit, 'move');
  assert.equal(hurt.hp, 4);
  const recovered = watchStep(plan, hurt, 'mend');
  assert.equal(recovered.leg, 1);
  assert.equal(recovered.hp, hurt.hp + 10 + 6);
  assert.equal(recovered.cd, 0);
  assert.equal(recovered.copied, false);
  assert.equal(recovered.linked, false);
  const paired = play(plan, 1, null, [['move', 0], ['move', 1]]);
  assert.ok(paired.linked && paired.copied);
  assert.equal(paired.log.damage, 2);
  assert.equal(paired.shield, 0);
  const missed = play(plan, 1, null, orders.slice(0, 2));
  assert.equal(missed.log.damage, 6);
  assert.equal(missed.copied, false);
  const convoy = play(plan, 0, null, orders);
  assert.equal(convoy.leg, 1);
});

test('each module changes its advertised stat, including conditional convoy advance and clock reset per leg', () => {
  const plan = watchPlan('Halo');
  const start = beginWatch(plan, 0);
  const heart = beginWatch(plan, 0, 'heart');
  assert.equal(heart.hp, start.hp + 5);
  assert.equal(heart.maxHp, heart.hp);
  const charged = beginWatch(plan, 0, 'charge');
  assert.equal(charged.charge, start.charge + 20);
  assert.equal(watchStep(plan, start, 'burst', 0), start);
  const opening = watchStep(plan, charged, 'burst', 0);
  assert.equal(opening.charge, charged.charge + plan.site.nodes[0].charge - 60);
  assert.equal(opening.step, 8);
  const guard = [['brace', 0], ['brace', 2]];
  const defended = play(plan, 0, null, guard);
  assert.equal(defended.step, 2 + 3);
  assert.equal(play(plan, 0, 'ward', guard).hp, defended.hp + 2);
  assert.equal(play(plan, 1, null, guard).step, 4);
  const wound = [['move', 0], ['move', 2], ['move'], ['mend']];
  const healed = play(plan, 0, null, wound);
  assert.equal(play(plan, 0, 'repair', wound).hp, healed.hp + 4);
  const burst = [['move', 0], ['burst', 2]];
  assert.equal(play(plan, 0, 'lens', burst).step, play(plan, 0, null, burst).step + 2);
  assert.equal(beginWatch(plan, 0, 'clock').rift, -12);
  const next = play(plan, 0, 'clock', [['move', 0], ['move', 2], ['burst'], ['move']]);
  assert.equal(next.leg, 1);
  assert.equal(next.rift, -12);
});

test('repair cooldown rejects repeated orders without consuming a marker unless its effect resets cooldown', () => {
  const plan = watchPlan('Resident Evil');
  const s = play(plan, 1, null, [['mend', 0]]);
  assert.equal(s.cd, 2);
  assert.equal(s.hp, s.maxHp);
  assert.equal(watchStep(plan, s, 'mend', 2), s);
  assert.deepEqual(s.bound, [0]);
  assert.equal(watchStep(plan, s, 'move', 0), s);
  const reset = watchStep(plan, s, 'mend', 1);
  assert.equal(reset.turn, 2);
  assert.equal(reset.cd, 2);
  assert.equal(reset.log.link, true);
  const waited = watchStep(plan, s, 'move', 2);
  assert.equal(waited.cd, 1);
  assert.equal(watchStep(plan, waited, 'mend'), waited);
  const ready = watchStep(plan, waited, 'brace');
  assert.equal(ready.cd, 0);
  assert.equal(watchStep(plan, ready, 'mend').turn, ready.turn + 1);
});

test('defeat, a missing archive and a timeout are terminal, while an eighth-turn arrival still counts', () => {
  const failures = [
    ['Ado', 0, ['move', 'move', 'move', 'move', 'move', 'move', 'move']],
    ['Halo', 1, ['brace', 'move', 'brace', 'move', 'brace', 'move', 'brace', 'move']],
    ['Halo', 1, ['brace', 'brace', 'mend', 'brace', 'brace', 'mend', 'brace', 'brace']]
  ];
  for (const [world, route, actions] of failures) {
    const plan = watchPlan(world);
    const markers = world === 'Ado' ? [0, 1, null, null, 0, 1] : [0, 2];
    const orders = actions.map((key, index) => [key, markers[index] ?? null]);
    const s = play(plan, route, null, orders);
    assert.equal(watchForecast(plan, s), null);
    assert.equal(watchStep(plan, s, 'mend'), s);
    assert.equal(verifyWatch(plan, route, null, orders), false);
    assert.equal(transactWatch({}, world, worlds, finish(route, orders)), null);
    if (world === 'Ado') {
      assert.equal(s.hp, 0);
      assert.equal(s.leg, 1);
      assert.ok(s.local < 8);
    } else {
      assert.ok(s.hp > 0);
      assert.equal(s.local, 8);
      assert.equal(s.leg, 0);
      assert.equal(s.copied, actions.includes('mend'));
      const target = watchForecast(plan, beginWatch(plan, route)).target;
      assert.equal(s.step === target, !s.copied);
    }
  }
  const last = failures[2][2].map((key, i) => [key, [0, 2][i] ?? null]);
  const onTime = play(watchPlan('Halo'), 0, null, last);
  assert.equal(onTime.turn, 8);
  assert.equal(onTime.leg, 1);
  assert.equal(onTime.local, 0);
  assert.equal(onTime.charge, 100);
});

test('damaged saves and missing transaction arguments cannot grant credits or unlock equipment', () => {
  const world = 'Halo';
  for (const invalid of [-1, 0, 1, 2, 3, 17, 7.5, '8', null, Infinity, NaN]) {
    const progress = { districtWatch: { [world]: { best: [invalid, invalid], owned: [0, 1] } },
      watchModule: { world, slot: 1 } };
    assert.deepEqual(watchLedger(progress, world), { done: 0, coins: 0, best: [0, 0], owned: [] });
    assert.equal(watchEquipment(progress, worlds), null);
    assert.equal(transactWatch(progress, world, worlds, buy(0)), null);
  }
  const duplicate = { districtWatch: { [world]: { best: [8, 0], owned: [-1, 0, 0, 1, '1'] } } };
  assert.deepEqual(watchLedger(duplicate, world).owned, [0]);
  for (const missing of [null, undefined, {}, world]) {
    assert.equal(transactWatch({}, world, missing, buy(0)), null);
    assert.equal(transactWatch({}, world, worlds, missing), null);
  }
});

test('selected-marker forecasts include pressure, initiative, links and clock before spending a turn', t => {
  let checked = 0, triggered = 0, avoided = 0;
  function preview(plan, s, k) {
    Object.freeze(s.bound);
    Object.freeze(s);
    const base = watchForecast(plan, s);
    const predicted = watchForecast(plan, s, k);
    const committed = watchStep(plan, s, 'move', k);
    const wave = predicted.risk >= 100;
    assert.equal(committed.rift, predicted.risk - (wave ? 100 : 0), plan.world);
    assert.ok(committed.log.damage <= predicted.danger);
    if (!wave) assert.equal(committed.log.damage, 0);
    if (wave && base.risk < 100) triggered++;
    if (!wave && base.risk >= 100) avoided++;
    checked++;
    return committed;
  }
  for (const world of worlds) {
    const plan = watchPlan(world);
    for (const route of [0, 1]) for (const gear of [null, 'clock']) {
      const start = beginWatch(plan, route, gear);
      for (let first = 0; first < 3; first++) {
        const s = preview(plan, start, first);
        for (let k = 0; k < 3; k++) if (k !== first) preview(plan, s, k);
      }
    }
  }
  assert.equal(checked, 18900);
  assert.ok(triggered > 0 && avoided > 0);
  t.diagnostic(checked + ' forecasts, ' + triggered + ' extra waves, ' + avoided + ' avoided');
});

test('all local shops can sell and restore both modules, in either order, without cross-district spending', t => {
  let purchases = 0;
  for (const [index, world] of worlds.entries()) {
    const plan = watchPlan(world);
    const nearby = worlds[(index + 1) % worlds.length];
    const visible = [world, nearby];
    let progress = {};
    for (const route of [0, 1]) {
      const orders = watchRoute(plan, route);
      progress = transactWatch(progress, world, visible, finish(route, orders));
      assert.ok(progress, world);
      assert.equal(watchLedger(progress, world).coins, 1);
      const slot = (index + route) % 2;
      assert.equal(transactWatch(progress, nearby, visible, buy(slot)), null);
      progress = transactWatch(progress, world, visible, buy(slot));
      assert.equal(watchLedger(progress, world).coins, 0);
      progress = reload(transactWatch(progress, world, visible, equip(slot)));
      assert.deepEqual(watchEquipment(progress, visible), plan.gear[slot]);
      assert.equal(watchEquipment(progress, [nearby]), null);
      progress = transactWatch(progress, world, visible, equip(slot));
      assert.equal(watchEquipment(progress, visible), null);
      purchases++;
    }
    const ledger = watchLedger(reload(progress), world);
    assert.deepEqual(ledger.owned, [0, 1]);
    assert.equal(ledger.done, 2);
    assert.equal(ledger.coins, 0);
  }
  assert.equal(purchases, 1050);
  t.diagnostic(purchases + ' purchases, reloads and equipment checks');
});
