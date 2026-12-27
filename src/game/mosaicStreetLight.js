import {MOSAIC_PERSON_FOOT_OFFSET as FOOT} from './mosaicCityRuntime.js';
import {drawMosaicCityLandmark} from './mosaicCityTerrain.js';
import {RELIEF,REFLECTION,AIR,BLOOM,sceneEffects} from './sceneOptics.js';

// Daylight from the same clock as the residents. The sun rises to the east
// of the map and passes behind the roofs. Midnight keeps a soft contact pool.
const water=new Set(['harbor','island','underwater']);
const polish=new Set(['neon','lab','orbital','stage','board']);
const clamp=x=>Math.max(0,Math.min(1,x));

export function streetSun(climate,weather=true){
  const {minute,profile,night,absolute}=climate;
  const phase=Math.PI*clamp((minute-300)/900);
  const family=profile.family;
  const fade=clamp((absolute%120)/12);
  const weight=kind=>weather?Number(climate.weather===kind)*fade+Number(climate.previous===kind)*(1-fade):0;
  const rain=weight('rain'),mist=weight('mist')+weight('steam');
  const cover=rain*.48+mist*.58+weight('eclipse')*.84+weight('sand')*.46;
  const coast=water.has(family);
  const day=1-night,sun=day*(1-cover);
  const gloss=coast?.46:Math.max(polish.has(family)?.16:0,rain*.38+mist*.052);
  const ice=family==='frost'?.19:0;
  const warm=!(coast||['orbital','neon','lab','frost'].includes(family));
  return {
    height:.1+day*(.13+.23*Math.abs(Math.cos(phase))),slope:day?day*.78*Math.cos(phase):0,sun,
    shadow:.08+.37*sun,contact:.34+night*.14,glass:clamp(night+.15*cover),
    reflection:Math.max(ice,gloss),depth:coast?.56:.35,water:coast,warm,
    light:warm?'#ffbf6d':'#58ebff',caustics:coast?.42+.53*sun:0
  };
}

const frames=new WeakMap();
const pad=6;
const anchor=b=>b.y+FOOT+b.h/2;
// Back walls and ground stencils do not cast a giant rectangular shadow.
// Gates have gameplay indicators and can retract independently of lighting.
export function standing(b){
  return b.kind!=='gate'&&b.w>=26&&b.h>=20&&b.w<620&&b.h<500;
}
function surface(doc,w,h){
  const canvas=doc.createElement('canvas');
  canvas.width=w;canvas.height=h;
  return canvas.getContext('2d',{willReadFrequently:true});
}

// Rasterize the actual local drawing once at half resolution. Exclude its
// painted floor shadow and air from the silhouette. No framebuffer readback
// or dependency on the main canvas (which can include external portraits).
function study(room,b,calibrated,cache){
  const {doc,sampler:c}=cache;
  const w=Math.ceil((b.w+380)/2),h=Math.ceil((b.h+660)/2);
  if(c.canvas.width<w)c.canvas.width=w;
  if(c.canvas.height<h)c.canvas.height=h;
  const x=w>>1,y=h-71;
  c.clearRect(0,0,w,h);
  c.save();
  c.translate(x-b.x/2,y-anchor(b)/2);
  c.scale(.5,.5);
  drawMosaicCityLandmark(c,room,b,0,{reducedMotion:true,calibrated});
  c.restore();
  const pixels=c.getImageData(0,0,w,h).data;
  let left=w,top=h,right=0,bottom=0,n=0;
  for(let i=3;i<pixels.length;i+=4){
    if(pixels[i]<200)continue;
    const px=(i>>2)%w,py=Math.floor((i>>2)/w);
    if(px<left)left=px;
    if(px>right)right=px;
    if(py<top)top=py;
    if(py>bottom)bottom=py;
    n++;
  }
  if(n<40||right<=left||bottom<=top)return null;
  const cols=right-left+1,rows=bottom-top+1;
  const picture=surface(doc,cols,rows),tint=surface(doc,cols,rows);
  const paint=picture.createImageData(cols,rows),evening=tint.createImageData(cols,rows);
  const p=paint.data,d=evening.data;
  for(let j=0;j<rows;j++){
    for(let i=0;i<cols;i++){
      const src=4*(w*(top+j)+left+i),a=pixels[src+3];
      if(a<=145)continue;
      const r=pixels[src],g=pixels[src+1],blue=pixels[src+2];
      const out=4*(j*cols+i);
      p[out]=r;p[out+1]=g;p[out+2]=blue;p[out+3]=Math.min(255,(a-145)*3);
      // Preserve the artist's coloured enamel. Choose the pale gold and
      // luminous blue details from the prop itself instead of stamping a
      // grid of windows over every wall, tree or open arch.
      const gold=r>195&&g>122&&blue<r*.8;
      const cold=g>172&&blue>127&&r<g*.85;
      if(gold||cold){
        d[out]=gold?255:154;d[out+1]=gold?215:255;d[out+2]=gold?122:255;d[out+3]=p[out+3]*.71;
      }else{
        d[out]=14;d[out+1]=25;d[out+2]=65;
        d[out+3]=p[out+3]*(.35+.24*(j/rows));
      }
    }
  }
  picture.putImageData(paint,0,0);tint.putImageData(evening,0,0);
  // A downsampled and softened mask leaves the bottom edge diffuse as the
  // sun moves. Blur only this small cached image, never the scene or HUD.
  const blur=surface(doc,Math.ceil(cols/2)+2*pad,Math.ceil(rows/2)+2*pad);
  blur.filter='blur(1.6px)';
  blur.drawImage(picture.canvas,pad,pad,cols/2,rows/2);
  blur.filter='none';
  blur.globalCompositeOperation='source-in';blur.fillStyle='#050e25';
  blur.fillRect(0,0,blur.canvas.width,blur.canvas.height);
  return {x:b.x+(left-x)*2,y:anchor(b)+(top-y)*2,w:cols*2,h:rows*2,base:anchor(b)+(bottom+1-y)*2,
    shade:blur.canvas,image:picture.canvas,tint:tint.canvas};
}

