import { surface } from '../../src/game/watch/mesh.js';
import { saturate } from '../../src/game/watch/view.js';
import { materialTile } from '../../src/game/sceneOptics.js';

// Directed horizon samples over a short distance. Subtract the slope of
// the actual front plane, so an uninterrupted sloping panel does not cast
// a contact shadow onto itself. Samples on a distant plane have no weight.
function contact(depth,offsets,id,d,nx,ny,nz){
  let sum=0;
  for(let k=0;k<offsets.length;k+=4){
    const inv=depth[id+offsets[k]];
    if(!inv)continue;
    const h=(d-1/inv)*offsets[k+3];
    if(h<=-1||h>=6)continue;
    const delta=nx*offsets[k+1]+ny*offsets[k+2]+nz*h;
    if(delta>.103)sum+=Math.min(.95,(delta-.103)/Math.sqrt(1+h*h))*(1-saturate(h*.16667));
  }
  return 1-Math.min(.62,sum*.082);
}

function hemisphere(size,scale){
  const offsets=[];
  for(const [span,count] of [[.021,4],[.064,8],[.138,4]]){
    for(let i=0;i<count;i++){
      const angle=Math.PI*2*(i+(span>.1?.5:0))/count;
      const a=Math.round(scale*span*Math.cos(angle)),b=Math.round(scale*span*Math.sin(angle));
      const d=Math.hypot(a,b)||1;
      offsets.push(a-b*size,a/d,b/d,scale/d);
    }
  }
  return offsets;
}

// Compare each tap against the projected plane of its actual receiver.
// A fixed offset alone leaves bands on the steep legs of the telescope.
// Fractional tent weights avoid jumps when a hand moves across a seam.
function softShadow(map,x,y,z,nx,ny,nz){
  const cosine=ny+map.sx*nx+map.sz*nz;
  if(cosine<=.029)return 1;
  const u=map.off+(x-y*map.sx)*map.scale,v=map.off+(z-y*map.sz)*map.scale;
  const a=Math.floor(u),b=Math.floor(v),t=1/(map.scale*cosine);
  if(a<1||b<1||a+2>=map.size||b+2>=map.size)return 1;
  let lit=0;
  for(let j=b-1;j<=b+2;j++){
    const weight=2-Math.abs(j-v);
    let at=j*map.size+a-1;
    const h=y+map.bias-(j-v)*nz*t;
    for(let i=a-1;i<=a+2;i++,at++){
      if(map.data[at]<=h-(i-u)*nx*t)lit+=weight*(2-Math.abs(i-u));
    }
  }
  return lit/16;
}

const film=raw=>{
  const x=raw*.717;
  return 255*Math.sqrt(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14));
};

// The source is in metres. Work in linear light and preserve the original
// sRGB colours on the albedo plate. Only the beauty plate receives the
// workshop light, skylight glints, edge reflection and filmic curve.
export function craftEnamel(buffer,view,light,model,shadow,maps){
  const {w,h,depth,tags,face,color,lit,albedo,normal,distance,orm,emission,shadow:shade}=buffer;
  const {vertices:v}=model;
  const {eye,focus,right,forward,up}=view;
  const [sx,sy,sz]=light.sun,[lr,lg,lb]=light.light;
  const scale=focus/53,samples=hemisphere(w,scale),tile=materialTile().tile;
  for(let y=0,id=0;y<h;y++){
    const dy=(h*.5-y-.5)/focus;
    const dx0=forward[0]+up[0]*dy,dy0=forward[1]+up[1]*dy,dz0=forward[2]+up[2]*dy;
    for(let x=0;x<w;x++,id++){
      if(!depth[id])continue;
      const dx=(x+.5-w*.5)/focus,rx=dx0+dx*right[0],ry=dy0,rz=dz0+dx*right[2];
      const d=1/depth[id],a=eye[0]+rx*d,b=eye[1]+ry*d,c=eye[2]+rz*d;
      const o=face[id]*30,k=4*id,tag=tags[id];
      let nx=v[o+3],ny=v[o+4],nz=v[o+5];
      // Thin leaves and the insides of brass hoops are drawn two-sided.
      if(rx*nx+ry*ny+rz*nz>0){nx=-nx;ny=-ny;nz=-nz;}
      const visibility=softShadow(shadow,a,b,c,nx,ny,nz);
      const flat=Math.abs(ny)>.654,left=!flat&&Math.abs(nx)>.69;
      const u=Math.floor((left?c:a)*156)&127,t=Math.floor((flat?c:b)*156)&127;
      const q=4*(u+t*128);
      const brass=tag===surface.brass,lamp=tag===surface.lamp;
      const moving=o>=model.craft.cuts[3]*10||model.name==='mobile';
      // Sliding pieces are polished. No world-locked grain may crawl
      // along a needle or hand between frames.
      const grain=lamp||moving?0:brass?.034:.079;
      const gx=grain*(tile[q]-127.5)/127.5,gy=grain*(tile[q+1]-127.5)/127.5;
      nx+=left?0:gx;ny+=flat?0:gy;nz+=left?gx:flat?gy:0;
      const l=1/Math.sqrt(nx*nx+ny*ny+nz*nz);
      nx*=l;ny*=l;nz*=l;
      const f=-(nx*forward[0]+ny*forward[1]+nz*forward[2]);
      const r=nx*right[0]+nz*right[2],g=nx*up[0]+ny*up[1]+nz*up[2];
      const cavity=contact(depth,samples,id,d,r,g,f);
      const rough=lamp?.26:(brass?.288:.586)+grain*(tile[q+3]-127.5)/71;
      const metal=brass?.872:lamp?.028:.081;
      const direct=saturate(nx*sx+ny*sy+nz*sz);
      const cosine=saturate(-rx*nx-ry*ny-rz*nz);
      const fresnel=Math.pow(1-cosine,5);
      const reflexY=ry+2*cosine*ny;
      const spot=saturate(2*cosine*direct+rx*sx+ry*sy+rz*sz);
      const rim=.035+.155*fresnel;
      const specular=(.128+metal*.812)*(Math.pow(spot,5+66*(1-rough))*visibility*1.6
        +.78*Math.pow(saturate(1-Math.abs(reflexY-.47)),13)
        +.187*saturate(reflexY+.28))+.17*fresnel;
      const strength=(.397+.153*ny+direct*.701*visibility)*cavity;
      const shine=specular*cavity;
      const red=color[k]/255,green=color[k+1]/255,blue=color[k+2]/255;
      const fill=lamp?1.469:0;
      lit[k]=film(red*red*(strength*lr+fill)+shine*(.88+metal*.27)+rim*.11);
      lit[k+1]=film(green*green*(strength*lg+fill)+shine*(.974-metal*.163)+rim*.174);
      lit[k+2]=film(blue*blue*(strength*lb+fill)+shine*(1.149-metal*.74)+rim*.342);
      if(!maps)continue;
      albedo[k]=color[k];albedo[k+1]=color[k+1];albedo[k+2]=color[k+2];
      normal[k]=(1+r)*127.5;normal[k+1]=(1+g)*127.5;normal[k+2]=(1+f)*127.5;
      orm[k]=cavity*255;orm[k+1]=rough*255;orm[k+2]=metal*255;
      emission[k]=lamp?color[k]:0;emission[k+1]=lamp?color[k+1]:0;emission[k+2]=lamp?color[k+2]:0;
      distance[k]=distance[k+1]=distance[k+2]=(54.5-d)*85;
      shade[k]=shade[k+1]=shade[k+2]=255*visibility;
    }
  }
}
