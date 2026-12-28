import { png, sheet } from './sheets.js';
import { gloveTextures } from './gloveGeometry.js';
import { gloveModel } from './gloveModel.js';
import { gloveArchiveEntry, gloveCollection, gloveManifest } from './gloveArchive.js';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { gauntletStudio } from '../../src/game/gauntlet/studio.js';
import { gauntletPlates } from '../../src/game/gauntlet/lighting.js';
import { gauntletLayers,gauntletLayer } from '../../src/game/gauntlet/plates.js';
import { bracerMotions } from '../../src/game/crossingBracerArt.js';
import { rigCode } from '../../src/game/crossingParts.js';

const codes=['lit',...gauntletLayers];
const utf=text=>new TextEncoder().encode(text);
const write=(ctx,data,x,y)=>{
  const pixels=ctx.createImageData(data.width,data.height);
  pixels.data.set(data.pixels);
  ctx.putImageData(pixels,x,y);
};

export function gloveCanvas(doc,data){
  const c=sheet(doc,data.width,data.height);
  write(c.getContext('2d'),data,0,0);
  return c;
}

export function gloveStill(spec,delta={}){
  const input={...spec,...delta};
  const {item,model,phase,frame,plate}=input;
  const studio=gauntletStudio(model,item,phase,frame,input);
  if(gauntletLayers.includes(plate))return gauntletLayer(studio.paint('lit',true),plate);
  return studio.paint(plate);
}

async function materialFiles(doc){
  const {size,normal,orm}=gloveTextures();
  const texture=pixels=>png(gloveCanvas(doc,{pixels,width:size,height:size}));
  return {normal:await texture(normal),orm:await texture(orm)};
}

export async function oneGlove(doc,spec){
  return gloveModel(spec.item,spec.style,await materialFiles(doc),spec);
}

export async function gloveStrip(doc,spec,turn,pause) {
  const scale=turn?Math.min(spec.scale,2):1;
  const columns=turn?4:8, rows=turn?2:5;
  const c=sheet(doc,columns*320*scale,rows*280*scale);
  const ctx=c.getContext('2d');
  for(let i=0;i<rows*columns;i++){
    await pause(i+1,rows*columns);
    const delta=turn?{angle:i,scale}:{phase:bracerMotions[Math.floor(i/8)],frame:i%8,scale};
    const cell=gloveStill(spec,delta);
    write(ctx,cell,(i%columns)*cell.width,Math.floor(i/columns)*cell.height);
  }
  return png(c);
}

function guide(spec,animated) {
  const {item,mode,angle,frame,phase,style,scale,sky,plate,mask,smooth,skin,member}=spec;
  const meta={
    version:1,name:member.name,heroId:item.heroId,suit:item.id,universe:item.universe,
    host:item.host,rig:rigCode(item.rig),style,mode,angle,frame,phase,sky,smooth,mask,
    selected:plate,palette:skin?.colors??null,cell:animated?[320,280]:[320*scale,280*scale],
    rows:animated?bracerMotions:[phase],columns:animated?8:1,
    layers:gauntletLayers,views:animated?['lit']:gauntletPlates,
    pin:mode==='insignia'?(animated?[160,140]:[160*scale,140*scale]):null
  };
  const message=[
    'Multiverse Breach · '+member.name,'',
    animated?'Cinq gestes par planche de huit poses. La première case est en haut à gauche.':'Une case par calque ou carte de matière.',
    'La manche sort en bas du cadre en vue FPS. Chaque pixel visible est affecté à son unique pièce.',
    'Les zones masquées restent transparentes. Une pièce hors champ ou inactive donne un calque vide.',
    'Les huit calques regroupés rendent la vue lit. Utilise la même origine pour chaque calque.',
    'Le GLB contient ses propres textures répétables. Les cartes de la case sont en espace écran, avec +Y vers le haut.',
    '',
    animated?'Each row has eight poses. Start in the upper left.':'Each file is one layer or material pass.',
    'Stack the eight layers at the same origin to recover the lit image. Hidden or inactive regions are transparent.',
    'The GLB embeds its own tileable textures. Cell maps use screen space, +Y up.',
    '1 unité = 1 m · +Y haut / up · −Z avant / forward',''
  ].join('\n');
  return [['pose.json',utf(JSON.stringify(meta,null,2)+'\n')],['LIRE.txt',utf(message)]];
}

// Bake one pose only once for the frame atlas. Reuse one sheet canvas for
// all eight pieces so phones never need nine full-size canvases together.
async function actions(doc,spec,files,pause){
  const cells=[];
  for(let i=0;i<40;i++) {
    await pause(i+1,50);
    const phase=bracerMotions[Math.floor(i/8)];
    const studio=gauntletStudio(spec.model,spec.item,phase,i%8,{...spec,scale:1});
    cells.push(studio.paint('lit',true));
  }
  const c=sheet(doc,2560,1400), ctx=c.getContext('2d');
  for(const [j,key] of codes.entries()){
    await pause(41+j,50);
    for(let i=0;i<cells.length;i++){
      const part=j===0?cells[i]:gauntletLayer(cells[i],key);
      write(ctx,part,(i%8)*320,Math.floor(i/8)*280);
    }
    files.push([key+'.png',await png(c)]);
  }
  await pause(50,50);
}

async function layers(doc,spec,files,pause){
  const studio=gauntletStudio(spec.model,spec.item,spec.phase,spec.frame,spec);
  const lit=studio.paint('lit',true);
  const c=sheet(doc,lit.width,lit.height),ctx=c.getContext('2d');
  const keys=[...gauntletPlates,...gauntletLayers];
  for(const [i,key] of keys.entries()){
    await pause(i+1,keys.length);
    const data=key==='lit'?lit:gauntletLayers.includes(key)?gauntletLayer(lit,key):studio.paint(key);
    write(ctx,data,0,0);
    files.push([key+'.png',await png(c)]);
  }
}

export async function gloveArchive(doc,spec,animated,pause) {
  const maps=await materialFiles(doc);
  const files=guide(spec,animated);
  if(animated)await actions(doc,spec,files,pause);
  else await layers(doc,spec,files,pause);
  files.push(['grain-normal.png',maps.normal],['grain-orm.png',maps.orm]);
  files.push([spec.mode==='insignia'?'insigne.glb':'gantelet.glb',gloveModel(spec.item,spec.style,maps,spec)]);
  return packPatternArchive(files);
}

export async function gloveSet(doc,catalogue,number,pause){
  const maps=await materialFiles(doc),files=[],rows=[];
  const series=gloveCollection(catalogue,number);
  for(const [i,entry] of series.entries()){
    await pause(i+1,series.length);
    const {file,data,row}=gloveArchiveEntry(entry,maps);
    files.push([file,data]);rows.push(row);
  }
  return packPatternArchive([...files,...gloveManifest(number,rows,maps)]);
}
