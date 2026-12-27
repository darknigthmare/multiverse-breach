import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

function tiledRoof(k,x,y,z,w,h,d,paint){
  const {quad,tri,rail,box,deep,amber}=k;
  const half=w*.5,edge=d*.5;
  for(const a of ends){
    const peak=[x,y+h,z+a*edge];
    tri([x-half,y,z+a*edge],[x+half,y,z+a*edge],peak,deep);
    rail([x-half,y,z+a*edge],peak,1.35,amber);
    rail([x+half,y,z+a*edge],peak,1.35,amber);
    quad([x+a*half,y,z-edge],[x+a*half,y,z+edge],[x,y+h,z+edge],[x,y+h,z-edge],paint);
    for(let i=1;i<=3;i++){
      const n=i*.25;
      box(x+a*half*n,y+h*(1-n),z,1.3,1.4,d,tint(paint,.6));
    }
  }
  box(x,y+h-1,z,3,2.5,d+1,paint);
}

function terrace(k,id,top){
  const {wall,box,deep,rim,metal,dark,amber}=k;
  wall(id,0,2,0,84,top-5,74,deep,id===1?0:id);
  for(const v of ends){
    for(const z of ends)box(v*41,2,z*37,5,top,5,rim);
    box(v*24,top-2,0,4,2,76,metal);
  }
  box(0,0,0,92,6,82,dark);
  box(0,top-4,0,92,3,81,amber);
  box(0,top-1,0,95,2,84,deep);
}

function tower(k,arcade=false){
  const {box,wall,pair,deep,sky,mint,amber,dark,rail}=k;
  const h=arcade?28:12;
  wall(arcade?1:2,0,0,0,91,h,84,dark,1);
  box(0,h,0,93,3,86,amber);
  wall(0,-5,h+3,4,68,85-h,62,deep);
  for(const a of ends){
    box(34,h,1,18,95-h,56,sky);
    for(const x of [-35,24,34])box(x,h+1,36*a+4,2,87-h,3,x>30?mint:amber);
    rail([32,h+8,a*24],[40,94,a*24],1.3,deep);
  }
  box(-4,88,2,75,5,73,dark);
  box(-4,93,2,75,2,73,mint);
  box(-13,95,3,40,5,55,deep);
  pair(7,0,h+4,0,66,8,68);
}

function pagoda(k,wide){
  const {box,rail,wall,drum,quad,metal,deep,dark,amber,rim}=k;
  const eave=(n,w,d,y,h)=>{
    box(0,y-3,0,w*1.65,4,d*1.65,dark);
    for(const a of ends){
      const x=a*w,z=a*d;
      quad([-w,y,z],[w,y,z],[w*.48,y+h,z*.41],[-w*.48,y+h,z*.41],metal);
      quad([x,y,-d],[x,y,d],[x*.48,y+h,d*.41],[x*.48,y+h,-d*.41],deep);
      for(const b of ends){
        rail([x,y,z*b],[x*.48,y+h,z*b*.41],1.25,amber);
        rail([x*.68,y,z*b],[x,y+5,z*b],1.5,amber);
      }
      box(0,y,z,w*1.5,1.6,2,rim);
    }
    box(0,y+h,0,w,3,d*.86,n?dark:amber);
  };
  if(wide){
    wall(1,0,0,0,81,45,70,deep,1);
    eave(1,49,45,45,17);
    wall(0,0,62,0,53,18,41,dark);
    eave(0,35,29,79,18);
  }else{
    for(let i=0;i<3;i++){
      wall(i?0:1,0,i*30,0,70-i*14,22,61-i*12,deep,1);
      eave(i,48-i*8,45-i*8,i*30+20,10);
    }
    drum(0,92,0,4,8,amber,1);
  }
}

