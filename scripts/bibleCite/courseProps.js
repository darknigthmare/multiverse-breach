import {gateSheet} from '../../src/game/kart/kartGantrySprite.js';
import {launchSignal} from '../../src/game/kart/kartLaunch.js';
import {kartTopography} from '../../src/game/kart/kartTopography.js';
import {groveSheet} from '../../src/game/kart/kartGroveSprite.js';
import {circuitMonument} from '../../src/game/kart/kartMonuments.js';
import {buildLandmarkMesh} from '../../src/game/kart/kartEnvironment3D.js';
import {frontageAtlas,frontageMaps,panelSlots,facadeWidth,facadeHeight} from '../../src/game/kart/kartFrontageArt.js';
import {propFrame} from '../../src/game/kart/kartPropSprite.js';
import {vesselRole} from '../../src/game/kart/kartVessels.js';

// Guide-only. Read the actual byte planes sampled by the shader, including
// the signed tangent components. Never write RGBA light data via canvas.
export const mapKinds=['albedo','normal','occlusion','emission'];
export const courseProps=track=>track.environment.landmarks.filter(l=>!l.decorative);
export const propEnglish=(track,l)=>l.labelEn||circuitMonument(track.universe,l)?.en||l.label?.en;
export const propSize=384;
export const courseGate=(track,seconds=.45)=>gateSheet(track,launchSignal({countdown:seconds}));
export const courseGrove=track=>groveSheet(kartTopography(track));
export const groveKind=track=>kartTopography(track)?.planting;
export const propAnchor=[propSize/2,propSize-3];
export const atlasLayout={size:[facadeWidth,facadeHeight],cell:[256,256],slots:panelSlots};
let recent=null;
function materialPlanes(track){
  if(recent?.track===track)return recent.bytes;
  const bytes=frontageMaps(frontageAtlas(track).data);
  recent={track,bytes};
  return bytes;
}
export function frontageCanvas(track,kind,doc=document){
  const bytes=materialPlanes(track);
  const c=doc.createElement('canvas'),g=c.getContext('2d');
  c.width=facadeWidth;c.height=facadeHeight;
  const image=g.createImageData(c.width,c.height),p=image.data;
  if(kind==='albedo')p.set(bytes.subarray(0,p.length));
  else if(kind==='normal'){
    for(let i=0,k=p.length;i<p.length;i+=4,k+=4){
      const x=(bytes[k]-128)/127,y=(bytes[k+1]-128)/127;
      // The shader subtracts the vertical gradient for a +Y-up normal.
      p[i]=bytes[k];p[i+1]=256-bytes[k+1];
      p[i+2]=128+127*Math.sqrt(Math.max(0,1-x*x-y*y));p[i+3]=255;
    }
  }else if(kind==='occlusion'||kind==='emission'){
    const band=kind==='emission'?3:2;
    for(let i=0,k=p.length+band;i<p.length;i+=4,k+=4){
      p[i]=p[i+1]=p[i+2]=bytes[k];p[i+3]=255;
    }
  }else throw Error('Unknown surface '+kind);
  g.putImageData(image,0,0);
  return c;
}

export function propView(track,prop,turn=0,doc=document){
  const ship=vesselRole(track.universe,prop.kind);
  const mesh=buildLandmarkMesh(prop,track.universe,kartTopography(track));
  const atlas=mesh.faceColorStart!=null?frontageAtlas(track):null;
  const azimuth=(ship?(prop.depth>prop.width?1.02:-.55):Math.PI-.46)+turn*Math.PI/4;
  const frame=propFrame(mesh,propSize,azimuth,atlas);
  if(!frame)throw Error('Missing geometry for '+track.universe+' / '+prop.label);
  const source=doc.createElement('canvas'),c=doc.createElement('canvas');
  source.width=source.height=c.width=c.height=propSize;
  const ctx=source.getContext('2d');
  const data=ctx.createImageData(propSize,propSize);
  data.data.set(frame.rgba);ctx.putImageData(data,0,0);
  // Restore the projected aspect and keep the bottom centre on a fixed
  // pixel. The game fits its cutouts to the same proportions at draw time.
  const g=c.getContext('2d'),extent=propSize-6;
  const w=Math.min(extent,extent*frame.aspect),h=Math.min(extent,extent/frame.aspect);
  g.imageSmoothingQuality='high';
  g.drawImage(source,3,3,extent,extent,propAnchor[0]-w/2,propAnchor[1]-h,w,h);
  return {canvas:c,azimuth,usesAtlas:!!atlas,triangles:mesh.positions.length/9,
    dimensions:[prop.width,prop.height,prop.depth],pivot:propAnchor};
}
