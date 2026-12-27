import { getHeroById } from './heroes.js';
import { nexusOutfitFor } from './nexusEditions.js';
import { getDisciplineCostumes } from './disciplineSprites.js';
import { uniformDesign, paintUniform } from './nexusUniformArt.js';
import { outfitPose } from './nexusPatrolFrames.js';
import bindings from './mantleBindings.json' with {type:'json'};
import { mantleCuts } from './mantleCuts.js';
import { planInlay } from './wardrobeInlays.js';
import { paintMantleLayer } from './mantlePixels.js';

const styles={
  wing:['Ailes de veille','Watch wings'],leaf:['Cape de feuillage','Leaf cloak'],
  rampart:['Cuirasse articulée','Articulated armour'],dial:['Anneau de cuivre','Copper ring'],
  prism:['Pèlerine de cristal','Crystal mantle'],ribbon:['Étole flottante','Floating stole'],
  tide:['Traîne de marée','Tide train'],folio:['Manteau de feuillets','Folio coat'],
  kiln:['Mantelet de forge','Forge cape'],pod:['Carénage orbital','Orbital shell'],
  flare:['Ailettes de prisme','Prismatic fins'],ivy:['Ramure de nacre','Pearl fronds'],
  sash:['Écharpe à galons','Braided sash'],fan:['Éventail de soie','Silk fan'],
  stole:['Étole de cérémonie','Processional stole'],peak:['Pans de messager','Courier tails'],
  helm:['Pavois à vérins','Piston shield'],coil:['Inducteur dorsal','Dorsal coil'],
  flute:['Volets de cuivre','Copper shutters'],blade:['Aubes de turbine','Turbine blades'],
  lens:['Lentille de brume','Mist lens'],arc:['Arc de veille','Watch arc'],
  comet:['Traînée de comète','Comet tail'],reef:['Couronne de corail','Coral crown'],
  echo:['Spectre d’onde','Wave spectrum'],rail:['Balises de quai','Platform signals'],
  beacon:['Fanions de bal','Festival flags'],bridge:['Pont de lumière','Light bridge']
};

// Existing outfits keep their hand-measured patterns. The second collection
// borrows the host workshop's metal, stitch and silhouette from its dossier.
// Rings, lights and framing devices stay outside non-human faces and hands.
const frames={
  créature:['reef','arc','comet','lens'],machine:['rail','echo','arc','bridge'],
  écho:['echo','lens','comet','bridge'],objet:['rail','bridge','arc','beacon'],
  mascotte:['beacon','comet','lens','reef'],ensemble:['bridge','arc','beacon','rail']
};
const coats={
  tenue:['peak','sash','fan','stole'],civil:['sash','peak','stole','fan'],
  scène:['fan','stole','sash','peak'],armure:['helm','coil','blade','flute']
};
const materials=[
  ['marée','jardin','fleuve','mer','cendre'],
  ['horloge','vapeur','cadran','train','forge','foyer'],
  ['néon','lune','soleil','rune','facette','phare'],
  ['fil','nœud','papier','chant','lois','livres']
];

function dossierPattern(id){
  const {motif,standIn,universe}=bindings[id];
  const {cut,stamp}=planInlay({id,universe},'cross');
  const kind=standIn?'armure':cut;
  const cuts=coats[kind]||frames[kind];
  let seed=2166136261;
  for(const ch of id+'|'+motif)seed=Math.imul(seed^ch.codePointAt(0),16777619)>>>0;
  const host=materials.findIndex(group=>group.includes(stamp));
  const local=(host+1+seed%3)%4;
  const measure=[seed&255,(seed>>>8)&255,(seed>>>16)&255,seed>>>24];
  return [...measure,cuts[local],cuts[host],motif,styles[cuts[local]][1],Boolean(frames[kind])];
}

