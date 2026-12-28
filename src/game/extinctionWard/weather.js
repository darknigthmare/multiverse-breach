import { precipitation,weatherVertices } from '../sceneDaylight.js';
import { extinctionFocalLength } from '../extinctionPerspective.js';

let seeds;
const mod=(a,b)=>a-b*Math.floor(a/b);
const fade=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

// Same wrapping box, directions, sizes, density profile and simulation clock
// as SKY_PARTICLE_VERTEX. Only the classic view projects on the CPU.
export function quarterWeather(world,state,emit){
  const {air,quarter,arena,depth,width:w,height:h}=world;
  const spec=precipitation[air?.weather];
  if(!spec)return 0;
  const {px,py,angle}=state;
  const [total,vx,vy,vz,r,len]=spec,t=air.seconds;
  const a=Math.sin(angle),b=Math.cos(angle),f=extinctionFocalLength(w);
  const x0=18*px,y0=18*(arena.eyeHeight+(state.jumpHeight||0)),z0=18*py;
  const count=Math.round(total*(quarter?.profile?.particles??1));
  const size=len*.8/Math.hypot(vx,vy,vz),dx=(vx*b-vz*a)*size,dy=-vy*size;
  const sample=seeds??=weatherVertices(),raster=quarter?.raster;
  let drawn=0;
  for(let i=0;i<30*count;i+=30){
    let x=mod(sample[i]*440+vx*t-x0+220,440)-220;
    const y=mod(sample[i+1]*166+vy*t,166)-y0;
    let z=mod(sample[i+2]*440+vz*t-z0+220,440)-220;
    if(r*.83>.68){
      const theta=t*2+sample[i+2]*29;
      x+=Math.sin(theta)*4;
      z+=Math.cos(theta*.65)*4;
    }
    const d=x*a+z*b;
    if(d<=1)continue;
    const k=f/d;
    const u=w/2+k*(x*b-z*a),v=h/2-k*y;
    if(u<0||u>=w||v<0||v>=h)continue;
    const distance=Math.sqrt(x*x+y*y+z*z);
    if(distance<=42||distance>=228||d>18*depth[Math.floor(v)*w+Math.floor(u)])continue;
    if(raster){
      const j=Math.floor(v*raster.h/h)*raster.w+Math.floor(u*raster.w/w);
      if(raster.buffer.depth[j]*d>18)continue;
    }
    const alpha=fade((distance-42)/65)*fade((228-distance)/67)*(.55+.45*sample[i+1]);
    emit(u,v,k*dx,k*dy,Math.max(.54,k*r*1.27),alpha*.482);
    drawn++;
  }
  return drawn;
}

export function paintClassicWeather(ctx,world,state){
  const spec=precipitation[world.air?.weather];
  if(!spec)return;
  ctx.save();
  ctx.strokeStyle=spec[6];
  ctx.lineCap='round';
  quarterWeather(world,state,(x,y,a,b,w,opacity)=>{
    ctx.globalAlpha=opacity;
    ctx.lineWidth=w;
    ctx.beginPath();ctx.moveTo(x-a,y-b);ctx.lineTo(x+a,y+b);ctx.stroke();
  });
  ctx.restore();
}
