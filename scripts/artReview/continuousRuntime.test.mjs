import test from 'node:test';
import assert from 'node:assert/strict';
import { inside, onSurface, moveFoot, frameAt, frameTransform } from '../../docs/dev/art-review/runtime/continuousRuntime.js';

const slab = [[.1, .2], [.8, .2], [.95, .8], [.05, .8]];
test('foot contacts stay on measured platform, including corners and long movement', () => {
  assert.equal(inside({ x: .1, y: .2 }, slab), true);
  assert.equal(inside({ x: .96, y: .8 }, slab), false);
  const p = moveFoot({ x: .5, y: .5 }, { x: 2, y: 1 }, [slab]);
  assert.equal(p.blocked, true); assert.equal(inside(p, slab), true);
});
test('swept movement cannot jump a thin occluder or an unobserved gap', () => {
  const wall = [[.55, .2], [.56, .2], [.56, .8], [.55, .8]];
  const p = moveFoot({ x: .5, y: .5 }, { x: .3, y: 0 }, [slab], [wall]);
  assert.ok(p.x < .55); assert.equal(onSurface(p, [slab], [wall]), true);
  assert.equal(moveFoot({ x: .5, y: .5 }, { x: 0, y: -.5 }, [slab]).blocked, true);
});
test('real-frame playback obeys authored cadence and never invents extra frames', () => {
  assert.deepEqual([0, 159, 160, 259, 260, 359, 360, 539, 540].map(t => frameAt(t)), [0, 0, 1, 1, 2, 2, 3, 3, 0]);
});
test('one shared scale/pivot retains volume and maps the same anchor to the floor', () => {
  const contract = { commonBodyHeight: 600, frames: [0, 1].map(index => ({ sourceRect: { x: index * 543, y: 0, width: 543, height: 724 }, pivot: { x: 244.35, y: 680 } })) };
  const a = frameTransform(contract, 0, 72), b = frameTransform(contract, 1, 72);
  assert.equal(a.scale, b.scale); assert.equal(a.y, b.y); assert.equal(a.x, b.x);
  assert.equal(a.source.x, 0); assert.equal(b.source.x, 543);
  assert.equal(a.y + 680 * a.scale, 0); assert.equal(frameTransform(contract, 9), null);
});
