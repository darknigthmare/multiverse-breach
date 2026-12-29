import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const output = path.join(root, 'docs/dev/art-review');
const kinds = ['illustration', 'sprite', 'decor', 'prop'];
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const json = async file => JSON.parse(await readFile(file, 'utf8'));
const argumentsList = process.argv.slice(2);
const check = argumentsList.includes('--check');
const sourceIndex = argumentsList.indexOf('--source-root');
const sourceRoot = sourceIndex >= 0 ? path.resolve(argumentsList[sourceIndex + 1] || '') : root;
const provenance = await json(path.join(root, 'scripts/artReview/provenance.json'));
const promptIndex = argumentsList.indexOf('--prompts');
const promptsPath = promptIndex >= 0 ? path.resolve(argumentsList[promptIndex + 1] || '') : path.join(root, 'scripts/artReview/prompts.json');
const prompts = new Map();
const promptFiles = [promptsPath, ...new Set(provenance.families.filter(family => family.batch > 1).map(family => path.join(root, `scripts/artReview/prompts-wave-${String(family.batch).padStart(2, '0')}.json`)))];
for (const file of promptFiles) {
  if (!existsSync(file)) continue;
  const rows = await json(file);
  for (const [id, value] of Array.isArray(rows) ? rows.map(item => [item.id, item.prompt]) : Object.entries(rows)) {
    const prompt = typeof value === 'string' ? value : value?.prompt || '';
    if (prompts.has(id) && prompts.get(id) !== prompt) throw Error(`Deux prompts différents pour ${id}`);
    prompts.set(id, prompt);
  }
}
const previous = existsSync(path.join(output, 'catalogue.json')) ? await json(path.join(output, 'catalogue.json')) : null;
const batches = provenance.batches || [{ id: 1, label: 'Vague 1', review: { markdown: 'visual-review.md', json: 'visual-review.json', capture: 'review-captures/scales.png' } }];
const reviews = new Map();
const attemptLogs = new Map();
for (const batch of batches) {
  const file = path.join(output, batch.review.json);
  if (existsSync(file)) reviews.set(batch.id, await json(file));
  const attemptName = `attempts-wave-${String(batch.id).padStart(2, '0')}.json`;
  const attemptFile = path.join(root, 'scripts/artReview', attemptName);
  if (existsSync(attemptFile)) attemptLogs.set(batch.id, { name: attemptName, data: await json(attemptFile) });
}

async function metadata(file) {
  const data = await readFile(file);
  const meta = await sharp(data).metadata();
  return { sha256: hash(data), bytes: data.length, width: meta.width, height: meta.height, alpha: Boolean(meta.hasAlpha) };
}

async function externalReference(reference) {
  const { src, sha256, url, pageUrl, label, scope, fetchedAt, sourceType } = reference;
  if (!src || path.isAbsolute(src) || src.includes('\\') || src.split('/').includes('..')) throw Error('Chemin de référence externe invalide');
  if (!label || !scope || !fetchedAt || sourceType !== 'official-store-capture') throw Error(`Provenance externe incomplète ${src}`);
  for (const address of [url, pageUrl]) if (!['https:', 'http:'].includes(new URL(address).protocol)) throw Error(`URL de référence externe invalide ${src}`);
  const measured = await metadata(path.join(output, src));
  if (measured.sha256 !== sha256) throw Error(`Référence externe modifiée ${src}`);
  return { src, ...measured, url, pageUrl, label, scope, fetchedAt, sourceType };
}

async function preserve(sourcePath, relative, sourceCommit) {
  const target = path.join(output, relative);
  const source = path.join(sourceRoot, sourcePath);
  if (!existsSync(target)) {
    if (check) throw Error(`Comparaison absente ${relative}`);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(source, target);
  }
  const data = await metadata(target);
  if (existsSync(source) && hash(await readFile(source)) !== data.sha256) throw Error(`Source modifiée ${sourcePath}`);
  const bytes = await readFile(target);
  const sourceGitBlob = execFileSync('git', ['rev-parse', `${sourceCommit}:${sourcePath}`], { cwd: root, encoding: 'utf8' }).trim();
  const actualGitBlob = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
  if (actualGitBlob !== sourceGitBlob) throw Error(`La comparaison ne correspond pas au fichier Git ${sourcePath}`);
  return { src: relative, sourcePath, sourceSha256: data.sha256, sourceGitBlob, ...data };
}

