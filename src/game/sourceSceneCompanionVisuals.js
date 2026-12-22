import { getSourceSceneCompanionCell, resolveSourceScene } from './sourceSceneStages.js';

// Presentation only: neither the still nor its locomotion sheet adds a
// playable hero, attack, collision body or mission command.
export const SARII_SOURCE_SCENE_VISUAL = Object.freeze({
  stageId: 50106,
  sourceSceneId: 'prey_1719_naru_feral_bog',
  universe: 'Prey',
  propId: 'sarii',
  assetPath: '/images/characters/sarii-prey-2022-v1-2026-12-14.png',
  // Naru's idle silhouette is about 59 px after tactical perspective.
  targetHeight: 32,
  // The 1254-square PNG has a narrow, off-centre silhouette. Anchor its
  // measured paw line and body centre, not the transparent canvas edges.
  centerX: ((243 + 962) / 2) / 1254,
  feetY: 1222 / 1254,
  topY: 14 / 1254,
  runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
  runtimeReviewMethod: 'native-canvas2d-1040x460',
  visualReviewStatus: 'close-to-reference',
  canonicalFidelityApproved: false
});

export const SARII_SOURCE_SCENE_ANIMATION = Object.freeze({
  assetPath: '/images/characters/sarii-prey-2022-motion-v1-2026-12-14.png',
  columns: 4, rows: 4, frameSize: 256,
  centerX: 128 / 256, feetY: 240 / 256,
  // Measured once from the tallest idle silhouette (alpha > 12). All poses
  // retain this scale; the walking dog's lowered head must not enlarge him.
  referenceHeight: 226,
  idleFrames: Object.freeze([0, 1, 2, 3]),
  walkFrames: Object.freeze([4, 5, 6, 7, 8, 9, 10, 11]),
  idleFrameTicks: 12, walkFrameTicks: 4,
  runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
  runtimeReviewMethod: 'native-canvas2d-1040x460',
  visualReviewStatus: 'pending',
  canonicalFidelityApproved: false
});

export const SARII_WALK_TICKS_PER_CELL = 24;

export function getSourceSceneCompanionVisualAsset(stage, prop) {
  const scene = resolveSourceScene(stage);
  const asset = SARII_SOURCE_SCENE_VISUAL;
  if (!scene || scene.id !== asset.stageId || scene.sourceSceneId !== asset.sourceSceneId
    || scene.universe !== asset.universe || prop?.id !== asset.propId || prop.kind !== 'companion') return null;
  return asset;
}

const sameCell = (first, second) => first.x === second.x && first.y === second.y;
const cellKey = ({ x, y }) => `${x},${y}`;
const insideField = (field, cell) => Number.isInteger(cell?.x) && Number.isInteger(cell?.y)
  && cell.x >= 0 && cell.x < field.cols && cell.y >= 0 && cell.y < field.rows;

// A visual route follows complete orthogonal edges. Interpolating directly
// to Naru's new cell could cut through a blocked tree or across the bog.
const companionRoute = (field, start, target) => {
  const blocked = new Set((field.blocked || []).map(([x, y]) => `${x},${y}`));
  for (const prop of field.props || []) {
    if (prop.kind === 'bog') blocked.add(cellKey(prop));
  }
  if (!insideField(field, start) || !insideField(field, target) || blocked.has(cellKey(target))) return [];
  const queue = [{ ...start, path: [] }], visited = new Set([cellKey(start)]);
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const current = queue[cursor];
    if (sameCell(current, target)) return current.path;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = { x: current.x + dx, y: current.y + dy }, key = cellKey(next);
      if (!insideField(field, next) || blocked.has(key) || visited.has(key)) continue;
      visited.add(key);
      queue.push({ ...next, path: [...current.path, next] });
    }
  }
  return [];
};

const advanceCompanionMotion = (state, elapsed) => {
  while (elapsed > 0) {
    if (!state.path.length) { state.animationTick += elapsed; return; }
    const step = state.path[0];
    if (step.x !== state.cell.x) state.facing = Math.sign(step.x - state.cell.x);
    const remaining = (1 - state.progress) * SARII_WALK_TICKS_PER_CELL;
    const consumed = Math.min(elapsed, remaining);
    state.progress += consumed / SARII_WALK_TICKS_PER_CELL;
    state.animationTick += consumed;
    elapsed -= consumed;
    if (remaining - consumed < 1e-9) {
      state.cell = state.path.shift();
      state.progress = 0;
      if (!state.path.length) state.animationTick = 0;
    }
  }
};

