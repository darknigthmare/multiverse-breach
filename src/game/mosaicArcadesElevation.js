import { drawOuterLandmark } from './mosaicOuterArchitecture.js';
import { MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';
import { ink, paper, sun, box, panel, glow } from './mosaicArcadesPaint.js';

// These are the buildings seen on foot, on a separate pixel layer with the
// pavement as its baseline. No part of a distant view adds a collision cell.
export function elevation(c,world,biome,group,k,x,baseline,width,height,label=world){
  const district={universe:world,place:{biome,name:label}};
  const prop={id:'outer-'+group+'-'+k,x,y:baseline-MOSAIC_PERSON_FOOT_OFFSET-height/2,w:width,h:height};
  drawOuterLandmark(c,district,prop,0,{reducedMotion:true});
}

// Recessed windows in the shops, station bays and challenge rooms. Outer
// silhouettes and local masonry stay readable while the player walks past.
export function streetWindow(c,world,biome,k,x,y,w,h,trim){
  c.save();
  c.translate(x,y);
  c.beginPath();c.rect(0,0,w,h);c.clip();
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,ink);g.addColorStop(1,trim);
  box(c,0,0,w,h,g);
  const mid=Math.round(w*.5);
  for(let i=0;i<5;i++){
    const u=(i+1)*w/6|0;
    box(c,u-4,h-6-(i*11%7),10,14,'#1518348d');
  }
  const ratio=k===2?.75:.61;
  elevation(c,world,biome,['spire','hall','workshop'][k],k,mid,h-2,Math.round(h*ratio),Math.round(h*ratio*.55));
  box(c,0,0,2,h,ink);box(c,w-2,0,2,h,ink);
  for(const a of [1,h-3])box(c,0,a,w,2,ink);
  for(let i=0;i<4;i++)box(c,5+i,4,1,h-7,'#e0efff1f');
  c.restore();
}

// Three marked elevations frame each station bay. Views are baked once
// into the cached floor, independent of the animated train and attendants.
export function stationVista(c,plan,stop,x){
  const world=plan.room.world,trim=plan.palette[3];
  for(const side of [-1,1]){
    const center=x+side*87;
    const k=side<0?stop.k:(stop.k+1)%3;
    panel(c,center-35,3,70,53,ink,trim);
    streetWindow(c,world,plan.biome,k,center-32,6,64,47,trim);
    for(const dir of [-1,1]){
      const u=center+dir*31;
      box(c,u,3,2,51,ink);
      panel(c,u-3,33,8,13,trim,paper);
      box(c,u,35,2,7,sun);glow(c,u,39,14,trim);
    }
  }
}
