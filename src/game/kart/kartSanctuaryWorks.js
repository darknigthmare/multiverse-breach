import {ends} from './kartMonumentKit.js';

function splitSun({hoop,rail,round,amber,pearl,deep},y,z,r){
  hoop(-1.5,y,z,r,r,3,3,amber,10,Math.PI*.52,Math.PI*1.48);
  hoop(1.5,y,z,r,r,3,3,pearl,10,-Math.PI*.48,Math.PI*.48);
  rail([-1,y+r,0],[1,y-r,0],.9,deep);
  round(12,(x,b,i)=>{
    const stem=f=>[x*(r+f),y+b*(r+f),z];
    rail(stem(1),stem(5),1,i%2?amber:pearl);
  });
}
function curvedRoof(k,x,y,z,w,d,c){
  const {taper,rail,chain,amber,dark}=k;
  taper(x,y,z,w,8,d,.36,c);
  rail([x-w*.25,y+8,z],[x+w*.25,y+8,z],2,dark);
  for(const a of ends)for(const b of ends){
    const u=x+a*w/2,v=z+b*d/2;
    chain(1.15,amber,[x,y,z+b*d/2],[x+a*w*.36,y,v],[u+a*5,y+5,v+b*6]);
  }
}
function lamp(k,x,y,z,drop=8){
  const {rail,drum,amber,pearl,deep}=k;
  rail([x,y,z],[x,y-drop,z],.55,deep);
  const a=y-drop-9;
  drum(x,a,z,3.8,9,amber,3.8,6);
  drum(x,a+3,z,4,3,pearl,4,6);
  drum(x,a+9,z,5,2,deep,2,6);
  drum(x,a-3,z,2,3,'#ec5339',1,5);
}

