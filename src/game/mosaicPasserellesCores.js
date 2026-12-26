import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

// The painted strip under the five rings is also the first road on the plan.
// All shapes below have one joint at the ground, in a 160-unit frame. The
// width follows the actual footprint and the height stays clear of the HUD.
const sides=[-1,1];
const dark='#15182a',ice='#a5ecf1',rust='#c05342',leaf='#649457',wood='#a16242',white='#fff7e2';
function circle(n,visit,shift=0) {
  for(let i=0;i<n;i++) {
    const t=TAU*i/n+shift;
    visit(Math.cos(t),Math.sin(t),i,t);
  }
}
function drawPiece(c,id,open,[shadow,stone,body,accent,lamp]) {
  const box=(...a)=>floor(c,...a);
  const bar=(...a)=>rect(c,...a);
  const disk=(x,y,r,t,edge=ink,w=2)=>oval(c,x,y,r,r,t,edge,w);
  const ellipse=(...a)=>oval(c,...a);
  const points=xy=>Array.from({length:xy.length/2},(_,i)=>xy.slice(i*2,i*2+2));
  const shape=(xy,col,edge=ink)=>poly(c,points(xy),col,edge);
  const stroke=(xy,col,width=3)=>line(c,points(xy),col,width);
  const both=draw=>{for(const d of sides)draw(d);};
  function beams(x,y,w,h,tint){
    box(x,y,w,h,tint);
    bar(x+1,y+1,w-2,3,cream+'aa');
    bar(x+2,y+h-6,w-3,5,'#11112766');
    bar(x+w-6,y+4,5,h-10,'#11112742');
  }
  function foot(w=72){beams(-w,-11,w*2,11,stone);}
  function frame(w,h,tint=body){beams(-w,-h,2*w,h-8,tint);foot(w+4);}
  function legs(x,y){
    both(d=>stroke([x,y,x+33*d,-5],ink,9));
    both(d=>stroke([x,y,x+33*d,-5],stone,4));
    box(x-3,y,6,-y,body);
  }
  function bulbs(x,y,n,pitch,r=3,col=lamp){
    for(let i=0;i<n;i++)disk(x+i*pitch,y,r,i%2?col:cream);
  }
  function port(x,y,r,col=ice){
    disk(x,y,r,ink,stone,3); disk(x,y,r*.79,col);disk(x,y,r*.48,shadow);
    disk(x-r*.28,y-r*.33,r*.2,white,null);
  }
  function reel(x,y,r){
    disk(x,y,r,stone,ink,3);disk(x,y,r-4,body,cream);
    circle(5,(a,b)=>disk(x+r*.6*a,y+r*.6*b,r*.23,shadow));
    disk(x,y,r*.15,accent);
  }
  function rim(x,y,r,n=10){
    disk(x,y,r,shadow,ink,4);disk(x,y,r-4,null,cream);
    circle(n,(a,b)=>stroke([x,y,x+a*(r-5),y+b*(r-5)],stone,2));
    disk(x,y,6,accent);
  }
  function pinion(x,y,r){
    circle(12,(a,b)=>stroke([x+r*.65*a,y+r*.65*b,x+r*a,y+r*b],accent,12));
    disk(x,y,.8*r,accent);rim(x,y,.57*r,6);
  }
  function keys(x,y,n,w){
    box(x-2,y-2,n*w+4,23,ink);
    for(let j=0;j<n;j++){
      bar(x+j*w,y,w-1,19,white);
      if(j%7!==2&&j%7!==6&&j!==n-1)bar(x+j*w+w-4,y,5,11,ink);
    }
  }
  function grille(x,y,w,n){
    for(let j=0;j<n;j++){bar(x,y+7*j,w,4,dark);bar(x,y+7*j,w,1,cream+'6b');}
  }
  function lens(x,y,r){
    disk(x,y,r,ink,body,5);
    circle(8,(a,b,i,t)=>{
      const A=t+.785,B=t+2;
      shape([x+r*a,y+r*b,x+r*Math.cos(A),y+r*Math.sin(A),
        x+r*.49*Math.cos(B),y+r*.49*Math.sin(B)],i%2?accent:stone);
    });
    port(x,y,r*.46,lamp);
  }
  function scroll(x,y,w,h){
    ellipse(x,y,w,h,body,ink,2);
    ellipse(x,y,w-5,h-5,ice,accent,3);
    stroke([x-w*.5,y,x+w*.17,y-h*.65],white,4);
    stroke([x-w*.15,y+h*.54,x+w*.42,y],white);
  }
  function star(x,y,r,tint){
    const p=[];
    circle(10,(a,b,i)=>{const d=i%2?r*.46:r;p.push([x+d*a,y+d*b]);},-TAU/4);
    poly(c,p,tint);
  }
  function drape(x,y,w,h){
    shape([x-w,y,x+w,y,x+w*.52,y+h*.65,x+w,y+h,x-w,y+h],body);
    stroke([x-w*.48,y+4,x-w*.1,y+h*.64,x-w*.38,y+h-3],accent,4);
    stroke([x+w*.1,y+3,x+w*.45,y+h*.58],shadow,4);
    box(x-w,y+h*.59,w*1.6,6,gold);
  }
  function windowGlass(x,y,w,h){
    box(x,y,w,h,'#32546e');
    shape([x,y,x+w,y,x+w*.32,y+h,x,y+h],ice,null);
    stroke([x+w*.55,y+h-5,x+w-2,y+7],white,2);
    bar(x+w/2-2,y,4,h,ink);
  }
  function cone(x,y,r,col){
    ellipse(x,y,r,r*.24,col,ink);
    shape([x-r,y,x-r*.21,y-r*1.9,x+r*.21,y-r*1.9,x+r,y],col);
    bar(x-r*.72,y-r*.85,r*1.44,6,cream);
  }
  function can(x,y,r,col){
    box(x-r,y-1.6*r,2*r,1.6*r,col);
    ellipse(x,y-1.6*r,r,.3*r,cream,ink);
    bar(x-r+2,y-r*1.4,3,r*1.3,white+'a5');
    bar(x-r,y-3,2*r,3,cream);
    disk(x,y-r*.75,r*.32,lamp);
  }
  function cushion(x,y,w,tint){
    shape([x-w,y-12,x-w*.6,y-8,x,y-14,x+w*.6,y-9,x+w,y-12,x+w*.88,y,x+w,y+12,x,y+9,x-w,y+12,x-w*.9,y],tint);
    stroke([x-w*.7,y-4,x,y-9,x+w*.7,y-4],cream,2);
  }
  function crown(x,y,r,color){
    for(const d of sides) ellipse(x+d*r*.48,y+r*.16,r*.61,r*.51,color,ink);
    ellipse(x,y-r*.17,r*.72,r*.55,color,ink);
    ellipse(x-3,y-r*.41,r*.48,r*.18,'#e7f77999');
  }
  function bulbscreen(x,y,w,h){
    beams(x,y,w,h,stone);
    box(x+5,y+5,w-10,h-10,dark);
    for(let i=0;i<8;i++){
      const length=(2+((i*3+Math.floor(x))%5+5)%5)*(h-15)/7;
      bar(x+7+(w-14)*i/8,y+h-7-length,(w-14)/8-1,length,i%3?accent:lamp);
    }
  }
  c.lineJoin='round';c.lineCap='round';
  ellipse(0,-5,79,12,'#100d274d');
  switch(id) {
    case 'pass':
      both(d=>{
        beams(d*71-8,-69,16,67,stone);
        shape([d*71,-90,d*82,-74,d*71,-58,d*60,-74],open?'#8cffb5':lamp);
        box(d*71-10,-20,20,19,body);
        if(open)stroke([d*41,-14,d*51,-23,d*41,-32],cream,6);
      });
      if(!open){
        beams(-66,-46,132,22,body);
        for(let i=-52;i<=54;i+=18)stroke([i-3,-32,i+4,-41],accent,5);
        disk(0,-37,17,rust);bar(-11,-40,22,6,white);
      }
      break;
    case 'buzzer':
      frame(58,157);
      for(let x=-42;x<=42;x+=42){
        box(x-13,-145,26,34,dark);
        for(let y=-141;y<=-118;y+=11)bar(x-8,y,17,4,accent);
        both(d=>bar(x+d*8-2,-140,4,24,lamp));
      }
      shape([-75,-74,75,-74,57,-4,-57,-4],stone);
      disk(0,-69,39,accent,shadow,5);ellipse(-9,-87,14,7,white);
      beams(-77,-69,154,26,body);bulbs(-42,-29,4,28,8);
      break;
    case 'ridge':
      frame(73,132,shadow);
      disk(22,-95,27,lamp);disk(23,-95,21,'#ffd9a8',null);
      for(const [x,y,w] of [[-39,-117,37],[39,-106,36],[0,-166,48]]){
        shape([x-w,-24,x,y,x+w,-24],stone);
        shape([x,y,x+w,-24,x,-24],shadow,null);
        shape([x,y,x+w*.39,y*.61-9,x+5,y*.7,x-5,y*.65,x-12,y*.72,x-w*.45,y*.55-11],ice);
      }
      both(d=>{beams(d*65-11,-112,22,98,body);for(let y=-94;y<-20;y+=24)port(d*65,y,8);});
      bulbs(-43,-16,11,8.6);
      break;
    case 'iris':
      frame(74,126,ice);
      for(let i=0;i<8;i++)bar(-70+i*18,-120,12,105,i%2?white:stone);
      lens(0,-85,74);both(d=>beams(d*43-11,-17,22,17,shadow));break;
    case 'span':
      both(d=>{
        for(let y=-145;y<-36;y+=16)beams(d*52-14,y,28,15,stone);
        box(d*52-6,-123,12,51,shadow);
        beams(d*52-17,-155,34,11,body);
      });
      for(let i=-72;i<=72;i+=8){
        const y=-78-57*(Math.min(1,Math.abs(i)/52))**2;
        stroke([i,y,i,-44],cream,1.7);
        stroke([i,y,i+8,-78-57*(Math.min(1,Math.abs(i+8)/52))**2],accent,3);
      }
      beams(-78,-48,156,25,shadow);
      for(let x=-70;x<=70;x+=20)bar(x,-39,12,3,accent);
      both(d=>beams(d*52-16,-23,32,23,stone));break;
    case 'wardrobe':
      both(d=>{disk(d*59,-6,7,ink);beams(d*68-5,-151,10,140,wood);});
      for(let i=-1;i<=1;i++) {
        const x=i*38;
        stroke([x,-128,x,-112,x-17,-97,x+17,-97,x,-112],cream);
        shape([x-9,-102,x,-94,x+9,-102,x+18,-88,x+9,-81,x+17,-34,x-17,-34,x-9,-81,x-18,-88],[accent,lamp,body][i+1]);
        bar(x-10,-76,20,4,gold);
      }
      beams(-75,-150,150,22,body);bulbs(-60,-139,11,12);beams(-74,-22,148,14,wood);break;
    case 'rocket':
      frame(59,38,stone);
      both(d=>{
        shape([d*35,-90,d*64,-50,d*64,-17,d*28,-46],body);
        box(d*32-4,-35,8,27,shadow);
      });
      shape([-37,-38,-37,-113,0,-169,37,-113,37,-38],accent);
      shape([-37,-113,0,-169,37,-113],body);
      port(0,-88,20);bar(-35,-56,70,7,ink);
      both(d=>box(-52+8*d,-82,4,79,cream));
      for(let y=-78;y<-7;y+=12)bar(-59,y,16,4,stone);
      break;
    case 'moon':
      frame(66,130,shadow);
      disk(0,-96,49,cream);disk(14,-108,44,shadow,null);
      both(d=>{
        beams(d*63-13,-145,26,112,body);
        for(let y=-126;y<-30;y+=33)star(d*63,y,9,lamp);
      });
      for(let x=-66;x<=66;x+=11)box(x-1,-57,3,46,ice);
      beams(-75,-62,150,8,cream);foot(78);break;
    case 'subway':case 'stairs':
      if(id==='subway'){
        frame(72,129,shadow);
        beams(-78,-142,156,32,lamp);bulbs(-60,-127,7,20,5,accent);
        both(d=>beams(d*64-7,-109,14,99,stone));
      }
      for(let i=0;i<6;i++)beams(-32-i*6,-84+i*14,64+i*12,13,stone);
      both(d=>stroke([d*30,-103,d*69,-20,d*69,-5],accent,6));break;
    case 'bike':
      frame(73,144,stone);grille(-69,-140,138,4);
      both(d=>rim(d*43,-43,31));
      stroke([-43,-43,-4,-43,25,-84,-21,-81,-43,-43,-20,-81,-4,-43],rust,6);
      stroke([43,-43,19,-102,6,-102],rust,6);
      stroke([-22,-81,-26,-95,-32,-95,-13,-95],dark,5);
      disk(-4,-43,9,cream);break;
    case 'board':
      frame(73,132,wood);box(-66,-125,132,92,'#225447');
      for(const [i,t] of [gold,ice,rust,white,'#bd8fee'].entries()){
        disk(i*25-50,-85,11,t);bar(i*25-58,-56,16,3,cream);
      }
      beams(-77,-37,154,10,wood);bar(-57,-41,18,4,white);bar(36,-41,14,4,accent);break;
    case 'store':
      frame(69,129,body);
      both(d=>windowGlass(d*42-18,-79,36,55));
      beams(-15,-84,30,77,wood);
      for(let k=0;k<9;k++){
        const x=-72+16*k,cl=k%2?cream:accent;
        shape([x,-125,x+16,-125,x+16,-87,x,-87],cl);
        ellipse(x+8,-87,8,9,cl,ink);
      }
      disk(8,-38,3,gold);break;
    case 'triptych':case 'mirror':
      foot();
      for(const i of id==='mirror'?[0]:[-1,1,0]){
        const x=47*i,y=i?-70:-94;
        box(x-4,-88,8,82,gold);
        scroll(x,y,i?23:34,i?43:67);
        for(let h=y-25;h<=y+25;h+=25)both(d=>disk(x+d*(i?20:32),h,3,lamp));
        shape([x-7,y+(i?-42:-66),x,y+(i?-53:-80),x+7,y+(i?-42:-66)],accent);
      }
      break;
    case 'boxes':
      frame(76,154,shadow);
      for(const x of [-47,0,47]){
        const y=x?-93:-124;
        disk(x,y,22,body,accent);
        box(x-20,y,40,-y-24,ink);
        both(d=>drape(x+12*d,y+4,7,48));
        beams(x-21,y+49,42,29,stone);bulbs(x-14,y+55,4,9);
        for(let i=-15;i<=15;i+=10)bar(x+i,y+60,3,15,accent);
      }
      break;
    case 'lancet':
      frame(71,116,wood);disk(0,-109,65,wood,ink,4);
      for(const x of [-40,0,40]){
        const y=x?-108:-135;
        shape([x-17,-15,x-17,y+27,x,y,x+17,y+27,x+17,-15],accent);
        for(let h=y+27;h<-32;h+=28)shape([x,h-12,x-14,h,x,h+12,x+14,h],lamp);
      }
      disk(0,-138,25,shadow,gold);circle(6,(a,b)=>disk(13*a,-138+13*b,7,accent));disk(0,-138,6,gold);break;
    case 'stage':
      frame(74,149,shadow);
      star(0,-91,30,accent);
      both(d=>drape(d*49,-143,23,124));
      for(let x=-60;x<=60;x+=30)ellipse(x,-140,16,19,body,gold);
      for(let i=0;i<5;i++)beams(-30-i*9,-45+i*9,60+i*18,8,gold);
      break;
    case 'parlor':
      frame(72,144,'#edbb8d');
      box(14,-133,48,125,'#429999');windowGlass(22,-124,32,62);disk(54,-47,4,gold);
      for(let x=-61;x<0;x+=33)beams(x,-123+(x+61)*.27,25,23,wood);
      beams(-71,-62,89,52,body);
      both(d=>cushion(-26+19*d,-47,18,d>0?accent:lamp));
      beams(-73,-32,95,21,body);break;
    case 'pavilion':
      frame(74,127,cream);
      box(-66,-115,132,88,ice);
      shape([-66,-69,-42,-95,-17,-74,18,-100,66,-61,66,-26,-66,-26],stone);
      shape([-66,-46,-26,-71,10,-49,39,-74,66,-57,66,-26,-66,-26],shadow);
      for(let x=-63;x<=63;x+=21)bar(x,-115,3,92,white);
      beams(-78,-133,156,18,white);bar(-65,-61,129,4,white);bar(39,-114,7,99,lamp);break;
    case 'cans':
      foot(77);
      for(let n=1;n<=5;n++)for(let j=0;j<n;j++)can((j-.5*(n-1))*29,-146+n*27,14,n%2?body:accent);
      break;
    case 'stoop':
      frame(68,122,stone);
      shape([-79,-116,0,-169,79,-116],body);
      port(0,-135,12,lamp);
      both(d=>{
        box(d*42-13,-98,26,48,lamp);bar(d*42-1,-98,3,48,ink);bar(d*42-13,-78,26,4,ink);
        beams(d*64-5,-113,10,102,cream);
      });
      beams(-20,-99,40,77,shadow);disk(13,-56,4,gold);bulbs(-61,-110,11,12,4,accent);
      for(let i=0;i<3;i++)beams(-25-i*4,-24+8*i,50+8*i,8,stone);
      break;
    case 'canopy':
      foot();
      for(const [x,y] of [[-51,-95],[47,-85],[-29,-139],[37,-139],[0,-79]]){
        stroke([0,-11,x*.4,-43,x,y],ink,14);stroke([0,-11,x*.4,-43,x,y],stone,9);
        stroke([x,y,x+6,-43,x-11,-22],accent);
        bulbscreen(x-25,y-22,50,45);
      }
      shape([0,-68,12,-53,0,-38,-12,-53],lamp);break;
    case 'projector':
      legs(0,-65);beams(-58,-88,95,43,wood);
      reel(-32,-111,36);reel(35,-111,31);
      stroke([-36,-146,35,-142],stone,3);
      shape([37,-80,70,-92,70,-42,37,-54],stone);
      ellipse(69,-67,7,24,lamp,ink);grille(-45,-76,50,3);break;
    case 'surveillance':
      foot();beams(-15,-149,30,138,stone);grille(-10,-136,20,16);
      for(const [x,y] of [[0,-141],[-46,-97],[46,-69]]){
        stroke([0,y+18,x,y+18],body,11);beams(x-26,y-21,52,42,stone);port(x,y,18,accent);
      }
      beams(-66,-33,132,22,body);
      for(let x=-55;x<55;x+=17)stroke([x,-17,x+8,-28],lamp,6);
      break;
    case 'bath':
      frame(75,118,'#88a299');
      for(let x=-70;x<=69;x+=14)bar(x,-118,2,106,stone);
      for(let y=-112;y<-12;y+=13)bar(-71,y,142,2,stone);
      shape([-77,-114,-18,-158,-8,-136,2,-143,15,-133,26,-149,78,-114],stone);
      both(d=>{box(d*31-17,-96,34,79,shadow);grille(d*31-12,-85,24,3);});
      stroke([71,-4,71,-121,44,-121,44,-148],rust,6);
      stroke([-69,-106,-50,-92,-55,-64,-41,-35],ink);break;
    case 'tunnel':
      frame(71,103,stone);disk(0,-92,68,body,ink,4);
      for(let i=0;i<=12;i++)stroke([0,-92,Math.cos(i*Math.PI/12)*67,-92-Math.sin(i*Math.PI/12)*67],dark,2);
      disk(0,-92,49,dark);bar(-49,-92,98,83,dark);
      both(d=>{
        stroke([d*8,-66,d*37,-7],cream,5);box(d*61-8,-74,16,55,ink);
        disk(d*61,-58,6,'#7df395');disk(d*61,-38,6,rust);
      });
      break;
    case 'shell':case 'fan':
      for(let i=-4;i<=4;i++) {
        const t=i*.26;
        const x=73*Math.sin(t),y=-42-103*Math.cos(t);
        ellipse(x,y,16,18,i%2?body:accent,cream);
        shape([0,-15,x-13,y,x+13,y],i%2?body:accent,cream);
      }
      ellipse(0,-21,77,20,stone,cream);
      disk(0,-52,id==='shell'?36:14,lamp,cream);disk(-8,-61,7,white,null);break;
    case 'album':case 'record':
      foot();
      disk(15,-63,54,dark);for(let r=25;r<=49;r+=6)disk(15,-63,r,null,stone,1);
      disk(15,-63,19,accent);disk(15,-63,5,white);
      if(id==='album'){beams(-73,-119,79,107,body);star(-34,-65,31,lamp);}
      break;
    case 'amp':case 'grille':
      frame(63,110,stone);grille(-53,-98,106,9);bulbs(-44,-25,3,14,5,accent);box(20,-30,29,8,shadow);break;
    case 'bed':
      frame(52,104,wood);cushion(0,-80,45,lamp);
      shape([-52,-63,52,-63,72,-14,-72,-14],body);
      for(let x=-42;x<=42;x+=21)stroke([x,-60,x*1.25,-16],cream,4);foot(74);break;
    case 'bell':
      both(d=>beams(d*60-6,-135,12,134,wood));beams(-75,-144,150,15,wood);
      disk(0,-42,14,stone);disk(0,-97,31,gold);
      shape([-31,-98,-35,-67,-50,-47,50,-47,35,-67,31,-98],gold);
      stroke([-23,-97,-26,-68,-33,-60],cream,6);bar(-45,-55,90,6,wood);break;
    case 'bench':
      both(d=>stroke([d*49,-41,d*57,-3],stone,12));
      for(const y of [-81,-64,-47,-30])beams(-73,y,146,14,wood);break;
    case 'booth':
      frame(47,148);windowGlass(-37,-130,74,78);grille(-32,-42,64,4);beams(-59,-157,118,22,stone);break;
    case 'bulb':
      foot(49);beams(-23,-58,46,46,stone);grille(-20,-49,40,5);
      disk(0,-93,44,lamp);stroke([-13,-58,-20,-96,0,-80,18,-98,13,-58],shadow,4);
      ellipse(-18,-110,7,10,white);break;
    case 'camera':
      legs(0,-72);beams(-57,-129,114,64,stone);beams(-42,-144,31,16,body);
      port(3,-94,32);disk(45,-118,5,rust);break;
    case 'cart':
      both(d=>disk(d*38,-9,9,stone));stroke([-46,-20,51,-20,67,-102,77,-102],body,7);
      shape([-71,-86,59,-86,49,-35,-49,-35],stone);
      for(let i=-5;i<=5;i++)stroke([i*12-5,-82,i*9,-37],cream);
      stroke([-58,-59,51,-59],cream);break;
    case 'case':case 'toolbox':case 'trunk':
      if(id==='trunk')ellipse(0,-64,66,34,wood,ink);
      stroke([-24,-71,-24,-94,24,-94,24,-71],ink,10);
      beams(-66,-78,132,72,id==='toolbox'?rust:body);bar(-63,-54,126,6,ink);
      both(d=>{beams(d*44-5,-79,10,74,stone);box(d*44-7,-62,14,19,gold);});
      if(id==='toolbox'){disk(-17,-44,11,ice);stroke([-17,-44,23,-23],ice,9);}
      else box(-10,-61,20,19,lamp);
      break;
    case 'chair':
      frame(43,117);for(let j=0;j<2;j++)bulbs(-25,-99+j*28,3,25,4,accent);
      both(d=>beams(d*51-14,-64,28,55,body));cushion(0,-35,33,accent);break;
    case 'clock':case 'timer':
      frame(36,85,stone);beams(-13,-144,26,19,body);
      disk(0,-79,52,cream,shadow,6);
      circle(12,(x,y)=>disk(x*42,y*42-79,3,ink));
      stroke([0,-109,0,-79,23,-63],dark,5);stroke([0,-79,-25,-103],rust);disk(0,-79,5,gold);break;
    case 'cloud':
      crown(0,-96,63,cream);
      for(let i=-2;i<=2;i++)star(i*24,-16-10*(i%2),9,gold);break;
    case 'coils':
      foot();both(d=>{
        box(d*42-9,-127,18,119,stone);
        for(let i=0;i<6;i++)ellipse(d*42,-96+14*i,24,7,body,ink);
        disk(d*42,-125,19,accent);
      });
      stroke([-25,-125,3,-139,-6,-111,27,-126],white,5);break;
    case 'cones':
      cone(2,-34,33,rust);cone(-47,-5,24,rust);cone(49,-4,27,rust);break;
    case 'crate':case 'toy':
      foot();
      for(const [i,[x,y]] of [[0,-96],[-30,-53],[30,-53]].entries()){
        beams(x-28,y,56,42,id==='toy'?[lamp,body,accent][i]:wood);
        if(id==='crate'){
          stroke([x-23,y+5,x+23,y+37],cream,5);stroke([x-23,y+37,x+23,y+5],cream,5);
        }else if(!i)disk(x,y+21,13,ice);
        else if(i===1)shape([x,y+5,x+17,y+21,x,y+37,x-17,y+21],white);
        else star(x,y+21,15,gold);
      }
      break;
    case 'crystal':
      for(const x of [-43,41,0]){
        const y=x?-93:-153;
        shape([x,-4,x-26,y+43,x,y,x+26,y+43],x?body:accent);
        shape([x,-4,x+26,y+43,x,y],lamp,white);
      }
      break;
    case 'dish':
      legs(0,-60);shape([-64,-135,-18,-44,58,-79],stone);
      at(c,0,-112,()=>{c.rotate(.42);ellipse(0,0,66,26,body,cream,4);ellipse(0,0,46,17,shadow);});
      stroke([-9,-110,14,-156],lamp,6);disk(14,-156,8,accent);break;
    case 'drill':
      foot();beams(-56,-130,19,126,stone);beams(-59,-146,108,49,body);
      grille(-48,-137,50,4);box(16,-101,23,27,stone);stroke([27,-76,27,-48],cream,6);
      beams(-42,-39,98,17,body);ellipse(23,-36,11,4,dark);break;
    case 'drum':
      frame(64,91);
      for(let i=-60;i<=30;i+=30)stroke([i,-79,i+15,-15,i+30,-79],cream,4);
      ellipse(0,-88,65,21,cream,wood,4);break;
    case 'drums':
      both(d=>{
        box(d*52-3,-110,6,102,stone);ellipse(d*52,-110,25,6,gold,ink);
        beams(d*49-19,-86,38,29,body);ellipse(d*49,-86,19,5,cream,ink);
      });
      disk(0,-47,45,body);disk(0,-47,38,shadow,cream,4);disk(0,-47,14,lamp);break;
    case 'easel':case 'stand':case 'book':
      if(id==='book')foot();
      else legs(0,-70);
      at(c,0,id==='book'?-12:-50,()=>{
        beams(-68,-7,136,9,wood);
        both(d=>{
          shape([0,-62,d*31,-75,d*65,-67,d*65,0,d*31,-7,0,0],cream);
          if(id==='book')for(let i=-50;i<-9;i+=9)stroke([d*10,i,d*29,i-5,d*53,i-3],stone,2);
        });
        if(id==='easel'){disk(-24,-40,15,rust);star(29,-35,21,accent);}
        bar(-3,-74,7,80,body);
      });
      break;
    case 'feather':case 'rose':case 'flower':
      for(let i=-2;i<=2;i++){
        const x=i*27,y=-134+Math.abs(i)*16;
        stroke([0,-16,x,y],leaf,5);
        if(id==='feather'){
          ellipse(x,y,16,34,i%2?lamp:accent,ink);
          stroke([x,y-26,x,y+31],cream);
        }else if(id==='rose'){
          for(let k=4;k>0;k--)disk(x+k%2*4,y,4*k,k%2?rust:body);
        }else {
          circle(5,(a,b)=>disk(x+a*12,y+b*12,8,i%2?accent:cream));disk(x,y,7,gold);
        }
      }
      shape([-41,-48,41,-48,28,-5,-28,-5],wood);
      beams(-45,-55,90,13,body);break;
    case 'fence':
      for(let x=-60;x<=60;x+=20){
        shape([x-8,-4,x-8,-79,x,-98+x%13,x+8,-79,x+8,-4],wood);
      }
      for(const y of [-61,-24]){beams(-74,y,148,13,body);bulbs(-60,y+5,7,20,2);}
      break;
    case 'flag':
      legs(-31,-49);box(-35,-150,8,114,stone);disk(-31,-152,8,gold);
      shape([-25,-140,19,-151,72,-134,49,-115,69,-92,16,-107,-25,-97],body);
      stroke([-20,-130,19,-142,59,-130],lamp);break;
    case 'fridge':case 'shelf':case 'fruit':
      frame(58,id==='fruit'?66:149,id==='fridge'?ice:stone);
      for(let j=0;j<(id==='fruit'?2:3);j++){
        const y=-22-j*(id==='fruit'?23:41);
        for(let i=0;i<6;i++){
          const x=-43+17*i,col=(i+j)%2?accent:body;
          if(id==='fruit')disk(x,y-7,10,(i+j)%2?leaf:rust);
          else if(id==='shelf')beams(x-7,y-31,14,30,col);
          else {box(x-5,y-21,10,21,col);box(x-3,y-31,6,10,cream);}
        }
        beams(-56,y,112,7,stone);
      }
      if(id==='fridge'){bar(-3,-144,6,135,white);stroke([-46,-65,-10,-134],white+'b0',5);}
      break;
    case 'gear':
      legs(0,-65);pinion(0,-69,59);break;
    case 'gram':case 'horn':
      frame(54,41,wood);
      disk(-26,-74,30,null,gold,12);
      shape([-15,-60,-8,-101,36,-140,58,-82],gold);
      ellipse(46,-111,26,36,wood,cream,4);ellipse(39,-106,12,19,ink);
      stroke([52,-23,70,-23,70,-40],cream,4);break;
    case 'grate':
      shape([-70,-13,-50,-84,50,-84,70,-13],stone);
      for(let x=-45;x<=45;x+=10)stroke([x,-72,x*1.25,-24],ink,6);
      both(d=>{disk(d*59,-19,4,cream);disk(d*46,-79,3,cream);});break;
    case 'hydrant':
      foot(44);disk(0,-102,26,rust);beams(-27,-103,54,94,rust);beams(-53,-80,106,25,body);
      port(0,-68,24,gold);beams(-34,-109,68,9,rust);break;
    case 'keys':case 'piano':case 'organ':
      frame(67,id==='piano'?116:67,wood);
      if(id==='piano')both(d=>{beams(d*30-24,-103,48,42,wood);box(d*12-5,-15,10,13,gold);});
      if(id==='organ'){
        for(let j=-3;j<=3;j++){
          const y=-154+Math.abs(j)*17;
          beams(j*18-7,y,14,-y-63,accent);bar(j*18-6,y+14,12,5,ink);
        }
      }
      if(id==='keys')bulbs(-50,-53,11,10,4,accent);
      keys(-64,-39,16,8);break;
    case 'lamp':
      foot(37);beams(-7,-99,14,88,body);
      shape([-32,-132,32,-132,21,-71,-21,-71],lamp);
      stroke([0,-135,0,-73],stone,5);
      shape([-42,-134,0,-166,42,-134],stone);
      beams(-24,-77,48,13,body);break;
    case 'lens':case 'spot':
      foot(54);stroke([-59,-93,-59,-31,0,-8,59,-31,59,-93],body,10);
      if(id==='lens')lens(0,-91,53);
      else {disk(0,-88,52,lamp,stone,8);disk(-16,-109,17,white,null);}
      break;
    case 'loop':case 'star':
      foot();disk(0,-76,62,null,body,8);
      circle(14,(a,b)=>disk(a*61,b*61-76,6,lamp));
      if(id==='loop')ellipse(0,-76,39,50,null,accent,7);
      else star(0,-76,40,lamp);
      break;
    case 'mail':
      foot(38);box(-7,-64,14,62,wood);disk(0,-93,43,body);
      beams(-43,-91,86,42,body);box(-26,-105,52,7,ink);
      stroke([37,-70,55,-70,55,-130],rust,7);box(51,-131,25,16,rust);break;
    case 'mask':
      foot(56);box(40,-92,6,91,gold);
      shape([-75,-136,0,-100,75,-136,50,-58,0,-39,-50,-58],body,gold);
      both(d=>ellipse(d*32,-86,16,9,ink,accent));
      shape([-8,-98,0,-109,8,-98,0,-72],lamp);break;
    case 'mic':
      legs(0,-45);box(-3,-80,6,42,stone);
      stroke([-36,-111,-36,-82,0,-66,36,-82,36,-111],accent,7);
      disk(0,-127,27,body);disk(0,-101,27,body);
      bar(-27,-127,54,28,body);grille(-21,-138,42,7);break;
    case 'news':case 'ticket':
      frame(44,131,body);box(-33,-122,66,53,shadow);
      if(id==='ticket'){
        bar(-28,-116,56,39,ice);for(let i=0;i<2;i++)bulbs(-23,-57+13*i,3,16,5,accent);
      }else {
        shape([-28,-110,12,-118,25,-35,-18,-25],cream);
        grille(-17,-96,31,6);
      }
      box(-26,-29,52,7,dark);break;
    case 'orb':case 'pearl':
      ellipse(0,-21,68,20,body,lamp,4);
      for(let k=0;k<(id==='orb'?1:6);k++){
        const i=k<3?k:k<5?k-3:k-5;
        const x=id==='orb'?0:(i-(k<3?1:k<5?.5:0))*42;
        const y=id==='orb'?-82:-49-(k<3?0:k<5?37:74);
        const r=id==='orb'?58:21;
        disk(x,y,r,accent,cream);disk(x-r*.14,y-r*.12,r*.8,lamp,null);
        disk(x-r*.4,y-r*.5,r*.22,white,null);
      }
      break;
    case 'page':
      frame(36,149,wood);shape([-46,-129,32,-135,46,-111,50,-34,-32,-25],cream);
      shape([32,-135,46,-111,27,-106],ice);disk(-7,-124,5,rust);break;
    case 'pencils':
      for(let i=-2;i<=2;i++){
        const x=18*i;beams(x-7,-145+7*Math.abs(i),14,83,[rust,ice,cream,gold,leaf][i+2]);
      }
      can(0,-5,48,body);break;
    case 'phone':
      shape([-73,-10,-42,-79,42,-79,73,-10],body);
      stroke([-49,-77,-49,-105,49,-105,49,-77],shadow,18);
      both(d=>ellipse(d*49,-80,22,14,accent,ink));
      disk(0,-42,28,cream);circle(9,(x,y)=>disk(x*19,-42+y*19,4,shadow));break;
    case 'pillars':case 'pipes':
      for(let i=-1;i<=1;i++) {
        const x=i*47,h=142-20*Math.abs(i);
        beams(x-13,-h,26,h-8,stone);
        beams(x-20,-h-9,40,15,body);beams(x-20,-21,40,17,body);
        for(let j=-1;j<2;j++)bar(x+j*7,-h+8,3,h-32,cream+'7a');
        if(id==='pipes'){beams(x,-h-11,28,18,accent);box(x+22,-h-15,7,27,shadow);}
      }
      break;
    case 'pillow':
      for(let i=0;i<3;i++)cushion(i%2?-8:8,-19-25*i,56,[lamp,body,accent][i]);
      break;
    case 'pines':case 'trees':
      for(let i=-1;i<=1;i++){
        const x=i*43,y=-124+Math.abs(i)*29;
        box(x-6,y,12,-y-5,wood);
        if(id==='trees')crown(x,y,34,leaf);
        else for(let j=2;j>=0;j--)shape([x-21-6*j,y+22*j+17,x,y+19*j-39,x+21+6*j,y+22*j+17],j===1?leaf:stone);
      }
      break;
    case 'podium':case 'register':case 'switch':
      frame(59,63);shape([-72,-54,-53,-103,53,-103,72,-54],stone);
      if(id==='podium'){ellipse(0,-76,31,16,accent,ink);bulbs(-27,-32,3,27,7);}
      else if(id==='switch')for(const x of [-39,0,39]){
        stroke([x,-64,x,-94],dark,8);stroke([x,-66,x+7,-106],white,4);disk(x+7,-106,10,accent);
      }else {
        for(let i=0;i<3;i++)bulbs(-44,-93+14*i,7,14,5);
        beams(11,-137,48,31,dark);bulbs(23,-120,3,10,3);bar(-46,-38,92,7,dark);
      }
      break;
    case 'pumpkin':
      foot();for(const x of [-43,43,0]){
        const y=x?-39:-72;
        stroke([x,y,x+4,y-42],leaf,7);
        for(let j=-1;j<=1;j++)ellipse(x+j*12,y,18,27,'#f0823d',wood);
      }
      break;
    case 'tv':case 'radio':
      both(d=>stroke([0,-92,d*40,-144],stone,5));frame(66,102,wood);
      if(id==='tv'){box(-57,-92,88,70,shadow);for(let i=0;i<6;i++)bar(-53+i*13,-87,13,57,[rust,gold,leaf,ice,accent,lamp][i]);grille(37,-87,22,8);}
      else {both(d=>port(d*39,-54,23));box(-14,-72,28,21,lamp);grille(-14,-42,28,3);}
      break;
    case 'reels':
      foot();stroke([-64,-21,0,-94,61,-20],ink,7);reel(-30,-54,42);reel(35,-74,36);break;
    case 'ring':
      ellipse(0,-18,70,15,stone,cream);
      shape([-55,-28,-73,-99,-27,-62,0,-132,27,-62,73,-99,55,-28],accent);
      for(const x of [-67,0,67])disk(x,x?-99:-132,10,lamp);bulbs(-48,-28,7,16,6);break;
    case 'rocks':case 'stone':
      foot();
      for(const x of id==='rocks'?[-41,38,0]:[0]){
        const y=x?-66:-108;
        shape([x-32,-14,x-22,y+12,x+11,y,x+29,y+26,x+34,-14],stone);
        shape([x+11,y,x+29,y+26,x+34,-14,x,-14],shadow);
        stroke([x-20,y+16,x+9,y+4],lamp,4);
      }
      break;
    case 'safe':
      frame(66,137);beams(-56,-126,112,101,stone);
      rim(-12,-79,39,6);box(34,-97,11,39,accent);
      for(const y of [-117,-33])both(d=>disk(d*49,y,4,cream));break;
    case 'screen':
      foot(54);box(-9,-42,18,37,stone);bulbscreen(-75,-122,150,91);break;
    case 'seat':
      foot();
      for(let i=-1;i<=1;i++){
        const x=i*49;
        beams(x-20,-97,40,61,body);cushion(x,-37,22,accent);
        both(d=>box(x+d*21-3,-57,6,44,stone));
      }
      break;
    case 'sign':
      foot(40);beams(-5,-145,10,137,wood);
      shape([-58,-132,44,-132,73,-113,44,-94,-58,-94],body);
      shape([54,-89,-44,-89,-69,-69,-44,-49,54,-49],accent);
      both(d=>bar(-32,-75+d*20,67,4,cream));break;
    case 'speaker':
      for(const d of sides){
        const x=d*35;
        beams(x-30,d>0?-113:-141,60,d>0?108:136,shadow);
        port(x,-45,25,stone);port(x,-87,15,body);
        if(d<0)grille(x-23,-133,46,3);
      }
      break;
    case 'stack':
      foot(48);both(d=>box(d*36-5,-141,10,133,stone));
      for(let i=0;i<4;i++){beams(-48,-142+i*32,96,26,shadow);bulbs(-33,-130+i*32,4,22,8,accent);}
      break;
    case 'stools':
      both(d=>{
        const x=37*d;legs(x,-56);ellipse(x,-61,35,17,body,ink);
        ellipse(x,-69,35,12,accent,ink);bar(x-17,-27,34,4,cream);
      });
      break;
    case 'tank':
      frame(49,121);ellipse(0,-118,49,13,body,ink);
      for(const y of [-92,-35])beams(-54,y,108,12,stone);
      port(0,-58,18);stroke([49,-103,71,-103,71,-24],rust,9);break;
    case 'taxi':case 'train':case 'bus':{
      const h=id==='taxi'?99:143,tint=id==='taxi'?gold:stone;
      both(d=>beams(d*43-11,-36,22,33,dark));
      beams(-61,-h,122,h-18,tint);windowGlass(-54,-h+11,108,h-68);
      beams(-66,-33,132,13,shadow);both(d=>disk(d*47,-44,10,cream));
      if(id==='taxi')for(let x=-27;x<28;x+=9)bar(x,-51,9,13,x%2?ink:white);
      else {bar(-61,-67,122,10,accent);grille(-31,-52,62,3);}
      break;
    }
    case 'tea':
      foot();disk(0,-54,38,body);ellipse(-38,-60,19,22,null,accent,7);
      shape([23,-61,57,-79,43,-43,26,-32],body);ellipse(0,-89,26,7,accent,ink);
      both(d=>can(d*55,-13,15,cream));break;
    case 'traffic':
      foot(43);beams(-6,-47,12,44,stone);beams(-29,-153,58,115,shadow);
      for(const [i,t] of [rust,gold,leaf].entries()){disk(0,-131+36*i,14,t);bar(-20,-150+36*i,40,5,ink);}
      break;
    case 'trash':
      both(d=>{
        const x=d*33;beams(x-26,-85,52,81,stone);
        for(let i=-2;i<=2;i++)bar(x+i*9,-75,4,58,shadow);
        beams(x-30,-96,60,14,body);box(x-10,-104,20,8,ink);
      });break;
    case 'trellis':
      both(d=>{
        const x=60*d;both(a=>box(x+a*9,-137,5,128,stone));
        for(let i=0;i<4;i++)both(a=>stroke([x-8,-8-i*30+(a>0?-30:0),x+10,-8-i*30+(a<0?-30:0)],body));
      });
      beams(-77,-150,154,22,stone);bulbs(-58,-128,5,29,10,lamp);break;
    case 'wave':
      for(let j=-1;j<=1;j++){
        const x=j*45,y=j?-94:-130;
        shape([x-32,-9,x-26,y+25,x-12,y,x+25,y-14,x+11,y+9,x+28,-10],j?body:accent,white);
        disk(x-24,y-6,5,lamp);
      }
      break;
    case 'wheel':
      legs(0,-60);circle(12,(a,b,i,t)=>shape([0,-81,a*62,b*62-81,62*Math.cos(t+TAU/12),62*Math.sin(t+TAU/12)-81],[body,lamp,accent,ice][i%4]));
      disk(0,-81,62,null,cream,4);disk(0,-81,13,gold);
      shape([-12,-156,12,-156,0,-125],white);break;
    case 'wheels':
      rim(-28,-70,46);rim(23,-51,47);break;
  }
}

