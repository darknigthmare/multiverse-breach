import { materialTile } from '../../src/game/sceneOptics.js';

// Same periodic grain as the game. Embed PNGs directly so a GLB can be
// edited independently of the workshop or the original browser session.
export function gloveTextures() {
  const {size,tile}=materialTile();
  const normal=new Uint8ClampedArray(tile.length), orm=new Uint8ClampedArray(tile.length);
  for(let i=0;i<tile.length;i+=4){
    const x=tile[i]/127.5-1,y=tile[i+1]/127.5-1;
    normal[i]=tile[i];normal[i+1]=tile[i+1];
    normal[i+2]=127.5+127.5*Math.sqrt(Math.max(0,1-x*x-y*y));
    normal[i+3]=255;
    orm[i]=.55*255+.45*tile[i+2];
    orm[i+1]=.862*255+.138*tile[i+3];
    orm[i+2]=255;orm[i+3]=255;
  }
  return {size,normal,orm};
}

const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// U and V are the two local axes least aligned with the normal, as in
// gauntlet/finish.js. Keep the bitangent sign on reverse faces.
function surface(n) {
  const [a,b,c]=n.map(Math.abs);
  const u=a>b&&a>c?1:0, v=c>=a&&c>=b?1:2;
  const t=cross(v===1?[0,1,0]:[0,0,1],n);
  const m=Math.sign(t[u])/Math.hypot(...t);
  const tangent=t.map(x=>m*x);
  tangent.push(Math.sign(cross(n,tangent)[v]));
  return {u,v,tangent};
}

function vertices(group) {
  const {positions:p,normals,tints}=group;
  const data=[],batches=new Map(),table=new Map();
  const min=[Infinity,Infinity,Infinity], max=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<tints.length;i++){
    const tint=tints[i], idx=batches.get(tint)||[];
    if(!idx.length)batches.set(tint,idx);
    const n=[normals[3*i],normals[3*i+1],normals[3*i+2]];
    const {u,v,tangent}=surface(n);
    const key=n.join(',')+':';
    for(let j=9*i;j<9*i+9;j+=3) {
      const label=key+p[j]+','+p[j+1]+','+p[j+2];
      if(!table.has(label)){
        table.set(label,table.size);
        for(let k=0;k<3;k++){
          const value=Math.fround(p[j+k]*.01);
          min[k]=Math.min(value,min[k]);max[k]=Math.max(value,max[k]);data.push(value);
        }
        data.push(...n,...tangent,p[j+u]/8,p[j+v]/8);
      }
      idx.push(table.get(label));
    }
  }
  if(table.size>=65535)throw Error('Glove group too large');
  return {data,count:table.size,batches,min,max};
}

export function gloveMesh(gltf,writer,group,paint) {
  const {data,count,batches,min,max}=vertices(group);
  const bytes=new Uint8Array(data.length*4), view=new DataView(bytes.buffer);
  for(let i=0;i<data.length;i++)view.setFloat32(i*4,data[i],true);
  const bufferView=writer.view(bytes,{target:34962,byteStride:48});
  const field=(byteOffset,type,extra)=>gltf.accessors.push({
    bufferView,byteOffset,componentType:5126,count,type,...extra
  })-1;
  const attributes={
    POSITION:field(0,'VEC3',{min,max}), NORMAL:field(12,'VEC3'),
    TANGENT:field(24,'VEC4'), TEXCOORD_0:field(40,'VEC2')
  };
  const primitives=[];
  for(const [tint,list] of batches){
    const bytes=new Uint8Array(2*list.length), ids=new DataView(bytes.buffer);
    for(let i=0;i<list.length;i++)ids.setUint16(i*2,list[i],true);
    const indices=gltf.accessors.push({
      bufferView:writer.view(bytes,{target:34963}),componentType:5123,count:list.length,type:'SCALAR'
    })-1;
    primitives.push({attributes,indices,...paint(tint)});
  }
  const extras={layer:group.layer,triangles:group.tints.length};
  return gltf.meshes.push({name:group.name,primitives,extras})-1;
}
