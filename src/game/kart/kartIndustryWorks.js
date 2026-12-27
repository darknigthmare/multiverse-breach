import {ends} from './kartMonumentKit.js';

function flywheel(k,x,y,z,rx,ry,c,teeth=12){
  const {hoop,round,rail,ball,deep,amber}=k;
  hoop(x,y,z,rx,ry,3,7,c,teeth*2);
  hoop(x,y,z,rx*.83,ry*.83,1.3,5,deep,teeth*2);
  round(teeth,(a,b,i)=>{
    const point=f=>[x+a*rx*f,y+b*ry*f,z];
    if(i%2===0)rail(point(.1),point(.91),1.2,c);
    rail(point(.94),point(1.09),1.6,i%2?amber:c);
  });
  ball(x,y,z,rx*.22,ry*.22,9,amber,7,3);
}

export const industryWorks={
  rental:{
    'Bazar de la Ligne-Pluie':['Rainline Bazaar',k=>{
      const {wall,box,plaque,rail,deep,ink,amber,metal,color,mint,pearl}=k;
      wall(1,0,0,0,86,24,80,ink);
      box(0,23,0,100,3,100,mint);
      for(let j=0;j<3;j++){
        const d=j%2?1:-1,y=26+j*19;
        wall(0,d*6,y,0,61,17,60,color);
        box(d*4,y+17,0,79,2,70,j%2?mint:metal);
        const x=-32*d;
        box(x,y,-16,16,15,51,deep);
        plaque(j?5:6,x,y+1,-42,15,13,-1);
        for(const z of ends)rail([d*40,y,z*36],[d*40,y+17,z*36],1.6,pearl);
      }
      box(0,83,0,43,7,42,deep);
      for(const x of [-16,2,14])box(x,90,0,3,x===2?10:5,3,x===2?amber:mint);
    }],
    'Coffre mémoriel Helix':['Helix Memory Vault',k=>{
      const {box,wall,round,hoop,rail,ball,deep,ink,metal,amber,mint,white,color}=k;
      wall(2,0,0,0,90,83,65,ink,6);
      for(const d of ends){
        const z=37*d;
        hoop(0,44,z,31,34,6,9,deep,18);
        hoop(0,44,z+d*5,29,32,1.8,2,metal,18);
        hoop(0,44,z+d*5,19,21,3.8,2,mint,14);
        round(8,(x,y)=>rail([24*x,44+27*y,z+8*d],[32*x,44+35*y,z+8*d],1.35,white));
        ball(0,44,z+6*d,9,11,6,amber,8,3);
        for(let j=0;j<6;j++)box(d*43,4+13*j,0,10,7,85,j%2?deep:color);
      }
      box(0,83,0,90,5,73,deep);box(0,88,0,78,3,64,mint);
      box(0,91,0,61,9,46,color);
    }],
    'Cathédrale OMNIA':['OMNIA Cathedral',k=>{
      const {taper,wall,box,hoop,rail,tooth,chain,metal,ink,mint,deep,white,color}=k;
      wall(0,0,0,0,67,47,63,deep);
      taper(0,47,0,67,30,63,.27,color);
      tooth(0,69,0,16,31,metal);
      for(const d of ends){
        const x=d*39;
        taper(x,0,0,22,47,74,.68,ink);
        taper(x,47,0,15,27,51,.1,color);
        rail([x,10,-33],[x,55,-27],1.4,mint);
        chain(1.8,white,[x,42,0],[d*22,55,0],[0,59,0]);
        hoop(0,43,d*33,25,11,2.4,6,metal);
        hoop(0,43,d*35,15,7,1.8,5,mint,12);
        tooth(0,34,d*35,5,17,white);
        box(d*8,0,-34,5,28,5,metal);
      }
    }]
  },
  valves:{
    'Pont du Marché de Cuivre':['Copper Market Bridge',k=>{
      const {wall,box,rail,chain,pair,deep,amber,dark,pearl,color,mint}=k;
      box(0,36,0,98,9,72,deep);
      pair(7,0,37,0,57,7,73);
      for(const d of ends){
        const x=d*37;
        box(x,0,0,24,9,92,dark);
        wall(4,x,9,0,13,64,80,color,null);
        box(x,73,0,18,8,90,deep);
        wall(1,x,81,0,16,14,65,color);
        box(x,95,0,23,5,80,amber);
        for(const z of ends)chain(1.45,amber,[0,55,z*32],[19*d,59,z*32],[x,78,z*32],[49*d,45,z*32]);
        for(let i=1;i<5;i++){
          const a=d*i*6;
          rail([a,45,-32],[a,55+i*i*.62,-32],.73,pearl);
          box(a,45,0,5,2,63,i%2?mint:color);
        }
        rail([d*8,36,0],[x,11,0],4,color);
      }
    }],
    'Fonderie de la Couronne':['Crown Foundry',k=>{
      const {drum,round,chain,box,wall,deep,amber,pearl,color,dark}=k;
      wall(2,0,0,0,82,27,68,dark);
      drum(0,27,0,35,18,color,28);
      drum(0,45,0,28,18,'#d8522e');
      drum(0,63,0,30,8,deep,24);
      round(6,(x,z,i)=>{
        chain(3.1,i%2?amber:deep,[x*34,26,z*34],[x*38,50,z*38],[x*27,65,z*27]);
        box(x*25,71,z*25,8,8,8,color);
      });
      for(const d of ends){
        const x=38*d,h=d<0?89:74;
        drum(x,0,12,10,h,deep,7);
        for(let j=0;j<3;j++)drum(x,h-5-11*j,12,10,3,j?color:amber);
        drum(x,h,12,8,7,pearl,6);
        drum(x,h+7,12,11,4,deep);
        chain(2.5,color,[x,59,12],[x,64,-7],[d*20,64,-13]);
      }
      flywheel(k,0,27,-37,18,14,amber,10);
    }],
    'Quai du Moteur-Léviathan':['Leviathan Engine Dock']
  },
  twin:{
    'Grande Horloge':['Great Clock',k=>{
      const {wall,box,drum,clock,round,tooth,amber,deep,mint,color,pearl}=k;
      box(0,0,0,94,5,90,deep);
      wall(6,0,5,0,54,30,62,color,0);
      box(0,35,0,79,4,80,amber);
      clock(0,39,0,74,35,64);
      for(const d of ends){
        flywheel(k,d*27,22,-34,17,12,amber,10);
        drum(d*38,5,4,9,54,deep,6);
        drum(d*38,59,4,8,4,amber);
        drum(d*38,63,4,6,18,color,0);
      }
      drum(0,74,0,45,6,deep,36);
      round(8,(x,z)=>drum(x*31,80,z*31,3,9,amber));
      drum(0,80,0,20,10,mint);
      drum(0,89,0,41,7,color,11);
      tooth(0,94,0,6,6,pearl);
    }],
    'Roue de l’Astrarium':['Astrarium Wheel',k=>{
      const {box,rail,round,ball,hoop,mint,deep,pearl,amber,color}=k;
      box(0,0,0,73,4,92,deep);
      for(const d of ends)rail([d*33,3,0],[0,51,0],3.2,deep);
      hoop(0,54,0,48,46,3,27,amber,26);
      hoop(0,54,0,39,36,1.6,13,color,20);
      round(7,(x,y,i)=>{
        rail([x*12,54+y*11,0],[x*46,54+y*44,0],1,pearl);
        ball(x*39,54+y*36,0,6,4,19,i%2?mint:amber,6,3);
      });
      flywheel(k,0,54,0,21,20,amber);
    }],
    'Contrepoids de la place':['Square Counterweight',k=>{
      const {drum,box,chain,rail,amber,dark,deep,pearl,color}=k;
      box(0,0,0,86,6,72,dark);
      for(const d of ends){
        box(d*36,6,0,11,83,34,color);
        box(d*36,7,-18,3,79,2,pearl);
        box(d*35,85,0,21,7,41,deep);
        const top=d<0?51:31;
        chain(1.6,amber,[d*20,top,0],[d*20,85,0],[0,91,0]);
        drum(d*18,top-23,0,14,23,deep);
        for(let i=0;i<4;i++)drum(d*18,top-i*6,0,16,2,color);
      }
      for(const z of ends)rail([-40,87,z*12],[40,87,z*12],3,dark);
      flywheel(k,0,89,-1,22,10,amber,8);
    }]
  },
  moor:{
    'Bunker de la Ligne-Cendre':['Cinder Line Bunker',k=>{
      const {taper,box,pair,drum,rail,deep,ink,amber,color,dark,pearl}=k;
      taper(0,0,0,100,47,90,.82,color);
      box(0,47,0,83,9,74,dark);
      pair(2,0,4,0,44,40,91);
      for(const d of ends){
        for(let i=0;i<5;i++)box(13*(i-2),49,d*37,10,3,3,i===2?amber:ink);
        for(let i=0;i<3;i++){
          const x=d*(28+i*8);
          rail([x,3,-46],[x*.87,45,-36],2.1,deep);
        }
      }
      taper(0,56,0,94,12,83,.92,deep);
      drum(-17,68,5,21,5,ink);
      drum(-17,73,5,21,16,color,17);
      drum(-17,89,5,19,4,deep);
      for(const x of [19,28])rail([x,68,6],[x,99,6],1.3,pearl);
      box(22,68,6,25,11,26,dark);box(22,79,6,29,3,29,amber);
    }],
    'Relais radio d’Arken':['Arken Radio Relay',k=>{
      const {box,rail,round,drum,hoop,deep,amber,dark,pearl,mint,color}=k;
      box(0,0,0,79,4,77,dark);
      round(4,(x,z)=>{
        rail([x*43,4,z*43],[x*6,85,z*6],2.4,color);
        for(let i=0;i<4;i++){
          const y=4+i*17,r=41-i*7;
          rail([x*r,y,z*r],[-z*(r-7),y+17,x*(r-7)],1.2,i%2?pearl:deep);
        }
      },Math.PI*.25);
      for(let j=0;j<4;j++)drum(0,j*17+20,0,34-6*j,2,j%2?amber:deep,33-6*j,4);
      hoop(0,59,-17,24,10,3,3,pearl,14);
      rail([-24,59,-17],[24,59,-17],1.4,mint);
      drum(0,83,0,4,17,color,1);
      for(let i=0;i<3;i++)box(0,81+i*5,0,50-i*9,2,4,amber);
      drum(0,97,0,4,3,'#ff5534');
    }],
    'Aérodrome Zephyr':['Zephyr Airfield',k=>{
      const {box,wall,drum,rail,tri,mint,pearl,amber,deep,dark,color}=k;
      wall(2,-7,0,0,79,48,76,color,4);
      box(-7,48,0,83,4,80,deep);
      for(let j=0;j<7;j++){
        const z=12*(j-3);
        rail([-47,52,z],[-7,63,z],2,color);
        rail([-7,63,z],[33,52,z],2,color);
        box(-7,52,z,64,5,11,dark);
      }
      drum(35,0,22,12,69,deep,9);
      drum(35,69,22,11,6,color,17);
      drum(35,75,22,15,12,mint);
      drum(35,87,22,17,5,dark);
      drum(35,92,22,3,8,amber,2);
      rail([38,0,-34],[38,83,-34],1.1,pearl);
      tri([38,82,-34],[38,70,-34],[15,64,-27],'#df553b');
      tri([38,82,-34],[38,70,-34],[31,72,-32],pearl);
    }]
  },
  expo:{
    'Pavillon lunaire':['Lunar Pavilion',k=>{
      const {box,drum,round,ball,rail,hoop,amber,deep,color,pearl,mint}=k;
      drum(0,0,0,48,7,deep);
      drum(0,7,0,46,16,color,36);
      drum(0,23,0,44,3,amber);
      round(8,(x,z,i)=>{
        rail([35*x,25,35*z],[24*x,58,24*z],2.8,i%2?pearl:color);
        box(37*x,10,37*z,7,10,7,mint);
      });
      drum(0,56,0,29,10,deep,49);
      drum(0,66,0,49,3,pearl);
      drum(0,69,0,42,6,color,31);ball(0,76,0,30,15,30,mint);
      hoop(0,76,0,36,23,1.8,4,amber);
      ball(29,91,0,6,6,6,pearl,7,3);
    }],
    'Cœur de HELIO-1':['HELIO-1 Core',k=>{
      const {round,rail,drum,hoop,ball,amber,deep,mint,color,pearl,dark}=k;
      drum(0,0,0,50,8,dark,44);
      drum(0,8,0,41,12,color,29);
      drum(0,20,0,29,7,pearl,37);
      ball(0,52,0,26,28,26,amber,12,6);
      hoop(0,52,0,34,32,1.8,4,mint,22);
      round(8,(x,z,i)=>{
        if(i%2===0)return;
        rail([x*39,9,z*39],[x*47,49,z*47],4,color);
        rail([x*47,49,z*47],[x*30,88,z*30],4,dark);
        ball(x*47,49,z*47,7,7,7,pearl,6,3);
        rail([x*43,16,z*43],[x*48,48,z*48],1.85,mint);
      });
      drum(0,82,0,41,5,deep);
      drum(0,87,0,33,8,color,23);
      drum(0,95,0,24,5,mint,22);
    }],
    'Silo lunaire 7':['Lunar Silo 7',k=>{
      const {box,wall,rail,drum,chain,amber,white,deep,dark,color}=k;
      wall(4,0,0,0,84,20,85,color,2);
      drum(0,20,0,39,45,white,36);
      for(let i=0;i<3;i++)drum(0,23+17*i,0,41,3,deep);
      drum(0,65,0,38,10,color);
      drum(0,75,0,37,25,white,2);
      for(const d of ends){
        chain(4,amber,[-13,49,40*d],[14,49,40*d],[-5,32,40*d]);
        const x=d*31;
        rail([x,3,0],[x,68,0],4,color);
        box(x,62,0,15,9,68,dark);
      }
    }]
  }
};
