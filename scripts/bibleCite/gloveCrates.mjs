import { mkdirSync,writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { originalGloves } from './gloveCatalogue.js';
import { glovePngs } from './glovePngs.mjs';
import { gloveCollection,gloveArchiveEntry,gloveManifest } from './gloveArchive.js';

const [, ,directory,choice='all']=process.argv;
if(!directory||!/^(all|insignes|[1-9])$/.test(choice)){
  throw Error('node scripts/bibleCite/gloveCrates.mjs <directory> [all|insignes|1..9]');
}
mkdirSync(directory,{recursive:true});
const numbers=choice==='all'?['insignes',1,2,3,4,5,6,7,8,9]:[choice==='insignes'?choice:Number(choice)];
const maps=glovePngs(),cast=originalGloves();
for(const number of numbers){
  const files=[],rows=[];
  for(const entry of gloveCollection(cast,number)){
    const {file,data,row}=gloveArchiveEntry(entry,maps);
    files.push([file,data]);
    rows.push(row);
  }
  files.push(...gloveManifest(number,rows,maps));
  const blob=packPatternArchive(files);
  const target=resolve(directory,'gantelets-'+number+'.zip');
  writeFileSync(target,new Uint8Array(await blob.arrayBuffer()));
  console.log(target,rows.length,blob.size);
}
