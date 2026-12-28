import { readFileSync,writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { watchScript } from './watchBook.mjs';
import { originalGloves } from './gloveCatalogue.js';

export function gloveSource(read) {
  const catalogue=JSON.stringify(originalGloves()).replaceAll('<','\\u003c');
  const source=path=>path==='scripts/bibleCite/gloveCatalogue.js'?
    'export function originalGloves(){return '+catalogue+';}\n':read(path);
  const script=watchScript(source,'scripts/bibleCite/gloveReader.js');
  return read('scripts/bibleCite/gloveBook.html').replace('@@game@@',()=>script);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  const target='docs/bible/gantelets.html',output=gloveSource(read);
  if(process.argv.includes('--check')){
    if(output!==read(target))throw Error('Refresh '+target+' with node scripts/bibleCite/gloveBook.mjs');
  }else writeFileSync(new URL('../../'+target,import.meta.url),output);
  console.log(target+' · '+Buffer.byteLength(output)+' bytes');
}
