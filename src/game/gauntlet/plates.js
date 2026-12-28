// Separable tents at two radii. Small brass filaments illuminate the
// plating. Light outside the silhouette is a separate transparent layer.
function filters(a,b,w,h,r,vertical) {
  const count=vertical?w:h, length=vertical?h:w, step=vertical?w:1;
  for(let n=0;n<count;n++){
    const start=vertical?n:n*w;
    let sum=0;
    for(let i=0;i<r;i++)sum+=a[start+i*step];
    for(let i=0;i<length;i++){
      if(i+r<length)sum+=a[start+(i+r)*step];
      if(i-r>0)sum-=a[start+(i-r-1)*step];
      b[start+i*step]=sum/(2*r+1);
    }
  }
}

export function glowPlate(view,pixels,energy,fire){
  if(!energy)return;
  const {width:w,height:h,scale}=view;
  const tmp=new Float32Array(w*h), shine=new Float32Array(w*h);
  filters(energy,tmp,w,h,3*scale,false);
  filters(tmp,shine,w,h,3*scale,true);
  filters(shine,tmp,w,h,5*scale,false);
  filters(tmp,energy,w,h,5*scale,true);
  const c=fire.map(x=>64+x*191);
  for(let i=0;i<energy.length;i++){
    const power=shine[i]*.68+energy[i]*1.18, j=i*4;
    if(power<.008)continue;
    if(pixels[j+3]===0){
      pixels[j]=c[0];pixels[j+1]=c[1];pixels[j+2]=c[2];
      pixels[j+3]=Math.min(153,power*198);
    }else{
      const k=Math.min(1,power*.85);
      for(let m=0;m<3;m++)pixels[j+m]+=c[m]*k*(1-pixels[j+m]/255);
    }
  }
}

export const gauntletLayers=['sleeve','hand','trim','tool','pulse','loader','insignia','halo'];
const haloId=gauntletLayers.indexOf('halo')+1;

// Resolve in premultiplied space. A contour sample belongs to the nearest
// opaque part. Composite the seven exported plates in any order to recover
// the exact finished sprite, including subpixel edges and bloom.
export function resolveGauntlet(view,src,aa,ownership=false){
  const {width:w,height:h,face,partId,model,z}=view;
  const width=w/aa,height=h/aa;
  const owner=ownership?new Uint8Array(width*height):null;
  const layer=model.parts.map(p=>1+gauntletLayers.indexOf(p.layer));
  const pixels=aa===1?src:new Uint8ClampedArray(width*height*4);
  if(aa===1) {
    if(owner)for(let i=0;i<face.length;i++) {
      if(src[i*4+3])owner[i]=face[i]<0?haloId:layer[partId[face[i]]];
    }
    return {width,height,pixels,owner};
  }
  for(let y=0;y<height;y++)for(let x=0;x<width;x++) {
    let a=0, b=0, c=0, weight=0, closest=0, part=haloId;
    const i=y*width+x;
    for(let dy=0;dy<aa;dy++)for(let dx=0;dx<aa;dx++){
      const k=(y*aa+dy)*w+x*aa+dx, j=k*4;
      const alpha=src[j+3];
      if(!alpha)continue;
      if(owner&&face[k]>=0&&z[k]>closest){closest=z[k];part=layer[partId[face[k]]];}
      a+=src[j]*alpha;b+=src[j+1]*alpha;c+=src[j+2]*alpha;
      weight+=alpha;
    }
    if(!weight)continue;
    pixels[i*4+3]=weight/(aa*aa);
    if(!pixels[i*4+3])continue;
    pixels[i*4]=a/weight;pixels[i*4+1]=b/weight;pixels[i*4+2]=c/weight;
    if(owner)owner[i]=part;
  }
  return {width,height,pixels,owner};
}

export function gauntletLayer(plate,name){
  const index=gauntletLayers.indexOf(name)+1;
  if(!index||!plate.owner)return null;
  const {owner,width,height}=plate, data=new Uint32Array(plate.pixels.buffer,plate.pixels.byteOffset,width*height);
  const result=new Uint32Array(data.length);
  for(let i=0;i<owner.length;i++)if(owner[i]===index)result[i]=data[i];
  return {width,height,pixels:new Uint8ClampedArray(result.buffer)};
}

// Coverage filtering across two bevels shortens a normal. Normalize the
// resolved vector, including partially covered contour pixels.
export function normalizePlate(plate) {
  const {pixels:p}=plate;
  for(let i=0;i<p.length;i+=4){
    if(!p[i+3])continue;
    const x=p[i]-127.5,y=p[i+1]-127.5,z=p[i+2]-127.5;
    const f=127.5/Math.sqrt(x*x+y*y+z*z);
    p[i]=127.5+x*f;p[i+1]=127.5+y*f;p[i+2]=127.5+z*f;
  }
}