export const architecture={
  apartments:k=>tower(k,true),
  office:k=>tower(k),
  counter:k=>terrace(k,1,99),
  window:k=>terrace(k,0,99),
  workshop:k=>terrace(k,2,99),
  inn:k=>pagoda(k,true),
  pagoda:k=>pagoda(k,false),
  cottage(k){
    const {box,wall,deep,metal,rim,amber}=k;
    box(0,0,0,87,7,82,deep);
    wall(1,0,6,0,81,48,72,deep);
    tiledRoof(k,0,54,0,94,39,86,metal);
    box(-26,65,21,11,30,10,rim);
    box(-26,94,21,13,6,12,amber);
  },
  manor(k){
    const {wall,box,deep,amber,dark,metal,drum}=k;
    wall(0,0,0,0,88,50,62,deep);
    tiledRoof(k,0,50,0,94,42,65,dark);
    for(const dir of ends){
      wall(1,dir*28,0,-12,28,58,50,deep);
      tiledRoof(k,dir*28,58,-12,36,22,54,metal);
      box(dir*32,55,18,8,30,10,deep);
    }
    for(const x of [-12,0,12])drum(x,0,-39,2,31,amber);
    box(0,31,-39,31,5,13,metal);
    wall(3,0,72,0,25,24,27,dark,0);
    box(0,96,0,29,4,31,amber);
  },
  gable(k){
    const {wall,metal,dark,box}=k;
    wall(1,0,0,0,80,54,76,dark);
    tiledRoof(k,0,54,0,97,42,87,metal);
    box(0,0,0,89,6,79,dark);
  },
  terrace(k){
    const {box,wall,pair,amber,deep,metal}=k;
    for(let i=0;i<3;i++){
      const w=96-i*21,h=i*32;
      wall(i===0?1:0,0,h,0,w,30,w*.86,deep);
      box(0,h+29,0,w+1,3,w,amber);
      if(i)pair(7,0,h+22,0,w-2,7,w*.87+1);
    }
    box(0,96,0,40,4,44,metal);
  },
  clockwork(k){
    const {wall,box,clock,drum,amber,deep,metal,dark}=k;
    wall(6,0,0,0,53,51,55,deep,6);
    for(const a of ends)for(const b of ends){
      box(a*31,0,b*29,10,73,10,dark);
      drum(a*31,71,b*29,8,14,amber,1,4);
    }
    box(0,0,0,83,7,82,deep);
    box(0,46,0,83,5,82,amber);
    clock(0,51,0,54,21,65);
    box(0,72,0,81,4,79,amber);
    drum(0,76,0,42,23,metal,4,4);
    drum(0,94,0,3,6,amber,1);
  },
  colonnade(k){
    const {box,pair,deep,dark,rim,amber,drum,metal}=k;
    for(let j=0;j<3;j++)box(0,j*4,0,100-j*6,4,100-j*6,j%2?dark:rim);
    for(const z of ends)for(const x of [-36,-12,12,36]){
      drum(x,12,z*32,9,7,dark,7);
      drum(x,19,z*32,6,51,rim,5);
      box(x,70,z*32,17,5,16,amber);
    }
    box(0,75,0,95,13,88,deep);
    pair(7,0,76,0,91,11,89);
    tiledRoof(k,0,88,0,98,11,94,metal);
  },
  dome(k){
    const {drum,ball,round,dark,deep,metal,amber,rim,rail}=k;
    drum(0,0,0,46,12,dark,43);
    drum(0,12,0,41,43,deep,39);
    round(8,(x,z)=>{
      drum(x*40,11,z*40,5,44,rim,4,6);
      rail([x*38,57,z*38],[x*8,92,z*8],1.35,amber);
    });
    drum(0,54,0,47,5,amber);
    ball(0,57,0,39,36,39,metal,12,6);
    drum(0,91,0,5,9,amber,1);
  },
  buttress(k){
    const {box,taper,dark,deep,metal,amber}=k;
    box(0,0,0,96,8,87,dark);
    taper(0,8,0,84,80,74,.47,deep);
    for(const x of ends)for(const z of ends)taper(x*33,0,z*31,21,60,21,.34,metal);
    box(0,88,0,46,5,40,amber);
    taper(0,93,0,43,7,39,.2,metal);
  },
  spire(k){
    const {taper,drum,rail,rim,deep,metal,mint,dark}=k;
    drum(0,0,0,45,19,dark,39);
    taper(0,19,0,46,72,46,.3,deep);
    for(const a of ends){
      taper(28*a,0,0,26,78,56,.19,rim);
      rail([32*a,18,-23],[5*a,91,-6],1.4,mint);
      rail([32*a,18,23],[5*a,91,6],1.4,mint);
    }
    drum(0,87,0,9,13,metal,0,5);
  },
  bell(k){
    const {wall,box,metal,amber,deep,dark,drum}=k;
    wall(6,0,0,0,68,49,68,deep,6);
    box(0,48,0,81,5,81,dark);
    for(const a of ends)for(const b of ends)box(a*32,53,b*32,7,25,7,amber);
    drum(0,54,0,22,4,amber,15);
    drum(0,58,0,15,17,metal,8);
    box(0,77,0,88,4,88,deep);
    drum(0,81,0,49,19,metal,0,6);
  },
  pyramid(k){
    const {taper,box,pair,color,rim,dark,amber}=k;
    for(let i=0;i<9;i++){
      const w=100-i*10;
      taper(0,i*10,0,w,10,w,1-7/w,i%2?color:rim);
    }
    for(let i=0;i<7;i++)box(0,i*5,-43+i*2,22,5,15,dark);
    pair(6,0,15,0,18,21,77);
    taper(0,90,0,16,10,16,0,amber);
  }
};
