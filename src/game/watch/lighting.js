import { colorRgba } from '../kart/kart3DMath.js';
import { east,south,rise } from './streets.js';
import { projectWatchPoint,saturate } from './view.js';

export const lightExtent=256;

// A top-down contact field and a directional height buffer share the
// triangle scan converter. Both work in metres, including the actual
// decorative overhangs. Objects below the light plane cannot cast upward.
export function lightHeights(instances,size,sun=[0,1,0],extent=lightExtent,overlay=null){
  const sx=sun[0]/sun[1],sz=sun[2]/sun[1],scale=size/extent,off=(size-1)/2;
  const data=overlay||new Float32Array(size*size).fill(-10);
  const x=new Float64Array(3),y=x.slice(),z=x.slice();
  for(const item of instances){
    if(item.model.name==='basin')continue;
    const c=item.c*item.k,s=item.s*item.k,v=item.model.vertices;
    for(let i=0;i<v.length;i+=30){
      for(let j=0,o=i;j<3;j++,o+=10){
        const h=item.y+item.k*v[o+1];
        x[j]=off+scale*(item.x+c*v[o]+s*v[o+2]-sx*h);
        z[j]=off+scale*(item.z+c*v[o+2]-s*v[o]-sz*h);
        y[j]=h;
      }
      const left=Math.max(0,Math.ceil(Math.min(x[0],x[1],x[2]))),right=Math.min(size-1,Math.floor(Math.max(x[0],x[1],x[2])));
      const top=Math.max(0,Math.ceil(Math.min(z[0],z[1],z[2]))),bottom=Math.min(size-1,Math.floor(Math.max(z[0],z[1],z[2])));
      if(left>right||top>bottom)continue;
      const bx=x[1]-x[0],bz=z[1]-z[0],cx=x[2]-x[0],cz=z[2]-z[0];
      const area=bx*cz-bz*cx;
      if(Math.abs(area)<.00001)continue;
      for(let py=top;py<=bottom;py++){
        const dy=py-z[0];
        let u=((left-x[0])*cz-dy*cx)/area,w=(bx*dy-(left-x[0])*bz)/area;
        for(let px=left,n=py*size+px;px<=right;px++,n++,u+=cz/area,w-=bz/area){
          if(u<-.00001||w<-.00001||u+w>1.00001)continue;
          const h=y[0]+u*(y[1]-y[0])+w*(y[2]-y[0]);
          if(h>data[n])data[n]=h;
        }
      }
    }
  }
  return {size,data,sx,sz,scale,off,extent,elevation:1/(511*Math.sqrt(1+sx*sx+sz*sz)),
    planeBias:Math.max(.0022,.373/scale),bias:Math.max(.027,.137*extent/lightExtent)};
}

export function watchLamps(scene,phase=0){
  if(scene.room)return scene.welcome;
  const lights=scene.lamps.map(([x,y,z])=>[x,y,z,6.65,0]);
  const {plan}=scene,s=plan.street;
  for(const tile of s.bridges)lights.push([east(tile),s.height[tile]*rise+2.9,south(tile),7.3,1]);
  for(const post of plan.posts)lights.push([east(post.at),post.h*rise+1.91,south(post.at)-2.46,5.1,0]);
  if(plan.lanterns){
    const shift=phase?.107:-.107;
    for(const tile of plan.switches)lights.push([
      east(tile)+Math.SQRT1_2*(.737+shift),s.height[tile]*rise+1.251,
      south(tile)+Math.SQRT1_2*(shift-.737),3.85,phase,.177
    ]);
  }
  lights.push(...scene.welcome);
  return lights;
}

