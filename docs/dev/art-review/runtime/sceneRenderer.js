import { FLOOR_Y } from './sceneRuntime.js';

const assetImage = (assets, metadata) => metadata?.status === 'generated' ? assets.images.get(metadata.src) : null;
const ratio = image => image.naturalWidth / image.naturalHeight;

function layer(ctx, image, viewWidth, cameraRatio, depth, transparent) {
  if (!image) return;
  const width = Math.max(viewWidth * (1.1 + depth * 0.38), 540 * ratio(image));
  const height = transparent ? 540 : Math.max(540, width / ratio(image));
  const x = -(width - viewWidth) * (0.15 + cameraRatio * 0.7 * depth);
  const y = transparent ? 0 : (540 - height) * 0.28;
  ctx.drawImage(image, x, y, width, height);
}

function groundLayer(ctx, image, metadata, viewWidth, cameraRatio) {
  if (!image) return;
  const sourceY = metadata?.surfaceAnchorY ?? metadata?.placement?.surfaceY;
  if (!Number.isFinite(sourceY) || sourceY <= 0 || sourceY >= image.naturalHeight) return;
  const width = Math.max(viewWidth * 1.48, 540 * ratio(image));
  const height = image.naturalHeight * (540 - FLOOR_Y) / (image.naturalHeight - sourceY);
  const x = -(width - viewWidth) * (0.15 + cameraRatio * 0.7);
  // The measured opaque surface meets the physics floor. The original source
  // remains intact; only its display transform is adapted below that anchor.
  ctx.drawImage(image, x, 540 - height, width, height);
}

function trimmed(ctx, image, metadata, x, y, width, height) {
  const box = metadata?.bbox || { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight };
  ctx.drawImage(image, box.x, box.y, box.width, box.height, x, y, width, height);
}

function drawActor(ctx, state, assets, family, options) {
  const p = state.player;
  let metadata = family?.existing?.sprite;
  let image = assetImage(assets, metadata);
  let rect, anchorX, anchorY, scale;
  let classification = 'existing-project-pose', frameIndex = 0;
  const moving = options.animation && p.grounded && Math.abs(p.vx) > 16;
  const animation = family?.animation;
  const sourceForFrame = frame => frame.source || (frame.src && frame.src !== animation?.src ? { src: frame.src, status: 'generated', width: frame.sourceWidth, height: frame.sourceHeight } : null);
  const frameImagesReady = animation?.frames?.every(frame => !sourceForFrame(frame) || assetImage(assets, sourceForFrame(frame)));
  if (state.definition.id === 'portal') {
    classification = 'single-pose-study';
    metadata = family?.existing?.singlePose;
    image = options.palettePose || assetImage(assets, metadata);
    const frameCount = animation?.frames?.length || 0;
    if (moving && !options.paletteRequiresStatic && animation?.runtimePreviewAllowed === true && frameCount === 4 && frameImagesReady && assetImage(assets, animation)) {
      frameIndex = Math.floor(state.tick / 8) % frameCount;
      classification = 'reviewed-walk-preview';
      const frame = animation.frames[frameIndex];
      metadata = sourceForFrame(frame) || animation;
      image = options.paletteSources?.get(metadata.src) || assetImage(assets, metadata);
      rect = frame.sourceRect;
      const maximumBodyHeight = animation.previewBodyHeight || animation.referenceBodyHeight || Math.max(...animation.frames.map(item => (item.bbox?.height || rect.height) * (item.sourceScale || item.normalizationScale || 1)));
      scale = 72 / maximumBodyHeight * (frame.sourceScale || frame.normalizationScale || 1);
      anchorX = frame.anchor?.x ?? frame.bbox.x + frame.bbox.width / 2;
      anchorY = frame.anchor?.y ?? frame.bbox.y + frame.bbox.height;
    } else if (image && metadata) {
      const box = metadata.bbox;
      rect = { x: 0, y: 0, width: metadata.width, height: metadata.height };
      scale = 72 / (box?.height || metadata.height);
      anchorX = box ? box.x + box.width / 2 : metadata.width / 2;
      anchorY = box ? box.y + box.height : metadata.height;
    }
  } else if (image) {
    const layout = metadata.layout || { columns: 4, rows: 4 };
    const cellW = metadata.width / layout.columns, cellH = metadata.height / layout.rows;
    const legacyMoving = moving && metadata.previewAnimationAllowed === true;
    const index = legacyMoving ? 4 + Math.floor(state.tick / 8) % 4 : 0;
    classification = legacyMoving ? 'existing-project-walk-preview' : 'existing-project-pose';
    frameIndex = index;
    const measured = metadata.frames?.find(frame => frame.index === index);
    rect = measured?.sourceRect || { x: index % layout.columns * cellW, y: Math.floor(index / layout.columns) * cellH, width: cellW, height: cellH };
    const commonHeight = metadata.frames?.length ? Math.max(...metadata.frames.map(frame => frame.bbox.height)) : cellH;
    scale = 72 / commonHeight;
    anchorX = measured?.anchor?.x ?? cellW / 2;
    anchorY = measured?.anchor?.y ?? cellH;
  }
  ctx.save();
  ctx.translate(p.x - state.cameraX, p.y);
  ctx.scale(p.facing, 1);
  if (image && rect && Number.isFinite(scale)) {
    ctx.imageSmoothingEnabled = state.definition.id === 'portal';
    ctx.drawImage(image, rect.x, rect.y, rect.width, rect.height, -anchorX * scale, -anchorY * scale, rect.width * scale, rect.height * scale);
  } else {
    // Explicit, visible failure state; no substitute character is generated.
    ctx.fillStyle = '#d2ed8b';
    ctx.fillRect(-p.width / 2, -p.height, p.width, p.height);
    ctx.fillStyle = '#141b0d'; ctx.font = '18px Arial'; ctx.textAlign = 'center'; ctx.fillText('?', 0, -p.height / 2);
  }
  ctx.restore();
  return { src: metadata?.src || null, classification, frameIndex, imagePresent: Boolean(image && rect),
    scale: Number.isFinite(scale) ? scale : null, paletteApplied: Boolean(image && (image === options.palettePose || image === options.paletteSources?.get(metadata?.src))),
    anchor: { x: p.x, y: p.y } };
}

