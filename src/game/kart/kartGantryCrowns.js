import { ends,monumentKit } from './kartMonumentKit.js';
import { courtGlass } from '../mosaicCourtGlass.js';
import { districtHorizon } from '../architecturalHorizons.js';

// The sculpture occupies the lintel above the chequered line, not the
// driving clearance. All coordinates here are in metres above the lintel.
const crowns={
  nexus({hoop,rail,metal,deep,amber,tooth}){
    for(const dir of ends){
      rail([dir*20,1,0],[-dir*14,28,0],2.7,deep);
      rail([dir*20,1,3],[-dir*14,28,3],.65,metal);
    }
    hoop(0,15,0,17,14,2,4,amber,16);
    tooth(0,6,0,6,22,metal);
  },
  tide({drum,hoop,tooth,chain,amber,mint,pearl,deep}){
    for(const dir of [-1,0,1]){
      const x=dir*17,y=dir?12:19,r=dir?6:9;
      drum(x,0,0,2.4,y,deep,1.3);
      hoop(x,y,0,r,r,1.4,3,mint,14);
      hoop(x,y,0,r+2,r+2,.65,1,amber,14);
      tooth(x,y-r*.79,1,r*.48,r*1.6,pearl);
    }
    chain(.72,amber,[-22,10,0],[0,1,0],[22,10,0]);
  },
  bank({clock,rail,amber,metal,deep,box}){
    clock(0,2,0,24,24,7);
    for(const dir of ends){
      rail([dir*12,18,0],[dir*24,3,0],2.5,deep);
      rail([dir*12,17,3],[dir*24,2,3],.9,amber);
      for(let j=0;j<3;j++)box(dir*(16+4*j),0,0,2,10-3*j,6,metal);
    }
  },
  seeds({drum,ball,rail,tooth,round,mint,amber,deep}){
    drum(0,0,0,5,16,deep,1.8);
    ball(0,19,0,7,7,7,amber,8,3);
    for(const dir of ends){
      rail([0,5,0],[dir*14,12,0],1.7,mint);
      tooth(dir*15,6,0,5,16,mint);
      ball(dir*22,7,0,3,3,3,amber,6,2);
    }
    round(7,(a,b)=>rail([a*8,19+b*8,0],[a*11,19+b*11,0],.85,amber));
  },
  rental({box,rail,wall,metal,mint,amber,deep}){
    for(const dir of ends){
      wall(5,dir*14,2,0,9,16,5,deep,null);
      rail([dir*7,4,0],[dir*23,22,0],1.2,mint);
    }
    box(0,1,0,12,25,5,deep);
    for(let i=0;i<5;i++)box(0,4+i*4.5,0,14,1.6,6,i%2?metal:amber);
  },
  valves({capsule,rail,hoop,amber,deep,metal,round}){
    for(const dir of ends){
      capsule(dir*17,0,0,4,15,deep);
      rail([dir*21,2,0],[dir*30,8,0],1.3,amber);
    }
    hoop(0,14,0,11,11,2.8,5,amber,16);
    round(8,(a,b)=>rail([a*3,14+b*3,0],[a*14,14+b*14,0],1.35,metal));
    capsule(0,11,0,4,6,deep);
  },
  twin({hoop,rail,box,ball,metal,amber,mint,deep}){
    for(const dir of ends){
      const x=dir*11;
      hoop(x,13,0,10,10,1.8,4,dir>0?metal:amber,16);
      rail([x,13,0],[x+5*dir,20,0],.95,mint);
      rail([x,13,0],[x-3*dir,9,0],.84,mint);
      box(x,0,0,5,4,7,deep);
    }
    rail([0,6,0],[0,28,0],1,amber);
    ball(0,28,0,3,3,3,mint,6,3);
  },
  moor({rail,box,tooth,capsule,deep,mint,amber}){
    for(const dir of ends){
      rail([dir*22,0,0],[dir*9,13,0],2,deep);
      for(let n=0;n<3;n++)box(dir*(8+3*n),0,0,3,14-3*n,5,n%2?mint:amber);
      rail([dir*3,14,0],[dir*26,19,0],1,mint);
    }
    capsule(0,0,0,4,17,deep);tooth(0,17,0,3,12,amber);
  },
  expo({hoop,ball,drum,box,amber,deep,mint}){
    drum(0,0,0,6,10,deep,3);
    ball(0,16,0,7,7,7,mint);
    hoop(0,16,0,15,11,1.75,2,amber,15);
    for(const dir of ends)for(let k=0;k<4;k++){
      box(dir*(16+3*k),0,0,2,6+(k%2?3:7),4,k%2?mint:amber);
    }
  },
  barque({rail,hoop,drum,chain,ball,amber,deep,mint,pearl}){
    for(const dir of ends){
      chain(2.3,deep,[0,3,0],[dir*15,4,0],[dir*24,10,0],[dir*22,16,0]);
      rail([dir*6,7,1],[dir*22,13,1],.86,amber);
    }
    drum(0,0,0,6,10,mint,3);
    hoop(0,17,0,11,11,1.8,4,amber);
    ball(0,17,0,7,7,6,pearl,10,3);
  },
  forum({box,tooth,drum,rail,mint,deep,amber}){
    for(const dir of ends){
      for(const x of [10,17])drum(x*dir,0,0,2.1,14,amber,1.6,6);
      rail([0,24,0],[dir*24,14,0],1.6,mint);
    }
    box(0,12,0,43,3.8,9,deep);
    tooth(0,14,2,5,17,amber);
  },
  loom({box,rail,mint,pearl,deep,amber}){
    for(const dir of ends){
      box(dir*17,0,0,3,22,6,deep);
      box(0,dir>0?18:3,0,41,3,5,amber);
    }
    for(let k=-3;k<=3;k++){
      const c=[amber,pearl,mint][(3+k)%3];
      rail([k*4,4,2],[k*4,19,2],.78,c);
      rail([k*4,4,-2],[k*4,19,-2],.78,c);
    }
    rail([-21,3,0],[23,21,0],1,mint);
  },
  span({hoop,rail,chain,drum,tooth,deep,mint,amber}){
    for(const dir of ends){
      chain(2.2,deep,[0,8,0],[dir*8,15,0],[dir*14,22,0]);
      rail([dir*8,15,0],[dir*22,17,0],1.3,amber);
      for(const x of [3,11,21])tooth(dir*x,11,0,3,x>16?12:18,mint);
    }
    drum(0,0,0,6,16,deep,3);
    hoop(0,1,-1,22,11,2,4,amber,16,0,Math.PI);
  },
  terraces({box,tooth,ball,rail,deep,amber,mint}){
    for(let i=0;i<4;i++)box(0,i*3,0,46-9*i,3,10-i, i%2?mint:deep);
    for(const dir of ends){
      ball(dir*5,20,0,4,8,5,amber,7,3);
      tooth(dir*19,3,0,2.4,9,amber);
      rail([dir*12,6,0],[dir*15,14,0],.92,amber);
    }
  },
  parade({box,chain,drum,ball,amber,deep,mint}){
    for(const dir of ends){
      drum(dir*13,0,0,2.1,21,amber,1.8);
      chain(1.7,deep,[0,19,0],[dir*17,20,0],[dir*24,23,0]);
      ball(dir*18,9,0,3,5,3,mint,6,3);
    }
    box(0,14,0,42,2,6,amber);
    box(0,6,0,6,14,4,deep);box(0,7,0,3,10,5,mint);
  },
  bureau({rail,chain,box,ball,drum,amber,deep,mint}){
    for(const dir of ends){
      drum(dir*12,0,0,2,13,deep);
      for(let j=0;j<2;j++){
        const span=22-6*j,y=12+j*7;
        chain(1.8,amber,[0,y+6,0],[dir*span*.76,y,0],[span*dir,y+3,0]);
      }
      rail([dir*12,3,0],[dir*18,10,0],1,mint);
    }
    box(0,6,0,9,15,6,deep);ball(0,26,0,3,3,3,mint,6,2);
  },
  voice({hoop,rail,tooth,mint,amber,deep}){
    for(const dir of ends)for(let k=0;k<3;k++){
      const x=dir*(10+5*k);
      rail([x,1,0],[x,19-k*5,0],1.39,k%2?amber:deep);
    }
    hoop(0,15,0,13,13,1.2,4,amber,16);
    tooth(0,3,0,6,24,mint);
  },
  fleet({rail,quad,tri,chain,mint,amber,deep,pearl}){
    for(const dir of ends){
      chain(2.4,deep,[0,3,0],[dir*14,3,0],[dir*22,8,0]);
      const x=9*dir;
      rail([x,4,0],[x,dir<0?27:21,0],1,amber);
      const h=dir<0?26:20;
      for(const side of ends){
        quad([x-6,9,side],[x+5,9,side],[x+4,h-4,side],[x-5,h-4,side],pearl);
        tri([x,h,0],[x+8,h-1,0],[x,h-3,0],mint);
      }
    }
  },
  seals({box,hoop,round,rail,deep,mint,amber}){
    hoop(0,14,0,12,12,2,4,mint,14);
    round(7,(a,b)=>rail([a*9,14+b*9,0],[a*15,14+b*15,0],1.1,amber));
    for(const dir of ends){
      for(let i=0;i<3;i++)box(dir*(16+i*3),0,0,2.6,13-3*i,6,i%2?amber:deep);
    }
  },
  debt({box,tooth,rail,deep,metal,amber}){
    for(let n=-1;n<=1;n++){
      const x=n*12,h=n?17:23;
      box(x,0,0,10,h,6,deep);
      box(x,h-2,0,10,1.25,8,amber);
      for(let j=0;j<3;j++)box(x,j*3+5,0,6,.86,6.4,metal);
      tooth(x,h,0,3,7,amber);
    }
    for(const dir of ends)rail([dir*18,1,0],[dir*23,18,0],1.7,metal);
  },
  choir({hoop,round,rail,ball,mint,amber}){
    hoop(0,15,0,15,11,2,4,mint,15);
    round(5,(a,b)=>{
      rail([0,15,-1],[a*21,15+b*13,-1],1.23,amber);
      ball(a*21,15+b*13,0,3,3,3,mint,6,2);
    },Math.PI*.5);
    ball(0,15,0,7,7,7,amber,8,3);
  },
  cape({drum,taper,rail,box,pearl,deep,mint,amber}){
    taper(0,0,0,14,16,12,.51,deep);
    box(0,15,0,12,2,9,mint);
    drum(0,17,0,4,7,pearl);
    drum(0,24,0,7,5,amber,0);
    for(const dir of ends){
      rail([dir*5,20,0],[dir*24,15,0],.85,pearl);
      rail([dir*5,20,0],[dir*24,23,0],.55,pearl);
      rail([dir*6,1,0],[dir*21,7,0],2.22,mint);
    }
  },
  anvil({box,tooth,chain,deep,mint,amber}){
    box(0,0,0,16,12,8,deep);
    for(const dir of ends){
      chain(2,amber,[0,9,0],[dir*12,12,0],[dir*23,18,0]);
    }
    for(let i=-3;i<=3;i++)tooth(i*5.2,12,0,2.7,18-Math.abs(i)*2.8,i%2?amber:mint);
  },
  station({hoop,box,rail,amber,deep,mint}){
    for(let k=0;k<4;k++){
      const x=(k-1.5)*12,y=11+4*(k%2);
      box(x,0,0,5,y,6,deep);
      hoop(x,y,0,6,6,1,5,amber,12);
      rail([x,y,1],[x,y+5,1],.76,mint);
      rail([x,y,1],[x+3.9*Math.sin(k*1.5),y+3.9*Math.cos(k*1.5),1],.75,mint);
    }
  }
};

