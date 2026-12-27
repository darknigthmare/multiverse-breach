import {districtHorizon} from '../architecturalHorizons.js';
import {courtGlass} from '../mosaicCourtGlass.js';
import {kartTopography} from './kartTopography.js';
import {colorRgba} from './kart3DMath.js';

// Eight inset squares. The lower half of the same texture carries normal XY,
// occlusion and light. UVs are attached to the building, never to the camera.
export const panelSlots=['tour','boutique','hangar','horloge','pilier','fanion','colonne','frise'];
export const facadeWidth=1024,facadeHeight=512;
const mix=(a,b,q)=>{
  const left=colorRgba(a),right=colorRgba(b);
  return '#'+left.slice(0,3).map((v,i)=>Math.round((v+(right[i]-v)*q)*255).toString(16).padStart(2,'0')).join('');
};

function palette(track){
  const scene=districtHorizon(track.universe);
  const plan=kartTopography(track);
  if(!scene||!plan)return null;
  const {frame,stone,tip,theme,seed}=plan;
  const [ink,sky,haze,mint,amber,deep]=scene.palette;
  const workshop=['industrial','laboratory','clockwork'].includes(theme);
  const steel=['orbital','nexus','city','stage'].includes(theme);
  const grove=['forest','castle','snow','voxel'].includes(theme);
  const port=plan.coastal;
  const wall=mix(frame,haze,grove?.24:.19);
  const base=mix(stone,deep,.54);
  return {midnight:scene.key==='station',seed,steel,workshop,port,grove,theme,panes:courtGlass(track.universe),
    base,wall,shade:mix(base,wall,.4),ink:mix(ink,'#050e20',.62),sun:mix(amber,'#fff2bf',.4),
    trim:mix(frame,amber,.51),glass:mix(sky,mint,.32),mint,rim:mix(tip,haze,.49),
    flag:mix(track.environment.accent,mint,.12),paper:mix(haze,'#fffae5',.69)};
}

