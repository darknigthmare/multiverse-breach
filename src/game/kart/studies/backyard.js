import {ends} from '../kartMonumentKit.js';

export const backyard={
  stool(k){
    const {round,rail,drum,amber,deep,rim}=k;
    round(4,(x,z)=>{
      rail([x*24,82,z*24],[x*38,1,z*38],4,deep);
      rail([x*33,32,z*33],[-z*33,32,x*33],2,amber);
    });
    drum(0,79,0,44,8,amber,43,12);
    drum(0,87,0,43,11,rim,39,12);
  },
  balloon(k){
    const {ball,rail,amber,pearl,metal}=k;
    for(const a of [-1,0,1]){
      const x=27*a,h=a===0?78:55,c=a>0?amber:a===0?'#d64561':metal;
      rail([0,2,3],[x,h,0],.9,pearl);
      ball(x,h,0,19,21,21,c,10,6);
      ball(x+7,h+6,-18,4,5,3,pearl);
      k.tooth(x,h-25,0,4,8,c);
    }
  },
  spyglass(k){
    const {box,rail,chain,hoop,round,deep,dark,metal,amber,mint}=k;
    round(3,(x,z)=>rail([0,47,0],[32*x,1,39*z],3.2,dark));
    box(0,39,0,9,24,16,metal);
    chain(6,dark,[-44,42,0],[0,62,0],[42,81,0]);
    rail([-21,52,0],[41,80,0],11,amber);
    rail([23,71,0],[43,81,0],14,deep);
    rail([41,80,0],[46,83,0],12,mint);
    rail([-41,43,0],[-46,41,0],7,metal);
    hoop(0,55,-11,11,11,5,8,amber,12);
  },
  bulb(k){
    const {box,rail,chain,drum,ball,amber,pearl,dark,deep}=k;
    box(0,95,0,89,5,73,dark);
    rail([0,95,0],[0,74,0],2.1,dark);
    drum(0,57,0,13,22,deep);
    for(let i=0;i<3;i++)drum(0,62+i*6,0,16,3,amber);
    ball(0,28,0,33,27,33,'#f8bc39',12,7);
    drum(0,43,0,24,15,pearl,14,12);
    chain(1.7,pearl,[-17,41,-21],[-7,21,-34],[0,32,-35],[7,21,-34],[17,41,-21]);
  },
  tTower(k){
    const {box,wall,pair,deep,metal,amber}=k;
    box(0,0,0,61,6,76,deep);
    wall(0,0,5,0,33,68,58,deep);
    box(0,68,0,99,8,77,metal);
    wall(0,0,75,0,96,19,78,deep);
    pair(7,0,68,0,89,6,79);
    box(0,94,0,98,4,82,amber);
    for(const a of ends){
      box(0,6,34*a,23,11,11,metal);
      box(0,17,34*a,31,2,16,amber);
      for(const b of ends)box(b*4,6,40*a,7,9,3,deep);
      k.rail([a*16,51,0],[a*39,68,0],2.2,metal);
    }
  },
  logs(k){
    const {rail,box}=k;
    for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){
      const x=(j-(3-i)*.5)*23,y=i*22+13;
      rail([x,y,-41],[x,y,41],10.7,(i+j)%2?'#724336':'#553325');
      for(const z of ends){
        rail([x,y,40*z],[x,y,44*z],8.3,'#ebc07a');
        rail([x,y,44*z],[x,y,46*z],3.4,'#c18245');
      }
    }
    for(const a of ends)box(a*46,0,3,6,42,78,'#8e653f');
  },
  drawer(k){
    const {box,ball,rail,rim,metal,dark,deep,pearl}=k;
    box(0,0,14,91,92,55,deep);
    box(0,93,14,96,6,59,rim);
    for(let i=0;i<3;i++){
      const y=4+i*28;
      box(0,y,-12,84,24,6,metal);
      box(0,y+11,-16,26,5,6,pearl);
    }
    box(0,60,-26,86,5,41,dark);
    box(0,58,-45,86,24,6,rim);
    box(0,69,-47,27,5,6,pearl);
    for(const x of [-31,-12,10,29]){
      rail([x,63,-29],[x,87,-34],2.1,pearl);
      ball(x,89,-34,6,9,3,pearl,8,4);
    }
  },
  hopper(k){
    const {box,taper,rail,deep,metal,amber,rim}=k;
    taper(0,9,0,69,67,61,1.3,deep);
    box(0,74,0,95,9,83,metal);
    box(0,82,0,86,2,76,'#191826');
    for(const a of ends){
      box(0,35,a*36,73,9,4,amber);
      for(const b of ends){
        const x=27*a,z=29*b;
        rail([x-3,11,z],[x+3,11,z],9,rim);
        rail([x,13,z],[x*1.35,77,z*1.3],1.9,metal);
      }
    }
  },
  panel(k){
    const {box,metal,amber,rim,deep}=k;
    box(0,0,0,99,95,26,metal);
    for(let i=0;i<14;i++)box(i*7-46,0,0,3,95,28,i%2?amber:rim);
    box(0,0,0,99,8,32,deep);
    box(0,94,0,99,5,32,deep);
    box(32,0,-13,28,95,54,metal);
    for(let i=0;i<4;i++)box(23+i*6,0,-14,2,95,55,rim);
  },
  trusses(k){
    const {box,rail,deep,metal,amber}=k;
    for(const a of ends)for(const b of ends){
      const x=31*a,z=31*b;
      box(x,0,z,12,94,12,deep);
      for(let j=0;j<3;j++){
        rail([x,j*31+1,z],[x,(j+1)*31,-z],3,metal);
        rail([x,j*31+2,z],[-x,(j+1)*31,z],2.5,amber);
      }
    }
    box(0,89,0,98,9,96,metal);
  },
};
