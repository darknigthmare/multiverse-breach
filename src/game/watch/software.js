import { frontageMaps } from '../kart/kartFrontageArt.js';
import { faceNormal } from './lighting.js';
import { placePoint,surface } from './mesh.js';
import { near,far } from './view.js';

// Perspective + Z test fallback. Only activate this path when WebGL is
// unavailable or the context has been lost. The visible models, camera,
// camera near plane and target positions are shared with the hardware path.
export function watchInstances(scene){
  const list=[];
  for(const model of scene.models)for(const pose of model.poses){
    const [x,y,z,angle,k]=pose;
    const [a,b,d]=placePoint(...model.centre,pose);
    list.push({model,x,y,z,k,a,b,d,r:model.radius*k,c:Math.cos(angle),s:Math.sin(angle)});
  }
  return list;
}

export function visibleInstances(instances,view,reach=far){
  const {eye,right,up,forward,focus,halfW,halfH}=view;
  const ax=halfW/focus,ay=halfH/focus,mx=Math.sqrt(1+ax*ax),my=Math.sqrt(1+ay*ay);
  const items=[];
  for(const item of instances){
    const x=item.a-eye[0],y=item.b-eye[1],z=item.d-eye[2],r=item.r;
    const d=forward[0]*x+forward[1]*y+forward[2]*z;
    if(d+r<near||d-r>reach)continue;
    if(Math.abs(x*right[0]+z*right[2])>ax*d+r*mx)continue;
    if(Math.abs(x*up[0]+y*up[1]+z*up[2])>ay*d+r*my)continue;
    items.push(item);
  }
  return items;
}

function cut(a,b,p){
  const t=(near-a[2])/(b[2]-a[2]);
  p[0]=a[0]+(b[0]-a[0])*t;p[1]=a[1]+(b[1]-a[1])*t;p[2]=near;
  p[3]=a[3]+(b[3]-a[3])*t;p[4]=a[4]+(b[4]-a[4])*t;
  return p;
}

// The software fallback consumes the same packed normals, cavity and
// emission as the GPU. Keep only the material half while the atlas lives.
const surfaceSheets=new WeakMap();
export function watchFront(atlas,relief){
  if(!atlas||!relief)return atlas;
  let sheet=surfaceSheets.get(atlas);
  if(!sheet){
    const {width,height,data}=atlas;
    const field=frontageMaps(data).slice(data.length);
    sheet={width,height,data,field};
    surfaceSheets.set(atlas,sheet);
  }
  return sheet;
}

export function watchGBuffer(w,h,relief=false){
  const n=w*h;
  return {w,h,normals:relief?new Uint32Array(n):null,depth:new Float32Array(n),color:new Uint8ClampedArray(n*4),
    diffuse:new Float32Array(n),tags:new Int8Array(n),rgba:new Uint8ClampedArray(n*4)};
}

