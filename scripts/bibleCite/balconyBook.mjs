import { readFileSync,writeFileSync } from 'node:fs';
import { fileURLToPath,pathToFileURL } from 'node:url';
import { watchScript } from './watchBook.mjs';
import { schoolCatalogues } from './school.mjs';

// The same fixed school inputs feed both renderers. Only the book has
// this private fitting list. Changing the stand cannot equip a live hero.
export function balconySource(read){
  const guide=schoolCatalogues();
  const file=path=>fileURLToPath(new URL('../../'+path,import.meta.url));
  function source(path){
    const fromGuide=guide.load(file(path));
    if(!fromGuide)return read(path);
    return fromGuide.replace(/^ +export /gm,'export ').replaceAll('<','\\u003c');
  }
  const game=watchScript(source,'scripts/bibleCite/balconyReader.js');
  return read('scripts/bibleCite/balconyBook.html').replace('@@style@@',()=>read('src/game/kart/balcony.css'))
    .replace('@@game@@',()=>game.replace(/^[ \t]+$/gm,''));
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  const html=balconySource(read);
  const target='docs/bible/tournee.html';
  if(process.argv.includes('--check')){
    if(html!==read(target))throw Error('Run node scripts/bibleCite/balconyBook.mjs to update '+target);
  }else writeFileSync(new URL('../../'+target,import.meta.url),html);
  console.log(target+' · '+Buffer.byteLength(html)+' bytes');
}
