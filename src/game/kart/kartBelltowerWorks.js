import {ends} from './kartMonumentKit.js';

function belfry(k,x,y,z,size,h,open=false){
  const {drum,box,ball,round,deep,color,metal,amber,mint}=k;
  drum(x,y,z,size,h*.12,deep);
  round(4,(a,b)=>box(x+a*size*.72,y+h*.12,z+b*size*.72,size*.18,h*.53,size*.18,color),Math.PI*.25);
  if(open){
    drum(x,y+h*.24,z,size*.5,h*.25,amber,size*.29);
    ball(x,y+h*.24,z,size*.21,h*.08,size*.21,metal,6,3);
  }else drum(x,y+h*.14,z,size*.52,h*.5,mint);
  drum(x,y+h*.64,z,size,h*.09,deep);
  drum(x,y+h*.73,z,size*1.1,h*.27,color,1);
}

export const belltowerWorks={
  fleet:{
    'Navire du Port Sans Pavillon':['Flagless Port Ship'],
    'Clocher des amarres':['Mooring Belfry',k=>{
      const {wall,box,rail,chain,round,drum,amber,deep,mint,pearl,color}=k;
      drum(0,0,0,48,8,deep);
      round(8,(x,z)=>{
        drum(x*39,0,z*39,6,19,color,5,6);
        drum(x*39,14,z*39,6,2,pearl,6,6);
      });
      wall(4,0,8,0,47,45,46,color,0);
      for(const d of ends){
        chain(1.7,amber,[0,14,-38],[d*27,15,-26],[d*29,37,-25],[d*27,52,-9]);
        rail([d*36,13,0],[d*24,42,0],2.7,deep);
        box(d*22,20,-27,4,22,3,mint);
      }
      box(0,53,0,71,5,68,deep);
      belfry(k,0,58,0,35,42,true);
    }],
    'Cimetière du Calme Mort':['Dead Calm Graveyard']
  },
  seals:{
    'Bibliothèque des Sorts Vivants':['Library of Living Spells',k=>{
      const {box,wall,ball,rail,round,drum,mint,amber,color,pearl,deep}=k;
      wall(1,0,0,0,69,34,72,color);
      for(let j=0;j<3;j++){
        const w=83-j*12,y=34+j*15;
        box(0,y,0,w,3,w,amber);
        for(let i=0;i<8;i++){
          const x=(i-3.5)*w/9;
          box(x,y+3,0,w/10,10+i%3,w-7,[deep,color,mint,amber][(i+j)%4]);
          box(x,y+6,-w/2+3,w*.065,1.3,1.3,pearl);
        }
      }
      drum(0,79,0,36,5,deep,21);
      ball(0,88,0,15,12,15,mint);
      round(6,(x,z,i)=>{
        const y=45+i*6;
        rail([x*44-4,y,z*44],[x*44+4,y+2,z*44],2,pearl);
      });
    }],
    'Académie des Sept Lois':['Academy of Seven Laws',k=>{
      const {box,drum,wall,hoop,round,tooth,chain,deep,amber,mint,pearl,color}=k;
      wall(1,0,0,0,78,35,79,deep);
      hoop(0,52,0,36,37,8,27,deep,18,0,Math.PI);
      hoop(0,52,-14,32,31,2,4,amber,18,0,Math.PI);
      for(const d of ends){
        drum(36*d,0,0,12,64,color,9);
        drum(36*d,64,0,13,5,amber);
        drum(36*d,69,0,15,25,deep,1);
        chain(1.6,pearl,[0,45,-8],[13*d,51,-8],[23*d,49,-8],[23*d,60,-8],[13*d,61,-8],[0,56,-8],[0,45,-8]);
      }
      round(7,(x,y,i)=>{
        const h=57+33*y;
        tooth(x*34,h-6,-18,5,14,i%2?mint:amber);
      },Math.PI*.5);
      box(0,35,0,65,4,74,color);
    }],
    'Cercle Blanc de l’Exception':['White Circle of Exception',k=>{
      const {hoop,round,ball,tooth,box,deep,pearl,white,mint,amber}=k;
      box(0,0,0,60,6,78,deep);
      hoop(0,52,0,46,46,9,38,white,28);
      for(const d of ends)hoop(0,52,d*20,42,42,2,4,mint,28);
      round(7,(x,y,i)=>{
        ball(x*42,52+y*42,0,6,6,27,i?pearl:amber,7,3);
        tooth(x*30,46+y*30,0,3.8,11,i?mint:amber);
      },Math.PI*.5);
      hoop(0,52,0,24,24,1.7,11,amber,20,1,6.1);
    }]
  },
  debt:{
    'Échoppes du Marché des Contrats':['Contract Market Stalls',k=>{
      const {box,wall,rail,tooth,round,plaque,amber,dark,pearl,deep,metal,color}=k;
      wall(1,0,0,0,83,56,66,deep);
      for(const d of ends){
        box(d*38,4,-42,5,44,5,dark);
        rail([d*37,49,-44],[d*39,55,-32],3,amber);
        tooth(d*42,47,0,9,36,metal);
        const x=d*18;
        wall(6,x,56,0,32,25,31,dark,null);
        tooth(x,81,0,9,19,amber);
      }
      for(let i=0;i<9;i++){
        const x=(i-4)*10;
        box(x,45,-37,10,5,23,i%2?amber:'#a33728');
        if(i%2===0)plaque(5,x,31,-47,9,13,-1);
      }
      box(0,0,-38,74,14,19,color);
      round(6,(x,z,i)=>box((i-2.5)*12,14,-39+z,9,5,10,i%2?metal:pearl));
    }],
    'Salle du Trône Rouge':['Red Throne Hall',k=>{
      const {box,wall,taper,tooth,chain,amber,deep,dark,color}=k;
      const red='#e7382c';
      wall(6,0,0,0,88,33,66,deep,4);
      taper(0,33,0,55,67,48,.09,dark);
      for(const d of ends){
        const x=35*d;
        box(x,20,0,22,26,70,color);
        taper(x,46,0,25,30,71,.1,deep);
        tooth(x,53,-21,8,30,red);
        chain(2.4,amber,[0,36,-36],[d*10,49,-30],[d*13,57,-19],[0,88,-8]);
      }
      tooth(0,36,-28,12,40,red);
      box(0,26,-32,45,5,29,deep);
      for(let i=0;i<3;i++)box((i-1)*11,31,-39,8,16,6,i===1?amber:red);
    }],
    'Trois registres des Auditeurs':['Three Auditors’ Ledgers',k=>{
      const {box,wall,chain,pair,drum,deep,pearl,amber,color,mint}=k;
      for(const d of ends){
        const x=42*d;
        wall(4,x,0,0,13,84,38,color,4);
        drum(x,84,0,9,16,deep,1);
        chain(1.5,amber,[x,92,0],[25*d,81,0],[0,77,0]);
      }
      box(0,72,0,90,6,41,deep);
      for(let i=0;i<3;i++){
        const x=23*(i-1),y=22+7*i;
        const c=[amber,pearl,mint][i];
        for(const d of ends)box(x+d*5,y+18,0,1.5,54-y,8,c);
        box(x,y,0,19,22,20,deep);
        pair(5,x,y+1,0,17,20,21);
        box(x,y-2,0,22,3,23,c);box(x,y+22,0,22,3,23,c);
      }
    }]
  },
  choir:{
    'Lune vivante Nym':['Nym, the Living Moon',k=>{
      const {ball,hoop,round,drum,rail,tooth,pearl,mint,amber,deep,color}=k;
      drum(0,0,0,37,8,deep,45);
      drum(0,8,0,45,11,color,16);
      tooth(0,12,0,13,35,amber);
      ball(0,64,0,34,24,34,mint,13,7);
      hoop(0,64,0,45,32,1.9,5,pearl,24);
      round(7,(x,y,i)=>{
        const z=24*(i%2?1:-1);
        ball(29*x,64+18*y,z,8,6,9,i%2?color:pearl,6,3);
        rail([x*31,64+18*y,z],[x*40,64+32*y,z],1,amber);
      });
      tooth(0,87,0,5,13,pearl);
    }],
    'Cinq secteurs de l’Assemblée':['Five Assembly Sectors',k=>{
      const {drum,box,taper,tooth,rail,pair,deep,mint,amber,metal,color}=k;
      drum(0,0,0,49,6,deep,50);
      drum(0,6,0,49,6,metal,46);
      for(let j=0;j<5;j++){
        const side=Math.abs(j-2),x=19*(j-2),y=73-side*13,z=12-side*12;
        taper(x,8,z,17,y-8,43,.71,color);
        taper(x,y,z,12,13,31,.02,deep);
        tooth(x,y+15,z,4,11,j%2?amber:mint);
        rail([x,12,z-22],[x,y+8,z-13],1.2,mint);
        pair(6,x,18,z,11,18,42);
        for(let i=0;i<j+1;i++)box(x+(i-j*.5)*2.5,y-4,z-17,1.4,4,2,amber);
      }
    }],
    'Treillis de l’Architecte Pâle':['Pale Architect’s Lattice',k=>{
      const {round,hoop,rail,ball,box,pearl,mint,deep,amber}=k;
      box(0,0,0,64,4,81,deep);
      hoop(0,51,0,46,46,3,34,pearl,20);
      for(const d of ends){
        hoop(0,51,d*15,34,34,1.4,7,mint,10);
        round(5,(x,y,i,a)=>{
          const p=t=>[43*Math.cos(t),51+43*Math.sin(t),d*17];
          rail(p(a),p(a+Math.PI*.8),1,i%2?pearl:mint);
          ball(x*43,51+y*43,d*17,4,4,7,amber,6,3);
        },d*Math.PI*.5);
      }
    }]
  },
  cape:{
    'Phare de Greywake':['Greywake Lighthouse',k=>{
      const {drum,box,wall,round,pearl,deep,amber,color,mint}=k;
      drum(0,0,0,50,12,deep,34);
      drum(0,12,0,34,52,pearl,22,12);
      for(let j=0;j<3;j++)drum(0,19+j*16,0,33-j*3.5,6,j===1?color:deep,32-j*3.5,12);
      wall(4,0,7,-31,30,18,23,deep,null);
      drum(0,64,0,33,5,deep,38);
      round(9,(x,z)=>box(x*33,69,z*33,3,5,3,mint));
      drum(0,73,0,35,1,amber);
      belfry(k,0,69,0,32,31);
    }],
    'Observatoire des Angles Impossibles':['Observatory of Impossible Angles',k=>{
      const {drum,ball,round,hoop,rail,box,amber,pearl,deep,color,mint}=k;
      drum(0,0,0,48,8,deep,41);
      drum(0,8,0,40,26,color,35);
      round(10,(x,z)=>box(x*37,16,z*37,5,14,6,amber));
      drum(0,34,0,47,5,deep);
      ball(0,38,0,32,25,31,mint,11,5);
      hoop(0,54,0,42,38,3,7,pearl,17,.03,Math.PI);
      const points=[[24,55,-1],[-28,46,17],[12,98,26],[24,55,-28],[-28,46,-7]];
      for(let i=1;i<points.length;i++)rail(points[i-1],points[i],2,i%2?amber:deep);
      rail([0,47,0],[24,84,-34],5,deep);
      hoop(24,84,-36,10,9,3,7,amber,10);
    }],
    'Basilique sous la Marée':['Basilica Below the Tide',k=>{
      const {wall,drum,hoop,rail,taper,amber,deep,color,mint}=k;
      wall(0,0,0,0,73,41,71,color,4);
      taper(0,41,0,78,27,73,.1,deep);
      for(const d of ends){
        drum(33*d,0,-28,13,57,deep,11);
        belfry(k,33*d,57,-28,15,24,true);
        rail([d*41,8,15],[0,62,15],2,mint);
        hoop(0,41,d*36,18,12,3,4,amber,16);
        hoop(0,41,d*37,10,6,2,4,mint,12);
      }
      drum(0,44,20,19,30,color,16);
      drum(0,74,20,23,26,deep,0);
    }]
  },
  anvil:{
    'Carrefour de la Cité Libre':['Free City Crossroads',k=>{
      const {box,wall,tri,rail,plaque,amber,pearl,color,deep,dark}=k;
      wall(1,0,0,0,75,46,73,color,0);
      for(const d of ends){
        tri([-41,46,d*38],[41,46,d*38],[0,72,d*38],deep);
        rail([0,72,d*38],[d*43,45,d*38],2,amber);
        for(let j=0;j<3;j++){
          box(d*38,j*13,-37,4,14,5,deep);
          box(0,j*15,d*37,80,2,4,dark);
        }
        plaque(5,0,48,d*39,19,17,d);
      }
      for(let i=0;i<5;i++){
        for(const d of ends)box(d*(4+i*8),67-i*5,0,10,6,90,i%2?'#b85335':'#d06946');
      }
      belfry(k,0,71,0,21,29,true);
      box(24,54,19,11,27,13,deep);box(24,81,19,13,4,15,pearl);
    }],
    'Pic Creux du Dragon':['Hollow Dragon Peak',k=>{
      const {hoop,drum,rail,tooth,chain,deep,amber,pearl,color}=k;
      hoop(0,35,0,41,43,20,58,deep,10,0,Math.PI);
      for(const d of ends){
        for(let j=0;j<3;j++){
          const x=d*(28+j*5),z=(j-1)*21,h=46+12*j;
          drum(x,0,z,12,h,color,9,6);
          drum(x,h,z,9,21-j*5,deep,0,6);
        }
        rail([d*16,44,-29],[d*34,77,-19],2,amber);
        tooth(d*32,57,0,9,38,pearl);
        chain(3.2,color,[0,76,0],[d*22,96,0],[d*37,72,-12]);
      }
      tooth(0,70,0,11,30,amber);
    }],
    'Trône aux Sept Fragments':['Throne of Seven Fragments',k=>{
      const {box,wall,tooth,taper,pearl,deep,mint,amber,color}=k;
      for(let i=0;i<4;i++)box(0,3*i,0,98-i*7,3,98-i*7,i%2?deep:amber);
      wall(6,0,12,0,64,26,54,color);
      box(0,38,0,86,4,75,amber);
      box(0,42,0,61,5,66,'#96311c');
      for(const d of ends)wall(4,34*d,42,0,16,16,65,deep,null);
      for(let j=0;j<7;j++){
        const x=12*(j-3),s=Math.abs(3-j),h=34-s*6,z=26-4*s;
        taper(x,42,z,11,h,16,.55,deep);
        tooth(x,42+h,z,6,24,[mint,pearl,amber][j%3]);
      }
    }]
  }
};
