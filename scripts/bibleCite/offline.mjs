// Produce one readable offline script. The City modules are side-effect-free
// apart from the entry point. Keep each painter in its own scope, inline each
// dependency once, and fail the build on cycles or unsupported module syntax.
export function cityScript(read, entry='scripts/bibleCite/tour.mjs') {
  const built=new Map(), active=new Set(), output=[];
  const bindings=spec=>spec.replace(/\b([\w$]+)\s+as\s+([\w$]+)/g,'$1:$2');
  function emit(file) {
    if(built.has(file)) return built.get(file);
    if(active.has(file)) throw Error('Circular city import in '+file);
    active.add(file);
    const exposed=[];
    const code=read(file).replace(/\r\n/g,'\n')
      .replace(/^import\s+(\{[^}]+\}|[\w$]+)\s+from\s+['"]([^'"]+)['"];?/gm,(_,spec,ref)=>{
        if(!ref.startsWith('.')) throw Error('External city import '+ref);
        const dir=file.split('/').slice(0,-1);
        for(const part of ref.split('/')) {
          if(part==='..') {
            if(!dir.pop()) throw Error('Outside the project '+ref);
          } else if(part!=='.') dir.push(part);
        }
        const obj=emit(dir.join('/'));
        const lhs=spec.startsWith('{')?bindings(spec):'{default:'+spec+'}';
        return 'const '+lhs+'='+obj+';';
      })
      .replace(/^export (function|const) ([\w$]+)/gm,(_,kind,name)=>{
        exposed.push(name);
        return kind+' '+name;
      })
      .replace(/^export \{([^}]+)\};?/gm,(_,spec)=>{
        exposed.push(spec.trim().replace(/\b([\w$]+)\s+as\s+([\w$]+)/g,'$2:$1'));
        return '';
      })
      .replace(/^export default /gm,()=>{
        exposed.push('default:cityDefault');
        return 'const cityDefault=';
      });
    if(/^\s*(export|import)\b/m.test(code)) throw Error('Unsupported module syntax in '+file);
    const id='cityModule'+built.size;
    output.push('// '+file+'\nconst '+id+'=(()=>{\n'+code+'\nreturn {'+exposed.join(',')+'};\n})();');
    active.delete(file);
    built.set(file,id);
    return id;
  }
  emit(entry);
  return '(()=>{"use strict";\n'+output.join('\n')+'\n})();';
}