// Repeat only the material texture. Larger inlays below are composed in
// world space and meet their own street intersections.
function field(c,pattern,[base,road,body,accent,lamp]){
  rect(c,2,-FOOT,1872,1134,base);
  const a=accent+'6b',b=body+'77',l=lamp+'70',d=ink+'65';
  const joins=(x,y,n=48)=>{
    for(let i=0;i<4;i++)line(c,[[x+i*n*.23,y],[x+i*n*.23,y+n-3]],i%2?a:l,i*2+1);
  };
  const diagonal=(x,y,size,color)=>{
    line(c,[[x-size,y],[x,y-size*.58],[x+size,y],[x,y+size*.58],[x-size,y]],color);
  };
  const fog=pattern==='pines'||pattern==='cloud'||pattern==='eddy';
  for(let j=0;j<20;j++)for(let i=0;i<31;i++){
    const x=i*64,y=j*64-52,z=(i*41+j*13)%31;
    if(fog){
      oval(c,x,y,76,27,z%3?body+'19':road+'54');
      rect(c,x+z,y+z,2+z%3,3,l);
    }else{
      rect(c,x,y,63,63,(i+j)%2?road+'30':body+'1d');
      rect(c,x+3,y+3,2,2,lamp+'55');
    }
    switch(pattern){
      case 'checker':if((i+j)%2)rect(c,x,y,64,64,b);break;
      case 'tile':floor(c,x+4,y+4,56,56,z%3?road:body+'80',d);rect(c,x+4,y+4,56,4,z%2?l:a);break;
      case 'peak':
        poly(c,[[x-9,y+52],[x+32,y+z],[x+73,y+52]],z%2?road+'80':b,null);
        break;
      case 'halftone':
        for(let n=0;n<16;n++)oval(c,x+16*(n%4),y+16*Math.floor(n/4),z*.2,z*.2,z%3?d:cream+'43');
        break;
      case 'cross':case 'stripe':
        rect(c,x,y,2,64,d);
        if(z%5===0)line(c,[[x,y],[x+z,y+27],[x+20,y+48],[x+64,y+61]],d,4);
        if(pattern==='stripe'&&i%3===0)rect(c,x,y,6,64,l);
        break;
      case 'planks':case 'film':case 'gilded':
        for(let k=0;k<4;k++){
          rect(c,x,y+16*k,64,2,d);
          rect(c,x+z,y+16*k+5,28,2,cream+'24');
        }
        break;
      case 'gears':case 'lens':case 'jungle':
        if(z%2)line(c,[[x,y+17],[x+19,y+17],[x+42,y+40],[x+64,y+40]],a,2);
        if(z%3===0)oval(c,x+19,y+17,5,5,base,a);break;
      case 'rail':case 'sleeper':
        for(let k=0;k<4;k++)rect(c,x+k*16,y+3,12,56,k%2?b:d);
        break;
      case 'spokes':diagonal(x,y,48,l);if(z%3===1)oval(c,x,y,12,12,b,a);break;
      case 'petals':case 'lantern':
        if(z%2)circle(5,(p,q)=>oval(c,x+8*p,y+8*q,7,5,z%3?b:a));
        break;
      case 'facets':
        poly(c,[[x,y],[x+32,y+32],[x,y+64]],b,null);
        poly(c,[[x+32,y+32],[x+64,y],[x+64,y+64]],d,null);break;
      case 'parquet':
        for(let k=0;k<4;k++){
          const h=y+16*k;
          line(c,[[x,h],[x+32,h+17],[x+64,h]],z%3?b:l,13);
          line(c,[[x,h-6],[x+32,h+11],[x+64,h-6]],cream+'77',2);
        }
        break;
      case 'rug':diagonal(x+32,y+32,31,a);diagonal(x+32,y+32,18,l);break;
      case 'reflection':line(c,[[x,y+61],[x+60,y],[x+60,y+58]],ice+'55',3);break;
      case 'barcode':if(i%3===1)joins(x,y,60);break;
      case 'pixel':if(z%4===0)rect(c,x+5,y+5,23,23,b);break;
    }
  }
  glow(c,820,610,563,body+'78');
  // Converging stage marks, reflected light and the distinct lower courts.
  switch(pattern){
    case 'tile':
      for(let x=130;x<1760;x+=195)line(c,[[x,421],[820+(x-820)*.7,606],[845,811]],a,12);
      break;
    case 'peak':
      for(const x of [165,454,824,1250,1670])poly(c,[[x-33,350],[x+33,350],[820,960]],lamp+'37',null);
      break;
    case 'halftone':case 'pixel':
      for(const sign of sides)for(const t of sides){
        const x=820+sign*435,y=665+t*169;
        line(c,[[x-127*sign,y],[x,y],[x,y-t*94]],pattern==='pixel'?accent:ink,11);
      }
      break;
    case 'cross':
      for(const x of [320,761,1457])for(let i=0;i<7;i++)rect(c,x+31*i,533,19,288,cream+'78');
      break;
    case 'cloud':case 'eddy':
      for(let j=0;j<20;j++){
        const pts=[];
        for(let i=0;i<100;i++)pts.push([20*i,602+j*7+Math.sin(i*.103+j*.04)*139]);
        line(c,pts,j%3?accent+'4c':l,4);
      }
      break;
    case 'gears':case 'spokes':
      for(const [x,y,r] of pattern==='gears'?[[295,643,175],[660,656,179],[945,686,94],[1364,664,297]]:[[419,674,252],[1282,674,344]]){
        circle(24,(p,q)=>line(c,[[x+23*p,y+15*q],[x+r*p,y+r*q*.67]],a,6));
        for(const k of [.13,.65,.90,1])oval(c,x,y,r*k,r*.67*k,null,k===1?l:d,10);
      }
      break;
    case 'gilded':case 'film':case 'facets':case 'parquet':
      for(let i=0;i<17;i++){
        const x=i*120;
        poly(c,[[827,404],[x,1118],[x+65,1118]],i%2?lamp+'47':accent+'3d',null);
      }
      break;
    case 'jungle':case 'pines':
      for(let i=0;i<69;i++){
        const x=i*401%1850,y=i*173%1120;
        line(c,[[x,y],[x+178,y+180]],d,5);
        for(let h=3;h<15;h+=3)for(const t of sides){
          poly(c,[[x+h*10,y+h*10],[x+h*10+t*40,y+h*10-t*34],[x+h*10+27,y+h*10+27]],i%3?d:a,null);
        }
      }
      break;
    case 'reflection':
      for(let j=0;j<7;j++)poly(c,[[250+j*180,411],[309+j*180,411],[144+j*180,861],[32+j*180,861]],ice+'64',null);
      break;
    case 'petals':
      circle(10,(x,y)=>oval(c,821+290*x,663+159*y,93,61,null,l,8));break;
  }
}
function streets(c,layout,pattern,colors){
  const [,road,body,accent,lamp]=colors;
  const roads=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  const grain=pattern==='pines',tracks=pattern==='rail'||pattern==='sleeper';
  const silk=['gilded','planks','checker','facets','rug'].includes(pattern);
  c.lineJoin='round';c.lineCap='round';
  for(const [extra,t] of [[22,'#11112277'],[14,ink],[6,grain?body:silk?gold:accent],[0,road]])
    for(const p of roads)line(c,p.points,t,p.width+extra);
  for(const p of roads)for(let i=1;i<p.points.length;i++){
    const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y),w=p.width/2;
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      if(tracks&&p.width>66){
        for(let j=12;j<len;j+=22)rect(c,j,-w+4,8,w*2-8,ink+'92');
        for(const t of sides)rect(c,0,t*17,len,5,cream+'9a');
      }
      for(let j=16;j<len;j+=34){
        for(const t of sides){
          const h=t*(w-6);
          if(grain){
            rect(c,j,h,12,9,cream+'ac');rect(c,j+9,h,3,3,body);
          }else if(pattern==='film')rect(c,j,h-4,14,8,cream);
          else if(pattern==='barcode'||pattern==='tile')rect(c,j,h-4,22,8,accent+'ae');
          else if(pattern==='petals'||pattern==='cloud'||pattern==='lantern')oval(c,j,h,4,4,lamp);
          else if(silk)poly(c,[[j-9,h],[j,h-4],[j+9,h],[j,h+4]],lamp,null);
          else rect(c,j,h-2,12,4,lamp+'94');
        }
        if(pattern==='peak'){
          const h=Math.round(j/34)%2?8:-8;
          oval(c,j,h,5,6,lamp+'c5');
          for(let k=-1;k<=1;k++)oval(c,j+7,h+k*5,2,2,lamp+'c5');
        }else if(pattern==='cross'||pattern==='stripe'||pattern==='pixel')rect(c,j,-2,18,4,cream+'b7');
        else if(pattern==='reflection'||pattern==='halftone'||pattern==='gears')rect(c,j,-w,2,2*w,ink+'53');
        else if(pattern==='cloud'||pattern==='eddy'||pattern==='jungle')oval(c,j,0,3,3,accent+'ac');
      }
    });
  }
}
const layers=new WeakMap();
function district(pattern,colors,brief,a,b,pins,paths,landmarks){
  const [base,,body,accent,lamp]=colors;
  const sprites={pass:'Verrou de la traversée. Deux mâts à feux de losange et traverse oblique au disque rouge. Après ouverture, retirer la barre et allumer deux flèches crème au sol.'};
  for(const p of landmarks)if(p.id!=='pass')sprites[p.id]=descriptions[p.id]+' Palette du quartier '+colors.join(', ')+'.';
  function plan(room){
    const road=paths[0].points;
    return {paths,landmarks,flow:run(...STREET_ROUTES[room.universe].slice(3),...pins),
      sites:[site('A',...road[0],...a),site('B',...road.at(-1),...b)]};
  }
  function ground(c,room,layout){
    drawBiomeGround(c,room,layout);
    c.save();c.translate(0,FOOT);c.beginPath();c.rect(2,-FOOT,1872,1134);c.clip();
    field(c,pattern,colors);streets(c,layout,pattern,colors);
    c.restore();
  }
  function paint(c,b){
    c.save();
    c.scale(b.w/160,b.id==='pass'?1:Math.min(1.34,b.h/112));
    drawPiece(c,b.id,b.opened,colors);
    c.restore();
  }
  function prop(c,room,b,time,{player}={}){
    const y=b.y+b.h/2;
    c.save();c.translate(b.x,y+FOOT);
    if(player&&player.y<y&&player.y>y-238&&Math.abs(player.x-b.x)<=b.w/2+12)c.globalAlpha*=.38;
    if(player&&c.canvas?.ownerDocument){
      let cached=layers.get(c);
      if(cached?.world!==room.universe){cached={world:room.universe,pieces:new Map()};layers.set(c,cached);}
      const key=b.id+(b.opened?'-open':'');
      const cx=Math.ceil(b.w*.56)+5;
      let tile=cached.pieces.get(key);
      if(!tile){
        tile=c.canvas.ownerDocument.createElement('canvas');
        tile.width=2*cx;tile.height=297;
        const brush=tile.getContext('2d');brush.translate(cx,263);paint(brush,b);
        cached.pieces.set(key,tile);
      }
      c.drawImage(tile,-cx,-263);
    }else paint(c,b);
    c.restore();
  }
  function air(c,room,layout,time,{reducedMotion=false}={}){
    const t=reducedMotion?0:time;
    const darkMist=pattern==='pines'||pattern==='sleeper'||pattern==='film';
    const floating=pattern==='cloud'||pattern==='eddy';
    c.save();
    for(let i=0;i<44;i++){
      const x=65+193*i%1722+Math.cos(t+i)*21;
      const y=55+(i*311+t*(14+i%5*7))%963;
      if(darkMist&&i<13)oval(c,x,y,124,39,cream+'0c');
      else if(floating)oval(c,x,1078-y,4+i%6,4+i%6,base+'22',lamp+'87');
      else if(pattern==='rail'||pattern==='pixel')line(c,[[x,y],[x-8,y+19]],accent+'67');
      else if(pattern==='planks'||pattern==='jungle')oval(c,x,y,7,3,i%2?accent+'94':body+'90');
      else rect(c,x,y,2+i%4,2+i%3,lamp+'91');
    }
    c.restore();
  }
  return {sprites,brief,plan,ground,prop,air};
}
const piece=(id,x,y,w,h)=>block(id,h>=130?'tower':h>100?'kiosk':'plinth',x,y,w,h);

