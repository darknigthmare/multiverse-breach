import {ends} from './kartMonumentKit.js';

// The Atrium joins two threading arms. Thalassa keeps its sealed copper
// locks below the false dawn. Its sounders label both sides of the canal.
export const anchorWorks={
  nexus:{
    'Cœur de convergence':['Convergence Heart',k=>{
      const {round,drum,tooth,chain,hoop,metal,mint,white,amber,deep,ink,sky}=k;
      drum(0,0,0,44,7,deep,48);
      drum(0,7,0,48,3,mint);
      drum(0,10,0,46,6,ink,34);
      drum(0,16,0,28,2,white);
      round(4,(x,z,i)=>{
        const point=(r,y)=>[x*r,y,z*r];
        chain(3.2,sky,point(29,8),point(42,33),point(42,52),point(30,66));
        chain(1.25,metal,point(35,12),point(48,33),point(48,52),point(37,64));
        tooth(x*26,51,z*26,5,19,i%2?mint:amber);
      },Math.PI*.25);
      tooth(0,24,0,27,64,mint);
      tooth(0,87,0,7,13,white);
      for(const d of ends){
        hoop(0,55,d*11,35,35,2.4,1.9,amber,16,d===1?0:Math.PI,d===1?Math.PI:Math.PI*2);
        tooth(0,36,d*23,6,26,white);
      }
    }],
    'Portique de suture':['Suture Portal',k=>{
      const {box,wall,pair,rail,chain,tooth,deep,dark,mint,metal,pearl,sky,amber}=k;
      for(const d of ends){
        const x=d*43;
        box(x,0,0,14,9,92,dark);
        wall(6,x,9,0,10,57,58,deep,4);
        box(x,66,0,14,6,77,amber);
        for(const z of ends){
          chain(2.1,sky,[x,70,z*24],[d*34,86,z*24],[d*12,86,z*24],[d*6,97,z*24]);
          chain(1,mint,[x,68,z*29],[d*34,82,z*29],[d*12,82,z*29],[d*5,94,z*29]);
          for(let j=0;j<3;j++){
            const a=20+j*4;
            rail([d*a,74,z*32],[d*(a-2),83,z*32],.79,j%2?pearl:metal);
          }
        }
        tooth(d*6,80,0,5,20,amber);
      }
      box(0,67,0,78,10,48,deep);
      pair(7,0,67.5,0,34,9,49);
      for(const z of ends)chain(.8,metal,[-7,88,27*z],[0,95,27*z],[7,88,27*z]);
    }],
    'Archives statiques':['Static Archives',k=>{
      const {wall,box,rail,deep,amber,dark,mint,metal,sky}=k;
      box(0,0,0,91,5,86,dark);
      for(let j=0;j<4;j++){
        const x=j%2?-6:6,y=5+j*20;
        wall(0,x,y,0,74,16,65,deep);
        box(x,y+16,0,79,2,72,j%2?metal:amber);
        box(0,y+18,0,60,2,56,dark);
      }
      for(const d of ends){
        box(d*43,4,0,7,86,24,sky);
        rail([d*43,6,-13],[d*43,90,-13],1,mint);
      }
      box(0,85,0,94,5,62,deep);
      box(0,90,0,63,4,41,sky);box(0,94,0,23,6,11,amber);
    }],
    'Console des Ancres':['Anchor Console',k=>{
      const {drum,box,wall,round,chain,hoop,tooth,amber,metal,deep,dark,mint,sky,pearl}=k;
      drum(0,0,0,48,6,deep);
      drum(0,6,0,43,9,sky,25);
      wall(6,0,15,0,44,33,45,dark,4);
      drum(0,47,0,39,7,amber,47);
      drum(0,54,0,48,3,deep);
      round(6,(x,z)=>box(33*x,57,33*z,10,3,10,mint));
      hoop(0,77,0,33,22,6,11,dark);
      hoop(0,77,-6,32,21,2.2,2,metal);
      tooth(0,62,0,10,31,pearl);
      for(const d of ends)chain(3,metal,[d*13,14,0],[d*33,22,0],[d*42,46,0]);
    }]
  },
  tide:{
    'Corail-mémoire':['Memory Coral',k=>{
      const {drum,chain,tooth,ball,color,mint,pearl,amber,sky,deep,haze}=k;
      drum(0,0,0,41,8,deep,46);
      drum(0,8,0,42,6,sky,32);
      const arms=[
        [[0,13,0],[-8,33,0],[4,62,0],[-2,85,0]],
        [[-7,33,0],[-29,45,6],[-37,68,4]],
        [[-26,43,4],[-44,51,-1],[-45,61,-4]],
        [[2,54,0],[23,62,7],[32,80,3]],
        [[-5,30,0],[24,40,-12],[37,50,-21],[39,61,-22]],
        [[-2,15,-9],[-14,35,-26],[-11,53,-35]],
        [[4,15,11],[4,30,26],[18,44,31]],
        [[1,60,0],[-14,65,6],[-17,75,8]]
      ];
      arms.forEach((a,i)=>{
        chain([7,5,3,4,5,4,5,2.5][i],i%3?color:haze,...a);
        const [x,y,z]=a.at(-1);
        ball(x,y,z,6,4,6,i%2?amber:sky,6,3);
        tooth(x,y+1,z,i?5:9,i?11:16,i%3?mint:pearl);
      });
      for(let j=0;j<3;j++){
        const x=22*(j-1);
        drum(x,6,-26,5,11,amber,4);
        ball(x,18,-26,6,5,6,mint,6,3);
      }
    }],
    'Sas des Archives de Sel':['Salt Archives Lock',k=>{
      const {box,wall,pair,drum,chain,hoop,amber,metal,mint,deep,color,pearl}=k;
      for(const d of ends){
        const x=40*d;
        box(x,0,0,19,10,93,deep);
        wall(4,x,10,0,13,54,66,color,2);
        box(x,63,0,18,8,83,amber);
        for(const z of ends){
          for(let j=0;j<3;j++)box(x,15+j*19,38*z,17,2,7,j===1?mint:deep);
          chain(2.2,color,[x,71,z*28],[d*24,89,z*28],[d*12,89,z*28]);
          hoop(x,72,z*33,6,8,2,5,metal,10);
        }
        drum(x,71,0,7,8,deep);
        drum(x,79,0,5,7,mint);
        drum(x,86,0,6,7,color,0);
      }
      box(0,64,0,74,12,56,deep);
      pair(7,0,65,0,53,10,57);
      wall(5,0,75,0,25,25,60,color,null);
      for(const d of ends)box(d*18,78,0,9,3,35,pearl);
    }],
    'Moteur de marée':['Tidal Engine',k=>{
      const {drum,round,rail,hoop,ball,box,metal,amber,deep,mint,color,pearl}=k;
      drum(0,0,0,47,10,deep,41);
      drum(0,10,0,35,68,color,28);
      for(let j=0;j<4;j++){
        drum(0,12+j*19,0,39-j,6,deep);
        drum(0,18+j*19,0,37-j,3,mint);
      }
      round(6,(x,z,i)=>{
        rail([x*39,8,z*39],[x*37,84,z*37],2.7,i%2?amber:metal);
      });
      drum(0,80,0,42,7,color);
      drum(0,87,0,33,3,deep);
      ball(0,89,0,25,11,25,mint);
      hoop(0,44,-41,18,18,4,5,amber,14);
      for(const a of [-1,1])box(a*6,42,-42,16,4,3,pearl);
      box(0,30,-42,4,28,3,pearl);
    }],
    'Registre de verre':['Glass Ledger',k=>{
      const {box,rail,wall,tooth,mint,white,deep,dark,amber,sky}=k;
      wall(6,0,0,0,76,15,74,deep,null);
      for(const d of ends)for(const z of ends){
        rail([d*34,12,z*30],[d*25,83,z*22],4,amber);
        tooth(d*25,80,z*22,6,19,white);
      }
      for(let i=0;i<6;i++){
        const y=18+i*10,x=i%2?-8:8;
        box(x,y,0,53,7,47,i%2?mint:sky);
        for(const z of ends)box(x,y+2,24*z,37,1,1,white);
      }
      box(0,79,0,70,6,62,dark);tooth(0,86,0,16,14,mint);
    }]
  },
  bank:{
    'Grand Cadran':['Grand Dial',k=>{
      const {box,wall,clock,round,tooth,chain,amber,dark,pearl,deep,mint,color}=k;
      box(0,0,0,92,5,85,dark);
      wall(0,0,5,0,54,30,58,color);
      box(0,35,0,72,5,73,amber);
      clock(0,40,0,64,39,58);
      for(const d of ends){
        chain(3,dark,[d*40,0,0],[d*40,54,0],[d*34,74,0],[d*9,88,0]);
        tooth(d*40,27,0,6,36,mint);
        round(12,(x,y,i)=>box(x*39,58+y*23,d*27,5,3,7,i%3?amber:pearl));
      }
      box(0,79,0,65,3,53,deep);box(0,82,0,42,6,46,color);
      tooth(0,85,0,12,15,pearl);
    }],
    'Chronobanque':['Chronobank',k=>{
      const {box,wall,plaque,round,drum,rail,hoop,deep,amber,dark,color,mint,pearl}=k;
      for(let j=0;j<3;j++)box(0,j*4,0,100-6*j,4,91-j*6,j%2?amber:deep);
      wall(2,0,12,0,74,46,57,color);
      for(const d of ends){
        for(const z of ends){
          for(let i=0;i<2;i++){
            const x=d*(28+i*11);
            drum(x,12,z*32,5,47,color,4);
            drum(x,54,z*32,6,5,amber);
          }
          rail([d*39,60,z*33],[0,78,z*33],2,pearl);
        }
        plaque(5,0,62,d*29,23,16,d);
        hoop(0,37,d*34,18,16,3,4,amber,14);
        round(6,(x,y)=>rail([3*x,37+3*y,34*d],[14*x,37+12*y,34*d],1,mint));
      }
      box(0,59,0,92,6,83,deep);box(0,65,0,79,4,55,dark);
      drum(0,66,0,30,11,color,16);
      drum(0,77,0,17,5,amber);
      drum(0,82,0,14,13,mint,12);drum(0,95,0,16,5,deep,2);
    }],
    'Conduite des secondes':['Seconds Conduit',k=>{
      const {drum,rail,round,amber,deep,mint,pearl}=k;
      drum(0,0,0,46,8,deep,35);
      drum(0,8,0,19,83,mint);
      for(let j=0;j<12;j++)drum(0,8+7*j,0,j%3===0?37:30,1.8,j%3?deep:amber,31);
      round(4,(x,z)=>rail([40*x,8,40*z],[40*x,91,40*z],3,amber));
      drum(0,91,0,45,5,deep);drum(0,96,0,32,4,pearl,3);
    }]
  },
  seeds:{
    'Soleil-Racine':['Root Sun',k=>{
      const {round,chain,ball,drum,hoop,mint,ink,amber,pearl,deep}=k;
      const bark='#694039',moss='#289463',aqua='#65cb80';
      round(6,(x,z,i)=>{
        chain(3.4,bark,[x*45,2,z*44],[x*22,9,z*24],[0,24,0]);
        const y=54+i%3*7;
        chain(3.1,i%2?deep:bark,[0,35+i%2*4,0],[x*24,y-6,z*22],[x*32,y+3,z*25]);
        ball(x*31,y+4,z*27,18,9,16,i%2?moss:aqua,7,3);
        ball(x*27,y+9,z*23,14,6,13,i%2?aqua:mint,6,3);
        if(i%2)chain(.7,amber,[x*31,y+4,z*27],[x*34,y-12,z*32]);
      });
      drum(0,0,0,18,48,bark,8);
      drum(0,48,0,9,16,ink,16);
      hoop(0,80,0,24,17,1.8,4,amber,18);
      ball(0,80,0,16,12,14,amber,10,5);
      ball(0,82,-10,11,7,6,pearl,7,4);
      round(8,(x,y)=>chain(1.2,mint,[25*x,80+17*y,0],[31*x,80+20*y,0]));
    }],
    'Orbite des semences':['Seed Orbit',k=>{
      const {box,hoop,round,ball,rail,pearl,mint,deep,amber,color}=k;
      box(0,0,0,57,4,88,deep);
      hoop(0,51,0,48,48,2.1,26,color,24);
      hoop(0,51,-13,45,41,2.3,7,mint,22);
      hoop(0,51,15,42,45,2.8,7,amber,23);
      round(9,(x,y,i)=>{
        const a=[x*43,y*43+51,i%2?-8:8];
        ball(...a,4,4.5,19,i%2?mint:amber,6,3);
        rail(a,[x*35-y*6,51+y*35+x*6,-12],.8,pearl);
      });
    }],
    'Graine-planète':['Planet Seed',k=>{
      const {drum,round,chain,hoop,ball,amber,deep,mint,haze,white}=k;
      drum(0,0,0,31,9,deep,45);
      drum(0,9,0,45,7,mint,22);
      ball(0,47,0,32,30,32,haze,10,6);
      hoop(0,47,0,42,36,3,4,amber);
      round(5,(x,z,i)=>{
        chain(2.4,i%2?mint:amber,[0,7,0],[x*31,24,z*31],[x*37,51,z*37],[x*24,75,z*24],[0,81,0]);
      });
      chain(2.7,mint,[0,80,0],[5,91,0],[14,96,0]);
      ball(-7,88,0,12,5,8,mint,6,3);ball(20,96,0,10,4,6,white,6,3);
    }],
    'Pépinière prismatique':['Prism Nursery',k=>{
      const {box,wall,round,tooth,drum,amber,deep,mint,haze,pearl}=k;
      wall(1,0,0,0,71,22,63,deep);
      box(0,22,0,89,6,85,amber);
      round(7,(x,z,i)=>{
        const y=27+i%2*9;
        drum(x*31,23,z*31,14,y-13,deep,9);
        drum(x*31,y+10,z*31,12,4,amber);
        tooth(x*31,y+14,z*31,10,16+i%3*9,[mint,haze,pearl][i%3]);
      });
      tooth(0,28,0,19,72,mint);
    }]
  }
};
