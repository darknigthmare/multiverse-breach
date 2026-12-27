import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

function awning(k,ride){
  const {drum,round,rail,quad,box,deep,metal,pearl,amber}=k;
  drum(0,0,0,ride?47:23,9,deep,ride?46:17);
  drum(0,9,0,ride?13:5,68,metal,ride?10:4);
  const point=a=>[48*Math.cos(a),74,48*Math.sin(a)];
  round(12,(x,z,i,a)=>{
    const p=point(a),q=point(a+Math.PI/6);
    const color=i%2?metal:pearl;
    k.tri(p,q,[0,96,0],color);
    quad(p,q,[q[0],66,q[2]],[p[0],66,p[2]],color);
    if(ride){
      box(x*44,65,z*44,4,5,4,amber);
      if(i%2){
        rail([x*35,9,z*35],[x*35,77,z*35],1.2,amber);
        box(x*34,21+i,z*34,17,8,12,i%3?pearl:metal);
      }
    }
  });
  drum(0,93,0,5,7,amber,1);
}

function basin(k,water){
  const {round,drum,rail,ball,deep,metal,rim,mint,amber}=k;
  drum(0,0,0,48,9,deep,49,12);
  drum(0,9,0,49,12,rim,48,12);
  drum(0,21,0,43,1,mint,42,12);
  drum(0,22,0,9,45,deep,7);
  drum(0,45,0,16,11,metal,26);
  drum(0,56,0,22,2,mint);
  ball(0,74,0,14,15,14,amber,8,5);
  round(6,(x,z)=>{
    if(water){
      rail([x*8,66,z*8],[x*23,80,z*23],1.4,mint);
      rail([x*23,80,z*23],[x*36,68,z*36],1.3,mint);
      rail([x*36,68,z*36],[x*39,24,z*39],1,mint);
    }else{
      k.tri([0,44,0],[x*47,60,z*47],[x*41-z*9,85,z*41+x*9],metal);
      rail([0,56,0],[x*21,81,z*21],3,amber);
    }
  });
}
export const commons={
  fountain:k=>basin(k,true),planter:k=>basin(k,false),
  umbrella:k=>awning(k,false),carousel:k=>awning(k,true),
  wheel(k){
    const {hoop,round,rail,box,dark,metal,amber,mint,rim}=k;
    for(const a of ends){
      hoop(0,54,a*14,40,40,3,6,metal,24);
      rail([-27,0,a*32],[0,54,a*19],3,dark);
      rail([27,0,a*32],[0,54,a*19],3,dark);
      hoop(0,54,a*17,9,9,8,11,amber,12);
    }
    round(10,(x,y,i)=>{
      rail([0,54,0],[40*x,54+40*y,0],1.5,rim);
      box(40*x,54+40*y,0,3,3,35,dark);
      box(40*x,45+40*y,0,13,7,21,i%2?mint:amber);
    });
  },
  bookcase(k){
    const {box,metal,deep,dark,rim,amber,pearl}=k;
    const spines=[metal,rim,deep,amber,'#993b30','#437462',pearl];
    box(0,0,0,91,97,51,dark);
    for(let i=0;i<4;i++){
      const y=2+i*24;
      box(0,y,0,95,3,75,amber);
      for(let j=0;j<10;j++)box(j*8-36,y+3,0,7,12+(j*(i+4)+i)%8,66,spines[(j*3+i*2)%7]);
    }
    for(const a of ends)box(a*44,2,0,5,95,73,rim);
    box(0,96,0,96,4,78,rim);
  },
  table(k){
    const {box,rail,metal,deep,amber,dark,pearl}=k;
    for(const a of ends)for(const z of ends){
      box(a*37,0,z*33,9,64,9,dark);
      rail([a*37,53,z*33],[a*24,69,z*33],3,metal);
    }
    box(0,62,0,97,11,94,deep);
    box(0,73,0,96,4,92,amber);
    box(-18,77,2,39,4,35,pearl);
    box(24,78,-7,26,9,40,metal);
  },
  bottle(k){
    const {drum,metal,deep,rim,amber,pearl}=k;
    drum(0,0,0,34,10,deep,38);
    drum(0,10,0,38,38,metal);
    drum(0,23,0,39,15,pearl);
    drum(0,48,0,38,19,metal,17);
    drum(0,67,0,17,24,rim,15);
    drum(0,91,0,19,9,amber);
  },
  lamp(k){
    const {drum,round,rail,deep,dark,metal,mint,amber}=k;
    drum(0,0,0,34,9,dark,27);
    drum(0,9,0,12,23,metal,7);
    drum(0,32,0,23,7,deep,38);
    drum(0,39,0,31,37,mint,30);
    round(6,(x,z)=>rail([x*31,38,z*31],[x*31,76,z*31],2.7,dark));
    drum(0,76,0,44,14,metal,17);
    drum(0,90,0,12,10,amber,3);
  },
  tent(k){
    const {box,tri,quad,rail,amber,dark,metal,pearl}=k;
    for(const a of ends){
      quad([-45,0,a*48],[45,0,a*48],[45,89,0],[-45,89,0],a>0?metal:pearl);
      rail([a*46,0,-48],[a*46,95,2],2,dark);
      rail([a*46,0,48],[a*46,95,-2],2,dark);
      tri([a*43,0,-46],[a*43,0,46],[a*43,85,0],metal);
      tri([a*44,0,-16],[a*44,0,16],[a*44,47,0],dark);
    }
    box(0,89,0,99,5,4,amber);
  },
  mushroom(k){
    const {drum,ball,rim,deep,metal,pearl,round}=k;
    drum(0,0,0,24,52,rim,12);
    drum(0,46,0,22,13,deep,36);
    ball(0,63,0,48,30,48,metal,11,6);
    round(6,(x,z,i)=>ball(x*35,80,z*35,i%2?6:9,6,7,pearl,6,3));
  },
  checker(k){
    const {box,dark,metal,rim}=k;
    box(0,0,0,92,92,92,dark);
    for(let j=0;j<4;j++)for(let i=0;i<4;i++){
      const x=-34.5+i*23,y=j*23,c=tint(rim,(i+j)%2?.6:1);
      box(x,y,0,22,22,94,c);
      box(0,y,x,94,22,22,c);
    }
    box(0,92,0,98,8,98,metal);
  },
  cage(k){
    const {drum,round,rail,mint,dark,rim,amber}=k;
    drum(0,0,0,45,9,dark);
    round(10,(x,z,i)=>{
      rail([x*38,9,z*38],[x*38,77,z*38],2.7,rim);
      rail([x*38,77,z*38],[0,95,0],2.4,i%2?amber:mint);
    });
    drum(0,72,0,46,6,dark);
    drum(0,95,0,8,5,amber);
  }
};
