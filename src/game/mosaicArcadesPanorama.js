import { courtDrawing } from './mosaicCourtDrawings.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';
import { paintDistrictSky } from './districtSkyline.js';
import { districtSiteFor } from './districtRpgSites.js';
import { box,panel,gem,ink,paper,sun,red } from './mosaicArcadesPaint.js';

export const landmarks={
  a:'Aqueduc',b:'Bastion',c:'Beffroi',d:'Rotonde',f:'Fonderie',g:'Serre',
  h:'Hangar',i:'Immeuble',j:'Pagode',l:'Phare',n:'Scène',o:'Observatoire',
  p:'Palais',q:'Port',r:'Ruines',t:'Tour de guet',v:'Maisons',x:'Relais'
};

function building(c,key,plan,shop){
  const [stone,base,edge,trim]=plan.palette;
  const h=35+shop.roof*4;
  const rect=(x,y,w,d,color=stone)=>box(c,x,-y,w,d,color);
  const wall=(x,y,w,d=y)=>panel(c,x,-y,w,d,base,trim);
  const windows=(x,y,count,w=3)=>{
    for(let i=0;i<count;i++)rect(x+5*i,y,w,4,(i+shop.roof+y)%3?sun:stone);
  };
  function dome(x,y,r){
    for(let j=0;j<=r;j++){
      const n=Math.floor(Math.sqrt(r*r-j*j));
      rect(x-n,y+j,2*n+1,1,edge);rect(x-n,y+j,1,1,trim);
      rect(x+Math.floor(n/3),y+j,Math.floor(2*n/3),1,stone);
    }
  }
  function spire(x,y,r){
    for(let j=0;j<r;j++){
      rect(x-j,y+2*(r-j),1+j*2,2,stone);
      rect(x-j,y+2*(r-j),1,2,trim);
    }
    rect(x,y+2*r+4,1,6,sun);
  }
  switch(key){
  case 'a':
    wall(-35,h,70);
    for(const x of [-23,0,23]){
      for(let j=0;j<10;j++)rect(x-j,h-7-j,2*j+1,h-7-j,ink);
      rect(x-9,h-3,18,2,edge);
    }
    break;
  case 'b':
    wall(-31,30,62);
    for(const x of [-28,10]){
      wall(x,h,18);
      for(let j=0;j<3;j++)wall(x+j*7-1,h+6,6,9);
      windows(x+3,h-9,3,2);
    }
    break;
  case 'c':
    wall(-12,h,24);spire(0,h,12);
    gem(c,0,13-h,11,ink);gem(c,0,13-h,9,paper);
    rect(0,h-7,1,6,ink);rect(0,h-13,5,1,ink);
    break;
  case 'd':case 'o':
    wall(-20,h,40);dome(0,h,20);
    if(key==='o'){
      for(let i=0;i<14;i++)rect(8+i*2,h+6+i,5,8,ink);
      rect(34,h+21,4,10,trim);
    }else spire(0,h+18,5);
    windows(-16,h-5,7);break;
  case 'f':
    for(let i=0;i<3;i++){
      const x=-27+i*22,n=h+(i+shop.k)%3*8;
      wall(x,n,11);rect(x-1,n-3,13,4,red);rect(x-1,n-10,13,4,red);
    }
    wall(-32,26,64);windows(-27,22,11);break;
  case 'g':case 'h':
    wall(-28,29,56);dome(0,29,27);
    if(key==='g'){
      for(let i=-4;i<=4;i++)rect(i*6,54-i*i,2,54-i*i,trim);
      rect(-26,38,53,2,trim);windows(-24,23,10);
    }else{
      wall(-34,28,68,6);rect(-20,22,40,22,ink);
      rect(-24,32,5,3,red);rect(19,32,5,3,red);
    }
    break;
  case 'i':case 'n':
    for(let i=-1;i<=1;i++){
      const n=h+(i===0?17:i*8),x=19*i-10;
      wall(x,n,20);
      for(let j=6;j<n-4;j+=7)windows(x+4,n-j,3);
      if(key==='n')rect(x+2,n-2,3,n-3,i?red:trim);
    }
    if(key==='n')wall(-30,34,60,8);
    break;
  case 'j':
    for(let j=0;j<3;j++){
      const w=30-6*j,y=18+j*17;
      wall(-w+9,y,2*w-18,18);windows(-w+12,y-5,Math.floor((2*w-20)/5));
      for(let k=0;k<6;k++)rect(-w+k*2,y+2*k,w*2-k*4,2,k?stone:trim);
      for(const d of [-1,1])rect(d*w-1,y+4,3,5,sun);
    }
    spire(0,62,6);break;
  case 'l':case 't':
    wall(-8,h,16);
    for(let j=10;j<h;j+=13)rect(-7,j,14,4,key==='l'?red:edge);
    wall(-15,h+15,30,18);windows(-11,h+10,5);
    if(key==='l')spire(0,h+14,9);
    else wall(-18,h+18,36,6);
    break;
  case 'p':case 'r':
    for(let i=-3;i<=3;i++){
      const y=key==='r'?h-(Math.abs(3*i+shop.roof)%4)*7:h;
      wall(i*9-3,y,7);wall(i*9-4,y+4,9,7);
    }
    if(key==='p')for(let j=0;j<12;j++)rect(-34+j*3,h+j+4,69-6*j,1,j===0?trim:edge);
    break;
  case 'q':
    rect(-2,h+12,3,h+12);
    for(let j=0;j<25;j++){
      rect(1,h+8-j*2,j+1,2,j%5?paper:trim);
      rect(-j-2,h-j*2,j,2,j%4?edge:trim);
    }
    wall(-32,17,64,10);break;
  case 'v':
    for(const i of [-1,1,0]){
      const x=i*21,y=i?21:h-9;
      wall(x-10,y,21);spire(x,y,13);windows(x-7,y-6,3);
    }
    break;
  case 'x':
    for(let j=0;j<8;j++)wall(-j-3,64-j*8,j*2+6,10);
    for(let j=0;j<18;j++)rect(-17+j,65-j,36-2*j,2,edge);
    rect(-1,76,3,19);rect(-2,77,5,4,red);
    break;
  }
  wall(-16,19,32,22);
  panel(c,-7,-17,15,16,stone,trim);
  paintCourtGlass(c,plan.room.world,0,-10,1,sun,paper);
}

export function paintArcadePanorama(c,plan){
  paintDistrictSky(c,districtSiteFor(plan.room.world));
  const types=courtDrawing(plan.room.world)[1];
  for(const shop of plan.shops){
    c.save();c.translate(87+129*shop.k,133);
    building(c,types[shop.k],plan,shop);
    c.restore();
  }
}
