import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rolldown } from 'rolldown';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';

// Keep the portable inspector independent of the hero DB and its media.
const models=KART_ROSTER.map(({heroId,id,name,universe,kartName,color,accent,detailColor,dimensions,signature,bodyStyle,vehicleIdentity})=>{
  const {model,variant,motifs,fit}=vehicleIdentity;
  return {heroId,id,name,universe,kartName,color,accent,detailColor,dimensions,signature,bodyStyle,
    vehicleIdentity:{model,variant,motifs,fit}};
}).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
if(models.length!==1912 || new Set(models.map(s=>s.heroId)).size!==models.length)throw Error('Check garage population');
const pack=await rolldown({input:fileURLToPath(new URL('garage.js',import.meta.url))});
try{
  const {output}=await pack.generate({format:'iife',minify:true});
  if(output.length!==1)throw Error('Expected single garage script');
  const html=readFileSync(new URL('garage.html',import.meta.url),'utf8')
    .replace('@@models@@',()=>JSON.stringify(models).replaceAll('<','\\u003c'))
    .replace('@@code@@',()=>output[0].code.replace(/<\/script/gi,'<\\/script'));
  const dest=new URL('../../docs/bible/garage.html',import.meta.url);
  if(process.argv.includes('--check')){
    if(html!==readFileSync(dest,'utf8'))throw Error('Run npm run bible:cite to refresh garage');
  }else writeFileSync(dest,html);
  console.log('garage.html ·',models.length,'karts ·',Buffer.byteLength(html),'octets');
}finally{await pack.close();}