const cache=new Map(),none=Object.freeze([]);
const prefix='nexus-mantle-v1:';
export function expeditionMantles(actor){
  const id=actor?.id;
  if(!id || !Object.hasOwn(bindings,id) || actor.universe!==bindings[id].universe)return none;
  if(!cache.has(id)){
    const [x,y,w,h,coat,collab,fr,en,aura]=mantleCuts[id]||dossierPattern(id);
    cache.set(id,Object.freeze([false,true].map(guest=>{
      const cut=guest?collab:coat;
      const {cloth,thread,mark,host}=planInlay(actor,guest?'cross':'nexus');
      return Object.freeze({id:prefix+id+(guest?':cross':':nexus'),heroId:id,universe:actor.universe,
        name:{fr,en:!mantleCuts[id]?styles[cut][1]:en},style:{fr:styles[cut][0],en:styles[cut][1]},host:guest?host:'Nexus de Convergence',
        cut,guest,cloth,thread,mark,aura,pattern:[x,y,w,h],accent:bindings[id].accent,fold:x*7+y+w*11+h+(guest?17:0)});
    })));
  }
  return cache.get(id);
}

const exchanges=new Map();
export function mantlePairs(actor,swap=false){
  const pair=expeditionMantles(actor);
  if(!swap || !pair.length)return pair;
  if(!exchanges.has(actor.id)){
    exchanges.set(actor.id,Object.freeze(pair.map((base,index)=>Object.freeze({
      ...base,id:base.id+':swap',clasp:pair[1-index]
    }))));
  }
  return exchanges.get(actor.id);
}

export function resolveMantle(actor,id){
  if(typeof id!=='string' || !id.startsWith(prefix) || actor?.sourceLocked || actor?.sourceSceneId)return null;
  return mantlePairs(actor,id.endsWith(':swap')).find(c=>c.id===id)||null;
}

// Two additional garments for each wearer without a complete wardrobe
// body. They share only the measured attachment coordinates with mantles.
const uniforms=new Map();
export function fieldUniforms(actor){
  const id=actor?.id;
  if(!id || actor.sourceLocked || actor.sourceSceneId || !Object.hasOwn(bindings,id)
    || bindings[id].universe!==actor.universe) return none;
  if(uniforms.has(id))return uniforms.get(id);
  if(nexusOutfitFor(actor)||getDisciplineCostumes(actor).length)return none;
  const {motif,standIn,universe}=bindings[id];
  const kind=planInlay(actor,'nexus').cut;
  const cuts=expeditionMantles(actor);
  // A combat proxy can omit or replace the job. Keep the workshop cut
  // stable regardless of whether a save or the roster was opened first.
  const role=getHeroById(id)?.category;
  const items=[false,true].map(guest=>Object.freeze(
    uniformDesign({id,universe,motif,kind},cuts,role,standIn,guest)));
  uniforms.set(id,Object.freeze(items));
  return items;
}

export function resolveUniform(actor,id) {
  if(typeof id!=='string'||!id.startsWith('nexus-uniform-v1:'))return null;
  return fieldUniforms(actor).find(item=>item.id===id)||null;
}

// Battle slots can replace the catalogue ID by a side-specific ID. Resolve
// those only during painting, never when equipping or validating a save.
// A known catalogue ID always takes precedence over a contradictory alias.
function renderedMantle(actor){
  if(!actor?.mantleId)return null;
  const source=actor.sourceHeroId || actor.sourceId;
  const resolve=actor.mantleId?.startsWith?.('nexus-uniform-v1:')?resolveUniform:resolveMantle;
  if(!source || Object.hasOwn(bindings,actor.id))return resolve(actor,actor.mantleId);
  return resolve({id:source,universe:actor.universe,category:actor.category,sourceLocked:actor.sourceLocked,
    sourceSceneId:actor.sourceSceneId},actor.mantleId);
}

// A binding is valid only for the recorded sheet, exact wearer and grid.
// Different frame layouts and unrelated actions retain their original art.
export function mantlePlacement(actor,path,width,height,frame){
  const piece=renderedMantle(actor);
  if(!piece || actor.state==='dead' || actor.sourceLocked || actor.sourceSceneId)return null;
  const page=bindings[piece.heroId].bodies[path];
  if(!page || page.width!==width || page.height!==height || !Number.isInteger(frame?.row) || !Number.isInteger(frame.col) || frame.row<0 || frame.row>=page.rows
    || frame.col<0 || frame.col>=page.columns)return null;
  const mount=page.anchors[frame.row*page.columns+frame.col];
  if(!mount)return null;
  const [x,y,span,drop]=mount;
  // Neither the transparent margin nor the lowest stitch extends the actor's
  // collision bounds. This transform is applied inside the source flip.
  return {piece,x:x+frame.col*width/page.columns,y:y+frame.row*height/page.rows,
    sx:span/16,sy:drop/39};
}

