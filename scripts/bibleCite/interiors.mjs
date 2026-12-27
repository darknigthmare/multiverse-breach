import { build } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Share the lightweight school roster between the school and the index.
const {schoolCatalogues}=await import('./school.mjs');
const school=schoolCatalogues(),walks=schoolCatalogues(true);
// A single-file training copy. Keep the React controls, rules and art
// identical to the city, without installing the game or loading a profile.
async function booklet(input,page,title){
  const entry=fileURLToPath(new URL(input,import.meta.url));
  const [bundle]=await build({
    configFile:false, publicDir:false, logLevel:'error',
    plugins:['startSchool.jsx','startRoutes.js'].includes(input)?[school]:
      ['startPractice.jsx','startWalks.jsx'].includes(input)?[walks]:[],
    define:{'process.env.NODE_ENV':'"production"'},
    build:{ write:false, target:'es2022', cssCodeSplit:false, lib:{entry,formats:['iife'],name:'MosaicPractice'} }
  });
  const js=bundle.output.find(file=>file.type==='chunk').code;
  if(input==='startRoutes.js'){
    const dest=new URL('../../docs/bible/index.html',import.meta.url);
    const before=readFileSync(dest,'utf8');
    const marker=/<script id="route-script">[\s\S]*?<\/script>/;
    if(!marker.test(before))throw Error('Missing routes in the guide index');
    const after=before.replace(marker,()=>'<script id="route-script">'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
    if(process.argv.includes('--check')){
      if(before!==after)throw Error('Refresh the index with node scripts/bibleCite/interiors.mjs');
    }else if(after!==before)writeFileSync(dest,after);
    console.log(page+' · '+Buffer.byteLength(after)+' octets');
    return;
  }
  const css=bundle.output.find(file=>file.fileName.endsWith('.css')).source;
  const html='<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
    '<title>'+title+' · Multiverse Breach</title><style>body{background:#071021}'+css+'</style></head><body><main id="training"></main><script>'+
    js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>\n';
  const dest=new URL('../../docs/bible/'+page,import.meta.url);
  if(process.argv.includes('--check')){
    if(readFileSync(dest,'utf8')!==html)throw Error('Refresh with node scripts/bibleCite/interiors.mjs');
  }else writeFileSync(dest,html);
  console.log(page+' · '+Buffer.byteLength(html)+' octets');
}
await booklet('startRoutes.js','index.html','Les deux rives');
await booklet('startPractice.jsx','interieurs.html','Les intérieurs');
await booklet('startWatch.jsx','veilleurs.html','Les Veilleurs');
await booklet('startHorizons.jsx','belvederes.html','Belvédères');
await booklet('startSchool.jsx','pilotage.html','École de précision');
await booklet('startBestiary.jsx','bestiaire.html','Pas de côté');
await booklet('startWalks.jsx','promenades.html','Les hauts chemins');
await booklet('startPost.jsx','courrier.html','Les hirondelles du quai Zéro');
