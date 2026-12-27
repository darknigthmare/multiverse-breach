import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { png,sheet,watchSurfaces } from './watchKit.js';
import { encodeWatchModel } from './watchModel.js';
import { roofCell,roofPin,roofCols,roofRows,roofObject,roofCamera } from './roofPlate.js';

const fileCode=i=>'secteur-'+String(i).padStart(2,'0');

export function printRoofFrame(canvas,draw,obj,bearing,layer){
  const c=canvas.getContext('2d');
  const picture=c.createImageData(roofCell,roofCell);
  picture.data.set(draw(obj,bearing,layer));
  c.putImageData(picture,0,0);
}

function report(scene,obj,bearing,light){
  const frames=Array.from({length:roofCols*roofRows},(_,n)=>{
    const view=roofCamera(obj,n);
    return {bearing:n,x:n%roofCols*roofCell,y:Math.floor(n/roofCols)*roofCell,
      eye:view.eye,yaw:view.yaw,pitch:view.pitch,focus:view.focus};
  });
  const copies=scene.models.find(m=>m.name===obj.model.name).poses;
  return {version:1,world:scene.plan.world,track:scene.track.id,block:obj.block,
    unit:'metre',pin:roofPin,cell:[roofCell,roofCell],cols:roofCols,rows:roofRows,
    selected:bearing,scale:obj.scale,hour:light.hour,frames,copies,
    parts:obj.parts.map(p=>({layer:p.name,triangles:p.count/3}))};
}

function directions(data,lang){
  const {block,world}=data;
  const fr=lang==='fr',t=(a,b)=>fr?a:b;
  return [
    world+' · '+block.sector+'/9 · '+block.title[fr?0:1],
    t('Pour un sprite de remplacement, reprends la silhouette du bâtiment entier sur les huit angles de la planche all.',
      'For a replacement sprite, trace the outline of the full building at the eight angles of the all sheet.'),
    t('Conserve une corniche à ','Keep the cornice at ')+block.height.toFixed(2)+' m. '+
      t('Respecte le profil du toit, la profondeur des baies et le rythme des ouvertures.',
        'Keep the roof profile, window recesses and spacing of the openings.'),
    block.outbound?t('Face avant, isole les feux dorés du balcon d’aller.','Separate the gold lamps of the outbound balcony on the front.'):null,
    block.returning?t('Au dos, garde les lampes bleues du retour.','Keep the blue return lamps on the back.'):null,
    t('Fond transparent, sans légende. Quatre colonnes et deux rangées de 384 × 384 pixels. Place le pied à (192, 305) dans chaque case.',
      'Transparent background without captions. Four columns and two rows of 384 × 384 pixels. Anchor the foot at (192, 305) in each cell.'),
    t('La première vue fait face à la rue. Les suivantes tournent de 45° en 45° vers la droite du bâtiment.',
      'Start with the street front and orbit in 45° increments towards the right side of the building.'),
    t('Les éléments isolés conservent leurs faces cachées. Pour le jeu, utilise la planche all ou le GLB, qui gère les recouvrements en profondeur.',
      'Individual parts include hidden surfaces. Use the all sheet or GLB for correct depth ordering in the game.'),
    t('Dans le relevé, chaque copie indique X, Y, Z, rotation autour de Y en radians et échelle. Dans orm.png, rouge pour l’occlusion, vert pour la rugosité et bleu pour le métal.',
      'Each placement lists X, Y, Z, rotation around Y in radians and scale. The ORM texture stores occlusion in red, roughness in green and metallic in blue.'),''
  ].filter(x=>x!==null).join('\n');
}

// Work in batches of two images so closing the dialog can stop a large
// print run. The job owns its canvases and never borrows the live HUD.
export async function exportRoofs(job,kind,step=async()=>{},doc=document){
  const {scene,object,draw,bearing,layer,light}=job;
  const small=kind==='png'||kind==='angles';
  const archive=kind==='zip'||kind==='district';
  const set=kind==='district'?scene.roofs.map(b=>roofObject(scene,b.sector)):[object];
  const layers=obj=>['all',...obj.parts.map(p=>p.name)];
  const size=kind==='png'?1:kind==='angles'?8:archive?set.reduce((a,obj)=>a+8*layers(obj).length,0):0;
  let done=0;
  const entries=[],text=new TextEncoder();
  const maps=small?null:await watchSurfaces(scene.track,doc,archive?entries:null);
  const c=sheet(doc,roofCell*roofCols,roofCell*roofRows);
  const ctx=c.getContext('2d'),image=ctx.createImageData(roofCell,roofCell);
  async function frames(obj,part){
    for(let i=0;i<8;i++){
      if(!(i%2))await step(done,size);
      image.data.set(draw(obj,i,part));
      ctx.putImageData(image,i%roofCols*roofCell,Math.floor(i/roofCols)*roofCell);
      done++;
    }
    return png(c);
  }
  if(small){
    if(kind==='angles')return new Blob([await frames(object,layer)],{type:'image/png'});
    const frame=sheet(doc,roofCell,roofCell);
    printRoofFrame(frame,draw,object,bearing,layer);
    return new Blob([await png(frame)],{type:'image/png'});
  }
  for(const obj of set){
    await step(done,size);
    const id=fileCode(obj.block.sector),camera=roofCamera(obj,bearing);
    const model=encodeWatchModel(scene,maps,{object:obj,camera,width:roofCell,height:roofCell,
      light,state:{at:scene.plan.street.initial,index:0}});
    if(!archive)return new Blob([model],{type:'model/gltf-binary'});
    entries.push([id+'.glb',model]);
    const data=report(scene,obj,bearing,light);
    entries.push([id+'.json',text.encode(JSON.stringify(data))],[id+'.txt',text.encode(directions(data,job.lang))]);
    for(const part of layers(obj))entries.push([id+'-'+part+'.png',await frames(obj,part)]);
  }
  await step(done,size);
  return packPatternArchive(entries);
}
