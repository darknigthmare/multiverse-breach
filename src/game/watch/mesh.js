import { colorRgba } from '../kart/kart3DMath.js';
import { meshBuilder } from '../kart/kartMeshPrimitives.js';

// One vertex format for the planted lots, masonry, reflective pools,
// translucent foliage and the circuit's original four-channel shop signs.
// Negative tags preserve the wind weights baked into the leaves.
export const surface={
  solid:1,facade:2,paving:3,planks:4,lamp:5,brass:6,water:7,wall:8,
  apron:9,signal:10,flag:15,marker:20
};
export const material=(color,tag)=>[...colorRgba(color).slice(0,3),tag];
export function mixColor(a,b,t){
  const u=colorRgba(a),v=colorRgba(b);
  return u.slice(0,3).map((c,k)=>c+(v[k]-c)*t);
}

export function watchPaint(colors,track,terrain){
  const [ink,sky,haze,mint,amber,deep]=colors;
  const {stone,frame,theme}=terrain;
  const brick=mixColor(frame,amber,.32);
  const frost=theme==='snow';
  const base=mixColor(stone,deep,.31);
  const trim=mixColor(haze,amber,.32);
  const tile=mixColor(mixColor(track.environment.road,stone,.42),frost?'#f9ffff':trim,frost?.76:.43);
  const brass=material(mixColor(brick,'#ffd582',.45),surface.brass);
  return {ink,sky,haze,mint,amber,deep,base,trim,tile,stone,brick,brass,
    blue:material(mint,surface.lamp),fire:material(amber,surface.lamp),
    wall:material(mixColor(base,brick,.32),surface.wall)};
}

// Positions use metres. North is -Z and east is +X. Keep a normalised
// local asset and a compact list of poses instead of baking repeated trees,
// railings and lights into every street vertex buffer.
export function bakeMesh(name,mesh,poses=[[0,0,0,0,1]]){
  const {positions:p,normals:n,colors:c,faceColorStart:uv}=mesh;
  const count=p.length/3,vertices=new Float32Array(count*10);
  let minX=Infinity,minY=Infinity,minZ=Infinity,maxX=-Infinity,maxY=-Infinity,maxZ=-Infinity;
  for(let i=0,k=0,j=0;i<p.length;i+=3,k+=4,j+=10){
    const x=p[i],y=p[i+1],z=p[i+2];
    minX=Math.min(minX,x);maxX=Math.max(maxX,x);
    minY=Math.min(minY,y);maxY=Math.max(maxY,y);
    minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);
    vertices[j]=x;vertices[j+1]=y;vertices[j+2]=z;
    vertices[j+3]=n[i];vertices[j+4]=n[i+1];vertices[j+5]=n[i+2];
    vertices[j+6]=c[k];vertices[j+7]=c[k+1];vertices[j+8]=c[k+2];
    vertices[j+9]=k>=uv?surface.facade:c[k+3];
  }
  const radius=Math.hypot(maxX-minX,maxY-minY,maxZ-minZ)/2;
  const centre=[(maxX+minX)*.5,(maxY+minY)*.5,(maxZ+minZ)*.5];
  return {name,count,vertices,poses,centre,radius};
}

export function instanceMap(){
  const groups=new Map();
  return {
    items:groups,
    place(name,make,x,y,z,yaw=0,scale=1){
      if(!groups.has(name)){
        const mesh=meshBuilder();
        groups.set(name,bakeMesh(name,make(mesh)||mesh,[]));
      }
      groups.get(name).poses.push([x,y,z,yaw,scale]);
    },
    finish(){return Array.from(groups.values());}
  };
}

export function placePoint(x,y,z,pose){
  const [a,b,d,angle,k]=pose,c=Math.cos(angle)*k,s=Math.sin(angle)*k;
  return [a+c*x+s*z,b+y*k,d+c*z-s*x];
}