function paintTile(c,k,p){
  const {panes,ink,base,shade,wall,trim,mint,paper,sun,glass,rim,flag,steel,port,workshop,grove}=p;
  let seed=p.seed+k*911;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const gradient=(a,b,start=0,end=256)=>{
    const g=c.createLinearGradient(0,start,0,end);
    g.addColorStop(0,a);g.addColorStop(1,b);return g;
  };
  const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  function path(color,width,points){
    c.beginPath();
    for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
    else{c.closePath();c.fillStyle=color;c.fill();}
  }
  const line=(color,width,...points)=>path(color,width,points);
  const poly=(color,...points)=>path(color,0,points);
  function circle(color,x,y,r,w){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke();}
    else{c.fillStyle=color;c.fill();}
  }
  function crest(x,y,scale){
    const len=4.5*scale;
    rect(ink,x-len-4,y-len-4,2*len+8,2*len+8);
    for(let j=0;j<9;j++)for(let i=0;i<9;i++){
      const on=panes[j]&(1<<(8-i)),u=x-len+i*scale,v=y-len+j*scale;
      rect(on?i+j<7?paper:mint:base,u,v,scale-.65,scale-.65);
      if(on&&scale>8)poly('#ffffff4a',u,v,u+scale-1,v,u,v+scale-1);
    }
  }
  const sill=(x,y,w)=>{
    rect(ink,x,y,w,7);rect(trim,x-1,y-2,w+2,5);rect(paper,x+2,y-2,w-4,1.3);
  };
  function opening(x,y,w,h,glow,arch=false){
    c.save();
    c.translate(x,y);
    rect(shade,-4,-1,w+9,h+8);
    rect(trim,-2,-2,w+4,h+4);
    rect(ink,0,0,w,h);
    const top=glow?sun:glass;
    const bottom=glow?trim:base;
    if(arch){
      c.beginPath();c.moveTo(4,h-4);c.lineTo(4,14);c.quadraticCurveTo(w/2,-7,w-4,14);c.lineTo(w-4,h-4);c.clip();
    }else{
      c.beginPath();c.rect(4,4,w-8,h-8);c.clip();
    }
    rect(gradient(top,bottom,2,h),1,2,w-1,h);
    poly('#fffcdf44',-1,h,w*.66,-1,w+2,-1,w*.12,h);
    if(steel)rect(mint,3,h-9,w*.65,2.4);
    else{
      rect(ink,w*.5-1.6,1,3.2,h-1);
      rect(ink,2,h*.33,w-4,3);
      rect('#ffffff33',w*.5+1,2,1.2,h-4);
    }
    c.restore();
  }

  // Local mortar, panelling or riveted metal is visible between the openings.
  rect(gradient(wall,shade),0,0,256,256);
  const nx=grove?14:steel?4:6,ny=grove?1:workshop?5:steel?4:12;
  for(let j=0;j<ny;j++)for(let i=-1;i<=nx;i++){
    const w=256/nx,h=256/ny;
    const x=(i+(ny===12&&j%2?.5:0))*w,y=j*h;
    rect(ink+'54',x,y,w-1,h-1);
    rect(gradient(mix(wall,rim,rand()*.1),mix(wall,shade,.13+rand()*.26),y,y+h),x+1,y+1,w-2,h-2);
    rect(paper+'30',x+2,y+2,w-6,1);
    if(workshop||steel)circle(ink,x+5,y+5,1.45);
  }
  rect(gradient('#0d102677','#0d102600',0,42),0,0,256,42);
  rect(gradient('#050e2000','#050e20bc',166,256),0,166,256,90);

  if(k===0){
    const rows=port?3:steel?6:4,cols=port?3:grove?4:5;
    for(let j=0;j<rows;j++){
      const step=215/rows,gap=214/cols;
      const y=20+j*step;
      for(let i=0;i<cols;i++){
        const x=27+i*gap;
        if(port){
          circle(ink,x+31,y+28,28);circle(trim,x+31,y+28,22,6);
          circle(rand()>.36?sun:glass,x+31,y+28,15);
          line(ink,3,x+16,y+28,x+46,y+28);
        }else opening(x,y,gap-11,step-13,rand()>.51,!steel&&!workshop);
      }
      sill(16,y+step-8,224);
    }
    for(const d of [5,232]){
      rect(base,d,0,19,256);rect(trim,d+4,0,8,256);rect(rim,d+4,0,2,244);
      for(let j=0;j<4;j++)rect(ink,d,14+j*65,19,4);
    }
  }else if(k===1){
    for(let j=0;j<3;j++){
      opening(27+j*76,15,51,63,j!==1,!steel);
      sill(24+j*76,80,57);
    }
    rect(ink,12,105,232,138);
    for(const x of [22,168])opening(x,142,66,74,true);
    rect(trim,94,126,69,128);rect(ink,99,128,59,124);
    rect(wall,103,134,51,118);
    crest(128,173,4.1);circle(sun,143,221,4);
    if(steel||workshop){
      rect(trim,9,91,238,38);rect(ink,12,94,232,30);
      for(let i=0;i<7;i++)line(i===3?sun:mint,6,42+i*26,115,53+i*26,102);
    }else{
      for(let i=0;i<11;i++){
        const x=7+i*22;
        poly(i%2?paper:flag,x+5,96,x+27,96,x+22,133,x,133);
        rect(i%2?trim:base,x,133,22,i%2?6:10);
      }
    }
    for(const x of [8,242]){
      rect(ink,x,16,6,239);rect(sun,x-2,149,10,24);rect(paper,x,149,2.4,22);
    }
  }else if(k===2){
    rect(ink,10,18,236,237);
    for(let j=0;j<12;j++){
      rect(gradient(wall,shade,58+j*16,70+j*16),25,58+j*16,206,14);
      rect(rim,29,59+j*16,198,1);
    }
    rect(ink,26,27,204,24);
    for(let i=0;i<6;i++)rect(i%3?glass:mint,32+i*33,29,27,17);
    for(const x of [17,224]){
      rect(trim,x,16,15,239);
      for(let j=0;j<8;j++)poly(ink,x,56+j*24,x+15,44+j*24,x+15,57+j*24,x,69+j*24);
    }
    crest(128,144,9);
    for(const x of [59,197]){
      circle(base,x,140,17);circle(mint,x,140,10);circle(paper,x-2,137,4);
    }
  }else if(k===3){
    for(const [color,r] of [[base,121],[trim,113],[ink,105],[sun,99],[ink,95]])circle(color,128,128,r);
    for(let j=0;j<60;j++){
      c.save();c.translate(128,128);c.rotate(j*Math.PI/30);
      rect(j%5?rim:sun,j%5?-1.5:-3,74+(j%5?9:0),j%5?3:6,j%5?8:17);
      c.restore();
    }
    circle(trim,128,128,61,3);
    const hand=(angle,r,c1)=>{
      c.save();c.translate(128,128);c.rotate(angle);
      poly(c1,-6,16,-7,-r+16,0,-r,7,-r+16,6,16);c.restore();
    };
    if(p.midnight){
      hand(0,89,paper);hand(0,61,mint);
    }else{
      hand((p.seed%12)*Math.PI/6,61,mint);
      hand(.16+rand()*5.6,89,paper);
    }
    circle(sun,128,128,12);circle(ink,128,128,6);
  }else if(k===4){
    for(const x of [18,202]){
      rect(shade,x-9,0,55,256);
      rect(trim,x,0,36,256);rect(rim,x+3,0,6,256);
      for(let j=0;j<7;j++){
        rect(base,x-8,20+j*34,54,5);
        circle(sun,x+18,10+j*34,4);
      }
    }
    for(let j=0;j<5;j++){
      rect(base,70,j*50+4,116,43);
      for(let i=0;i<4;i++)rect(j===2?mint:wall,81,12+j*50+i*9,94,5);
    }
  }else if(k===5){
    rect(gradient(flag,base),0,0,256,256);
    for(let i=0;i<14;i++){
      const x=i*20-12;
      poly(i%2?'#ffffff14':'#10122c18',x,0,x+20,0,x+34,256,x+9,256);
    }
    for(const d of [14,235]){
      rect(sun,d,0,7,256);
      rect(paper,d+2,0,2,256);
    }
    poly(trim,26,4,230,4,230,159,128,220,26,159);
    poly(base,34,8,222,8,222,151,128,210,34,151);
    crest(128,96,16);
    for(const y of [236,248])line(sun,4,16,y-45,128,y,240,y-45);
  }else if(k===6){
    rect(base,0,0,256,256);rect(wall,24,0,207,256);
    for(const x of [18,214]){
      rect(ink,x,0,24,256);rect(mint,x+5,0,6,256);
    }
    for(let y=0;y<240;y+=41){
      rect(shade,51,y+4,154,38);
      rect(ink,53,y+6,150,30);
      for(let i=0;i<3;i++)poly(i===1?paper:trim,65+i*42,y+13,104+i*42,y+13,90+i*42,y+26,51+i*42,y+26);
    }
  }else{
    rect(gradient(base,ink),0,0,256,256);
    for(const y of [19,222]){
      rect(trim,0,y,256,13);
      rect(paper,0,y+1,256,2);
    }
    for(const d of [-1,1]){
      c.save();c.translate(128,128);c.scale(d,1);
      for(let i=0;i<4;i++){
        const x=75+i*14;
        line(i%2?mint:sun,5,x,-70,x+9,0,x,70);
      }
      c.restore();
    }
    crest(128,128,14);
  }
  for(const x of [0,252])rect(ink,x,0,4,256);
  for(const y of [0,252])rect(ink,0,y,256,4);
}

