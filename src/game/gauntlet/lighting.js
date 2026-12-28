import { BLOOM, RELIEF, REFLECTION, materialTile } from '../sceneOptics.js';
import { lightAt } from './depth.js';
import { materialAxes, enamel, localOcclusion } from './finish.js';

const clamp=x=>Math.max(0,Math.min(x,1));
const bounce=[.37,.77,1.08], sky=[.582,.85,1.23], warm=[1,.596,.276];
const aces=x=>Math.sqrt(clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14)));

export const gauntletPlates=['lit','albedo','normal','height','occlusion','shadow','roughness','metal','emission','transmission'];

// Returns sRGB with unassociated alpha. Shadows are sampled from the
// moving three-dimensional parts, before HUD placement. Diagnostic maps
// are linear bytes with +Y up, except albedo and emission which use sRGB.
export function lightGauntlet(view,surfaces,lamp,mask,plate='lit') {
  const {width:w,cam:zCam,face,z,partId,pigment,sample}=view;
  const {focal,cx,cy,distance}=zCam;
  const pixels=new Uint8ClampedArray(face.length*4);
  const relief=Boolean(mask&RELIEF), reflect=Boolean(mask&REFLECTION);
  const axes=materialAxes(view), tile=relief?materialTile().tile:null;
  const bloom=mask&BLOOM&&plate==='lit'?new Float32Array(face.length):null;
  const n=new Float64Array(5);
  const [lx,ly,lz]=lamp.dir;
  for(let i=0;i<face.length;i++) {
    const id=face[i];
    if(id<0)continue;
    const at=i*4, part=partId[id], material=surfaces[pigment[id]];
    const {colour,linear,metal,emission,rough,thin}=material;
    pixels[at+3]=255;
    const d=1/z[i], x=(i%w+.5-cx)*d/focal, y=(cy-Math.floor(i/w)-.5)*d/focal, depth=distance-d;
    if(relief)enamel(tile,view,axes,part,id,material,x,y,depth,n);
    else{
      n[0]=view.normals[3*id];n[1]=view.normals[3*id+1];n[2]=view.normals[3*id+2];
      n[3]=1;n[4]=.5;
    }
    const nx=n[0],ny=n[1],nz=n[2], ndl=nx*lx+ny*ly+nz*lz;
    const sun=relief?lightAt(view.shadow,x,y,depth,ndl):1;
    const occlusion=relief?localOcclusion(view,i,depth)*(.55+.45*n[3]):1;
    if(plate!=='lit'){
      if(plate==='normal'){
        for(let j=0;j<3;j++)pixels[at+j]=(n[j]+1)*127.5;
      }else if(plate==='albedo'||plate==='emission') {
        const gain=plate==='emission'?emission:1;
        for(let j=0;j<3;j++)pixels[at+j]=colour[j]*gain*255;
      }else{
        const value=plate==='height'?.5+depth/66:plate==='roughness'?rough:
          plate==='metal'?metal:plate==='occlusion'?occlusion:plate==='shadow'?sun:thin;
        pixels[at]=pixels[at+1]=pixels[at+2]=255*value;
      }
      continue;
    }
    const inv=1/Math.sqrt(x*x+y*y+d*d), ex=-x*inv,ey=-y*inv,ez=d*inv;
    const eye=clamp(nx*ex+ny*ey+nz*ez);
    const edge=(1-eye)**3, glint=clamp(2*eye*ny-ey);
    const half=clamp((ndl+eye)/Math.sqrt(2.001+2*(lx*ex+ly*ey+lz*ez)));
    const coat=clamp(rough+(n[4]-.45)*.13);
    const gloss=reflect?(1.1-.83*coat)*Math.pow(half,5+(1-coat)**3*218)*sun:0;
    const fresnel=reflect?(.022+.62*edge+.23*glint*glint)*(1.12-.69*coat):0;
    const back=relief?thin*(.19+edge)*Math.max(0,.35-ndl):0;
    const direct=Math.max(0,ndl)*sun;
    const diffuse=(1-metal*.49)*(.955+.086*n[4]);
    const fill=lamp.fill*(.87+.28*ny)*occlusion;
    const flare=sample.hot*Math.max(0,1-Math.abs(depth+9)/12);
    for(let j=0;j<3;j++) {
      const metallic=(1-metal)*.26+metal*(.098+.902*linear[j]);
      const reflected=gloss*lamp.rgb[j]*(.51+metal*(linear[j]-.21))+fresnel*sky[j]*metallic;
      const body=linear[j]*(fill*(.38+.66*bounce[j])+direct*lamp.rgb[j]*.77)*diffuse;
      const radiance=colour[j]*emission*.98+warm[j]*back*.48+flare*warm[j]*.093;
      const value=body*(.73+.27*occlusion)+occlusion*(reflected+.006*sky[j])+radiance;
      pixels[at+j]=255*aces(.865*value)*(1.02-.14*(1-colour[j]));
    }
    if(bloom)bloom[i]=emission;
  }
  return {pixels,bloom};
}
