import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFighterGamepads } from '../src/game/fighterGamepads.js';
import { fighterBranchKeys } from '../src/game/fighterChain.js';
import { fighterRiposteKeys } from '../src/game/fighterRhythm.js';

function setup() {
  const calls = [];
  const pads = [0, 1].map(index => ({ mapping: 'standard', index, id: 'Same model', axes: [0, 0], buttons: [] }));
  const teams = { player: { activeIndex: 0, fighters: [{}, {}, {}] }, cpu: { activeIndex: 0, fighters: [{}, {}, {}] } };
  const engine = {
    opponentControl: 'p2',
    getActive: side => teams[side].fighters[teams[side].activeIndex],
    getTeam: side => teams[side],
    canTag: (side, index) => !teams[side].fighters[index].ko,
    triggerSideAction: (...args) => calls.push(args),
    triggerFieldSuper: side => calls.push([side, 'field']),
    triggerAssist: side => calls.push([side, 'assist'])
  };
  const reader = createFighterGamepads();
  const read = () => reader.read(engine, pads);
  read();
  return { calls, pads, engine, read, teams, reader };
}

for (const [index, side] of ['player', 'cpu'].entries()) {
  test(side + ' · 4 holds, 9 game actions and Start use the assigned controller, with one trigger per press', () => {
    const { pads, read, calls } = setup();
    const pad = pads[index];
    for (const [button, control] of [[14, 'left'], [15, 'right'], [13, 'down'], [6, 'guard']]) {
      pad.buttons[button] = { value: .8 };
      assert.deepEqual(read()[side].movement, { [control]: true });
      assert.deepEqual(read()[side].movement, { [control]: true });
      pad.buttons = [];
      assert.deepEqual(read()[side].movement, {});
    }
    pad.axes = [.4, -.4];
    assert.deepEqual(read()[side].movement, {});
    pad.axes = [-.6, .9];
    assert.deepEqual(read()[side].movement, { left: true, down: true });
    pad.axes = [1, 0];
    assert.deepEqual(read()[side].movement, { right: true });
    pad.axes = [0, 0];
    for (const [button, ...action] of [[0, 'jump'], [12, 'jump'], [2, 'light'], [3, 'heavy'], [1, 'special'],
      [7, 'super'], [11, 'field'], [10, 'assist'], [4, 'tag', 2], [5, 'tag', 1]]) {
      pad.buttons[button] = { pressed: true };
      read(); read();
      assert.deepEqual(calls.splice(0), [[side, ...action]]);
      pad.buttons = [];
      read();
    }
    pad.buttons[9] = { pressed: true };
    assert.equal(read().menu, true);
    assert.equal(read().menu, false);
  });

  test(side + ' · controller assignments survive holes, replacement, actor changes and phase transitions', () => {
    const { pads, read, calls, engine, teams, reader } = setup();
    const pad = pads[index];
    pads[1-index] = null;
    pad.buttons[5] = { pressed: true };
    teams[side].fighters[1].ko = true;
    read();
    assert.deepEqual(calls.splice(0), [[side, 'tag', 2]]);
    for (const invalidate of [
      () => { pad.id += '-new'; },
      () => { reader.reset(index); },
      () => { teams[side].fighters[0] = {}; },
      () => { pads[index] = null; read(); pads[index] = pad; },
      ...['countdown', 'roundTransition', 'presentation', 'paused'].map(key =>
        () => { engine[key] = 1; read(); engine[key] = 0; })
    ]) {
      pad.buttons[6] = { pressed: true };
      pad.buttons[2] = { pressed: true };
      invalidate();
      assert.deepEqual(read()[side].movement, {});
      assert.deepEqual(read()[side].movement, {});
      assert.equal(calls.length, 0);
      pad.buttons = [];
      read();
      pad.buttons[2] = { pressed: true };
      read();
      assert.deepEqual(calls.splice(0), [[side, 'light']]);
      pad.buttons = [];
      read();
    }
  });
}

test('simultaneous Start takes priority over both players and locked or AI seats stay idle', () => {
  const { engine, pads, read, calls } = setup();
  pads[0].buttons[2] = { pressed: true };
  pads[1].buttons[9] = { pressed: true };
  assert.equal(read().menu, true);
  assert.equal(calls.length, 0);
  engine.opponentControl = 'cpu';
  pads[1].buttons[2] = { pressed: true };
  pads[0].mapping = '';
  assert.deepEqual(read(), { menu: false, player: null, cpu: null });
  assert.equal(calls.length, 0);
});

test('both seats display only available controller links and counters', () => {
  for (const reverse of [false, true]) {
    assert.equal(fighterBranchKeys({ heavy: true, special: true }, reverse, true), 'X Y B');
    assert.equal(fighterBranchKeys({ heavy: false, special: true }, reverse, true), 'X B');
    assert.equal(fighterRiposteKeys({ light: true, heavy: true }, reverse, true), 'X / Y');
    assert.equal(fighterRiposteKeys({ light: false, heavy: true }, reverse, true), 'Y');
  }
});

test('while paused, either pad navigates the pause menu with fresh presses and never acts in the duel', () => {
  const { calls, pads, engine, reader } = setup();
  const paused = () => reader.read(engine, pads, true);
  for (const pad of pads) {
    for (const [key, action] of [[4, 'previous'], [5, 'next'], [12, 'up'], [13, 'down'], [14, 'left'],
      [15, 'right'], [0, 'select'], [1, 'back'], [6, 'pageUp'], [7, 'pageDown']]) {
      pad.buttons[key] = { pressed: true };
      assert.equal(paused().navigation, action);
      assert.equal(paused().navigation, undefined);
      pad.buttons = [];
      paused();
    }
    pad.axes = [0, -1];
    assert.equal(paused().navigation, 'up');
    reader.reset(pad.index);
    assert.equal(paused().navigation, undefined);
    pad.axes = [0, 0];
    paused();
  }
  assert.deepEqual(calls, []);
});