async function measureCandidate(file) {
  const data = await metadata(file);
  const { data: pixels, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width, top = info.height, right = -1, bottom = -1, visible = 0, transparent = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const alpha = pixels[(y * info.width + x) * 4 + 3];
    if (alpha === 0) transparent++;
    if (alpha <= 12) continue;
    visible++; left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y);
  }
  return { ...data, visiblePixels: visible, transparentPixels: transparent, bbox: visible ? { x: left, y: top, width: right - left + 1, height: bottom - top + 1 } : null,
    margins: visible ? { left, top, right: info.width - right - 1, bottom: info.height - bottom - 1 } : null };
}

const entries = [];
for (const family of provenance.families) for (const category of kinds) {
  const batch = family.batch || 1;
  const batchRecord = batches.find(item => item.id === batch);
  if (!batchRecord) throw Error(`Vague inconnue ${batch}`);
  const visualReview = reviews.get(batch);
  const sourceCommit = family.sourceCommit || provenance.sourceCommit;
  const id = `${family.id}-${category}`;
  const source = family.sources[category];
  const referenceSource = family.referenceSources[category];
  const oldFile = family.oldFileNames?.[category] || `old-${category}${path.extname(source)}`;
  const old = await preserve(source, `assets/${family.id}/${oldFile}`, sourceCommit);
  const reference = await preserve(referenceSource, `assets/${family.id}/reference-${category}${path.extname(referenceSource)}`, sourceCommit);
  const canonicalReferences = await Promise.all((family.canonicalReferences || []).filter(item => item.categories.includes(category)).map(externalReference));
  const historical = [];
  for (const item of family.historicalSources?.[category] || []) historical.push({ ...await preserve(item.sourcePath, `assets/${family.id}/${item.file}`, sourceCommit), label: item.label });
  const candidatePath = `assets/${family.id}/${category}.png`;
  const generated = existsSync(path.join(output, candidatePath));
  const generation = { ...family.generation?.[category], status: family.generation?.[category]?.status === 'blocked' ? 'blocked' : generated ? 'generated' : 'queued' };
  const measured = generated ? await measureCandidate(path.join(output, candidatePath)) : {};
  const reviewed = visualReview?.entries.find(entry => entry.id === id && entry.sha256 === measured.sha256);
  const attempts = attemptLogs.get(batch)?.data.entries.filter(entry => entry.entryId === id) || [];
  const brief = family.briefs[category];
  const prompt = prompts.get(id) || '';
  if (!prompt && generated) throw Error(`Prompt exact absent ${id}`);
  const checks = [
    { label: 'Ancien fichier conservé avec empreinte SHA-256', passed: Boolean(old.sha256) },
    { label: 'Référence locale disponible et version documentée', passed: Boolean(reference.sha256 && family.continuity) },
    { label: 'Image candidate générée', passed: generated },
    { label: 'Image candidate non vide', passed: generated && measured.visiblePixels > 0 },
    { label: 'Prompt exact conservé', passed: Boolean(prompt) }
  ];
  if (category === 'sprite' || category === 'prop' || category === 'decor') checks.push(
    { label: 'Transparence réelle', passed: generated && measured.alpha && measured.transparentPixels > 0 },
    { label: 'Marge transparente sur les quatre côtés', passed: generated && measured.margins && Object.values(measured.margins).every(value => value >= 4) }
  );
  entries.push({ id, batch, universe: family.universe, universeId: family.id, sourceCommit, category, title: family.titles[category], continuity: family.continuityOverrides?.[category] || family.continuity,
    status: generation.status === 'blocked' ? 'blocked' : generated ? 'generated' : 'queued', generation, old: { ...old, label: 'Version du projet conservée' },
    ...(historical.length ? { historical } : {}),
    ...(attempts.length ? { attempts, attemptLog: attemptLogs.get(batch).name } : {}),
    candidate: { src: candidatePath, label: 'Nouvelle étude à revoir', ...measured, ...(category === 'sprite' ? { animationFrames: 1, classification: 'single-pose-study', runtimeAtlasReady: false } : {}) },
    reference: { ...reference, url: family.referenceUrlOverrides?.[category] || family.referenceUrl, label: 'Référence du projet et source de continuité' },
    ...(canonicalReferences.length ? { canonicalReferences } : {}),
    brief, prompt, checks, notes: [
      'Le contrôle technique et la présence de références ne certifient pas une fidélité visuelle 1:1.',
      ...(category === 'sprite' ? ['Nouvelle étude en pose unique. L’ancien atlas animé reste conservé. Cette image ne remplace pas ses animations.', `Atlas antérieur documenté ${family.spriteLayout.columns} × ${family.spriteLayout.rows} (${family.spriteLayout.frames} poses).`] : []),
      ...(category === 'illustration' && ['naruto', 'halo'].includes(family.id) ? ['La référence antérieure et la nouvelle composition sont des vues de paysage distinctes. Comparaison de direction artistique, sans correspondance pixel par pixel.'] : []),
      ...(category === 'decor' ? ['Le nouveau décor est un module architectural détouré. La référence antérieure montre une vue complète. Comparer les matériaux et les formes, sans remplacement direct de cette vue.'] : []),
      ...(category === 'prop' && family.id === 'halo' ? ['La nouvelle puce physique diffère de la représentation holographique antérieure. La forme exacte et sa continuité restent à revoir.'] : []),
      ...(category === 'sprite' && generated ? [`Étude native ${measured.width} × ${measured.height} en pose fixe. L’export de contrôle à 256 pixels est réservé au développement.`] : []),
      ...(reviewed?.observations || []),
      ...(family.notes?.[category] || []),
      ...(generation.status === 'blocked' ? [generation.reason] : [])
    ], reviewDocument: batchRecord.review.markdown, reviewData: batchRecord.review.json,
    ...(reviewed ? { visualReview: { reviewedAt: visualReview.reviewedAt, sha256: reviewed.sha256, status: reviewed.reviewStatus, report: batchRecord.review.json } } : {}),
    ...(category === 'sprite' ? { oldLayout: family.spriteLayout } : {}), runtimeIntegrated: false, artisticReview: 'pending', canonicalFidelityApproved: false });
}

