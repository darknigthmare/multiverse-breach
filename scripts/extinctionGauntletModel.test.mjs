import test from 'node:test';
import assert from 'node:assert/strict';
import { gauntletModel } from '../src/game/gauntlet/model.js';
import { gauntletPose } from '../src/game/gauntlet/motion.js';
import { gauntletPalette } from '../src/game/gauntlet/foundry.js';
import { gauntletSurface } from '../src/game/gauntlet/finish.js';
import { originalGloves } from './bibleCite/gloveCatalogue.js';
import { glovePngs } from './bibleCite/glovePngs.mjs';
import { gloveModel } from './bibleCite/gloveModel.js';
import { gloveCollection,gloveArchiveEntry,gloveManifest } from './bibleCite/gloveArchive.js';
import { bracerStyles } from '../src/game/crossingBracerArt.js';

const cast=originalGloves(), maps=glovePngs();
const close=(a,b)=>Math.abs(a-b)<.00001;
const linear=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4;

function unpack(data) {
  const view=new DataView(data.buffer,data.byteOffset,data.byteLength);
  const u32=i=>view.getUint32(i,true);
  assert.deepEqual([u32(0),u32(4),u32(8),u32(16)],[0x46546c67,2,data.length,0x4e4f534a]);
  const start=28+u32(12);
  const doc=JSON.parse(new TextDecoder().decode(data.subarray(20,start-8)));
  assert.equal(u32(start-8),data.length-start);
  assert.equal(u32(start-4),0x004e4942);
  assert.equal(doc.buffers[0].byteLength,data.length-start);
  for(const block of doc.bufferViews){
    if(block.byteOffset%4 || block.byteLength<=0 || block.byteOffset+block.byteLength>doc.buffers[0].byteLength) {
      throw Error('Bad view');
    }
  }
  for(const name of ['normal','orm']){
    const image=doc.images.find(o=>o.name===name);
    const block=doc.bufferViews[image.bufferView], offset=start+block.byteOffset;
    assert.equal(image.mimeType,'image/png');
    assert.equal(block.byteLength,maps[name].length);
    assert.ok(maps[name].every((v,k)=>v===data[offset+k]));
  }
  function access(id) {
    const a=doc.accessors[id], b=doc.bufferViews[a.bufferView];
    const bytes=a.componentType===5123?2:4;
    const size={VEC2:2,VEC3:3,VEC4:4,SCALAR:1}[a.type];
    const stride=b.byteStride||size*bytes;
    const at=start+b.byteOffset+(a.byteOffset||0);
    if(!size||!a.count||at%bytes||at+(a.count-1)*stride+size*bytes>start+b.byteOffset+b.byteLength)throw Error('Accessor bounds');
    const read=(i,k=0)=>bytes===2?view.getUint16(at+i*stride+k*2,true):view.getFloat32(at+i*stride+k*4,true);
    return {read,count:a.count,size};
  }
  return {doc,access};
}

function checkMesh(file,group,index) {
  const {doc,access}=file;
  const node=doc.nodes[1+index];
  assert.equal(node.name,group.name);
  assert.ok(doc.nodes[group.parent+1].children.includes(1+index));
  assert.equal(node.extras.layer,group.layer);
  const mesh=doc.meshes[node.mesh];
  let total=0;
  for(const batch of mesh.primitives){
    const attrs=batch.attributes;
    const pos=access(attrs.POSITION), nor=access(attrs.NORMAL), tan=access(attrs.TANGENT), uv=access(attrs.TEXCOORD_0);
    const indices=access(batch.indices), tint=doc.materials[batch.material].extras.tint;
    assert.ok(indices.count%3===0);
    assert.ok(pos.count===nor.count&&nor.count===tan.count&&tan.count===uv.count);
    let at=0;
    for(let i=0;i<group.tints.length;i++) {
      if(tint!==group.tints[i])continue;
      total++;
      for(let j=0;j<3;j++){
        const vertex=indices.read(at++);
        if(vertex>=pos.count)throw Error('Bad index');
        for(let c=0;c<3;c++){
          if(!close(pos.read(vertex,c),group.positions[9*i+3*j+c]*.01)
            ||!close(nor.read(vertex,c),group.normals[3*i+c]))throw Error('Different mesh '+group.name);
        }
      }
    }
    assert.equal(at,indices.count);
  }
  const attrs=mesh.primitives[0].attributes;
  const nor=access(attrs.NORMAL), tan=access(attrs.TANGENT), uv=access(attrs.TEXCOORD_0);
  for(let i=0;i<tan.count;i++) {
    const x=tan.read(i,0), y=tan.read(i,1), z=tan.read(i,2), s=tan.read(i,3);
    const a=nor.read(i,0), b=nor.read(i,1), c=nor.read(i,2);
    if(!close(x*x+y*y+z*z,1)||!close(x*a+y*b+z*c,0)||Math.abs(s)!==1)throw Error('Tangent');
    const v=Math.abs(c)>=Math.max(Math.abs(a),Math.abs(b))?1:2;
    if(!((v===1?c*x-a*z:a*y-b*x)*s>0))throw Error('Mirror sign');
    if(!Number.isFinite(uv.read(i,0)+uv.read(i,1)))throw Error('Coordinates');
  }
  assert.equal(total,group.tints.length);
  return total;
}

