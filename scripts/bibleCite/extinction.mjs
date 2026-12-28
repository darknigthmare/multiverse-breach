import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rolldown } from 'rolldown';
import { deepStrictEqual } from 'node:assert';
import { getExtinctionArena } from '../../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../../src/game/extinctionResonance.js';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { unpackExtinctionMap } from './extinctionMaps.js';
import { EXTINCTION_WARDENS } from '../../src/game/extinctionWardens.js';

// A site's wall and east quay sometimes move between modes. Preserve those
// coordinates exactly. Check all layouts after serialisation, before writing.
const atlas = { modes: Object.keys(EXTINCTION_WARDENS), effects: {}, sites: [] };
const bases = atlas.modes.map(id => getExtinctionArena(id));
for (const universe of Object.keys(interiorPlans).sort()) {
  const layouts = bases.map(base => createExtinctionResonance(base, universe));
  const { name, accent, obstacles, circles, link, district } = layouts[0];
  const site = { universe, name, accent, localMode: layouts[0].localMode,
    circles: circles.map(({ label, glyph, ...circle }) => {
      atlas.effects[circle.effect] = { label, glyph };
      return circle;
    }),
    boxes: obstacles.slice(bases[0].obstacles.length).map((box, i) => {
      const levels = layouts.map((arena, j) => arena.obstacles[bases[j].obstacles.length + i].y);
      return levels.every(y => y === box.y) ? box : { ...box, levels };
    })
  };
  if (link) {
    site.link = { ...link };
    delete site.link.wall;
  }
  if (district) {
    const { mode, title, rule, seconds, plan } = district;
    site.district = { mode, title, rule, seconds, plan };
  }
  atlas.sites.push(site);
}
if (atlas.sites.length !== 525) throw Error('Check Extinction atlas population');
const encoded = JSON.stringify(atlas).replaceAll('<', '\\u003c');
const parsed = JSON.parse(encoded);
for (const site of parsed.sites) for (const base of bases) {
  const actual = unpackExtinctionMap(base, site, parsed);
  const expected = createExtinctionResonance(base, site.universe);
  for (const key of ['obstacles', 'circles', 'name', 'link', 'accent', 'localMode']) deepStrictEqual(actual[key], expected[key]);
  for (const key of Object.keys(actual.district || {})) deepStrictEqual(actual.district[key], expected.district[key]);
}


const pack = await rolldown({ treeshake: { moduleSideEffects: false }, input: fileURLToPath(new URL('extinction.js', import.meta.url)) });
try {
  const { output } = await pack.generate({ format: 'iife', minify: true });
  if (output.length !== 1) throw Error('Expected one standalone Extinction bundle');
  const html = readFileSync(new URL('extinction.html', import.meta.url), 'utf8')
    .replace('@@approach@@',()=>readFileSync(new URL('../../src/game/extinctionWard/pace.css',import.meta.url),'utf8'))
    .replace('@@atlas@@', () => encoded)
    .replace('@@code@@', () => output[0].code.replace(/<\/script/gi, '<\\/script'));
  const dest = new URL('../../docs/bible/extinction.html', import.meta.url);
  if (process.argv.includes('--check')) {
    if (html !== readFileSync(dest, 'utf8')) throw Error('Run node scripts/bibleCite/extinction.mjs');
  } else writeFileSync(dest, html);
  console.log('extinction.html ·', atlas.sites.length * bases.length, 'résonances ·', Buffer.byteLength(html), 'octets');
} finally {
  await pack.close();
}