function silhouette(cache,room,b,active){
  const known=cache.props.get(b.id);
  if(known&&known.active===active)return known.plate;
  const plate=study(room,b,active,cache);
  cache.props.set(b.id,{active,plate});
  return plate;
}

function pool(c,x,y,rx,ry,color,strength){
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(.58,color+'a0');g.addColorStop(1,color+'00');
  c.globalAlpha=strength;c.fillStyle=g;c.fillRect(-1,-1,2,2);
  c.restore();
}

function cast(c,b,p,sun){
  const foot=p.base-4;
  pool(c,b.x,foot-5,Math.min(b.w*.68,p.w*.67),Math.max(12,Math.min(34,b.h*.25)),'#040c23',sun.contact);
  c.save();
  c.imageSmoothingEnabled=true;
  c.translate(b.x,foot);
  c.transform(1,0,sun.slope,-sun.height,0,0);
  c.globalAlpha=sun.shadow;
  c.drawImage(p.shade,p.x-b.x-4*pad,-p.h-4*pad,p.shade.width*4,p.shade.height*4);
  c.restore();
}

function mirror(c,p,sun,time,thin){
  const height=Math.min(144,p.h*sun.depth);
  const steps=thin?5:12,d=height/steps;
  c.save();c.imageSmoothingEnabled=true;c.translate(p.x,p.base-1);c.scale(1,-1);
  for(let i=0;i<steps;i++){
    const a=1-i/steps;
    const offset=Math.sin(p.x*.2+time*2+i*1.41)*(.5+2*(1-a));
    c.globalAlpha=sun.reflection*a*a;
    c.drawImage(p.image,0,p.image.height*a-p.image.height/steps,p.image.width,p.image.height/steps,
      offset,-(i+1)*d,p.w,d+.8);
  }
  c.restore();
}

// A periodic displacement field focuses rays from the rippled surface on
// the floor. Bin the refracted samples once and move two copies at different
// speeds. Matching phases on the edges keep the tile seamless.
export function causticTile(size=128){
  const step=Math.PI*2/size,focus=new Float32Array(size*size);
  const wrap=i=>(i%size+size)%size;
  for(let j=0;j<size*2;j++)for(let i=0;i<size*2;i++){
    const u=i*.5*step,v=j*.5*step;
    const a=4.7*Math.sin(3*u+2*v),b=3.4*Math.cos(4*v-u),d=2.3*Math.sin(5*u-3*v);
    const x=i*.5+size*(a-b*.3+d)*.012;
    const y=j*.5+size*(a*.67+b-d*.6)*.012;
    const x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0;
    for(let n=0;n<2;n++){
      const index=wrap(y0+n)*size,weight=n?fy:1-fy;
      focus[index+wrap(x0)]+=(1-fx)*weight;
      focus[index+wrap(x0+1)]+=fx*weight;
    }
  }
  const bytes=new Uint8ClampedArray(size*size*4);
  for(let k=0;k<focus.length;k++){
    const i=4*k;
    bytes[i]=142;bytes[i+1]=255;bytes[i+2]=239;
    bytes[i+3]=Math.min(126,Math.max(0,focus[k]-3.4)*7);
  }
  return bytes;
}