export function rasterWatch(buffer,instances,view,light,atlas,range=far,clipHeight=null,overlay=false){
  const {w,h,depth,color,diffuse,tags,face,normals}=buffer;
  // Optional local triangle indices for single-object sprite sheets.
  // Empty samples are identified by zero depth. Gameplay allocates none.
  let faceIndex=0,normal=0;
  const {eye,up,forward,right,halfW,halfH,focus}=view;
  const ox=halfW-.5,oy=halfH-.5,ax=halfW/focus,ay=halfH/focus;
  const A=new Float64Array(5),B=A.slice(),C=A.slice(),D=A.slice(),E=A.slice();
  const inputs=[A,B,C];
  const clip=clipHeight!==null,plane=clipHeight-eye[1];
  let tangent=0,lightness=0,tag=0,r=0,g=0,b=0,lightScale=1,submitted=0,drawn=0;
  const {sun}=light;
  if(!overlay){depth.fill(0);tags.fill(0);}

  function triangle(a1,a2,a3){
    const az=1/a1[2],bz=1/a2[2],cz=1/a3[2];
    const x=ox+a1[0]*focus*az,y=oy-a1[1]*focus*az;
    const bx=ox+a2[0]*focus*bz-x,by=oy-a2[1]*focus*bz-y;
    const cx=ox+a3[0]*focus*cz-x,cy=oy-a3[1]*focus*cz-y;
    const loX=Math.max(0,Math.ceil(x+Math.min(0,bx,cx)-.00001));
    const hiX=Math.min(w-1,Math.floor(x+Math.max(0,bx,cx)+.00001));
    const loY=Math.max(0,Math.ceil(y+Math.min(0,by,cy)-.00001));
    const hiY=Math.min(h-1,Math.floor(y+Math.max(0,by,cy)+.00001));
    if(loX>hiX||loY>hiY)return;
    const area=bx*cy-cx*by;
    if(Math.abs(area)<.00001)return;
    const du=cy/area,dv=-by/area,eu=-cx/area,ev=bx/area;
    const du0=(loX-x)*du,dv0=(loX-x)*dv;
    const sheet=tag===surface.facade&&atlas;
    const su=a1[3]*az,sv=a1[4]*az;
    const bu=a2[3]*bz-su,bv=a2[4]*bz-sv,cu=a3[3]*cz-su,cv=a3[4]*cz-sv;
    drawn++;
    for(let py=loY;py<=hiY;py++){
      // Inverse depth is affine across a projected triangle. The vertical
      // component of a ray stays constant along the scanline, so this cut
      // also clips sloping piles that extend below the waterline.
      const rise=forward[1]+(oy-py)*up[1]/focus;
      let u=du0+(py-y)*eu,v=dv0+(py-y)*ev,i=py*w+loX;
      for(let px=loX;px<=hiX;px++,u+=du,v+=dv,i++){
        if(u<-.00001||v<-.00001||u+v>1.00001)continue;
        const inv=az+(bz-az)*u+(cz-az)*v;
        if(depth[i]>=inv||inv<1/far||(clip&&rise<plane*inv))continue;
        depth[i]=inv;
        tags[i]=tag;
        if(face)face[i]=faceIndex;
        if(normals)normals[i]=normal;
        diffuse[i]=lightness;
        const k=i*4;
        if(sheet){
          // Homogeneous interpolation prevents the clock and window mullions
          // from buckling on the diagonal when crossing a facade at an angle.
          const qx=Math.floor((su+bu*u+cu*v)/inv*atlas.width);
          const qy=Math.floor((sv+bv*u+cv*v)/inv*atlas.width);
          const j=(qy*atlas.width+qx)*4;
          color[k]=atlas.data[j]*lightScale;
          color[k+1]=atlas.data[j+1]*lightScale;
          color[k+2]=atlas.data[j+2]*lightScale;
          const field=atlas.field;
          if(field){
            const ridge=(field[j]-128)*tangent+(128-field[j+1])*sun[1];
            diffuse[i]=Math.max(.18,lightness+ridge*.00138)*(.27+.73*field[j+2]/255);
            color[k+3]=field[j+3];
          }else color[k+3]=Math.trunc(Math.max(0,(atlas.data[j]*.39+atlas.data[j+1]*.61-168)*3));
        }else{
          color[k]=r;color[k+1]=g;color[k+2]=b;color[k+3]=0;
        }
      }
    }
  }

  const visible=visibleInstances(instances,view,range);
  for(const item of visible){
    if(clip&&(item.model.name==='basin'||item.b+item.r<clipHeight))continue;
    const {model,c,s,k}=item,p=model.vertices,cs=c*k,sn=s*k;
    const x0=item.x-eye[0],y0=item.y-eye[1],z0=item.z-eye[2];
    submitted+=model.count/3;
    for(let i=0;i<p.length;i+=30){
      let reject=31;
      for(let j=0,o=i;j<3;j++,o+=10){
        const x=x0+p[o]*cs+p[o+2]*sn,y=y0+p[o+1]*k,z=z0+p[o+2]*cs-p[o]*sn;
        const f=inputs[j];
        const xx=right[0]*x+right[2]*z,yy=up[0]*x+up[1]*y+up[2]*z;
        const d=forward[0]*x+forward[1]*y+forward[2]*z;
        reject&=(xx< -d*ax?1:0)|(xx>d*ax?2:0)|(yy< -d*ay?4:0)|(yy>d*ay?8:0)|(d<near?16:0);
        f[0]=xx;f[1]=yy;f[2]=d;f[3]=p[o+6];f[4]=p[o+7];
      }
      if(reject)continue;
      if(face)faceIndex=i/30;
      const nx=c*p[i+3]+s*p[i+5],ny=p[i+4],nz=c*p[i+5]-s*p[i+3];
      if(normals)normal=faceNormal(nx,ny,nz);
      const direct=sun[0]*nx+sun[1]*ny+sun[2]*nz;
      tag=p[i+9]<0?-1:p[i+9];
      lightness=.43+Math.max(ny,0)*.106+Math.max(0,direct)*.493+Math.max(0,-direct)*.11;
      if(tag===surface.facade){
        tangent=(nz*sun[0]-nx*sun[2])/(Math.hypot(nz,nx)||1);
        r=120;g=166;b=197;lightScale=p[i+8];
      }else{
        r=p[i+6]*255;g=p[i+7]*255;b=p[i+8]*255;
      }
      const a=A[2]>=near,v=B[2]>=near,q=C[2]>=near;
      if(a&&v&&q){triangle(A,B,C);continue;}
      // Rotate so the exceptional vertex comes first. The intersection
      // polygon has either three or four corners, never a mirrored UV.
      const first=a===v?C:v===q?A:B,second=first===A?B:first===B?C:A,third=first===A?C:first===B?A:B;
      cut(first,second,D);cut(first,third,E);
      if(first[2]>=near)triangle(first,D,E);
      else{triangle(D,second,third);triangle(D,third,E);}
    }
  }
  return {visible:visible.length,submitted,drawn};
}
