import assert from 'node:assert/strict';
import test from 'node:test';
import { createNexusGamepad, nexusFocusIndex } from '../src/game/nexusGamepad.js';

function pad(button, axes = [], id = 'Nexus') {
  const buttons = [];
  if (button != null) buttons[button] = { pressed: true };
  return { id, mapping: 'standard', buttons, axes };
}

test('Nexus accepts deliberate presses on the first usable standard controller', () => {
  const input = createNexusGamepad();
  const read = button => input.read([null, { ...pad(0), mapping: '' }, pad(button)], 0).action;
  assert.equal(read(0), null);
  for (const [button, action] of [[0, 'accept'], [1, 'back'], [2, 'journal'], [4, 'previous'], [5, 'next'],
    [12, 'up'], [13, 'down'], [14, 'left'], [15, 'right']]) {
    assert.equal(read(), null);
    assert.equal(read(button), action);
    assert.equal(read(button), null);
  }
});

test('a held confirmation never repeats or survives a modal, a focus loss or a reconnection', () => {
  const input = createNexusGamepad();
  for (const suspend of [
    () => input.reset(),
    () => assert.equal(input.read([], 100).connected, false),
    () => input.read([{ ...pad(), connected: false }], 100),
    () => input.read([null, pad()], 100),
    () => input.read([pad(null, [], 'Other')], 100)
  ]) {
    input.read([pad()], 0);
    assert.equal(input.read([pad(0)], 1).action, 'accept');
    assert.equal(input.read([pad(0)], 5000).action, null);
    suspend();
    assert.equal(input.read([pad(0)], 6000).action, null);
    assert.equal(input.read([pad(0)], 6100).action, null);
  }
});

test('simultaneous inputs never confirm a selected action on release', () => {
  const input = createNexusGamepad();
  const chord = pad(0);
  chord.buttons[1] = { value: 1 };
  input.read([pad()], 0);
  assert.equal(input.read([chord], 10).action, 'back');
  assert.equal(input.read([pad(0)], 500).action, null);
  assert.equal(input.read([pad(0)], 900).action, null);
  input.read([pad()], 1000);
  assert.equal(input.read([pad(0)], 1200).action, 'accept');
});

test('stick navigation filters drift, repeats at most once per sample, and scrolls separately', () => {
  const input = createNexusGamepad();
  const read = (now, ...axes) => input.read([pad(null, axes)], now).action;
  assert.equal(read(0, 0.11, -0.09), null);
  assert.equal(read(5, -0.45, 0.53), 'down');
  assert.equal(read(200, -0.1, 0.45), null);
  assert.equal(read(425, 0, 0.7), 'down');
  assert.equal(read(1500, 0, 1), 'down');
  assert.equal(read(1501, 0, 1), null);
  assert.equal(read(1570, -0.7, 0.4), 'left');
  assert.equal(read(1600, 0.1, -0.1), null);
  assert.equal(read(1800, 0, 0, 0, 1), 'scrollDown');
  assert.equal(read(1900, 0, 0, 0, -1), 'scrollUp');
});

test('two- and four-column grids preserve columns, allow leaving the grid and reach all eight modes', () => {
  assert.equal(nexusFocusIndex(-1, 0, 'up'), -1);
  assert.equal(nexusFocusIndex(-1, 6, 'down'), 0);
  for (const columns of [2, 4]) {
    const move = (i, dir) => nexusFocusIndex(i, 10, dir, columns, 1, 8);
    for (let i = 1; i <= 8; i++) {
      assert.equal(move(i, 'left'), i - 1);
      assert.equal(move(i, 'right'), i + 1);
      assert.equal(move(i, 'down'), i + columns > 8 ? 9 : i + columns);
      assert.equal(move(i, 'up'), i - columns < 1 ? 0 : i - columns);
    }
  }
});
