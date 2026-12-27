// Bundle on demand in courtAtlas.py. Use the same entry, furniture,
// locations and lighting as the live street, with the animation frozen.
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { arcadePlan, arcadeStep, enterArcade } from '../../src/game/mosaicArcades.js';
import { courtFor, courtDoors, courtX, courtY, courtWidth, courtHeight, courtBlueprints } from '../../src/game/mosaicArcadesCourt.js';
import { paintCourtGlass } from '../../src/game/mosaicCourtGlass.js';
import { glow } from '../../src/game/mosaicArcadesPaint.js';
import { getUniverseHubId } from '../../src/game/mosaicHubId.js';
import { paintGalleryBase, galleryPeople, paintGallery } from '../../src/game/mosaicGalleryArt.js';
import { galleryStair } from '../../src/game/mosaicGallery.js';
import { paintCourtBase, paintCourt } from '../../src/game/mosaicArcadesCourtArt.js';

export const worlds=Object.keys(interiorPlans);
const board=()=>Object.assign(document.createElement('canvas'),{width:544,height:432});
const base=board(),frame=board(),ctx=frame.getContext('2d',{willReadFrequently:true});

export function render(world,card=false,upper=false){
  const plan=arcadePlan(interiorFor(world)),room=courtFor(plan);
  const s=arcadeStep(plan,{...enterArcade(plan,0),at:plan.shops[0].till},'B');
  if(upper){
    s.court={...s.court,upper:true,at:galleryStair};
    s.overture=true;
  }
  (upper?paintGalleryBase:paintCourtBase)(base.getContext('2d'),plan);
  ctx.clearRect(0,0,544,432);
  (upper?paintGallery:paintCourt)(ctx,plan,s,base,{},s.court.at,1,0);
  const pixels=ctx.getImageData(0,0,544,432).data;
  for(let i=3;i<pixels.length;i+=4)if(pixels[i]!==255)throw Error('Transparent cell in '+world);
  if(!ctx.getTransform().isIdentity)throw Error('Unbalanced camera in '+world);
  if(card){
    const article=document.createElement('article');
    const label=document.createElement('div'),name=document.createElement('b'),title=document.createElement('span');
    const copy=board();copy.getContext('2d').drawImage(frame,0,0);
    name.textContent=world;
    title.textContent=upper?room.gallery.trade[0][0]:room.title[0];
    label.append(name,title);article.append(copy,label);document.querySelector('main').append(article);
  }
  return room.kind;
}

// Export the permanent environment and central glass separately. The mask
// takes its colour from the illuminated room. Reconstruct the empty recess
// with the same stone and glow, then check the composite against the game.
const glass=Object.assign(document.createElement('canvas'),{width:45,height:45});
const panel=glass.getContext('2d',{willReadFrequently:true});
const pos=p=>({col:courtX(p),row:courtY(p),x:16+courtX(p)*32,y:96+courtY(p)*32});
const names=([fr,en])=>({fr,en});
const png=canvas=>canvas.toDataURL('image/png').split(',')[1];

export function layers(world){
  const plan=arcadePlan(interiorFor(world)),room=courtFor(plan);
  const x=250,y=32,w=glass.width,h=glass.height;
  const c=base.getContext('2d',{willReadFrequently:true});
  c.clearRect(0,0,544,432);
  paintCourtBase(c,plan);
  const expected=c.getImageData(x,y,w,h).data;
  panel.clearRect(0,0,w,h);
  panel.save();
  paintCourtGlass(panel,world,20,20,5,'#fff','#fff');
  panel.globalCompositeOperation='source-in';
  panel.drawImage(base,x,y,w,h,0,0,w,h);
  panel.restore();
  const panes=panel.getImageData(0,0,w,h).data;
  let filled=0;
  for(let i=3;i<panes.length;i+=4)if(panes[i])filled++;
  if(!filled || filled===w*h)throw Error('Missing transparent panes in '+world);
  c.save();
  c.beginPath();c.rect(x,y,w,h);c.clip();
  c.fillStyle=plan.palette[0];c.fillRect(x,y,w,h);
  glow(c,272,54,53,plan.palette[3]);
  c.restore();
  const background=c.getImageData(0,0,544,432).data;
  for(let i=3;i<background.length;i+=4)if(background[i]!==255)throw Error('Incomplete room in '+world);
  ctx.drawImage(base,0,0);
  ctx.drawImage(glass,x,y);
  const composite=ctx.getImageData(x,y,w,h).data;
  if(composite.some((value,i)=>value!==expected[i]))throw Error('Glass mismatch in '+world);
  const lower=png(base);
  const g=room.gallery;
  c.clearRect(0,0,544,432);
  paintGalleryBase(c,plan);
  const upper=c.getImageData(0,0,544,432).data;
  for(let i=3;i<upper.length;i+=4)if(upper[i]!==255)throw Error('Incomplete gallery in '+world);
  ctx.clearRect(0,0,544,432);
  // Residents after the order is delivered, with no outstanding request.
  galleryPeople(ctx,plan,g,{wing:0,favor:4},0);
  const people=ctx.getImageData(0,0,544,432).data;
  let nonempty=0;
  for(let i=3;i<people.length;i+=4)if(people[i])nonempty++;
  if(!nonempty || nonempty>=544*432)throw Error('Invalid resident layer in '+world);
  const id=getUniverseHubId(world);
  const meta={
    id,world,atrium:names(room.title),event:room.kind,biome:plan.biome,
    authored:Object.hasOwn(courtBlueprints,world),
    room:{file:id+'/salle.png',width:544,height:432},glass:{file:id+'/vitrail.png',x,y,width:w,height:h},
    stage:pos(room.stage),
    gallery:{file:id+'/etage.png',width:544,height:432,authored:true,trade:names(g.trade[0]),theme:g.theme,
      plan:g.grid,stair:pos(galleryStair),items:g.trade.slice(4).map(names),
      grid:Array.from({length:11},(_,j)=>g.cells.slice(j*17,(j+1)*17).map(k=>k==='desk'?'#':k).join(''))},
    residents:{file:id+'/habitants.png',width:544,height:432,
      stalls:g.stalls.map(({k,at,actor,job,place})=>({bay:'ABC'[k],job:names(job),place:names(place),actor:pos(actor),contact:pos(at)}))},
    doors:courtDoors.map((p,k)=>({...pos(p),name:names(plan.shops[k].label)})),
    sites:room.sites.map(site=>({...pos(site.at),name:names(site.name),loop:site.loop.map(pos)})),
    bridges:Array.from(room.bridges,([p,offset])=>({...pos(p),offset})),
    grid:Array.from({length:courtHeight},(_,j)=>room.cells.slice(j*courtWidth,(j+1)*courtWidth).join(''))
  };
  return {meta,room:lower,glass:png(glass),gallery:png(base),residents:png(frame)};
}
