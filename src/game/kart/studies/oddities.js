import {ends} from '../kartMonumentKit.js';

export const oddities={
  gramophone(k){
    const {box,hoop,drum,amber,pearl,metal,deep,dark,quad,chain,round}=k;
    box(-8,0,1,77,32,70,'#683633');
    for(const h of [2,26])box(-8,h,1,80,4,73,amber);
    drum(-12,33,-7,22,4,dark,22,14);
    drum(-12,36,-7,8,2,pearl);
    chain(2.4,metal,[17,32,16],[19,44,12],[0,38,-8]);
    chain(4,amber,[21,30,28],[29,46,29],[26,61,23],[9,65,21]);
    const bell=(a,r,z)=>[10+Math.cos(a)*r,64+Math.sin(a)*r,z];
    round(14,(x,y,i,a)=>{
      const b=a+Math.PI/7;
      quad(bell(a,4,22),bell(b,4,22),bell(b,12,-7),bell(a,12,-7),i%2?amber:'#bb7525');
      quad(bell(a,12,-7),bell(b,12,-7),bell(b,34,-32),bell(a,34,-32),i%2?'#eaa842':'#c07721');
    });
    hoop(10,64,-32,36,36,4,7,pearl,14);
    hoop(10,64,-6,12,12,12,3,deep,14);
  },
  bicycle(k){
    const {hoop,box,rail,chain,pearl,deep}=k;
    const red='#e52b29',steel='#d6e5ec';
    for(const a of ends){
      const x=a*29;
      hoop(x,23,0,20,20,3,7,'#19212b',16);
      hoop(x,23,0,17,17,1.8,7.5,pearl,16);
      for(let i=0;i<5;i++){
        const dx=16*Math.cos(i*Math.PI/5),dy=16*Math.sin(i*Math.PI/5);
        rail([x-dx,23-dy,0],[x+dx,23+dy,0],.49,steel);
      }
    }
    const rear=[-29,23,0],seat=[-9,49,0],pedal=[-5,20,0],head=[18,48,0];
    chain(2.2,red,rear,seat,pedal,rear);
    chain(2.7,red,seat,head,pedal);
    chain(2.6,red,[29,23,0],[21,34,0],head);
    rail(seat,[-11,57,0],1.7,steel);
    box(-12,55,0,18,4,11,'#5b3325');
    hoop(-5,20,-4,7,7,1.8,3,steel,10);
    chain(1.7,deep,[-29,26,-4],[-5,26,-4],[-5,14,-4],[-29,19,-4]);
    chain(2,steel,head,[16,60,0],[24,60,0]);
    for(const a of ends){
      chain(2,steel,[24,60,0],[21,63,21*a],[11,61,24*a]);
      box(9,59,25*a,9,5,5,red);
    }
  },
  ice(k){
    const {drum,rail,chain,white,dark}=k;
    drum(0,0,0,43,17,'#90d4e4',49,15);
    drum(0,17,0,49,9,white,47,15);
    drum(-3,26,0,31,2,'#5295ae',31,13);
    drum(-3,28,0,27,1,'#0c3455',27,13);
    chain(2.2,'#855c45',[29,27,19],[38,57,8],[30,86,0],[9,97,-2],[-7,95,-3]);
    rail([-7,95,-3],[-7,29,-3],.65,dark);
    drum(-7,29,-3,4,6,'#ed5f36',3);
  },
  folders(k){
    const {box,pearl,amber,deep}=k;
    for(let i=0;i<6;i++){
      const x=(i%3-1)*6,y=i*16,z=i%2*4-2,c=[amber,'#ba5145',deep][i%3];
      box(x,y,z,84,5,83,c);
      box(x,y+5,z,79,8,73,pearl);
      box(x,y+13,z,84,3,83,c);
      box(x-18+i%2*35,y+10,z-42,21,6,6,c);
    }
  },
  chest(k){
    const {box,taper,chain,deep,dark,metal,pearl}=k;
    const red='#c13d37';
    box(0,0,0,92,47,83,red);
    box(0,43,0,99,10,89,dark);
    taper(0,52,0,97,23,87,.82,red);
    for(const a of ends)for(const b of ends){
      box(a*31,32,b*43,9,23,9,metal);
      box(a*31,41,b*47,8,7,5,pearl);
    }
    chain(4,deep,[-19,74,0],[-19,94,0],[19,94,0],[19,74,0]);
  },
  gloves(k){
    const {box,ball,taper,pearl,dark,rail}=k;
    for(const a of ends){
      const x=a*24,y=a<0?0:10;
      const red=a>0?'#ab2437':'#ce3750';
      rail([0,94,0],[x,77+y,0],2,dark);
      taper(x,56+y,0,28,21,49,1.22,red);
      box(x,62+y,0,37,8,59,pearl);
      ball(x,31+y,1,21,30,34,red,10,6);
      ball(x-a*16,39+y,-24,9,15,12,'#8e1634');
      ball(x+2,29+y,-30,12,6,6,'#ffb88c');
    }
  },
  organ(k){
    const {box,drum,deep,metal,pearl,dark,amber}=k;
    box(0,0,7,94,39,68,deep);
    box(0,26,-32,70,6,19,pearl);
    for(let i=-5;i<=5;i++){
      const h=32+Math.abs(i)*6;
      drum(i*8,37,14+Math.abs(i)*3,4,h,metal);
      drum(i*8,32+h,14+Math.abs(i)*3,4.7,4,amber);
      box(i*6,29,-26,2,6,13,dark);
    }
    k.pair(7,0,4,5,87,18,70);
  },
  cart(k){
    const {rail,chain,hoop,deep,metal,amber}=k;
    for(const a of ends){
      const z=34*a;
      for(const x of [-29,28])hoop(x,12,z,11,11,6,10,deep,9);
      chain(3,metal,[-36,22,z],[33,22,z],[41,91,z]);
      for(let i=0;i<5;i++){
        const x=i*18-33;
        rail([x*.78,39,z],[x,76,z],1.6,metal);
      }
      chain(3,metal,[-37,76,z],[-29,39,z],[34,39,z]);
      rail([-38,76,z],[39,76,z],3,metal);
    }
    rail([41,91,36],[41,91,-36],5,amber);
    for(let i=-2;i<=2;i++)rail([i*13,39,-35],[i*13,39,35],2,deep);
    for(let i=0;i<3;i++)rail([-29-4*i,39+18*i,-35],[-29-4*i,39+18*i,35],2,metal);
  },
  sunflower(k){
    const {rail,drum,round,ball}=k;
    drum(0,0,0,18,28,'#bb6941',28,8);
    drum(0,22,0,29,6,'#eb9762',29,8);
    rail([0,21,0],[0,70,0],3,'#488442');
    for(const a of ends)ball(a*14,39+a*5,-3,15,8,15,'#649343',6,3);
    round(12,(x,y,i)=>ball(22*x,68+22*y,0,9,9,7,i%2?'#ffc133':'#eba02e',6,3));
    ball(0,68,-4,18,18,9,'#77492d',10,5);
  },
  igloo(k){
    const {drum,hoop,white,deep}=k;
    const snow='#b8e3f0';
    const radius=i=>46*Math.sqrt(1-(i/6)**2);
    for(let i=0;i<6;i++){
      const r=radius(i);
      drum(0,i*16,6,r+1,3,snow,r,16);
      drum(0,i*16+3,6,r,13,white,radius(i+1),16);
    }
    hoop(0,0,-36,23,46,7,29,snow,12,0,Math.PI);
    const edge=i=>[17*Math.cos(Math.PI*i/12),40*Math.sin(Math.PI*i/12),-49];
    for(let i=0;i<12;i++)k.tri([0,0,-49],edge(i),edge(i+1),deep);
  },
};
