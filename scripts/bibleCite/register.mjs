import { readFileSync,writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { registerData } from './registerData.js';

export function renderRegister(read,data){
  const root='scripts/bibleCite/';
  const source=read(root+'registerReader.js').replace("import { glassPlate,registerPlan,lightFrame } from './registerArt.js';",'');
  const art=read(root+'registerArt.js').replace(/^export function /gm,'function ');
  const code='(function(){\n"use strict";\n'+art+'\n'+source+'\n})();';
  if(/<\/script|^\s*(import |export )/im.test(code))throw Error('Unexpected register script');
  const records=JSON.stringify(data).replaceAll('<','\\u003c');
  return read(root+'register.html').replace('@@script@@',()=>code).replace('@@data@@',()=>records);
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8').replace(/\r\n/g,'\n');
  const target='docs/bible/progression.html',data=registerData(),result=renderRegister(read,data);
  if(process.argv.includes('--check')){
    if(result!==read(target))throw Error('Regenerate with node scripts/bibleCite/register.mjs');
  }else writeFileSync(new URL('../../'+target,import.meta.url),result);
  console.log(data.summary);
}
