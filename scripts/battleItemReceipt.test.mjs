import test from 'node:test';
import assert from 'node:assert/strict';
import { battleItemReceipt } from '../src/game/battleItemReceipt.js';
import { grantBattleItemShield } from '../src/game/battleItemShield.js';

const item = { name: { fr: 'Suture', en: 'Stitch' } };

test('pickup totals are deltas after overheal, shield and charge limits, including nearby allies only', () => {
  const allies = [
    { currentHp: 96, maxHp: 100, specialCharge: 97, battleItemShield: 18 },
    { currentHp: 72, maxHp: 100, specialCharge: 61 },
    { currentHp: 82, maxHp: 100, specialCharge: 76 }
  ];
  const receipt = battleItemReceipt(allies, []);
  Object.assign(allies[0], { currentHp: 100, specialCharge: 100 });
  Object.assign(allies[1], { currentHp: 95, specialCharge: 67 });
  for (const actor of allies.slice(0, 2)) grantBattleItemShield(actor, 12);
  assert.equal(receipt(item, 'fr', 1), 'J1 · Suture · Total · PV +27 · Boucliers +12 · Charge +9');
});

test('a local opponent sees their own side, blocked damage and the actual HP lost even after removal', () => {
  const targets = [{ currentHp: 14, battleItemShield: 7 }, { currentHp: 99 }];
  const receipt = battleItemReceipt([], targets);
  Object.assign(targets.shift(), { currentHp: -23, battleItemShield: 0 });
  assert.equal(receipt(item, 'en', 2), 'P2 · Stitch · Total · Enemy HP −14 · Enemy shields −7');
});

test('an item spent outside its area of effect reports no gauge change in either language', () => {
  const receipt = battleItemReceipt([], [{ currentHp: 0 }]);
  assert.equal(receipt(item, 'fr'), 'Suture · Jauges inchangées');
  assert.equal(receipt(item, 'en'), 'Stitch · Gauges unchanged');
});
