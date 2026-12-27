import { specialFrame } from './nexusStandInMoves.js';
import { patrolPose, paintPatrol } from './nexusPatrolArt.js';
import { createReducedMotionReader } from './reducedMotion.js';

const reducedMotion = createReducedMotionReader();
const frames = new Map();

export function midnightPose(actor,time) {
  const {row}=patrolPose(actor.state==='super'||actor.state==='cast'?'special':actor.state,time);
  const tick=Number.isFinite(time)?Math.max(0,time):0;
  const col=reducedMotion()?[0,2,4,3,4,2,2,7][row]:row===7?7:
    row===4?specialFrame(actor,tick):Math.floor(tick/[9,4,3,6,4,4,5,6][row])%8;
  return {row,col};
}

export function outfitPose(actor, time) {
  const { row, frame } = patrolPose(actor.state, time);
  return { row, col: reducedMotion() ? [0,0,3,2,3,2,2,5][row] : frame };
}

// Rasterize only frames actually seen by the player. A cache entry is a
// complete immutable body so paletteSpriteImage can also cache its colours.
export function patrolFrame(outfit, actor, time, still) {
  if (!outfit?.patrol || actor?.nexusOutfitId !== outfit.id || actor.id !== outfit.heroId ||
      actor.universe !== outfit.universe || actor.sourceLocked || actor.sourceSceneId ||
      typeof Path2D !== 'function' || !globalThis.document?.createElement) return still;
  const { row, col } = outfit.patrol.night ? midnightPose(actor,time) : outfitPose(actor, time);
  const key = outfit.id + '/' + row + '/' + col;
  let canvas = frames.get(key);
  if (canvas) frames.delete(key);
  else {
    canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    if (!ctx) return still;
    paintPatrol(ctx, outfit.patrol, row, col);
    // Up to 48 RGBA frames, 13.2 MiB independent of roster size.
    if (frames.size >= 48) frames.delete(frames.keys().next().value);
  }
  frames.set(key, canvas);
  return canvas;
}
