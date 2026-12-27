import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

function strings(k,round){
  const {ball,box,rail,deep,amber,dark,metal,pearl}=k;
  if(round){
    ball(0,21,0,45,22,32,metal,12,6);
    ball(0,38,0,33,12,27,metal,9,5);
    k.hoop(0,27,-29,17,9,14,7,dark,12);
  }else{
    k.taper(0,0,0,67,92,44,1.18,deep);
    box(0,9,-25,59,3,7,amber);
    box(0,86,-25,64,5,7,amber);
  }
  const n=round?2:4;
  if(round)box(0,40,0,19,49,11,dark);
  box(0,88,0,29,12,19,amber);
  for(let i=-n;i<=n;i++){
    rail([8*i,14,-32],[3*i,91,round?-7:-29],1,i?pearl:amber);
    if(round)box(i*8,90+i*3,0,5,3,12,deep);
  }
  if(round)box(0,13,-30,42,3,9,dark);
}

function lightTower(k,audio){
  const {box,rail,hoop,dark,metal,mint,rim,deep}=k;
  for(const a of ends)for(const z of ends)box(a*35,0,z*22,6,96,7,rim);
  for(let j=0;j<3;j++){
    const y=7+30*j;
    box(0,y,-3,75,27,52,deep);
    for(const z of ends){
      if(audio){
        hoop(0,y+14,z*31-3,24,11,7,4,dark,12);
        hoop(0,y+14,z*32-3,13,6,12,6,metal,10);
      }else{
        for(let i=0;i<5;i++)box(9*i-18,y+4,z*28-3,5,6+(i+j*2)%4*4,4,i===j?mint:metal);
      }
    }
    for(const a of ends)rail([a*39,y,-21],[a*39,y+23,22],2,metal);
  }
  box(0,0,0,91,6,77,dark);
  box(0,94,0,91,6,77,metal);
}

