import {ends} from '../kartMonumentKit.js';

function cake(k,n){
  const {drum,round,pearl,metal,amber}=k;
  const h=78/n;
  drum(0,0,0,49,6,metal,47,14);
  for(let i=0;i<n;i++){
    const r=44-i*12,y=6+i*h;
    drum(0,y,0,r,h*.8,i%2?'#bc4161':'#573220',r,12);
    drum(0,y+h*.38,0,r*1.03,h*.14,pearl,r*1.03,12);
    drum(0,y+h*.8,0,r*1.05,h*.2,pearl,r*1.05,12);
    round(9,(x,z)=>drum(r*.89*x,y+h,r*.89*z,3,6,'#df395d',1,5));
  }
  drum(0,84,0,4,11,amber);
  k.tooth(0,93,0,6,7,pearl);
}

export const stalls={
  cake:k=>cake(k,3),tart:k=>cake(k,1),
  basin(k){
    const {box,chain,pearl,deep,metal,amber}=k;
    box(0,0,0,85,42,71,deep);
    box(0,42,0,96,11,89,pearl);
    k.drum(0,52,-3,38,7,'#3e859d',44,12);
    k.drum(0,59,-3,35,3,'#245467',35,12);
    chain(3,metal,[0,50,37],[0,85,37],[0,97,24],[0,97,7],[0,84,7]);
    for(const a of ends)box(a*21,53,35,9,16,11,amber);
  },
  oven(k){
    const {box,hoop,pearl,deep,metal,amber,rim}=k;
    box(0,0,0,91,93,78,rim);
    box(0,9,-38,76,45,11,deep);
    box(0,17,-43,67,26,3,amber);
    box(0,56,-41,81,4,11,pearl);
    for(const x of [-28,-9,9,28])hoop(x,74,-41,7,7,6,12,metal,9);
    box(0,93,0,98,6,92,deep);
  },
  pencils(k){
    const {drum,round,rail,deep,pearl,amber,metal}=k;
    drum(0,0,0,33,48,deep,41,12);
    drum(0,38,0,42,6,metal);
    round(7,(x,z,i)=>{
      const h=77+i%4*6;
      rail([x*14,42,z*14],[x*38,h,z*38],4,[amber,'#ba3042','#2a9898'][i%3]);
      drum(x*38,h-1,z*38,5,6,pearl,0,5);
    });
  },
  anvil(k){
    const {box,taper,tri,deep,metal,rim,amber}=k;
    taper(0,0,0,84,15,88,.71,deep);
    taper(0,12,0,64,28,63,.51,metal);
    taper(0,37,0,33,23,41,1.67,deep);
    box(-6,59,0,68,31,76,metal);
    box(-6,90,0,72,8,79,rim);
    for(const a of ends)tri([26,59,a*36],[26,93,a*36],[49,94,0],amber);
    tri([26,59,-36],[26,59,36],[49,94,0],deep);
    tri([26,93,36],[26,93,-36],[49,94,0],rim);
  },
  saucer(k){
    const {drum,ball,round,dark,metal,amber,mint,rim}=k;
    drum(0,18,0,19,23,dark,48,16);
    drum(0,41,0,48,9,metal,45,16);
    drum(0,50,0,45,13,rim,23,16);
    ball(0,64,0,23,29,23,mint,12,7);
    round(12,(x,z)=>drum(46*x,42,46*z,3,5,amber,3,6));
    round(3,(x,z)=>k.rail([x*14,24,z*14],[x*31,2,z*31],2.7,dark));
  },
  gyro(k){
    const {box,rail,hoop,round,deep,dark,metal,amber,mint}=k;
    box(0,0,0,87,9,88,dark);
    hoop(0,55,0,42,43,5,12,metal,24);
    hoop(0,55,0,33,29,4,24,amber);
    round(13,(x,y,i,a)=>{
      rail([x*29,55+y*12,y*36],[Math.cos(a+.486)*29,55+Math.sin(a+.486)*12,Math.sin(a+.486)*36],2.2,deep);
    });
    k.ball(0,55,0,16,15,16,mint,8,5);
  },
  honey(k){
    const {drum,hoop,round,metal,deep,dark,mint}=k;
    drum(0,0,0,38,86,dark,24);
    round(6,(x,y,i)=>{
      hoop(x*25,53+y*29,-20,17,18,6,41,i%2?metal:deep,6);
      hoop(x*25,53+y*29,-19,10,11,10,29,mint,6);
    });
    hoop(0,53,-21,16,17,4,48,metal,6);
    drum(0,82,0,28,16,metal,14,6);
  },
  cloud(k){
    const {ball,pearl,mint,metal}=k;
    ball(-24,28,8,24,24,29,pearl,8,5);
    ball(1,38,9,27,37,39,mint,9,6);
    ball(23,29,7,25,26,32,pearl,8,5);
    ball(-7,23,-12,32,23,29,pearl,9,5);
    for(const x of [-27,14,28])k.tooth(x,54-Math.abs(x)*.24,-6,6,26,metal);
  },
  ribbon(k){
    const {quad,rail,pearl}=k;
    const palette=['#d7426a','#ee853e','#f6ce5e','#69ad7a','#61aadd','#856dcc'];
    const point=(i,j)=>[-47+i*15.5,31+Math.sin(i*.98)*10+j*9,-19+j*6+i];
    for(let i=0;i<6;i++)for(let j=0;j<6;j++){
      quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),palette[j]);
      if(j===0||j===5)rail(point(i,j),point(i+1,j),1,pearl);
    }
    for(const x of ends)k.box(x*42,0,0,5,33,21,k.deep);
  }
};
