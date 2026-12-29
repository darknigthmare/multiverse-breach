import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const folder = path.join(root, 'docs/dev/art-review');
const catalogue = JSON.parse(await readFile(path.join(folder, 'catalogue.json'), 'utf8'));
const backlog = JSON.parse(await readFile(path.join(folder, 'backlog.json'), 'utf8'));
const failures = [], warnings = [], ids = new Set();
const categories = new Set(['illustration', 'sprite', 'decor', 'prop']);
const batches = new Map((catalogue.batches || [{ id: 1 }]).map(batch => [batch.id, batch]));
const batchCounts = {};
let preserved = 0, generated = 0, transparent = 0;
const fail = message => failures.push(message);
async function inspect(asset, entry, type) {
  if (!asset.src || path.isAbsolute(asset.src) || asset.src.includes('\\') || asset.src.split('/').includes('..')) {
    fail(`${entry.id} ${type} chemin invalide`); return null;
  }
  const file = path.join(folder, asset.src);
  try {
    const bytes = await readFile(file), actual = createHash('sha256').update(bytes).digest('hex');
    if (actual !== asset.sha256) fail(`${entry.id} ${type} empreinte différente`);
    if (type === 'canonical-reference') {
      if (asset.sourceType !== 'official-store-capture' || !asset.label || !asset.scope || !asset.fetchedAt || asset.sourceGitBlob || asset.sourcePath) fail(`${entry.id} ${type} provenance externe invalide`);
      for (const address of [asset.url, asset.pageUrl]) {
        try { if (!['https:', 'http:'].includes(new URL(address).protocol)) throw Error('protocole'); }
        catch { fail(`${entry.id} ${type} URL invalide`); }
      }
    } else if (type !== 'candidate') {
      const gitBlob = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
      if (actual !== asset.sourceSha256 || gitBlob !== asset.sourceGitBlob || !asset.sourcePath) fail(`${entry.id} ${type} source différente`);
    }
    const meta = await sharp(bytes).metadata();
    if (meta.width !== asset.width || meta.height !== asset.height) fail(`${entry.id} ${type} dimensions différentes`);
    return { bytes, meta };
  } catch (error) { fail(`${entry.id} ${type} ${error.message}`); return null; }
}
for (const entry of catalogue.entries) {
  if (!entry.id || ids.has(entry.id)) fail(`Identifiant dupliqué ${entry.id}`);
  ids.add(entry.id);
  if (!categories.has(entry.category)) fail(`Catégorie inconnue ${entry.id}`);
  if (!batches.has(entry.batch || 1)) fail(`Vague inconnue ${entry.id}`);
  const tally = batchCounts[entry.batch || 1] ||= { entries: 0, generated: 0, blocked: 0, queued: 0 };
  tally.entries++;
  if (entry.runtimeIntegrated !== false || entry.canonicalFidelityApproved !== false || entry.artisticReview !== 'pending') fail(`${entry.id} statut artistique ou intégration non documenté`);
  if (entry.generation?.promptSha256) {
    if (createHash('sha256').update(entry.prompt || '').digest('hex') !== entry.generation.promptSha256) fail(`${entry.id} prompt exécuté différent`);
    if (entry.generation.transparentBackground !== (entry.category !== 'illustration') || !entry.generation.inputReferences?.length) fail(`${entry.id} paramètres de génération incomplets`);
    for (const reference of entry.generation.inputReferences || []) {
      if (!reference.src || path.isAbsolute(reference.src) || reference.src.includes('\\') || reference.src.split('/').includes('..')) { fail(`${entry.id} entrée de génération invalide`); continue; }
      try {
        const bytes = await readFile(path.join(folder, reference.src));
        if (createHash('sha256').update(bytes).digest('hex') !== reference.sha256) fail(`${entry.id} référence de génération différente`);
      } catch { fail(`${entry.id} référence de génération absente`); }
    }
  }
  if (entry.old?.src === entry.candidate?.src) fail(`${entry.id} ancien fichier écrasé`);
  if (await inspect(entry.old, entry, 'old')) preserved++;
  await inspect(entry.reference, entry, 'reference');
  for (const reference of entry.canonicalReferences || []) await inspect(reference, entry, 'canonical-reference');
  for (const item of entry.historical || []) await inspect(item, entry, 'historical');
  for (const attempt of entry.attempts || []) {
    if (!attempt.id || !attempt.reason || !['blocked', 'produced', 'produced-unapproved', 'produced-review-pending'].includes(attempt.outcome)) fail(`${entry.id} essai non documenté`);
    if (attempt.src) await inspect(attempt, entry, 'candidate');
    if (attempt.outcome === 'blocked' && attempt.src) fail(`${entry.id} fichier attribué à un essai refusé`);
  }
  if (entry.status === 'blocked') {
    tally.blocked++;
    if (entry.generation?.status !== 'blocked' || !entry.generation.reason || !entry.generation.attempts) fail(`${entry.id} refus non documenté`);
    const attempts = entry.generation?.attempts || 0;
    warnings.push(`${entry.id} génération refusée par l’outil (${attempts} ${attempts === 1 ? 'tentative' : 'tentatives'})`); continue;
  }
  if (entry.status !== 'generated') { tally.queued++; warnings.push(`${entry.id} génération en attente`); continue; }
  generated++;
  tally.generated++;
  if (!entry.prompt) fail(`${entry.id} prompt absent`);
  const actual = await inspect(entry.candidate, entry, 'candidate');
  if (!actual) continue;
  const { data, info } = await sharp(actual.bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let visible = 0, clear = 0, edge = 0, left = info.width, top = info.height, right = -1, bottom = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const alpha = data[(y * info.width + x) * 4 + 3];
    if (alpha === 0) clear++;
    if (alpha <= 12) continue;
    visible++; left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y);
    if (x < 4 || y < 4 || x >= info.width - 4 || y >= info.height - 4) edge++;
  }
  if (!visible || visible !== entry.candidate.visiblePixels || clear !== entry.candidate.transparentPixels) fail(`${entry.id} contenu alpha invalide`);
  const bbox = visible ? { x: left, y: top, width: right - left + 1, height: bottom - top + 1 } : null;
  if (JSON.stringify(bbox) !== JSON.stringify(entry.candidate.bbox)) fail(`${entry.id} cadre alpha différent`);
  if (entry.category === 'sprite' || entry.category === 'prop' || entry.category === 'decor') {
    if (!actual.meta.hasAlpha || clear === 0 || edge !== 0) fail(`${entry.id} objet détouré ou marge transparente à reprendre`);
    else transparent++;
  }
  if (entry.category === 'sprite' && (entry.candidate.animationFrames !== 1 || entry.candidate.runtimeAtlasReady !== false)) fail(`${entry.id} animation annoncée sans atlas`);
}
if (backlog.entries.length !== catalogue.inventory.universes || new Set(backlog.entries.map(row => row.universe)).size !== backlog.entries.length) fail('Inventaire des univers incohérent');
for (const row of backlog.entries) {
  if (row.categories.length !== 4 || row.categories.some(item => !categories.has(item.category) || !['review-required', 'queued', 'blocked', 'not-audited'].includes(item.status))) fail(`Revue invalide ${row.universe}`);
}
if (catalogue.inventory.visuallyApprovedCandidates !== 0 || catalogue.inventory.generatedCandidates !== generated) fail('Pourcentages de génération ou approbation incohérents');
console.log(JSON.stringify({ entries: catalogue.entries.length, batches: batchCounts, preserved, generated, transparent, universes: backlog.entries.length, reviewSlots: backlog.entries.length * 4, visuallyApproved: 0, warnings, failures }, null, 2));
if (failures.length) process.exitCode = 1;
