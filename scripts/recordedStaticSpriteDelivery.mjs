import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import sharp from 'sharp';
import { projectAssetPath } from './dlcAssetPaths.mjs';

const status = 'recorded-static-imagegen';
const identity = entry => `${entry.kind}:${entry.id}`;
const digest = value => createHash('sha256').update(value).digest('hex');
const states = ['idle', 'run', 'attack', 'defense', 'support', 'special', 'hit', 'dead'];
const receiptPathIsValid = value => typeof value === 'string'
  && /^docs\/(?:assets|audits)\/.+\.json$/u.test(value)
  && !/[\\:%?#]/u.test(value)
  && ![...value].some(character => character.codePointAt(0) < 32 || character.codePointAt(0) === 127)
  && value.split('/').every(part => part && part !== '.' && part !== '..');

const requireProof = (condition, entry, reason) => {
  if (!condition) throw new Error(`Recorded static sprite ${identity(entry)}: ${reason}`);
};

const normalizedTrim = (trim, entry) => {
  const result = {};
  for (const edge of ['left', 'top', 'right', 'bottom']) {
    const value = trim?.[edge] ?? 0;
    requireProof(Number.isInteger(value) && value >= 0, entry, 'invalid render trim');
    result[edge] = value;
  }
  return result;
};

/** Validate the delivered file independently of its future animation prompt. */
export async function verifyRecordedStaticSpriteDelivery({ entry, previous, receipt, image, layout }) {
  const require = (condition, reason) => requireProof(condition, entry, reason);
  require(['hero', 'enemy', 'boss'].includes(entry.kind), 'unsupported static actor kind');
  for (const field of ['kind', 'id', 'universe', 'output']) {
    require(previous[field] === entry[field] && receipt?.[field] === entry[field], `${field} mismatch`);
  }
  require(previous.provenanceStatus === status && receipt.provenanceStatus === status, 'receipt status mismatch');
  require(previous.available === true && previous.source === 'openai' && receipt.fileAvailable === true, 'delivery is not recorded as available');
  require(receipt.schemaVersion === 1, 'unsupported receipt schema');
  require(receipt.generation?.provider === 'OpenAI' && receipt.generation?.interface === 'built-in image_gen', 'generation provider mismatch');
  const generation = receipt.generation;
  require(typeof generation.prompt === 'string' && generation.prompt.length > 0
    && digest(generation.prompt) === generation.promptSha256, 'generation prompt hash mismatch');
  require(previous.spritePrompt === generation.prompt, 'recorded generation prompt mismatch');
  require(previous.generationId === generation.generationId
    && (/^exec-[a-z0-9-]+$/iu.test(generation.generationId)
      || /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu.test(generation.generationId)), 'generation identifier mismatch');
  require(Buffer.isBuffer(image) && digest(image) === receipt.image?.sha256
    && previous.outputSha256 === receipt.image.sha256, 'image hash mismatch');
  require(image.length === receipt.image.bytes, 'image byte count mismatch');
  const metadata = await sharp(image, { failOn: 'error' }).metadata();
  require(metadata.format === 'png' && metadata.channels === 4 && metadata.hasAlpha
    && (metadata.pages || 1) === 1, 'image is not a single RGBA PNG');
  require(metadata.width === receipt.image.width && metadata.height === receipt.image.height
    && receipt.image.channels === 4 && receipt.image.format === 'png', 'recorded image dimensions mismatch');
  require(layout?.columns === 1 && layout.rows === 1 && receipt.layout?.columns === 1
    && receipt.layout.rows === 1, 'runtime/receipt layout is not 1x1');
  const sourceFacing = receipt.layout.sourceFacing ?? 'right';
  require(['left', 'right'].includes(sourceFacing)
    && (layout.sourceFacing ?? 'right') === sourceFacing
    && (previous.sourceFacing ?? 'right') === sourceFacing, 'source facing mismatch');
  require(previous.frameCount === 1 && previous.animated === false
    && receipt.layout.frameCount === 1 && receipt.layout.animated === false, 'frame count mismatch');
  require(isDeepStrictEqual(previous.frame, { width: metadata.width, height: metadata.height, columns: 1, rows: ['idle'] }), 'recorded frame geometry mismatch');
  require(previous.animationStatus === 'pending' && receipt.animationStatus === 'pending', 'static delivery claims completed animation');
  require(!layout.trimByState && !layout.trimByRow
    && states.every(state => !Object.hasOwn(layout.rowByState || {}, state) || layout.rowByState[state] === 0), 'runtime state changes the static frame');
  const trim = normalizedTrim(layout.trim, entry);
  require(isDeepStrictEqual(trim, normalizedTrim(receipt.layout.trim, entry))
    && isDeepStrictEqual(trim, normalizedTrim(previous.renderTrim, entry)), 'render trim mismatch');
  const rectangle = { x: trim.left, y: trim.top,
    width: metadata.width - trim.left - trim.right, height: metadata.height - trim.top - trim.bottom };
  require(rectangle.width > 0 && rectangle.height > 0
    && isDeepStrictEqual(rectangle, receipt.layout.sourceRectangle), 'source rectangle mismatch');
  require(receipt.canonicalFidelityApproved === false && receipt.visualReview?.canonicalFidelityApproved === false
    && receipt.visualReview.exactOneToOneStatus === 'unverified', 'receipt claims unverified artistic approval');

  return {
    frame: { width: metadata.width, height: metadata.height, columns: 1, rows: ['idle'] },
    available: true,
    source: 'openai',
    provenanceStatus: status,
    provenanceRecord: previous.provenanceRecord,
    generationId: generation.generationId,
    outputSha256: receipt.image.sha256,
    spritePrompt: generation.prompt,
    frameCount: 1,
    animated: false,
    animationStatus: 'pending',
    renderTrim: { ...receipt.layout.trim },
    ...(sourceFacing === 'left' ? { sourceFacing } : {}),
    visualReviewStatus: receipt.visualReview.status,
    canonicalFidelityApproved: false,
    exactOneToOneStatus: 'unverified'
  };
}

/** All validation finishes before the caller writes any catalog or registry. */
export async function loadRecordedStaticSpriteDeliveries({ entries, previousManifest, readReceipt, readImage, getSpriteSheetLayout }) {
  if (!Array.isArray(previousManifest?.entries)) {
    throw new Error('Recorded static sprite manifest: entries must be an array');
  }
  const current = new Map(entries.map(entry => [identity(entry), entry]));
  const previousEntries = previousManifest.entries;
  const deliveries = new Map();
  for (const previous of previousEntries.filter(entry => entry.provenanceStatus === status)) {
    const key = identity(previous);
    const entry = current.get(key);
    requireProof(entry && entries.filter(item => identity(item) === key).length === 1
      && previousEntries.filter(item => identity(item) === key).length === 1, previous, 'missing or duplicate current/recorded identity');
    requireProof(entry.output === previous.output && entry.universe === previous.universe, entry, 'current output or universe mismatch');
    requireProof(projectAssetPath(`public${entry.output}`)?.publicPath === entry.output
      && entry.output.startsWith('/sprites/generated/') && entry.output.endsWith('.png'), entry, 'invalid public PNG path');
    requireProof(receiptPathIsValid(previous.provenanceRecord), entry, 'invalid receipt path');
    const [receipt, image] = await Promise.all([readReceipt(previous.provenanceRecord), readImage(entry.output)]);
    deliveries.set(key, await verifyRecordedStaticSpriteDelivery({
      entry, previous, receipt, image, layout: getSpriteSheetLayout(entry.output)
    }));
  }
  return deliveries;
}
