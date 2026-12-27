import {ends} from './kartMonumentKit.js';

// Three cities use stone for very different purposes. The solar weighing
// balances a feather and a heart, the Forum shelters the flame, and the
// broken courts carry the three threads of the Moirai.
function plinth({box,deep,color,amber},n=3,h=4){
  for(let i=0;i<n;i++)box(0,i*h,0,100-i*6,h,91-i*6,[deep,color,amber][i%3]);
}
function column({drum,amber,deep,color},x,z,y,r,h){
  drum(x,y,z,r*1.35,h*.12,deep,r*1.13);
  drum(x,y+h*.12,z,r,h*.76,color,r*.83);
  drum(x,y+h*.88,z,r,h*.07,amber,r*1.35);
  drum(x,y+h*.95,z,r*1.38,h*.05,deep);
}

export const classicalWorks={
  barque:{
    'Salle des Deux Vérités':['Hall of Two Truths',k=>{
      const {box,rail,drum,ball,plaque,tooth,chain,amber,deep,pearl,color,metal,mint}=k;
      plinth(k);
      for(const d of ends){
        const x=d*29;
        column(k,d*31,14,12,12,70);
        box(x,82,14,32,8,36,amber);
        plaque(5,x,54,-.5,19,19,-1);
        for(const z of ends)rail([x,72,-18],[x+z*13,36,-18],1.3,pearl);
        drum(x,32,-18,6,6,color,17);
        if(d>0){
          ball(x,42,-18,8,5,8,metal,6,3);tooth(x,38,-18,5,8,metal);
        }else{
          chain(2.4,mint,[x-7,37,-20],[x-3,45,-20],[x+9,52,-20]);
          for(let j=0;j<3;j++)rail([x-6+j*4,42+j*3,-20],[x-11+j*5,50+j*3,-20],1.1,pearl);
        }
      }
      box(0,81,12,86,5,30,deep);
      drum(0,13,-17,6,74,deep,4);
      box(0,72,-17,82,4,10,amber);
      ball(0,88,0,16,11,14,amber,10);
    }],
    'Temple de l’Éclipse Rouge':['Temple of the Red Eclipse',k=>{
      const {box,taper,hoop,ball,plaque,rail,deep,color,amber,metal,pearl}=k;
      plinth(k);
      for(let j=0;j<5;j++){
        const w=84-j*12;
        taper(0,12+j*12,0,w,11,w,.88,color);
        box(0,23+j*12,0,w-6,1,w-6,j%2?deep:amber);
      }
      for(const d of ends){
        rail([d*12,12,-43],[d*9,70,-11],2,amber);
        for(let i=0;i<8;i++)box(d*8,12+i*7,-44+i*4,8,3,7,deep);
      }
      box(0,12,-43,18,18,2,deep);
      plaque(5,0,15,-44.5,12,14,-1);
      hoop(0,85,0,19,15,4,7,'#ff4537');
      ball(0,85,0,13,10,6,deep,12);
      for(const z of ends)hoop(0,85,z*5,15,13,1.3,1,metal);
      box(0,70,0,28,3,32,pearl);
    }],
    'Barque solaire':['Solar Barque']
  },
  forum:{
    'Tribune du Forum':['Forum Rostrum',k=>{
      const {box,tri,drum,plaque,rail,amber,pearl,deep,mint,color}=k;
      plinth(k,4,3);
      for(const z of ends){
        for(let j=0;j<6;j++)column(k,14*(j-2.5),z*30,12,4.7,51);
        tri([-47,70,z*40],[0,92,z*40],[47,70,z*40],color);
        plaque(5,0,71,z*41,12,12,z);
        for(const d of ends)rail([d*47,70,z*40],[0,92,z*40],1.6,pearl);
      }
      box(0,63,0,96,7,84,deep);
      box(0,66,0,98,2,85,amber);
      for(const d of ends){
        for(let j=0;j<5;j++){
          box(d*(4+j*9),86-j*4,0,10,5,80,'#af4d3a');
        }
        rail([d*27,18,-41],[d*27,62,-41],.92,amber);
        plaque(5,d*27,36,-42,10,23,-1);
      }
      drum(0,91,0,7,9,mint,1);
    }],
    'Feu Vestal':['Vestal Fire',k=>{
      const {round,drum,tooth,chain,amber,pearl,color,deep}=k;
      drum(0,0,0,48,7,deep);
      drum(0,7,0,46,5,amber,40);
      round(6,(x,z)=>column(k,x*30,z*30,12,6,31));
      drum(0,43,0,41,6,deep);
      drum(0,49,0,19,15,color,45);
      drum(0,64,0,45,3,amber);
      round(7,(x,z,i)=>{
        const h=14+i%3*7;
        tooth(x*22,64,z*22,10,h,i%2?amber:'#ff6737');
        chain(2.6,amber,[x*19,67,z*19],[x*25,67+h*.6,z*22],[x*10,66+h,z*16]);
      });
      tooth(0,61,0,17,39,pearl);
    }],
    'Porte Bifrons':['Bifrons Gate',k=>{
      const {box,hoop,wall,pair,plaque,ball,color,deep,amber,mint,pearl}=k;
      hoop(0,43,0,39,33,8,56,color,16,0,Math.PI);
      for(const d of ends){
        const x=d*36;
        box(x,0,0,27,8,91,deep);
        wall(4,x,8,0,18,65,58,color,4);
        for(const z of ends)for(const edge of ends)column(k,x+edge*8,z*34,8,3.8,62);
        box(x,70,0,26,6,86,amber);
        plaque(5,0,71,44*d,15,19,d);
        const s=d===1?pearl:mint;
        ball(0,89,d*24,9,10,10,s);
        box(-d*6,85,d*27,12,3,5,deep);
      }
      box(0,75,0,93,15,76,color);
      pair(7,0,77,0,81,11,79);
      box(0,90,0,99,4,83,amber);
    }]
  },
  loom:{
    'Anneau du Labyrinthe Vivant':['Living Labyrinth Ring',k=>{
      const {drum,round,pair,wall,rail,amber,deep,mint,color}=k;
      drum(0,0,0,50,6,deep,48,14);
      drum(0,6,0,48,3,color,46,14);
      round(9,(x,z,i,a)=>{
        const h=[51,63,87,68,31,43,23,37,48][i];
        column(k,x*38,z*38,9,6.7,h);
        if(i===2||i===5||i===7)return;
        rail([x*38,9+h,z*38],[Math.cos(a+.697)*38,10+h,Math.sin(a+.697)*38],3.7,amber);
      });
      wall(4,0,9,0,21,29,18,deep,null);
      pair(5,0,40,0,17,19,24);
      drum(0,36,0,14,5,mint,9);
    }],
    'Métier des Moires':['Loom of the Moirai',k=>{
      const {hoop,chain,rail,box,ball,deep,mint,amber,color,pearl}=k;
      hoop(0,51,0,46,48,6,25,color,24);
      hoop(0,51,0,38,40,2,20,amber);
      for(const d of ends){
        box(d*34,0,0,16,9,78,deep);
        rail([d*34,8,0],[d*37,31,0],4,color);
        rail([d*31,22,-12],[d*31,79,-12],1.6,amber);
      }
      for(let i=0;i<3;i++){
        const x=i*18-18,c=[pearl,mint,'#f3526a'][i];
        chain(1.3,c,[x,88,0],[x,68,-7],[x+8,46,-7],[x-6,33,2],[x,13,1]);
        ball(x,66,-7,4,4,10,c,7,4);
      }
      rail([-31,28,-14],[31,42,-14],1.5,pearl);
      rail([-13,32,-14],[12,38,-14],3.8,deep);
    }],
    'Falaise des Reflets':['Cliff of Reflections',k=>{
      const {drum,tooth,tri,rail,amber,mint,deep,pearl,color}=k;
      for(let i=0;i<7;i++){
        const x=(i-3)*13,h=[30,62,54,93,71,78,39][i],z=i%2?15:-10;
        drum(x,0,z,17,h,deep,14,5);
        drum(x,h,z,14,5,color,11,5);
        tri([x-9,h-7,z-12],[x+9,h-8,z-12],[x,11,z-18],i%2?mint:color);
        rail([x-9,h-6,z-13],[x,12,z-19],.83,pearl);
      }
      for(const d of ends){
        tooth(d*13,0,-34,14,39,mint);
        tooth(d*30,0,-39,8,17,amber);
      }
    }]
  }
};
