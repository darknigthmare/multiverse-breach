import { KartBudget } from './kartBudget.js';
import { panoramaScale } from './kartPanorama.js';

// The race simulation is always 960 by 540. The HUD is measured in CSS
// pixels and has a separate canvas, even when WebGL lowers its resolution.
export function raceHudSize(width,height,ratio=1){
  const density=Math.min(Math.max(1,ratio||1),2,2560/width,1920/height,
    Math.sqrt(3200000/(width*height)));
  return {width:Math.max(1,Math.round(width*density)),height:Math.max(1,Math.round(height*density))};
}

export function fitRaceHud(canvas,ctx,engine,viewport,ratio){
  const w=viewport.width||engine.width,h=viewport.height||engine.height;
  const {width,height}=raceHudSize(w,h,ratio);
  if(canvas.width!==width)canvas.width=width;
  if(canvas.height!==height)canvas.height=height;
  ctx.setTransform(width/engine.width,0,0,height/engine.height,0,0);
}

// View-local dimensions belong to the projection only. Reusing the engine
// as a prototype also shares its decoded assets, track and live inputs.
export function rearFrame({width,height,top=0,bottom=0,item}){
  const w=Math.max(648,540*width/height);
  const h=w*height/width,units=w/width;
  const reserved=width<height?Math.max(bottom+40,height-(item?.y??height)+6):bottom;
  const rearClearance=Math.min(h*.38,Math.max(92,reserved*units+15));
  const skyline=Math.min(h*.465,Math.max(h*.34,top*units+36));
  return {width:w,height:h,rearClearance,skyline};
}

const views=new WeakMap();
export function drawRearFrame(ctx,engine,guide,now=globalThis.performance?.now?.()){
  const canvas=ctx.canvas;
  const doc=canvas.ownerDocument;
  let v=views.get(engine);
  if(!v||v.track!==engine.track||v.doc!==doc){
    const view=Object.create(engine);
    v={view,doc,track:engine.track,budget:new KartBudget()};
    views.set(engine,v);
  }
  const {view,budget}=v;
  Object.assign(view,rearFrame(engine.overlayViewport));
  const tier=budget.sample(now,doc);
  // A slow device scales only the landscape, kart and particles. All type,
  // route hints, gauges and the map are drawn on the original foreground.
  const scale=Math.min(tier.scale,1152/canvas.height,2048/canvas.width);
  let draw=ctx;
  if(doc&&scale<.995){
    if(!v.back)v.back=doc.createElement('canvas');
    const w=Math.round(canvas.width*scale),h=Math.round(canvas.height*scale);
    if(v.back.width!==w)v.back.width=w;
    if(v.back.height!==h)v.back.height=h;
    draw=v.back.getContext('2d')||ctx;
  }
  const size=draw.canvas;
  const band=panoramaScale(size.width);
  if(band!==v.band){
    view.panorama2D=undefined;
    v.band=band;
  }
  draw.save();
  draw.setTransform(size.width/view.width,0,0,size.height/view.height,0,0);
  view.drawRaceCameraBackdrop(draw);
  view.drawRearRoad(draw,true,guide);
  view.drawRearPlayerKart(draw);
  view.drawSlipstreamWindLines(draw);
  draw.restore();
  if(draw!==ctx){
    ctx.save();
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(size,0,0,engine.width,engine.height);
    ctx.restore();
  }
}

export function pauseRearFrame(engine){
  views.get(engine)?.budget.interrupt();
}

// Map, route and charge use the measured edges of both DOM panels. The
// inventory, ghost clock and branch diagram have different heights.
export function raceOverlay({width,height,top=88,bottom=80,item},guide){
  const narrow=width<=480;
  const lane=width<=640;
  const available=(item?.y??height-bottom)-top-6;
  const compact=height<=500||height-top-bottom<265||available<(guide?132:94);
  const mapWidth=narrow?128:lane?132:150;
  const mapHeight=compact?Math.max(46,Math.min(72,Math.floor(available))):94;
  const minimap={x:width-mapWidth-12,y:top,width:mapWidth,height:mapHeight};
  const fullMap=guide&&!compact?{...minimap,height:mapHeight+38}:minimap;
  const gaugeWidth=Math.round(Math.min(180,Math.max(103,width*.292)));
  const x=12;
  const boost={x,y:Math.max(top,height-bottom-36),width:gaugeWidth,height:36};
  const signWidth=Math.min(minimap.x-22,Math.max(144,Math.round(width*.333)),270);
  return {compact,minimap,fullMap,boost,signWidth};
}
