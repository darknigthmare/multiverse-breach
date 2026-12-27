// The original Ferrymen are inked at a fixed scale. Treat each connected
// patch of enamel as a shallow bevel. The signed lighting uses +Y up, the
// artwork and the alpha channel retain Canvas coordinates, including falls.
export const suitPlates=['base','normal','height','occlusion','roughness','metal','emission','thickness','lit'];
export const suitFinishNames=[
  ['Céramique','Ceramic'],['Nacre','Nacre'],['Métal poli','Polished metal'],
  ['Fibres','Fibre'],['Verre','Glass'],['Tissu','Fabric']
];
// Roughness, metalness, transmitted light, relief, highlight strength.
// Thickness is an image-space estimate. No scene depth buffer is needed.
const response=[
  [.32,.09,.04,1.05,.74], [.25,.17,.48,1.26,.91], [.22,.87,.00,1.14,1],
  [.78,.02,.23,.74,.27], [.16,.04,.57,1.38,1.03], [.84,.00,.12,.58,.21]
];
const lamps={
  day:[-.47,.65,.60,1,.97,.9,1],
  dawn:[.81,.32,.49,1.24,.89,.73,1.01],
  dusk:[-.84,.29,.46,1.26,.68,.43,.95],
  night:[.61,.71,.35,.48,.79,1.36,.87]
};
const unit=x=>Math.min(1,Math.max(0,x));
const lim=(n,k)=>Math.max(0,Math.min(n,k));
const rgb=value=>[1,3,5].map(i=>parseInt(value.slice(i,i+2),16));
function lampFor(value){
  return Object.hasOwn(lamps,value)?lamps[value]:lamps.day;
}
export function suitLight(data=globalThis.document?.documentElement?.dataset){
  const mask=Number(data?.gameEffects);
  if(!Number.isInteger(mask)||mask<1||mask>15||!(mask&1)||data?.gameSuits!=='1')return null;
  return Object.hasOwn(lamps,data?.gameSky)?data.gameSky:'day';
}

// The two chamfer sweeps stop at transparent pixels and the dark ink that
// separates overlapping pieces. They do not sample the next cell of a sheet.
function bevels({width:w,height:h,data:pixels},scale,power){
  const distance=new Float32Array(w*h),height=new Float32Array(w*h);
  const cells=new Int32Array(w*h);
  let count=0;
  const reach=scale*5;
  for(let i=0,p=0;i<distance.length;i++,p+=4){
    if(!pixels[p+3])continue;
    cells[count++]=i;
    const c=pixels[p]*.26+pixels[p+1]*.61+pixels[p+2]*.13;
    distance[i]=pixels[p+3]<102||c<29?0:reach;
    height[i]=pixels[p+3]/255*Math.min(1,Math.max(0,(c-14)/27))*(.26+c*.00115);
  }
  for(let n=0;n<count;n++){
    const i=cells[n];
    if(!distance[i])continue;
    const x=i%w,y=(i/w)|0;
    distance[i]=Math.min(distance[i],x?1+distance[i-1]:1,y?1+distance[i-w]:1,
      x&&y?1.4142+distance[i-w-1]:reach,x+1<w&&y?1.4142+distance[i-w+1]:reach);
  }
  for(let n=count-1;n>=0;n--){
    const i=cells[n];
    if(!distance[i])continue;
    const x=i%w,y=(i/w)|0;
    const d=distance[i]=Math.min(distance[i],x+1<w?1+distance[i+1]:1,y+1<h?1+distance[i+w]:1,
      x+1<w&&y+1<h?1.4142+distance[i+w+1]:reach,x&&y+1<h?1.4142+distance[i+w-1]:reach);
    const t=d/reach;
    height[i]+=(.34*power)*t*(2-t);
  }
  return {distance,height,cells,count};
}

function wireStrength(r,g,b,wire,light){
  const d0=Math.abs(r-wire[0])+Math.abs(g-wire[1])+Math.abs(b-wire[2]);
  const d1=Math.abs(r-light[0])+Math.abs(g-light[1])+Math.abs(b-light[2]);
  return unit(1-Math.min(d0,d1)/72);
}

