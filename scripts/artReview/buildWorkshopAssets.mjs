import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const gallery = path.join(root, 'docs/dev/art-review');
const target = path.join(gallery, 'workshop-assets.json');
const check = process.argv.includes('--check');
const sourceAssetsCommit = 'ba9f29505470952e406ffd746319e2bd25711d6b';
const threshold = 12;
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const catalogue = JSON.parse(await readFile(path.join(gallery, 'catalogue.json'), 'utf8'));
const promptFile = 'scripts/artReview/prompts-workshop-wave-04.json';
const promptRecords = existsSync(path.join(root, promptFile)) ? JSON.parse(await readFile(path.join(root, promptFile), 'utf8')).jobs : [];
const reviewFile = path.join(gallery, 'reviews/workshop-wave-04.json');
const review = existsSync(reviewFile) ? JSON.parse(await readFile(reviewFile, 'utf8')) : null;
const reviewed = new Map((review?.entries || []).map(entry => [entry.id, entry]));
const executionLog = 'execution-workshop-wave-04.json';
const executionFile = path.join(gallery, executionLog);
const execution = existsSync(executionFile) ? JSON.parse(await readFile(executionFile, 'utf8')) : null;
const blockedAttempts = (execution?.events || []).filter(event => event.block || event.outcome === 'blocked').map(event => {
  if (event.asset && existsSync(safeFile(event.asset))) throw Error(`Un fichier est attribué au refus ${event.id}`);
  return { id: event.id, entryId: event.entryId, asset: event.asset, status: 'blocked', attempt: event.attempt, ...event.block };
});
const familyIds = ['final-fantasy-vii', 'crash-bandicoot', 'spyro', 'portal'];
const entries = [];
const cache = new Map();

function safeFile(src) {
  if (!src || path.isAbsolute(src) || src.includes('\\') || src.split('/').includes('..')) throw Error(`Chemin non local ${src}`);
  return path.join(gallery, src);
}

