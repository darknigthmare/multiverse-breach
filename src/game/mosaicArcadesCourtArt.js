import { courtWidth, courtX, courtY, courtTile, courtFor, courtOpen, courtGoal, courtDoors } from './mosaicArcadesCourt.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';
import { elevation } from './mosaicArcadesElevation.js';
import { paintDistrictSky } from './districtSkyline.js';
import { districtSiteFor } from './districtRpgSites.js';
import { walkerPose } from './crossingWalker.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { box, panel, badge, glow, sun, mint, red, ink, gem, paper } from './mosaicArcadesPaint.js';

const px=p=>16+courtX(p)*32,py=p=>96+courtY(p)*32;
const ember='#ffab7c',water='#225273';
export function courtPick(x,y){
  if(x<0||x>=544||y<80||y>=432)return -1;
  return courtTile(Math.floor(x/32),Math.floor((y-80)/32));
}
function pillar(c,x,y,base,stone,trim,h=38){
  box(c,x-11,y+9,27,6,'#010818ab');
  panel(c,x-12,y+4,25,9,stone,trim);
  panel(c,x-9,y+8-h,19,h,base,trim);
  for(let j=0;j<3;j++)box(c,x-6+j*5,y+11-h,2,h-7,stone);
  panel(c,x-13,y+2-h,27,8,base,trim);
  panel(c,x-10,y-h-2,21,5,ink,paper);
}
function gear(c,x,y,color,t){
  for(let j=0;j<8;j++){
    const a=t+j*Math.PI/4;
    box(c,x-3+Math.round(10*Math.cos(a)),y-3+Math.round(10*Math.sin(a)),6,6,color);
  }
  gem(c,x,y,12,color);gem(c,x,y,8,ink);gem(c,x,y,4,sun);
}
function gallery(c,plan,room){
  const [stone,base,,trim]=plan.palette,world=plan.room.world;
  const sky=c.canvas.ownerDocument.createElement('canvas');
  sky.width=432;sky.height=144;
  paintDistrictSky(sky.getContext('2d'),districtSiteFor(world));
  c.drawImage(sky,0,0,544,112);
  sky.width=0;
  for(let j=0;j<5;j++){
    const x=48+112*j;
    if(j!==2)elevation(c,world,plan.biome,['workshop','spire','','hall','garden'][j],j,x,105,87,46,plan.name[0]);
    for(const d of [-1,1]){
      for(let n=0;n<16;n++){
        const w=Math.round((16-n)**2/11);
        box(c,x+d*56-(d>0?w:0),n*3,w,3,stone);
      }
      pillar(c,x+d*56,90,base,stone,trim,91);
    }
    for(const u of [-35,35]){
      box(c,x+u,0,2,37,ink);
      panel(c,x+u-5,31,12,17,base,trim);
      box(c,x+u-2,33,6,11,sun);glow(c,x+u,37,22,sun);
    }
  }
  panel(c,0,99,544,14,base,trim);
  for(let j=0;j<34;j++)box(c,3+j*16,104,11,5,stone);
  gem(c,272,54,56,ink);gem(c,272,54,52,trim);gem(c,272,54,48,base);
  panel(c,242,24,61,62,stone,trim);
  for(const d of [-1,1])for(const e of [-1,1])gem(c,272+26*d,54+26*e,3,sun);
  paintCourtGlass(c,world,270,52,5,room.kind==='tide'?mint:ember,paper);
  glow(c,272,54,53,trim);
}

