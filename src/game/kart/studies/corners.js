import {ends} from '../kartMonumentKit.js';

function incline(k,steps){
  const {box,rail,quad,pair,deep,metal,amber,dark}=k;
  const h=steps?90:61;
  box(0,0,38,92,h,16,dark);
  pair(7,0,h*.54,38,87,h*.32,18);
  quad([-41,3,-47],[41,3,-47],[41,h,33],[-41,h,33],deep);
  for(const a of ends){
    rail([a*41,3,-47],[a*41,h,33],3,metal);
    k.tri([a*40,1,-46],[a*40,h,34],[a*40,0,34],dark);
    for(let i=0;i<5;i++){
      const z=15*i-35,y=(i+1)*h/5;
      box(a*41,y-15,z,2,22,3,amber);
    }
    rail([a*41,7,-46],[a*41,h+8,33],1.6,amber);
  }
  for(let i=1;i<=5;i++)box(0,2+h*i/6,-47+i*13,73,3,3,steps?amber:metal);
}

function terrace(k,slant){
  const {box,wall,pair,rail,amber,deep,metal,rim}=k;
  let x=0;
  for(let i=0;i<4;i++){
    const y=i*23;
    box(x,y,0,76,3,89,metal);
    wall(0,x,y+3,4,62,20,69,deep,0);
    pair(7,x,y+3,0,68,4,83);
    if(slant&&i>1){
      for(const d of ends)rail([x+d*25,y+21,-32],[x+d*32,y+31,-26],1.2,rim);
    }else{
      for(let j=0;j<7;j++)box(x+j*10-30,y+1,-42,2,9,2,amber);
      box(x,y+9,-42,69,1.3,1.3,rim);
    }
    x+=slant?6:1;
  }
  box(x,92,0,69,4,78,deep);
  if(!slant)box(x,96,0,41,4,44,amber);
}

export const corners={
  slide:k=>incline(k,true),ramp:k=>incline(k,false),
  terraces:k=>terrace(k,false),ruin:k=>terrace(k,true),
  bed(k){
    const {box,pearl,metal,deep,dark}=k;
    box(0,28,0,95,11,73,dark);
    box(0,39,0,87,11,69,pearl);
    box(15,48,0,61,6,71,metal);
    box(-29,50,0,17,7,53,pearl);
    for(const z of ends){
      box(-44,0,z*31,8,90,8,deep);
      box(44,0,z*31,8,61,8,deep);
    }
    box(-44,55,0,8,29,59,metal);
  },
  mirror(k){
    const {box,ball,rail,hoop,dark,metal,mint,amber}=k;
    ball(0,57,0,34,41,6,mint,12,8);
    hoop(0,57,0,39,43,5,16,amber,16);
    for(const a of ends){
      box(a*39,0,0,6,74,14,metal);
      rail([a*39,11,0],[a*39,2,35],3,dark);
      rail([a*39,11,0],[a*39,2,-35],3,dark);
    }
  },
  bellows(k){
    const {box,deep,metal,amber,dark,pair}=k;
    for(const y of [0,87]){
      box(0,y,0,93,13,91,deep);
      pair(7,0,y+1,0,89,11,92);
    }
    for(let i=0;i<9;i++){
      const d=i%2===0;
      box(0,13+i*8,0,d?79:89,10,d?73:84,d?dark:metal);
    }
    for(const x of ends)box(x*42,0,-36,3,96,10,amber);
  },
  awning(k){
    const {box,wall,quad,rail,pearl,amber,deep,metal}=k;
    wall(1,0,0,21,89,94,46,deep,1);
    for(let i=0;i<8;i++){
      const x=-45+11*i;
      quad([x,47,-46],[x,74,0],[x+11,74,0],[x+11,47,-46],i%2?pearl:metal);
      box(x+5.5,38,-46,11,9,2,i%2?pearl:metal);
    }
    for(const x of ends)rail([x*43,0,-37],[x*43,51,-37],2,amber);
    box(0,0,-19,79,24,21,deep);
    box(0,24,-19,85,5,26,amber);
  },
  chandelier(k){
    const {drum,rail,round,ball,deep,mint,amber}=k;
    drum(0,5,0,6,95,deep,5);
    drum(0,95,0,23,5,amber);
    drum(0,7,0,27,6,amber,11);
    round(5,(x,z)=>{
      rail([x*32,27,z*32],[0,9,0],3,amber);
      rail([x*32,27,z*32],[0,78,0],1.25,deep);
      drum(x*32,26,z*32,8,9,deep,16);
      ball(x*32,47,z*32,12,15,12,mint,7,4);
    });
  },
  target(k){
    const {rail,hoop,amber,pearl,dark,metal}=k;
    for(const a of ends){
      rail([a*22,55,0],[a*36,0,-21],4,dark);
      rail([a*22,55,0],[a*27,0,22],5,dark);
    }
    for(let i=0;i<5;i++)hoop(0,57,0,42-i*8,42-i*8,9,16+i*2,[dark,pearl,metal,pearl,amber][i],16);
  },
  tram(k){
    const {box,pair,rail,metal,amber,deep,dark,mint}=k;
    box(0,7,0,98,38,63,metal);
    box(0,19,0,99,19,65,deep);
    for(let x=-42;x<=42;x+=12)box(x,19,0,2,19,66,amber);
    for(const a of ends){
      box(a*31,0,0,24,8,51,dark);
      box(a*37,16,0,13,23,67,deep);
      box(a*37,18,0,1.5,18,69,mint);
      rail([a*20,49,0],[0,59,0],1.2,deep);
    }
    pair(7,0,10,0,91,8,65);
    box(0,45,0,96,5,69,amber);
    box(0,58,0,26,2,8,deep);
  },
  archLight(k){
    const {box,hoop,rail,round,deep,mint,metal,amber}=k;
    for(const a of ends){
      box(a*43,0,0,8,53,31,deep);
      box(a*43,0,0,14,8,71,metal);
      for(const z of ends)rail([a*43,45,0],[a*43,5,z*31],2,amber);
    }
    hoop(0,48,0,47,50,7,37,deep,16,0,Math.PI);
    hoop(0,48,0,44,47,3,39,mint,16,0,Math.PI);
    round(14,(x,y,i)=>{
      if(i<=7)box(x*44,45+y*47,0,6,7,41,metal);
    });
  }
};