export function renderScene(ctx, state, assets, viewWidth, options = {}) {
  const def = state.definition;
  const family = assets.manifest?.families?.find(item => item.id === def.id);
  const span = Math.max(1, def.width - viewWidth);
  const progress = options.parallax ? state.cameraX / span : 0;
  const far = assetImage(assets, family?.layers?.far);
  const fallback = assetImage(assets, family?.existing?.illustration);
  ctx.clearRect(0, 0, viewWidth, 540);
  ctx.fillStyle = '#0b1210'; ctx.fillRect(0, 0, viewWidth, 540);
  ctx.imageSmoothingEnabled = true;
  layer(ctx, far || fallback, viewWidth, progress, 0.22, false);
  if (!far) { ctx.fillStyle = '#07100c42'; ctx.fillRect(0, 0, viewWidth, 540); }
  layer(ctx, assetImage(assets, family?.layers?.middle), viewWidth, progress, 0.64, true);

  ctx.save();
  const floors = def.solids.filter(solid => solid.role === 'floor');
  ctx.beginPath();
  for (const solid of floors) ctx.rect(solid.x - state.cameraX, FLOOR_Y - 4, solid.width, 540 - FLOOR_Y + 4);
  ctx.clip();
  const gradient = ctx.createLinearGradient(0, FLOOR_Y, 0, 540);
  gradient.addColorStop(0, def.base); gradient.addColorStop(1, '#10150f');
  ctx.fillStyle = gradient; ctx.fillRect(0, FLOOR_Y, viewWidth, 540 - FLOOR_Y);
  groundLayer(ctx, assetImage(assets, family?.layers?.ground), family?.layers?.ground, viewWidth, progress);
  ctx.restore();

  const decor = assetImage(assets, family?.existing?.decor);
  const groundMetadata = family?.layers?.ground;
  const groundTexture = assetImage(assets, groundMetadata);
  for (const solid of def.solids) {
    const x = solid.x - state.cameraX;
    if (x + solid.width < -80 || x > viewWidth + 80) continue;
    if (solid.role === 'floor') {
      ctx.fillStyle = def.trim; ctx.globalAlpha = 0.62;
      ctx.fillRect(x, solid.y, solid.width, 2); ctx.globalAlpha = 1;
      continue;
    }
    if (decor && solid.role === 'platform' && def.id !== 'portal') {
      const box = family.existing.decor.bbox;
      const height = solid.width * box.height / box.width;
      const surface = def.id === 'final-fantasy-vii' ? 0.39 : def.id === 'crash-bandicoot' ? 0.22 : 0.12;
      trimmed(ctx, decor, family.existing.decor, x, solid.y - height * surface, solid.width, height);
    }
    ctx.fillStyle = def.base; ctx.fillRect(x, solid.y, solid.width, solid.height);
    if (groundTexture && Number.isFinite(groundMetadata.surfaceAnchorY)) {
      const sourceY = groundMetadata.surfaceAnchorY;
      const remaining = groundTexture.naturalHeight - sourceY;
      // Reuse a material sample of the existing floor on the authored solid.
      // This is normal Canvas texture mapping, not a new generated asset.
      ctx.drawImage(groundTexture, groundTexture.naturalWidth * 0.3, sourceY + remaining * 0.45,
        groundTexture.naturalWidth * 0.22, Math.max(2, remaining * 0.4), x, solid.y, solid.width, solid.height);
      ctx.drawImage(groundTexture, groundTexture.naturalWidth * 0.3, sourceY,
        groundTexture.naturalWidth * 0.22, Math.max(2, remaining * 0.1), x, solid.y, solid.width, 6);
    }
    ctx.fillStyle = def.trim; ctx.globalAlpha = 0.65; ctx.fillRect(x, solid.y, solid.width, 2); ctx.globalAlpha = 1;
    ctx.fillStyle = '#10180d66'; ctx.fillRect(x, solid.y + 8, solid.width, 3);
    if (solid.role === 'ceiling') {
      ctx.strokeStyle = `${def.trim}88`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x + 10, solid.y); ctx.lineTo(x + 10, 0); ctx.moveTo(x + solid.width - 10, solid.y); ctx.lineTo(x + solid.width - 10, 0); ctx.stroke();
    }
  }
  for (const [index, worldX] of def.points.entries()) {
    const x = worldX - state.cameraX;
    if (x < -40 || x > viewWidth + 40) continue;
    const visited = state.visited.has(index);
    ctx.fillStyle = visited ? def.accent : '#111a12';
    ctx.strokeStyle = def.accent; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, FLOOR_Y - 20, visited ? 7 : 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(x, FLOOR_Y - 10); ctx.lineTo(x, FLOOR_Y); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.font = '10px Arial'; ctx.textAlign = 'center'; ctx.fillStyle = def.accent; ctx.fillText(`0${index + 1}`, x, FLOOR_Y - 38);
  }
  const end = def.width - 75 - state.cameraX;
  if (def.id === 'portal' && decor) {
    trimmed(ctx, decor, family.existing.decor, end - 65, FLOOR_Y - 128, 130, 142);
  } else {
    ctx.fillStyle = '#0b130ccf'; ctx.fillRect(end - 30, FLOOR_Y - 108, 60, 108);
    ctx.strokeStyle = def.accent; ctx.lineWidth = 2; ctx.strokeRect(end - 30, FLOOR_Y - 108, 60, 108);
    ctx.fillStyle = def.accent; ctx.font = '28px Arial'; ctx.textAlign = 'center'; ctx.fillText('→', end, FLOOR_Y - 45);
  }
  const actor = drawActor(ctx, state, assets, family, options);
  if (options.collision) {
    ctx.save(); ctx.lineWidth = 1.5;
    for (const solid of def.solids) {
      ctx.fillStyle = '#e3ef8819'; ctx.strokeStyle = '#e3ef88';
      ctx.fillRect(solid.x - state.cameraX, solid.y, solid.width, solid.height);
      ctx.strokeRect(solid.x - state.cameraX, solid.y, solid.width, solid.height);
    }
    const p = state.player; ctx.strokeStyle = '#91f4ff'; ctx.strokeRect(p.x - p.width / 2 - state.cameraX, p.y - p.height, p.width, p.height);
    ctx.fillStyle = '#91f4ff'; ctx.beginPath(); ctx.arc(p.x - state.cameraX, p.y, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  return { actor };
}