// A shoulder on the high end of the light contribution only. Keep the
// original dark outlines, colour ramp and luminance of the field badges.
function shoulder(c){
  if(c<212)return c;
  const x=(c-212)/43;
  return 212+43*x/(1+x);
}
export function finishSuit(image,finish,palette,{plate='lit',sky='day',facing=1,scale=1}={}){
  if(!Number.isInteger(finish)||!response[finish]||!suitPlates.includes(plate)||
     !Number.isInteger(scale)||scale<1||scale>4)throw RangeError('Surface settings');
  if(plate==='base')return image;
  const {width:w,height:h,data:dst}=image;
  const [roughness,metal,transmission,power,strength]=response[finish];
  const {distance,height,cells,count}=bevels(image,scale,power);
  const [x0,ly,lz,lr,lg,lb,exposure]=lampFor(sky),lx=facing<0?-x0:x0;
  const hx=lx,hy=ly,hz=1+lz,len=1/Math.sqrt(hx*hx+hy*hy+hz*hz);
  const wire=rgb(palette.wire),light=rgb(palette.light);
  const reach=scale*5;
  const far=3*scale,wide=w-far,tall=h-far;
  for(let n=0;n<count;n++){
    const i=cells[n],p=i*4,x=i%w,y=(i/w)|0;
    const a=dst[p],b=dst[p+1],c=dst[p+2];
    const edge=unit((a*.26+b*.61+c*.13-18)/30);
    let l,r,u,d,left,right,top,bottom;
    if(x>=far&&x<wide&&y>=far&&y<tall){
      l=height[i-scale];r=height[i+scale];u=height[i-scale*w];d=height[i+scale*w];
      left=height[i-far];right=height[i+far];top=height[i-far*w];bottom=height[i+far*w];
    }else{
      l=height[y*w+lim(w-1,x-scale)];r=height[y*w+lim(w-1,x+scale)];
      u=height[lim(h-1,y-scale)*w+x];d=height[lim(h-1,y+scale)*w+x];
      left=height[y*w+lim(w-1,x-far)];right=height[y*w+lim(w-1,x+far)];
      top=height[lim(h-1,y-far)*w+x];bottom=height[lim(h-1,y+far)*w+x];
    }
    const slopeX=(l-r)*1.24+(left-right)*.62,slopeY=(d-u)*1.24+(bottom-top)*.62;
    const nz=1/Math.sqrt(1+slopeX*slopeX+slopeY*slopeY),nx=slopeX*nz,ny=slopeY*nz;
    const bowl=(l+r+u+d)*.17+(left+right+top+bottom)*.08-height[i];
    const ao=1-.56*unit(bowl*1.52);
    const thick=distance[i]/reach;
    const emission=wireStrength(a,b,c,wire,light);
    const polish=unit(roughness+.14*(1-thick)+.35*(1-edge));
    const alloy=metal*edge*(1-emission*.91);
    if(plate==='normal'){
      dst[p]=127.5+127.5*nx;dst[p+1]=127.5+127.5*ny;dst[p+2]=127.5+127.5*nz;
    }else if(plate==='emission'){
      dst[p]=a*emission;dst[p+1]=b*emission;dst[p+2]=c*emission;
    }else if(plate!=='lit'){
      const value=plate==='height'?height[i]:plate==='occlusion'?ao:plate==='roughness'?polish:
        plate==='metal'?alloy:thick;
      dst[p]=dst[p+1]=dst[p+2]=255*value;
    }else{
      if(!edge)continue;
      const ndl=nx*lx+ny*ly+nz*lz;
      const ndh=unit((nx*hx+ny*hy+nz*hz)*len);
      const shine=Math.pow(ndh,8+42*(1-polish));
      const grazing=1-nz,rim=grazing*grazing;
      const lightSide=unit(.62+nx*lx+ny*ly);
      const glint=(shine*(1-polish)*(92+58*alloy)+rim*84*lightSide)*strength;
      const back=transmission*(1-thick)*unit(.4-ndl)*.55;
      const direct=(.72+.56*Math.max(0,ndl))*ao*exposure;
      const glow=emission*(1.27-exposure)*.82;
      const gain=direct+glow+back;
      const weight=edge*(1-emission*.46);
      const red=a*(gain+.36*(lr-1))+glint*lr*(1-alloy*.66+a*alloy*.66/255);
      const green=b*(gain+.36*(lg-1))+glint*lg*(1-alloy*.66+b*alloy*.66/255);
      const blue=c*(gain+.36*(lb-1))+glint*lb*(1-alloy*.66+c*alloy*.66/255);
      dst[p]=a+weight*(shoulder(red)-a);
      dst[p+1]=b+weight*(shoulder(green)-b);
      dst[p+2]=c+weight*(shoulder(blue)-c);
    }
  }
  return image;
}
