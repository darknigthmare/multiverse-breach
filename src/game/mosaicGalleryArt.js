import { paintDistrictSky } from './districtSkyline.js';
import { districtSiteFor } from './districtRpgSites.js';
import { elevation } from './mosaicArcadesElevation.js';
import { paintSeal, districtSeal } from './mosaicArcadesSign.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';
import { courtFor, courtWidth, courtX, courtY } from './mosaicArcadesCourt.js';
import { galleryGoal, galleryStair } from './mosaicGallery.js';
import { walkerPose } from './crossingWalker.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { ink, paper, mint, sun, red, box, panel, gem, glow, resident } from './mosaicArcadesPaint.js';

const px=p=>16+courtX(p)*32,py=p=>96+courtY(p)*32;
const copper='#c37748',bronze='#7c4043',timber='#644035',jade='#48c986',blue='#6ddff8';
const crest=[
  [42,127,99,65,99,127,42],[8,28,8,73,107,62,8],[54,73,107,73,107,73,127],
  [28,62,85,85,85,62,8],[3,71,110,60,8,28,42],[28,34,69,73,81,34,28],
  [15,9,9,9,57,123,54],[8,12,46,127,119,54,28],[28,48,96,96,99,62,28],
  [8,127,73,73,73,34,28]
];

function rosette(c,x,y,theme,trim){
  for(const [j,row] of crest[theme].entries())for(let i=0;i<7;i++){
    if(row&(1<<(6-i)))box(c,x-10+i*3,y-10+j*3,3,3,i+j>6?trim:paper);
  }
}
function ring(c,x,y,r,t){
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24;
    box(c,x+Math.round(r*Math.cos(a))-1,y+Math.round(r*Math.sin(a))-1,2,2,t);
  }
}
function lamp(c,x,y,trim){
  panel(c,x-6,y-9,13,19,ink,trim);
  box(c,x-4,y-6,9,12,sun);box(c,x-2,y-5,3,9,paper);
  for(const d of [-1,1])box(c,x-8,y+9*d,17,2,trim);
  glow(c,x,y,25,sun);
}

// Ten styles of north window. The order and height of the actual skyline
// depend on the three stalls, not on the character list or current time.
function windows(c,plan,g){
  const [stone,base,edge,trim]=plan.palette,world=plan.room.world;
  const sky=c.canvas.ownerDocument.createElement('canvas');
  sky.width=432;sky.height=144;
  paintDistrictSky(sky.getContext('2d'),districtSiteFor(world));
  c.drawImage(sky,0,0,544,110);sky.width=0;
  for(let j=0;j<3;j++){
    const x=104+168*j;
    const stall=g.stalls[j],k=courtX(stall.actor),depth=courtY(stall.actor);
    elevation(c,world,plan.biome,['spire','hall','workshop'][j],j,x-16,103,91,36+depth*2,stall.place[0]);
    elevation(c,world,plan.biome,['garden','workshop','courtyard'][j],j,x+48,104,57,26,stall.place[0]);
    box(c,x-82,0,164,101,'#09162a25');
    const theme=g.theme;
    for(const dir of [-1,1]){
      const u=x+dir*82;
      for(let n=0;n<40;n++){
        const widths=[
          Math.max(0,39-n),Math.max(0,18-Math.floor(n/2)),Math.round((40-n)**2/33),
          Math.max(0,64-6*Math.floor(n/3)),Math.round((40-n)**2/25),Math.round((40-n)**2/39),
          Math.max(0,60-11*Math.floor(n/7)),Math.max(0,39-n*2),Math.max(0,36-7*Math.floor(n/8)),Math.max(0,58-n*2)
        ];
        const w=widths[theme];
        box(c,dir===1?u-w:u,n,w,1,n<4?trim:n<8?edge:stone);
        if(w)box(c,dir===1?u-w:u+w-2,n,2,1,edge);
      }
      const left=x+dir*(47+(k%4)*4);
      box(c,left,0,3,104,ink);box(c,left,0,1,101,edge);
      const h=21+k+depth;
      box(c,left-2,0,2,h,ink);
      lamp(c,left-1,h,trim);
      for(let n=0;n<12;n++)box(c,x+dir*24-n,10+n*4,2,17,'#e4faff24');
    }
    if(theme===1 || theme===5){
      ring(c,x,45,41,stone);ring(c,x,45,43,edge);
    }else if(theme===2 || theme===3 || theme===9){
      for(const d of [-73,56]){
        panel(c,x+d,8,18,53,theme===9?bronze:base,trim);
        gem(c,x+d+9,60,8,trim);
        paintCourtGlass(c,world,x+d+9,44,1,trim,paper);
      }
    }else if(theme===4){
      for(let n=0;n<36;n++){
        const u=x+n*4-70,v=(n*31+k)%14;
        gem(c,u,v,8,'#2c6945');gem(c,u-1,v-1,4,jade);
        if(n%7===0)gem(c,u,v+7,3,sun);
      }
    }else{
      for(let n=0;n<13;n++)box(c,x-61+n*10,3,5,theme===6?8+(n*31+k)%14:5,n%2?edge:trim);
    }
    panel(c,x-18,0,37,33,stone,trim);
    rosette(c,x,16,theme,trim);
    panel(c,x-84,98,169,16,base,trim);
    for(let i=0;i<8;i++)box(c,x-78+20*i,102,14,7,stone);
  }
  for(const x of [18,188,356,526]){
    panel(c,x-10,0,21,111,base,trim);
    for(const d of [-6,-1,4])box(c,x+d,6,3,95,stone);
    for(const y of [2,85,96])panel(c,x-14,y,29,10,edge,trim);
  }
  paintSeal(c,districtSeal(world),272,89);
}

