import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const sourceIndex = args.indexOf('--source-root');
const sourceRoot = sourceIndex >= 0 ? path.resolve(args[sourceIndex + 1] || '') : root;
const check = args.includes('--check');
const git = list => execFileSync('git', list, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
const provenance = JSON.parse(await readFile(path.join(root, 'scripts/artReview/provenance.json'), 'utf8'));
const sourceCommit = git(['rev-parse', provenance.sourceCommit]);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const gitHash = bytes => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const slug = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const safePath = file => typeof file === 'string' && !path.isAbsolute(file) && !file.includes('\\') && !file.split('/').some(part => part === '..' || part === '.');
const link = file => file ? `https://github.com/darknigthmare/multiverse-breach/blob/${sourceCommit}/${file.split('/').map(encodeURIComponent).join('/')}` : '';
const tracked = new Set(git(['ls-files', '-z', '--', 'public', 'DLC']).split('\0').filter(Boolean));
const sources = git(['ls-files', 'DLC/*/assets.json']).split('\n').filter(Boolean).sort();
sources.push('public/sprites/generated/sprite-availability.json', 'public/cg/cg-manifest.json');
const routes = JSON.parse(await readFile(path.join(root, 'src/game/districtRoutes.json'), 'utf8'));
const universeBySlug = new Map(Object.keys(routes).map(name => [slug(name), name]));
const originals = JSON.parse(await readFile(path.join(root, 'src/game/originalUniversesManifest.json'), 'utf8'));
const originalByKey = new Map(originals.universes.map(item => [item.key, item.universe]));
const pathAliases = new Map([['matrix', 'The Matrix'], ['the-amazing-digital-circus', 'Digital Circus']]);
const manifestData = [], byPath = new Map(), byPublic = new Map();
const candidates = JSON.parse(await readFile(path.join(root, 'docs/dev/art-review/catalogue.json'), 'utf8')).entries;

function category(publicPath) {
  if (/^\/images\/oc-worlds\/[^/]+\/[^/]+\/items\//.test(publicPath)) return 'prop';
  if (publicPath.startsWith('/cg/') || publicPath.startsWith('/images/')) return 'illustration';
  if (publicPath.startsWith('/backgrounds/')) return 'decor';
  if (publicPath.startsWith('/sprites/generated/items/')) return 'prop';
  if (publicPath.startsWith('/sprites/')) return 'sprite';
  if (publicPath.startsWith('/kart/')) return 'kart';
  if (publicPath.startsWith('/textures/')) return 'texture';
  if (publicPath.startsWith('/boosters/')) return 'booster';
  return 'other';
}
function inferUniverse(publicPath) {
  const bits = publicPath.split('/').filter(Boolean);
  if (bits[0] === 'images' && bits[1] === 'oc-worlds') return originalByKey.get(bits[3]) || 'Univers non attribué';
  const key = bits[0] === 'sprites' && bits[1] === 'generated' ? bits[3] : bits[0] === 'backgrounds' && bits[1] === 'lore-stages' ? bits[2] : bits[1];
  return universeBySlug.get(key) || pathAliases.get(key) || 'Univers non attribué';
}
function add(publicPath, sourcePath, universe, manifest) {
  if (typeof publicPath !== 'string' || !publicPath.startsWith('/') || publicPath.startsWith('//') || !safePath(publicPath.slice(1))) throw Error(`Chemin public invalide ${manifest.path}`);
  if (sourcePath && !safePath(sourcePath)) throw Error(`Chemin source invalide ${sourcePath}`);
  const key = sourcePath || `registry:${publicPath}`;
  let entry = byPath.get(key);
  if (!entry) {
    entry = { id: sha256(Buffer.from(key)).slice(0, 20), universe, category: category(publicPath), publicPath, sourcePath,
      sourceUrl: link(sourcePath), manifestPath: manifest.path, manifestSha256: manifest.sha256,
      sourceResolution: sourcePath ? 'tracked-repository-path' : 'registry-only-no-missing-claim',
      publicPaths: [], universes: [], manifestPaths: [] };
    byPath.set(key, entry);
  }
  for (const [field, value] of [['publicPaths', publicPath], ['universes', universe], ['manifestPaths', manifest.path]]) if (!entry[field].includes(value)) entry[field].push(value);
  const list = byPublic.get(publicPath) || [];
  if (!list.includes(entry)) list.push(entry);
  byPublic.set(publicPath, list);
}

for (const file of sources) {
  let bytes;
  try { bytes = await readFile(path.join(sourceRoot, file)); }
  catch { throw Error(`Manifeste non disponible ${file}. Fournir --source-root avec un checkout complet.`); }
  const expectedBlob = git(['rev-parse', `${sourceCommit}:${file}`]);
  const manifest = { path: file, sha256: sha256(bytes), gitBlob: expectedBlob, actualGitBlob: gitHash(bytes), matchesSourceCommit: gitHash(bytes) === expectedBlob };
  // An archive from another revision cannot silently describe the current game.
  if (!manifest.matchesSourceCommit) throw Error(`Le manifeste ${file} diffère de HEAD. Aucun inventaire publié.`);
  manifestData.push(manifest);
  const value = JSON.parse(bytes);
  if (Array.isArray(value.assets)) {
    for (const asset of value.assets) {
      if (!tracked.has(asset.sourcePath)) throw Error(`Source déclarée hors index Git ${asset.sourcePath}`);
      add(asset.publicPath, asset.sourcePath, value.universe, manifest);
    }
    for (const publicPath of value.sharedDependencies || []) {
      const existing = byPublic.get(publicPath);
      if (existing?.length) for (const entry of existing) add(publicPath, entry.sourcePath, value.universe, manifest);
      else add(publicPath, tracked.has(`public${publicPath}`) ? `public${publicPath}` : '', value.universe, manifest);
    }
  } else if (Array.isArray(value.groups)) {
    for (const group of value.groups) for (const publicPath of group.outputs) {
      const existing = byPublic.get(publicPath);
      if (existing?.length) for (const entry of existing) add(publicPath, entry.sourcePath, entry.universe, manifest);
      else add(publicPath, tracked.has(`public${publicPath}`) ? `public${publicPath}` : '', inferUniverse(publicPath), manifest);
    }
  } else if (Array.isArray(value.entries)) {
    for (const cg of value.entries) for (const asset of Object.values(cg.assets || {})) {
      const publicPath = asset.path;
      if (!publicPath) continue;
      const existing = byPublic.get(publicPath);
      if (existing?.length) for (const entry of existing) add(publicPath, entry.sourcePath, entry.universe, manifest);
      else add(publicPath, tracked.has(`public${publicPath}`) ? `public${publicPath}` : '', universeBySlug.get(cg.universeKey) || inferUniverse(publicPath), manifest);
    }
  } else throw Error(`Format de manifeste inconnu ${file}`);
}

// Merge registry-only declarations that preceded their source's DLC manifest.
for (const [key, entry] of byPath) {
  if (!key.startsWith('registry:')) continue;
  const resolved = (byPublic.get(entry.publicPath) || []).filter(item => item.sourcePath);
  if (!resolved.length) continue;
  for (const target of resolved) for (const field of ['publicPaths', 'universes', 'manifestPaths']) for (const value of entry[field]) if (!target[field].includes(value)) target[field].push(value);
  byPath.delete(key);
}
const entries = [...byPath.values()].sort((a, b) => a.universe.localeCompare(b.universe, 'fr') || a.category.localeCompare(b.category) || a.sourcePath.localeCompare(b.sourcePath) || a.publicPath.localeCompare(b.publicPath));
const categories = {}, universes = new Set();
for (const entry of entries) {
  for (const field of ['publicPaths', 'universes', 'manifestPaths']) entry[field].sort();
  categories[entry.category] = (categories[entry.category] || 0) + 1;
  for (const universe of entry.universes) if (universe !== 'Univers non attribué') universes.add(universe);
  const candidate = candidates.find(item => [item.old.sourcePath, item.reference.sourcePath].includes(entry.sourcePath));
  if (candidate) entry.candidateId = candidate.id;
}
const inventory = { version: 1, sourceCommit,
  scope: 'Inventaire des déclarations de fichiers. Le classement provient des répertoires et des manifestes. Il ne valide ni la fidélité visuelle, ni la présence dans un checkout local, ni l’intégration réelle dans une scène.',
  counts: { manifests: manifestData.length, files: entries.length, universes: universes.size, districtUniverses: Object.keys(routes).length, categories,
    sourceManifestsMatchingCommit: manifestData.filter(item => item.matchesSourceCommit).length,
    registryOnly: entries.filter(item => !item.sourcePath).length },
  classification: { illustration: '/cg/ et /images/ hors objets OC', decor: '/backgrounds/', sprite: '/sprites/ hors objets', prop: '/sprites/generated/items/ et /images/oc-worlds/*/*/items/', kart: '/kart/', texture: '/textures/', booster: '/boosters/', other: 'Autres répertoires déclarés' },
  universeAliases: Object.fromEntries(pathAliases),
  manifests: manifestData, entries };
const target = path.join(root, 'docs/dev/art-review/inventory.json');
const rendered = JSON.stringify(inventory, null, 2) + '\n';
if (check) {
  if (await readFile(target, 'utf8') !== rendered) throw Error('inventory.json doit être régénéré.');
} else await writeFile(target, rendered);
console.log(JSON.stringify({ checked: check, ...inventory.counts }));
