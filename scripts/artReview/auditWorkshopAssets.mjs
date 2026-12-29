import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const gallery = path.join(root, 'docs/dev/art-review');
const hash = data => createHash('sha256').update(data).digest('hex');
const json = async file => JSON.parse(await readFile(file, 'utf8'));
const manifest = await json(path.join(gallery, 'workshop-assets.json'));
const spec = await json(path.join(root, 'scripts/artReview/prompts-workshop-wave-04.json'));
const executionPath = 'execution-workshop-wave-04.json';
const executionBytes = await readFile(path.join(gallery, executionPath));
const execution = JSON.parse(executionBytes);
const review = await json(path.join(gallery, 'reviews/workshop-wave-04.json'));
const reviews = new Map(review.entries.map(entry => [entry.id, entry]));
const failures = [], cache = new Map();
const fail = message => failures.push(message);

function local(src) {
  if (!src || path.isAbsolute(src) || src.includes('\\') || src.split('/').includes('..')) throw Error(`Chemin non local ${src}`);
  return path.join(gallery, src);
}

async function bytesAt(src) {
  if (!cache.has(src)) cache.set(src, await readFile(local(src)));
  return cache.get(src);
}

async function verify(asset, label, image = false) {
  try {
    const bytes = await bytesAt(asset.src);
    if (hash(bytes) !== asset.sha256) fail(`${label} empreinte différente`);
    if (image) {
      const meta = await sharp(bytes).metadata();
      if (meta.width !== asset.width || meta.height !== asset.height) fail(`${label} dimensions différentes`);
    }
  } catch (error) { fail(`${label} ${error.message}`); }
}

if (!executionBytes.equals(await readFile(path.join(root, 'scripts/artReview', executionPath)))) fail('Les deux journaux diffèrent');
const ids = new Set();
for (const entry of manifest.entries) {
  if (ids.has(entry.id)) fail(`Identifiant dupliqué ${entry.id}`);
  ids.add(entry.id);
  const prompt = spec.jobs.find(job => job.id === entry.id && job.asset === entry.src);
  if (!prompt || hash(prompt.prompt) !== entry.generationBrief?.promptSha256) fail(`${entry.id} consigne différente`);
  await verify(entry.source, `${entry.id} source`);
  for (const reference of entry.generationBrief?.inputReferences || []) await verify(reference, `${entry.id} entrée de génération`);
  if (entry.canonicalFidelityApproved !== false || entry.runtimeIntegrated !== false) fail(`${entry.id} approbation automatique interdite`);
  if (entry.status !== 'generated') { fail(`${entry.id} fichier principal absent`); continue; }
  await verify(entry, entry.id, true);
  if (entry.technicalReady !== entry.checks.every(check => check.passed === true)) fail(`${entry.id} état technique incohérent`);
  if (entry.runtimePreviewAllowed) {
    const note = reviews.get(entry.id);
    if (!entry.technicalReady || note?.sha256 !== entry.sha256 || note.runtimePreviewAllowed === false) fail(`${entry.id} aperçu sans revue correspondante`);
  }
  if (entry.kind === 'layer' && entry.role === 'ground' && (!Number.isFinite(entry.surfaceAnchorY) || entry.surfaceAnchorY < 0 || entry.surfaceAnchorY >= entry.height)) fail(`${entry.id} repère de sol absent`);
}

for (const event of execution.events) {
  if (hash(event.prompt) !== event.promptSha256) fail(`${event.id} prompt exécuté modifié`);
  for (const reference of event.inputReferences || []) await verify(reference, `${event.id} entrée historique`);
  if (event.output) await verify(event.output, `${event.id} résultat historique`, true);
  if (event.outcome === 'blocked') {
    if (event.output || existsSync(local(event.asset))) fail(`${event.id} résultat attribué au refus`);
    const blocked = manifest.blockedAttempts?.find(item => item.entryId === event.entryId && item.status === 'blocked');
    if (!blocked || !event.block?.reason || !event.block?.requestId) fail(`${event.id} refus non documenté`);
  }
}

for (const family of manifest.families) {
  for (const asset of Object.values(family.existing).filter(Boolean)) await verify(asset, `${family.id} antérieur`, true);
  const sprite = family.existing.sprite;
  if (![0, 4, 5, 6, 7].every(index => sprite.frames?.find(frame => frame.index === index)?.anchor)) fail(`${family.id} appuis de l’ancien atlas absents`);
}
const provenance = await json(path.join(gallery, 'runtime/engine-provenance.json'));
for (const source of provenance.files) {
  await verify({ src: `runtime/${source.copy}`, sha256: source.sha256 }, source.copy);
  if (hash(await readFile(path.join(root, source.sourcePath))) !== source.sha256) fail(`${source.copy} contrat différent du moteur courant`);
}
const generated = manifest.entries.filter(entry => entry.status === 'generated').length;
const ready = manifest.entries.filter(entry => entry.technicalReady).length;
if (manifest.totals.generated !== generated || manifest.totals.technicalReady !== ready) fail('Compteurs du laboratoire incohérents');
console.log(JSON.stringify({ families: manifest.families.length, entries: manifest.entries.length, generated,
  technicalReady: ready, runtimePreviewAllowed: manifest.entries.filter(entry => entry.runtimePreviewAllowed).length,
  blockedCorrections: manifest.blockedAttempts?.length || 0, executionEvents: execution.events.length,
  engineContracts: provenance.files.length, failures }, null, 2));
if (failures.length) process.exitCode = 1;