function fixture(c,x,y,key,pal){
  const [stone,base,edge,trim]=pal;
  if(key==='w'){
    box(c,x-16,y-16,32,32,'#113a54');
    for(let j=0;j<8;j++){
      box(c,x-15+(j*19+x)%24,y-12+j*3,6,1,j%3?'#2371a0':blue);
    }
    return;
  }
  box(c,x-13,y+8,28,7,'#040c19ad');
  panel(c,x-14,y+3,29,11,stone,edge);
  switch(key){
    case 'p':
      panel(c,x-11,y-4,23,14,bronze,copper);
      for(let j=0;j<5;j++){
        const u=x-10+j*5,v=y-6-(j*3+x)%8;
        gem(c,u,v,8,'#26654b');gem(c,u-2,v-2,5,jade);gem(c,u-1,v-4,2,sun);
      }
      break;
    case 'k':
      for(let j=0;j<3;j++){
        const u=x-12+j*8,v=y-21+((j*7+x)%10);
        panel(c,u,v,8,y+7-v,bronze,copper);
        for(const z of [v,y+2])panel(c,u-1,z,10,4,edge,paper);
        box(c,u+2,v+5,2,y-v-5,sun);
      }
      break;
    case 'o':
      box(c,x-2,y-14,4,22,edge);ring(c,x,y-7,13,trim);ring(c,x,y-7,8,edge);
      gem(c,x,y-7,6,sun);gem(c,x,y-7,3,paper);
      break;
    case 'r':
      for(let j=0;j<4;j++){
        const u=x+j*6-8,v=y-3-(j*9+x)%12;
        gem(c,u,v+4,10,stone);gem(c,u,v,8,edge);gem(c,u-2,v-1,4,trim);
      }
      break;
    case 'f':
      panel(c,x-12,y-3,25,11,bronze,copper);
      for(const d of [-8,-3,4,8]){
        const v=y-7-((d+9)*3%7);
        gem(c,x+d,v,8,red);gem(c,x+d,v+2,5,sun);
      }
      glow(c,x,y-8,20,sun);
      break;
    case 's':
      panel(c,x-15,y-20,31,31,timber,copper);
      for(const v of [-17,-4]){
        for(let j=0;j<6;j++)box(c,x-12+j*4,y+v+((j*y)%3),3,9,[red,trim,edge,paper][(j+x+y/8)%4]);
        box(c,x-13,y+v+10,27,2,copper);
      }
      break;
    case 'u':
      panel(c,x-14,y-17,29,19,ink,trim);
      for(let j=0;j<4;j++)box(c,x-10,y-13+3*j,6+(j*9+x)%12,1,j%2?mint:trim);
      panel(c,x-12,y+2,25,7,base,edge);
      for(let j=0;j<5;j++)box(c,x-9+j*4,y+4,3,2,paper);
      break;
    case 't':
      panel(c,x-9,y-19,19,27,base,trim);
      for(let d=-5;d<=5;d+=5)box(c,x+d,y-15,2,21,stone);
      panel(c,x-13,y-23,27,8,edge,paper);
      break;
    case 'g':
      panel(c,x-12,y-17,25,23,'#236180',blue);
      gem(c,x,y-6,8,trim);gem(c,x,y-6,4,paper);
      for(let d=-8;d<6;d+=4)box(c,x+d,y-14,2,17,'#ecffff4b');
      break;
    case 'l':
      box(c,x-2,y-12,5,19,edge);lamp(c,x,y-14,trim);
      break;
    case 'm':
      panel(c,x-12,y-22,25,32,ink,edge);
      ring(c,x,y-1,8,trim);ring(c,x,y-1,4,base);gem(c,x,y-1,2,mint);
      ring(c,x,y-15,4,edge);
      break;
    case 'd':
      panel(c,x-14,y-10,29,20,timber,copper);
      for(let i=-9;i<=9;i+=9)box(c,x+i,y-8,3,15,edge);
      box(c,x-13,y-2,27,2,ink);gem(c,x,y-1,4,sun);
      break;
    case 'h':
      panel(c,x-7,y-23,15,30,bronze,sun);
      for(let j=0;j<6;j++)box(c,x-9,y-18+j*4,19,3,j%2?red:sun);
      glow(c,x,y-9,16,sun);
      break;
    case 'v':
      box(c,x-9,y-25,3,33,edge);gem(c,x-8,y-25,3,sun);
      panel(c,x-6,y-24,20,20,bronze,sun);gem(c,x+3,y-13,6,paper);
      break;
  }
}

