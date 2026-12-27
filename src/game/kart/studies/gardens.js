import {grovePlant,markLeaves} from '../kartGrove.js';
import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

const plant=planting=>(k,mesh,plan)=>{
  const {color,metal}=k;
  const local=plan||{stone:color,leaf:color,tip:metal,seed:3,theme:'forest'};
  grovePlant(mesh,{...local,planting},0,0,0,97,(local.seed%23)*.23);
};

function limb(k,mesh,fruits){
  const {chain,rail,ball,color,metal,mint,dark}=k;
  const first=mesh.positions.length;
  chain(6,dark,[-5,0,0],[4,32,-1],[-4,62,7],[6,88,0]);
  for(const a of ends){
    chain(4,color,[2,42,1],[28*a,51,2],[36*a,71,7],[46*a,80,11]);
    chain(2.4,color,[a*34,67,6],[24*a,82,-12],[24*a,98,-20]);
    chain(1.7,color,[24*a,87,-14],[12*a,92,-21],[10*a,99,-31]);
    rail([32*a,61,8],[42*a,71,26],2.5,dark);
    chain(2,dark,[-4,58,4],[-14*a,80,24],[-11*a,92,39]);
    for(const z of ends)rail([-5,8,2],[a*24,3,z*26],3.4,dark);
    if(fruits)for(let i=0;i<3;i++){
      const x=a*(12+i*11),y=32+(a+i)*6,z=i*18-19;
      rail([24*a,81,-11],[x,y,z],1,metal);
      ball(x,y,z,8,13,9,i%2?mint:metal,7,4);
    }
  }
  markLeaves(mesh,first,0,100,.42);
}

export const gardens={
  palm:plant('palm'),pine:plant('fir'),birch:plant('birch'),cedar:plant('cypress'),
  oak:plant('plane'),bloom:plant('blossom'),coral:plant('coral'),
  fern:plant('fern'),voxel:plant('voxel'),basalt:plant('basalt'),prism:plant('prism'),
  bare:(k,m)=>limb(k,m,false),fruits:(k,m)=>limb(k,m,true),
  roots(k,m){
    const first=m.positions.length;
    const {chain,rail,color,dark,rim}=k;
    for(const x of ends)for(const z of ends){
      chain(7,z<0?color:dark,[x*37,2,z*31],[x*38,36,z*12],[x*26,68,z*25],[0,85,z*9]);
      chain(4,rim,[x*32,0,-z*27],[x*24,41,0],[x*29,68,z*12],[x*42,97,z*19]);
      rail([x*37,17,z*23],[x*47,2,z*4],4,dark);
      rail([x*26,64,z*25],[x*18,47,z*23],1,rim);
    }
    markLeaves(m,first,0,100,.18);
  },
  cliff(k){
    const {taper,drum,deep,color,rim,dark,metal}=k;
    taper(0,0,0,95,21,91,.83,dark);
    drum(-7,12,2,43,43,deep,38,7);
    drum(-7,53,2,40,33,color,28,7);
    drum(-7,84,2,29,14,rim,27,7);
    for(const a of ends){
      taper(a*31,0,-34,29,a>0?58:33,27,.56,color);
      taper(a*33,0,27,25,a>0?39:73,31,.37,metal);
    }
  },
  peak(k){
    const {drum,tri,deep,rim,metal,color}=k;
    drum(0,0,0,49,82,color,12,7);
    drum(0,73,0,18,27,metal,0,7);
    for(const a of ends){
      drum(28*a,0,-24,24,a>0?65:52,deep,3,6);
      tri([0,91,0],[a*33,0,-28],[-a*5,0,-49],rim);
      tri([0,91,0],[-a*4,0,46],[a*32,0,30],deep);
    }
  },
  outcrop(k){
    const {ball,taper,deep,color,rim,metal}=k;
    ball(-4,28,6,43,32,41,deep,7,4);
    ball(8,55,2,34,41,31,color,7,4);
    taper(-24,17,-23,38,53,35,.38,rim);
    taper(23,0,-27,46,46,34,.54,metal);
  },
  canyon(k){
    const {drum,color,dark,metal}=k;
    for(let i=0;i<6;i++){
      const w=[47,41,36,39,33,39][i];
      drum(0,16*i,0,w,17,i%3?tint(color,1.3-i*.07):dark,w+(i%2?3:-7),7);
    }
    drum(0,98,0,42,2,metal,39,7);
  },
  grotto(k){
    const {taper,drum,deep,color,metal,rim}=k;
    for(const a of ends){
      const x=a*35;
      drum(x,0,0,19,53,deep,13,7);
      taper(x,42,0,29,42,78,.87,color);
      taper(a*22,66,2,28,26,48,.67,metal);
      for(const z of ends)taper(x,1,z*34,26,38,29,.28,rim);
    }
    taper(0,73,0,71,23,66,.68,rim);
    drum(0,56,0,1,18,color,9,5);
  },
  shard(k){
    const {tooth,drum,metal,deep,mint,dark}=k;
    drum(0,0,0,48,13,dark,39,6);
    drum(0,13,0,38,7,deep,32,6);
    tooth(0,14,0,25,86,metal);
    for(const a of ends)for(const b of ends)tooth(a*26,8,b*18,12,38+a*11+b*7,b>0?mint:deep);
  },
  urn(k){
    const {drum,hoop,dark,metal,color,amber}=k;
    drum(0,0,0,27,9,dark,24);
    drum(0,9,0,20,37,color,32,12);
    drum(0,46,0,32,6,amber,32,12);
    drum(0,52,0,32,20,metal,15,12);
    drum(0,72,0,14,23,color,18);
    drum(0,94,0,22,6,amber);
    for(const a of ends)hoop(a*30,68,0,14,19,5,10,metal,12);
  }
};
