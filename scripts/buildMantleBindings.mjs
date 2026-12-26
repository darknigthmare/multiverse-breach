// Rebuild attachment coordinates from the approved-to-render body sheets.
// Reading images is an offline step. No frame registration in the game loop.
import { readFileSync,writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { getHeroSpriteSheetSources,getHeroMeleeSpriteSheetSrcs,getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { mantleCuts } from '../src/game/mantleCuts.js';
import { originalWalk } from '../src/game/mosaicOriginalWalks.js';

const root=process.env.MANTLE_PUBLIC_DIR||'public';
const actors=[createPlayerHero(),...HEROES_DB].filter(actor=>originalWalk(actor.universe));
const output={};
const size=140;
function readFrame(sheet,layout,col,row){
  const w=sheet.info.width/layout.columns,h=sheet.info.height/layout.rows;
  const band=layout.rowBands?.[row];
  const left=col*w,top=band?band.top:row*h;
  const bottom=band?band.bottom:top+h;
  const ratio=Math.max(w,bottom-top)/size;
  const px=(size-w/ratio)*.5,py=(size-(bottom-top)/ratio)*.5;
  const rgb=new Uint8Array(size*size*4);
  const line=[];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const sx=Math.floor(left+(x+.5-px)*ratio),sy=Math.floor(top+(y+.5-py)*ratio);
    if(sx<left||sx>=left+w||sy<top||sy>=bottom)continue;
    const i=4*(sx+sy*sheet.info.width),k=4*(x+y*size);
    if(sheet.data[i+3]<128)continue;
    for(let n=0;n<3;n++)rgb[k+n]=sheet.data[i+n];
    rgb[k+3]=255;
    line.push(y);
  }
  const q=f=>line[Math.floor((line.length-1)*f)]||0;
  return {rgb,px,py,ratio,top:top-row*h,low:q(.025),high:q(.975),n:line.length};
}

// Compare only the region around the hand-measured collar. Colour plus
// transparency keeps bright weapons and dust out of the attachment search.
function track(ref,frame,cut,first){
  const [x0,y0,span,length]=cut;
  if(frame.n<24)return null;
  let x=x0,y=y0;
  const ratio=Math.max(.56,Math.min(1.2,(frame.high-frame.low)/(ref.high-ref.low)));
  const seed=Math.round(frame.low+(y0-ref.low)*ratio);
  const tile=[];
  if(!first){
    for(let dy=-16;dy<14;dy+=2)for(let dx=-16;dx<=16;dx+=2){
      const k=((x0+dx)+(y0+dy)*size)*4;
      tile.push([dx,dy,ref.rgb[k],ref.rgb[k+1],ref.rgb[k+2],ref.rgb[k+3]]);
    }
    let best=Infinity;
    function fit(ax,ay){
      if(ax<16||ax>123||ay<16||ay>121||frame.rgb[(ax+size*ay)*4+3]<128)return;
      let score=tile.length*(Math.abs(ay-seed)*.92+Math.abs(ax-x0)*.35);
      for(const [dx,dy,r,g,b,a] of tile){
        const i=(ax+dx+(ay+dy)*size)*4;
        if(a!==frame.rgb[i+3])score+=a?267:95;
        else if(a)score+=Math.abs(r-frame.rgb[i])+Math.abs(g-frame.rgb[i+1])+Math.abs(b-frame.rgb[i+2]);
        if(score>=best)return;
      }
      if(score<best){best=score;x=ax;y=ay;}
    }
    for(let ay=Math.max(16,seed-22);ay<=Math.min(121,seed+21);ay+=3)
      for(let ax=Math.max(16,x0-42);ax<=Math.min(123,x0+42);ax+=3)fit(ax,ay);
    const ox=x,oy=y;
    for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)fit(ox+dx,oy+dy);
    if(!Number.isFinite(best))return null;
  }
  const toPx=n=>Math.round(n*frame.ratio);
  const drop=Math.min(length*Math.min(ratio,1),frame.high-y-2);
  if(drop<12)return null;
  return [toPx(x-frame.px),Math.round((y-frame.py)*frame.ratio+frame.top),toPx(span*Math.max(.78,Math.min(1,ratio))),toPx(drop)];
}

let paths=0,frames=0,skips=0;
for(const actor of actors){
  const {id,universe}=actor;
  const cut=mantleCuts[id];
  const files=Object.fromEntries(['nexus','rpg','tactics','melee'].map(c=>[c,getHeroSpriteSheetSources(actor,c)[0]]));
  const sources=[...new Set([...Object.values(files),...getHeroMeleeSpriteSheetSrcs(actor)])];
  let reference;
  const bodies={};
  for(const path of sources){
    const layout=getSpriteSheetLayout(path);
    const raw=readFileSync(root+path);
    const sheet=await sharp(raw).toColourspace('srgb').ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const {width,height}=sheet.info;
    const anchors=[];
    for(let row=0;row<layout.rows;row++)for(let col=0;col<layout.columns;col++){
      const frame=readFrame(sheet,layout,col,row);
      const first=!reference;
      if(first)reference=frame;
      // Mirelle's extended sheets contain adjacent projectile-only cells.
      // Keep her robes off the end of the spell, even when it fills a cell.
      const spell=id==='arca_mirelle' && col===3 &&
        ((path===files.rpg && [1,2,3,4].includes(row)) || (path===files.tactics && row===3));
      const mount=spell?null:track(reference,frame,cut,first);
      if(!mount)skips++;
      frames++;anchors.push(mount);
    }
    if(!anchors[0])throw Error('Missing opening pose for '+path);
    paths++;
    bodies[path]={width,height,columns:layout.columns,rows:layout.rows,
      sha256:createHash('sha256').update(raw).digest('hex'),anchors};
  }
  output[id]={universe,accent:actor.secondaryColor,bodies};
}
if(actors.length!==Object.keys(mantleCuts).length)throw Error('Roster mismatch');
const url=new URL('../src/game/mantleBindings.json',import.meta.url);
const result=JSON.stringify(output)+'\n';
if(process.argv.includes('--check')){
  if(readFileSync(url,'utf8')!==result)throw Error('Run node scripts/buildMantleBindings.mjs');
}else writeFileSync(url,result);
console.log(actors.length,'wearers',paths,'body sheets',frames,'frames',skips,'empty, spell-only or fallen');