export function paintCourtBase(c,plan){
  const room=courtFor(plan),[stone,base,edge,trim]=plan.palette;
  c.imageSmoothingEnabled=false;
  box(c,0,0,544,432,ink);
  for(let p=17;p<room.cells.length;p++){
    const x=px(p),y=py(p),t=room.cells[p];
    if(!courtX(p)||courtX(p)===16||courtY(p)===10){
      panel(c,x-16,y-16,32,33,base,trim);
      panel(c,x-13,y-13,26,25,stone,edge);
      gem(c,x,y,8,base);gem(c,x,y,4,trim);
      continue;
    }
    const aisle=courtY(p)%3===0 || courtX(p)%3===0;
    panel(c,x-16,y-16,33,33,aisle?base:stone,aisle?edge:base);
    if(aisle){
      box(c,x-14,y-14,29,26,'#00061570');
      for(const d of [-1,1])for(const e of [-1,1])box(c,x+10*d,y+10*e,2,2,trim);
      if(courtX(p)%3===0 && courtY(p)%3===0){
        gem(c,x,y,9,edge);gem(c,x,y,7,stone);gem(c,x,y,3,trim);
      }
    }else{
      for(let i=0;i<6;i++)box(c,x-14+((p*17+i*7)%21),y-13+i*5,5,1,base);
    }
    if(t==='~'||t==='='){
      box(c,x-16,y-16,32,32,water);
      box(c,x-16,y-16,32,32,'#07233863');
      if(room.cells[p-17]!=='~')box(c,x-16,y-16,32,6,ink);
      for(let j=0;j<9;j++)box(c,x-14+((p+j*37)%20),y-9+j*3,3+j,1,j%3?water:'#60abc8');
    }
    if(t==='#'||t==='|')pillar(c,x,y,base,stone,trim,t==='|'?32:25);
    if(t==='^'){
      panel(c,x-14,y-8,28,20,base,sun);
      for(let n=0;n<6;n++){
        const u=x-10+n*4,v=y-3-(n*7+p)%9;
        gem(c,u,v,8,'#15564e');gem(c,u-1,v-2,6,'#549868');
        gem(c,u,v-4,3,n%3?trim:sun);
      }
    }
    if(t==='*')panel(c,x-15,y-15,31,32,base,trim);
  }
  gallery(c,plan,room);
  for(const dir of [-1,1]){
    for(const y of [146,242,338])pillar(c,272+dir*255,y,base,stone,trim,56);
  }
  for(const x of [105,439])for(let row=0;row<85;row++){
    c.globalAlpha=.13*(85-row)/85;
    box(c,x+row-43,112+row*2,36,2,paper);
    box(c,x+row,112+row*2,8,2,paper);
  }
  c.globalAlpha=1;
}
function firefly(c,x,y,tick,color){
  const spread=4+Math.round(2*Math.cos(tick*.5));
  glow(c,x,y,25,color);
  for(const d of [-1,1]){
    gem(c,x+d*spread,y-2,5,paper);gem(c,x+d*spread,y-2,3,mint);
  }
  gem(c,x,y,5,ink);gem(c,x,y,3,color);
}
export function paintCourt(c,plan,s,base,outfit,from,mix,tick){
  const room=courtFor(plan),goal=courtGoal(room,s),[stone,,edge,trim]=plan.palette;
  const n=s.attuned||0,bob=Math.round(2*Math.sin(tick*.1));
  c.imageSmoothingEnabled=false;
  c.drawImage(base,0,0);
  for(const [p,t] of room.cells.entries()){
    const x=px(p),y=py(p);
    if(t==='*')gear(c,x,y,edge,tick*.02+p);
    if(t==='~')box(c,x-8+Math.round(Math.sin(p+tick*.1)*5),y+5+bob,10,1,'#93e4fe');
    if(t==='='){
      const pass=courtOpen(room,p,s.turn);
      for(let j=0;j<4;j++)panel(c,x-14,y-15+8*j,29,8,pass?edge:stone,pass?mint:red);
      if(!pass)badge(c,x,y,'×',red);
    }
  }
  for(const [j,p] of courtDoors.entries()){
    const x=px(p),y=py(p),open=s.overture||j===s.court.home;
    panel(c,x-15,y+9,31,32,stone,open?mint:red);
    badge(c,x,y+23,j+1,open?mint:red);
    if(open){
      glow(c,x,y+13,26,mint);
      for(let k=0;k<3;k++)box(c,x-8+k*3,y+10+k*2,16-6*k,1,mint);
    }
  }
  for(const [j,site] of room.sites.entries()){
    const done=(s.wing?2-j:j)<n;
    const x=px(site.at),y=py(site.at);
    const color=done?mint:goal.k===j?sun:trim;
    gem(c,x,y,16,ink);gem(c,x,y,14,color);gem(c,x,y,12,stone);
    badge(c,x,y,j+1,color);
    if(done)glow(c,x,y,24,mint);
  }
  const u=px(room.stage),v=py(room.stage);
  panel(c,u-15,v-13,31,28,ink,s.overture?mint:ember);
  paintCourtGlass(c,plan.room.world,u-1,v-1,2,s.overture?mint:ember,paper);
  for(let j=0;j<3;j++){
    gem(c,u-10+10*j,v+12,4,j<n?mint:stone);
    gem(c,262+j*10,95,5,j<n?mint:ink);
  }
  if(s.overture){
    glow(c,272,52,65,mint);glow(c,u,v,36,mint);
    badge(c,u+10,v-15,'H','#87d8ff');
    for(let i=0;i<28;i++){
      const x=(plan.stamp+i*59)%470,y=Math.floor((i*37+tick)%315);
      gem(c,x+36,380-y,2,i%2?mint:sun);
    }
  }else{
    const x=px(goal.at),y=py(goal.at),color=goal.ready?sun:red;
    glow(c,x,y-6,32,color);
    if(room.kind==='hunt' && !goal.stage)firefly(c,x,y-14+bob,tick,sun);
    else if(room.kind==='tide' && !goal.stage)gem(c,x,y-16+bob,6,mint);
    for(let k=0;k<6;k++)box(c,x-6+k,y-28+k+bob,13-k*2,1,color);
    if(!goal.ready)badge(c,x+12,y-11,goal.wait,red);
  }
  const x=Math.round(px(from)*(1-mix)+px(s.court.at)*mix);
  const y=Math.round(py(from)*(1-mix)+py(s.court.at)*mix);
  box(c,x-12,y+7,25,7,'#04091997');
  c.save();c.translate(x,y-2);c.scale(.54,.54);
  paintScout(c,outfit,walkerPose(from,s.court.at,courtWidth,mix,s.carry?9:0,false));c.restore();
  if(s.carry){glow(c,x+11,y-22,18,mint);gem(c,x+11,y-22,6,mint);gem(c,x+11,y-22,3,paper);}
}