const routes = await json(path.join(root, 'src/game/districtRoutes.json'));
const worlds = Object.keys(routes).sort((a, b) => a.localeCompare(b, 'fr'));
const inventoryFiles = ['DLC/Halo/assets.json', 'DLC/ResidentEvil/assets.json', 'DLC/Naruto/assets.json', 'public/sprites/generated/sprite-availability.json', 'public/cg/cg-manifest.json'];
const inventories = [];
for (const file of inventoryFiles) {
  const local = [path.join(root, file), path.join(sourceRoot, file)].find(existsSync);
  if (!local) {
    const prior = previous?.inventory.sources.find(item => item.path === file);
    if (!prior) throw Error(`Inventaire absent ${file}. Fournir --source-root pour créer le catalogue.`);
    inventories.push(prior); continue;
  }
  const data = await readFile(local), value = JSON.parse(data);
  const count = value.assets?.length ?? value.entries?.length ?? value.groups?.reduce((sum, group) => sum + group.outputs.length, 0);
  inventories.push({ path: file, sha256: hash(data), declaredPaths: count, interpretation: 'Chemins déclarés dans le manifeste, sans approbation visuelle.' });
}
const backlog = { version: 1, updatedAt: provenance.updatedAt, scope: 'Revue visuelle à réaliser. Les éléments non audités ne sont pas déclarés manquants.',
  entries: worlds.map(universe => ({ universe, categories: kinds.map(category => {
    const entry = entries.find(item => item.universe === universe && item.category === category);
    return { category, status: entry?.status === 'generated' ? 'review-required' : entry?.status === 'blocked' ? 'blocked' : entry ? 'queued' : 'not-audited', ...(entry ? { entryId: entry.id } : {}) };
  }) })) };
const catalogue = { version: 1, updatedAt: provenance.updatedAt, scope: provenance.scope, sourceCommit: provenance.sourceCommit,
  batches,
  inventory: { universes: worlds.length, declaredReviewSlots: worlds.length * kinds.length, candidateTarget: entries.length,
    generatedCandidates: entries.filter(item => item.status === 'generated').length, blockedCandidates: entries.filter(item => item.status === 'blocked').length, visuallyApprovedCandidates: 0,
    sources: inventories, note: 'Les inventaires mesurent les chemins déclarés. Le registre de revue ne prouve ni absence de fichier ni fidélité artistique.' }, entries };
for (const [file, value] of [['catalogue.json', catalogue], ['backlog.json', backlog]]) {
  const rendered = JSON.stringify(value, null, 2) + '\n';
  const target = path.join(output, file);
  if (check) {
    if (await readFile(target, 'utf8') !== rendered) throw Error(`${file} doit être régénéré.`);
  } else await writeFile(target, rendered);
}
for (const { name, data } of attemptLogs.values()) {
  const rendered = JSON.stringify(data, null, 2) + '\n';
  const target = path.join(output, name);
  if (check) {
    if (await readFile(target, 'utf8') !== rendered) throw Error(`${name} doit être régénéré.`);
  } else await writeFile(target, rendered);
}
console.log(JSON.stringify({ checked: check, universes: worlds.length, reviewSlots: worlds.length * 4, candidates: entries.length, generated: catalogue.inventory.generatedCandidates, artisticApproval: 0 }));
