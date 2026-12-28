import { gauntletTints } from './foundry.js';

const lights={
  day:[-.496,.725,.487,1.26,1.14,.988,.41],
  dawn:[.773,.481,.42,1.43,.93,.58,.34],
  dusk:[-.855,.334,.386,1.56,.634,.299,.285],
  night:[.629,.71,.316,.436,.663,1.23,.175]
};
export function gauntletLight(sky) {
  const values=Object.hasOwn(lights,sky)?lights[sky]:lights.day;
  const length=Math.hypot(...values.slice(0,3));
  return {dir:values.slice(0,3).map(v=>v/length),rgb:values.slice(3,6),fill:values[6]};
}

// Roughness, metalness, edge transmission and grain in the workshop order.
const coats=[
  [.32,.106,.066,.26],[.268,.18,.48,.29],[.266,.855,0,.24],
  [.73,.02,.28,.59],[.202,.061,.61,.15],[.844,.013,.126,.73]
];
const steel=[.274,.842,0,.22], trim=[.271,.776,0,.227], rubber=[.77,.035,.01,.55];
const lens=[.182,.096,.52,.11], ceramic=coats[0];
export function gauntletSurface(item,palette,sample) {
  return gauntletTints.map((key,i)=>{
    const shell=coats[item.finish]||ceramic;
    const gem=key==='fire'||key==='core', meter=i>=15;
    const finish=key==='bright'||key==='brass'?trim:key==='coal'?steel:
      key==='glass'||gem||meter?lens:key==='ink'||key==='shade'?rubber:shell;
    const [rough,metal,thin,grain]=finish;
    const warning=sample.dry&&(key==='fire'||meter);
    const lit=!meter || sample.dry || sample.level*5>=i-14;
    const colour=warning?[1,.225,.084]:lit?palette[i]:[.052,.128,.162];
    const emission=!lit?0:warning?.77:key==='core'?1.45:key==='fire'?.86*sample.charge+.71*sample.hot:
      meter?1.19:key==='wire'?.32*sample.charge:key==='light'?.27:0;
    return {key,colour,linear:colour.map(c=>c*c),rough,metal,thin,grain,emission};
  });
}

// Coordinates follow each articulated part. Project on the two local axes
// least aligned with the face normal so that the pattern survives rotation.
export function materialAxes(view) {
  const values=[];
  for(const q of view.axes) {
    const axes=[];
    for(const i of [0,1,2]) {
      const d=q[i]*q[i]+q[i+4]*q[i+4]+q[i+8]*q[i+8];
      axes.push([q[i]/(d||1),q[i+4]/(d||1),q[i+8]/(d||1)]);
    }
    values.push(axes);
  }
  return values;
}

// Keep the return value in screen space, +Y up, +Z towards the operator.
export function enamel(map,view,axes,group,id,finish,x,y,z,n) {
  const q=view.axes[group], basis=axes[group], dx=x-q[3],dy=y-q[7],dz=z-q[11];
  const nx=view.normals[3*id],ny=view.normals[3*id+1],nz=view.normals[3*id+2];
  const a=Math.abs(nx*q[0]+ny*q[4]+nz*q[8]);
  const b=Math.abs(nx*q[1]+ny*q[5]+nz*q[9]);
  const c=Math.abs(nx*q[2]+ny*q[6]+nz*q[10]);
  const left=basis[a>b&&a>c?1:0], up=basis[c>=a&&c>=b?1:2];
  const u=Math.floor((left[0]*dx+left[1]*dy+left[2]*dz)*16)&127;
  const v=Math.floor((up[0]*dx+up[1]*dy+up[2]*dz)*16)&127;
  const j=(v*128+u)*4, grain=finish.grain*.64;
  const h=(map[j]-127.5)/127.5*grain,r=(map[j+1]-127.5)/127.5*grain;
  const sx=left[0]*h+up[0]*r, sy=left[1]*h+up[1]*r, sz=left[2]*h+up[2]*r;
  const factor=1-(nx*sx+ny*sy+nz*sz);
  const px=nx*factor+sx, py=ny*factor+sy, pz=nz*factor+sz;
  const inv=1/Math.sqrt(px*px+py*py+pz*pz);
  n[0]=px*inv;n[1]=py*inv;n[2]=pz*inv;
  n[3]=map[j+2]/255;
  n[4]=map[j+3]/255;
}

function cover(z,i,distance,depth) {
  const diff=z[i]?distance-1/z[i]-depth:0;
  return diff>.28?Math.min(1,diff*.69)*Math.max(0,1-diff/10):0;
}
export function localOcclusion(view,k,depth) {
  const {width:w,scale,z,cam}=view;
  const r=3*scale, d=cam.distance;
  const a=cover(z,k-r,d,depth)+cover(z,k+r,d,depth)+cover(z,k-r*w,d,depth)+cover(z,k+r*w,d,depth);
  const b=2*r;
  const c=cover(z,k-b-b*w,d,depth)+cover(z,k+b-b*w,d,depth)+cover(z,k-b+b*w,d,depth)+cover(z,k+b+b*w,d,depth);
  return Math.max(.43,1-.131*a-.084*c);
}
