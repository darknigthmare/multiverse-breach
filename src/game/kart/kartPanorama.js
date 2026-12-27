import { districtHorizon } from '../architecturalHorizons.js';
import { paintRooftops } from '../rooftopArt.js';
import { paintHorizonLandmark } from '../horizonLandmarks.js';
import { landscapeBrushes } from '../horizonBrushes.js';
import { courtGlass } from '../mosaicCourtGlass.js';

// A seamless cylindrical strip. The middle meridian is fixed at the grid
// heading in both camera modes. Art is painted at track load, never per frame.
export const horizonWidth=2048,horizonHeight=256;
const tau=Math.PI*2;
export function panoramaSlot(view,gridHeading) {
  const turns=(view-gridHeading)/tau+.5;
  return turns-Math.floor(turns);
}
function townCrest(c,world,color) {
  const pane=courtGlass(world);
  if(!pane.length)return;
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){
    if(pane[y]&(1<<(8-x))){
      c.fillStyle=y<4?'#fff5cd':color;c.fillRect(x*3-13.5,y*3-13.5,2.95,2.95);
    }
  }
}

function fleetBasin(b){
  // The farther breakwater steps down behind the three hulls. Stone fingers
  // on either bank carry the lamps and give the water a readable scale.
  const {deep,ink,fire,accent,dusk,night,light,poly,rect,line,path,glow,linear}=b;
  path(dusk,'M-135 126 L-98 113 L-71 108 L-62 102 L-41 105 L-36 101 L-25 105 L18 105 L48 99 L61 104 L77 107 L126 126Z');
  path(linear([fire,dusk,night,deep],106,126),
    'M-152 126 L-97 119 L-64 114 L-42 106 L47 106 L82 117 L138 126Z');
  for(let i=0;i<80;i++){
    const x=Math.sin(47*i)*(26+22*Math.cos(i*13)),y=106.6+(i*.22);
    rect([accent,fire,light,deep][i%4]+'ba',x,y,1+i%7,.55);
  }
  for(const d of [-1,1]){
    b.c.save();b.c.scale(d,1);
    const x=d===1?54:63;
    poly(deep,39,119,x-9,108,x,108,x+6,103,x+18,108,x+30,106,x+39,118,153,126,37,126);
    poly(night,44,124,59,115,79,119,90,114,112,123,136,126,44,126);
    poly(ink,x-3,109,x-1,94,x+1,94,x+3,109);
    poly(accent,x-2,107,x-1,94,x,94,x-.5,107);
    rect(ink,x-2,93,4,2);
    rect(fire,x-1.6,90,3.2,3);
    poly(ink,x-2,90,x,87,x+2,90);
    glow(x,91,8,fire,.8);
    line(deep,1,18,119,44,117);
    for(let i=0;i<7;i++){
      rect(ink,19+i*4,118-i*.32,1,6);
      rect(i%2?fire:accent,18+i*4,117-i*.32,2,.77);
    }
    b.c.restore();
  }
}

// Give the monument a continuous footing where the sky meets the 3D ridge.
// Mist districts keep their floating docks. The archipelago has its own swell.
function foothills(b,design,c,center,base){
  const [,dusk,fog,accent,fire,deep]=design.palette;
  const {path,ellipse,rect,line}=b;
  c.save();
  c.translate(center,0);
  if(design.basin==='mist'){
    for(let i=-6;i<=6;i++){
      ellipse(fog+'68',i*9,120+Math.cos(i*3)*1.5,18,3+Math.sin(i*2));
      ellipse(dusk+'5b',i*9,123,15,2);
    }
  }else if(design.key==='fleet'){
    fleetBasin(b);
  }else if(design.key==='barque'){
    path(deep+'dd','M-94 126 Q-46 114 0 116 T94 126Z');
    for(let i=0;i<34;i++){
      const x=Math.sin(1.63*i)*(31+i),y=117+i*.22;
      rect([accent,fire,fog][i%3]+'b2',x,y,3+i%9,.53);
    }
  }else{
    c.translate(0,base);
    const bottom=126-base;
    b.poly(deep+'ef',-96,bottom,-56,0,-38,-4,-27,-3,-12,-6,39,-4,52,1,86,bottom);
    for(let i=-9;i<=9;i++){
      const x=i*6;
      if(['spire','city','expo','port'].includes(design.basin)){
        const h=7+Math.sin(i*1.9)*5;
        rect(dusk,x,-h,5,h+5);
        for(let j=0;j<h-1;j+=2.2)line(i%2?fire:accent,.76,x+1,-h+1+j,x+4,-h+1+j);
      }else{
        b.poly(dusk,x-6,1,x,-6-Math.sin(i*4)*4,x+7,2);
      }
    }
  }
  c.restore();
}

