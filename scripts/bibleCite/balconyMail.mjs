import { writeFileSync } from 'node:fs';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { balconyLetters } from './balconyLetters.js';

const path=process.argv[2];
if(!path||!path.endsWith('.zip'))throw Error('node scripts/bibleCite/balconyMail.mjs output.zip');
const entries=balconyLetters();
const archive=packPatternArchive(entries);
writeFileSync(path,new Uint8Array(await archive.arrayBuffer()));
console.log(entries.length+' · '+archive.size+' bytes');