export function paintFrontageAtlas(ctx,track){
  const colors=palette(track);
  if(!colors)return false;
  for(let i=0;i<panelSlots.length;i++){
    ctx.save();ctx.translate((i%4)*256,(i>>2)*256);
    ctx.beginPath();ctx.rect(0,0,256,256);ctx.clip();
    paintTile(ctx,i,colors);
    ctx.restore();
  }
  return true;
}

// The opaque albedo occupies rows 0…511. Store the remaining four channels
// as raw bytes for WebGL. Canvas would premultiply XY with the light mask.
export function frontageMaps(albedo){
  const w=facadeWidth,n=w*facadeHeight;
  const data=new Uint8Array(n*8),height=new Uint8Array(n);
  data.set(albedo);
  for(let p=0,k=0;p<n;p++,k+=4){
    const l=(54*albedo[k]+183*albedo[k+1]+19*albedo[k+2])>>8;
    height[p]=Math.min(186,l);
  }
  for(let p=0,k=n*4;p<n;p++,k+=4){
    const x=p&255,y=(p>>10)&255;
    const a=height[x?p-1:p],b=height[x<255?p+1:p],c=height[y?p-w:p],d=height[y<255?p+w:p];
    const nx=(a-b)*.008,ny=(c-d)*.008,inv=127/Math.sqrt(1+nx*nx+ny*ny);
    data[k]=Math.round(128+nx*inv);
    data[k+1]=Math.round(128+ny*inv);
    const cavity=Math.max(0,(a+b+c+d)*.25-height[p]);
    data[k+2]=Math.max(108,255-Math.round(1.38*cavity+(186-height[p])*.26));
    const i=p*4;
    const lamp=(albedo[i]*.39+albedo[i+1]*.61)-168;
    data[k+3]=Math.min(255,Math.max(0,lamp*3));
  }
  return data;
}

// Two MiB per track. Limit residency even when the catalogue is kept alive.
const atlases=new Map();
export function frontageAtlas(track,doc=globalThis.document){
  const cached=atlases.get(track);
  if(cached){
    atlases.delete(track);
    atlases.set(track,cached);
    return cached;
  }
  if(!track.universe||!doc?.createElement)return null;
  const canvas=doc.createElement('canvas');
  canvas.width=facadeWidth;canvas.height=facadeHeight;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  if(!c?.getImageData||!paintFrontageAtlas(c,track))return null;
  const sheet=c.getImageData(0,0,canvas.width,canvas.height);
  atlases.set(track,sheet);
  if(atlases.size>4)atlases.delete(atlases.keys().next().value);
  return sheet;
}
