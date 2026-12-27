import {ends} from '../kartMonumentKit.js';

function tractor(k,snow){
  const {box,hoop,rail,deep,dark,metal,amber,mint}=k;
  const paint=snow?'#e26f2b':metal;
  for(const a of ends){
    const z=34*a;
    box(0,0,z,62,32,14,dark);
    box(0,6,z,63,20,16,deep);
    for(const x of [-30,-10,10,30]){
      hoop(x,16,z,12,12,5,21,metal,10);
      hoop(x,16,z,7,7,7,23,dark,10);
      box(x,13,z,6,6,26,amber);
    }
    for(const x of ends)hoop(x*31,16,z,16,16,6,19,dark,10);
  }
  box(0,17,0,81,18,59,deep);
  box(-4,35,0,83,12,78,paint);
  if(snow){
    box(9,47,0,47,17,54,paint);
    box(13,64,0,38,21,52,mint);
    for(const a of ends)for(const b of ends)box(a*19+13,64,25*b,4,22,4,deep);
    box(11,84,0,49,6,59,paint);
    box(-18,50,21,6,48,8,dark);
    box(-28,47,-8,24,17,38,deep);
    for(const a of ends)box(38,36,a*21,6,9,14,'#f9fcbd');
  }else{
    k.taper(-7,45,0,62,32,53,.64,paint);
    rail([8,66,0],[44,71,0],4,dark);
    k.drum(-16,77,0,14,9,deep);
    k.drum(-16,86,0,12,4,metal);
  }
}

