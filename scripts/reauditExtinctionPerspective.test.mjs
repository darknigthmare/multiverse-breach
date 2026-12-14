import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA, hasExtinctionSight, projectExtinctionPoint } from '../src/game/extinctionArena.js';
import { extinctionFocalLength, extinctionScreenY, intersectExtinctionBox } from '../src/game/extinctionPerspective.js';
import { getExtinctionEnemyFrame } from '../src/game/extinctionEnemies.js';
import { drawExtinctionHazardGround } from '../src/game/extinctionHazards.js';

const camera = { px: 0, py: 0, angle: 0, arena: EXTINCTION_ARENA };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' != ' + b);

test('each solid has the same projected front, back and occlusion in simulation and rendering', () => {
  const hit = {};
  for (const box of EXTINCTION_ARENA.obstacles) {
    const px = box.x + box.w / 2, py = box.y - 1;
    const point = { wx: px, wy: box.y + box.h + 0.3 };
    assert.ok(intersectExtinctionBox(box, px, py, 0, 1, hit), box.id);
    near(hit.entry, 1);
    near(hit.exit, 1 + box.h);
    near(hit.u, 0.5);
    assert.equal(hit.side, false);
    assert.equal(hasExtinctionSight({ ...camera, px, py }, point), box.height < EXTINCTION_ARENA.eyeHeight, box.id);
    assert.ok(!intersectExtinctionBox(box, px, py, 0, -1, hit));
    assert.ok(!intersectExtinctionBox(box, box.x - 0.1, py, 0, 1, hit));
  }
});

test('axis-aligned sides, grazing rays and a jump over a barrier have valid depth', () => {
  const box = EXTINCTION_ARENA.obstacles.find(item => item.kind === 'barrier');
  const hit = {};
  assert.ok(intersectExtinctionBox(box, box.x - 4, box.y + box.h / 2, 1, 0, hit));
  assert.equal(hit.side, true);
  near(hit.entry, 4);
  near(hit.u, 0.5);
  assert.ok(!intersectExtinctionBox(box, box.x, box.y - 1, 0, 1, hit));
  assert.ok(intersectExtinctionBox(box, box.x + 0.1, box.y + 0.1, 0, 1, hit));
  assert.ok(hit.entry < 0 && hit.exit > 0);
});

test('pivots, sprite size, ground and elevation share one camera on phone and desktop', () => {
  for (const width of [215, 665, 1080]) {
    const height = 430;
    const actor = { wx: 1, wy: 12, size: 1 };
    const p = projectExtinctionPoint(actor, camera);
    const standing = getExtinctionEnemyFrame(p, actor, width, height);
    const raised = getExtinctionEnemyFrame(p, actor, width, height, 0.8);
    const far = getExtinctionEnemyFrame({ ...p, camZ: 24 }, actor, width, height);
    near(standing.x, width / 2 + extinctionFocalLength(width) / 12);
    near(standing.y + 28 * standing.scale, height / 2);
    near(standing.h, 2 * far.h);
    near(standing.x, raised.x);
    near(raised.y - standing.y, extinctionScreenY(12, 0, width, height, 0.8) - extinctionScreenY(12, 0, width, height));
    const behind = projectExtinctionPoint(actor, { ...camera, angle: Math.PI });
    assert.equal(getExtinctionEnemyFrame(behind, actor, width, height), null);
  }
});

test('a hazard ring moves with the floor under rotation, translation and jumps', () => {
  const zone = { wx: 6, wy: 6, r: 1.2 };
  const state = { ...camera, angle: Math.PI / 4, px: 1, py: 0.5, jumpHeight: 0.6,
    phase: 'running', glitchZones: [zone] };
  const points = [];
  const ctx = { save() {}, restore() {}, beginPath() {}, stroke() {},
    moveTo(x, y) { points.push([x, y]); }, lineTo(x, y) { points.push([x, y]); } };
  drawExtinctionHazardGround(ctx, state, null, 660, 430, projectExtinctionPoint);
  assert.equal(points.length, 65);
  const p = projectExtinctionPoint({ wx: zone.wx + zone.r, wy: zone.wy }, state);
  near(points[0][0], 330 + p.aim * extinctionFocalLength(660));
  near(points[0][1], extinctionScreenY(p.camZ, 0, 660, 430, 0.6));
  near(points[0][1], points[64][1]);
});
