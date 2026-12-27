import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

function wheels(k,x,y,r,width=60,paint=k.rim){
  for(const a of ends){
    const z=a*width*.5;
    k.hoop(x,y,z,r,r,r*.49,9,k.dark,12);
    k.hoop(x,y,z,r*.58,r*.58,r*.55,11,paint,10);
    k.box(x,y-r*.22,z,r*.46,r*.44,14,k.metal);
  }
}

function lorry(k,small){
  const {box,deep,dark,color,pearl,metal,mint}=k;
  const cab=small?metal:'#a5402c';
  box(0,8,0,96,10,57,dark);
  box(31,17,0,32,14,55,cab);
  box(28,31,0,26,13,51,deep);
  box(28,44,0,29,4,52,cab);
  box(-17,16,0,61,small?30:37,58,color);
  for(const a of ends){
    box(46,18,19*a,4,6,9,pearl);
    box(20,29,26*a,2,17,3,cab);
    box(38,28,26*a,2,17,3,cab);
    for(let i=0;i<8;i++)box(-44+8*i,18,29*a,3,small?26:33,3,i%3?tint(color,1.26):metal);
    box(-18,small?43:51,a*29,59,3,3,mint);
  }
  wheels(k,-31,10,10);
  if(!small)wheels(k,-10,10,10);
  wheels(k,31,10,10);
}

function trolley(k,engine){
  const {box,wall,amber,dark,metal,deep,drum}=k;
  box(0,8,0,94,11,65,deep);
  box(0,17,0,99,4,71,amber);
  for(const x of ends)wheels(k,32*x,10,10,59);
  if(engine){
    wall(2,-19,20,0,53,55,61,dark,0);
    box(-19,75,0,62,7,69,metal);
    drum(24,18,0,22,32,metal);
    drum(24,49,0,8,26,dark,13);
    drum(24,74,0,16,6,amber);
  }else{
    for(const z of ends){
      k.chain(2.5,metal,[-38,19,z*27],[-44,73,z*27],[-28,75,z*27]);
      box(0,36,z*31,71,6,5,dark);
    }
    box(-28,73,0,7,5,55,amber);
  }
}

export const transport={
  van:k=>lorry(k,true),truck:k=>lorry(k,false),
  train:k=>trolley(k,true),trolley:k=>trolley(k,false),
  bike(k){
    const {box,rail,chain,metal,dark,deep,rim,mint}=k;
    for(const a of ends){
      k.hoop(31*a,17,0,16,16,6,12,dark,14);
      k.hoop(31*a,17,0,9,9,2,10,rim,10);
      box(31*a,13,0,7,8,14,metal);
      rail([a*31,17,0],[a*14,35,0],3.1,deep);
      rail([a*31,17,0],[0,17,0],2.2,metal);
      chain(2.7,rim,[30,15,a*6],[22,45,a*7],[14,50,a*22]);
    }
    box(0,17,0,25,13,23,dark);
    box(7,29,0,28,14,26,metal);
    box(-18,32,0,32,6,21,deep);
    box(29,35,0,6,9,18,mint);
  },
  rowboat(k){
    const {box,rail,quad,tri,deep,metal,amber,rim}=k;
    box(0,2,0,73,6,32,deep);
    for(const a of ends){
      quad([-39,5,a*15],[39,5,a*15],[35,26,a*29],[-35,26,a*29],metal);
      rail([-35,26,a*29],[35,26,a*29],2,amber);
      for(const b of ends){
        tri([35*a,26,b*29],[39*a,5,b*15],[49*a,26,0],rim);
        tri([39*a,5,b*15],[39*a,5,-b*15],[49*a,26,0],deep);
        rail([35*a,26,b*29],[49*a,26,0],2,amber);
      }
      box(a*18,16,0,11,4,46,rim);
      rail([a*8,26,a*9],[a*18,8,a*44],2,deep);
    }
  },
  conveyor(k){
    const {box,rail,dark,metal,deep,rim}=k;
    for(const a of ends){
      box(a*32,0,0,6,52,48,dark);
      rail([a*32,0,-20],[-a*32,46,-20],2,metal);
    }
    box(0,46,0,98,8,76,deep);
    for(let i=0;i<10;i++)box(i*10-45,52,0,6,5,78,rim);
    for(const z of ends)box(0,56,z*38,99,7,4,metal);
  },
  pump(k){
    const {box,hoop,rail,deep,metal,dark,amber,rim}=k;
    box(0,0,0,94,7,87,deep);
    for(const a of ends){
      rail([a*23,6,-23],[0,68,-23],3,metal);
      rail([a*23,6,23],[0,68,23],3,metal);
      hoop(-25,29,a*23,19,18,5,6,rim,12);
      rail([-21,32,a*22],[-37,63,a*22],2,deep);
    }
    box(0,65,0,95,11,52,dark);
    box(40,52,0,15,37,48,amber);
    box(40,7,0,3,52,3,rim);
  },
  shuttle(k){
    const {box,rail,taper,tri,deep,dark,rim,metal,mint,amber}=k;
    taper(0,17,0,69,19,30,.59,metal);
    box(-12,10,0,48,14,32,deep);
    box(14,32,0,15,9,17,mint);
    for(const d of ends){
      tri([-32,25,d*9],[15,26,d*8],[-36,17,d*44],rim);
      rail([-35,13,d*35],[-16,22,d*12],3,dark);
      box(-33,13,d*31,18,10,10,deep);
      box(-43,14,d*31,4,8,9,amber);
      rail([-23,13,d*9],[-30,2,d*17],2,dark);
    }
  },
  torch(k){
    const {drum,round,tooth,deep,dark,metal,amber}=k;
    drum(0,0,0,38,12,dark,24);
    drum(0,12,0,16,48,deep,13);
    drum(0,58,0,21,14,metal,34);
    round(5,(x,z,i)=>tooth(x*18,66,z*18,12,19+i*2,i%2?amber:'#ff8334'));
    tooth(0,67,0,15,33,'#fff2ae');
  }
};
