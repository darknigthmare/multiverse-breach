import test from 'node:test';
import assert from 'node:assert/strict';
import { DUEL_WIDTH, DUEL_HEIGHT, fighterViewport } from '../src/game/fighterViewport.js';

for (const [width, height, insetX, insetBottom] of [
  [320, 640, 0, 214], [412, 915, 0, 214], [844, 390, 158, 0],
  [1280, 720, 0, 0], [1440, 900, 0, 216], [2520, 1080, 0, 0]
]) {
  test(width + '×' + height + ' preserves actors and floor on camera pans, swaps and reduced motion', () => {
    let camera;
    for (const reduced of [false, true]) {
      for (const [p1, p2] of [[80, 172], [660, 894], [66, 894], [891, 68], [448, 535], [322, 810]]) {
        const engine = { width: DUEL_WIDTH, height: DUEL_HEIGHT, groundY: 443,
          getActive: side => ({ x: side === 'player' ? p1 : p2 }) };
        camera = fighterViewport({ width, height, insetX, insetBottom }, engine, camera, 1 / 60, reduced);
        const { x, y, scale, floor } = camera;
        assert.ok(scale > 0);
        assert.ok(x + floor.left * scale <= .001 && x + floor.right * scale >= width - .001);
        assert.ok(y + floor.bottom * scale >= height - .001);
        for (const pos of [p1, p2]) {
          assert.ok(x + (pos - 65) * scale >= insetX);
          assert.ok(x + (pos + 65) * scale <= width - insetX);
        }
        assert.ok(y + (engine.groundY - 316) * scale >= 0);
        assert.ok(y + (engine.groundY + 46) * scale <= height - insetBottom);
      }
    }
  });
}
