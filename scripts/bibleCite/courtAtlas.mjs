import { paintArcadePanorama, landmarks } from '../../src/game/mosaicArcadesPanorama.js';
import { courtDrawing } from '../../src/game/mosaicCourtDrawings.js';
// Bundle on demand in courtAtlas.py. Use the same entry, furniture,
// locations and lighting as the live street, with the animation frozen.
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { arcadePlan, arcadeStep, enterArcade } from '../../src/game/mosaicArcades.js';
import { courtFor, courtDoors, courtX, courtY, courtWidth, courtHeight, courtBlueprints } from '../../src/game/mosaicArcadesCourt.js';
import { paintArcadeBuilding } from '../../src/game/mosaicArcadesArt.js';
import { paintSill } from '../../src/game/mosaicArcadesFront.js';
import { paintCourtGlass, courtGlass } from '../../src/game/mosaicCourtGlass.js';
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

// Three transparent shop fronts at one working pixel per pixel. Leave the
// door lane clear. The matching sill remains when the roof opens in play.
const frontage=Object.assign(document.createElement('canvas'),{width:648,height:168});
function drawFrontage(plan){
  const c=frontage.getContext('2d',{willReadFrequently:true});
  c.clearRect(0,0,648,168);
  for(const shop of plan.shops){
    c.save();c.translate(108+216*shop.k,84);
    paintSill(c,plan,shop);
    paintArcadeBuilding(c,plan,shop);
    c.restore();
    const d=c.getImageData(216*shop.k,0,216,168).data;
    if(d[3] || !d[4*(216*84+108)+3])throw Error('Incorrect frontage placement in '+plan.room.world);
  }
  return frontage;
}

export function frontCard(world){
  const plan=arcadePlan(interiorFor(world)),article=document.createElement('article');
  const label=document.createElement('div'),name=document.createElement('b'),title=document.createElement('span');
  const copy=frontage.cloneNode();copy.getContext('2d').drawImage(drawFrontage(plan),0,0);
  name.textContent=world;title.textContent=courtFor(plan).gallery.trade[0][0];
  label.append(name,title);article.append(copy,label);document.querySelector('main').append(article);
}

const skyline=Object.assign(document.createElement('canvas'),{width:432,height:144});
function horizon(plan){
  paintArcadePanorama(skyline.getContext('2d'),plan);
  return skyline;
}
export function panoramaCard(world){
  const plan=arcadePlan(interiorFor(world)),article=document.createElement('article');
  const label=document.createElement('div'),name=document.createElement('b'),title=document.createElement('span');
  const copy=skyline.cloneNode();copy.getContext('2d').drawImage(horizon(plan),0,0);
  name.textContent=world;title.textContent=courtDrawing(world)[0];
  label.append(name,title);article.append(copy,label);document.querySelector('main').append(article);
}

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
    authored:Object.hasOwn(courtBlueprints,world),plan:room.grid,
    frontage:{file:id+'/facades.png',width:648,height:168,
      shops:plan.shops.map(shop=>({name:names(shop.label),x:216*shop.k,y:0,width:216,height:168,
        streetX:shop.x*24+12-108,streetY:shop.y*24+12-84}))},
    room:{file:id+'/salle.png',width:544,height:432},glass:{file:id+'/vitrail.png',x,y,width:w,height:h,emblem:courtDrawing(world)[0],authored:true,panes:courtGlass(world)},
    panorama:{file:id+'/panorama.png',width:432,height:144,
      buildings:[...courtDrawing(world)[1]].map((k,i)=>({name:landmarks[k],code:k,x:87+i*129,y:133}))},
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
  return {meta,room:lower,glass:png(glass),gallery:png(base),residents:png(frame),frontage:png(drawFrontage(plan)),panorama:png(horizon(plan))};
}
