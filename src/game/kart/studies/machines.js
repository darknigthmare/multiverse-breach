import {ends} from '../kartMonumentKit.js';
import {tint} from '../kart3DMath.js';

function silo(k,glass){
  const {drum,round,rail,deep,dark,mint,metal,amber,rim}=k;
  drum(0,0,0,46,9,dark,42);
  drum(0,9,0,39,9,rim,32);
  drum(0,18,0,32,55,glass?mint:deep);
  for(const y of [15,69,76])drum(0,y,0,41,5,y===76?metal:amber);
  round(8,(x,z)=>{
    rail([x*35,14,z*35],[x*35,78,z*35],glass?1.8:3,glass?deep:rim);
  });
  drum(0,81,0,39,12,deep,21);
  drum(0,93,0,21,7,metal);
}

function portal(k,spacing,circular){
  const {hoop,round,rail,box,metal,deep,dark,amber,mint}=k;
  hoop(0,50,0,49,49,8,66,deep,spacing*2);
  hoop(0,50,0,41,41,3,68,circular?mint:metal,spacing*2);
  for(const a of ends)hoop(0,50,35*a,47,47,1.3,4,metal,spacing*2);
  round(spacing,(x,y,i)=>{
    const p=[45*x,50+y*45];
    rail([...p,-40],[...p,40],3.7,i%3?dark:amber);
    if(!(i%3))for(const z of ends)box(45*x,48+y*45,41*z,4,4,4,mint);
  },Math.PI*.5);
}

function flow(k,n){
  const {box,drum,deep,metal,amber,rim,dark}=k;
  const r=40/n;
  for(let i=0;i<n;i++){
    const x=(i-(n-1)*.5)*95/n,h=98-i%2*14;
    drum(x,0,0,r,9,dark,r*1.1);
    drum(x,9,0,r*.91,h-10,deep);
    for(const y of [13,43,h-12]){
      drum(x,y,0,r*1.08,5,y===43?metal:rim);
      box(x,y+5,-r*.9,2,14,2,amber);
    }
    drum(x,h-5,0,r,5,metal);
    drum(x,h,0,r*.82,.7,dark);
  }
  box(0,29,0,82,6,12,metal);
}

function machineryDoor(k,open){
  const {box,rail,wall,amber,deep,rim,dark,mint}=k;
  for(const x of ends){
    wall(6,x*40,0,0,16,96,79,dark,2);
    rail([x*37,61,-40],[x*24,82,-40],4,rim);
    box(x*31,0,0,3,74,55,amber);
  }
  wall(7,0,80,0,97,20,77,deep);
  if(!open){
    for(let i=0;i<6;i++)box(0,13*i,0,63,12,10,i%2?rim:deep);
    box(0,1,1,6,76,15,mint);
  }
}

