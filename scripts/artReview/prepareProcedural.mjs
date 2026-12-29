import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {districtSiteFor} from '../../src/game/districtRpgSites.js';
import {interiorFor} from '../../src/game/mosaicInterior.js';
import {huntSpecies} from '../../src/game/districtHunts.js';
const pin=process.argv[2];
if(!/^[a-f0-9]{40}$/.test(pin||'')) throw Error('Pinned commit required');
const gallery='docs/dev/art-review',relative='assets/continuous/procedural',folder=gallery+'/'+relative;
fs.mkdirSync(folder+'/source',{recursive:true});
const paths=['src/game/huntArt.js','src/game/sutureArt.js','src/game/districtHunts.js','src/game/districtRpgSites.js','src/game/districtRoutes.json','src/game/mosaicInterior.js'];
const sources=paths.map(sourcePath=>{
 const raw=fs.readFileSync(sourcePath);if(!raw.equals(execFileSync('git',['show',pin+':'+sourcePath])))throw Error('Source changed: '+sourcePath);
 const name=sourcePath.split('/').at(-1),src=relative+'/source/'+name;
 fs.writeFileSync(gallery+'/'+src,raw);
 return{src,sha256:crypto.createHash('sha256').update(raw).digest('hex'),sourcePath,sourceCommit:pin};
});
const worlds=Object.keys(JSON.parse(fs.readFileSync('src/game/districtRoutes.json'))),sites=new Map();
for(const world of worlds){const site=districtSiteFor(world);if(!sites.has(site.mode))sites.set(site.mode,{site,seed:interiorFor(world).seed});}
const fixtures=[];
for(const [mode,plan] of sites)for(const phase of [1,2,3])fixtures.push({id:`hunt-${mode}-phase${phase}`,designKey:`nexus-hunt-${mode}`,name:huntSpecies[mode][0],phase,model:'hunt',...plan});
const plan=sites.get('signal');
for(const [name,shard] of [['Éclat',0],['Cœur',3]])fixtures.push({id:`suture-${shard===3?'core':'shard'}`,designKey:shard===3?'nexus-rift-core':'nexus-rift-shard',name,model:'suture',shard,...plan});
const out={sourceCommit:pin,sources,fixtures,scope:'Read-only captures of exact project Canvas renderers. 11 shared body models, 29 form examples; district palettes are fixtures, not unique franchise characters.'};
fs.writeFileSync(folder+'/fixtures.json',JSON.stringify(out,null,2)+'\n');
console.log(JSON.stringify({models:11,formExamples:fixtures.length,fixtures:folder+'/fixtures.json'}));
