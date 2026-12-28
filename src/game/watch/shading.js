import { AIR,BLOOM,REFLECTION,RELIEF } from '../sceneOptics.js';
import { watchShadow,watchGlow } from './lighting.js';
import { surface } from './mesh.js';
import { saturate,tau } from './view.js';

export function backdropData(backdrop){
  if(!backdrop||backdrop.data)return backdrop;
  return backdrop.getContext('2d').getImageData(0,0,backdrop.width,backdrop.height);
}

const distance=n=>Math.abs(n-Math.round(n));

// A single lighting pass after visibility. The software renderer never has
// to shade fragments that were covered by a nearer house or handrail.
export function shadeWatch(buffer,view,light,textures,options,spans=null){
  const {w,h,depth,tags,diffuse,color,rgba}=buffer;
  const {eye,up,right,forward,focus,halfW,halfH}=view;
  const {haze,sky,night,sun,light:tint}=light;
  const {mask=0,index=0,finish=false,seconds=0}=options;
  const {detail,backdrop,shadow,zone,mirror}=textures;
  const relief=Boolean(mask&RELIEF&&detail),bloom=Boolean(mask&BLOOM),air=Boolean(mask&AIR);
  const fog=options.cutout?0:air?.0175:.011;
  const skyR=sky[0]*255,skyG=sky[1]*255,skyB=sky[2]*255;
  const hR=haze[0]*255,hG=haze[1]*255,hB=haze[2]*255;
  const lr=.17+tint[0]*.91,lg=.181+tint[1]*.889,lb=.22+tint[2]*.86;
  let p=0;
  for(let j=0;j<h;j++){
    const u=(halfH-j-.5)/focus;
    const rx=forward[0]+up[0]*u,ry=forward[1]+up[1]*u,rz=forward[2]+up[2]*u;
    const start=spans?spans[2*j]:0,end=spans?spans[2*j+1]:w;
    p=j*w+start;
    for(let i=start;i<end;i++,p++){
      const v=(i+.5-halfW)/focus,x=rx+v*right[0],z=rz+v*right[2],k=p*4;
      const inv=depth[p],tag=tags[p];
      let r,g,b;
      if(!inv){
        if(options.cutout){rgba[k+3]=0;continue;}
        const dist=Math.sqrt(1+u*u+v*v);
        const y=ry/dist,t=saturate(y*1.73+.06);
        const disc=Math.max(0,(x*sun[0]+ry*sun[1]+z*sun[2])/dist);
        const glow=disc>.9987?1:air?Math.pow(disc,23)*.32+Math.pow(disc,430)*.54:0;
        r=hR+(skyR-hR)*t+glow*(242-126*night);
        g=hG+(skyG-hG)*t+glow*(198-37*night);
        b=hB+(skyB-hB)*t+glow*(138+82*night);
        if(backdrop&&y>=-.005&&y<.598){
          const a=Math.atan2(x,-z)/tau+.5;
          const by=Math.floor((.99-y*1.654)*backdrop.height);
          const bx=Math.floor(a*backdrop.width)%backdrop.width;
          const j=(by*backdrop.width+bx)*4,l=(backdrop.data[j+3]||0)*.0035;
          r+=l*(backdrop.data[j]*(1-night*.52)-r);
          g+=l*(backdrop.data[j+1]*(1-night*.46)-g);
          b+=l*(backdrop.data[j+2]*(1-night*.25)-b);
        }
      }else{
        const d=1/inv;
        const wx=eye[0]+x*d,wz=eye[2]+z*d,wy=eye[1]+ry*d;
        let lightness=diffuse[p],lamp=0,warm=0,cold=0;
        let reflection=0,pr=hR,pg=hG,pb=hB;
        r=color[k];g=color[k+1];b=color[k+2];
        if(relief&&shadow&&d<74&&tag!==surface.water)lightness*=watchShadow(shadow,wx,wy,wz,buffer.normals?.[p]);
        if(zone&&d<72){
          const a=Math.round(zone.off+wx*zone.scale),b=Math.round(zone.off+wz*zone.scale);
          if(a>=0&&b>=0&&a<zone.size&&b<zone.size){
            const q=(a+b*zone.size)*4,f=zone.field;
            const falloff=(.22+night*.97)*saturate((10-wy)*.38);
            warm=f[q+1]/255*falloff;cold=f[q+2]/255*falloff;
            if(relief&&wy<=f[q+3]/8-7.844)lightness*=f[q]/255;
          }
        }
        if(tag===surface.paving||tag===surface.planks||tag===surface.wall){
          const wood=tag===surface.planks,wall=tag===surface.wall;
          const y=wall?wy:wz;
          const course=wall?y*1.53:wood?y*3.5:y*1.5;
          const lane=(wall?wx+wz:wx)*(wood?.38:.844)+((Math.floor(course)&1)*.5);
          const groove=Math.min(distance(course),distance(lane));
          const f=saturate(1-d/28),block=Math.floor(lane)*71+Math.floor(course)*97;
          lightness*=1+f*((groove<.022?-.37:groove<.055?.087:0)+((block&7)-3)*.016);
          if(relief){
            const q=(((Math.floor((wall?wx+wz:wx)*37))&127)+((Math.floor(y*37)&127)<<7))*4;
            const map=detail.tile;
            lightness*=.668+.326*map[q+2]/255+(map[q+3]-127)*.00057;
            lightness+=(map[q]-128)*.00047*sun[0]+(map[q+1]-128)*.00047*sun[2];
          }
        }else if(tag===surface.facade){
          lamp=color[k+3]/255*(.22+.9*night);
        }else if(tag===surface.brass||tag===surface.solid){
          const metal=tag===surface.brass;
          if(metal)lightness+=.085+Math.max(0,diffuse[p]-.895)*2.7;
          if(relief&&d<20&&buffer.normals&&(metal||shadow?.extent<64)){
            const packed=buffer.normals[p],nx=((packed&1023)-511)/511;
            const ny=((packed>>10&1023)-511)/511,nz=((packed>>20)-511)/511;
            const q=4*((Math.floor((wx+wz)*(metal?203:106))&127)+(Math.floor((Math.abs(ny)>.73?wz:wy)*(metal?942:106))&127)*128);
            const field=detail.tile,rough=Math.min(.47,Math.max(.115,.24+(field[q+3]/255-.5)*.329));
            const bevel=(field[q+1]-127.5)*.00038;
            const facing=2*(nx*x+ny*ry+nz*z),coating=(metal?1:.26)*saturate((20-d)/15);
            const high=(ry-facing*ny+bevel)/Math.sqrt(1+u*u+v*v);
            const slot=Math.abs(high+.174*(x-facing*nx)-.453);
            const sky=saturate((high+.48)/1.11),shine=saturate((rough+.083-slot)/(rough+.053));
            lightness*=1+coating*((field[q+3]-127.5)*.00036-.112-(255-field[q+2])*.00073);
            const amount=coating*(shine*shine*(3-2*shine)*(.308-.292*rough)+sky*.127);
            r+=amount*(119+.52*r);g+=amount*(135+.43*g);b+=amount*(157+.35*b);
          }
        }else if(tag===surface.lamp)lamp=.95;
        else if(tag>=surface.signal){
          const slot=tag>=surface.marker?tag-surface.marker:tag-surface.signal;
          const done=finish||slot<index,active=slot===index&&!done;
          if(done){r=71;g=255;b=199;}
          else if(active){r=255;g=203;b=83;}
          else{r=117;g=162;b=209;}
          lamp=done?.88:active?1:.22;
        }else if(tag===surface.water){
          const u=Math.floor(wx*16.128+seconds*1.79)&127;
          const v=Math.floor(wz*16.128+seconds*.77)&127;
          const q=(u+v*128)*4;
          const waveX=detail?(detail.tile[q]-128)/255:0;
          const waveZ=detail?(detail.tile[q+1]-128)/255:0;
          if(air){
            const sx=wx+.98*waveX,sz=wz+.98*waveZ;
            const lens=Math.sin(3.1*sx+.69*seconds)+.7*Math.sin(3.1*sz-.8*seconds)+.84*Math.sin(2*(sx+sz)+.47*seconds);
            const c=1-saturate(Math.abs(lens)/.32),glint=45*c*c*(3-2*c);
            r+=glint*.52;g+=glint;b+=glint*.97;
          }
          if(mask&REFLECTION){
            // Reflect the incident radiance after lighting the water. A
            // lamp in the mirror has already been shaded once.
            const cosine=saturate(Math.abs(ry+.118*(waveX*x+waveZ*z))/Math.sqrt(x*x+ry*ry+z*z));
            reflection=.188+.77*(1-cosine)**5;
            if(mirror){
              const {w:mw,h:mh,rgba:m}=mirror;
              const fx=Math.max(0,Math.min(mw-1,((i+.5)/w+.027*waveX)*mw-.5));
              const fy=Math.max(0,Math.min(mh-1,(1-(j+.5)/h+.046*waveZ)*mh-.5));
              const px=Math.floor(fx),py=Math.floor(fy),tx=fx-px,ty=fy-py;
              const k0=(py*mw+px)*4,k1=k0+(px+1<mw?4:0),dy=py+1<mh?mw*4:0;
              const c0=(1-tx)*(1-ty),c1=tx*(1-ty),c2=(1-tx)*ty,c3=tx*ty;
              pr=m[k0]*c0+m[k1]*c1+m[k0+dy]*c2+m[k1+dy]*c3;
              pg=m[k0+1]*c0+m[k1+1]*c1+m[k0+dy+1]*c2+m[k1+dy+1]*c3;
              pb=m[k0+2]*c0+m[k1+2]*c1+m[k0+dy+2]*c2+m[k1+dy+2]*c3;
            }
          }
        }
        const t=saturate((d-4)*fog),blend=t*t*(2-t)*.84;
        const strength=lightness*(1-.41*lamp);
        lamp*=bloom?1.09:.9;
        r*=strength*lr+lamp;g*=strength*lg+lamp;b*=strength*lb+lamp;
        if((warm||cold)&&zone){
          r+=(zone.amber[0]*warm+zone.mint[0]*cold)*(55+r*.33);
          g+=(zone.amber[1]*warm+zone.mint[1]*cold)*(55+g*.33);
          b+=(zone.amber[2]*warm+zone.mint[2]*cold)*(55+b*.33);
        }
        if(reflection){
          r+=(pr-r)*reflection;g+=(pg-g)*reflection;b+=(pb-b)*reflection;
        }
        r+=(hR-r)*blend;g+=(hG-g)*blend;b+=(hB-b)*blend;
      }
      rgba[k]=r;rgba[k+1]=g;rgba[k+2]=b;rgba[k+3]=255;
    }
  }
  if(zone&&bloom)watchGlow(buffer,view,zone,light);
  return rgba;
}
