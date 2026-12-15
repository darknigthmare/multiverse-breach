// Run from the repository root with node scripts/bibleCostumes/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { dossiers } from './dossiers.mjs';

export const output = new URL('../../docs/bible/costumes.html', import.meta.url);

export function render(records) {
  const page = readFileSync(new URL('./compendium.html', import.meta.url), 'utf8');
  const data = JSON.stringify(records).replaceAll('<', '\\u003c');
  const html = page.replace('{{DOSSIERS}}', () => data);
  if (Buffer.byteLength(html) >= 4_000_000) throw Error('Le recueil dépasse le budget de 4 Mo.');
  return html;
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const records = dossiers();
  const html = render(records);
  mkdirSync(new URL('./', output), { recursive: true });
  writeFileSync(output, html);
  console.log(records.length, 'fiches ·', Buffer.byteLength(html), 'octets');
}