export const stage={
  speaker:k=>lightTower(k,true),meter:k=>lightTower(k,false),
  guitar:k=>strings(k,true),zither:k=>strings(k,false),
  board(k){
    const {box,pair,deep,metal,amber,dark}=k;
    box(0,0,0,94,12,76,dark);
    for(const x of ends)box(x*27,11,0,8,42,36,deep);
    box(0,34,0,95,64,26,deep);
    pair(5,0,40,0,87,52,27);
    for(const h of [32,96])box(0,h,0,100,4,36,h>40?amber:metal);
  },
  screen(k){
    const {box,chain,dark,mint,metal,deep}=k;
    for(const a of ends){
      box(a*41,0,0,9,99,81,deep);
      for(const b of ends)chain(1.7,metal,[a*42,8,b*39],[a*42,88,b*14],[a*42,93,b*34]);
    }
    box(0,27,0,89,68,14,dark);
    box(0,32,0,74,57,15,mint);
    box(0,0,0,96,9,95,deep);
  },
  stage(k){
    const {box,rail,wall,amber,deep,dark,mint,metal}=k;
    wall(7,0,0,0,94,14,94,deep,4);
    for(const x of ends){
      for(const z of ends)box(x*41,12,z*37,6,83,7,metal);
      for(let j=0;j<3;j++){
        const y=15+j*25;
        rail([x*41,y,-33],[x*41,y+25,33],2,amber);
        rail([x*41,y+25,-33],[x*41,y,33],2,amber);
      }
    }
    box(0,92,0,97,8,99,dark);
    for(let i=0;i<6;i++)box(i*14-35,85,-28,8,8,10,i%2?mint:amber);
  },
  desk(k){
    const {box,pair,deep,mint,metal,amber,dark}=k;
    for(const x of ends)box(x*41,0,0,11,62,69,dark);
    box(0,49,0,96,13,94,deep);
    pair(7,0,49,0,83,12,95);
    for(let i=0;i<7;i++){
      const x=-36+i*12;
      box(x,62,0,3,2,68,dark);
      box(x,63,i%2?17:-17,8,5,9,i%2?metal:amber);
      box(x,79,21,7,9,4,mint);
    }
    box(0,64,29,96,29,14,deep);
  },
  drum(k){
    const {drum,rail,deep,amber,metal,pearl,round}=k;
    drum(0,0,0,44,9,deep,49,12);
    drum(0,9,0,42,68,metal,42,12);
    drum(0,77,0,49,9,deep,44,12);
    drum(0,86,0,39,2,pearl,39,12);
    round(10,(x,z,i,a)=>rail([x*46,7,z*46],[46*Math.cos(a+.48),76,46*Math.sin(a+.48)],2,i%2?amber:pearl));
    rail([-21,98,-29],[27,91,19],2,amber);
  },
  gong(k){
    const {box,hoop,rail,dark,metal,amber,deep}=k;
    for(const a of ends){
      box(a*43,0,0,8,99,17,deep);
      rail([a*12,76,0],[a*19,94,0],1.45,dark);
      box(a*43,0,0,14,5,67,dark);
    }
    box(0,89,0,99,6,22,metal);
    hoop(0,45,0,34,35,8,12,dark);
    hoop(0,45,0,28,29,27,9,amber);
    hoop(0,45,0,11,11,10,19,metal,12);
  },
  reel(k){
    const {box,rail,hoop,round,deep,rim,metal,dark}=k;
    hoop(0,56,0,38,38,19,51,dark);
    for(const d of ends){
      hoop(0,56,d*28,44,44,5,5,metal);
      round(6,(x,y)=>rail([0,56,d*28],[40*x,56+40*y,d*28],2.65,rim));
      rail([0,54,d*32],[0,2,d*32],4,deep);
    }
    box(0,0,0,77,9,87,rim);
    box(0,52,0,11,9,76,metal);
  },
  basket(k){
    const {box,rail,round,deep,amber,rim,pearl,dark}=k;
    box(0,0,0,78,8,64,dark);
    box(0,8,21,9,83,10,rim);
    box(0,60,11,91,38,7,deep);
    box(0,62,8,82,33,4,pearl);
    box(0,65,4,46,22,5,amber);
    box(0,68,2,36,16,5,pearl);
    round(10,(x,z,i,a)=>{
      const p=[19*x,64,-20+19*z],q=[19*Math.cos(a+.63),64,-20+19*Math.sin(a+.63)];
      rail(p,q,2,amber);
      rail(p,[Math.cos(a+.54)*11,44,-20+Math.sin(a+.54)*11],.8,pearl);
      rail(q,[Math.cos(a+.07)*11,44,-20+Math.sin(a+.07)*11],.8,pearl);
    });
  },
  windmill(k){
    const {box,rail,taper,quad,metal,pearl,amber,dark,deep}=k;
    taper(0,0,6,69,67,75,.48,deep);
    k.drum(0,67,6,36,22,metal,1,7);
    box(0,54,-20,11,9,29,amber);
    k.round(4,(x,y,i)=>{
      const at=(a,b)=>[a*x-b*y,58+a*y+b*x,-37];
      rail(at(0,0),at(44,0),1.6,dark);
      quad(at(12,0),at(44,0),at(44,-10),at(12,-5),i%2?pearl:tint(amber,1.2));
    },.68);
  },
  rocket(k){
    const {drum,tri,round,metal,amber,dark,pearl,rim}=k;
    drum(0,0,0,19,15,dark,10);
    drum(0,15,0,17,56,pearl,20);
    drum(0,51,0,21,9,amber);
    drum(0,71,0,20,29,metal,0);
    round(4,(x,z)=>{
      tri([x*13,43,z*13],[x*41,0,z*41],[x*13,16,z*13],rim);
      k.rail([x*13,43,z*13],[x*41,0,z*41],2,metal);
    },.77);
  }
};
