import { writeFileSync } from 'node:fs';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { registerData } from './registerData.js';
import { registerSheets } from './registerKit.js';

const [, , type, file]=process.argv;
if(!['glass','maps'].includes(type)||!file?.endsWith('.zip')){
  throw Error('node scripts/bibleCite/registerSheets.mjs glass|maps output.zip');
}
const {rows}=registerData();
const kit=packPatternArchive(registerSheets(rows,type));
writeFileSync(file,new Uint8Array(await kit.arrayBuffer()));
console.log(file+' · '+kit.size+' bytes');
