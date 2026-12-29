import assert from 'node:assert/strict';
import { test } from 'node:test';
import { developerToolsEnabled } from '../src/game/developerWorkspace.js';

test('production disables authoring tools even with an explicit query', () => {
  for (const development of [false, undefined, null, 0, 1, 'true', 'development']) {
    for (const search of ['', '?devTools=1', '?world=Halo&devTools=1', '?devTools=1&debug=1']) {
      assert.equal(developerToolsEnabled(development, search), false);
    }
  }
});

test('development requires the exact authoring query and preserves ordinary query fields', () => {
  for (const search of ['?devTools=1', '?world=Halo&devTools=1', '?devTools=1&lang=fr']) {
    assert.equal(developerToolsEnabled(true, search), true);
  }
  for (const search of ['', '?debug=1', '?dev=1', '?devTools', '?devTools=0', '?devTools=true', '?devTools=01', '?DEVTOOLS=1', '?devTools=1x', '?next=devTools%3D1']) {
    assert.equal(developerToolsEnabled(true, search), false);
  }
});

test('missing browser location and unexpected search values leave authoring tools closed', () => {
  assert.equal(developerToolsEnabled(true), false);
  for (const search of [null, 1, {}, [], new URLSearchParams('devTools=1')]) {
    assert.equal(developerToolsEnabled(true, search), false);
  }
});