export const machines={
  bulkhead:k=>machineryDoor(k,false),
  hangar:k=>machineryDoor(k,true),
  boiler:k=>silo(k,false),tank:k=>silo(k,true),
  pipe:k=>flow(k,1),valves:k=>flow(k,2),stacks:k=>flow(k,3),
  ring:k=>portal(k,12,true),relay:k=>portal(k,8,false),
  orbit(k){
    const {hoop,round,rail,deep,metal,rim,mint}=k;
    hoop(0,50,0,49.8,49.8,2.2,76,rim,64);
    hoop(0,50,0,47.6,47.6,1.3,76,deep,64);
    hoop(0,50,0,46.3,46.3,.7,78,metal,64);
    for(const z of ends){
      hoop(0,50,z*41,48.2,48.2,.26,7,mint,64);
      round(24,(x,y,i)=>{
        const a=[x*48.6,50+y*48.6,z*42],b=[x*46.1,50+y*46.1,z*42];
        rail(a,b,.38,i%3?deep:metal);
      });
    }
  },
  lock(k){
    const {box,rail,chain,taper,deep,metal,rim,mint,amber}=k;
    for(const d of ends){
      taper(d*31,0,4,36,65,84,.34,deep);
      taper(d*42,0,-13,15,86,52,.41,rim);
      for(const z of ends){
        chain(4,metal,[d*39,0,z*31],[d*34,51,z*18],[d*15,72,z*21],[0,72,z*20]);
        rail([d*41,7,z*37],[d*34,51,z*23],1.3,mint);
        rail([d*35,57,z*24],[d*14,81,z*26],2,amber);
      }
    }
    taper(0,70,0,50,23,39,.32,rim);
    box(0,75,0,19,3,46,mint);
  },
  rainTower(k){
    const {box,wall,drum,pair,deep,metal,amber,rim,mint}=k;
    wall(0,0,0,0,64,76,64,deep,6);
    for(const a of ends)for(const z of ends){
      const x=a*35,d=z*31,h=z>0?93:64-a*7;
      drum(x,0,d,10,h,metal,8);
      for(let y=7;y<h-5;y+=19)drum(x,y,d,12,2,rim);
      drum(x,h,d,12,3,amber);
    }
    for(const y of [16,49,71]){
      box(0,y,0,99,4,91,deep);
      pair(7,0,y+.5,0,81,3,92);
    }
    drum(0,75,0,37,8,rim,16,10);
    drum(0,83,0,17,13,deep);
    drum(0,96,0,6,4,mint,3);
  },
  shaft(k){
    const {box,wall,rail,deep,mint,dark,amber}=k;
    for(const a of ends){
      box(a*41,0,0,11,100,66,dark);
      for(const z of ends)box(a*40,4,z*33,3,90,4,mint);
      rail([a*41,12,24],[-a*41,87,24],2,deep);
    }
    box(0,0,0,94,7,82,deep);
    wall(7,0,87,0,98,13,87,dark,2);
    for(const x of [-21,21])box(x,61,0,2,28,2,amber);
    wall(2,0,34,0,58,31,53,dark,6);
  },
  turbine(k){
    const {hoop,round,rail,deep,rim,mint,metal,box}=k;
    hoop(0,50,0,49,49,7,66,deep,20);
    for(const z of ends)hoop(0,50,z*34,48,48,2,3,metal);
    round(9,(x,y)=>{
      rail([x*9,y*9+50,-6],[x*36-y*19,y*36+x*19+50,4],5,rim);
      rail([x*9,y*9+50,-13],[x*36-y*19,y*36+x*19+50,-3],1.8,metal);
    });
    box(0,40,0,20,20,27,deep);
    for(const z of ends)box(0,45,z*15,11,11,4,mint);
  },
  beacon(k){
    const {box,drum,rail,mint,dark,amber,metal}=k;
    drum(0,0,0,43,9,dark,33);
    drum(0,9,0,13,57,metal,6);
    for(const a of ends){
      rail([a*35,6,0],[0,61,0],4,dark);
      for(const y of [47,63,76])box(a*21,y,0,45,3,12,amber);
      box(a*41,60,0,3,31,6,mint);
    }
    drum(0,64,0,6,34,metal,2);
    drum(0,94,0,5,6,mint);
  },
  dish(k){
    const {drum,round,quad,rail,metal,dark,amber,deep,mint}=k;
    drum(0,0,0,39,11,deep,32);
    drum(0,11,0,12,49,dark,6);
    const rim=a=>[Math.cos(a)*46,56+Math.sin(a)*31,Math.sin(a)*30-18];
    const centre=[0,39,-1];
    round(12,(x,z,i,a)=>{
      const p=rim(a),q=rim(a+Math.PI/6);
      const mid=u=>u.map((v,j)=>v*.61+centre[j]*.39+(j===2?6:0));
      quad(mid(p),p,q,mid(q),i%2?metal:deep);
      k.tri(centre,mid(p),mid(q),metal);
      rail(p,q,1.65,amber);
      if(!(i%3))rail(p,[0,76,-47],1.15,dark);
    });
    drum(0,72,-46,5,10,mint);
  },
  crane(k){
    const {box,rail,wall,hoop,dark,amber,metal,deep}=k;
    box(-18,0,0,55,8,84,dark);
    for(const a of ends){
      const x=-18+a*12;
      box(x,7,0,6,85,40,metal);
      for(let j=0;j<4;j++)rail([x,8+j*15,-20],[-36-x,23+j*15,-20],2,amber);
      rail([-18,99,a*12],[45,78,a*12],1.5,deep);
    }
    box(-18,91,0,29,9,40,dark);
    box(0,70,0,99,9,39,amber);
    wall(2,-33,54,0,30,18,48,dark);
    box(38,33,0,2,38,3,deep);
    hoop(38,27,0,7,7,3,8,metal,10,Math.PI*.5,Math.PI*2);
  },
  vault(k){
    const {box,pair,hoop,rail,round,amber,deep,metal,dark,mint}=k;
    box(0,0,0,92,98,61,dark);
    pair(2,0,4,0,87,90,62);
    for(const a of ends){
      hoop(0,50,a*34,35,35,7,7,metal);
      hoop(0,50,a*35,21,21,2.7,7,amber);
      round(5,(x,y)=>rail([0,50,a*38],[x*25,50+y*25,a*38],2.7,deep));
      box(0,44,a*38,12,12,6,mint);
    }
  },
  locker(k){
    const {box,pair,rail,metal,dark,deep,amber}=k;
    box(0,0,0,92,94,81,dark);
    for(let i=-1;i<=1;i++){
      const x=i*30;
      box(x,4,0,28,86,83,deep);
      for(const a of ends){
        for(let j=0;j<4;j++)box(x,70+j*4,42*a,20,2,1.5,metal);
        rail([x+9,37,43*a],[x+9,46,43*a],1.2,amber);
      }
    }
    pair(7,0,0,0,91,5,86);
  },
  laundry(k){
    const {hoop,box,pearl,metal,mint,dark,deep}=k;
    box(0,0,0,94,88,77,pearl);
    box(0,4,0,96,6,81,deep);
    box(0,80,0,95,16,79,dark);
    hoop(0,45,-40,32,32,12,8,deep);
    hoop(0,45,-41,25,25,6,9,metal);
    hoop(0,45,-39,19,19,19,8,mint);
    for(const a of ends)box(a*31,85,-41,11,6,5,a>0?mint:pearl);
  },
  cable(k){
    const {chain,box,deep,metal,mint,amber}=k;
    for(const z of ends)for(const x of ends){
      const d=z*19;
      chain(6,(x===1?metal:deep),[x*38,0,d],[x*38,64,d],[x*22,86,d],[0,86,d]);
      box(x*38,0,d,19,6,20,amber);
      box(x*38,45,d,15,8,16,mint);
    }
    box(0,78,0,22,18,56,deep);
  },
  rack(k){
    const {box,drum,amber,metal,deep,mint,rim}=k;
    for(const x of ends)box(x*46,0,0,6,98,58,deep);
    for(let i=0;i<3;i++){
      box(0,i*31,0,95,6,64,amber);
      for(let j=0;j<4;j++){
        const x=-32+j*21;
        drum(x,i*31+6,0,9,15,i===1?mint:metal,8,6);
        drum(x,i*31+21,0,6,6,rim,5,6);
      }
    }
    box(0,93,0,98,6,64,deep);
  },
  crate(k){
    const {box,rail,pair,deep,amber,color,metal}=k;
    box(0,0,0,93,98,89,color);
    pair(2,0,6,0,82,86,90);
    for(const x of ends){
      box(x*41,0,0,7,99,96,deep);
      for(const z of ends)rail([x*43,6,z*46],[-x*43,91,z*46],2.2,metal);
    }
    for(const y of [2,89])box(0,y,0,97,7,98,amber);
  },
  vat(k){
    const {drum,rail,deep,amber,metal,dark}=k;
    drum(0,0,0,23,9,dark,36);
    drum(0,9,0,34,59,deep,47);
    drum(0,68,0,47,7,metal);
    drum(0,75,0,42,.5,tint(amber,1.3));
    for(const a of ends){
      rail([a*46,55,0],[a*42,90,0],3,dark);
      rail([a*42,90,0],[a*18,97,0],3,amber);
    }
  }
};
