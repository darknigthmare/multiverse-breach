import { readFileSync,writeFileSync } from 'node:fs';
import { posix } from 'node:path';
import { pathToFileURL } from 'node:url';

// The walking engine has no network imports and does not use React.
// Inline its closed graph of named, relative imports as ordinary script
// scopes. file: pages need neither a module server nor dynamic evaluation.
// Named imports and re-exports only. The game graph is acyclic.
export function watchScript(read,entry='scripts/bibleCite/watchReader.js'){
  const scopes=new Map(),pending=new Set();
  const workshop=new Set([
    'scripts/bibleCite/craftBrief.js','scripts/bibleCite/craftEnamel.js','scripts/bibleCite/craftKit.js','scripts/bibleCite/craftPlates.js',
    'scripts/bibleCite/workshopData.js','scripts/bibleCite/workshopClips.js','scripts/bibleCite/workshopModel.js',
    'scripts/bibleCite/workshopKit.js','scripts/bibleCite/workshopPass.js','scripts/bibleCite/craftModel.js',
    'scripts/bibleCite/glb.js','scripts/bibleCite/sheets.js','scripts/bibleCite/coachModel.js',
    'scripts/bibleCite/coachKit.js','scripts/bibleCite/coachCatalogue.js',
    'scripts/bibleCite/gloveKit.js','scripts/bibleCite/gloveCatalogue.js','scripts/bibleCite/gloveModel.js',
    'scripts/bibleCite/gloveClips.js','scripts/bibleCite/gloveGeometry.js','scripts/bibleCite/gloveArchive.js',
    'scripts/bibleCite/roofExport.js','scripts/bibleCite/roofRoom.js','scripts/bibleCite/roofPlate.js','scripts/bibleCite/watchKit.js','scripts/bibleCite/watchModel.js','scripts/bibleCostumes/packPatterns.js']);
  function visit(path){
    if(pending.has(path))throw Error('Circular watch dependency '+path);
    if(scopes.has(path))return scopes.get(path);
    if(path!==entry&&!workshop.has(path)&&!/^src\/game\/[A-Za-z0-9_/-]+\.(js|json)$/.test(path))throw Error('Unexpected dependency '+path);
    const unit={name:'street'+scopes.size,names:new Set(),via:new Map(),path,body:''};
    pending.add(path);
    let source=read(path);
    if(path.endsWith('.json')){
      unit.json=JSON.stringify(JSON.parse(source)).replaceAll('<','\\u003c');
    }else{
      // A kart module can expose a sibling's mesh or sky functions while
      // importing some of the same names for its own use. Give each
      // re-export a private local alias to avoid shadowing those imports.
      source=source.replace(/^export\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];[ \t]*$/gm,(_line,names,file)=>{
        const list=names.split(',').map(s=>s.trim()).filter(Boolean).map(name=>{
          if(!/^\w+$/.test(name)||unit.via.has(name))throw Error('Unsupported re-export '+name);
          const alias='__via_'+name;
          unit.via.set(name,alias);
          return name+' as '+alias;
        });
        return 'import { '+list.join(', ')+" } from '"+file+"';";
      });
      source=source.replace(/^import\s+([^;]*?)\s+from\s+['"]([^'"]+)['"](?:\s+with\s+\{[^}]*\})?\s*;[ \t]*$/gm,(_line,bindings,request)=>{
        if(!request.startsWith('.'))throw Error('External import '+request);
        const child=visit(posix.normalize(posix.join(posix.dirname(path),request)));
        if(child.json){
          if(!/^\w+$/.test(bindings))throw Error('Default JSON binding '+path);
          return 'const '+bindings+'='+child.name+';';
        }
        if(!bindings.startsWith('{')||!bindings.endsWith('}'))throw Error('Expected named import '+path);
        const properties=bindings.slice(1,-1).split(',').map(pair=>pair.trim()).filter(Boolean).map(pair=>{
          if(!/^\w+(?:\s+as\s+\w+)?$/.test(pair))throw Error('Unknown import '+pair);
          const [name,alias]=pair.split(/\s+as\s+/);
          child.names.add(name);
          return alias?name+':'+alias:name;
        });
        return 'const {'+properties.join(',')+'}='+child.name+';';
      });
      unit.body=source.replace(/^export\s*\{[^}]+\};/gm,'')
        .replace(/^export (?=(?:(?:async )?function|class|const)\s)/gm,'');
      if(/^\s*(?:import|export)\s/m.test(unit.body)||/<\/script/i.test(unit.body))throw Error('Unsupported script '+path);
    }
    pending.delete(path);
    unit.name='street'+scopes.size;
    scopes.set(path,unit);
    return unit;
  }
  visit(entry);
  const blocks=['(function(){','"use strict";'];
  for(const {path,name,names,via,body,json} of scopes.values()){
    const output=[...names].sort().map(key=>via.has(key)?key+':'+via.get(key):key).join(',');
    blocks.push('// '+path,json?'const '+name+'='+json+';':
      'const '+name+'=(()=>{\n'+body+'\nreturn {'+output+'};\n})();');
  }
  blocks.push('})();');
  return blocks.join('\n');
}

export function watchBookSource(read){
  return read('scripts/bibleCite/watchBook.html').replace('@@style@@',()=>read('src/game/watch/round.css'))
    .replace('@@game@@',()=>watchScript(read));
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  const html=watchBookSource(read);
  const file='docs/bible/vigies.html';
  if(process.argv.includes('--check')){
    if(html!==read(file))throw Error('Run npm run bible:cite to update '+file);
  }else writeFileSync(new URL('../../'+file,import.meta.url),html);
  console.log(file+' · '+Buffer.byteLength(html)+' bytes');
}