export const sanctuaryWorks={
  span:{
    'Arche brisée du Bifröst':['Broken Bifröst Arch',k=>{
      const {wall,box,tooth,chain,plaque,deep,color,metal,mint,pearl,ink}=k;
      for(const d of ends){
        const x=d*35;
        box(x,0,0,28,8,90,deep);
        wall(4,x,8,0,17,50,54,color,4);
        const y=d>0?60:68;
        box(x,57,0,23,y-51,74,ink);
        for(let i=0;i<4;i++){
          const a=d*(35-7*i),h=y+5*i;
          box(a,h,0,12,8,71,deep);
          box(a,h+8,0,13,2,74,[metal,pearl,mint,color][i]);
        }
        tooth(d*13,y+20,0,9,12,mint);
        chain(2.4,pearl,[x,29,-37],[d*44,y,-37],[d*45,y+25,-37]);
        plaque(5,x,52,-40,15,16,-1);
        for(let i=0;i<3;i++)tooth(d*(28-i*7),y-6-i*2,-17,2,14,mint);
      }
    }],
    'Yggdrasil':['Yggdrasil',k=>{
      const {round,drum,chain,ball,rail,amber,white,mint,sky,deep}=k;
      const bark='#805047';
      drum(0,0,0,16,63,bark,7);
      round(9,(x,z,i)=>{
        const h=57+(i%3)*8;
        chain(3.2,i%2?bark:deep,[x*46,2,z*44],[x*25,12,z*24],[x*8,26,z*9]);
        chain(3,bark,[0,35,0],[x*24,h-10,z*24],[x*30,h,z*29]);
        ball(x*30,h,z*29,18,12,19,i%2?sky:'#357673',8,3);
        ball(x*30,h+6,z*29,14,9,16,i%2?white:mint,6,3);
        rail([x*32,h,z*32],[x*32,h-19,z*32],.6,amber);
        ball(x*32,h-20,z*32,3,2,3,amber,6,3);
      });
      ball(0,80,0,28,16,31,sky,9,4);
      ball(0,88,0,22,12,24,white,8,4);
    }],
    'Mer-Anneau de Midgard':['Midgard Ring Sea',k=>{
      const {round,hoop,ball,rail,tooth,box,amber,mint,sky,white,deep}=k;
      box(0,0,0,70,6,80,deep);
      hoop(0,51,0,48,48,13,27,sky,26);
      hoop(0,51,-13,46,46,3,5,mint,26);
      hoop(0,51,13,40,40,3,5,white,26);
      round(18,(x,y,i)=>{
        const u=x*39,v=51+y*39;
        rail([u-y*3,v+x*3,-16],[x*43,51+y*43,-17],1.3,i%2?white:mint);
        if(i%3===0)ball(u,v,-15,2,2,4,amber,6,3);
      });
      for(const d of ends){
        tooth(d*19,3,-23,10,20,white);
        tooth(d*32,2,-9,6,13,mint);
      }
    }]
  },
  terraces:{
    'Terrasses du Qhapaq Ñan':['Qhapaq Ñan Terraces',k=>{
      const {box,rail,chain,color,deep,amber,mint,pearl}=k;
      for(let j=0;j<6;j++){
        const w=98-j*11,y=j*13,z=3*j;
        box(0,y,z,w,10,w*.84,color);
        box(0,y+10,z,w+1,3,w*.84+1,j%2?'#729148':'#a3b448');
        for(let i=0;i<6;i++)box((i-2.5)*w/6,y+1,z-w*.42,w/6-1,8,1,(i+j)%3?color:deep);
        for(let i=0;i<4;i++)box(0,y+i*3,z-w*.42+i*1.8-3,13,3,3,pearl);
      }
      for(const d of ends){
        const x=17*d;
        rail([x,78,7],[x,99,7],1,deep);
        chain(1.1,amber,[x,97,7],[0,92,7]);
        for(let i=0;i<3;i++)rail([d*(4+i*4),94,6],[d*(4+i*4),82+i*3,6],1.2,i%2?mint:amber);
      }
    }],
    'Temple du Soleil Fendu':['Temple of the Split Sun',k=>{
      const {box,taper,rail,deep,color,amber,mint,pearl}=k;
      for(let i=0;i<3;i++)box(0,9*i,0,99-i*7,9,92-6*i,i===1?deep:color);
      for(const d of ends){
        const x=27*d;
        taper(x,27,0,28,34,72,.72,color);
        box(x,61,0,31,4,76,amber);
        rail([x-3,30,-36],[x-3,60,-26],1.4,mint);
        box(d*33,65,0,11,8,25,deep);
        for(let i=0;i<2;i++)box(d*(22+i*11),38,-35,7,10,2,deep);
      }
      box(0,52,2,40,9,48,deep);box(0,61,2,46,4,61,pearl);
      for(let i=0;i<8;i++)box(0,i*3.4,-45+3*i,18,3.8,7,i%2?pearl:amber);
      splitSun(k,82,0,14);
    }],
    'Puits solaire d’Uku Pacha':['Uku Pacha Sun Well',k=>{
      const {round,drum,hoop,rail,deep,amber,color,mint,pearl}=k;
      drum(0,0,0,49,11,deep,46,11);
      drum(0,11,0,46,11,color,37,11);
      drum(0,22,0,26,4,mint);
      round(9,(x,z,i)=>{
        const h=31+i%3*12+(z>0?20:0);
        drum(35*x,12,35*z,13,h-8,color,9,5);
        drum(35*x,h+4,35*z,11,3,amber,9,5);
        if(i%3===0)rail([25*x,22,25*z],[25*x,h+2,25*z],1.5,pearl);
      });
      drum(0,23,0,5,57,amber,3);
      hoop(0,78,0,24,14,2.4,3,pearl);
      splitSun(k,78,-3,10);
    }]
  },
  parade:{
    'Bois du sanctuaire':['Shrine Grove',k=>{
      const {round,rail,chain,drum,ball,deep,ink,pearl,mint}=k;
      for(const d of ends){
        const x=d*18;
        drum(x,0,0,13,51,deep,6);
        round(5,(a,b,i)=>{
          const y=49+i*7+(d===1?10:0);
          chain(2.2,ink,[x,24,0],[x+a*8,y-7,b*16],[x+a*18,y,b*30]);
          ball(x+a*16,y,b*28,17,10,19,i%2?'#de6d92':'#af527a',7,3);
          ball(x+a*19,y+6,b*25,12,6,14,i%2?pearl:'#ffb5c1',6,3);
        });
        rail([x,35,-14],[x,35,0],2.7,mint);
        chain(.9,pearl,[x,35,-14],[0,30,-14]);
        lamp(k,x,35,-16);
        for(let i=0;i<2;i++)k.box(d*(4+i*8),22+i*3,-14,4,10,1,pearl);
      }
    }],
    'Torii inversé':['Inverted Torii',k=>{
      const {box,wall,chain,pair,drum,deep,pearl,amber}=k;
      const red='#d93b3a';
      for(const d of ends){
        const x=d*32;
        drum(x,0,0,10,13,deep,9);
        wall(4,x,13,0,11,69,32,red,null);
        for(const z of ends){
          chain(2.3,deep,[0,88,z*16],[33*d,88,z*16],[47*d,97,z*16]);
          chain(1.7,red,[0,83,z*18],[33*d,83,z*18],[47*d,91,z*18]);
          chain(1.2,pearl,[x,65,z*9],[0,56,z*9]);
        }
        lamp(k,d*21,60,-11,5);
      }
      box(0,66,0,85,6,19,red);
      box(0,76,0,71,7,37,red);
      box(0,57,0,15,28,40,amber);pair(5,0,58,0,13,25,41);
    }],
    'Archive Onmyō des Cent Noms':['Onmyō Archive of a Hundred Names',k=>{
      const {box,wall,tooth,pearl,deep,amber,dark}=k;
      box(0,0,0,88,7,88,deep);
      for(let j=0;j<3;j++){
        const w=74-13*j,y=7+26*j;
        wall(j?0:1,0,y,0,w,18,w,deep);
        curvedRoof(k,0,y+18,0,w+16,w+14,dark);
        for(const d of ends){
          if(!j)lamp(k,d*34,y+19,-42,2);
          else k.box(d*w*.43,y+3,-w*.53,5,11,2,pearl);
        }
      }
      tooth(0,84,0,9,16,amber);
    }]
  },
  bureau:{
    'Cité des Lanternes':['Lantern City',k=>{
      const {box,wall,deep,color,metal,mint}=k;
      box(0,0,0,98,8,90,deep);
      wall(1,0,8,0,78,33,70,color);
      curvedRoof(k,0,41,0,90,83,metal);
      wall(0,-13,49,10,52,22,44,deep);
      curvedRoof(k,-13,71,10,64,59,mint);
      wall(5,-11,79,10,26,12,28,deep,null);
      curvedRoof(k,-11,91,10,36,37,metal);
      for(const d of ends){
        for(let j=0;j<3;j++)lamp(k,d*(12+j*14),44,-42,5+j*3);
        lamp(k,-13+d*22,73,-15,4);
      }
    }],
    'Bureau des Dix Mille Rouleaux':['Bureau of Ten Thousand Scrolls',k=>{
      const {wall,drum,box,plaque,amber,deep,mint,color,metal,pearl}=k;
      for(let i=0;i<6;i++)box(0,i*3,0,98-i*4,3,96-i*4,i%2?amber:deep);
      wall(1,0,18,0,70,26,65,deep);
      curvedRoof(k,0,44,0,86,75,metal);
      wall(0,0,52,0,46,16,44,color);
      curvedRoof(k,0,68,0,61,62,deep);
      wall(5,0,76,0,23,11,28,mint,null);
      curvedRoof(k,0,87,0,34,32,metal);
      for(const d of ends){
        drum(d*31,19,-37,3,25,amber);
        for(let j=0;j<3;j++)box(d*(14+j*6),23,-35,4,18,2,pearl);
        plaque(5,d*15,53,-24,11,14,-1);
        lamp(k,d*39,47,-39,6);
      }
      drum(0,94,0,4,6,amber,1);
    }],
    'Porte-dragon':['Dragon Gate',k=>{
      const {box,wall,rail,chain,pair,ball,tri,color,deep,mint,amber,pearl}=k;
      for(const d of ends){
        const x=d*35;
        box(x,0,0,27,9,73,deep);
        wall(4,x,9,0,15,51,41,color,null);
        box(x,60,0,20,7,62,amber);
        chain(3.2,mint,[x,68,0],[d*29,78,0],[x,90,0],[d*23,94,0],[d*13,89,0]);
        for(let i=0;i<3;i++)tri([d*32,75+i*5,0],[d*34,80+i*5,0],[d*48,82+i*6,0],amber);
        rail([d*20,94,0],[d*25,100,0],1.3,pearl);
        ball(d*14,91,-5,2,2,2,pearl,6,3);
        lamp(k,d*20,62,-8,3);
      }
      box(0,58,0,68,13,43,deep);
      pair(7,0,60,0,52,10,44);
      curvedRoof(k,0,71,0,89,67,color);
      ball(0,88,0,9,9,13,amber);
    }]
  },
  voice:{
    'Temple avant les Dieux':['Temple Before the Gods',k=>{
      const {box,wall,tooth,deep,color,pearl,mint}=k;
      box(0,0,0,96,7,93,deep);
      for(let j=0;j<7;j++){
        const x=(j-3)*13,y=33+Math.abs(j-3)*19;
        const z=24-Math.abs(j-3)*14;
        wall(4,x,7,z,12,y-7,35,color,null);
        for(let i=16;i<y;i+=15)box(x,i,z,13,1.5,38,pearl);
        tooth(x,y,z,5,10,j===3?pearl:mint);
      }
    }],
    'Premier signe':['First Sign',k=>{
      const {drum,hoop,chain,ball,tooth,deep,color,amber,mint,pearl}=k;
      drum(0,0,0,41,7,deep,50);
      drum(0,7,0,49,5,color,38);
      hoop(0,50,0,44,35,6,14,amber,20,.02,Math.PI*1.83);
      hoop(0,50,0,34,28,3,10,mint,16,-Math.PI,Math.PI*.67);
      chain(3,pearl,[-19,20,0],[-13,48,0],[18,57,0],[16,85,0]);
      ball(-14,50,0,7,5,8,amber,7,3);
      tooth(16,80,0,8,20,mint);
      tooth(-8,8,0,12,16,pearl);
    }],
    'Archive des Mythes à Naître':['Archive of Unborn Myths',k=>{
      const {box,rail,chain,hoop,pearl,mint,amber,deep,color}=k;
      box(0,0,0,80,8,93,deep);
      hoop(0,52,0,46,47,5,41,deep,24);
      hoop(0,52,-21,44,45,2,4,amber,24);
      for(const d of ends){
        chain(2.4,color,[0,23,0],[d*16,31,0],[d*35,29,0],[d*35,57,0],[d*16,60,0],[0,53,0]);
        for(let j=0;j<4;j++)rail([d*5,31+j*6,0],[d*29,36+j*6,0],.85,pearl);
      }
      rail([0,24,0],[0,56,0],1,mint);
      chain(1.5,amber,[-5,46,-7],[6,63,-7],[24,80,-7]);
      for(let i=0;i<4;i++)rail([4+i*4,61+i*4,-7],[4+i*4,69+i*4,-7],1,pearl);
    }]
  }
};
