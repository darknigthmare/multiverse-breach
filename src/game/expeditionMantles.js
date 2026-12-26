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
  flare:['Ailettes de prisme','Prismatic fins'],ivy:['Ramure de nacre','Pearl fronds']
};
const cache=new Map(),none=Object.freeze([]);
const prefix='nexus-mantle-v1:';
export function expeditionMantles(actor){
  const id=actor?.id;
  if(!id || !Object.hasOwn(bindings,id) || actor.universe!==bindings[id].universe)return none;
  if(!cache.has(id)){
    const [x,y,w,h,coat,collab,fr,en]=mantleCuts[id];
    cache.set(id,Object.freeze([false,true].map(guest=>{
      const cut=guest?collab:coat;
      const {cloth,thread,mark,host}=planInlay(actor,guest?'cross':'nexus');
      return Object.freeze({id:prefix+id+(guest?':cross':':nexus'),heroId:id,universe:actor.universe,
        name:{fr,en},style:{fr:styles[cut][0],en:styles[cut][1]},host:guest?host:'Nexus de Convergence',
        cut,guest,cloth,thread,mark,pattern:[x,y,w,h],accent:bindings[id].accent,fold:x*7+y+w*11+h+(guest?17:0)});
    })));
  }
  return cache.get(id);
}

export function resolveMantle(actor,id){
  if(typeof id!=='string' || !id.startsWith(prefix) || actor?.sourceLocked || actor?.sourceSceneId)return null;
  return expeditionMantles(actor).find(c=>c.id===id)||null;
}

// A binding is valid only for the recorded sheet, exact wearer and grid.
// Different frame layouts and unrelated actions retain their original art.
export function mantlePlacement(actor,path,width,height,frame){
  const piece=resolveMantle(actor,actor?.mantleId);
  if(!piece || actor.state==='dead' || actor.sourceLocked || actor.sourceSceneId)return null;
  const page=bindings[piece.heroId].bodies[path];
  if(!page || page.width!==width || page.height!==height || frame.row<0 || frame.row>=page.rows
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
  const palette=actor.spritePalette?.colors;
  const key=[piece.id,palette?.primaryColor,palette?.secondaryColor].join('|');
  let layers=sheets.get(key);
  if(!layers){
    layers=doc.createElement('canvas');
    layers.width=256;layers.height=112;
    const brush=layers.getContext('2d');
    if(!brush)return null;
    for(let i=0;i<4;i++){
      paintMantleLayer(brush,piece,i,false,palette,64*i);
      paintMantleLayer(brush,piece,i,true,palette,64*i,56);
    }
    if(sheets.size>=64)sheets.delete(sheets.keys().next().value);
    sheets.set(key,layers);
  }
  const moving=['run','walk','dash','jump','attack'].includes(actor.state);
  const phase=(Math.floor((Number(time)||0)/(moving?6:11))+piece.fold)&3;
  const originX=dx+(x-sx)*scale,originY=dy+(y-sy)*scale;
  const ux=mount.sx*scale,uy=mount.sy*scale;
  return front=>ctx.drawImage(layers,phase*64,front?56:0,64,56,
    originX-32*ux,originY-12*uy,64*ux,56*uy);
}
