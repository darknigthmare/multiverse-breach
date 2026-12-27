import test from 'node:test';
import assert from 'node:assert/strict';
import {getKartUniverseTracks} from '../../src/game/kart/kartTracks.js';
import {buildLandmarkMesh} from '../../src/game/kart/kartLandmarkMesh.js';
import {kartTopography} from '../../src/game/kart/kartTopography.js';
import {courseProps,mapKinds,propEnglish} from '../bibleCite/courseProps.js';
import {encodeCourseModel} from '../bibleCite/courseModel.js';

function read(buffer){
  const u32=i=>buffer.readUInt32LE(i);
  assert.equal(buffer.toString('ascii',0,4),'glTF');
  assert.equal(u32(4),2);
  assert.equal(u32(8),buffer.length);
  const next=20+u32(12);
  assert.equal(buffer.toString('ascii',16,20),'JSON');
  const json=JSON.parse(buffer.toString('utf8',20,next));
  assert.equal(u32(next+4),0x004e4942);
  const bin=buffer.subarray(next+8);
  assert.equal(bin.length,json.buffers[0].byteLength);
  assert.equal(bin.length,u32(next));
  assert.ok(json.bufferViews.every(v=>v.buffer===0&&v.byteOffset%4===0&&v.byteLength>0&&v.byteOffset+v.byteLength<=bin.length));
  const floats=index=>{
    const a=json.accessors[index],v=json.bufferViews[a.bufferView];
    assert.equal(a.componentType,5126);
    assert.equal(v.byteLength,a.count*4*Number(a.type.at(-1)));
    return new Float32Array(bin.buffer,bin.byteOffset+v.byteOffset,v.byteLength/4);
  };
  return {json,bin,floats};
}

test('All landmark GLBs retain their triangles, ground anchor, colours and façade material coordinates',()=>{
  let total=0,textured=0;
  // Misaligned, unequal lengths exercise BIN padding. The browser test
  // checks decoding the four real 1024 × 512 PNGs from the download.
  const markers=Object.fromEntries(mapKinds.map((k,i)=>[k,new Uint8Array(13+i).fill(17+i)]));
  for(const track of Object.values(getKartUniverseTracks())){
    for(const prop of courseProps(track)){
      const mesh=buildLandmarkMesh(prop,track.universe,kartTopography(track));
      const {json,bin,floats}=read(Buffer.from(encodeCourseModel(track,prop,mesh,markers)));
      const info=json.nodes[0].extras,panels=mesh.faceColorStart!=null;
      assert.equal(info.world,track.universe);
      assert.equal(info.label,prop.label);
      assert.equal(info.labelEn,propEnglish(track,prop));
      assert.deepEqual(info.dimensions,[prop.width,prop.height,prop.depth]);
      assert.equal(info.metresPerUnit,2/Math.max(...info.dimensions));
      assert.equal(info.triangles,mesh.positions.length/9);
      assert.deepEqual([info.x,info.z,info.rotation],[prop.x,prop.z,prop.rotation||0]);
      const primitives=json.meshes[0].primitives;
      assert.equal(primitives.length,panels?2:1,info.label);
      let offset=0,base=Infinity;
      for(const {attributes:a,material} of primitives){
        const p=floats(a.POSITION),n=floats(a.NORMAL),rgb=floats(a.COLOR_0);
        const t=material?floats(a.TANGENT):null;
        const uv=material?floats(a.TEXCOORD_0):null;
        const bounds=json.accessors[a.POSITION];
        assert.equal(p.length,n.length);
        assert.equal(p.length,rgb.length);
        assert.equal(p.length%9,0);
        assert.equal(json.materials[material].doubleSided,true);
        base=Math.min(base,bounds.min[1]);
        for(let i=0;i<p.length;i++){
          if(p[i]!==Math.fround(mesh.positions[offset+i]*info.metresPerUnit)||
             n[i]!==Math.fround(mesh.normals[offset+i])||!(rgb[i]>=0&&rgb[i]<=1)||
             p[i]<bounds.min[i%3]||p[i]>bounds.max[i%3])assert.fail(info.label);
        }
        if(material){
          assert.equal(offset*4/3,mesh.faceColorStart);
          assert.equal(uv.length,p.length*2/3);
          assert.equal(t.length,p.length*4/3);
          for(let i=0,j=0;i<n.length;i+=3,j+=4){
            const k=mesh.faceColorStart+j;
            if(uv[j/2]!==Math.fround(mesh.colors[k])||uv[j/2+1]!==Math.fround(mesh.colors[k+1]*2))assert.fail(info.label);
            if(Math.abs(Math.hypot(t[j],t[j+1],t[j+2])-1)>.00001||Math.abs(t[j+3])!==1||
               Math.abs(t[j]*n[i]+t[j+1]*n[i+1]+t[j+2]*n[i+2])>.00001)assert.fail(info.label);
          }
        }
        offset+=p.length;
      }
      assert.equal(base,0,info.label);
      assert.equal(offset,mesh.positions.length,info.label);
      assert.equal(json.images?.length||0,panels?4:0);
      if(panels){
        for(const row of json.images){
          assert.equal(row.uri,undefined);
          const {byteOffset:pos,byteLength:size}=json.bufferViews[row.bufferView];
          assert.deepEqual(bin.subarray(pos,pos+size),Buffer.from(markers[row.name]));
        }
        textured++;
      }
      total++;
    }
  }
  assert.equal(total,1588);
  assert.ok(textured>500&&textured<total);
});