// A ceramic version of the district's nine-panel stained glass, framed by
// two independently chosen roof silhouettes from its existing street card.
function streetArms(style,dir,k){
  const {box,ball,drum,rail,tooth,chain,tri,amber,mint,deep,metal}=k;
  const x=18*dir;
  switch(style){
    case 'a':
      for(let j=0;j<3;j++)box((13+j*4)*dir,0,0,3,j===1?17:10,6,j?metal:amber);
      break;
    case 'b':
    case 't':
      drum(x,0,0,4.5,11,deep,4.5,6);
      drum(x,10,0,5,3,amber);
      if(style==='t')drum(x,13,0,5,9,mint,0,6);
      else for(const n of ends)box(x+n*3,13,0,2.4,3,4,metal);
      break;
    case 'c':
    case 'v':
      box(x,0,0,10,11,6,deep);
      for(const z of ends)rail([x,style==='c'?19:15,0],[x+z*7,10,0],1.5,amber);
      if(style==='v')box(x+dir*4,11,0,3,8,4,metal);
      break;
    case 'd':
    case 'o':
    case 'g':
      drum(x,0,0,4,10,deep);
      ball(x,11,0,5,style==='o'?8:5,5,style==='g'?mint:amber,7,3);
      if(style==='g')tooth(x+5*dir,3,0,2.6,10,metal);
      if(style==='d')drum(x,11,0,1.4,9,metal,0);
      break;
    case 'f':
      rail([x,0,0],[x,23,0],1.3,deep);
      rail([x-dir*6,17,0],[x+dir*7,15,0],1,metal);
      rail([x-dir*6,8,0],[x+dir*5,12,0],1.25,amber);
      break;
    case 'h':
    case 'i':
      box(x,0,0,10,9,5,deep);
      box(x-dir*2,9,0,6,6,6,amber);
      if(style==='i')drum(x,12,0,2.3,9,metal);
      else box(x+dir*6,1,0,3,6,4,mint);
      break;
    case 'j':
      for(let i=0;i<3;i++)chain(1.3,i===1?metal:amber,[x-7+i,6+i*5,0],[x,3+i*5,0],[x+7-i,6+i*5,0]);
      box(x,0,0,4,17,4,deep);
      break;
    case 'l':
      drum(x,0,0,4,13,deep,2);drum(x,12,0,3,4,mint);drum(x,16,0,4,4,amber,0);
      break;
    case 'n':
    case 'x':
      box(x,0,0,3,12,4,deep);
      box(x,10,0,11,7,3,amber);
      box(x,11,0,10,5,4,metal);
      if(style==='x')rail([x-dir*3,17,0],[x+dir*3,20,0],.9,mint);
      break;
    case 'p':
      for(const n of [-1,0,1])drum(x+4*n,0,0,1.45,12,mint,1.45,5);
      box(x,12,0,13,2,6,amber);
      break;
    case 'q':
      box(x,0,0,2,20,2,mint);
      tri([x,20,0],[x+dir*8,18,0],[x,15,0],amber);
      rail([x,13,0],[x+dir*7,0,0],.86,metal);
      break;
    case 'r':
      for(let n=0;n<3;n++)drum(x+(n-1)*dir*4,0,0,1.75,[12,15,9][n],n===1?amber:deep);
      break;
  }
}
function stainedGlass(world,plate,k){
  const {box,hoop,amber,deep,mint,metal}=k;
  box(0,0,0,22,23,5,deep);
  hoop(0,12,0,15,14,1.8,4,amber,8);
  const rows=courtGlass(world);
  // Join neighbouring panes in a row to avoid coplanar interior faces.
  rows.forEach((bits,j)=>{
    for(let i=0;i<9;i++){
      if(!(bits&(1<<(8-i))))continue;
      let end=i;
      while(end<8&&(bits&(1<<(7-end))))end++;
      box(i+end-8,19-2*j,0,1.76+2*(end-i),1.81,5.8,j<3?mint:j<6?amber:metal);
      i=end;
    }
  });
  for(const dir of ends)streetArms(plate.room[1+dir].style,dir,k);
}

export function sculptGantry(mesh,panels,track,environment,plan){
  const plate=districtHorizon(track.universe);
  if(!plate)return;
  const lot={color:plan.frame,accent:environment.accent};
  const kit=monumentKit(mesh,panels,plate,lot);
  if(plate.room)stainedGlass(track.universe,plate,kit);
  else crowns[plate.key](kit);
}
