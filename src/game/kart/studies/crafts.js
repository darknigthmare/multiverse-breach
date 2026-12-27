import {ends} from '../kartMonumentKit.js';

function seat(k,pair){
  const {box,rail,deep,metal,amber,rim}=k;
  const h=pair?73:98;
  for(const a of ends){
    for(const z of ends)box(a*34,0,z*29,11,32,12,deep);
    box(a*38,26,0,13,31,76,metal);
    box(a*38,56,0,18,6,81,amber);
    rail([a*33,43,32],[a*39,h,36],3,rim);
    if(pair)box(a*19,32,-3,36,14,57,metal);
  }
  box(0,22,0,84,12,76,deep);
  box(0,37,29,79,h-39,19,metal);
  if(!pair)box(0,32,-4,69,11,59,rim);
  box(0,h-4,29,86,4,22,amber);
}

export const crafts={
  bench:k=>seat(k,true),chair:k=>seat(k,false),
  harp(k){
    const {rail,box,metal,amber,deep,pearl}=k;
    box(0,0,0,83,10,51,deep);
    rail([-31,5,0],[31,8,0],6,amber);
    rail([-31,5,0],[41,84,0],5,metal);
    rail([-31,5,0],[-41,88,0],5,amber);
    k.chain(5,amber,[-42,92,0],[-13,78,0],[14,89,0],[39,86,0]);
    for(let i=0;i<8;i++){
      const x=-27+i*8;
      rail([x,12+8.8*i,0],[x,79+Math.abs(i-2)*1.6,0],.9,pearl);
    }
  },
  piano(k){
    const {box,rail,quad,metal,dark,pearl,amber}=k;
    for(const x of ends)for(const z of ends)box(x*33,0,z*29,9,47,9,dark);
    box(0,43,0,91,16,85,metal);
    box(0,58,1,93,13,82,dark);
    for(let i=0;i<19;i++){
      const x=i*4.4-39.6;
      box(x,69,-32,4,6,31,pearl);
      if(![0,3].includes(i%7))box(x-2,73,-25,2,6,17,dark);
    }
    quad([-45,69,39],[45,69,39],[45,98,-16],[-45,98,-16],metal);
    rail([-41,70,-8],[-41,95,-10],1.6,amber);
  },
  sandglass(k){
    const {drum,rail,rim,deep,mint,amber}=k;
    drum(0,0,0,46,9,deep);
    drum(0,9,0,38,38,mint,3);
    drum(0,47,0,6,8,amber);
    drum(0,55,0,3,36,rim,38);
    drum(0,91,0,46,9,deep);
    for(const x of ends)for(const z of ends)rail([29*x,9,29*z],[29*x,91,29*z],3.7,amber);
  },
  bedrock(k){
    const {box,taper,drum,rail,deep,metal,rim,amber}=k;
    taper(0,0,0,98,17,93,.7,deep);
    drum(0,17,0,36,13,metal,31,6);
    drum(0,30,0,26,52,rim,23,10);
    drum(0,83,0,34,11,metal,27,6);
    box(0,94,0,67,6,61,deep);
    for(const x of ends)rail([x*24,23,-14],[x*23,85,-11],2,amber);
  },
  waterfall(k){
    const {box,quad,rail,deep,metal,mint,pearl}=k;
    box(0,0,21,89,88,47,deep);
    box(0,0,0,96,7,92,metal);
    for(let i=-3;i<=3;i++){
      const x=12*i,h=7+Math.abs(i)*2,z=-31+2*i;
      quad([x-6,90,7],[x+6,90,7],[x+6,h,z],[x-6,h,z],i%2?mint:metal);
      rail([x,87,4],[x,h,z-1],1.2,pearl);
      k.ball(x,h+1,z,9,8,11,pearl,6,4);
    }
  },
  bamboo(k,m){
    const {rail,tri,metal}=k;
    const start=m.colors.length;
    for(let i=0;i<6;i++){
      const x=12*i-31,z=Math.sin(i*2.7)*21,h=99-5*(i%3);
      rail([x,0,z],[x+3,h,z],2.7,i%2?'#5c9542':'#9db040');
      for(let j=0;j<4;j++){
        const y=19+16*j,d=(i+j)%2?1:-1;
        rail([x,y,z],[x,y+3,z],3.6,'#465335');
        tri([x,y+3,z],[x+d*9,y+19,z-4],[x+d*16,y+25,z+2],metal);
      }
    }
    for(let c=start+3;c<m.colors.length;c+=4)m.colors[c]=-1-Math.max(0,m.positions[(c-3)*.75+1]-18)*.008;
  },
  laundryLine(k){
    const {box,chain,quad,pearl,metal,amber,deep}=k;
    for(const d of ends){
      box(d*41,0,0,7,97,10,deep);
      box(d*41,0,0,13,9,66,metal);
    }
    chain(1,deep,[-41,93,0],[0,78,3],[41,93,0]);
    for(let i=-2;i<=2;i++){
      const x=i*15,y=79+Math.abs(i)*5,h=i%2?53:64;
      quad([x-6,y,0],[x+6,y,0],[x+9,y-h,-14],[x-4,y-h,-16],i%2?metal:pearl);
      box(x,y,0,3,9,7,amber);
    }
  },
  seesaw(k){
    const {box,rail,metal,deep,dark,amber}=k;
    box(0,0,0,62,7,85,dark);
    for(const z of ends){
      rail([-26,5,z*22],[0,44,z*22],4,deep);
      rail([26,5,z*22],[0,44,z*22],4,deep);
      rail([-41,17,z*23],[41,77,z*23],3,metal);
    }
    for(const a of ends){
      box(a*39,42+a*29,0,20,7,55,amber);
      box(a*29,47+a*21,0,5,24,7,metal);
    }
  },
  goal(k){
    const {box,rail,pearl,deep,metal}=k;
    for(const x of ends){
      box(x*44,0,-29,6,89,7,pearl);
      rail([x*44,4,39],[x*44,87,-29],3,deep);
    }
    box(0,85,-29,97,6,7,pearl);
    for(let i=0;i<9;i++){
      rail([-43+i*11,0,39],[-43+i*11,86,-29],.95,metal);
      rail([-43,10*i,39-i*8],[44,10*i,39-i*8],.95,metal);
    }
    box(0,0,39,92,6,5,deep);
  }
};
