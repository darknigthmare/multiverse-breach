import { resolveSourceScene } from './sourceSceneStages.js';

// Dedicated scene art is separate from the universe-wide stage packs. Public
// URLs are prepared from the owning DLC's assets/ directory during the build.
// Availability does not certify the scene reconstruction as an exact film frame.
// Runtime review covers backdrop scale/layering, independently of source fidelity.
export const SOURCE_SCENE_VISUAL_ASSETS = Object.freeze({
  sulaco_cargo_airlock_1986: Object.freeze({
    stageId: 50101,
    universe: 'Aliens',
    assetPath: '/images/source-scenes/sulaco-cargo-airlock-1986-v1-2026-12-14.png',
    runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
    runtimeReviewMethod: 'native-canvas2d-1040x460',
    visualReviewStatus: 'pending',
    canonicalFidelityApproved: false
  }),
  narcissus_escape_1979: Object.freeze({
    stageId: 50102,
    universe: 'Alien',
    assetPath: '/images/source-scenes/narcissus-escape-1979-v1-2026-12-14.png',
    runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
    runtimeReviewMethod: 'native-canvas2d-1040x460',
    visualReviewStatus: 'pending',
    canonicalFidelityApproved: false
  }),
  blast_pit_test_silo_1998: Object.freeze({
    stageId: 50103,
    universe: 'Half-Life',
    assetPath: '/images/source-scenes/blast-pit-test-silo-1998-v1-2026-12-14.png',
    runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
    runtimeReviewMethod: 'native-canvas2d-1040x460',
    visualReviewStatus: 'pending',
    canonicalFidelityApproved: false
  }),
  prey_1719_naru_feral_bog: Object.freeze({
    stageId: 50106,
    universe: 'Prey',
    assetPath: '/images/source-scenes/prey-1719-naru-feral-bog-v1-2026-12-14.png',
    runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
    runtimeReviewMethod: 'native-canvas2d-1040x460',
    visualReviewStatus: 'pending',
    canonicalFidelityApproved: false
  })
});

export function getSourceSceneVisualAsset(stage) {
  const scene = resolveSourceScene(stage);
  if (!scene) return null;
  const asset = SOURCE_SCENE_VISUAL_ASSETS[scene.sourceSceneId];
  return asset?.stageId === scene.id && asset.universe === scene.universe ? asset : null;
}

const createBrowserImage = () => typeof Image === 'undefined' ? null : new Image();
const hasImageSize = image => Number.isFinite(image?.naturalWidth) && image.naturalWidth > 0
  && Number.isFinite(image?.naturalHeight) && image.naturalHeight > 0;

// Each renderer owns a bounded cache of the registered images. The factory also
// allows the asynchronous load/error behavior to be exercised without a DOM.
export function createSourceSceneVisualRenderer(createImage = createBrowserImage) {
  const images = new Map();

  const getImage = src => {
    if (images.has(src)) return images.get(src);
    let image;
    try { image = createImage(); }
    catch { return null; }
    if (!image) return null;

    const entry = { image, status: 'loading' };
    images.set(src, entry);
    image.decoding = 'async';
    image.onload = () => { entry.status = hasImageSize(image) ? 'ready' : 'error'; };
    image.onerror = () => { entry.status = 'error'; };
    try {
      image.src = src;
      if (image.complete && hasImageSize(image)) entry.status = 'ready';
    } catch {
      entry.status = 'error';
    }
    return entry;
  };

  return (ctx, stage, width, height) => {
    if (!ctx || !Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return false;
    const asset = getSourceSceneVisualAsset(stage);
    if (!asset) return false;
    const entry = getImage(asset.assetPath);
    if (!entry || entry.status !== 'ready' || !hasImageSize(entry.image)) return false;

    const image = entry.image;
    // Cover the logical arena without stretching. The background contains no
    // collision objects: the real grid, mission props and actors draw afterward.
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const sourceWidth = Math.min(image.naturalWidth, width / scale);
    const sourceHeight = Math.min(image.naturalHeight, height / scale);
    const sourceX = (image.naturalWidth - sourceWidth) / 2;
    const sourceY = (image.naturalHeight - sourceHeight) / 2;
    ctx.save();
    try {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
    } catch {
      // A decoded-image failure must retain the existing playable schematic.
      entry.status = 'error';
      return false;
    } finally {
      ctx.restore();
    }
    return true;
  };
}

export const drawSourceSceneVisualBackdrop = createSourceSceneVisualRenderer();
