import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

function bridge(k,cables){
  const {box,wall,rail,chain,pair,deep,dark,mint,amber,metal}=k;
  for(const a of ends){
    const x=a*38;
    wall(4,x,0,0,21,56,86,dark,6);
    box(x,0,0,24,7,92,deep);
    for(const z of ends){
      if(cables){
        box(x,48,z*35,6,52,5,deep);
        chain(1.7,amber,[x,98,z*35],[a*20,77,z*35],[0,72,z*35]);
        for(let i=1;i<=3;i++)box(a*9*i,65,z*35,1.3,5+i*i*1.6,1.3,mint);
      }else{
        rail([x,32,z*30],[a*13,57,z*30],3.7,metal);
        box(x,65,z*34,4,24,4,deep);
        box(x,89,z*34,5,9,5,amber);
      }
    }
  }
  box(0,55,0,99,11,82,deep);
  pair(7,0,56,0,86,9,83);
  for(const z of ends){
    for(let i=-4;i<=4;i++)box(9*i,66,z*33,2,11,2,deep);
    box(0,76,z*33,99,2,3,metal);
  }
}

function gallery(k,count){
  const {box,hoop,pair,rail,rim,deep,dark,amber}=k;
  const span=90/count;
  for(let i=0;i<=count;i++){
    const x=-45+i*span;
    box(x,0,0,9,78,78,deep);
    box(x,0,0,12,11,92,rim);
    box(x,44,0,11,7,85,amber);
    if(i===count)continue;
    hoop(x+span/2,47,0,span/2,31,6,74,rim,10,0,Math.PI);
    for(const a of ends)rail([x,39,a*39],[x,73,a*39],1.2,dark);
  }
  box(0,75,0,99,21,78,deep);
  pair(7,0,78,0,92,15,79);
  box(0,96,0,100,4,84,amber);
}

function gantry(k,gables){
  const {box,wall,pair,rail,amber,dark,deep,rim,metal}=k;
  for(const a of ends){
    const x=a*35;
    box(x,0,0,25,11,94,dark);
    wall(6,x,11,0,17,60,74,deep,6);
    box(x,65,0,25,7,84,rim);
    for(const b of ends){
      rail([x,43,b*31],[a*18,64,b*31],2.7,metal);
      if(gables)rail([a*33,80,b*38],[a*48,91,b*38],4,dark);
    }
    box(x,73,0,13,22,47,deep);
    box(x,94,0,15,6,48,amber);
  }
  box(0,64,0,99,15,75,gables?metal:deep);
  pair(gables?7:5,0,65,0,gables?66:34,13,76);
  box(0,79,0,94,4,81,amber);
}