export function createSourceSceneCompanionMotionSampler() {
  // Encounter instances own their movement. Leaving a battle releases its
  // state without a global timer, scene ID collision or explicit teardown.
  const states = new WeakMap();
  return (scene, prop, animTime, options = {}) => {
    if (!getSourceSceneCompanionVisualAsset(scene?.definition, prop)) return null;
    const field = scene.definition.field;
    const target = getSourceSceneCompanionCell(scene, prop);
    if (!insideField(field, target)) return null;
    const following = scene.done instanceof Set && scene.done.has('sarii_hatchet');
    let state = states.get(scene);
    const tick = Number.isFinite(animTime) ? Math.max(0, animTime) : (state?.lastTick || 0);
    const paused = options?.paused === true;
    if (!state || tick < state.lastTick || state.field !== field || (state.following && !following)) {
      state = { field, cell: { ...target }, target: { ...target }, path: [], progress: 0,
        facing: 1, animationTick: 0, lastTick: tick, following, paused };
      states.set(scene, state);
    }
    if (!paused && !state.paused) advanceCompanionMotion(state, tick - state.lastTick);
    state.lastTick = tick;
    state.paused = paused;
    state.following = following;
    if (!paused && !sameCell(target, state.target)) {
      const wasMoving = state.path.length > 0;
      // Finish the current edge before rerouting at a corner. A mid-step
      // retarget must not create a diagonal shortcut or positional jump.
      const prefix = state.progress > 0 ? [state.path[0]] : [];
      const start = prefix[0] || state.cell;
      state.path = [...prefix, ...companionRoute(field, start, target)];
      state.target = { ...target };
      if (wasMoving !== (state.path.length > 0)) state.animationTick = 0;
    }
    const next = state.path[0] || state.cell;
    if (next.x !== state.cell.x) state.facing = Math.sign(next.x - state.cell.x);
    return {
      cell: { x: state.cell.x + (next.x - state.cell.x) * state.progress,
        y: state.cell.y + (next.y - state.cell.y) * state.progress },
      moving: state.path.length > 0,
      facing: state.facing,
      animationTick: state.animationTick
    };
  };
}

export const getSourceSceneCompanionPresentation = createSourceSceneCompanionMotionSampler();

const createBrowserImage = () => typeof Image === 'undefined' ? null : new Image();
const hasImageSize = image => Number.isFinite(image?.naturalWidth) && image.naturalWidth > 0
  && Number.isFinite(image?.naturalHeight) && image.naturalHeight > 0;

export function createSourceSceneCompanionRenderer(createImage = createBrowserImage) {
  const entries = new Map();
  const request = (path, valid = hasImageSize) => {
    let entry = entries.get(path);
    if (!entry) {
      let image;
      try { image = createImage(); } catch { return null; }
      if (!image) return null;
      entry = { image, status: 'loading' };
      entries.set(path, entry);
      image.decoding = 'async';
      image.onload = () => { entry.status = valid(image) ? 'ready' : 'error'; };
      image.onerror = () => { entry.status = 'error'; };
      try {
        image.src = path;
        if (image.complete && hasImageSize(image)) entry.status = valid(image) ? 'ready' : 'error';
      } catch { entry.status = 'error'; }
    }
    return entry.status === 'ready' && valid(entry.image) ? entry : null;
  };
  const paint = (ctx, entry, at, crop, size, anchor, facing) => {
    const x = (facing < 0 ? 0 : at.x) - size.width * anchor.centerX;
    const y = at.y - 3 - size.height * anchor.feetY;
    ctx.save();
    try {
      ctx.imageSmoothingEnabled = true;
      if (facing < 0) { ctx.translate(at.x, 0); ctx.scale(-1, 1); }
      ctx.drawImage(entry.image, crop.x, crop.y, crop.width, crop.height, x, y, size.width, size.height);
    } catch {
      entry.status = 'error';
      return false;
    } finally { ctx.restore(); }
    return true;
  };
  return (ctx, stage, prop, at, motion = null) => {
    const asset = getSourceSceneCompanionVisualAsset(stage, prop);
    if (!asset || !ctx || !Number.isFinite(at?.x) || !Number.isFinite(at?.y)) return false;
    const animation = SARII_SOURCE_SCENE_ANIMATION;
    const facing = motion?.facing === -1 ? -1 : 1;
    if (typeof motion?.moving === 'boolean' && Number.isFinite(motion.animationTick) && motion.animationTick >= 0) {
      const atlas = request(animation.assetPath, image => hasImageSize(image)
        && image.naturalWidth === animation.columns * animation.frameSize
        && image.naturalHeight === animation.rows * animation.frameSize);
      if (atlas) {
        const frames = motion.moving ? animation.walkFrames : animation.idleFrames;
        const duration = motion.moving ? animation.walkFrameTicks : animation.idleFrameTicks;
        const frame = frames[Math.floor(motion.animationTick / duration) % frames.length];
        const side = animation.frameSize * asset.targetHeight / animation.referenceHeight;
        if (paint(ctx, atlas, at, {
          x: (frame % animation.columns) * animation.frameSize,
          y: Math.floor(frame / animation.columns) * animation.frameSize,
          width: animation.frameSize, height: animation.frameSize
        }, { width: side, height: side }, animation, facing)) return true;
      }
    }
    // A missing, loading or corrupt atlas retains the reviewed still. If
    // neither bitmap is usable, the caller keeps its native dog marker.
    const still = request(asset.assetPath);
    if (!still) return false;
    const image = still.image;
    const scale = asset.targetHeight / (image.naturalHeight * (asset.feetY - asset.topY));
    return paint(ctx, still, at, { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight },
      { width: image.naturalWidth * scale, height: image.naturalHeight * scale }, asset, facing);
  };
}

export const drawSourceSceneCompanionVisual = createSourceSceneCompanionRenderer();