export function paintGalleryBase(c,plan){
  const g=courtFor(plan).gallery,[stone,base,edge,trim]=plan.palette;
  c.imageSmoothingEnabled=false;
  box(c,0,0,544,432,stone);
  for(let p=17;p<187;p++){
    const x=px(p),y=py(p),col=courtX(p),row=courtY(p);
    if(!col||col===16||row===10){
      panel(c,x-16,y-16,33,33,base,edge);
      panel(c,x-13,y-12,27,24,stone,trim);
      gem(c,x,y,8,edge);gem(c,x,y,4,trim);
      continue;
    }
    const aisle=row%3===0 || [5,6,10,11].includes(col);
    panel(c,x-16,y-16,33,33,aisle?stone:base,aisle?base:edge);
    if(aisle){
      for(const d of [-1,1])box(c,x-11,y+10*d,22,2,base);
      if(row%3===0)for(const d of [-12,11])gem(c,x+d,y,3,edge);
    }else{
      for(let i=0;i<4;i++)box(c,x-11+(i*29+p)%13,y-10+i*6,7,1,stone);
    }
  }
  windows(c,plan,g);
  for(const {at,key} of [...g.features].sort((a,b)=>a.at-b.at))fixture(c,px(at),py(at),key,plan.palette);
  for(const {actor,at} of g.stalls){
    const x=px(actor),y=py(actor);
    panel(c,x-42,y+1,85,15,base,trim);
    for(const d of [-38,-30,-22,19,27,35])box(c,x+d,y+4,4,8,edge);
    gem(c,x,py(at),15,edge);gem(c,x,py(at),12,stone);
    rosette(c,x,py(at),g.theme,trim);
  }
  panel(c,252,366,41,43,ink,blue);
  for(let i=0;i<5;i++)panel(c,256,370+i*7,33,7,edge,blue);
}

export function galleryPeople(c,plan,g,s,tick){
  const goal=galleryGoal(g,s),[,base,,trim]=plan.palette;
  for(const {actor,k,at} of g.stalls){
    const x=px(actor),y=py(actor);
    const active=goal.k===k,done=s.favor===4 || (k===1?s.favor>=3:k===s.wing*2&&s.favor>0);
    c.save();c.translate(x,y+4);c.scale(1.25,1.25);
    resident(c,0,0,(g.theme+k*2)%6,trim,active?false:done?true:null,Math.round(2*Math.sin(tick*.12)));
    c.restore();
    panel(c,x-15,y+3,31,13,base,trim);
    paintCourtGlass(c,plan.room.world,x,y+9,1,active?sun:trim,paper);
    if(active){
      glow(c,x,py(at),24,sun);
      for(const d of [-1,1])for(let n=0;n<6;n++)box(c,x+d*(14-n),py(at)-n,2,2*n+1,sun);
    }
  }
}

export function paintGallery(c,plan,s,base,outfit,from,mix,tick){
  const g=courtFor(plan).gallery;
  c.imageSmoothingEnabled=false;
  c.drawImage(base,0,0);
  for(const {at,key} of g.features){
    const x=px(at),y=py(at);
    if(key==='w')box(c,x-8+Math.round(6*Math.cos(tick*.07+at)),y-6,8,1,blue);
    if(key==='o')gem(c,x+Math.round(12*Math.cos(tick*.04)),y-7+Math.round(12*Math.sin(tick*.04)),3,mint);
    if(key==='u')box(c,x+8,y+4,3,2,Math.sin(tick*.1+at)>0?sun:mint);
  }
  galleryPeople(c,plan,g,s,tick);
  const x=Math.round(px(from)*(1-mix)+px(s.court.at)*mix);
  const y=Math.round(py(from)*(1-mix)+py(s.court.at)*mix);
  if(s.favor===4)glow(c,px(galleryStair),py(galleryStair),38,mint);
  box(c,x-11,y+5,23,7,'#04091997');
  c.save();c.translate(x,y-2);c.scale(.54,.54);
  paintScout(c,outfit,walkerPose(from,s.court.at,courtWidth,mix,s.carry?9:0,false));c.restore();
  if(s.favor===3){
    panel(c,x+7,y-10,13,13,copper,sun);box(c,x+12,y-9,3,11,paper);
  }
}
