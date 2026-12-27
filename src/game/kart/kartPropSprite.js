import {kartTopography} from './kartTopography.js';
import {groveKinds} from './kartGrove.js';
import {buildLandmarkMesh} from './kartLandmarkMesh.js';
import {frontageAtlas} from './kartFrontageArt.js';
import {courseStudy} from './studies/index.js';
import {circuitMonument} from './kartMonuments.js';
import {panelBuildings} from './kartFrontageMesh.js';
import {vesselRole} from './kartVessels.js';

// Orthographic cutouts for the fallback road and the art book. Z-test each
// sample so a stay disappears behind a sail and reappears below its edge.
// This path is independent of WebGL. Rasterize only once per visible model.
export function propFrame(mesh,size=256,angle=-.55,atlas=null,pitch=.2){
  const s=Math.sin(angle),c=Math.cos(angle),cs=Math.cos(pitch),sn=Math.sin(pitch);
  const pts=mesh.positions,normal=mesh.normals,col=mesh.colors;
  const xyz=new Float32Array(pts.length);
  const rgba=new Uint8ClampedArray(size*size*4),z=new Float32Array(size*size).fill(-Infinity);
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
  for(let i=0;i<pts.length;i+=3){
    const x=pts[i],y=pts[i+1],d=pts[i+2];
    const u=x*c+d*s,v=d*c-x*s;
    xyz[i]=u;xyz[i+1]=sn*v-cs*y;xyz[i+2]=cs*v+sn*y;
    minX=Math.min(minX,u);maxX=Math.max(maxX,u);minY=Math.min(minY,xyz[i+1]);maxY=Math.max(maxY,xyz[i+1]);
  }
  if(!(maxX>minX&&maxY>minY))return null;
  const sx=(size-6)/(maxX-minX),sy=(size-6)/(maxY-minY);
  for(let i=0;i<pts.length;i+=3){
    xyz[i]=2.5+(xyz[i]-minX)*sx;
    xyz[i+1]=2.5+(xyz[i+1]-minY)*sy;
  }
  for(let i=0,k=0;i<pts.length;i+=9,k+=12){
    const ax=xyz[i],ay=xyz[i+1],az=xyz[i+2];
    const bx=xyz[i+3]-ax,by=xyz[i+4]-ay,bz=xyz[i+5]-az;
    const cx=xyz[i+6]-ax,cy=xyz[i+7]-ay,cz=xyz[i+8]-az;
    const area=bx*cy-cx*by;
    if(Math.abs(area)<.00001)continue;
    const loX=Math.ceil(ax+Math.min(0,bx,cx)),hiX=Math.floor(ax+Math.max(0,bx,cx));
    const loY=Math.ceil(ay+Math.min(0,by,cy)),hiY=Math.floor(ay+Math.max(0,by,cy));
    const sun=Math.abs(-normal[i]*.32+normal[i+1]*.83+normal[i+2]*.44);
    const brightness=.62+sun*.55;
    const r=col[k]*255*brightness,g=col[k+1]*255*brightness,b=col[k+2]*255*(brightness+.052);
    const sheet=atlas && k>=mesh.faceColorStart;
    for(let y=loY;y<=hiY;y++){
      const dy=y-ay;
      for(let x=loX;x<=hiX;x++){
        const dx=x-ax;
        const u=(dx*cy-dy*cx)/area,v=(bx*dy-by*dx)/area;
        if(u<-.00001||v<-.00001||u+v>1.00001)continue;
        const depth=az+u*bz+v*cz,index=y*size+x;
        if(z[index]>=depth)continue;
        z[index]=depth;
        const off=index*4;
        if(sheet){
          const a=Math.floor((col[k]*(1-u-v)+col[k+4]*u+col[k+8]*v)*atlas.width);
          const t=Math.floor((col[k+1]*(1-u-v)+col[k+5]*u+col[k+9]*v)*atlas.width);
          const q=(t*atlas.width+a)*4;
          rgba[off]=atlas.data[q]*brightness;
          rgba[off+1]=atlas.data[q+1]*brightness;
          rgba[off+2]=atlas.data[q+2]*(brightness+.052);
        }else{
          rgba[off]=r;rgba[off+1]=g;rgba[off+2]=b;
        }
        rgba[off+3]=255;
      }
    }
  }
  return {rgba,width:size,height:size,aspect:(maxX-minX)/(maxY-minY)};
}

// The catalogue keeps all landmarks alive, including those from races we left.
const props=new Map();
export function roadsideSprite(track,landmark,doc){
  if(!doc?.createElement||!track.universe)return null;
  const building=panelBuildings.includes(landmark.kind);
  if(!building&&!groveKinds.includes(landmark.kind)&&!vesselRole(track.universe,landmark.kind)&&!circuitMonument(track.universe,landmark)
    &&!courseStudy(track.universe,landmark))return null;
  const last=props.get(landmark);
  if(last?.universe===track.universe){
    props.delete(landmark);
    props.set(landmark,last);
    return last.image;
  }
  const canvas=doc.createElement('canvas'),c=canvas.getContext('2d');
  if(!c?.createImageData||!c.putImageData)return null;
  const mesh=buildLandmarkMesh(landmark,track.universe,kartTopography(track));
  const glazed=mesh.faceColorStart!=null;
  const atlas=glazed?frontageAtlas(track,doc):null;
  if(glazed&&!atlas)return null;
  const frame=propFrame(mesh,landmark.decorative?128:256,
    vesselRole(track.universe,landmark.kind)?(landmark.depth>landmark.width?1.02:-.55):Math.PI-.46,atlas);
  if(!frame)return null;
  canvas.width=frame.width;canvas.height=frame.height;
  const bitmap=c.createImageData(frame.width,frame.height);
  bitmap.data.set(frame.rgba);
  c.putImageData(bitmap,0,0);
  const image={canvas,aspect:frame.aspect};
  props.set(landmark,{universe:track.universe,image});
  if(props.size>64)props.delete(props.keys().next().value);
  return image;
}