function bounds(pixels, imageWidth, imageHeight, rectangle = { x: 0, y: 0, width: imageWidth, height: imageHeight }) {
  let left = rectangle.width, right = -1, top = rectangle.height, bottom = -1;
  let visiblePixels = 0, transparentPixels = 0;
  for (let y = 0; y < rectangle.height; y++) for (let x = 0; x < rectangle.width; x++) {
    const alpha = pixels[((rectangle.y + y) * imageWidth + rectangle.x + x) * 4 + 3];
    if (alpha === 0) transparentPixels++;
    if (alpha <= threshold) continue;
    visiblePixels++;
    left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  const bbox = visiblePixels ? { x: left, y: top, width: right - left + 1, height: bottom - top + 1 } : null;
  return { visiblePixels, transparentPixels, bbox,
    margins: bbox ? { left, top, right: rectangle.width - right - 1, bottom: rectangle.height - bottom - 1 } : null };
}

async function pixelsAt(src) {
  const bytes = await readFile(safeFile(src));
  const meta = await sharp(bytes).metadata();
  const { data, info } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { bytes, meta, pixels: data, width: info.width, height: info.height };
}

async function metadata(src) {
  if (cache.has(src)) return cache.get(src);
  const image = await pixelsAt(src);
  const result = { src, status: 'generated', sha256: hash(image.bytes), bytes: image.bytes.length,
    width: image.width, height: image.height, channels: image.meta.channels, alpha: Boolean(image.meta.hasAlpha),
    alphaThreshold: threshold, ...bounds(image.pixels, image.width, image.height) };
  cache.set(src, result);
  return result;
}

async function existing(asset, extra = {}) {
  const value = await metadata(asset.src);
  if (asset.sha256 !== value.sha256) throw Error(`L’image de la galerie a changé ${asset.src}`);
  return { ...value, ...extra };
}

function sourceOf(asset, continuity) {
  return { src: asset.src, sha256: asset.sha256, continuity,
    scope: 'Image antérieure de l’atelier utilisée comme référence de direction et d’identité. Aucune mesure canonique déduite.' };
}

function lowerBandAnchor(image, sourceRect, box) {
  if (!box) return { anchor: null, anchorMethod: 'none' };
  const bandHeight = Math.max(3, Math.round(box.height * 0.015));
  const band = { x: box.x, y: box.y + box.height - bandHeight, width: box.width, height: bandHeight };
  let left = Infinity, right = -Infinity;
  for (let y = band.y; y < band.y + band.height; y++) for (let x = box.x; x < box.x + box.width; x++) {
    if (image.pixels[((sourceRect.y + y) * image.width + sourceRect.x + x) * 4 + 3] <= threshold) continue;
    left = Math.min(left, x); right = Math.max(right, x);
  }
  return { anchor: { x: Number.isFinite(left) ? (left + right + 1) / 2 : box.x + box.width / 2, y: box.y + box.height },
    anchorMethod: 'midpoint-of-lower-visible-pixels', anchorSampleBand: band };
}

async function historicalFrameMetadata(sprite, layout) {
  const image = await pixelsAt(sprite.src);
  if (image.width % layout.columns || image.height % layout.rows) throw Error(`Grille antérieure non entière ${sprite.src}`);
  const width = image.width / layout.columns, height = image.height / layout.rows;
  sprite.frames = [];
  for (const index of [0, 4, 5, 6, 7]) {
    const sourceRect = { x: index % layout.columns * width, y: Math.floor(index / layout.columns) * height, width, height };
    const measured = bounds(image.pixels, image.width, image.height, sourceRect);
    sprite.frames.push({ index, sourceRect, ...measured, ...lowerBandAnchor(image, sourceRect, measured.bbox) });
  }
  const horizontal = sprite.frames.map(frame => frame.anchor?.x).filter(Number.isFinite);
  sprite.lowerBandHorizontalSpreadPixels = Math.max(...horizontal) - Math.min(...horizontal);
  if (sprite.lowerBandHorizontalSpreadPixels > width * 0.1) {
    const centres = sprite.frames.filter(frame => frame.bbox).map(frame => frame.bbox.x + frame.bbox.width / 2).sort((a, b) => a - b);
    const commonX = centres[Math.floor(centres.length / 2)];
    for (const frame of sprite.frames) {
      frame.measuredLowerBandAnchor = { ...frame.anchor };
      frame.anchor.x = commonX;
      frame.anchorMethod = 'fixed-median-of-frame-bbox-centres-with-visible-bottom';
    }
    sprite.anchorHorizontalFallback = 'La bande basse change de pied d’appui. Un centre X commun évite que la silhouette saute horizontalement entre deux cellules.';
  }
  sprite.previewBodyHeight = Math.max(...sprite.frames.map(frame => frame.bbox?.height || 0));
  const heights = sprite.frames.map(frame => frame.bbox?.height || 0);
  sprite.previewBodyHeightSpreadRatio = sprite.previewBodyHeight ? (Math.max(...heights) - Math.min(...heights)) / sprite.previewBodyHeight : null;
  sprite.previewTargetHeight = 72;
  sprite.bboxCoordinateSpace = 'frame-local'; sprite.anchorCoordinateSpace = 'frame-local';
  sprite.anchorScope = 'Repère calculé sur une bande basse de pixels visibles pour le laboratoire. Aucune reconnaissance anatomique des pieds ni nouvelle validation des animations historiques.';
  return sprite;
}

async function surfacePlacement(src) {
  const { pixels, width, height } = await pixelsAt(src);
  const alphaMinimum = 230, requiredCoverage = 0.95;
  let surfaceAnchorY = null;
  for (let y = 0; y < height; y++) {
    let opaque = 0;
    for (let x = 0; x < width; x++) if (pixels[(y * width + x) * 4 + 3] >= alphaMinimum) opaque++;
    if (opaque / width >= requiredCoverage) { surfaceAnchorY = y; break; }
  }
  return { surfaceAnchorY, surfaceAnchorFraction: surfaceAnchorY === null ? null : surfaceAnchorY / height,
    surfaceAnchorMeasurement: { alphaMinimum, requiredCoverage,
      scope: 'Repère horizontal de placement calculé sur l’opacité du PNG. Ce repère ne décrit ni le contour de collision ni une mesure canonique du niveau.' } };
}

async function proposed({ id, family, kind, role, src, source, alphaExpected }) {
  const expected = { realTransparency: alphaExpected, ...(kind === 'component' ? { minimumClearMargin: 4 } : {}) };
  const prompt = promptRecords.find(record => record.asset === src);
  const generationBrief = prompt ? { id: prompt.id, promptRecordFile: promptFile, promptSha256: hash(prompt.prompt),
    transparentBackground: prompt.transparentBackground,
    inputReferences: await Promise.all(prompt.references.map(async reference => ({ src: reference, sha256: hash(await readFile(safeFile(reference))) }))) } : null;
  if (!existsSync(safeFile(src))) {
    const missing = { id, family, kind, role, src, status: 'missing', source, generationBrief, expected,
      technicalReady: false, runtimePreviewAllowed: false, artisticReview: 'pending', canonicalFidelityApproved: false, runtimeIntegrated: false };
    entries.push(missing); return missing;
  }
  const measured = await metadata(src);
  const placement = kind === 'layer' && role === 'ground' ? await surfacePlacement(src) : {};
  const checks = [
    { label: 'Image décodable et non vide', passed: measured.visiblePixels > 0 },
    { label: alphaExpected ? 'Transparence réelle' : 'Plan lointain opaque', passed: alphaExpected ? measured.alpha && measured.transparentPixels > 0 : measured.transparentPixels === 0 }
  ];
  if (kind === 'component') checks.push({ label: 'Silhouette utile entière et marge sur les quatre côtés', passed: measured.margins && Object.values(measured.margins).every(value => value >= expected.minimumClearMargin) });
  const technicalReady = checks.every(item => item.passed === true);
  const note = reviewed.get(id);
  const matchingReview = note?.sha256 === measured.sha256 ? note : null;
  const result = { id, family, kind, role, ...measured, ...placement, source, generationBrief, expected, checks, technicalReady,
    runtimePreviewAllowed: technicalReady && kind !== 'animation', artisticReview: matchingReview?.reviewStatus || 'pending', canonicalFidelityApproved: false, runtimeIntegrated: false,
    ...(matchingReview ? { visualReview: { sha256: matchingReview.sha256, status: matchingReview.reviewStatus, report: 'reviews/workshop-wave-04.json' } } : {}) };
  entries.push(result); return result;
}

async function animation(source) {
  const entry = await proposed({ id: 'portal-chell-walk', family: 'portal', kind: 'animation', role: 'walk',
    src: 'assets/portal/animation/chell-walk.png', source, alphaExpected: true });
  entry.columns = 4; entry.rows = 1; entry.frameCount = 4; entry.fps = 6;
  entry.bboxCoordinateSpace = 'frame-local'; entry.anchorCoordinateSpace = 'frame-local'; entry.frames = [];
  entry.previewScope = 'Aperçu de développement uniquement, sans intégration aux modes de jeu ni approbation 1:1.';
  if (entry.status !== 'generated') return entry;
  const image = await pixelsAt(entry.src);
  entry.gridDivisible = image.width % entry.columns === 0;
  entry.checks.push({ label: 'Grille de quatre cellules entières', passed: entry.gridDivisible });
  if (!entry.gridDivisible) {
    entry.technicalReady = false;
    entry.runtimePreviewAllowed = false;
    return entry;
  }
  const width = image.width / entry.columns;
  const frameHashes = [];
  for (let index = 0; index < entry.frameCount; index++) {
    const sourceRect = { x: index * width, y: 0, width, height: image.height };
    const measured = bounds(image.pixels, image.width, image.height, sourceRect);
    const frameHash = createHash('sha256');
    for (let y = 0; y < image.height; y++) {
      const start = (y * image.width + sourceRect.x) * 4;
      frameHash.update(image.pixels.subarray(start, start + width * 4));
    }
    const sha256 = frameHash.digest('hex');
    frameHashes.push(sha256);
    const bbox = measured.bbox;
    entry.frames.push({ index, sourceRect, ...measured, pixelSha256: sha256,
      source: { src: entry.src, status: entry.status, sha256: entry.sha256, width: entry.width, height: entry.height, alpha: entry.alpha },
      normalizationScale: 1, sourceScale: 1,
      anchor: bbox ? { x: bbox.x + bbox.width / 2, y: bbox.y + bbox.height } : null });
  }
  entry.checks.push({ label: 'Quatre cellules visibles et détourées', passed: entry.frames.every(frame => frame.visiblePixels > 0 && frame.transparentPixels > 0) });
  entry.checks.push({ label: 'Quatre silhouettes entières dans leurs cellules', passed: entry.frames.every(frame => frame.margins && Object.values(frame.margins).every(value => value >= 4)) });
  entry.checks.push({ label: 'Cellules de pixels distinctes, sans duplication exacte', passed: new Set(frameHashes).size === entry.frameCount });
  const heights = entry.frames.map(frame => frame.bbox?.height || 0);
  entry.bodyHeightSpreadRatio = Math.max(...heights) ? (Math.max(...heights) - Math.min(...heights)) / Math.max(...heights) : null;
  entry.previewBodyHeight = Math.max(...heights);
  entry.distinctPixelCellsDoNotCertifyAnimation = true;
  entry.technicalReady = entry.checks.every(item => item.passed === true);
  entry.sourceImages = [...new Map(entry.frames.map(frame => [frame.source.src, frame.source])).values()];
  entry.sequenceSha256 = hash(JSON.stringify(entry.frames.map(frame => ({ index: frame.index, src: frame.source.src, sha256: frame.source.sha256, sourceRect: frame.sourceRect, anchor: frame.anchor, normalizationScale: frame.normalizationScale }))));
  entry.classification = 'single-sheet-four-frame-study';
  entry.technicalReady = entry.checks.every(item => item.passed === true);
  const note = reviewed.get(entry.id);
  entry.runtimePreviewAllowed = Boolean(entry.technicalReady && note?.sha256 === entry.sha256 && note?.sequenceSha256 === entry.sequenceSha256 && note.runtimePreviewAllowed === true);
  return entry;
}

const families = [];
for (const id of familyIds) {
  const rows = catalogue.entries.filter(entry => entry.universeId === id);
  const row = category => rows.find(entry => entry.category === category);
  const illustration = await existing(row('illustration').candidate);
  const decor = await existing(row('decor').candidate);
  const prop = await existing(row('prop').candidate);
  const sprite = await historicalFrameMetadata(await existing(row('sprite').old, { layout: row('sprite').oldLayout, classification: 'existing-project-atlas' }), row('sprite').oldLayout);
  sprite.previewAnimationAllowed = id !== 'spyro' && id !== 'portal';
  sprite.previewAnimationReview = id === 'spyro'
    ? 'Les cellules 4 à 7 représentent des états distincts de glissade, vol, saut et charge, avec une variation importante des hauteurs. Le laboratoire conserve la pose fixe.'
    : 'États du fichier antérieur conservés pour une prévisualisation de développement, sans nouvelle approbation artistique ni validation de fidélité.';
  const singlePose = row('sprite').status === 'generated' ? await existing(row('sprite').candidate, { classification: 'existing-single-pose' }) : null;
  const continuity = row('illustration').continuity;
  const layers = {};
  for (const role of ['far', 'middle', 'ground']) layers[role] = await proposed({ id: `${id}-layer-${role}`, family: id,
    kind: 'layer', role, src: `assets/${id}/layers/${role}.png`, source: sourceOf(illustration, continuity), alphaExpected: role !== 'far' });
  const components = {};
  if (id === 'portal' || id === 'crash-bandicoot') for (const role of ['shoe-left', 'shoe-right']) components[role] = await proposed({ id: `${id}-${role}`,
    family: id, kind: 'component', role, src: `assets/${id}/components/${role}.png`, source: sourceOf(prop, continuity), alphaExpected: true });
  families.push({ id, universe: row('illustration').universe, continuity,
    existing: { illustration, decor, prop, sprite, singlePose }, layers, components,
    animation: id === 'portal' ? await animation(sourceOf(singlePose, continuity)) : null });
}

const tally = kind => {
  const rows = entries.filter(entry => entry.kind === kind);
  return { planned: rows.length, generated: rows.filter(entry => entry.status === 'generated').length,
    missing: rows.filter(entry => entry.status === 'missing').length, technicalReady: rows.filter(entry => entry.technicalReady).length };
};
const result = { version: 1, updatedAt: '2026-12-29', sourceAssetsCommit, executionLog, blockedAttempts,
  scope: 'Atelier d’assemblage hors jeu. Les images présentes ne valent ni approbation de fidélité 1:1 ni intégration aux modes de jeu.',
  alphaThreshold: threshold, families, entries,
  totals: { planned: entries.length, generated: entries.filter(entry => entry.status === 'generated').length,
    missing: entries.filter(entry => entry.status === 'missing').length, technicalReady: entries.filter(entry => entry.technicalReady).length,
    runtimePreviewAllowed: entries.filter(entry => entry.runtimePreviewAllowed).length,
    canonicalFidelityApproved: 0, runtimeIntegrated: 0,
    blockedCorrectionAttempts: blockedAttempts.length,
    layers: tally('layer'), components: tally('component'), animation: tally('animation') } };
const rendered = JSON.stringify(result, null, 2) + '\n';
if (check) {
  if (await readFile(target, 'utf8') !== rendered) throw Error('workshop-assets.json doit être régénéré.');
} else await writeFile(target, rendered);
console.log(JSON.stringify({ checked: check, ...result.totals }));