// R is ambient visibility. GB store warm and cold irradiance. A stores
// the local roof height, keeping a contact shadow off an upper surface.
export function watchLightField(scene,instances,size=512){
  const {scale,off,data}=lightHeights(instances,size,undefined,scene.extent);
  const field=new Uint8ClampedArray(size*size*4);
  const narrow=Math.max(1,Math.round(scale*.55)),wide=Math.max(narrow+1,Math.round(scale*1.52));
  for(let y=wide;y<size-wide;y++)for(let x=wide;x<size-wide;x++){
    const i=x+y*size,h=data[i];
    let occlusion=0;
    for(let k=0;k<2;k++){
      const d=k?wide:narrow,v=d*size;
      const strength=scale/d;
      occlusion+=(saturate((data[i+d]-h)*strength)+saturate((data[i-d]-h)*strength)
        +saturate((data[i+v]-h)*strength)+saturate((data[i-v]-h)*strength))*(k?.053:.104);
    }
    field[i*4]=Math.max(108,255*(1-occlusion));
    field[i*4+3]=Math.round((h+8)*8);
  }
  function illuminate(bytes,phase){
    const lamps=watchLamps(scene,phase);
    for(const [x,,z,r,c] of lamps){
      const u=off+x*scale,v=off+z*scale,d=r*scale;
      for(let py=Math.floor(v-d);py<=v+d;py++)for(let px=Math.floor(u-d);px<=u+d;px++){
        const t=((px-u)**2+(py-v)**2)/(d*d);
        if(t<1)bytes[(py*size+px)*4+c+1]+=234*(1-t)*(1-t)/(1+t*3);
      }
    }
    return {size,scale,off,field:bytes,lamps,amber:colorRgba(scene.paint.amber),mint:colorRgba(scene.paint.mint)};
  }
  // Reuse the same contact scan for the two states of the street.
  const blue=scene.plan.lanterns&&!scene.room?illuminate(field.slice(),1):null;
  const zone=illuminate(field,0);
  if(blue)zone.blue=blue;
  return zone;
}

// A 10-bit component leaves less slope error than the shadow map's
// sub-texel bias. Zero identifies the older unlit software buffers.
export function faceNormal(x,y,z){
  return (Math.round(x*511)+511)|((Math.round(y*511)+511)<<10)|((Math.round(z*511)+511)<<20);
}

export function watchShadow(map,x,y,z,normal=0){
  const a=map.off+(x-y*map.sx)*map.scale,b=map.off+(z-y*map.sz)*map.scale;
  const u=Math.floor(a),v=Math.floor(b);
  if(u<0||v<0||u+1>=map.size||v+1>=map.size)return 1;
  const t=a-u,s=b-v,i=v*map.size+u,k=i+map.size;
  const p=map.data;
  let dx=0,dz=0,density=.398,h=y+(map.bias??.137);
  if(normal){
    const nx=(normal&1023)-511,ny=(normal>>10&1023)-511,nz=(normal>>20)-511;
    const denom=nx*map.sx+ny+nz*map.sz;
    const cosine=denom*map.elevation;
    if(cosine<=.025)return 1;
    const factor=-1/(map.scale*denom);
    dx=nx*factor;dz=nz*factor;
    h=y+map.planeBias-dx*t-dz*s;
    const q=saturate((cosine-.025)/.194);
    density*=q*q*(3-2*q);
  }
  const cover=((p[i]>h?1-t:0)+(p[i+1]>h+dx?t:0))*(1-s)+
    ((p[k]>h+dz?1-t:0)+(p[k+1]>h+dx+dz?t:0))*s;
  return 1-density*cover;
}

// Use the software depth buffer to occlude the glow of a lamp behind a
// roof, wall or step. A radius in metres keeps apparent size consistent.
export function watchGlow(buf,view,zone,light){
  const {rgba,w,h,depth}=buf;
  for(const [x,y,z,,cool,radius=.97] of zone.lamps){
    if(!radius)continue;
    const p=projectWatchPoint(view,x,y,z);
    if(!p||p[2]>57)continue;
    const [a,b,d]=p;
    const u=Math.floor(a),v=Math.floor(b);
    if(u<0||v<0||u>=w||v>=h||depth[v*w+u]*(d-.57)>1)continue;
    const r=Math.max(3,view.focus*radius/d);
    const color=cool?zone.mint:zone.amber;
    const amplitude=(.215+.672*light.night)*saturate((57-d)/31);
    for(let py=Math.max(0,Math.floor(b-r));py<=Math.min(h-1,b+r);py++){
      for(let px=Math.max(0,Math.floor(a-r));px<=Math.min(w-1,a+r);px++){
        const t=((px-a)**2+(py-b)**2)/(r*r);
        if(t>1)continue;
        const i=py*w+px;
        if(depth[i]*(d-1)>1)continue;
        const l=amplitude*(1-t)**2/(1+8*t);
        for(let k=0;k<3;k++)rgba[i*4+k]+=l*color[k]*(255-rgba[i*4+k]);
      }
    }
  }
}