function checkMotion(file,mesh,entry) {
  const {doc,access}=file;
  assert.deepEqual(doc.animations.map(a=>a.name),['idle','attack','recovery','reload','empty']);
  const palette=gauntletPalette(entry.item,null,null);
  for(const clip of doc.animations) {
    const keyframes=Array.from({length:8},(_,i)=>gauntletPose(mesh,clip.name,i));
    const states=keyframes.map(pose=>gauntletSurface(entry.item,palette,pose));
    const actual=keyframes.map(()=>doc.nodes.map(o=>({...o})));
    const colourKeys=new Set();
    for(const channel of clip.channels){
      const sampler=clip.samplers[channel.sampler], target=channel.target;
      const seconds=access(sampler.input), output=access(sampler.output);
      assert.equal(seconds.count,9);
      assert.equal(output.count,9);
      for(let k=0;k<8;k++){
        if(!(seconds.read(k)<seconds.read(k+1)))throw Error('Non-monotonic time');
        const values=Array.from({length:output.size},(_,j)=>output.read(k,j));
        if(target.path!=='pointer'){
          actual[k][target.node][target.path]=values;
          continue;
        }
        const path=target.extensions.KHR_animation_pointer.pointer;
        const id=Number(path.split('/')[2]);
        const t=doc.materials[id].extras.tint, state=states[k][t];
        colourKeys.add(path);
        const rgb=state.colour.map(linear);
        const expected=path.endsWith('/baseColorFactor')?[...rgb,1]:rgb.map(c=>Math.min(1,c*state.emission));
        if(!expected.every((v,i)=>close(v,values[i])))throw Error('Mismatched light');
      }
    }
    assert.ok(colourKeys.size>0);
    for(const [id,m] of doc.materials.entries()) {
      assert.equal(m.normalTexture.index,0);
      assert.equal(m.occlusionTexture.index,1);
      const animated=colourKeys.has('/materials/'+id+'/pbrMetallicRoughness/baseColorFactor');
      const pbr=m.pbrMetallicRoughness;
      if(animated){
        assert.match(m.name,/^(?:fire|meter[0-4])$/);
        assert.equal(pbr.metallicRoughnessTexture,undefined);
        assert.ok(pbr.roughnessFactor>0&&pbr.metallicFactor>0);
      }else assert.equal(pbr.metallicRoughnessTexture.index,1);
    }
    for(let k=0;k<8;k++)for(let i=0;i<mesh.parts.length;i++){
      const expected=keyframes[k].pose[i];
      const shown=actual[k][1+i];
      for(const path of ['translation','rotation','scale']){
        const factor=path==='translation'?.01:1;
        if(!expected[path].every((v,j)=>close(v*factor,shown[path][j])))throw Error(clip.name+' '+shown.name+' '+path+' '+k);
      }
    }
  }
}

test('the 162 animated fittings and 24 standalone pins keep the exact local faces, pivots, UV signs, material keys and maps',t=>{
  const files=new Set();
  let faces=0;
  for(const number of [1,2,3,4,5,6,7,8,9,'insignes']){
    const entries=gloveCollection(cast,number);
    const rows=[];
    assert.equal(entries.length,number==='insignes'?24:18);
    for(const entry of entries){
      const {file,data,row}=gloveArchiveEntry(entry,maps);
      assert.ok(!files.has(file));
      files.add(file);
      rows.push(row);
      const parsed=unpack(data), doc=parsed.doc;
      const model=gauntletModel(entry.item,row.style);
      assert.equal(row.id,doc.extras.heroId);
      assert.equal(row.suit,doc.extras.suit);
      if(number==='insignes'){
        const pin=model.parts.find(o=>o.name==='insignia');
        assert.equal(doc.nodes.length,2);
        assert.equal(doc.animations,undefined);
        assert.deepEqual(doc.nodes[1].translation,[0,0,0]);
        faces+=checkMesh(parsed,{...pin,parent:-1},0);
      }else{
        assert.equal(doc.nodes.length,23);
        for(const [i,group] of model.parts.entries())faces+=checkMesh(parsed,group,i);
        checkMotion(parsed,model,entry);
      }
    }
    const meta=gloveManifest(number,rows,maps);
    assert.deepEqual(JSON.parse(new TextDecoder().decode(meta[0][1])).rows,rows);
  }
  assert.equal(files.size,186);
  t.diagnostic(JSON.stringify({files:files.size,faces}));
});

test('each head can be exported in use, invalid light states fail closed',()=>{
  const item=cast[0].suits[0];
  for(const style of Object.keys(bracerStyles)){
    const {doc}=unpack(gloveModel(item,style,maps,{phase:'attack',frame:4}));
    assert.equal(doc.extras.style,style);
    assert.ok(doc.nodes.find(o=>o.name==='pulse').scale[0]>.8);
  }
  assert.throws(()=>gloveModel(item,'neutral',maps),Error);
  assert.throws(()=>gloveModel(item,'beam',maps,{frame:8}),Error);
  assert.throws(()=>gloveModel(item,'beam',{}),Error);
  assert.throws(()=>gloveModel({...item,sourceLocked:true},'beam',maps),Error);
  assert.throws(()=>gloveCollection(cast,10),Error);
});
