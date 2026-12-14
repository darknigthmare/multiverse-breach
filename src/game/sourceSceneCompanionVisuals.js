import { resolveSourceScene } from './sourceSceneStages.js';

// A static story-prop image, never a playable hero or a combat animation.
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

export function getSourceSceneCompanionVisualAsset(stage, prop) {
  const scene = resolveSourceScene(stage);
  const asset = SARII_SOURCE_SCENE_VISUAL;
  if (!scene || scene.id !== asset.stageId || scene.sourceSceneId !== asset.sourceSceneId
    || scene.universe !== asset.universe || prop?.id !== asset.propId || prop.kind !== 'companion') return null;
  return asset;
}

const createBrowserImage = () => typeof Image === 'undefined' ? null : new Image();
const hasImageSize = image => Number.isFinite(image?.naturalWidth) && image.naturalWidth > 0
  && Number.isFinite(image?.naturalHeight) && image.naturalHeight > 0;

export function createSourceSceneCompanionRenderer(createImage = createBrowserImage) {
  let entry = null;
  return (ctx, stage, prop, at) => {
    const asset = getSourceSceneCompanionVisualAsset(stage, prop);
    if (!asset || !ctx || !Number.isFinite(at?.x) || !Number.isFinite(at?.y)) return false;
    if (!entry) {
      let image;
      try { image = createImage(); }
      catch { return false; }
      if (!image) return false;
      entry = { image, status: 'loading' };
      image.decoding = 'async';
      image.onload = () => { entry.status = hasImageSize(image) ? 'ready' : 'error'; };
      image.onerror = () => { entry.status = 'error'; };
      try {
        image.src = asset.assetPath;
        if (image.complete && hasImageSize(image)) entry.status = 'ready';
      } catch { entry.status = 'error'; }
    }
    if (entry.status !== 'ready' || !hasImageSize(entry.image)) return false;

    const image = entry.image;
    const scale = asset.targetHeight / (image.naturalHeight * (asset.feetY - asset.topY));
    const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
    const x = at.x - width * asset.centerX;
    // Keep the mission's existing SARII label immediately below the paws.
    const y = at.y - 3 - height * asset.feetY;
    ctx.save();
    try {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(image, 0, 0, image.naturalWidth, image.naturalHeight, x, y, width, height);
    } catch {
      entry.status = 'error';
      return false;
    } finally { ctx.restore(); }
    return true;
  };
}

export const drawSourceSceneCompanionVisual = createSourceSceneCompanionRenderer();