const descriptions={
  buzzer: "Pupitre du grand décompte. Gros dôme émaillé sur une base en trapèze munie de quatre boutons et de trois cadrans de score.",
  ridge: "Mur de la crête. Écran découpé en trois pointes enneigées entre des tours de haut-parleurs, avec une pleine lune orange.",
  iris: "Diaphragme du cyclorama. Grande lentille sur rails devant une mire striée de blanc, avec huit pales de métal rouge.",
  span: "Pont de Manhattan. Deux piles ajourées en brique, suspentes verticales et tablier d’asphalte marqué de bandes jaunes.",
  wardrobe: "Portant des costumes. Trois costumes colorés sur cintres dans un portique de bois à roulettes et fronton à rideaux.",
  rocket: "Lanceur du repaire. Tourelle en forme de fusée à hublot rond, deux ailerons triangulaires et échelle d’accès.",
  moon: "Balcon au croissant. Garde-corps à barreaux clairs devant deux volets étoilés ouverts sur un grand croissant de lune.",
  subway: "Entrée du souterrain. Auvent de station lumineux sur piédroits émaillés, marches fuyantes et rampes inclinées de part et d’autre.",
  bike: "Bicyclette rouge. Deux roues à rayons et fin cadre triangulé rouge dans une vitrine de garage à store cannelé.",
  board: "Tableau des humeurs. Cinq disques de couleur sur une grande ardoise vert sombre à auget de bois et morceaux de craie.",
  store: "Épicerie de Paradise. Auvent rayé à festons devant deux vitrines et un petit seuil creusé dans une façade sable.",
  triptych: "Triptyque de Mephisto. Miroir central en ogive, volets de cristal plus petits et châssis or piqueté de cabochons rouges.",
  boxes: "Trois loges des héritiers. Trois alcôves en plein cintre au-dessus de balcons saillants, avec garde-corps et courtines contrastées.",
  lancet: "Verrière du bal. Trois lancettes de verre bleu et or dans un arc en pierre brune à rosace centrale.",
  stage: "Rideau du domaine. Larges pans de velours rouge à plis pincés et lambrequin festonné sur cinq marches illuminées.",
  parlor: "Banquette et porte du salon. Porte vitrée turquoise et grand canapé rembourré aux coussins dépareillés sur un tapis à franges.",
  pavilion: "Baie du parvis. Pavillon clair à toit en saillie et vitrage bleuté. Refléter la crête des collines dans la façade.",
  cans: "Pyramide de conserves. Cinq niveaux de boîtes cylindriques à double sertissage, gorges rouges et étiquettes à disques crème.",
  stoop: "Perron de Cindy. Deux fenêtres éclairées, porte sombre, colonnes et fronton triangulaire derrière une guirlande de fête.",
  canopy: "Canopée des écrans. Moniteurs verts décalés sur une charpente arborescente en acier, longues lianes de câbles et losange central.",
  projector: "Projecteur du grenier. Deux grandes bobines à cinq trous reliées au moteur brun sur trépied, objectif clair dirigé à droite.",
  surveillance: "Tour des visiophones. Trois caissons de visée à objectifs cerclés de cyan sur pylône nervuré, socle à rayures obliques orange.",
  bath: "Bains abandonnés. Deux cabines à carreaux pâles et seuil noirci sous un pignon cassé, canalisations rouillées sur le côté.",
  tunnel: "Entrée du tunnel. Arche maçonnée à claveaux apparents au-dessus de deux rails, flanquée de deux feux de signalisation.",
  shell: "Conque de lumière. Valve de nacre ouverte en éventail sur une grosse perle ronde, lèvre de corail et doubles filets d’écume.",
  album: "Pochette de studio. Pochette cartonnée à deux pans avec vinyle dépassant du côté droit.",
  amp: "Ampli à lampes. Cabinet sombre à grille horizontale, boutons de gain et trois voyants ronds.",
  bed: "Lit de bois. Haute tête en bois et couverture rayée sur un matelas aux bords arrondis.",
  bell: "Cloche du soir. Cloche suspendue sous un linteau sombre, jupe en laiton évasée à battant rond.",
  bench: "Banc à lattes. Assise et dossier à lames vernies sur deux pieds obliques en fonte.",
  book: "Carnet ouvert. Deux pages de papier crème relevées au centre, traits d’encre et signet de tissu.",
  booth: "Aubette de rue. Petite cabine avec vitre à croisillons, soubassement rainuré et casquette de toit.",
  bulb: "Ampoule témoin. Globe de verre à filament brisé et col vissé sur une embase de métal lourd.",
  bus: "Car à l’arrêt. Car urbain à pare-brise en bandeau, deux pneus et pare-chocs renforcé.",
  camera: "Caméra sur pied. Appareil à grand objectif et viseur décentré, soutenu par un trépied déployé.",
  cart: "Chariot métallique. Panier trapézoïdal en treillis, poignée colorée sur le côté gauche et petites roues.",
  case: "Caisse de tournée. Malle d’équipement à coins métalliques avec poignée rabattue et deux sangles.",
  chair: "Fauteuil à oreilles. Dossier haut capitonné et deux accoudoirs arrondis, pieds de bois foncé.",
  clock: "Pendule de palier. Cadran clair à douze traits et aiguilles noires sur un coffre à base moulurée.",
  cloud: "Nuage de poussière d’or. Amas de trois bouffées claires et volutes bleues avec pluie de petites étoiles.",
  coils: "Bobines jumelles. Deux montants annelés de métal terminés par des sphères reliées par un zigzag lumineux.",
  cones: "Plots de déviation. Trois cônes de tailles différentes à bandeau clair et pieds carrés.",
  crate: "Palettes de fret. Trois caisses à renforts diagonaux en lattes sur deux semelles de bois.",
  crystal: "Faisceau de prismes. Trois prismes facettés de hauteurs différentes, reflets blancs sur les pointes.",
  dish: "Parabole de réception. Vasque elliptique inclinée vers le ciel, bras focal et tête ronde sur socle biseauté.",
  drill: "Perceuse sur établi. Colonne verticale boulonnée, moteur horizontal et mandrin surplombant un plateau percé.",
  drum: "Tambour à cordes. Gros cylindre à peau claire, deux cercles de bois et laçage en zigzag.",
  drums: "Batterie de scène. Grosse caisse à deux cercles entre deux petits toms et cymbales de cuivre.",
  easel: "Chevalet de classe. Tripode en bois, grande feuille à figures de couleur et réglette au bord inférieur.",
  fan: "Éventail de corail. Lamelles en éventail nervurées de lumière avec attache ronde en nacre.",
  feather: "Éventail de plumes. Trois grandes plumes élancées à nervure claire dans un vase à col étroit.",
  fence: "Palissade de rue. Sept planches à pointes inégales contre deux traverses clouées.",
  flag: "Fanion de piste. Longue hampe à pointe sphérique et gonfalon fendu flottant vers la droite.",
  flower: "Jardinière fleurie. Trois fleurs à pétales ronds et feuilles lancéolées au-dessus d’un bac en terre.",
  fridge: "Vitrine réfrigérée. Armoire froide à deux battants vitrés et trois étages de bouteilles à bouchons.",
  fruit: "Étal de primeurs. Deux rangées de fruits disposés en quinconce dans un cageot à claire-voie.",
  gear: "Engrenage de rappel. Roue dentée de douze dents avec axe évidé sur deux jambes de force.",
  gram: "Gramophone à pavillon. Grand pavillon à col étroit au-dessus d’une platine à manivelle en bois verni.",
  grate: "Grille de trottoir. Plaque trapézoïdale de fonte à fines ouvertures parallèles et cadre à rivets.",
  grille: "Bouche d’aération. Grand caisson vertical à persiennes métalliques avec angles de fixation.",
  horn: "Cor de fosse. Cor tuyauté en spirale, large embouchure ouvragée et pied bifide.",
  hydrant: "Borne d’incendie. Colonne de fonte à sommet rond, deux buses opposées et écrou central.",
  keys: "Clavier des scores. Grand clavier incliné à touches contrastées, languettes de couleur et fentes de réglage.",
  lamp: "Réverbère de quartier. Fût à moulures, lanterne de verre à meneau central et coiffe pyramidale.",
  lens: "Objectif de rechange. Grosse lentille cyan à anneaux de mise au point posée sur une fourche en acier.",
  loop: "Anneau de marée. Deux anneaux emboîtés sur socle ovale, perles étincelantes autour de la couronne.",
  mail: "Boîte aux lettres. Petit coffre postal arrondi sur poteau et drapeau relevé sur le côté droit.",
  mask: "Masque de scène. Loup de bal pointu à deux découpes ovales, gemme centrale et manche fin.",
  mic: "Micro sur pied. Capsule ovale en métal rainuré dans une lyre verticale sur pied en trépied.",
  mirror: "Glace de loge. Ovale de verre à reflets obliques dans un châssis aux ampoules de loge.",
  news: "Présentoir à journaux. Borne à casier incliné avec deux feuilles repliées et fente de distribution.",
  orb: "Globe irisé. Grande sphère transparente bordée de reflets lumineux dans une coupelle cintrée.",
  organ: "Grand orgue de scène. Sept tuyaux en gradins, lèvres d’ombre et clavier à deux registres.",
  page: "Page blanche. Papier ivoire épinglé à un tronc brut, un angle plié en triangle.",
  pearl: "Grappe de perles. Six perles aux reflets lactés regroupées sur une coupelle à bords relevés.",
  pencils: "Grand pot de craies. Cinq bâtons de craie géants de couleurs variées dans un pot cylindrique.",
  phone: "Téléphone à cadran. Combiné à larges écouteurs reposant sur un socle oblique à cadran perforé.",
  piano: "Piano droit. Caisse en bois à deux panneaux, clavier contrasté en saillie et pédales en laiton.",
  pillars: "Colonnes de théâtre. Trois colonnes cannelées à chapiteaux et socles superposés.",
  pillow: "Coussins empilés. Trois coussins décalés aux coutures claires et coins en pointe.",
  pines: "Bosquet de pins. Trois fûts grêles à couronnes étagées d’aiguilles, le plus haut au centre.",
  pipes: "Conduites coudées. Trois tubes à hauteurs décalées, coudes renforcés et jointures de cuivre.",
  podium: "Pupitre fluorescent. Coffre à joues inclinées, voyant ovale et trois touches sur le rebord.",
  pumpkin: "Citrouilles du perron. Trois courges nervurées à courtes queues vertes sur une planche de seuil.",
  radio: "Poste de régie. Boîtier portatif à antennes obliques et deux haut-parleurs autour d’un vumètre.",
  record: "Disque sur socle. Disque rainuré à étiquette de couleur et axe clair sur un chevalet.",
  reels: "Bobines de film. Deux disques métalliques évidés reliés par une bande de film déroulée.",
  register: "Caisse enregistreuse. Petit tiroir à monnaie, rangées de touches et afficheur montant sur la droite.",
  ring: "Couronne d’écume. Diadème à pointes et bulles lumineuses sur une double lèvre de nacre.",
  rocks: "Blocs de grès. Trois blocs anguleux à deux plans d’ombre et arêtes pâles.",
  rose: "Bouquet des loges. Cinq roses de scène en spirale avec tiges nouées d’un ruban clair.",
  safe: "Coffre à volant. Coffre en acier riveté à porte épaisse, poignée latérale et volant à six rayons.",
  screen: "Moniteur de scène. Écran à bords biseautés et grille de pixels formant un signal en escalier.",
  seat: "Rangée de sièges. Trois fauteuils escamotables de velours sur une traverse commune avec accoudoirs.",
  shelf: "Étagère de réserve. Trois étagères en métal portant des lots de cartons à languettes contrastées.",
  sign: "Mât des directions. Deux flèches émaillées pointant en sens opposé sur un mât de bois.",
  speaker: "Pile d’enceintes. Deux baffles rectangulaires décalés avec cônes cerclés de métal et évents.",
  spot: "Projecteur de scène. Grand réflecteur circulaire orientable dans une fourche avec socle incliné.",
  stack: "Colonne de lumières. Quatre modules lumineux à quatre cellules chacun montés sur deux rails.",
  stairs: "Marches du quai. Six marches évasées marquées de liserés clairs entre deux mains courantes.",
  stand: "Pupitre à partitions. Tablette sur pied avec deux feuilles de partition vierges et pince centrale.",
  star: "Étoile suspendue. Étoile à cinq branches dans un arc ajouré ponctué de perles.",
  stone: "Borne de pierre. Monolithe court à arête brisée et lichen pâle sur un socle de pierre.",
  stools: "Tabourets hauts. Deux assises rondes rembourrées sur pieds de bois et traverses en métal.",
  switch: "Console à leviers. Panneau de commande incliné avec trois manettes à boule sur glissières.",
  tank: "Cuve des bains. Cuve cylindrique à deux ceintures de métal, trappe circulaire et conduite latérale.",
  taxi: "Taxi vide. Berline jaune de face avec pare-brise bleu sombre et damier sur la calandre.",
  tea: "Service à thé. Théière ventrue à anse circulaire et deux petites tasses sur un plateau.",
  ticket: "Distributeur de billets. Grande borne à écran supérieur, clavier de six touches et fente à ticket.",
  timer: "Horloge de jeu. Chronomètre à poussoir épais avec index contrastés et trotteuse oblique.",
  toolbox: "Boîte à outils. Coffre à poignée rectangulaire, fermoirs de métal et clé plate visible sur le côté.",
  toy: "Cubes de jeu. Trois cubes empilés portant un rond, un losange et une étoile.",
  traffic: "Feu de carrefour. Boîtier à trois feux colorés à visière sur tige centrale et piètement lourd.",
  train: "Rame du quai. Voiture de métro au nez plat, deux vitres bleues et projecteurs bas, bande latérale.",
  trash: "Poubelles de rue. Deux poubelles métalliques nervurées avec couvercles à poignée.",
  trees: "Groupe de pins parasols. Trois troncs bruns portant des houppiers étalés en aplats vert olive.",
  trellis: "Portique de scène. Deux poutres en croix reliées par une herse haute à cinq petits projecteurs.",
  trunk: "Malle renforcée. Coffre en cuir à couvercle bombé, ferrures de protection et verrou central.",
  tv: "Téléviseur à tube. Écran bombé à bandes verticales dans un cadre de bois à deux antennes.",
  wave: "Lame de nacre. Trois vagues pointues à arêtes blanches avec petites gouttes autour de la crête.",
  wheel: "Roue de loterie. Douze secteurs colorés rayonnent sous une aiguille fixe au sommet de la roue.",
  wheels: "Roues de rechange. Deux grandes roues à rayons décalées avec jantes de métal et moyeux clairs.",
};
export default {
  "Little Big": district(
    "tile", ["#20143e","#572653","#db2765","#44eec9","#fde379"],
    "Le plateau de jeu réunit les pupitres en éventail autour de la grande minuterie. Quadrille le sol de carreaux framboise et pétrole. Raccorde les boutons turquoise par trois pistes crénelées qui descendent des gradins.",
    ["venelle des scores","Score lane"], ["finale électrique","Electric final"],
    [[366,119],[523,119],[675,271],[1085,117],[1395,237]],
    [
      path('podiums',72,[86,217],[268,217],[366,119],[523,119],[675,271],[931,271],[1085,117],[1275,117],[1395,237],[1740,237]),
      path('front',80,[86,529],[342,529],[522,709],[705,709],[813,817],[935,817],[1157,595],[1360,595],[1518,753],[1740,753]),
      path('loop',66,[86,850],[440,850],[625,665],[1078,665],[1242,829],[1518,829],[1740,607]),
      path('cut',64,[1065,137],[1065,427],[1065,687]),
      path('west',59,[378,119],[378,427],[378,565]),
      path('east',61,[1360,202],[1360,427],[1360,595]),
      path('rim',65,[86,217],[86,529],[86,1040],[1740,1040],[1740,812],[1740,237]),
      path('return',68,[835,817],[820,760],[820,1040]),
      path('spur',54,[378,850],[332,879],[332,1040]),
      path('link',49,[86,680],[1740,680]),
    ],
    [
      piece('buzzer',815,431,265,172),
      piece('keys',548,419,161,130),
      piece('wheel',1512,414,186,149),
      piece('bulb',317,50,95,70),
      piece('case',1393,70,127,74),
      piece('screen',1091,51,93,71),
      piece('stack',212,417,142,111),
      piece('podium',1221,425,113,105),
      piece('speaker',444,952,145,96),
      piece('stools',1276,929,171,126),
      piece('timer',702,927,142,110),
      block('pass','gate',1065,427,94,42)
    ]
  ),
  "Man with a Mission": district(
    "peak", ["#182133","#394861","#b54b3c","#cbdced","#ffa73c"],
    "Sous le mur vidéo aux pics de neige, trois routes forment les dents d’une crête. Les faisceaux de couleur ambre balaient la résille froide des ponts d’acier. De larges traces à quatre marques jalonnent les montées.",
    ["pied de la crête","Foot of the ridge"], ["secteur des amplis","Amp yard"],
    [[437,285],[563,127],[901,77],[1260,151],[1510,293]],
    [
      path('summit',82,[89,356],[231,178],[437,285],[563,127],[774,219],[901,77],[1116,239],[1260,151],[1510,293],[1664,135],[1740,177]),
      path('front',90,[89,709],[353,549],[624,691],[859,537],[1040,712],[1300,549],[1518,715],[1740,550]),
      path('loop',76,[89,840],[353,697],[542,843],[799,705],[1000,791],[1214,664],[1450,824],[1740,707]),
      path('cut',64,[635,158],[635,418],[635,684]),
      path('west',59,[353,241],[353,418],[353,549]),
      path('east',61,[1411,237],[1411,418],[1411,634]),
      path('rim',65,[89,356],[89,709],[89,1040],[1740,1040],[1740,812],[1740,177]),
      path('return',68,[820,563],[820,760],[820,1040]),
      path('spur',54,[1411,798],[1463,858],[1463,1040]),
      path('link',49,[620,152],[805,184],[1190,194]),
    ],
    [
      piece('ridge',871,431,271,139),
      piece('speaker',233,425,173,140),
      piece('dish',1153,414,186,149),
      piece('trellis',317,80,113,83),
      piece('case',1387,76,127,74),
      piece('spot',1121,111,103,79),
      piece('drums',476,433,124,117),
      piece('seat',1607,437,144,135),
      piece('mic',354,934,173,114),
      piece('radio',1276,929,171,126),
      piece('flag',1555,915,119,92),
      block('pass','gate',635,418,94,42)
    ]
  ),
  "Marilyn Manson": district(
    "halftone", ["#3f546c","#778499","#bbd3dc","#ff626f","#fffdca"],
    "L’iris rouge de la grande caméra fait face à un cyclorama blanc bleuté. Des repères de cadrage noirs ponctuent les rails de travelling. Distingue la peau métallique des postes de contrôle de l’émail des cabines.",
    ["banc de visionnage","Screening bench"], ["poste du cadre","Framing station"],
    [[292,149],[658,253],[973,154],[1305,154],[1545,277]],
    [
      path('camera',70,[113,311],[292,311],[292,149],[658,149],[658,253],[973,253],[973,154],[1305,154],[1305,277],[1545,277],[1545,181],[1740,181]),
      path('front',78,[113,558],[702,558],[702,771],[1050,771],[1050,562],[1740,562]),
      path('loop',64,[113,787],[490,787],[490,677],[678,677],[864,553],[1151,553],[1151,787],[1740,787]),
      path('cut',64,[1021,154],[1021,421],[1021,771]),
      path('west',59,[298,149],[298,421],[298,558]),
      path('east',61,[1513,277],[1513,421],[1513,562]),
      path('rim',65,[113,311],[113,558],[113,1040],[1740,1040],[1740,812],[1740,181]),
      path('return',68,[807,771],[820,760],[820,1040]),
      path('spur',54,[298,787],[252,879],[252,1040]),
      path('link',49,[625,558],[820,760],[1005,771]),
    ],
    [
      piece('iris',797,431,249,162),
      piece('tv',532,419,173,140),
      piece('camera',1629,414,156,125),
      piece('album',317,74,113,83),
      piece('case',1387,76,127,74),
      piece('spot',936,77,131,92),
      piece('switch',206,417,119,93),
      piece('seat',1209,425,135,125),
      piece('radio',372,946,161,106),
      piece('screen',1276,929,171,126),
      piece('reels',702,927,142,110),
      block('pass','gate',1021,421,94,42)
    ]
  ),
  "Marvel Zombies — MCU Animation": district(
    "cross", ["#312e37","#555053","#89745b","#f9bb45","#e9eddb"],
    "Deux piles d’acier rouillé encadrent la travée suspendue de Manhattan. L’asphalte se fend autour des marquages ivoire aux rives disloquées. Deux files de véhicules vides obligent à remonter vers les câbles ocre.",
    ["rue des files","Queue street"], ["sortie du tablier","Deck exit"],
    [[293,182],[620,240],[884,240],[1102,155],[1478,233]],
    [
      path('bridge',92,[98,275],[293,182],[543,182],[620,240],[884,240],[1102,155],[1393,155],[1478,233],[1740,233]),
      path('front',100,[98,620],[445,532],[912,532],[912,612],[1206,612],[1449,554],[1740,554]),
      path('loop',86,[98,817],[425,731],[922,731],[922,784],[1210,784],[1432,720],[1740,720]),
      path('cut',64,[628,240],[628,417],[628,532]),
      path('west',59,[443,182],[443,417],[443,533]),
      path('east',61,[1336,155],[1336,417],[1336,581]),
      path('rim',65,[98,275],[98,620],[98,1040],[1740,1040],[1740,812],[1740,233]),
      path('return',68,[835,532],[820,760],[820,1040]),
      path('spur',54,[1336,748],[1388,858],[1388,1040]),
      path('link',49,[443,417],[443,533],[820,760],[1336,748]),
    ],
    [
      piece('span',863,431,273,138),
      piece('taxi',311,419,173,140),
      piece('bus',1135,414,173,139),
      piece('fence',317,80,113,83),
      piece('crate',1387,76,127,74),
      piece('cones',936,101,131,92),
      piece('hydrant',458,658,84,79),
      piece('booth',1607,437,144,135),
      piece('traffic',354,934,173,114),
      piece('grate',1264,935,171,126),
      piece('news',1489,909,142,110),
      block('pass','gate',628,417,94,42)
    ]
  ),
  "Meet the Feebles": district(
    "planks", ["#351634","#703650","#af3f4b","#e996cf","#fdd66e"],
    "La costumerie déborde sur un plateau en pin teinté. Les cordes au sol croisent les ombres des cintres au-dessus des costumes. Brode un galon doré sur les velours bordeaux, avec un contre-jour rose sur les plumes.",
    ["vestiaire des plumes","Feather room"], ["escalier des cintres","Fly loft stairs"],
    [[288,106],[741,282],[866,282],[1044,119],[1518,259]],
    [
      path('rigging',63,[114,256],[288,106],[516,106],[741,282],[866,282],[1044,119],[1330,119],[1518,259],[1740,132]),
      path('front',71,[114,567],[489,805],[687,788],[835,569],[960,569],[1111,796],[1369,796],[1740,568]),
      path('loop',57,[114,804],[495,587],[687,587],[854,795],[1054,588],[1384,588],[1740,804]),
      path('cut',64,[1087,119],[1087,436],[1087,760]),
      path('west',59,[303,106],[303,436],[303,687]),
      path('east',61,[1437,199],[1437,436],[1437,754]),
      path('rim',65,[114,256],[114,567],[114,1040],[1740,1040],[1740,812],[1740,132]),
      path('return',68,[820,591],[820,760],[820,1040]),
      path('spur',54,[303,696],[257,879],[257,1040]),
      path('link',49,[114,680],[1740,680]),
    ],
    [
      piece('wardrobe',827,443,321,166),
      piece('piano',535,419,161,130),
      piece('trunk',1589,414,186,149),
      piece('feather',317,44,81,60),
      piece('spot',1387,52,127,74),
      piece('mirror',1091,51,93,71),
      piece('case',212,417,119,93),
      piece('seat',1251,461,126,116),
      piece('camera',372,946,161,106),
      piece('stools',1276,929,171,126),
      piece('mic',702,927,142,110),
      block('pass','gate',1087,436,94,42)
    ]
  ),
  "Minions": district(
    "gears", ["#342436","#7d4037","#bb3447","#ffd02d","#c7f4e3"],
    "Le repaire de Scarlet possède un monte-charge cylindrique à ogive peinte. Les quatre pignons peints sur le parquet de métal tracent une transmission jaune vif entre la porte du coffre et la perceuse de table.",
    ["palier du coffre","Vault landing"], ["rampe des outils","Tool ramp"],
    [[414,240],[670,240],[818,92],[1203,239],[1522,128]],
    [
      path('gadgets',78,[87,142],[316,142],[414,240],[670,240],[818,92],[1056,92],[1203,239],[1411,239],[1522,128],[1740,128]),
      path('front',86,[87,581],[424,581],[550,707],[735,707],[878,564],[1252,564],[1462,774],[1740,774]),
      path('loop',72,[87,790],[304,790],[510,584],[742,584],[944,786],[1204,786],[1401,589],[1740,589]),
      path('cut',64,[598,240],[598,432],[598,707]),
      path('west',59,[319,145],[319,432],[319,581]),
      path('east',61,[1252,239],[1252,432],[1252,564]),
      path('rim',65,[87,142],[87,581],[87,1040],[1740,1040],[1740,812],[1740,128]),
      path('return',68,[807,635],[820,760],[820,1040]),
      path('spur',54,[1252,738],[1304,858],[1304,1040]),
      path('link',49,[620,240],[805,105],[1190,226]),
    ],
    [
      piece('rocket',859,443,309,169),
      piece('safe',199,419,161,130),
      piece('drill',1133,414,134,107),
      piece('gear',317,68,113,83),
      piece('toolbox',1387,76,127,74),
      piece('switch',1175,69,93,71),
      piece('coils',440,433,124,117),
      piece('crate',1607,437,144,135),
      piece('bulb',354,934,173,114),
      piece('pipes',1192,941,159,117),
      piece('stools',1435,927,142,110),
      block('pass','gate',598,432,94,42)
    ]
  ),
  "Nicolas et Pimprenelle": district(
    "cloud", ["#27234a","#554975","#8a87bd","#fbe7b4","#83e2fa"],
    "Au rebord du grand balcon azur, découpe la lune dans un ciel indigo. Les sentiers forment des guirlandes dorées qui se croisent parmi les bancs de nuages. Le sable clair se disperse sur les lattes violettes.",
    ["palier des songes","Dream landing"], ["pas du soir","Dusk crossing"],
    [[491,102],[658,143],[985,288],[1289,112],[1506,126]],
    [
      path('balcony',77,[111,283],[245,160],[491,102],[658,143],[792,247],[985,288],[1158,225],[1289,112],[1506,126],[1648,200],[1740,328]),
      path('front',85,[111,638],[255,575],[473,539],[692,569],[872,673],[1025,753],[1226,781],[1416,761],[1602,685],[1740,558]),
      path('loop',71,[111,764],[370,801],[558,752],[818,611],[1006,574],[1317,599],[1487,669],[1740,825]),
      path('cut',64,[1037,269],[1037,423],[1037,755]),
      path('west',59,[399,124],[399,423],[399,551]),
      path('east',61,[1317,114],[1317,423],[1317,771]),
      path('rim',65,[111,283],[111,638],[111,1040],[1740,1040],[1740,812],[1740,328]),
      path('return',68,[835,652],[820,760],[820,1040]),
      path('spur',54,[399,793],[353,879],[353,1040]),
      path('link',49,[625,560],[820,760],[1005,743]),
    ],
    [
      piece('moon',808,431,266,162),
      piece('cloud',552,419,145,118),
      piece('bell',1469,414,186,149),
      piece('book',311,56,105,77),
      piece('star',1393,52,107,62),
      piece('pillow',936,101,131,92),
      piece('bed',212,417,142,111),
      piece('seat',1209,425,135,125),
      piece('drum',246,934,145,96),
      piece('toy',1276,929,171,126),
      piece('gram',702,927,142,110),
      block('pass','gate',1037,423,94,42)
    ]
  ),
  "Onechanbara": district(
    "rail", ["#101930","#2c3650","#535b70","#ff3975","#48edee"],
    "Les deux passerelles de Shinjuku se resserrent au niveau du souterrain. Les bandes tactiles roses bordent l’escalier, les rails froids plongent sous une arche turquoise. Reflète en touches courtes les lanternes sur le bitume.",
    ["quais de nuit","Night platforms"], ["sortie des lanternes","Lantern exit"],
    [[326,103],[666,240],[929,240],[1079,90],[1567,297]],
    [
      path('shinjuku',87,[107,103],[326,103],[463,240],[666,240],[929,240],[1079,90],[1360,90],[1567,297],[1740,297]),
      path('front',95,[107,580],[735,580],[877,722],[1277,722],[1446,553],[1740,553]),
      path('loop',81,[107,767],[389,767],[515,641],[692,641],[835,784],[1332,784],[1484,632],[1740,632]),
      path('cut',64,[638,240],[638,427],[638,580]),
      path('west',59,[366,143],[366,427],[366,580]),
      path('east',61,[1340,90],[1340,427],[1340,659]),
      path('rim',65,[107,103],[107,580],[107,1040],[1740,1040],[1740,812],[1740,297]),
      path('return',68,[820,665],[820,760],[820,1040]),
      path('spur',54,[1340,776],[1392,858],[1392,1040]),
      path('link',49,[366,427],[366,580],[820,760],[1340,776]),
    ],
    [
      piece('subway',907,437,335,159),
      piece('train',234,419,173,140),
      piece('sign',1192,414,134,107),
      piece('pipes',317,44,71,52),
      piece('grille',1447,40,91,53),
      piece('ticket',912,89,122,86),
      piece('cones',476,433,124,117),
      piece('booth',1607,437,144,135),
      piece('bench',354,934,173,114),
      piece('stairs',1264,935,171,126),
      piece('lamp',1489,909,132,102),
      block('pass','gate',638,427,94,42)
    ]
  ),
  "Pee-wee": district(
    "spokes", ["#6c4647","#c98f69","#d94942","#5bdee8","#ffeb74"],
    "L’atelier du vélo rouge est au centre de deux boucles en forme de roues reliées par un axe. Entoure les tapis jaune citron de rayons turquoise et d’une jante d’ombre. Multiplie les pièces mécaniques surdimensionnées.",
    ["roue des jeux","Play wheel"], ["atelier du guidon","Handlebar shed"],
    [[558,174],[738,112],[917,176],[1182,233],[1610,159]],
    [
      path('bike',79,[124,154],[410,285],[558,174],[738,112],[917,176],[1055,278],[1182,233],[1452,100],[1610,159],[1740,291]),
      path('front',87,[124,679],[273,547],[557,547],[722,674],[573,804],[280,804],[124,679]),
      path('loop',73,[124,679],[866,679],[1140,553],[1523,553],[1740,679],[1523,805],[1140,805],[866,679],[738,557],[557,547]),
      path('cut',64,[1050,274],[1050,427],[1050,677]),
      path('west',59,[285,228],[285,427],[285,547]),
      path('east',61,[1480,110],[1480,427],[1480,677]),
      path('rim',65,[124,154],[124,679],[124,1040],[1740,1040],[1740,812],[1740,291]),
      path('return',68,[807,677],[820,760],[820,1040]),
      path('spur',54,[285,679],[239,879],[239,1040]),
      path('link',49,[124,680],[1740,680]),
    ],
    [
      piece('bike',798,431,309,167),
      piece('toolbox',511,419,161,130),
      piece('gram',1614,414,186,149),
      piece('flag',317,80,113,83),
      piece('bulb',1351,46,107,62),
      piece('chair',1091,129,111,85),
      piece('toy',206,417,89,70),
      piece('stools',1215,425,126,116),
      piece('timer',366,934,173,114),
      piece('mail',1276,929,171,126),
      piece('wheels',702,927,142,110),
      block('pass','gate',1050,427,94,42)
    ]
  ),
  "Peepoodo — Safe Educational Adaptation": district(
    "petals", ["#356353","#619067","#e29562","#fce18b","#8ef2d4"],
    "Au tableau, aligne cinq disques d’humeur sans mots. Au sol de liège, les boucles de la cour se referment comme deux pétales. Chaque groupe de fournitures s’appuie sur une touche de craie de couleur différente.",
    ["coin des couleurs","Colour corner"], ["cour des jeux","Play yard"],
    [[375,125],[610,112],[828,147],[1214,275],[1515,101]],
    [
      path('school',82,[105,298],[216,173],[375,125],[610,112],[828,147],[977,251],[1214,275],[1414,202],[1515,101],[1740,187]),
      path('front',90,[105,641],[306,554],[679,554],[821,662],[730,770],[583,816],[304,780],[105,641]),
      path('loop',76,[1740,643],[1431,548],[1063,548],[821,662],[1023,812],[1457,812],[1740,643]),
      path('cut',64,[590,113],[590,414],[590,554]),
      path('west',59,[317,143],[317,414],[317,554]),
      path('east',61,[1295,245],[1295,414],[1295,677]),
      path('rim',65,[105,298],[105,641],[105,1040],[1740,1040],[1740,812],[1740,187]),
      path('return',68,[835,677],[820,760],[820,1040]),
      path('spur',54,[1295,548],[1347,858],[1347,1040]),
      path('link',49,[620,114],[805,143],[1190,273]),
    ],
    [
      piece('board',832,437,288,160),
      piece('pencils',209,419,145,118),
      piece('book',1117,414,173,139),
      piece('seat',299,56,105,77),
      piece('bulb',1381,70,127,74),
      piece('toy',1091,129,111,85),
      piece('flower',434,433,112,106),
      piece('stools',1607,437,144,135),
      piece('easel',354,934,173,114),
      piece('wheel',1234,929,159,117),
      piece('drum',1453,927,142,110),
      block('pass','gate',590,414,94,42)
    ]
  ),
  "Postal": district(
    "stripe", ["#51443f","#826b52","#b3936b","#f59e45","#e6ecad"],
    "Une file à chicanes passe du meuble froid à l’épicerie derrière le parking de Paradise. Les bandes de stationnement délavées disparaissent sous le sable et des papiers fanés. L’auvent rayé tranche avec le crépi terreux.",
    ["rond-point des courses","Errand circle"], ["parking de Paradise","Paradise parking"],
    [[372,110],[627,268],[924,118],[1214,118],[1430,265]],
    [
      path('milk',78,[105,248],[372,248],[372,110],[627,110],[627,268],[924,268],[924,118],[1214,118],[1214,265],[1430,265],[1430,129],[1740,129]),
      path('front',86,[105,581],[568,581],[568,704],[1098,704],[1098,567],[1740,567]),
      path('loop',72,[105,807],[718,807],[718,556],[1006,556],[1006,810],[1517,810],[1517,699],[1740,699]),
      path('cut',64,[1060,118],[1060,433],[1060,704]),
      path('west',59,[470,110],[470,433],[470,581]),
      path('east',61,[1386,265],[1386,433],[1386,567]),
      path('rim',65,[105,248],[105,581],[105,1040],[1740,1040],[1740,812],[1740,129]),
      path('return',68,[820,704],[820,760],[820,1040]),
      path('spur',54,[470,807],[424,879],[424,1040]),
      path('link',49,[625,704],[820,760],[1005,704]),
    ],
    [
      piece('store',819,431,279,150),
      piece('fridge',563,419,125,101),
      piece('cart',1538,414,186,149),
      piece('mail',287,80,105,77),
      piece('news',1387,64,118,69),
      piece('cones',936,53,94,66),
      piece('bench',212,417,142,111),
      piece('hydrant',1215,425,113,105),
      piece('taxi',312,934,161,106),
      piece('sign',1276,929,171,126),
      piece('trash',702,927,142,110),
      block('pass','gate',1060,433,94,42)
    ]
  ),
  "Queen Bee": district(
    "facets", ["#2c102f","#6e294d","#a23265","#f9bf51","#ffc0e7"],
    "Sept plis de velours au sol convergent vers le miroir triptyque de Mephisto. Les éclats de verre inclinent leur reflet en sens inverse à la traversée. Intercale or bruni et rose carmin dans les coulisses du théâtre.",
    ["galerie des reflets","Hall of reflections"], ["avant-scène rose","Pink apron"],
    [[423,272],[595,125],[961,125],[1328,125],[1499,272]],
    [
      path('mirrors',64,[111,272],[253,125],[423,272],[595,125],[781,272],[961,125],[1146,272],[1328,125],[1499,272],[1643,125],[1740,272]),
      path('front',72,[111,694],[273,550],[473,750],[646,551],[872,801],[1102,551],[1278,750],[1491,550],[1740,694]),
      path('loop',58,[111,797],[411,797],[664,641],[872,551],[1064,641],[1340,797],[1740,797]),
      path('cut',64,[637,158],[637,406],[637,561]),
      path('west',59,[416,266],[416,406],[416,693]),
      path('east',61,[1343,138],[1343,406],[1343,689]),
      path('rim',65,[111,272],[111,694],[111,1040],[1740,1040],[1740,812],[1740,272]),
      path('return',68,[807,729],[820,760],[820,1040]),
      path('spur',54,[1343,797],[1395,858],[1395,1040]),
      path('link',49,[416,406],[416,693],[820,760],[1343,797]),
    ],
    [
      piece('triptych',879,431,291,137),
      piece('mic',284,419,173,140),
      piece('wardrobe',1165,414,173,139),
      piece('feather',317,56,105,77),
      piece('gram',1387,58,127,74),
      piece('seat',936,53,110,77),
      piece('lamp',494,433,84,79),
      piece('rose',1607,437,144,135),
      piece('pillars',354,934,173,114),
      piece('trunk',1264,935,171,126),
      piece('piano',1489,915,119,92),
      block('pass','gate',637,406,94,42)
    ]
  ),
  "Repo! The Genetic Opera": district(
    "gilded", ["#221c32","#3d3252","#904664","#81efd6","#f3cd88"],
    "Le balcon à trois loges se détache dans un opéra de métal violet. Deux allées obliques contournent le parterre suivant les nervures dorées d’une conque. Filets turquoise au pied des rangées et contre-jour lilas sur l’orgue.",
    ["palier des choristes","Choir landing"], ["tribune haute","High gallery"],
    [[470,87],[649,111],[822,253],[1211,120],[1514,222]],
    [
      path('opera',74,[93,221],[342,221],[470,87],[649,111],[822,253],[1003,288],[1211,120],[1409,99],[1514,222],[1740,222]),
      path('front',82,[93,568],[350,568],[563,743],[671,792],[834,801],[1004,792],[1115,743],[1327,568],[1740,568]),
      path('loop',68,[93,809],[355,809],[543,649],[831,558],[1115,649],[1324,809],[1740,809]),
      path('cut',64,[1058,244],[1058,426],[1058,768]),
      path('west',59,[338,221],[338,426],[338,568]),
      path('east',61,[1304,110],[1304,426],[1304,587]),
      path('rim',65,[93,221],[93,568],[93,1040],[1740,1040],[1740,812],[1740,222]),
      path('return',68,[835,801],[820,760],[820,1040]),
      path('spur',54,[338,809],[292,879],[292,1040]),
      path('link',49,[93,680],[1740,680]),
    ],
    [
      piece('boxes',787,431,350,166),
      piece('organ',481,419,161,130),
      piece('mask',1456,414,186,149),
      piece('lamp',317,80,113,83),
      piece('rose',1387,40,91,53),
      piece('trellis',1061,105,103,79),
      piece('clock',212,417,142,111),
      piece('seat',1215,425,113,105),
      piece('trunk',402,946,145,96),
      piece('coils',1276,929,171,126),
      piece('horn',702,927,142,110),
      block('pass','gate',1058,426,94,42)
    ]
  ),
  "Rick Astley": district(
    "parquet", ["#523844","#936151","#c58962","#57e8e5","#ffda8a"],
    "Une ogive turquoise projette trois rubans de verre coloré sur un parquet de bois miel. Dessine des chevrons vernis et une piste en sablier. Le pavillon du gramophone prend un éclat d’or, le piano repose à contre-jour.",
    ["pas de verre","Glass steps"], ["banc du bal","Ballroom bench"],
    [[447,124],[652,208],[846,269],[1224,125],[1590,318]],
    [
      path('glass',76,[87,318],[267,217],[447,124],[652,208],[846,269],[1047,208],[1224,125],[1430,217],[1590,318],[1740,217]),
      path('front',84,[87,824],[612,547],[1092,547],[1740,824]),
      path('loop',70,[87,566],[612,801],[1092,801],[1740,566]),
      path('cut',64,[617,194],[617,413],[617,547]),
      path('west',59,[301,199],[301,413],[301,711]),
      path('east',61,[1390,199],[1390,413],[1390,674]),
      path('rim',65,[87,318],[87,824],[87,1040],[1740,1040],[1740,812],[1740,217]),
      path('return',68,[820,547],[820,760],[820,1040]),
      path('spur',54,[1390,693],[1442,858],[1442,1040]),
      path('link',49,[620,195],[805,256],[1190,141]),
    ],
    [
      piece('lancet',875,437,321,154),
      piece('gram',193,419,145,118),
      piece('piano',1171,414,173,139),
      piece('stools',317,74,113,83),
      piece('record',1387,76,127,74),
      piece('amp',1073,87,93,71),
      piece('mic',458,433,124,117),
      piece('bench',1607,437,144,135),
      piece('stand',354,934,173,114),
      piece('lamp',1276,929,171,126),
      piece('drums',1525,921,102,79),
      block('pass','gate',617,413,94,42)
    ]
  ),
  "Rocky Horror Picture Show": district(
    "checker", ["#261533","#571a45","#ae1c41","#f4659d","#ffe9a6"],
    "Grand rideau rouge ouvert sur un escalier doré du cabaret. Le damier à carreaux prune et grenat se décale sous les rubans de lumière. L’alignement des bobines et du fauteuil suit la diagonale du domaine.",
    ["perron du domaine","Manor steps"], ["rampe du cabaret","Cabaret ramp"],
    [[517,249],[862,94],[1033,198],[1158,277],[1592,218]],
    [
      path('curtain',81,[120,104],[517,249],[657,119],[862,94],[1033,198],[1158,277],[1342,105],[1592,218],[1740,130]),
      path('front',89,[120,560],[596,560],[1010,801],[1376,801],[1740,629]),
      path('loop',75,[120,801],[407,657],[622,789],[1098,559],[1293,694],[1544,574],[1740,703]),
      path('cut',64,[1081,228],[1081,412],[1081,801]),
      path('west',59,[388,202],[388,412],[388,560]),
      path('east',61,[1380,122],[1380,412],[1380,799]),
      path('rim',65,[120,104],[120,560],[120,1040],[1740,1040],[1740,812],[1740,130]),
      path('return',68,[807,683],[820,760],[820,1040]),
      path('spur',54,[388,667],[342,879],[342,1040]),
      path('link',49,[625,577],[820,760],[1005,798]),
    ],
    [
      piece('stage',820,437,329,156),
      piece('coils',523,419,161,130),
      piece('chair',1532,414,186,149),
      piece('mirror',323,74,113,83),
      piece('flag',1387,46,91,53),
      piece('piano',996,53,110,77),
      piece('lamp',224,417,142,111),
      piece('clock',1245,461,126,116),
      piece('gram',450,934,145,96),
      piece('screen',1276,929,171,126),
      piece('seat',702,927,142,110),
      block('pass','gate',1081,412,94,42)
    ]
  ),
  "Samantha Oups!": district(
    "rug", ["#80505a","#c28079","#d44970","#ffd49b","#87efe5"],
    "Le salon abricot donne sur une porte turquoise cerclée de moulures. Les tapis de couloir à franges tournent à angle droit sous les abat-jour rose vif. Pose des cadres de travers au-dessus de la banquette aux gros coussins.",
    ["passage du salon","Lounge passage"], ["entrée du palier","Landing door"],
    [[512,273],[804,273],[804,109],[1079,273],[1518,112]],
    [
      path('sofa',68,[110,165],[512,165],[512,273],[804,273],[804,109],[1079,109],[1079,273],[1518,273],[1518,112],[1740,112]),
      path('front',76,[110,551],[727,551],[727,752],[945,752],[945,551],[1291,551],[1291,752],[1740,752]),
      path('loop',62,[110,752],[508,752],[508,655],[1077,655],[1077,810],[1456,810],[1456,570],[1740,570]),
      path('cut',64,[634,273],[634,420],[634,551]),
      path('west',59,[317,165],[317,420],[317,551]),
      path('east',61,[1324,273],[1324,420],[1324,752]),
      path('rim',65,[110,165],[110,551],[110,1040],[1740,1040],[1740,812],[1740,112]),
      path('return',68,[835,752],[820,760],[820,1040]),
      path('spur',54,[1324,810],[1376,858],[1376,1040]),
      path('link',49,[317,420],[317,551],[820,760],[1324,810]),
    ],
    [
      piece('parlor',882,437,279,156),
      piece('tv',203,419,125,101),
      piece('phone',1157,414,173,139),
      piece('lamp',317,80,113,83),
      piece('pillow',1387,76,127,74),
      piece('chair',877,179,110,77),
      piece('tea',476,433,124,117),
      piece('bed',1607,437,144,135),
      piece('mirror',354,934,173,114),
      piece('flower',1258,941,159,117),
      piece('book',1477,909,142,110),
      block('pass','gate',634,420,94,42)
    ]
  ),
  "Sartorius Stedim Biotech": district(
    "reflection", ["#45596a","#849a9b","#abcad1","#e0f9f8","#f28451"],
    "Sur le parvis extérieur d’Aubagne, la grande baie blanche reflète les pins et la crête des collines. Deux terrasses de pierre claire ceignent un patio triangulaire. Réserve l’orange des balises aux changements de pente.",
    ["cour d’Aubagne","Aubagne court"], ["rampe du parvis","Forecourt ramp"],
    [[461,110],[838,270],[1047,270],[1207,110],[1621,214]],
    [
      path('patio',88,[97,110],[461,110],[621,270],[838,270],[1047,270],[1207,110],[1517,110],[1621,214],[1740,214]),
      path('front',96,[97,580],[586,580],[823,817],[1057,580],[1740,580]),
      path('loop',82,[97,807],[487,807],[709,591],[993,591],[1205,807],[1740,807]),
      path('cut',64,[1057,260],[1057,412],[1057,580]),
      path('west',59,[342,110],[342,412],[342,580]),
      path('east',61,[1403,110],[1403,412],[1403,580]),
      path('rim',65,[97,110],[97,580],[97,1040],[1740,1040],[1740,812],[1740,214]),
      path('return',68,[820,814],[820,760],[820,1040]),
      path('spur',54,[342,807],[296,879],[296,1040]),
      path('link',49,[97,680],[1740,680]),
    ],
    [
      piece('pavilion',784,431,343,150),
      piece('trees',482,419,161,130),
      piece('bench',1555,414,186,149),
      piece('fence',317,50,81,60),
      piece('sign',1387,46,107,62),
      piece('flower',1061,105,103,79),
      piece('lamp',212,417,142,111),
      piece('grate',1215,425,113,105),
      piece('clock',402,952,145,96),
      piece('booth',1276,929,171,126),
      piece('bus',702,927,142,110),
      block('pass','gate',1057,412,94,42)
    ]
  ),
  "Sausage Party": district(
    "barcode", ["#2c454e","#668587","#8dc6c9","#fa5b43","#fff1be"],
    "Alterne de longues files au sol entre les empilements de conserves de la galerie. La lumière froide du rayon découpe de grands rectangles sur le carrelage bleu. Les lignes de caisse rouges et le code rayé de l’allée guident vers la sortie.",
    ["entrée des caisses","Till entrance"], ["allée froide","Chiller aisle"],
    [[329,128],[611,275],[879,128],[1108,128],[1412,275]],
    [
      path('market',70,[129,275],[329,275],[329,128],[611,128],[611,275],[879,275],[879,128],[1108,128],[1108,275],[1412,275],[1412,128],[1740,128]),
      path('front',78,[129,550],[1083,550],[1083,785],[1740,785]),
      path('loop',64,[129,785],[635,785],[635,668],[1502,668],[1502,550],[1740,550]),
      path('cut',64,[646,275],[646,418],[646,550]),
      path('west',59,[309,275],[309,418],[309,550]),
      path('east',61,[1358,275],[1358,418],[1358,785]),
      path('rim',65,[129,275],[129,550],[129,1040],[1740,1040],[1740,812],[1740,128]),
      path('return',68,[807,550],[820,760],[820,1040]),
      path('spur',54,[1358,668],[1410,858],[1410,1040]),
      path('link',49,[620,275],[805,275],[1190,275]),
    ],
    [
      piece('cans',890,431,290,147),
      piece('cart',219,419,109,88),
      piece('fridge',1172,414,173,139),
      piece('news',317,56,113,83),
      piece('sign',1387,58,127,74),
      piece('shelf',1091,57,103,79),
      piece('crate',482,433,133,126),
      piece('bench',1607,437,144,135),
      piece('lamp',354,934,173,114),
      piece('register',1276,929,171,126),
      piece('fruit',1501,915,119,92),
      block('pass','gate',646,418,94,42)
    ]
  ),
  "Scary Movie": district(
    "lantern", ["#232a46","#495577","#766880","#f48a47","#efeb9d"],
    "L’allée du perron de Cindy traverse une pelouse d’ombre violette. Suspends des ampoules orange entre les clôtures et garde les grandes fenêtres jaunes du porche visibles. Un long fil de téléphone s’enroule sur le trottoir.",
    ["allée du téléphone","Phone lane"], ["coin des invités","Guest corner"],
    [[314,105],[773,125],[1043,213],[1208,298],[1624,102]],
    [
      path('porch',72,[94,290],[314,105],[608,243],[773,125],[1043,213],[1208,298],[1468,102],[1624,102],[1740,226]),
      path('front',80,[94,694],[315,581],[407,556],[535,568],[921,799],[1113,780],[1473,581],[1740,607]),
      path('loop',66,[94,783],[305,815],[617,698],[1013,571],[1243,570],[1525,785],[1740,783]),
      path('cut',64,[1032,209],[1032,438],[1032,788]),
      path('west',59,[360,127],[360,438],[360,569]),
      path('east',61,[1344,195],[1344,438],[1344,652]),
      path('rim',65,[94,290],[94,694],[94,1040],[1740,1040],[1740,812],[1740,226]),
      path('return',68,[835,748],[820,760],[820,1040]),
      path('spur',54,[360,794],[314,879],[314,1040]),
      path('link',49,[625,622],[820,760],[1005,791]),
    ],
    [
      piece('stoop',804,431,258,140),
      piece('phone',552,419,145,118),
      piece('speaker',1496,414,186,149),
      piece('fence',317,44,81,60),
      piece('trees',1357,52,118,69),
      piece('lamp',942,77,122,86),
      piece('taxi',212,417,142,111),
      piece('mail',1209,425,135,125),
      piece('trash',420,952,145,96),
      piece('bench',1276,929,171,126),
      piece('pumpkin',702,927,142,110),
      block('pass','gate',1032,438,94,42)
    ]
  ),
  "Shaka Ponk": district(
    "jungle", ["#1f3231","#335342","#718544","#d0f453","#ff8158"],
    "Un arbre en treillis soutient la canopée d’écrans de l’arène. Les faisceaux verts des écrans se déversent sur la tôle sombre. Le tracé se divise autour de longues lianes de câbles noués et de pignons orange.",
    ["liane des écrans","Screen vine"], ["fosse des machines","Machine pit"],
    [[466,174],[631,270],[879,199],[1215,290],[1404,137]],
    [
      path('vines',74,[112,129],[239,300],[466,174],[631,270],[747,105],[879,199],[1098,103],[1215,290],[1404,137],[1631,104],[1740,267]),
      path('front',82,[112,556],[360,781],[656,689],[738,556],[1020,764],[1356,599],[1578,730],[1740,641]),
      path('loop',68,[112,779],[387,549],[566,636],[707,791],[872,744],[1131,549],[1287,815],[1740,815]),
      path('cut',64,[607,256],[607,410],[607,704]),
      path('west',59,[320,255],[320,410],[320,745]),
      path('east',61,[1370,165],[1370,410],[1370,607]),
      path('rim',65,[112,129],[112,556],[112,1040],[1740,1040],[1740,812],[1740,267]),
      path('return',68,[820,616],[820,760],[820,1040]),
      path('spur',54,[1370,815],[1422,858],[1422,1040]),
      path('link',49,[320,410],[320,745],[820,760],[1370,815]),
    ],
    [
      piece('canopy',867,431,327,135),
      piece('drums',206,419,125,101),
      piece('switch',1169,414,173,139),
      piece('gear',317,80,113,83),
      piece('spot',1387,58,127,74),
      piece('trees',912,71,122,86),
      piece('mic',446,433,124,117),
      piece('pipes',1607,437,144,135),
      piece('speaker',354,934,173,114),
      piece('dish',1276,929,171,126),
      piece('screen',1513,915,119,92),
      block('pass','gate',607,410,94,42)
    ]
  ),
  "Sinister": district(
    "film", ["#1b1820","#453632","#685249","#dca66b","#f7ecbc"],
    "Le faisceau du projecteur éclaire en éventail les lattes poussiéreuses du grenier. Les perforations de pellicule bordent le passage jusqu’à la bobine isolée. Assourdis le cuir des malles dans l’ombre de grandes fermes en bois.",
    ["poutre ouest","West rafter"], ["lucarne froide","Cold dormer"],
    [[378,296],[588,124],[1062,272],[1271,116],[1508,233]],
    [
      path('projector',63,[107,135],[378,296],[588,124],[874,142],[1062,272],[1271,116],[1508,233],[1740,117]),
      path('front',71,[107,617],[812,551],[1740,617]),
      path('loop',57,[107,758],[812,551],[589,801],[812,551],[1031,801],[812,551],[1740,758]),
      path('cut',64,[1050,264],[1050,434],[1050,568]),
      path('west',59,[350,279],[350,434],[350,594]),
      path('east',61,[1286,123],[1286,434],[1286,585]),
      path('rim',65,[107,135],[107,617],[107,1040],[1740,1040],[1740,812],[1740,117]),
      path('return',68,[807,551],[820,760],[820,1040]),
      path('spur',54,[350,687],[304,879],[304,1040]),
      path('link',49,[107,680],[1740,680]),
    ],
    [
      piece('projector',812,431,240,147),
      piece('trunk',557,419,161,130),
      piece('reels',1438,414,186,149),
      piece('chair',317,80,113,83),
      piece('lamp',1399,64,127,74),
      piece('crate',1085,117,111,85),
      piece('tv',212,417,142,111),
      piece('gram',1203,425,97,90),
      piece('book',420,940,161,106),
      piece('clock',1276,929,171,126),
      piece('seat',702,927,142,110),
      block('pass','gate',1050,434,94,42)
    ]
  ),
  "Skibidi": district(
    "pixel", ["#192d44","#384b61","#64758d","#52eef7","#fb9348"],
    "Les œilletons de la tour de relais couvrent un boulevard à deux voies brisées. Les angles morts restent dans un bleu dense. Pose des portions de cadre cyan au sol sur les axes de prise de vue, près des plots orange.",
    ["carrefour des vues","Lens crossing"], ["bretelle du relais","Relay slip road"],
    [[294,265],[741,102],[1062,102],[1199,239],[1587,103]],
    [
      path('lens',80,[113,99],[294,265],[578,265],[741,102],[1062,102],[1199,239],[1391,239],[1587,103],[1740,282]),
      path('front',88,[113,562],[634,562],[811,742],[1297,742],[1420,619],[1740,619]),
      path('loop',74,[113,808],[427,808],[667,568],[985,568],[1210,793],[1740,793]),
      path('cut',64,[620,223],[620,427],[620,562]),
      path('west',59,[375,265],[375,427],[375,562]),
      path('east',61,[1378,239],[1378,427],[1378,661]),
      path('rim',65,[113,99],[113,562],[113,1040],[1740,1040],[1740,812],[1740,282]),
      path('return',68,[835,742],[820,760],[820,1040]),
      path('spur',54,[1378,793],[1430,858],[1430,1040]),
      path('link',49,[620,223],[805,102],[1190,230]),
    ],
    [
      piece('surveillance',871,437,299,154),
      piece('camera',243,419,173,140),
      piece('dish',1160,414,173,139),
      piece('cones',317,80,113,83),
      piece('crate',1387,76,127,74),
      piece('screen',1163,81,70,54),
      piece('fence',464,433,112,106),
      piece('bus',1607,437,144,135),
      piece('hydrant',354,934,173,114),
      piece('traffic',1276,929,171,126),
      piece('lens',1525,915,119,92),
      block('pass','gate',620,427,94,42)
    ]
  ),
  "Slender Man": district(
    "pines", ["#0e2225","#243636","#5d5941","#7c9f96","#f6edc4"],
    "Le sentier coupe trois langues de fougères pour atteindre les bains aux murs fendus. Les ombres des pins s’allongent en diagonale sur la terre humide. Utilise de rares rectangles de papier ivoire dans les verts froids de la brume.",
    ["orée du bosquet","Grove edge"], ["virage des bains","Bathhouse bend"],
    [[390,265],[558,118],[837,190],[1170,255],[1312,300]],
    [
      path('baths',60,[88,299],[203,205],[390,265],[558,118],[716,97],[837,190],[1041,142],[1170,255],[1312,300],[1548,179],[1740,202]),
      path('front',68,[88,661],[369,581],[628,794],[836,652],[1007,705],[1211,547],[1442,616],[1740,827]),
      path('loop',54,[88,812],[217,739],[362,760],[717,559],[898,568],[1101,802],[1385,815],[1740,580]),
      path('cut',64,[1056,155],[1056,430],[1056,667]),
      path('west',59,[422,237],[422,430],[422,625]),
      path('east',61,[1377,267],[1377,430],[1377,597]),
      path('rim',65,[88,299],[88,661],[88,1040],[1740,1040],[1740,812],[1740,202]),
      path('return',68,[820,663],[820,760],[820,1040]),
      path('spur',54,[422,726],[376,879],[376,1040]),
      path('link',49,[625,792],[820,760],[1005,704]),
    ],
    [
      piece('bath',812,431,289,146),
      piece('pines',536,419,161,130),
      piece('tank',1529,414,186,149),
      piece('page',317,80,113,83),
      piece('stone',1387,76,127,74),
      piece('fence',924,71,131,92),
      piece('crate',212,417,142,111),
      piece('trees',1215,425,126,116),
      piece('lamp',264,934,161,106),
      piece('grate',1276,929,171,126),
      piece('rocks',702,927,142,110),
      block('pass','gate',1056,430,94,42)
    ]
  ),
  "Soldier of Fortune": district(
    "sleeper", ["#1d2b37","#364853","#625a4f","#ffad43","#cbe5dd"],
    "Sous New York, les poutres du viaduc couvrent une bifurcation de voies sur ballast. Un bandeau jaune et des boulons de cuivre soulignent le bord du quai. Les arches du tunnel avalent les reflets de deux lanternes vertes.",
    ["accès de service","Service entry"], ["fin de voie","Line end"],
    [[521,152],[627,258],[1154,124],[1498,124],[1617,243]],
    [
      path('quay',89,[83,152],[521,152],[627,258],[968,258],[1154,124],[1498,124],[1617,243],[1740,243]),
      path('front',97,[83,556],[519,556],[701,738],[1163,738],[1339,562],[1740,562]),
      path('loop',83,[83,797],[395,797],[600,592],[1249,592],[1454,797],[1740,797]),
      path('cut',64,[636,258],[636,424],[636,673]),
      path('west',59,[362,152],[362,424],[362,556]),
      path('east',61,[1345,124],[1345,424],[1345,562]),
      path('rim',65,[83,152],[83,556],[83,1040],[1740,1040],[1740,812],[1740,243]),
      path('return',68,[807,738],[820,760],[820,1040]),
      path('spur',54,[1345,688],[1397,858],[1397,1040]),
      path('link',49,[362,424],[362,556],[820,760],[1345,688]),
    ],
    [
      piece('tunnel',900,443,326,166),
      piece('stairs',230,419,173,140),
      piece('train',1191,414,156,125),
      piece('pipes',317,80,113,83),
      piece('traffic',1387,58,118,69),
      piece('crate',936,101,131,92),
      piece('grille',476,433,124,117),
      piece('lamp',1607,437,144,135),
      piece('bench',354,934,173,114),
      piece('sign',1270,929,171,126),
      piece('booth',1489,915,119,92),
      block('pass','gate',636,424,94,42)
    ]
  ),
  "Spermageddon": district(
    "eddy", ["#202653","#4f528b","#915397","#8df2e0","#ffdfb1"],
    "Au carrefour, deux courants abstraits tracent une double courbe dans un champ d’indigo. Des rubans turquoise et rose flottent autour d’une conque ouverte sur une perle d’or. Donne aux prismes des bords laiteux et aux bulles une lumière irisée.",
    ["passage de nacre","Pearl passage"], ["pointe des arcs","Arc point"],
    [[420,74],[664,184],[823,259],[1226,135],[1600,152]],
    [
      path('pearl',77,[84,281],[194,156],[420,74],[664,184],[823,259],[1031,261],[1226,135],[1418,84],[1600,152],[1740,320]),
      path('front',85,[84,607],[373,760],[552,796],[736,747],[893,624],[1092,566],[1340,597],[1570,700],[1740,812]),
      path('loop',71,[84,765],[351,591],[570,551],[806,613],[1041,752],[1214,795],[1458,733],[1740,632]),
      path('cut',64,[1055,245],[1055,427],[1055,577]),
      path('west',59,[301,117],[301,427],[301,722]),
      path('east',61,[1414,85],[1414,427],[1414,630]),
      path('rim',65,[84,281],[84,607],[84,1040],[1740,1040],[1740,812],[1740,320]),
      path('return',68,[835,669],[820,760],[820,1040]),
      path('spur',54,[301,624],[255,879],[255,1040]),
      path('link',49,[84,680],[1740,680]),
    ],
    [
      piece('shell',798,431,317,167),
      piece('star',510,419,161,130),
      piece('orb',1566,414,186,149),
      piece('fan',299,38,71,52),
      piece('pearl',1309,40,80,47),
      piece('crystal',1073,111,103,79),
      piece('cloud',200,417,142,111),
      piece('wave',1215,425,126,116),
      piece('lamp',378,934,173,114),
      piece('loop',1276,929,171,126),
      piece('ring',702,927,142,110),
      block('pass','gate',1055,427,94,42)
    ]
  ),
};