function glints(ctx,storage,viewport,time,sun,thin){
  if(!storage.pattern){
    const c=surface(storage.doc,128,128);
    const img=c.createImageData(128,128);
    img.data.set(causticTile());
    c.putImageData(img,0,0);
    storage.pattern=ctx.createPattern(c.canvas,'repeat');
  }
  if(!storage.pattern)return;
  ctx.save();
  ctx.globalCompositeOperation='screen';
  ctx.fillStyle=storage.pattern;
  for(let j=0;j<(thin?1:2);j++){
    const sx=j?2:3,sy=j?2:1.75;
    const x=(j?-5.7:8.1)*time%(128*sx),y=(j?3.7:-5.2)*time%(128*sy);
    ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);
    ctx.globalAlpha=sun.caustics*(j?.22:.39);
    ctx.fillRect((viewport.x-x)/sx,(viewport.y-y)/sy,viewport.w/sx,viewport.h/sy);
    ctx.restore();
  }
  ctx.restore();
}

// Draw all projected light below signs, interactables and characters. The
// tint is a separate pass immediately after its own, depth-sorted building.
// A camera crop and a small first-frame quota apply during free exploration.
// The surveyor's static plates request all enabled layers in the same call.
export function streetLight(ctx,district,layout,climate,options={}){
  const doc=ctx.canvas?.ownerDocument;
  const mask=options.mask??sceneEffects(doc?.documentElement);
  if(!mask||!climate||!doc?.createElement||!district.place?.biome){
    frames.delete(ctx);
    return null;
  }
  const dataset=doc.documentElement?.dataset;
  const thin=options.thin??dataset?.gameQuality==='performance';
  const weather=options.weather??dataset?.gameWeather!=='0';
  const time=options.still?0:options.time||0;
  const view=options.view||{x:0,y:0,w:district.worldW,h:district.worldH};
  const sun=streetSun(climate,weather);
  let cache=frames.get(ctx);
  if(!cache||cache.id!==district.id){
    cache={id:district.id,doc,sampler:surface(doc,1,1),props:new Map()};
    frames.set(ctx,cache);
  }
  if((mask&AIR)&&sun.caustics)glints(ctx,cache,view,time,sun,thin);
  const shadows=mask&RELIEF,gloss=(mask&REFLECTION)&&sun.reflection;
  const lamps=mask&BLOOM;
  if(!shadows&&!gloss&&!lamps)return null;
  const plates=new Map();
  let budget=options.budget??Infinity;
  for(const b of layout.landmarks){
    if(!standing(b))continue;
    const y=anchor(b);
    if(b.x+b.w*.7+215<view.x||b.x-b.w*.7-215>view.x+view.w||
       y+240<view.y||y-b.h-420>view.y+view.h)continue;
    const active=!!options.calibrated?.has(b.id);
    if(cache.props.get(b.id)?.active!==active&&budget--<=0)continue;
    const p=silhouette(cache,district,b,active);
    if(!p)continue;
    plates.set(b.id,p);
    if(shadows)cast(ctx,b,p,sun);
    if(gloss)mirror(ctx,p,sun,time,thin);
    if(lamps&&sun.glass>.04&&b.kind!=='planter'){
      const spread=Math.min(170,p.w*.62);
      ctx.save();ctx.globalCompositeOperation='screen';
      pool(ctx,b.x,p.base,spread,Math.min(73,p.h*.35),sun.light,sun.glass*.36);
      ctx.restore();
    }
  }
  return {plates,sun,lamps};
}

export function shadeFacade(ctx,lights,b,player){
  if(!lights?.lamps||lights.sun.glass<.02)return;
  const p=lights.plates.get(b.id);
  if(!p)return;
  // Do not fill the cutaway behind the player with an opaque duplicate.
  if(player&&player.x>=p.x-36&&player.x<=p.x+p.w+36&&
    player.y+FOOT>=p.y-22&&player.y+FOOT<=p.base+48)return;
  ctx.save();
  ctx.imageSmoothingEnabled=true;
  ctx.globalAlpha=lights.sun.glass;
  ctx.drawImage(p.tint,p.x,p.y,p.w,p.h);
  ctx.restore();
}
