import { createReducedMotionReader } from './reducedMotion.js';

const reducedMotion = createReducedMotionReader();

// A travelling highlight on a hand-drawn accessory, in its SVG's 80 × 100
// viewBox. Coordinates are relative to the actual frame, including mirroring.
const paths = {
  anchor: ['#4effef', [58, 34], [68, 20], [76, 32], [68, 46], [58, 34]],
  nova: ['#52eeff', [57, 16], [66, 27], [75, 19], [76, 5]],
  marrow: ['#ff712d', [64, 55], [71, 64], [67, 66], [74, 74], [70, 75], [74, 88]],
  sable: ['#ffca48', [18, 30], [24, 36], [18, 42], [12, 36], [18, 30]],
  loom: ['#4dfff0', [24, 48], [21, 43], [15, 44], [14, 50], [19, 53], [24, 53], [31, 58], [41, 55]],
  tessera: ['#ff47af', [12, 24], [8, 10], [17, 16], [12, 24]],
  quillon: ['#ffc953', [64, 39], [72, 35], [64, 43], [71, 40], [63, 47], [69, 45]],
  nadir: ['#55fff6', [25, 29], [33, 36], [30, 43], [35, 45], [38, 37], [46, 31]],
  elyra: ['#ee97ff', [59, 17], [63, 8], [67, 17], [63, 25], [59, 17]],
  oryn: ['#ff6054', [35, 62], [45, 70], [53, 75], [60, 81], [67, 86]]
};

export function drawFieldOutfitAccent(ctx, outfit, actor, time, left, top, width, height) {
  if (actor.nexusOutfitId !== outfit.id || actor.id !== outfit.heroId || actor.universe !== outfit.universe
    || actor.state === 'dead' || reducedMotion() || !Number.isFinite(time)) return;
  const path = outfit.fieldPose?.accent || outfit.glow || paths[outfit.key];
  if (!path) return;
  const duration = actor.state === 'special' ? 50 : 100;
  const t = Math.abs(time % duration) / duration;
  const position = t * (path.length - 2);
  const segment = Math.floor(position);
  const [ax, ay] = path[segment + 1];
  const [bx, by] = path[segment + 2];
  const x = Math.round(left + (ax + (bx - ax) * (position - segment)) * width / (outfit.fieldPose ? 200 : 80));
  const y = Math.round(top + (ay + (by - ay) * (position - segment)) * height / (outfit.fieldPose ? 200 : 100));
  const pixel = Math.max(1, Math.round(height / 100));
  ctx.save();
  try {
    ctx.globalAlpha *= Math.sin(Math.PI * t);
    ctx.fillStyle = path[0];
    ctx.fillRect(x - pixel * 3, y - pixel, pixel * 6, pixel * 2);
    ctx.fillRect(x - pixel, y - pixel * 3, pixel * 2, pixel * 6);
    ctx.fillStyle = '#fffce6';
    ctx.fillRect(x - pixel, y - pixel, pixel * 2, pixel * 2);
  } finally {
    ctx.restore();
  }
}