export function paintRacePanorama(c,track,env,layer='all'){
  const world=track.universe;
  if(!world)return;
  const design=districtHorizon(world);
  const theme=env.theme;
  const {path,glow,ellipse,poly,rect,line,place,bulb,light}=landscapeBrushes(c,design||{
    sun:[0,0,0],focus:[0,0],palette:['#0c1833',env.sky,env.fog||'#afdbed',env.accent,'#ffb34e','#1a2c48'],key:world
  });
  const primary=design?.palette[3]||env.accent||'#70efff',dark='#17283d';
  let seed=21;
  for(const a of world)seed=(Math.imul(seed,41)+a.codePointAt(0))>>>0;
  const initial=seed;
  const random=(n=1)=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*n;
  const wide=design?.focus[0]>432?1:-1;
  c.save();
  // Twice as many texels vertically prevent thin lines from disappearing on
  // a shallow viewing angle. The bottom of the strip sits at the horizon.
  c.scale(1,2);
  if(layer==='all'||layer==='clouds'){
    const shade=['infernal','industrial','neon'].includes(theme)?'#c895bc':'#b0d1e8';
    const rounded=!['orbital','laboratory','clockwork'].includes(theme);
    for(let i=0;i<58;i++){
      const x=random(horizonWidth),y=8+random(96),r=13+random(75);
      c.save();c.globalAlpha=.16+random(.46);
      // Wrap every puff crossing the texture seam. No image copy or readback.
      for(const delta of [0,x<r?2048:x+r>2048?-2048:null]){
        if(delta==null)continue;
        place(x+delta,y,()=>{
          path(shade,'M-1 0 Q-.6 -.4 -.31 -.24 Q-.24 -.74 -.01 -.62 Q.3 -.87 .45 -.31 Q.87 -.38 1 0Z');
          path('#fff8dc','M-.72 -.17 Q-.43 -.72 -.28 -.43 Q-.13 -1.05 .03 -.8 Q.28 -1 .43 -.48 L.75 -.2 Q.31 -.55 .11 -.25Z');
          rect(light,-.45,.12,1.08,.055);
        },r,0,rounded?Math.max(3,r*.24):3);
      }
      c.restore();
    }
    for(let j=0;j<20;j++){
      const x=35+random(1960),y=35+random(51),s=.52+random(.7);
      place(x,y,()=>{
        if(['ocean','forest','coast','ruins','castle'].includes(theme)) {
          path(dark+'99','M-6 0 Q-3 -1 0 2 Q4 -2 6 -1 Q3 1 0 4 Q-2 1 -6 0Z');
        }else{
          line(primary,1,-9,4,0,0,7,2);ellipse(light,0,0,1.1);
        }
      },s);
    }
  }
  seed=initial;
  if(layer==='all'||layer==='beacons'){
    for(let i=0;i<5;i++){
      const x=[171,599,1024-wide*144,1552,1878][i]+random(34)-17;
      const y=76+random(18),s=(i===2?.42:.51)+random(.15);
      place(x,y,()=>{
        const balloon=['coast','ocean','forest','snow','castle','desert','ruins'].includes(theme);
        if(balloon){
          path(dark,'M-26 -5 C-28 -44 30 -44 26 -5 Q22 14 9 23 H-9 Q-24 13 -26 -5Z');
          path(primary,'M-21 -12 Q-20 -32 0 -33 Q25 -31 24 -7 C21 -21 -12 -27 -21 -12Z');
          path(primary,'M-25 -5 Q-16 20 -4 21 Q-33 10 -25 -5Z M25 -5 Q16 20 4 21 Q33 10 25 -5Z');
          for(const d of [-1,1])line(dark,1.5,d*9,21,d*5,31);
          rect(dark,-7,31,14,7);bulb(0,29,2.6);
        }else{
          glow(0,0,42,primary,.6);
          poly(dark,-28,-14,0,-29,28,-14,28,14,0,29,-28,14);
          line(primary,2.5,-28,-14,0,-29,28,-14,28,14,0,29,-28,14,-28,-14);
          ellipse(primary,0,0,40,9,1,-.28);
          bulb(34,-14,2.5,light);
        }
        townCrest(c,world,primary);
      },s);
    }
  }
  if(design&&(layer==='all'||layer==='monument')){
    const b=landscapeBrushes(c,design);
    // Floating cities hang below their anchor. Preserve the vertical gap
    // between them and the ground line of the corresponding city painting.
    const base=design.key==='fleet'?107:119+Math.min(0,design.focus[1]-207)*.252;
    const center=1024+wide*78;
    if(design.room){
      // A wider angular span for the three houses. Their bases meet the same
      // ridge without covering the starting grid or the nearby beacons.
      c.save();c.translate(center-432*.31,124-256*.31);c.scale(.31,.31);
      paintRooftops(b,design);
      c.restore();
    }else{
      if(design.key==='fleet')c.globalAlpha=.77;
      foothills(b,design,c,center,base);
      c.save();c.translate(center,base);c.scale(.252,.252);
      paintHorizonLandmark(b,design.key);
      c.restore();
    }
  }
  c.restore();
}

// One turn occupies roughly five chase-camera widths. Choose the backing
// resolution once at load time, independently of temporal frame adaptation.
export function panoramaScale(width,limit=4096){
  if(limit<horizonWidth)return 0;
  if(width>1400&&limit>=8192)return 4;
  return width>520&&limit>=4096?2:1;
}

export function racePanorama(track,env,doc=globalThis.document,scale=1){
  if(!track.universe||!doc?.createElement||typeof Path2D==='undefined')return null;
  const image=doc.createElement('canvas');
  image.width=horizonWidth*scale;image.height=horizonHeight*scale;
  const c=image.getContext('2d');
  if(!c)return null;
  c.scale(scale,scale);
  paintRacePanorama(c,track,env);
  return image;
}

export function projectPanorama(c,image,yaw,width,horizon){
  // The legacy rear camera covers about 1.65 radians. Cut at the seam in UV,
  // not in screen pixels, so the surrounding strip wraps without a gap.
  if(!image||!horizon)return;
  const span=horizonWidth*1.65/tau,mid=panoramaSlot(yaw,0)*horizonWidth;
  const start=(mid-span*.5+horizonWidth)%horizonWidth;
  const first=Math.min(span,horizonWidth-start),right=width*(first/span);
  const height=Math.min(horizon,width*128/span);
  c.save();c.globalAlpha=.82;c.imageSmoothingEnabled=true;
  const scale=image.width/horizonWidth;
  c.drawImage(image,start*scale,0,first*scale,image.height,0,horizon-height,right,height);
  if(span-first>.001)c.drawImage(image,0,0,(span-first)*scale,image.height,right,horizon-height,width-right,height);
  c.restore();
}
