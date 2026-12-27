import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rolldown } from 'rolldown';

const pack = await rolldown({ treeshake: { moduleSideEffects: false }, input: fileURLToPath(new URL('extinction.js', import.meta.url)) });
try {
  const { output } = await pack.generate({ format: 'iife', minify: true });
  if (output.length !== 1) throw Error('Expected one standalone Extinction bundle');
  const html = readFileSync(new URL('extinction.html', import.meta.url), 'utf8')
    .replace('@@code@@', () => output[0].code.replace(/<\/script/gi, '<\\/script'));
  const dest = new URL('../../docs/bible/extinction.html', import.meta.url);
  if (process.argv.includes('--check')) {
    if (html !== readFileSync(dest, 'utf8')) throw Error('Run node scripts/bibleCite/extinction.mjs');
  } else writeFileSync(dest, html);
  console.log('extinction.html ·', Buffer.byteLength(html), 'octets');
} finally {
  await pack.close();
}
