import { colorRgba } from '../../src/game/kart/kart3DMath.js';
import { plateName } from './arenaLayers.js';

const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((v,k)=>v-b[k]);
const unit=p=>{const n=Math.hypot(...p);return p.map(v=>v/n);};

// The floor and caps in the two-sided WebGL batch have the opposite
// winding to the wall faces. Reorient by the actual normal. The UV
// derivatives carry the correct signed bitangent on all four elevations.
export function terrainPrimitive(data,range,mapped,normal){
  const first=range.start*8,end=first+range.count*8,stride=normal?12:mapped?8:6;
  const source=new Float32Array(range.count*stride);
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  const triplet=i=>[data[i],data[i+2],-data[i+1]];
  let offset=0;
  for(let i=first;i<end;i+=24){
    const a=triplet(i),n=triplet(i+3),b=sub(triplet(i+8),a),c=sub(triplet(i+16),a);
    const order=dot(cross(b,c),n)<0?[i,i+16,i+8]:[i,i+8,i+16];
    let tangent;
    if(normal){
      const x=data[i+14]-data[i+6],y=data[i+15]-data[i+7],u=data[i+22]-data[i+6],v=data[i+23]-data[i+7];
      const det=x*v-y*u;
      if(Math.abs(det)<1e-8)throw Error('Missing arena UVs');
      const t=unit(b.map((a,k)=>(a*v-c[k]*y)/det));
      const d=c.map((a,k)=>(a*x-b[k]*u)/det);
      tangent=[...t,dot(cross(n,t),d)<0?-1:1];
    }
    for(const j of order){
      const p=triplet(j);
      for(let k=0;k<3;k++){
        min[k]=Math.min(min[k],p[k]);max[k]=Math.max(max[k],p[k]);
        source[offset++]=p[k];
      }
      source.set(n,offset);offset+=3;
      if(mapped){source[offset++]=data[j+6];source[offset++]=data[j+7];}
      if(normal){source.set(tangent,offset);offset+=4;}
    }
  }
  return {source,stride,min,max};
}

function material(gltf,writer,key,maps,accent){
  const lamp=key==='lamp';
  const base={metallicFactor:.064,roughnessFactor:.719};
  const paint={name:'FPS · '+key,pbrMetallicRoughness:base};
  if(!maps){
    const tint=lamp?colorRgba(accent).slice(0,3).map(n=>n**2.2):[.61,.36,.105];
    base.baseColorFactor=[...tint,1];
    if(lamp)paint.emissiveFactor=tint;
    else base.metallicFactor=.67;
  }else{
    const texture=tag=>{
      const name=plateName(key,tag);
      const source=gltf.images.push({name,mimeType:'image/png',bufferView:writer.view(maps[tag])})-1;
      const index=gltf.textures.push({name,source,sampler:1})-1;
      return {index};
    };
    base.baseColorTexture=texture('albedo');
    if(maps.normal)paint.normalTexture={...texture('normal'),scale:key==='floor'?.48:.82};
    if(maps.orm){
      base.metallicFactor=1;base.roughnessFactor=1;
      base.metallicRoughnessTexture=texture('orm');
      paint.occlusionTexture={...base.metallicRoughnessTexture,strength:.89};
    }
    if(maps.emission){
      paint.emissiveTexture=texture('emission');
      paint.emissiveFactor=[.95,.95,.95];
    }
  }
  return gltf.materials.push(paint)-1;
}

export function addTerrain(gltf,writer,base,maps,accent){
  gltf.samplers.push({wrapS:10497,wrapT:33071,minFilter:9987,magFilter:9729});
  const children=[];
  for(const range of base.ranges){
    const {key,count}=range,plates=maps.get(key);
    const mat=material(gltf,writer,key,plates,accent);
    const {source,stride,min,max}=terrainPrimitive(base.data,range,!!plates,!!plates?.normal);
    const bufferView=writer.view(new Uint8Array(source.buffer),{byteStride:4*stride,target:34962});
    const field=(byteOffset,type,extra)=>gltf.accessors.push({
      componentType:5126,byteOffset,bufferView,count,type,...extra
    })-1;
    const attributes={POSITION:field(0,'VEC3',{min,max}),NORMAL:field(12,'VEC3')};
    if(plates)attributes.TEXCOORD_0=field(24,'VEC2');
    if(plates?.normal)attributes.TANGENT=field(32,'VEC4');
    const name='FPS · '+key;
    const mesh=gltf.meshes.push({name,primitives:[{attributes,material:mat}]})-1;
    children.push(gltf.nodes.push({name,mesh,extras:{surface:key}})-1);
  }
  gltf.scenes[0].nodes.push(gltf.nodes.push({name:'Terrain',children})-1);
}