export const outings={
  cistern(k){
    const {rail,drum,round,deep,rim,metal,amber}=k;
    for(const a of ends)for(const b of ends){
      const x=a*24,z=b*24;
      rail([x,47,z],[x*1.35,1,z*1.35],3.7,deep);
      rail([x,43,z],[-x*1.3,9,z*1.3],1.6,metal);
      rail([x,43,z],[x*1.3,9,-z*1.3],1.6,metal);
    }
    drum(0,0,0,5,45,deep);
    drum(0,40,0,39,44,'#98573a',39,16);
    round(16,(x,z)=>rail([39*x,41,39*z],[39*x,84,39*z],1.1,'#d79865'));
    for(const y of [41,51,72,81])drum(0,y,0,42,3,deep,42,16);
    drum(0,84,0,46,15,rim,2,16);
    for(const a of ends)rail([a*6,1,-43],[a*6,86,-43],1.4,metal);
    for(let i=0;i<10;i++)rail([-6,6+i*8,-43],[6,6+i*8,-43],1,amber);
  },
  roseWindow(k){
    const {hoop,round,tri,deep,metal,amber,mint,pearl}=k;
    for(const a of ends){
      hoop(0,50,a*14,49,49,5,6,deep,24);
      hoop(0,50,a*16,44,44,2,3,amber,24);
    }
    round(12,(x,y,i,a)=>{
      tri([0,50,0],[x*44,50+y*44,0],[44*Math.cos(a+.525),50+44*Math.sin(a+.525),0],i%2?mint:metal);
      hoop(28*x,50+28*y,0,10,10,2,31,deep,9);
      k.rail([0,50,0],[x*44,50+y*44,0],1.4,pearl);
    });
    hoop(0,50,0,16,16,3,34,amber,12);
    hoop(0,50,0,9,9,9,36,pearl,12);
  },
  pharos(k){
    const {drum,rail,round,pearl,deep,mint,metal}=k;
    for(let i=0;i<5;i++)drum(0,i*14,0,37-i*4,14,i%2?'#b13731':pearl,33-i*4,12);
    drum(0,70,0,26,4,deep,26,12);
    drum(0,74,0,15,16,mint,15,12);
    round(6,(x,z)=>rail([16*x,74,16*z],[16*x,90,16*z],1.3,deep));
    drum(0,90,0,20,10,metal,2,12);
  },
  snowcat:k=>tractor(k,true),armour:k=>tractor(k,false),
  grabber(k){
    const {box,rail,hoop,deep,metal,amber}=k;
    box(-21,0,6,49,11,69,deep);
    rail([-21,8,6],[-37,68,6],9,metal);
    rail([-37,68,6],[24,87,6],8,metal);
    for(const [x,y] of [[-21,10],[-37,68],[24,87]]){
      hoop(x,y,6,12,12,5,31,deep,9);
      hoop(x,y,6,7,7,7,32,amber,9);
    }
    rail([24,86,6],[24,58,6],5,deep);
    for(const d of ends)k.chain(4,amber,[24,58,6],[24+20*d,41,6],[24+9*d,22,6]);
  },
  nest(k){
    const {rail,drum,ball}=k;
    drum(0,3,0,27,42,'#764831',44,12);
    for(let i=0;i<4;i++){
      k.round(9,(x,z,j,a)=>{
        const r=31+i*4,y=6+i*12;
        rail([x*r,y,z*r],[Math.cos(a+.81)*r,y+8,Math.sin(a+.81)*r],4.6,j%2?'#9c6332':'#cd8855');
      },i*.4);
    }
    for(const x of [-19,0,19])ball(x,x?59:69,x===0?-14:7,14,25,15,'#ffecb3',9,5);
  },
  pool(k){
    const {drum,rail,chain,pearl,mint,metal}=k;
    drum(0,0,0,47,42,'#2778ab',47,16);
    drum(0,42,0,49,7,pearl,49,16);
    drum(0,49,0,44,2,'#60d5ec',44,16);
    for(const a of ends){
      chain(2.4,metal,[13*a,3,-47],[13*a,82,-47],[13*a,93,-36],[13*a,93,-27],[13*a,74,-19],[13*a,49,-19]);
    }
    for(let i=0;i<4;i++)rail([-13,15+18*i,-47],[13,15+18*i,-47],2.7,mint);
  },
  sprinkler(k){
    const {rail,drum,box,pearl,mint,metal,deep}=k;
    box(0,1,0,93,13,39,deep);
    drum(0,11,0,21,24,metal,11);
    rail([-37,34,-8],[37,34,8],6,metal);
    for(let i=-3;i<=3;i++){
      let p=[i*11,34,i*2.4];
      for(let j=1;j<=7;j++){
        const s=j/7;
        const q=[i*(11+3*s),34+239*s*(1-s),i*2.4+45*s];
        rail(p,q,1.3,j%2?pearl:mint);p=q;
      }
    }
  },
  cartwheel(k){
    const {box,hoop,rail,amber,deep,rim}=k;
    box(-11,27,0,68,11,66,deep);
    for(const a of ends){
      for(let i=0;i<3;i++)box(-11,38+i*13,29*a,73,9,7,rim);
      box(-44,36,13*a,5,47,32,rim);
      rail([-23,31,21*a],[46,39,21*a],3,amber);
      for(const x of [-31,11])box(x,26,32*a,6,61,6,deep);
      hoop(-13,26,37*a,25,25,5,10,deep,14);
      k.round(8,(x,y)=>rail([-13,26,37*a],[-13+x*21,26+y*21,37*a],1.6,amber));
    }
  },
  signal(k){
    const {box,wall,pair,deep,metal,mint}=k;
    box(0,0,0,83,8,64,deep);
    wall(6,-11,8,0,58,57,51,deep);
    box(-14,62,0,63,29,59,metal);
    pair(5,-11,67,0,47,19,61);
    box(-14,91,-6,42,6,11,deep);
    box(21,51,-13,33,6,31,mint);
    for(const a of ends)box(32,12,a*23,22,65,9,deep);
  },
  bumper(k){
    const {box,deep,metal}=k;
    for(const a of ends){
      box(a*31,0,0,13,83,17,deep);
      box(a*31,0,0,19,9,86,metal);
      k.drum(a*31,82,0,7,13,'#fd6c27');
    }
    for(let i=-4;i<=4;i++)box(i*11,42,0,11,36,21,i%2?'#e94d3c':'#f6ddbc');
  },
};