const sheets=new Map();
export function mantleLayers(ctx,actor,image,frame,time,sx,sy,dx,dy,scale){
  if(!actor?.mantleId)return null;
  const doc=image.ownerDocument || globalThis.document;
  if(!doc?.createElement)return null;
  let path=image.currentSrc||image.src;
  if(!path)return null;
  if(path[0]!=='/')path=new URL(path,'https://sprite.invalid').pathname;
  const mount=mantlePlacement(actor,path,image.naturalWidth,image.naturalHeight,frame);
  if(!mount)return null;
  const {piece,x,y}=mount;
  return layerPair(ctx,doc,actor,piece,time,dx+(x-sx)*scale,dy+(y-sy)*scale,mount.sx*scale,mount.sy*scale);
}

// Crew poses carry the same socket as the chest stamp. No image request is
// made, even for an old save that selects a piece on a withdrawn sprite.
export function crewMantle(ctx,actor,suit,time,x,y,unit){
  const piece=renderedMantle(actor);
  const doc=ctx.canvas?.ownerDocument||globalThis.document;
  if(!piece || actor.state==='dead' || !doc?.createElement ||
    bindings[piece.heroId].standIn!==suit.gear)return null;
  return layerPair(ctx,doc,actor,piece,time,x*unit,(y+1)*unit,unit*.68,unit*(suit.build==='crawler' ? .33 : .5));
}
function layerPair(ctx,doc,actor,piece,time,originX,originY,ux,uy){
  const palette=actor.spritePalette?.colors;
  if(piece.type!==undefined)return uniformLayers(ctx,doc,actor,piece,time,originX,originY,ux,uy,palette);
  const key=[piece.id,palette?.primaryColor,palette?.secondaryColor].join('|');
  let layers=sheets.get(key);
  if(!layers){
    layers=doc.createElement('canvas');
    layers.width=256;layers.height=112;
    const brush=layers.getContext('2d');
    if(!brush)return null;
    for(let i=0;i<4;i++){
      paintMantleLayer(brush,piece,i,false,palette,64*i);
      paintMantleLayer(brush,piece.clasp||piece,i,true,palette,64*i,56);
    }
    if(sheets.size>=64)sheets.delete(sheets.keys().next().value);
    sheets.set(key,layers);
  }
  const moving=['run','walk','dash','jump','attack'].includes(actor.state);
  const phase=(Math.floor((Number(time)||0)/(moving?6:11))+piece.fold)&3;
  return front=>ctx.drawImage(layers,phase*64,front?56:0,64,56,
    originX-32*ux,originY-12*uy,64*ux,56*uy);
}

// Cache only cells actually seen. Both sides share a 96 × 192 bitmap.
// 96 cached pairs occupy at most 6.75 MiB of raw RGBA storage.
const uniformFrames=new Map();
function uniformLayers(ctx,doc,actor,item,time,x,y,ux,uy,palette){
  if(typeof Path2D!=='function')return null;
  const {row,col}=outfitPose(actor,time);
  const key=[item.id,palette?.primaryColor,palette?.secondaryColor,row,col].join('|');
  let cell=uniformFrames.get(key);
  if(cell)uniformFrames.delete(key);
  else{
    cell=doc.createElement('canvas');
    cell.width=96;cell.height=192;
    const brush=cell.getContext('2d');
    if(!brush)return null;
    const valid=palette&&/^#[a-f0-9]{6}$/i.test(palette.primaryColor)&&/^#[a-f0-9]{6}$/i.test(palette.secondaryColor);
    paintUniform(brush,item,row,col,false,valid?palette:null);
    brush.translate(0,96);
    paintUniform(brush,item,row,col,true,valid?palette:null);
    if(uniformFrames.size>=96)uniformFrames.delete(uniformFrames.keys().next().value);
  }
  uniformFrames.set(key,cell);
  // Convert the collar of the older garments (16 × 39) to this cut (24 × 64).
  const sx=ux*16/24,sy=uy*39/64;
  return front=>ctx.drawImage(cell,0,front?96:0,96,96,x-48*sx,y-16*sy,96*sx,96*sy);
}
