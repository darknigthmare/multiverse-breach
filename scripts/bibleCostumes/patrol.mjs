// Builds the roster's immutable fallback frame and the three legacy vector
// rigs. A normal application build reads these files without requiring Node.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { NEXUS_WATCH } from '../../src/game/nexusWatch.js';
import { NEXUS_PATROL, NEXUS_VISITS, NEXUS_MIDNIGHT } from '../../src/game/nexusEditions.js';
import { patrolSvg } from '../../src/game/nexusPatrolArt.js';

function output(path, value) {
  const dst=new URL('../../'+path,import.meta.url);
  if (process.argv.includes('--check')) {
    if(readFileSync(dst,'utf8')!==value)throw Error('Refresh '+path+' with node scripts/bibleCostumes/patrol.mjs');
    return;
  }
  mkdirSync(new URL('./',dst),{recursive:true});
  writeFileSync(dst,value);
}

// Last shape in each group (exclusive). The original plates stay intact.
// Moving the gear separately keeps the telegraph, fan and winch recognisable.
const groups={
  neris_vale:{cape:2,feet:5,body:13,head:24,hands:25,shield:31,tool:32,light:35},
  oryn_pell:{cape:3,feet:9,body:16,hands:22,head:31,tool:38},
  sio_lume:{cape:3,feet:6,body:15,head:29,tool:34,shield:35}
};
const parts={};
for(const outfit of NEXUS_WATCH){
  const source=readFileSync(new URL('../../public'+outfit.src,import.meta.url),'utf8');
  const shapes=Array.from(source.matchAll(/<(path|circle) ([^>]+)\/>/g),([,type,attrs])=>{
    const {d,fill,cx,cy,r,stroke}=Object.fromEntries(Array.from(attrs.matchAll(/(\w+)="([^"]+)"/g),m=>m.slice(1)));
    if(!/^#[\da-f]{6}$/.test(fill))throw Error('Unknown fill');
    return [fill,type==='path'?d:`M${cx-r} ${cy}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`,stroke==='none'?0:1.5];
  });
  const rig=parts[outfit.heroId]={};
  let from=0;
  for(const [name,to] of Object.entries(groups[outfit.heroId])){
    rig[name]=shapes.slice(from,to);
    from=to;
  }
  if(from!==shapes.length)throw Error('Check marine rig '+outfit.heroId);
}
output('src/game/nexusWatchParts.js','// Generated from public/visuals/nexus/veille/*.svg by scripts/bibleCostumes/patrol.mjs.\nexport const watchParts = '+JSON.stringify(parts,null,1)+';\n');
for(const costume of [...NEXUS_PATROL,...NEXUS_VISITS,...NEXUS_MIDNIGHT])output('public'+costume.src,patrolSvg(costume.patrol,0,0));
console.log(NEXUS_PATROL.length+' uniforms and '+NEXUS_WATCH.length+' marine rigs and '+NEXUS_VISITS.length+' visiting designs and '+NEXUS_MIDNIGHT.length+' couriers');
