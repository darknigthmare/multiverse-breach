import {ends} from './kartMonumentKit.js';

// Aevum uses the number of apertures, not the time of day, to mark the
// four station platforms. All four faces show midnight, even at noon.
function platform(k,order){
  const {box,wall,clock,rail,deep,pearl,mint,color,amber}=k;
  const h=[39,44,37,29][order-1];
  box(0,0,0,94,5,85,deep);
  for(const d of ends){
    wall(4,32*d,5,0,18,h,65,color,0);
    rail([d*11,5,0],[d*11,h,0],1.3,pearl);
    rail([d*38,4,-35],[d*38,h+4,-35],1.2,mint);
  }
  box(0,h,0,92,9,83,deep);
  for(let i=0;i<order;i++){
    const x=(i-(order-1)*.5)*15;
    for(const z of ends)box(x,h+2,z*42,8,5,3,i===order-1?amber:mint);
  }
  const w=[81,64,78,84][order-1];
  clock(0,h+9,0,w,32,63);
  return h+41;
}

export const midnights={
  'Premier Minuit':['First Midnight',k=>{
    const y=platform(k,1);
    k.box(0,y,0,88,4,73,k.amber);
    k.taper(0,y+4,0,78,13,70,.15,k.color);
    k.tooth(0,y+12,0,10,8,k.mint);
  }],
  'Deuxième Minuit':['Second Midnight',k=>{
    const y=platform(k,2);
    for(const d of ends){
      k.drum(36*d,45,0,10,37,k.deep,8);
      k.drum(36*d,82,0,12,4,k.amber);
      k.drum(36*d,86,0,9,14,k.mint,0);
    }
    k.hoop(0,y,0,31,11,3,7,k.amber,12,0,Math.PI);
  }],
  'Troisième Minuit':['Third Midnight',k=>{
    const y=platform(k,3);
    for(let i=0;i<3;i++){
      k.box(0,y+i*4,0,89-i*16,4,85-i*12,i===1?k.mint:k.deep);
      k.tooth((i-1)*22,y+12,0,6,i===1?10:7,k.amber);
    }
    for(const d of ends)k.hoop(0,62,d*34,44,20,2,3,k.mint,22);
  }],
  'Quatrième Minuit':['Fourth Midnight',k=>{
    const y=platform(k,4);
    k.box(0,y,0,94,4,80,k.mint);
    for(const d of ends)for(const e of ends){
      k.drum(d*34,y+4,e*25,10,11,k.deep);
      k.drum(d*34,y+15,e*25,13,9,k.color,0);
    }
    k.ball(0,y+5,0,30,18,26,k.amber,10,5);
    k.tooth(0,y+18,0,9,12,k.pearl);
  }]
};
