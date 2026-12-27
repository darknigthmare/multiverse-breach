import {ends} from '../kartMonumentKit.js';

export const parlour={
  chute(k){
    const {quad,rail,chain,box,metal}=k;
    const red='#e94931',gold='#ffd352',blue='#3974ad';
    const track=[[-46,6],[-29,11],[1,41],[22,76],[39,76]];
    for(let i=1;i<track.length;i++){
      const [x,y]=track[i-1],[u,v]=track[i];
      quad([x,y,-24],[x,y,24],[u,v,24],[u,v,-24],gold);
      for(const z of ends){
        quad([x,y,24*z],[x,y+8,24*z],[u,v+8,24*z],[u,v,24*z],red);
        rail([x,y+8,24*z],[u,v+8,24*z],1.7,red);
      }
    }
    for(const z of ends){
      chain(2.4,blue,[26,1,z*23],[26,94,z*23],[40,94,z*23],[47,0,z*23]);
      rail([-30,0,z*22],[-30,11,z*22],1.8,metal);
    }
    for(let i=0;i<5;i++)box(46-i,12+i*13,0,9,3,44,blue);
  },
  sand(k){
    const {drum,box,round,hoop,rail,tri}=k;
    const straw='#f6d395',honey='#efb669',umber='#8c5527';
    box(0,0,0,91,5,92,straw);
    for(const x of ends)for(const z of ends){
      const h=z>0?62:42;
      drum(31*x,5,30*z,16,h,honey,12,10);
      drum(31*x,h,30*z,15,7,straw,15,10);
      round(6,(u,v)=>box(31*x+11*u,h+5,30*z+11*v,7,9,7,honey));
    }
    for(const a of ends){
      box(31*a,4,0,15,32,61,honey);
      box(0,4,31*a,61,32,16,honey);
      hoop(0,4,39*a,12,25,10,3,umber,11,0,Math.PI);
      for(let i=-1;i<=1;i++)box(14*i,35,31*a,9,9,16,straw);
    }
    drum(0,5,0,21,62,straw,14,10);
    drum(0,67,0,16,12,honey,1,10);
    rail([0,72,0],[0,98,0],1.2,umber);
    tri([0,98,0],[24,93,0],[0,87,0],'#de5226');
  },
  sandbox(k){
    const {box,drum,rail}=k;
    box(0,0,0,96,39,86,'#ab6638');
    box(0,37,0,99,9,92,'#de9d63');
    box(0,45,0,89,6,82,'#e7c585');
    drum(12,48,3,25,31,'#ebbb68',10,10);
    drum(-21,51,-13,13,28,'#e04633',18,10);
    rail([-31,56,19],[-21,97,8],3,'#4677ba');
    box(-31,53,19,17,14,6,'#4677ba');
  },
  couch(k){
    const {box,deep,metal,rim,amber}=k;
    for(const a of ends)for(const b of ends)box(a*36,0,b*29,12,16,15,deep);
    box(0,14,0,96,23,82,deep);
    for(const a of ends){
      box(a*18,37,-7,34,17,64,rim);
      box(a*18,54,23,35,39,26,metal);
      box(a*42,34,0,15,34,80,metal);
      box(a*42,67,0,16,4,82,amber);
      for(const h of [61,76,88])box(a*18,h,10,3,3,3,amber);
    }
    box(0,32,36,95,65,13,deep);
  },
  book(k){
    const {box,rail,quad,metal,deep,pearl,amber}=k;
    box(0,1,7,9,97,28,deep);
    for(const a of ends){
      const cover=(x,y,d)=>[x*a,y,-x*.65+d+10];
      const page=(x,y)=>cover(x,y,-4);
      quad(cover(0,0,2),cover(47,0,2),cover(47,99,2),cover(0,99,2),metal);
      for(const x of [3,46])rail(cover(x,2,1),cover(x,97,1),3,amber);
      for(const h of [3,96])rail(cover(3,h,1),cover(46,h,1),3,amber);
      quad(page(3,5),page(45,5),page(45,94),page(3,94),pearl);
      for(let i=0;i<8;i++){
        const h=14+9*i;
        rail(cover(9,h,-5),cover(i%3===0?32:40,h,-5),.9,i===7?metal:deep);
      }
    }
  },
  submarine(k){
    const {ball,rail,chain,hoop,box,deep,pearl,mint}=k;
    const gold='#efb72b';
    ball(1,42,0,47,29,31,gold,16,8);
    box(3,65,0,27,17,28,gold);
    chain(3.2,deep,[9,79,0],[9,96,0],[19,96,0]);
    rail([-31,42,0],[-46,42,0],4,deep);
    for(const a of ends){
      rail([-46,42,0],[-46,42+22*a,10*a],5,gold);
      for(const x of [-21,0,21]){
        hoop(x,44,a*(x?27:30),10,10,3,6,deep,12);
        hoop(x,44,a*(x?27:30),7,7,7,4,mint,12);
      }
      rail([-23,13,11*a],[24,13,11*a],3,pearl);
    }
  },
  shower(k){
    const {box,chain,drum,white,metal,mint,deep}=k;
    box(0,0,0,96,9,92,white);
    box(0,9,38,92,90,11,deep);
    for(const a of ends){
      const x=22*a;
      box(x,14,30,39,81,6,mint);
      chain(2.4,metal,[x,32,25],[x,88,25],[x,88,-7]);
      box(x,35,23,15,6,12,white);
      drum(x,78,-7,13,9,metal,4,10);
      k.round(7,(px,pz)=>k.rail([x+px*8,78,-7+pz*8],[x+px*14,10,-7+pz*14],.55,white));
    }
  },
  bin(k){
    const {drum,round,rail,metal,rim,dark,deep}=k;
    drum(0,0,0,29,77,deep,42,10);
    round(10,(x,z)=>rail([x*29,3,z*29],[x*41,74,z*41],2,metal));
    drum(0,72,0,47,9,rim,47,12);
    drum(0,81,0,42,11,metal,23,12);
    k.chain(3,dark,[-10,89,0],[-10,98,0],[10,98,0],[10,89,0]);
  },
  hydrant(k){
    const {drum,ball,rail,hoop,dark,pearl}=k;
    const red='#d9442b';
    drum(0,0,0,36,8,dark);
    drum(0,8,0,21,65,red);
    for(const h of [12,69])drum(0,h,0,27,6,pearl);
    ball(0,74,0,23,19,23,red,9,5);
    drum(0,90,0,7,9,dark);
    for(const a of ends){
      rail([a*12,43,0],[a*43,43,0],12,red);
      rail([a*36,43,0],[a*45,43,0],16,dark);
    }
    hoop(0,46,-21,16,16,14,15,red,9);
    hoop(0,46,-32,11,11,11,9,pearl,7);
  },
  cans(k){
    const {drum,deep,metal,pearl,amber}=k;
    for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){
      const x=(j-(3-i)*.5)*24,y=i*25,z=i*4;
      drum(x,y,z,11,24,pearl,11,10);
      drum(x,y+3,z,11.3,18,(j+i)%2?metal:deep,11.3,10);
      drum(x,y+9,z,11.6,6,amber,11.6,10);
    }
  },
  pallet(k){
    const {box,amber,deep}=k;
    for(let i=0;i<4;i++){
      const y=i*24;
      for(const z of [-38,0,38])box(0,y,z,94,15,12,deep);
      for(let j=0;j<6;j++)box(j*16-40,y+15,0,13,8,89,amber);
    }
  },
  acorn(k){
    const {drum,ball,rail}=k;
    ball(0,37,0,33,37,33,'#b87732',10,6);
    drum(0,48,0,39,20,'#724327',35,11);
    drum(0,68,0,35,14,'#613c1f',14,11);
    rail([0,72,0],[17,94,0],4,'#402311');
    k.round(8,(x,z)=>rail([x*37,48,z*37],[x*36,68,z*36],2,'#9b6329'));
  },
  starCase(k){
    const {wall,drum,tri,deep,amber}=k;
    wall(1,0,0,1,98,73,71,deep);
    for(let i=0;i<5;i++){
      const x=(i-2)*19;
      drum(x,72,-24,2,15,amber);
      const p=a=>[x+Math.cos(a)*9,87+Math.sin(a)*11,-24];
      for(let j=0;j<5;j++)tri([x,87,-30],p(j*1.257+1.57),p((j+2)*1.257+1.57),amber);
    }
  },
};
