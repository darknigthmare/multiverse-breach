// From the repository root, with full DLC, public assets and Node 22.
// node --experimental-loader ./scripts/sourceSceneTestLoader.mjs scripts/auditTrames/index.mjs <output>
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from '../fixtures/ssrTestServer.mjs';
import { auditArt } from './art.mjs';
import { auditCollection } from './collection.mjs';
import { auditCombat } from './combat.mjs';
import { auditTerrain } from './terrain.mjs';
import { auditNarrative } from './narrative.mjs';
import { reviews } from './reviews.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const destination = resolve(process.argv[2] || 'audit-trames');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const rows = auditNarrative();
const keys = rows.map((r) => r.universe).sort();
assert.equal(new Set(keys).size, keys.length);
function merge(results) {
  assert.deepEqual(Object.keys(results).sort(), keys);
  for (const row of rows) {
    const piece = results[row.universe];
    for (const key of Object.keys(piece)) assert(!Object.hasOwn(row, key), key);
    Object.assign(row, piece);
  }
}
merge(auditTerrain());
const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
});
try {
  merge(await auditCombat(vite));
  merge(await auditCollection(vite));
} finally {
  await vite.close();
}
merge(await auditArt());
for (const key of Object.keys(reviews)) assert(keys.includes(key), key);
const alphabet = new Intl.Collator('fr');
rows.sort(
  (a, b) =>
    Number(b.universe === 'Nexus de Convergence') - Number(a.universe === 'Nexus de Convergence') ||
    Number(a.dlc) - Number(b.dlc) ||
    alphabet.compare(a.universe, b.universe),
);
for (const row of rows) {
  assert.equal(row.cgSubjects, row.heroes + Number(row.universe === 'Nexus de Convergence'), row.universe);
  assert.equal(row.fighters + row.peaceful, row.heroes, row.universe);
  row.review = reviews[row.universe] || '';
  for (const [key, value] of Object.entries(row)) {
    assert(
      value === null || ['number', 'boolean', 'string'].includes(typeof value),
      row.universe + ' ' + key,
    );
  }
}
// Neutralize formula prefixes for spreadsheet readers. Use semicolon delimiters with the French locale.
const quote = (value) => {
  const raw = String(value ?? '');
  return '"' + (/^[=+@\-\t\r]/.test(raw) ? "'" : '') + raw.replaceAll('"', '""') + '"';
};
const columns = Object.keys(rows[0]);
const csv = [columns, ...rows.map((row) => columns.map((key) => row[key]))]
  .map((line) => line.map(quote).join(';'))
  .join('\n');
const template = await readFile(new URL('./atlas.html', import.meta.url), 'utf8');
const jsonRows = rows.map((row) => JSON.stringify(row).replaceAll('<', '\\u003c'));
const data = '{"revision":' + JSON.stringify(revision) + ',"rows":[\n' + jsonRows.join(',\n') + '\n]}';
assert(template.includes('<!--DATA-->'));
await mkdir(destination, { recursive: true });
await writeFile(join(destination, 'univers.csv'), '\ufeff' + csv + '\n');
await writeFile(
  join(destination, 'index.html'),
  template.replace('<!--DATA-->', () => data),
);
console.log(rows.length + ' univers · ' + columns.length + ' colonnes · ' + destination);
