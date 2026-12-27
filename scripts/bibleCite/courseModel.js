import {cross3} from '../../src/game/kart/kart3DMath.js';
import {buildLandmarkMesh} from '../../src/game/kart/kartLandmarkMesh.js';
import {kartTopography} from '../../src/game/kart/kartTopography.js';
import {frontageCanvas,mapKinds,propEnglish} from './courseProps.js';

// Standalone glTF 2.0. Keep it out of the racing bundle and use the mesh
// from the game. The second draw range encodes texture coordinates instead
// of vertex paint. Neither opacity flags nor wind weights are colours.
const align=n=>(n+3)&~3;
const sRGB=v=>v<.04045?v/12.92:((Math.min(1,v)+.055)/1.055)**2.4;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];

function tangents(positions,uv,normals){
  const axes=new Float32Array(4*positions.length/3);
  for(let i=0,k=0;i<positions.length;i+=9,k+=6){
    const u1=uv[k+2]-uv[k],u2=uv[k+4]-uv[k];
    const v1=uv[k+3]-uv[k+1],v2=uv[k+5]-uv[k+1],det=u1*v2-u2*v1;
    const t=[],b=[];
    for(let n=i;n<i+3;n++){
      const e1=positions[n+3]-positions[n],e2=positions[n+6]-positions[n];
      t.push((v2*e1-v1*e2)/det);
      b.push((u1*e2-u2*e1)/det);
    }
    const normal=normals.subarray(i,i+3);
    const projection=dot(t,normal);
    for(let j=0;j<3;j++)t[j]-=projection*normal[j];
    const length=Math.hypot(...t);
    if(!(length>0))throw Error('Missing façade tangent');
    const sign=dot(cross3(normal,t),b)<0?-1:1;
    const frame=[t[0]/length,t[1]/length,t[2]/length,sign];
    for(let j=0;j<3;j++)axes.set(frame,2*k+4*j);
  }
  return axes;
}

function pack(manifest,segments,size){
  const text=new TextEncoder().encode(JSON.stringify(manifest));
  const next=20+align(text.length);
  const bytes=new Uint8Array(next+8+size);
  const data=new DataView(bytes.buffer);
  const u32=(i,value)=>data.setUint32(i,value,true);
  u32(0,0x46546c67);u32(4,2);u32(8,bytes.length);
  u32(12,next-20);u32(16,0x4e4f534a);
  bytes.set(text,20);
  bytes.fill(32,20+text.length,next);
  u32(next,size);u32(next+4,0x004e4942);
  for(const [offset,block] of segments)bytes.set(block,next+8+offset);
  return bytes;
}

// One unit in a GLB represents one metre. A two-metre display model fits
// comfortably on an editor grid. The original course measurements and
// conversion factor remain in node.extras, as does the unbaked placement.
export function encodeCourseModel(track,prop,mesh,pngs){
  const panels=mesh.faceColorStart!=null;
  const label=prop.label;
  const {width,height,depth}=prop;
  const scale=2/Math.max(width,height,depth);
  const metadata={world:track.universe,course:track.id,label,labelEn:propEnglish(track,prop),
    kind:prop.kind,dimensions:[width,height,depth],metresPerUnit:scale,
    x:prop.x,z:prop.z,rotation:prop.rotation||0,triangles:mesh.positions.length/9};
  const primitives=[],segments=[],bufferViews=[],accessors=[];
  const materials=[{name:'Volume',doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.72}}];
  const gltf={asset:{version:'2.0',generator:'Multiverse Breach · Atelier des circuits'},
    scene:0,scenes:[{name:track.universe,nodes:[0]}],
    nodes:[{name:label,mesh:0,extras:metadata}],meshes:[{name:label,primitives}],materials,accessors,bufferViews};
  let offset=0;
  const view=(bytes,target)=>{
    segments.push([offset,new Uint8Array(bytes.buffer,bytes.byteOffset,bytes.byteLength)]);
    const id=bufferViews.push({buffer:0,byteOffset:offset,byteLength:bytes.byteLength,target})-1;
    offset+=align(bytes.byteLength);
    return id;
  };
  const accessor=(values,n,bounds)=>{
    const info={bufferView:view(values,34962),componentType:5126,count:values.length/n,type:'VEC'+n};
    if(bounds){
      info.min=[Infinity,Infinity,Infinity];info.max=[-Infinity,-Infinity,-Infinity];
      for(let i=0;i<values.length;i++){
        const axis=i%3;
        info.min[axis]=Math.min(info.min[axis],values[i]);
        info.max[axis]=Math.max(info.max[axis],values[i]);
      }
    }
    return accessors.push(info)-1;
  };
  const part=(first,end,facade)=>{
    if(first===end)return;
    const start=first*3,stop=end*3;
    const positions=Float32Array.from(mesh.positions.slice(start,stop),v=>v*scale);
    const normals=Float32Array.from(mesh.normals.slice(start,stop));
    const colours=new Float32Array(positions.length);
    const uv=facade?new Float32Array((end-first)*2):null;
    for(let i=first;i<end;i++){
      const j=i-first,k=i*4;
      if(facade){
        // The GL pass uses a square texture whose bottom half is data.
        uv[j*2]=mesh.colors[k];
        uv[j*2+1]=mesh.colors[k+1]*2;
        colours.fill(sRGB(mesh.colors[k+2]),j*3,j*3+3);
      }else{
        for(let l=0;l<3;l++)colours[j*3+l]=sRGB(mesh.colors[k+l]);
      }
    }
    const attributes={POSITION:accessor(positions,3,true),NORMAL:accessor(normals,3),COLOR_0:accessor(colours,3)};
    if(facade){
      attributes.TEXCOORD_0=accessor(uv,2);
      attributes.TANGENT=accessor(tangents(positions,uv,normals),4);
    }
    primitives.push({attributes,material:facade?1:0});
  };
  part(0,(mesh.faceColorStart??mesh.colors.length)/4,false);
  if(panels){
    part(mesh.faceColorStart/4,mesh.colors.length/4,true);
    gltf.images=mapKinds.map(name=>({name,bufferView:view(pngs[name]),mimeType:'image/png'}));
    gltf.samplers=[{wrapS:33071,wrapT:33071,magFilter:9729,minFilter:9987}];
    gltf.textures=mapKinds.map((name,source)=>({name,sampler:0,source}));
    const texture=name=>({index:mapKinds.indexOf(name)});
    materials.push({name:'Façades',doubleSided:true,
      pbrMetallicRoughness:{baseColorTexture:texture('albedo'),metallicFactor:0,roughnessFactor:.63},
      normalTexture:{...texture('normal'),scale:.44},occlusionTexture:texture('occlusion'),
      emissiveTexture:texture('emission'),emissiveFactor:[.32,.19,.085]});
  }
  gltf.buffers=[{byteLength:offset}];
  return pack(gltf,segments,offset);
}

function png(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    if(!blob){reject(Error('Missing façade image'));return;}
    blob.arrayBuffer().then(buffer=>resolve(new Uint8Array(buffer)),reject);
  },'image/png'));
}

export async function courseModel(track,prop){
  const mesh=buildLandmarkMesh(prop,track.universe,kartTopography(track));
  const maps={};
  if(mesh.faceColorStart!=null){
    for(const key of mapKinds)maps[key]=await png(frontageCanvas(track,key));
  }
  return new Blob([encodeCourseModel(track,prop,mesh,maps)],{type:'model/gltf-binary'});
}
