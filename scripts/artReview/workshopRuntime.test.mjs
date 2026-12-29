import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { SCENES, createScene, stepScene, respawnScene, updateCamera, FLOOR_Y } from '../../docs/dev/art-review/runtime/sceneRuntime.js';
import { createFixedStepClock } from '../../docs/dev/art-review/runtime/fixedStepClock.js';
import { createSceneInputs } from '../../docs/dev/art-review/runtime/sceneInputs.js';

const root = new URL('../../', import.meta.url);
test('the standalone clock and source ownership helpers match the actual engine', async () => {
  const record = JSON.parse(await readFile(new URL('docs/dev/art-review/runtime/engine-provenance.json', root), 'utf8'));
  for (const row of record.files) {
    const source = await readFile(new URL(row.sourcePath, root));
    const copy = await readFile(new URL(`docs/dev/art-review/runtime/${row.copy}`, root));
    assert.deepEqual(copy, source);
    assert.equal(createHash('sha256').update(copy).digest('hex'), row.sha256);
  }
});

test('one input source cannot release another, and clearing removes all owners', () => {
  const controls = createSceneInputs(['left', 'right', 'jump']);
  controls.hold('key:D', 'right'); controls.hold('pointer:7', 'right'); controls.hold('pointer:9', 'jump');
  controls.release('pointer:7');
  assert.deepEqual(controls.snapshot(), { right: true, jump: true });
  controls.release('key:D'); assert.deepEqual(controls.snapshot(), { jump: true });
  controls.clear(); assert.deepEqual(controls.snapshot(), {});
});

test('pause and resume reset the real fixed-step clock without replaying elapsed time', () => {
  const clock = createFixedStepClock();
  assert.equal(clock.advance(100), 0);
  assert.equal(clock.advance(100 + 1000 / 60), 1);
  clock.reset(); assert.equal(clock.advance(60000, { paused: true }), 0);
  clock.reset(); assert.equal(clock.advance(61000), 0);
  assert.equal(clock.advance(61000 + 1000 / 60), 1);
});

for (const definition of SCENES) test(`${definition.id} can traverse every gap, collect three points and reach the exit`, () => {
  const state = createScene(definition.id);
  let hold = 0, release = 0;
  for (let frame = 0; frame < 1400 && !state.complete; frame++) {
    const p = state.player;
    let jump = false;
    if (hold) { jump = true; if (!--hold) release = 3; }
    else if (release) release--;
    else if (p.grounded) {
      const currentFloor = definition.solids.find(solid => solid.role === 'floor' && p.x >= solid.x && p.x <= solid.x + solid.width);
      const step = definition.solids.find(solid => solid.role === 'platform' && solid.x > p.x && solid.x - p.x < 76 && solid.y >= p.y - 110 && solid.y < p.y);
      if (step || currentFloor && currentFloor.x + currentFloor.width - p.x < 25 && currentFloor.x + currentFloor.width < definition.width) { hold = 38; jump = true; }
    }
    stepScene(state, { right: true, jump });
    updateCamera(state, 620);
    assert.ok(state.cameraX >= 0 && state.cameraX <= definition.width - 620);
  }
  assert.equal(state.complete, true);
  assert.equal(state.visited.size, 3);
  assert.equal(state.respawns, 0);
  assert.ok(state.player.x > definition.width - 100);
  assert.equal(state.player.y, FLOOR_Y);
  const completedX = state.player.x;
  stepScene(state, { left: true, jump: true });
  assert.equal(state.player.x, completedX);
});

test('solid walls block the body until a new jump clears their top', () => {
  const state = createScene('final-fantasy-vii');
  state.player.x = 390;
  for (let frame = 0; frame < 30; frame++) stepScene(state, { right: true });
  assert.equal(state.player.x + state.player.width / 2, 410);
  assert.ok(state.contacts.wall > 0);
  for (let frame = 0; frame < 30; frame++) stepScene(state, { right: true, jump: true });
  assert.ok(state.player.x > 410);
  assert.ok(state.player.y <= 335);
});

test('a head collision resolves against the underside rather than passing through', () => {
  const state = createScene('portal');
  state.player.x = 1180;
  let contact = false;
  for (let frame = 0; frame < 25; frame++) {
    const events = stepScene(state, { jump: true });
    if (events.includes('ceiling')) {
      contact = true;
      assert.equal(state.player.y - state.player.height, 256);
      assert.equal(state.player.vy, 0);
    }
  }
  assert.equal(contact, true);
});

test('falling through a gap returns to the last reached checkpoint and clears motion', () => {
  const state = createScene('final-fantasy-vii');
  state.checkpoint = 280; state.visited.add(0);
  state.player.x = 720;
  for (let frame = 0; frame < 90 && state.respawns === 0; frame++) stepScene(state, {});
  assert.equal(state.respawns, 1);
  assert.equal(state.player.x, 280);
  assert.equal(state.player.y, FLOOR_Y);
  assert.equal(state.player.vx, 0); assert.equal(state.player.vy, 0);
  assert.deepEqual([...state.visited], [0]);
});

test('the buffered press lands on a solid platform before the next jump and does not bunny-hop while held', () => {
  const state = createScene('portal');
  state.player.y = FLOOR_Y - 15; state.player.vy = 120; state.player.grounded = false; state.coyote = 0;
  stepScene(state, { jump: true });
  for (let frame = 0; frame < 7; frame++) stepScene(state, { jump: true });
  assert.ok(state.player.vy < 0);
  let jumps = 0;
  for (let frame = 0; frame < 100; frame++) if (stepScene(state, { jump: true }).includes('jump')) jumps++;
  assert.equal(jumps, 0);
  assert.equal(state.player.grounded, true);
});

test('camera bounds adapt to a viewport wider than a course and respawn keeps course identity', () => {
  const state = createScene('spyro');
  state.player.x = 2700;
  assert.equal(updateCamera(state, 500, true), 2280);
  assert.equal(updateCamera(state, 4000, true), 0);
  respawnScene(state);
  assert.equal(state.definition.id, 'spyro'); assert.equal(state.player.x, 90);
});