export const civic={
  viaduct:k=>bridge(k,false),suspension:k=>bridge(k,true),
  arch:k=>gallery(k,1),arcade:k=>gallery(k,3),twinArch:k=>gallery(k,2),
  gate:k=>gantry(k,false),timberGate:k=>gantry(k,true),
  stairs(k){
    const {box,pair,rail,deep,amber,dark,rim}=k;
    for(let i=0;i<9;i++){
      const y=11*(i+1),z=-44+i*11;
      box(0,0,z,84,y,11,deep);
      box(0,y-3,z,85,3,11,i%3?rim:amber);
    }
    pair(7,0,1,-44,74,8,12);
    for(const x of ends)rail([x*44,6,-47],[x*44,98,43],4,dark);
  },
  guard(k){
    const {box,wall,rail,metal,dark,deep,mint,amber}=k;
    for(const x of ends)for(const z of ends)box(x*27,0,z*26,8,53,8,dark);
    for(const a of ends){
      rail([-27,0,a*26],[27,51,a*26],2,metal);
      rail([27,0,a*26],[-27,51,a*26],2,metal);
    }
    box(0,46,0,97,5,96,amber);
    wall(2,0,51,0,73,37,70,deep,0);
    box(0,86,0,89,6,81,dark);
    box(0,92,0,77,3,76,mint);
    box(0,95,0,41,5,41,deep);
  },
  fence(k){
    const {box,rail,deep,dark,amber,rim}=k;
    for(const a of ends){
      box(a*40,0,0,14,92,77,deep);
      box(a*40,84,0,18,8,88,amber);
    }
    for(let i=-4;i<=4;i++){
      const x=i*7.7,h=89-i*i;
      box(x,3,0,2.4,h,9,dark);
      rail([x,h,0],[x,h+7,0],1.9,amber);
    }
    for(const h of [15,56])box(0,h,1,77,6,16,rim);
    box(0,0,0,96,6,46,dark);
  },
  bus(k){
    const {box,hoop,rail,pair,deep,mint,pearl,dark}=k;
    const red='#a73834',edge='#db6450';
    box(0,9,0,96,17,50,red);
    for(const y of [26,49]){
      box(0,y,0,95,15,50,deep);
      for(const a of ends){
        for(let i=-4;i<=4;i++)box(i*10,y+1,a*25,1.6,15,1.5,edge);
        rail([45*a,y+2,-25],[45*a,y+14,-25],.9,pearl);
        box(a*47,y,0,2,14,3,edge);
      }
      box(0,y+14,0,96,10,51,red);
    }
    pair(7,0,41,0,82,7,52);
    box(0,73,0,88,3,44,pearl);
    box(0,6,0,98,5,50,dark);
    for(const x of ends){
      for(const z of ends){
        hoop(31*x,10,25*z,10,10,6,6,dark,11);
        box(31*x,6,25*z,8,8,7,mint);
        box(x*48,13,14*z,3,6,8,x===1?pearl:edge);
      }
    }
    box(22,76,0,26,4,20,deep);
  },
  camper(k){
    const {box,hoop,rail,deep,pearl,dark,metal,amber}=k;
    box(0,0,0,41,18,55,deep);
    box(0,14,0,91,36,68,pearl);
    box(0,50,0,78,8,59,metal);
    for(const z of ends){
      const a=z*34;
      box(0,22,a,91,5,2,metal);
      box(-12,33,a,47,12,2,deep);
      box(26,14,a,17,34,2,deep);
      box(26,28,a+z,12,14,2,amber);
      hoop(-12,12,a,12,12,6,6,dark,12);
      rail([-44,49,a],[-49,15,a],1.3,dark);
    }
  },
  curtain(k){
    const {box,rail,drum,amber,metal,deep,dark,pearl}=k;
    for(const a of ends){
      box(a*41,0,0,9,97,40,dark);
      for(let i=0;i<5;i++){
        const hue=i%2?tint(metal,.6):metal;
        const x=17+i*6;
        rail([a*x,86,i*6-15],[a*(31+i*2),35,i*5-15],4,hue);
        rail([a*(31+i*2),35,i*5-15],[a*(23+i*5),0,i*6-15],4,hue);
      }
      drum(a*35,32,0,14,5,amber);
      box(a*41,92,0,15,8,53,pearl);
    }
    box(0,84,0,98,10,54,deep);
    box(0,81,0,96,4,56,amber);
  },
  well(k){
    const {box,hoop,drum,rail,deep,rim,amber,metal,dark,pair}=k;
    drum(0,0,0,46,9,dark,48,12);
    drum(0,8,0,42,29,deep,42,12);
    drum(0,22,0,43,3,rim,43,12);
    drum(0,36,0,47,6,rim,47,12);
    drum(0,42,0,36,.4,dark,36,12);
    for(const a of ends){
      box(a*36,40,0,7,44,7,metal);
      rail([a*34,77,-3],[a*18,93,-3],3,amber);
      for(const z of ends)rail([0,99,z*30],[a*47,80,z*30],2,deep);
      k.quad([0,99,-30],[0,99,30],[a*47,80,30],[a*47,80,-30],metal);
    }
    box(0,71,0,95,5,5,amber);
    box(0,54,0,2,18,2,rim);
    drum(0,44,0,9,12,amber,12);
    hoop(0,56,0,10,7,1,1,dark,8,0,Math.PI);
    pair(7,0,8,0,36,12,79);
  },
  pendulum(k){
    const {hoop,box,drum,rail,clock,deep,dark,rim,amber,metal,pearl}=k;
    box(0,0,0,89,9,77,dark);
    box(0,8,0,64,55,33,deep);
    for(const a of ends)box(a*32,7,0,7,59,64,metal);
    for(const z of ends){
      const d=z*28;
      rail([-4,67,d],[9,24,d],2.7,amber);
      hoop(9,24,d,17,9,14,4,amber,16);
      hoop(9,24,d,10,5,8,5,pearl,14);
      rail([-21,57,d],[-21,28,d],1.2,rim);
      box(-21,19,d,9,12,8,metal);
    }
    clock(0,60,0,62,31,53);
    box(0,91,0,92,5,71,amber);
    drum(0,96,0,42,4,metal,15,4);
  },
  benches(k){
    const {box,wall,deep,metal,amber,dark}=k;
    wall(2,0,0,31,94,75,26,deep);
    for(let i=0;i<6;i++){
      const h=12+i*11,z=i*11-36;
      box(0,0,z,92,h,11,dark);
      for(const a of ends)box(a*23,h,z,38,5,8,i%2?amber:metal);
    }
    box(0,75,31,97,9,32,deep);
    box(0,83,21,98,5,56,metal);
  }
};
