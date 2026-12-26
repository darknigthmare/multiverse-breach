import { TAU, cream, ink, rect, line, poly, oval, glow, floor, at } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

// The paint box is 160 units wide. (0,0) is the edge of the footprint at the
// actor's feet. Each prop, including a gate in either state, is a separate layer.
const sides=[-1,1];
const white='#fff6df', shadow='#171427', bark='#774332', wood='#c2864d', copper='#e9a854';
const leaf='#52945a', pine='#21534b', lime='#a8cf62', blue='#5bbfcd', silver='#a3afbf';
const tar='#282638', fog='#516278', rust='#ba393d', haze='#ffefb452';

function brushes(c,[night,road,body,light,trim]) {
  const box=(...args)=>floor(c,...args);
  const bar=(...args)=>rect(c,...args);
  const dot=(x,y,r,col,edge=ink,w=2)=>oval(c,x,y,r,r,col,edge,w);
  const ell=(x,y,w,h,col,edge=ink,t=2)=>oval(c,x,y,w,h,col,edge,t);
  const shape=(pts,col,edge=ink,w=2)=>poly(c,pts,col,edge,w);
  const pen=(pts,col=cream,w=2)=>line(c,pts,col,w);
  function ray(x,y,u,v,col,w=4) {
    const pts=[[x,y],[u,v]];
    pen(pts,ink,w+4);pen(pts,col,w);
  }
  function bulbs(x,y,count,dx,dy,col=light) {
    for(let i=0;i<count;i++)dot(x+i*dx,y+i*dy,3,i%2?white:col,ink,1);
  }
  function pane(x,y,w,h) {
    box(x,y,w,h,night);
    shape([[x,y],[x+w,y],[x+w,y+h*.23],[x,y+h*.8]],trim,null);
    pen([[x+w*.49,y+1],[x+w*.14,y+h-1]],white);
  }
  function hoops(x,y,r,col=trim) {
    dot(x,y,r,shadow);dot(x,y,r*.79,col);dot(x,y,r*.54,tar);dot(x,y,r*.24,light);
    ell(x-r*.43,y-r*.49,r*.16,r*.09,white,null);
  }
  function rim(x,y,r,n,col) {
    dot(x,y,r,tar);dot(x,y,r*.88,col);
    for(let i=0;i<n;i++)dot(x+Math.sin(i*TAU/n)*r*.58,y+Math.cos(i*TAU/n)*r*.58,r*.2,ink);
    dot(x,y,r*.23,cream);
  }
  function arch(x,y,w,h,col) {
    ell(x,y-h,w,w,col);bar(x-w,y-h,2*w,h,col);
    for(const s of sides)bar(x+s*w-1,y-h,2,h,ink);
    bar(x-w,y-1,2*w,2,ink);
  }
  function portal(x,y,w,h) {
    arch(x,y,w,h,light);arch(x,y,w-5,h,body);
    bar(x-1,y-h-w+6,3,h+w-6,ink);dot(x+w*.4,y-h*.46,3,cream);
  }
  function plank(x,y,w,h,col=wood) {
    box(x,y,w,h,col);bar(x,y,w,3,haze);
    for(let i=x+10;i<x+w;i+=12)bar(i,y,2,h,'#20162b55');
  }
  function cross(x,y,w,h,col=wood) {
    ray(x,y,x+w,y+h,col);ray(x,y+h,x+w,y,col);
  }
  function rails(x,y,n,dx,h,col=wood) {
    for(const level of [.24,.76])box(x,y-h*level,dx*(n-1),7,bark);
    for(let i=0;i<n;i++){
      const a=x+i*dx;box(a-5,y-h,10,h,col);dot(a,y-h+11,2,cream);
    }
  }
  function step(x,y,w,n) {
    for(let i=0;i<n;i++) {
      const a=w-6*i;box(x-a,y-9*(i+1),2*a,9,body);bar(x-a,y-9*(i+1),2*a,3,cream);
    }
  }
  function trunk(x,y,h) {
    shape([[x-12,y],[x-3,y-h],[x+5,y-h],[x+9,y]],bark);
    pen([[x-6,y-2],[x,y-h]],wood,4);
  }
  function crown(x,y,s) {
    at(c,x,y,()=>{
      for(const [a,b,k] of [[-26,-8,30],[25,-11,28],[0,-40,33],[0,-5,22]]) {
        dot(a,b,k,pine);dot(a-3,b-5,k*.79,leaf,null);ell(a-8,b-15,12,6,lime,null);
      }
    },s);
  }
  function spruce(x,y,s=1) {
    at(c,x,y,()=>{
      trunk(0,0,66);
      for(let i=0;i<4;i++) {
        const a=36-4*i,b=-15-i*24;
        shape([[0,b-65],[a,b-6],[a*.4,b-11],[0,b],[-a*.4,b-10],[-a,b-5]],i%2?pine:leaf);
        pen([[-a+6,b-11],[0,b-60]],lime,3);
      }
    },s);
  }
  function wire(x,y,dx,dy,n=7) {
    const pts=Array.from({length:n},(_,i)=>[x+i*dx,y+i*dy+13*Math.sin(Math.PI*i/(n-1))]);
    pen(pts,ink,3);for(const [a,b] of pts)dot(a,b+3,4,light);
  }
  function chassis(w) {
    for(const s of sides){box(s*w-12,-41,24,39,ink);bar(s*w-8,-19,16,6,fog);}
    box(-69,-50,138,33,body);box(-72,-24,144,9,silver);
    for(const s of sides)box(s*53-11,-45,22,10,cream);
    for(let i=0;i<3;i++)bar(-28,-46+6*i,56,3,shadow);
  }
  function panel(x,y,s) {
    at(c,x,y,()=>{
      box(-53,-76,106,65,ink);box(-49,-72,98,57,night);
      for(let i=0;i<12;i++)bar(-49,-72+i*5,98,2,'#9cccef33');
      pen([[-48,-42],[-24,-42],[-16,-52],[-7,-23],[5,-63],[16,-42],[46,-42]],trim,4);
      bulbs(25,-8,3,10,0);
    },s);
  }
  function bell(x,y) {
    dot(x,y+3,6,light);shape([[x-13,y],[x-8,y-9],[x-7,y-19],[x,y-24],[x+7,y-19],[x+8,y-9],[x+13,y]],copper);
    bar(x-5,y-16,3,12,cream);
  }
  function lintel(x,h) {
    box(x-11,-h,22,h,road);bar(x-8,-h,6,h,silver);
    for(let i=0;i<h;i+=16)bar(x-10,-i-4,20,2,ink);
    for(const y of [-h,-12])box(x-16,y,32,12,body);
  }
  return {
    woofer(){
      box(-75,-114,150,106,body);
      for(const s of sides) {
        box(s*55-17,-106,34,92,tar);
        for(let i=0;i<3;i++)hoops(s*55,-28-i*31,13,light);
        hoops(s*19,-45,19);rim(s*20,-88,15,7,trim);
        ray(0,-111,s*65,-147,fog,9);
        bulbs(s*8,-116,6,s*10,-5);
      }
      box(-46,-130,92,18,ink);for(let i=0;i<13;i++)bar(-43+i*7,-116,4,-3-i%4*3,i%3?trim:light);
    },
    milk(){
      for(let i=0;i<5;i++){
        const x=i*29-58,y=-110-(i===2?31:i%2*13);
        shape([[x-12,-22],[x-12,y+32],[x-7,y+24],[x-7,y],[x+7,y],[x+7,y+24],[x+12,y+32],[x+12,-22]],white);
        box(x-9,y,18,8,i%2?body:trim);bar(x+6,y+33,4,-y-55,silver);
        dot(x,-69,8,body);bar(x-3,-74,5,10,cream);
      }
      for(let i=0;i<3;i++)plank(-76,-50+i*15,152,12,copper);
      for(const s of sides)box(68*s-5,-55,10,50,bark);
    },
    treehouse(){
      trunk(0,-4,115);crown(0,-82,1.22);
      ell(0,-77,43,48,wood);ell(0,-112,49,26,bark);ray(0,-129,12,-151,bark,9);
      for(let j=0;j<3;j++)for(let i=-3;i<=3;i++)ell(i*12,-126+j*11,7,6,j%2?bark:wood);
      portal(0,-37,17,28);plank(-52,-42,104,11);rails(-49,-39,8,14,17);
      for(const s of sides)ray(28+s*9,-37,23+s*9,-3,copper,3);
      for(let i=0;i<4;i++)bar(18-i,-33+i*9,19,3,cream);
    },
    pumpkin(){
      for(const s of sides) {box(s*68-4,-126,8,123,wood);for(let i=0;i<7;i++)bar(s*68-4,-120+i*18,8,7,cream);}
      wire(-68,-123,17,0,9);
      for(const i of [-1,1,0])at(c,i*44,-41+(i?10:0),()=>{
        ray(0,-28,6,-51,pine,9);
        for(const x of [-18,18,0])ell(x,0,21,34,light);
        for(const s of sides)shape([[s*25,-10],[s*7,-5],[s*13,-18]],shadow);
        shape([[-25,3],[-13,12],[-4,9],[8,14],[25,3],[16,23],[-11,24]],shadow);
        bar(2,12,7,6,cream);
      },i?.78:1);
    },
    planet(){
      for(const s of sides){lintel(s*60,111);box(s*59-14,-61,28,30,body);dot(s*59,-46,8,light);}
      ell(0,-80,64,69,null,silver,7);ell(0,-80,55,61,null,body,6);
      glow(c,0,-80,73,trim);dot(0,-80,43,body);dot(-7,-87,34,'#328ccc',null);
      for(const [a,b,w] of [[-14,-105,18],[15,-96,20],[-13,-71,26],[14,-55,13]])ell(a,b,w,5,white,null);
      at(c,0,-80,()=>{c.rotate(-.43);ell(0,0,72,17,null,light,3);dot(64,7,6,white);});
      step(0,0,59,2);
    },
    water(){
      for(const s of sides)ray(s*48,-64,s*55,-3,fog,7);
      cross(-43,-58,86,52,silver);plank(-55,-126,110,71);
      for(let i=0;i<3;i++)box(-58,-118+i*27,116,6,silver);
      ray(0,-125,0,-161,silver,3);shape([[-65,-124],[0,-148],[65,-124]],body);dot(0,-159,4,light);
      for(const x of [22,38])bar(x,-122,4,118,silver);
      for(let i=0;i<11;i++)bar(22,-118+i*11,20,3,silver);
    },
    zeppelin(){
      for(const s of sides)ray(s*21,-58,s*38,-79,bark,3);
      ray(0,-4,0,-63,road,8);cross(-29,-54,58,50,body);
      shape([[-40,-109],[-75,-146],[-70,-106],[-75,-72]],body);
      ell(1,-109,68,34,cream);
      for(const x of [-41,-24,-6,15,33,46])ell(x,-109,6,33*Math.sqrt(1-x*x/4900),null,wood,1.8);
      pen([[-66,-104],[0,-97],[68,-104]],body,5);
      box(-25,-65,50,15,bark);bulbs(-17,-58,5,9,0);
    },
    mic(){
      for(const s of sides) {
        at(c,42*s,-37,()=>{
          c.rotate(s*.31);ray(0,-24,0,-112,bark,10);
          for(let i=0;i<6;i++)bar(-6,-94+i*11,12,2,cream);
          for(const j of [-9,9])dot(j,-102,5,light);
          shape([[-20,18],[-13,-14],[-22,-44],[0,-27],[19,-48],[10,-20],[21,12],[0,30]],body);
          dot(0,-8,8,ink);
        });
      }
      ray(0,-9,0,-83,silver,7);box(-25,-12,50,10,fog);
      arch(0,-68,24,48,silver);
      for(let i=0;i<7;i++)bar(-17,-124+i*7,34,4,tar);
      bar(-3,-128,6,52,silver);dot(0,-61,7,rust);
    },
    mirrors(){
      for(let i=-2;i<=2;i++){
        const x=i*29,y=-144+Math.abs(i)*16;
        box(x-14,y+16,28,-y-23,body);
        for(const s of sides)for(let k=y+22;k<-12;k+=17)bar(x+s*12-1,k,3,9,white);
        pane(x-9,y+22,18,-y-36);shape([[x-15,y+16],[x,y],[x+15,y+16]],body);
        bulbs(x-9,y+13,3,9,0);
      }
      step(0,0,75,1);
    },
    camera(){
      for(const x of [-41,0,41])ray(0,-61,x,-4,silver,6);
      box(-65,-95,81,54,body);box(-56,-86,62,36,tar);
      rim(-42,-53,7,4,light);dot(-12,-63,6,rust);
      for(const x of [-50,-1])rim(x,-114,24,5,fog);
      box(18,-77,26,21,tar);shape([[36,-77],[67,-91],[67,-42],[36,-56]],trim);
      box(66,-97,8,59,night);bar(-51,-79,19,5,light);
    },
    bulb(){
      for(const s of sides)plank(s*62-7,-146,14,139);
      plank(-77,-149,154,14);pen([[-37,-140],[-24,-126],[-5,-132],[0,-110]],ink,4);
      ell(0,-12,54,11,haze,null);glow(c,0,-65,72,light);
      dot(0,-64,28,light);box(-13,-106,26,22,fog);
      for(const y of [-102,-94])bar(-13,y,26,3,silver);
      pen([[-10,-86],[-8,-52],[0,-66],[8,-52],[10,-86]],white,3);
      ell(-16,-71,4,9,cream,null);
    },
    subway(){
      for(const x of [-41,41])ray(x,-6,x,-33,silver,10);
      arch(0,-18,65,56,fog);box(-63,-111,126,82,silver);
      box(-61,-61,122,28,body);box(-24,-134,48,18,tar);bulbs(-13,-125,4,9,0);
      for(const x of [-43,0,43])pane(x-15,-105,30,34);
      for(const s of sides){dot(s*46,-46,8,light);box(18*s-2,-108,4,76,fog);}
      box(-16,-57,32,5,white);bar(-62,-24,124,5,tar);
    },
    hangar(){
      arch(0,-9,74,45,body);arch(0,-9,63,45,silver);arch(0,-9,55,45,shadow);
      for(let i=-6;i<=6;i++)bar(i*9,-94,4,23,fog);
      pen([[-47,-43],[0,-69],[47,-43]],cream,7);dot(0,-50,17,silver);
      for(const s of sides){plank(59*s-12,-74,24,65,body);dot(s*33,-29,7,tar);}
      ray(-12,-78,12,-21,wood,6);dot(0,-51,7,light);
    },
    spoon(){
      plank(-67,-108,134,99);box(-74,-113,148,13,cream);
      box(-61,-91,122,41,bark);for(let i=0;i<7;i++) {
        const x=i*17-52;bar(x-1,-73,3,21,silver);ell(x,-80,6,9,white);
      }
      plank(-65,-62,130,27,body);box(-12,-53,24,6,light);
      at(c,0,-86,()=>{c.rotate(.56);ray(0,-21,0,96,silver,8);ell(0,-35,16,29,silver);ell(-4,-37,8,19,white,null);});
    },
    blind(){
      shape([[-78,-109],[-46,-138],[48,-138],[78,-109]],body);
      for(const i of [-1,0,1]) {
        pane(i*45-21,-108,42,99);
        for(let j=0;j<6;j++)box(i*45-22,-106+j*10,44,9,j%2?fog:silver);
      }
      for(const s of sides)shape([[s*3,-130],[s*31,-147],[s*31,-117]],rust);
      dot(0,-130,10,light);glow(c,0,-130,21,'#fd3a3388');
    },
    glass(){
      box(-73,-119,146,111,road);
      for(const i of [-1,0,1]){
        pane(i*46-17,-112,34,97);for(let j=-1;j<2;j++)dot(i*46+j*9,-49,3,silver);
      }
      for(const x of [-70,-23,23,70])for(let i=0;i<10;i++)box(x-4,-115+i*10,8,10,bark);
      box(-77,-34,154,12,wood);bar(-76,-34,151,3,copper);
    },
    rose(){
      shape([[-61,-8],[-61,-96],[0,-154],[61,-96],[61,-8]],body);
      for(const s of sides){
        lintel(s*59,98);shape([[s*45,-97],[s*59,-143],[s*74,-97]],tar);
        arch(s*59,-28,6,42,light);
      }
      portal(0,-6,16,28);dot(0,-88,37,tar);
      for(let i=0;i<8;i++)at(c,0,-88,()=>{c.rotate(i*TAU/8);ell(0,-20,7,14,i%2?trim:body,cream,1);});
      dot(0,-88,9,light);step(0,0,46,2);
    },
    clock(){
      box(-62,-46,124,39,body);bulbs(-39,-28,9,10,0);
      dot(0,-95,50,ink);dot(0,-95,46,cream);
      for(let i=0;i<12;i++)dot(39*Math.sin(i*TAU/12),-95+39*Math.cos(i*TAU/12),2,road);
      for(const s of sides)at(c,0,-95,()=>{
        c.scale(s,s);
        pen([[-24,-8],[-16,-24],[10,-28],[22,-14]],body,6);
        shape([[9,-8],[27,-5],[29,-26]],body);
      });
      dot(0,-95,5,body);pen([[64,-15],[52,-35],[72,-46],[57,-56],[68,-68]],silver,5);
      box(52,-80,24,14,light);
    },
    stairs(){
      box(-66,-125,132,88,night);
      for(const s of sides){
        for(let i=0;i<5;i++) {
          const x=s*(25+i*9);
          shape([[x-10,-124],[x+10,-124],[s*63,-44],[s*46,-46]],i%2?wood:body);
        }
        ray(s*68,-15,s*43,-77,silver,5);
        dot(s*43,-77,6,white);
      }
      step(0,-4,74,6);bulbs(-57,-133,7,19,0);
    },
    fir(){
      for(const s of sides)at(c,s*53,0,()=>{c.rotate(-s*.18);spruce(0,0,1.04);});
      plank(-58,-117,116,22);
      for(const s of sides){
        for(let i=0;i<4;i++)ray(39*s+i*3,-121,32*s+i*4,-92,cream,2);
        bar(24*s,-99,3,28,silver);box(24*s-12,-77,24,29,tar);dot(24*s,-63,9,light);
      }
      wire(-42,-94,14,0);
    },
    freezer(){
      for(const x of [-55,-30,39,62])hoops(x,-20,13,silver);
      box(-74,-113,144,82,silver);
      for(const x of [-59,-12]){
        pane(x,-99,42,48);
        for(let i=0;i<7;i++)shape([[x+i*6,-99],[x+2+i*6,-82+i%3*7],[x+6+i*6,-99]],white,null);
      }
      box(36,-103,26,63,fog);
      for(const y of [-86,-55])rim(48,y,11,5,light);
      pen([[-62,-48],[-53,-35],[34,-35],[43,-49]],body,5);
    },
    chapel(){
      box(-55,-78,110,66,bark);shape([[-68,-69],[0,-114],[68,-69]],pine);
      for(let i=0;i<5;i++)bar(-53,-63+i*10,106,2,wood);
      box(-22,-139,44,52,rust);shape([[-33,-135],[0,-155],[33,-135]],pine);
      for(const x of [-13,0,13])arch(x,-99,5,24,cream);
      portal(0,-10,17,29);step(0,0,40,2);
      for(const s of sides){
        const x=s*46;
        box(x-6,-75,12,53,copper);ell(x,-53,14,19,rust);ell(x,-53,5,18,light,null);
        for(let i=-1;i<2;i++)bar(x+i*5,-34,3,14,light);
      }
    },
    vine(){
      for(const s of sides)lintel(s*60,119);
      box(-72,-130,144,18,fog);panel(0,-17,1.03);step(0,0,61,3);
      for(let j=0;j<7;j++){
        const x=-67+22*j;
        pen([[x,-134],[x+14,-119],[x,-114],[x-8,-97+j%4*11]],pine,5);
        for(let i=0;i<=j%4;i++)ell(x-i*3,-100+i*10,8,4,i%2?leaf:lime);
      }
    },
    firewatch(){
      for(const s of sides)ray(s*36,-103,s*46,-3,wood,7);
      cross(-38,-94,78,87,bark);
      plank(-55,-146,110,54);shape([[-68,-142],[-43,-162],[44,-162],[68,-142]],pine);
      for(let i=-1;i<2;i++)pane(i*34-14,-136,28,30);
      plank(-61,-98,122,10);rails(-59,-92,9,15,21,silver);
      pen([[-52,-91],[37,-47],[-58,-3]],ink,11);pen([[-52,-91],[37,-47],[-58,-3]],wood,7);
      dot(51,-126,7,light);glow(c,51,-126,27,haze);
    },
    mission(){
      shape([[-61,-12],[-61,-83],[-31,-93],[-24,-128],[-12,-128],[-12,-115],[12,-115],[12,-128],[24,-128],[31,-93],[61,-83],[61,-12]],cream);
      arch(0,-77,17,18,body);bell(0,-81);arch(0,-18,25,31,bark);arch(0,-18,20,29,shadow);
      step(0,0,57,4);
      for(const s of sides) {
        pen([[21*s,-126],[17*s,-109],[36*s,-91],[34*s,-78],[40*s,-68]],bark);
        for(let j=0;j<5;j++)ell(s*(35+j*6),-77+j*11,9,5,j%2?pine:leaf);
      }
    },

    // Street furniture uses the local pigments and the same contact plane.
    amp(){
      box(-59,-93,118,86,body);box(-52,-68,104,57,tar);bulbs(-44,-81,9,11,0,trim);
      for(let i=0;i<10;i++)bar(-48,-65+i*5,96,2,fog);
      box(-17,-98,34,6,silver);
    },
    arch(){
      for(const s of sides)lintel(s*56,109);
      box(-73,-119,146,19,body);wire(-63,-100,18,0,8);bulbs(-60,-110,11,12,0);
    },
    booth(){
      plank(-54,-93,108,87,body);pane(-44,-79,88,38);box(-63,-42,126,9,wood);
      for(let j=-4;j<=4;j++){
        const x=j*15;
        box(x-7,-114,15,25,j%2?cream:body);ell(x,-89,7,6,j%2?cream:body);
      }
      box(-58,-122,116,9,trim);
    },
    candles(){
      for(let i=-2;i<=2;i++){
        const x=i*27,h=80-16*Math.abs(i);
        box(x-8,-h,16,h-9,cream);bar(x+3,-h,4,h-9,copper);
        ell(x,-h-12,7,12,light);dot(x,-h-8,4,white,null);glow(c,x,-h-14,22,haze);
      }
      box(-72,-11,144,7,copper);
    },
    car(){
      chassis(47);shape([[-66,-51],[-49,-86],[40,-86],[66,-51]],body);
      shape([[-54,-54],[-42,-81],[35,-81],[54,-54]],trim);bar(0,-80,3,28,tar);
      pen([[-40,-59],[-21,-75]],white,3);
    },
    cart(){
      for(const x of [-39,41])rim(x,-20,17,6,silver);
      ray(40,-29,72,-93,bark,7);
      shape([[-73,-80],[-50,-29],[46,-29],[62,-80]],body);box(-75,-85,141,8,light);
      for(let i=0;i<3;i++)bar(-46,-73+i*12,89,5,night);
    },
    chest(){
      box(-58,-55,116,49,bark);shape([[-58,-56],[-58,-69],[-44,-82],[45,-82],[58,-69],[58,-56]],wood);
      for(const x of [-42,36])box(x,-81,10,75,copper);box(-10,-61,20,23,light);dot(0,-53,4,tar);
    },
    case(){this.chest();box(-20,-94,40,10,body);bar(-11,-90,22,6,night);},
    cell(){
      for(const x of [-40,0,40]) {
        box(x-10,-96,20,14,silver);box(x-18,-83,36,73,night);
        for(let i=0;i<5;i++)bar(x-12,-27-i*12,24,9,i<3?trim:body);
      }
      box(-66,-14,132,8,fog);
    },
    crate(){
      for(const [x,y] of [[-67,-56],[-21,-107],[5,-64]]) {
        plank(x,y,62,54);cross(x+6,y+4,50,44,copper);box(x+18,y+13,26,14,cream);
      }
    },
    deck(){
      box(-72,-70,144,62,body);box(-68,-81,136,68,tar);hoops(-23,-48,32,trim);
      for(let i=0;i<4;i++){
        bar(19+i*12,-71,3,47,silver);bar(16+i*12,-53+i%2*17,9,6,light);
      }
      pen([[-59,-73],[-57,-51],[-32,-39]],white,4);
    },
    dish(){
      ray(0,-5,0,-77,silver,12);box(-41,-13,82,10,fog);
      at(c,0,-80,()=>{
        c.rotate(-.53);ell(0,0,61,29,body);ell(0,-9,61,26,silver);
        ray(-51,-4,0,-45,fog,3);ray(51,-4,0,-45,fog,3);dot(0,-45,8,light);
      });
    },
    drum(){
      for(const x of [-42,42,0]){
        const y=x?-93:-82;
        box(x-21,y,42,69,body);ell(x,y,21,9,road);dot(x+5,y,4,silver);
        for(const h of [13,47])box(x-22,y+h,44,6,fog);ell(x,y+69,21,6,body);
      }
    },
    drumkit(){
      for(const s of sides) {
        const x=s*47;
        ray(x,-4,x,-118,silver);ell(x,-108,28,8,copper);
        box(x-18,-88,36,37,body);ell(x,-88,18,7,cream);
      }
      dot(0,-51,44,body);dot(0,-51,39,cream);dot(0,-51,14,ink);
    },
    fence(){rails(-65,-8,6,26,83,body);},
    flowers(){
      for(let j=-4;j<=4;j++) {
        const x=j*15,y=-82+17*(j%2);
        ray(x,-25,x,y,pine,3);dot(x,y,10,j%2?light:body);dot(x,y,4,cream);
        ell(x+6,-42,10,6,leaf);
      }
      plank(-71,-34,142,29,wood);
    },
    grill(){
      for(const s of sides)ray(s*31,-3,s*13,-57,silver,6);
      ell(0,-63,61,34,body);ell(0,-78,60,21,tar);
      for(let i=-4;i<=4;i++)bar(i*10,-90,3,25,silver);
      for(let i=-1;i<=1;i++)pen([[i*29,-90],[i*29+6,-105],[i*29-4,-126]],haze,6);
    },
    hat(){
      ell(0,-24,72,21,body);box(-44,-86,88,62,body);
      ell(0,-86,44,14,light);box(-46,-46,92,16,trim);dot(0,-38,7,copper);
    },
    house(){
      plank(-64,-94,128,88,body);shape([[-76,-86],[-23,-136],[37,-136],[76,-86]],road);
      box(-75,-90,150,9,light);portal(0,-8,16,43);
      for(const x of [-54,30]){pane(x,-67,24,37);bar(x,-50,24,2,cream);}
    },
    key(){
      at(c,0,-50,()=>{
        c.rotate(-.52);box(-36,-6,93,15,copper);
        for(const x of [25,47])box(x,-19,10,18,copper);
        dot(-41,0,26,light);dot(-41,0,13,night);bar(-12,-4,64,3,cream);
      });
    },
    lab(){
      box(-60,-91,120,79,body);panel(0,-22,.83);
      box(-65,-30,130,21,fog);bulbs(-51,-20,10,11,0,trim);
    },
    lamp(){
      for(const x of [-43,0,43]){
        const h=x?78:110;
        ray(x,-7,x,-h,silver,7);box(x-16,-h-12,32,31,tar);dot(x,-h,13,light);
        glow(c,x,-h,31,haze);box(x-17,-14,34,10,body);
      }
    },
    lens(){
      for(const x of [-36,36])ray(0,-65,x,-4,silver,6);
      at(c,0,-82,()=>{
        c.rotate(-.4);box(-66,-7,42,14,shadow);box(-45,-15,96,30,body);
        box(39,-24,20,48,light);ell(58,0,8,23,trim);
      });
    },
    mushroom(){
      for(const [x,h] of [[-48,50],[34,77],[-7,41]]){
        box(x-9,-h,18,h-4,cream);ell(x,-h,28,19,body);dot(x-7,-h-6,5,white);dot(x+13,-h,3,cream);
      }
    },
    nut(){
      ell(0,-57,46,53,wood);ray(0,-80,22,-137,bark,9);ell(0,-90,56,30,bark);
      for(let j=0;j<3;j++)for(let i=-3;i<=3;i++)ell(i*14,-107+j*16,9,8,j%2?bark:wood);
      pen([[-27,-57],[-21,-30]],cream,4);
    },
    palm(){
      for(const s of sides){
        const x=s*34,y=s>0?-90:-131;
        trunk(x,-3,-y-3);
        for(let i=0;i<7;i++)at(c,x,y,()=>{
          c.rotate(i*TAU/7);shape([[0,0],[-13,-25],[0,-53],[9,-29]],i%2?lime:leaf);
        });
        dot(x,y,8,bark);
      }
    },
    paper(){
      for(const x of [-64,64])ray(x,-5,x,-116,fog,4);
      box(-66,-111,132,99,white);box(-73,-117,146,8,silver);bar(-65,-20,130,7,trim);
    },
    pick(){
      shape([[-58,-85],[-45,-107],[0,-116],[45,-107],[58,-85],[49,-53],[0,-3],[-49,-53]],light);
      shape([[-41,-83],[0,-99],[41,-83],[0,-25]],body);dot(0,-76,12,road);
    },
    pine(){spruce(-37,-6,.8);spruce(40,-3,.72);spruce(0,-1);},
    plant(){
      for(let i=-3;i<=3;i++)at(c,0,-42,()=>{c.rotate(i*.42);ell(0,-33,12,41,i%2?pine:leaf);bar(0,-61,2,58,lime);});
      box(-30,-44,60,37,body);box(-37,-46,74,10,light);
    },
    pool(){
      ell(0,-27,74,25,silver);ell(0,-32,67,18,blue);
      box(-14,-76,28,45,road);ell(0,-79,48,17,silver);ell(0,-84,39,10,trim);dot(0,-96,9,cream);
      for(const x of [-38,38])bar(x,-75,3,44,white);
    },
    pot(){
      box(-54,-61,108,51,body);ell(0,-65,56,17,silver);box(-12,-90,24,11,tar);
      for(const x of [-72,54])box(x,-54,18,10,night);
      bar(-44,-45,6,28,cream);
    },
    pump(){
      box(-30,-91,60,81,body);ell(0,-92,30,20,light);box(-32,-94,64,11,body);
      for(const x of [-52,30])box(x,-72,22,27,body);
      hoops(0,-53,19,silver);box(-41,-18,82,12,fog);
    },
    radio(){
      ray(27,-69,59,-148,silver,3);dot(59,-148,5,light);
      box(-61,-90,122,81,body);pane(-50,-76,64,17);
      for(let i=0;i<5;i++)bar(-49,-49+i*6,63,3,tar);
      for(const y of [-67,-34])hoops(37,y,13,silver);
    },
    raft(){
      shape([[-77,-55],[-60,-12],[47,-12],[77,-55]],body);
      ell(0,-53,75,22,wood);ell(0,-53,67,16,bark);
      for(const x of [-32,32])bar(x,-68,10,30,copper);
      ray(-53,-31,39,-86,cream,5);
    },
    rock(){
      for(const [x,h] of [[-32,73],[41,59],[6,42]]) {
        shape([[x-38,-5],[x-32,-h*.61],[x-17,-h],[x+17,-h+6],[x+33,-4]],fog);
        shape([[x-32,-h*.61],[x-17,-h],[x+17,-h+6],[x+5,-h*.51]],silver,null);bar(x-21,-h,31,5,leaf);
      }
    },
    scale(){
      box(-44,-45,88,36,body);dot(0,-41,28,cream);pen([[0,-41],[13,-52]],rust,4);
      box(-62,-85,124,12,fog);ell(0,-89,64,11,silver);
    },
    screen(){box(-40,-20,80,13,silver);panel(0,-12,1.27);},
    shed(){
      box(-62,-102,124,94,road);box(-72,-110,144,17,body);
      plank(-46,-86,92,77);cross(-41,-81,82,66,bark);bar(-3,-85,6,77,copper);
    },
    sink(){
      box(-68,-62,136,56,silver);ell(0,-65,68,22,white);ell(0,-66,53,16,blue);
      pen([[-43,-75],[-43,-117],[6,-117],[6,-98]],ink,11);
      pen([[-43,-75],[-43,-117],[6,-117],[6,-98]],silver,7);dot(6,-83,5,trim);
    },
    solar(){
      box(-20,-55,40,47,fog);box(-69,-103,138,69,night);
      for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)bar(-8+19*i,-98+j*20,16,17,j%2?body:trim);
      pen([[-46,-38],[7,-100]],haze,8);
    },
    speaker(){
      box(-51,-126,102,118,body);box(-45,-119,90,104,tar);
      hoops(0,-52,32);for(const x of [-19,19])hoops(x,-100,16,light);
    },
    stove(){
      box(-59,-103,118,94,body);pane(-42,-64,84,42);box(-46,-65,92,6,silver);
      for(const x of [-39,-12,12,39])dot(x,-83,7,cream);
      for(const x of [-29,29])ell(x,-109,24,8,tar);
    },
    tank(){
      ell(0,-19,48,13,fog);box(-47,-125,94,108,silver);
      ell(0,-124,47,18,body);
      for(const y of [-89,-43])box(-51,y,102,9,fog);
      bar(-32,-111,7,79,white);box(15,-113,13,72,night);bar(18,-78,7,34,trim);
    },
    target(){
      for(const x of [-44,0,44]){ray(x,-8,x,x?-61:-99,wood);hoops(x,x?-61:-99,24,body);}
    },
    tent(){
      shape([[-76,-8],[-10,-128],[42,-128],[76,-8]],body);
      shape([[-76,-8],[-10,-128],[45,-8]],road);shape([[-42,-8],[-10,-81],[14,-8]],night);
      bar(-58,-22,81,5,light);
    },
    tower(){
      for(let j=0;j<3;j++)cross(-31,-42-j*38,62,38,silver);
      for(const x of [-31,31])box(x-4,-132,8,126,fog);
      box(-43,-136,86,14,body);dot(0,-144,9,light);glow(c,0,-144,26,haze);
    },
    tree(){trunk(0,0,109);for(const x of [-32,32])ray(0,-34,x,-85,bark,8);crown(0,-76,1.24);},
    tube(){
      for(const [tint,w] of [[tar,43],[body,37],[silver,15]])pen([[-46,-9],[-46,-84],[45,-84],[45,-9]],tint,w);
      for(const x of [-46,45])for(const y of [-47,-19])box(x-22,y,44,9,fog);
    },
    valve(){this.tube();rim(0,-78,33,7,light);},
    van(){
      chassis(44);box(-65,-123,130,72,body);pane(-56,-110,112,47);
      bar(-3,-110,6,47,tar);box(-30,-129,60,9,light);
    },
    vent(){
      box(-73,-77,146,68,fog);
      for(const x of [-36,36])rim(x,-43,31,7,silver);
      box(-73,-89,146,10,body);
    },
    web(){
      for(let i=0;i<8;i++)ray(0,-63,64*Math.sin(i*TAU/8),-63+62*Math.cos(i*TAU/8),cream,2);
      for(let i=1;i<=3;i++)dot(0,-63,i*16,null,silver);
    },
    wheel(){
      for(const x of [-55,55])ray(x,-3,0,-99,fog,5);
      dot(0,-83,61,null,body,8);
      for(let i=0;i<9;i++){
        const x=62*Math.sin(i*TAU/9),y=-83+62*Math.cos(i*TAU/9);
        pen([[0,-83],[x,y]],cream);box(x-9,y,18,14,i%2?light:body);
      }
      dot(0,-83,11,trim);
    }
  };
}

// Substrates continue the biome beyond the central hub. The colours describe
// background, paving, architecture, signal lamps and the reflected sky.
function surface(c,style,[night,road,body,light,trim]) {
  rect(c,0,-FOOT,1878,1128,night);
  const organic=style==='grass'||style==='ember'||style==='cellar';
  if(organic){
    for(let i=0;i<690;i++){
      const x=(i*449)%1880,y=(i*161)%1114;
      oval(c,x,y,17+i%28,8+i%17,(i%3?body:road)+'3a');
      if(style==='grass'){
        line(c,[[x-7,y-7],[x,y],[x+5,y-11]],trim+'66',2);
        if(i%6===0)oval(c,x-4,y,5,3,light+'bb');
      }else if(i%4===0)line(c,[[x-16,y-9],[x-3,y],[x-8,y+5],[x+8,y+16]],shadow+'99',3);
    }
  }else if(style==='circuit'){
    for(let i=0;i<72;i++){
      const x=(i*446)%1840,y=(i*156)%1130;
      line(c,[[x-100,y-112],[x-47,y-112],[x,y-65],[x,y]],trim+'33',3);
      oval(c,x,y,8,8,body+'88',trim+'66');
    }
    for(let j=1;j<=6;j++)oval(c,820,512,j*172,j*117,null,trim+'33',4);
  }else {
    const w=style==='board'?130:style==='paper'?190:style==='asphalt'?246:65;
    const h=style==='board'?26:style==='asphalt'?198:w;
    for(let y=-h,j=0;y<1130;y+=h,j++)for(let x=j%2&&w!==h?-w/2:0;x<1880;x+=w){
      rect(c,x+1,y+1,w-3,h-3,road+'40');
      rect(c,x+2,y+2,w-6,2,white+'27');rect(c,x+2,y+2,2,h-5,white+'20');
      if(style==='stained')poly(c,[[x,y],[x+w/2,y+h/2],[x,y+h]],(j%2?light:trim)+'45',null);
      if(style==='board'||style==='asphalt')for(const s of sides)oval(c,x+w/2+s*(w/2-9),y+h/2,3,3,shadow+'88');
      if(style==='tile'||style==='track')poly(c,[[x,y-8],[x-8,y],[x,y+8],[x+8,y]],body,null);
    }
  }
  for(let i=0;i<3800;i++)rect(c,(i*607)%1871,(i*317)%1111,2+i%8,2,i%2?white+'19':shadow+'27');
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const {style,colours,plots}=surveys[room.universe];
  const [ ,road,body,light,trim]=colours;
  const centre=plots[0][0];
  const roads=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.rect(4,-FOOT,1873,1128);c.clip();
  surface(c,style,colours);
  for(const [x,y,w,h] of plots){
    const base=y+h/2;
    oval(c,x+14,base,w*.71,24,shadow+'55');
    glow(c,x,base-12,w*.8,light+'57');
  }
  for(const [extra,col] of [[22,shadow+'77'],[14,ink],[8,body],[4,light],[0,road]])
    for(const p of roads)line(c,p.points,col,p.width+extra);
  c.lineCap='butt';
  for(const p of roads)for(let k=1;k<p.points.length;k++){
    const [x,y]=p.points[k-1],[u,v]=p.points[k];
    const len=Math.hypot(u-x,v-y),w=p.width/2;
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      if(style==='track')for(const s of sides)rect(c,1,w*s*.55,len,3,silver);
      const step=style==='board'?22:33;
      for(let d=step*.5,i=0;d<len-5;d+=step,i++){
        if(style==='board'||style==='track')rect(c,d,-w,style==='board'?2:6,w*2,ink+'55');
        if(style==='tile'||style==='stained'){
          rect(c,d,-w,1,w*2,ink+'50');
          if(style==='stained')poly(c,[[d,-w],[d-13,0],[d,w],[d+13,0]],(i%2?body:trim)+'66',null);
        }
        if(style==='asphalt'&&i%2)rect(c,d-10,-2,20,4,cream+'cc');
        if(style==='circuit'&&i%3===0)line(c,[[d-9,-8],[d,0],[d-9,8]],trim+'74',2);
        for(const s of sides){
          const y=s*(w-6);
          if(style==='grass'||style==='cellar') {
            oval(c,d,y,3+i%5,2+i%3,ink+'56');
            if(i%3===0)oval(c,d+9,y-6*s,3,3,cream+'77');
          }else if(style==='ember'){
            rect(c,d-5,y,9,3,light);
            glow(c,d,y,12,light+'77');
          }else if(style==='paper') {
            if(i%3===0)rect(c,d-7,y,14,4,body);
          }else rect(c,d-2,y-2,5,4,i%2?ink+'80':trim);
        }
      }
    });
  }
  // The token set into the pavement quotes the focal prop. It stays below
  // walking and aim cues, with a different silhouette for each arrival.
  const key=plots[0][4];
  at(c,centre,611,()=>{
    c.globalAlpha=.52;
    const ring=(x,y,w,h,col=light)=>oval(c,x,y,w,h,null,col,3);
    const trace=(pts,col=trim,w=3)=>line(c,pts,col,w);
    const stud=(x,y,r=5,col=light)=>oval(c,x,y,r,r,col);
    const radial=(n,paint)=>{for(let i=0;i<n;i++)at(c,0,0,()=>{c.rotate(i*TAU/n);paint(i);});};
    switch(key){
      case 'woofer':
        for(const s of sides)for(let i=1;i<=3;i++)ring(s*84,0,i*35,i*21,i%2?light:trim);
        break;
      case 'milk':
        for(const y of [-27,27]){
          trace([[-145,y],[145,y]],cream,5);
          for(let x=-144;x<=144;x+=24)trace([[x,y-12],[x,y+12]]);
        }
        break;
      case 'treehouse':
        for(let i=0;i<5;i++) {
          const x=(i-2)*56,y=28*Math.cos(i*1.6);
          oval(c,x,y,9,13,light);oval(c,x,y-9,11,6,bark);trace([[x,y-12],[x+5,y-21]],bark);
        }
        break;
      case 'pumpkin':
        for(const x of [-111,-56,0,56,111]){
          const y=29*Math.cos(x/37);
          poly(c,[[x,y-17],[x+11,y],[x,y+17],[x-11,y]],light,ink);
          stud(x,y,4,white);
        }
        break;
      case 'planet':
        for(const s of sides)at(c,0,0,()=>{c.rotate(s*.31);ring(0,0,155,53);stud(-89,s*43,7,trim);});
        ring(0,0,42,42,trim);break;
      case 'water':
        for(const s of sides)for(const d of sides)at(c,0,0,()=>{
          c.scale(s,d);c.rotate(.36);ring(87,0,87,18,trim);trace([[5,0],[161,0]],white);
        });
        break;
      case 'zeppelin':
        for(const x of [-123,-82,-41,0,41,82,123])trace([[x-11,34],[x+10,0],[x-11,-34]]);
        for(const s of sides)trace([[-161,s*43],[164,s*43]],cream);
        break;
      case 'mic':
        for(let i=0;i<3;i++){
          const a=167-18*i;
          trace([[-a,-53+i*6],[a,-53+i*6],[0,93-10*i],[-a,-53+i*6]],i%2?trim:light);
        }
        break;
      case 'mirrors':
        for(const x of [-129,-43,43,129])trace([[x-42,0],[x,-50],[x+42,0],[x,50],[x-42,0]],light);
        break;
      case 'camera':
        for(const s of sides)for(const j of sides)trace([[s*145,j*32],[s*145,j*67],[s*107,j*67]],body,7);
        ring(0,0,42,42,trim);break;
      case 'bulb':
        glow(c,0,0,140,light);
        for(const s of sides)trace([[s*17,-28],[s*43,-12],[s*30,26],[s*100,44],[s*142,16]],ink,4);
        break;
      case 'subway':
        for(const s of sides){
          trace([[-163*s,-44],[-88*s,-44],[57*s,47],[162*s,47]],silver,5);
          for(let j=0;j<7;j++)stud(s*(j*16+62),-61,3);
        }
        break;
      case 'hangar':
      case 'freezer':
        for(const s of sides) {
          trace([[s*128,62],[s*128,-61]],key==='hangar'?cream:trim,9);
          for(let j=0;j<=4;j++)trace([[s*103,53-26*j],[s*82,64-26*j]],key==='hangar'?body:white,6);
        }
        break;
      case 'spoon':
        for(const s of sides)at(c,0,0,()=>{c.rotate(s*.43);trace([[-112,0],[112,0]],silver,8);ring(s*104,0,34,17,white);});
        break;
      case 'blind':
      case 'glass':
      case 'stairs':
        for(const s of sides)for(let j=0;j<7;j++) {
          const h=key==='blind'?42:key==='glass'?18+7*j:61-7*j;
          rect(c,s*(24+j*22)-5,-h,10,h*2,j%2?trim:light);
        }
        break;
      case 'rose':
      case 'vine':
      case 'chapel':
        radial(key==='rose'?8:key==='vine'?6:12,i=>oval(c,0,-58,17,55,(i%2?trim:light)+'77',light,2));
        ring(0,0,47,47,trim);break;
      case 'clock':
        ring(0,0,80,80);radial(12,()=>trace([[0,-59],[0,-72]],white,6));
        trace([[-29,-33],[0,0],[62,-15]],light,6);break;
      case 'fir':
        for(const x of [-80,0,80])for(let i=0;i<3;i++)trace([[x-28,i*32],[x,-35+i*32],[x+28,i*32]],lime,5);
        break;
      case 'firewatch':
        for(let j=-4;j<=4;j++)at(c,j*37,Math.sin(j)*34,()=>{
          c.rotate(Math.cos(j)*.57);
          rect(c,-10,-6,12,10,copper);rect(c,6,-6,5,10,copper);
        });
        break;
      case 'mission':
        for(const s of sides)for(let j=0;j<5;j++)at(c,s*92,32,()=>{
          c.rotate((j-2)*.61);oval(c,0,-40,8,39,leaf,pine);
        });
        break;
    }
  });
  c.restore();
}

function barrier(c,open,colours) {
  const [,road,body,light,trim]=colours;
  const signal=open?trim:light;
  for(const s of sides){
    floor(c,s*67-11,-81,22,82,body);
    floor(c,s*67-13,-85,26,12,road);
    oval(c,s*67,-65,8,8,signal,ink);
    glow(c,s*67,-65,19,signal+'99');
    for(let i=0;i<3;i++)rect(c,s*67-7,-41+10*i,14,4,cream);
    if(open)line(c,[[s*44,-13],[s*30,-24],[s*44,-35]],signal,5);
  }
  if(!open){
    floor(c,-64,-49,128,24,body);
    for(let i=-54;i<55;i+=18)line(c,[[i-5,-27],[i+6,-47]],light,7);
    oval(c,0,-37,19,19,rust,ink);rect(c,-12,-40,24,6,white);
  }
}
function paint(c,prop,colours) {
  c.lineJoin='round';
  c.scale(prop.w/160,prop.id==='pass'?1:Math.min(1.34,prop.h/120));
  oval(c,0,-4,79,13,shadow+'77');
  if(prop.id==='pass')barrier(c,prop.opened,colours);
  else brushes(c,colours)[prop.id]();
}

const layers=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  const world=room.universe,colours=surveys[world].colours;
  const base=b.y+b.h/2,centre=Math.ceil(b.w/2)+65;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-252&&Math.abs(player.x-b.x)<=b.w/2+17)c.globalAlpha*=.39;
  if(player&&c.canvas?.ownerDocument) {
    let store=layers.get(c);
    if(store?.world!==world){store={world,tiles:new Map()};layers.set(c,store);}
    const key=b.id+(b.opened?'-open':'');
    let tile=store.tiles.get(key);
    if(!tile){
      tile=c.canvas.ownerDocument.createElement('canvas');
      tile.width=2*centre;tile.height=342;
      const brush=tile.getContext('2d');
      brush.translate(centre,297);paint(brush,b,colours);
      store.tiles.set(key,tile);
    }
    c.drawImage(tile,-centre,-297);
  }else paint(c,b,colours);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const {style,colours}=surveys[room.universe];
  const [,,,light,trim]=colours,t=reducedMotion?0:time;
  c.save();
  for(let i=0;i<42;i++){
    const wind=Math.sin(i+t*.83),x=54+(i*193)%1711+wind*19,y=(i*97+t*(16+i%4*6))%1022;
    if(style==='grass')oval(c,x,y,4+wind*2,2,(i%2?light:trim)+'a0');
    else if(style==='ember'||style==='cellar')glow(c,x,1050-y,6+3*wind,light+'ac');
    else if(style==='circuit'||style==='paper')line(c,[[x,y],[x+6,y-4]],trim+'93',2);
    else if(style==='board'&&i<9)oval(c,x,y,92,27,cream+'10');
    else rect(c,x,y,3,3,(i%2?light:cream)+'8a');
  }
  c.restore();
}

// plots = [centre x, centre y, width, depth, sprite key] in walking coordinates.
// The first two cross streets are the high course and its outer return.
const surveys={
  "Spoof Movie":{
    style:"asphalt",colours:["#30203e","#705264","#e45d75","#f8b456","#65ebee"],pass:1038,
    brief:"Les deux bretelles se croisent en X sous les caissons de South Central. Inscrire des marques de pneus au virage des voisins et des anneaux de basse sur les pavés du carrefour.",
    plots:[
      [818,441,310,148,"woofer"],
      [454,419,158,124,"car"],
      [1186,431,181,132,"grill"],
      [211,424,128,144,"palm"],
      [1550,431,216,99,"house"],
      [215,647,151,108,"crate"],
      [1612,640,148,111,"fence"],
      [314,929,163,92,"van"],
      [690,926,144,102,"deck"],
      [1111,926,142,88,"booth"],
      [1448,924,181,99,"speaker"]
    ],
    roads:[
      [[85,271],[226,120],[421,120],[602,292],[821,123],[1028,284],[1244,120],[1550,120],[1740,272]],
      [[85,271],[85,1040],[1740,1040],[1740,272]],
      [[332,120],[332,550]],
      [[1038,276],[1038,706]],
      [[1350,120],[1350,550]],
      [[85,550],[440,550],[665,772],[970,772],[1199,550],[1740,550]],
      [[85,790],[460,790],[682,558],[959,558],[1190,790],[1740,790]],
      [[820,558],[820,1040]],
      [[500,790],[500,1040]],
      [[1286,790],[1286,1040]]
    ],
    labels:{
      woofer:"Sono du quartier",
      car:"Coupé du cortège",
      grill:"Brasero de rue",
      palm:"Palmier des voisins",
      house:"Pavillon du croisement",
      crate:"Caisse de vinyles",
      fence:"Barrières de la fête",
      van:"Fourgon des musiciens",
      deck:"Platine des danseurs",
      booth:"Buvette des voisins",
      speaker:"Retour de scène"
    },
    relay:["Parade coupe","Street barbecue"],
    focus:"Mur de caissons noirs à deux grands cônes framboise sous un éventail de feux, petites membranes jumelles sur les ailes."
  },
  "Spy Fox":{
    style:"tile",colours:["#214760","#6597a3","#1f6599","#b1f6df","#ffc665"],pass:1352,
    brief:"Un quai en émail bleu clair sépare les cuves du laboratoire. Faire converger les rails à rouleaux au pied de la clayette et aligner la balance entre les sorties du sud.",
    plots:[
      [828,449,244,154,"milk"],
      [451,428,205,147,"tank"],
      [1183,422,143,126,"lab"],
      [211,387,138,121,"crate"],
      [1522,426,151,178,"van"],
      [192,652,119,107,"cart"],
      [1632,653,130,86,"valve"],
      [245,909,178,132,"shed"],
      [630,907,145,108,"tube"],
      [1145,921,138,148,"scale"],
      [1410,921,131,129,"radio"]
    ],
    roads:[
      [[83,114],[279,114],[449,286],[580,155],[802,155],[988,291],[1165,118],[1520,265],[1740,265]],
      [[83,114],[83,1040],[1740,1040],[1740,265]],
      [[332,168],[332,568]],
      [[622,155],[622,568]],
      [[1352,195],[1352,568]],
      [[1027,253],[1027,568]],
      [[83,568],[659,568],[820,728],[948,568],[1740,568]],
      [[83,803],[478,803],[668,736],[1100,736],[1230,806],[1740,806]],
      [[443,568],[443,1040]],
      [[820,728],[820,1040]],
      [[1264,568],[1264,1040]],
      [[1080,736],[951,869],[951,1040]]
    ],
    labels:{
      milk:"Quai des bouteilles",
      tank:"Cuve de réception",
      lab:"Poste de contrôle du quai",
      crate:"Caisses du matin",
      van:"Camion de la laiterie",
      cart:"Chariot du livreur",
      valve:"Vanne de distribution",
      shed:"Entrepôt réfrigéré",
      tube:"Conduite du convoyeur",
      scale:"Balance des expéditions",
      radio:"Récepteur de secours"
    },
    relay:["Receiving tank","Dock control unit"],
    focus:"Aligner cinq bouteilles de lait opaques à capsules de couleur dans une clayette à lattes de cuivre. Faire dépasser le goulot central."
  },
  "Squirrel with a Gun":{
    style:"grass",colours:["#244637","#a98e4c","#b26b31","#ffd158","#c4ef77"],pass:627,
    brief:"La pelouse du jardin s’ouvre sur deux fourches de terre blonde. Mettre la cime de la cabane au-dessus de leur jonction et jalonner le retour vers le bassin par des glands minuscules.",
    plots:[
      [846,439,284,141,"treehouse"],
      [475,461,190,126,"fence"],
      [1192,432,171,122,"tree"],
      [218,450,148,115,"house"],
      [1528,444,187,135,"shed"],
      [208,637,162,94,"mushroom"],
      [1629,639,128,95,"cart"],
      [365,919,198,119,"pool"],
      [687,895,112,92,"nut"],
      [1138,911,174,128,"flowers"],
      [1470,910,115,142,"crate"]
    ],
    roads:[
      [[88,208],[241,91],[477,271],[658,136],[943,254],[1172,102],[1372,275],[1597,139],[1740,224]],
      [[88,208],[88,1040],[1740,1040],[1740,224]],
      [[342,168],[342,559]],
      [[627,159],[627,675]],
      [[1028,198],[1028,685]],
      [[88,559],[412,559],[605,688],[820,560],[1036,690],[1291,559],[1530,566],[1740,566]],
      [[88,809],[420,803],[605,688],[835,788],[1036,690],[1299,801],[1740,801]],
      [[835,788],[820,910],[820,1040]],
      [[420,803],[562,899],[562,1040]],
      [[1299,801],[1344,903],[1285,1040]]
    ],
    labels:{
      treehouse:"Cabane des glands",
      fence:"Clôture du potager",
      tree:"Chêne du voisin",
      house:"Pavillon du jardin",
      shed:"Abri des outils",
      mushroom:"Champignons de la haie",
      cart:"Brouette de récolte",
      pool:"Bassin aux oiseaux",
      nut:"Gland du sous-bois",
      flowers:"Jardinière des grives",
      crate:"Réserve des noisettes"
    },
    relay:["Vegetable fence","Neighbour’s oak"],
    focus:"Sur un chêne fourchu, percher une maisonnette en forme de gland. Coiffer le balcon d’une cupule en écailles et suspendre une échelle en corde."
  },
  "Stan Helsing":{
    style:"asphalt",colours:["#232341","#5e4d72","#985088","#ff963b","#a6dcff"],pass:332,
    brief:"Sur deux chaussées indigo, laisser les guirlandes joindre les jardins au nord. Des repères orange découpent le losange du croisement, plus bas les veilleuses gardent une enveloppe violette.",
    plots:[
      [842,437,260,149,"pumpkin"],
      [495,426,187,171,"house"],
      [1192,417,166,135,"car"],
      [211,412,122,114,"tree"],
      [1500,414,214,119,"chapel"],
      [205,643,146,101,"fence"],
      [1608,669,138,99,"booth"],
      [265,907,205,122,"van"],
      [671,886,158,112,"candles"],
      [1100,933,152,125,"cart"],
      [1404,934,188,121,"pump"]
    ],
    roads:[
      [[91,215],[271,215],[418,94],[594,94],[777,265],[912,265],[1107,99],[1588,99],[1740,217]],
      [[91,215],[91,1040],[1740,1040],[1740,217]],
      [[332,165],[332,561]],
      [[1050,148],[1050,578]],
      [[1342,99],[1342,583]],
      [[91,561],[495,561],[709,695],[878,578],[1151,578],[1287,587],[1740,550]],
      [[91,745],[252,773],[491,773],[709,695],[880,789],[1114,789],[1287,723],[1531,809],[1740,809]],
      [[491,773],[491,1040]],
      [[878,578],[878,789],[820,902],[820,1040]],
      [[1114,789],[1244,901],[1244,1040]]
    ],
    labels:{
      pumpkin:"Arche aux citrouilles",
      house:"Maison aux bonbons",
      car:"Coupé du lotissement",
      tree:"Arbre des friandises",
      chapel:"Clocher de minuit",
      fence:"Palissade de la fête",
      booth:"Kiosque des farces",
      van:"Fourgon de livraison",
      candles:"Veilleuses du parc",
      cart:"Chariot des masques",
      pump:"Borne du carrefour"
    },
    relay:["Candy house","Neighbourhood coupe"],
    focus:"Trois citrouilles creusées en visages rieurs, queues torsadées vertes, sous une guirlande de fanions montés sur deux poteaux rayés."
  },
  "Stellar Dream — Safe Colony Mission":{
    style:"circuit",colours:["#081834","#245585","#437dc5","#60f6ff","#f6c873"],pass:1040,
    brief:"Tracer deux triangles de circulation bleu nuit sur le pont de Hope-1. Les anneaux orbitaux du hublot se prolongent sur la passerelle, les marques cyan sur les pistes latérales conduisent aux capteurs.",
    plots:[
      [838,437,289,145,"planet"],
      [449,426,205,145,"dish"],
      [1185,437,179,156,"lab"],
      [193,427,117,131,"tube"],
      [1513,440,165,146,"tank"],
      [192,653,122,107,"cell"],
      [1648,637,115,106,"crate"],
      [278,931,201,125,"solar"],
      [653,919,161,111,"radio"],
      [1108,922,135,118,"lens"],
      [1428,906,122,127,"valve"]
    ],
    roads:[
      [[90,282],[302,105],[545,105],[722,279],[857,127],[1095,127],[1239,277],[1544,277],[1740,104]],
      [[90,282],[90,1040],[1740,1040],[1740,104]],
      [[622,181],[622,568]],
      [[1040,127],[1040,568]],
      [[1350,277],[1350,568]],
      [[90,568],[647,568],[822,721],[985,568],[1740,568]],
      [[90,808],[456,808],[647,568],[985,568],[1185,808],[1740,808]],
      [[456,808],[638,734],[972,734],[1185,808]],
      [[822,721],[822,1040]],
      [[456,808],[456,1040]],
      [[1185,808],[1298,922],[1298,1040]],
      [[1426,568],[1426,808]]
    ],
    labels:{
      planet:"Baie de la planète bleue",
      dish:"Antenne du pont",
      lab:"Console des relevés",
      tube:"Conduite du sas",
      tank:"Réservoir de bord",
      cell:"Batterie de secours",
      crate:"Caisse des échantillons",
      solar:"Aile solaire repliée",
      radio:"Balise de navigation",
      lens:"Télescope des crêtes",
      valve:"Vanne du pont"
    },
    relay:["Bridge antenna","Survey console"],
    focus:"Globe océanique à bandes de nuages sous deux arceaux d’observation, cercles orbitaux inclinés et capteurs aux deux extrémités de la baie."
  },
  "Superhero Movie":{
    style:"tile",colours:["#303753","#605984","#ba556a","#ffd55f","#80e2fb"],pass:1354,
    brief:"Lier les terrasses d’Empire City par des passerelles à angle droit. Dessiner sous la citerne quatre formes d’ailes diaphanes dont les nervures se confondent avec les joints du zinc.",
    plots:[
      [807,450,225,164,"water"],
      [432,431,141,148,"vent"],
      [1179,453,168,132,"dish"],
      [211,405,132,107,"house"],
      [1540,428,157,99,"tower"],
      [197,653,105,108,"tube"],
      [1603,644,171,120,"fence"],
      [323,923,183,118,"solar"],
      [656,894,138,93,"radio"],
      [1086,916,120,110,"crate"],
      [1402,896,144,118,"lens"]
    ],
    roads:[
      [[84,98],[278,284],[533,284],[742,90],[1004,90],[1188,281],[1380,102],[1548,102],[1740,284]],
      [[84,98],[84,1040],[1740,1040],[1740,284]],
      [[331,284],[331,570]],
      [[608,214],[608,738]],
      [[1354,126],[1354,769]],
      [[84,570],[540,570],[540,738],[818,738],[818,566],[1123,566],[1123,769],[1422,769],[1422,562],[1740,562]],
      [[84,773],[540,773],[540,738]],
      [[818,738],[818,1040]],
      [[1422,769],[1740,769]],
      [[480,773],[480,1040]],
      [[1123,769],[1267,851],[1267,1040]],
      [[818,738],[968,801],[1123,769]]
    ],
    labels:{
      water:"Château d’eau des toits",
      vent:"Ventilateurs du toit",
      dish:"Parabole de la terrasse",
      house:"Local du gardien",
      tower:"Tour de télécommunication",
      tube:"Retour de vapeur",
      fence:"Balustrade des toits",
      solar:"Capteurs urbains",
      radio:"Émetteur de la presse",
      crate:"Malles du studio",
      lens:"Longue-vue du belvédère"
    },
    relay:["Rooftop fans","Terrace dish"],
    focus:"Réservoir de lattes cerclé de fer, toit conique rouge à paratonnerre, montants en croix au-dessus d’une échelle d’accès."
  },
  "Tanya the Evil":{
    style:"board",colours:["#354246","#857158","#906243","#ffdc9a","#a6dcdf"],pass:1042,
    brief:"La piste de bois ondule entre les bancs de nuages. Déployer l’enveloppe du dirigeable en travers de la vallée, dessiner les amarres vers le mât et maintenir le passage sous la nacelle dégagé.",
    plots:[
      [839,433,327,145,"zeppelin"],
      [430,394,168,109,"tower"],
      [1170,434,162,134,"shed"],
      [206,471,149,111,"pine"],
      [1534,436,187,172,"van"],
      [166,673,130,105,"fence"],
      [1611,651,147,100,"crate"],
      [268,903,141,93,"tent"],
      [679,931,147,134,"radio"],
      [1099,914,169,126,"lens"],
      [1404,911,183,104,"drum"]
    ],
    roads:[
      [[77,290],[224,132],[438,215],[622,91],[811,261],[1032,91],[1248,261],[1480,123],[1740,245]],
      [[77,290],[77,1040],[1740,1040],[1740,245]],
      [[606,102],[606,609]],
      [[1042,99],[1042,603]],
      [[1364,192],[1364,561]],
      [[77,584],[440,526],[743,678],[1196,565],[1420,560],[1740,564]],
      [[77,787],[603,787],[743,678],[920,807],[1214,790],[1420,701],[1740,807]],
      [[603,787],[479,911],[479,1040]],
      [[743,678],[820,822],[820,1040]],
      [[1214,790],[1284,922],[1284,1040]]
    ],
    labels:{
      zeppelin:"Dirigeable du Rhin",
      tower:"Mât du terrain",
      shed:"Hangar de toile",
      pine:"Sapins de la vallée",
      van:"Camion de liaison",
      fence:"Bastingage du talus",
      crate:"Caisses des pilotes",
      tent:"Tente du guet",
      radio:"Poste de liaison",
      lens:"Lunette des nuages",
      drum:"Fûts du dépôt"
    },
    relay:["Airfield mast","Canvas hangar"],
    focus:"Long fuseau à six coutures de toile crème, empennage en deux pointes, nacelle suspendue à des câbles fins sur un mât d’amarrage."
  },
  "Tenacious D":{
    style:"ember",colours:["#37172f","#824049","#b62746","#ffbd44","#d8a3fb"],pass:620,
    brief:"Les câbles et les deux diagonales de l’estrade dessinent un médiator. Ponctuer ses bords d’étincelles, laisser le centre clair sous le micro à ailettes et réserver un côté à la batterie.",
    plots:[
      [823,449,269,153,"mic"],
      [445,417,172,140,"speaker"],
      [1197,429,155,122,"drumkit"],
      [198,438,155,99,"booth"],
      [1508,430,197,135,"arch"],
      [218,648,156,117,"crate"],
      [1630,626,124,112,"radio"],
      [308,936,187,110,"van"],
      [671,914,136,117,"pick"],
      [1153,918,150,106,"deck"],
      [1470,904,122,148,"amp"]
    ],
    roads:[
      [[89,261],[253,106],[519,106],[733,285],[826,121],[1004,286],[1264,106],[1544,106],[1740,261]],
      [[89,261],[89,1040],[1740,1040],[1740,261]],
      [[620,190],[620,682]],
      [[1022,274],[1022,671]],
      [[1364,106],[1364,555]],
      [[89,555],[409,555],[820,803],[1200,555],[1740,555]],
      [[89,802],[574,802],[814,558],[1042,802],[1740,802]],
      [[409,555],[814,558],[1200,555]],
      [[814,558],[820,1040]],
      [[574,802],[500,898],[500,1040]],
      [[1042,802],[956,891],[956,1040]],
      [[1287,802],[1287,1040]]
    ],
    labels:{
      mic:"Micro du duel",
      speaker:"Baffle de gauche",
      drumkit:"Batterie du duel",
      booth:"Garde-robe de scène",
      arch:"Portique du rappel",
      crate:"Malle des câbles",
      radio:"Console du retour",
      van:"Fourgon de tournée",
      pick:"Médiator de pierre",
      deck:"Platine des répétitions",
      amp:"Ampli du rappel"
    },
    relay:["Left cabinet","Duel drums"],
    focus:"Micro ancien sur pied, calandre argentée à fentes et bouton rouge, flanqué de deux manches de guitare opposés et de flammes sur les côtés."
  },
  "Terrifier":{
    style:"tile",colours:["#271f43","#784185","#b02e47","#fcc476","#6bf5ee"],pass:1350,
    brief:"Sur les dalles violettes de la fête foraine, alterner trois losanges adjacents comme des reflets. Les pointes et les ampoules relient la grande roue au palais des glaces.",
    plots:[
      [859,431,243,162,"mirrors"],
      [470,452,169,129,"booth"],
      [1186,440,167,134,"wheel"],
      [206,428,140,131,"tent"],
      [1531,439,131,160,"arch"],
      [194,667,113,100,"fence"],
      [1630,652,131,119,"cart"],
      [312,920,173,144,"van"],
      [678,919,137,104,"lamp"],
      [1061,921,121,99,"target"],
      [1417,900,165,141,"speaker"]
    ],
    roads:[
      [[90,128],[276,278],[522,91],[707,278],[863,92],[1088,278],[1300,91],[1520,278],[1740,109]],
      [[90,128],[90,1040],[1740,1040],[1740,109]],
      [[332,235],[332,559]],
      [[632,202],[632,734]],
      [[1043,241],[1043,759]],
      [[1350,134],[1350,578]],
      [[90,559],[362,559],[552,803],[836,559],[1089,803],[1372,559],[1740,559]],
      [[90,803],[362,803],[552,559],[836,803],[1089,559],[1372,803],[1740,803]],
      [[836,803],[820,1040]],
      [[552,803],[452,944],[452,1040]],
      [[1089,803],[1255,924],[1255,1040]]
    ],
    labels:{
      mirrors:"Palais des glaces",
      booth:"Caisse de la fête",
      wheel:"Roue des reflets",
      tent:"Chapiteau des jeux",
      arch:"Portique aux fanions",
      fence:"File des visiteurs",
      cart:"Chariot à friandises",
      van:"Fourgon du manège",
      lamp:"Lampes des coulisses",
      target:"Cibles du stand",
      speaker:"Enceinte du bal"
    },
    relay:["Fair ticket booth","Reflection wheel"],
    focus:"Façade en éventail de cinq miroirs hauts et étroits, piédroits torsadés rouge et crème, ampoules dorées alignées au sommet de chaque fronton."
  },
  "The Amazing Patate Show":{
    style:"paper",colours:["#d5dce4","#fff6dc","#e79b58","#73bbcf","#e75669"],pass:613,
    brief:"Sur le plateau blanc cassé, construire un trapèze de prise de vue entre les projecteurs et le panneau. Ajouter des morceaux de ruban adhésif aux coins et un cercle de lumière devant l’objectif.",
    plots:[
      [810,430,245,152,"camera"],
      [453,421,187,154,"lamp"],
      [1192,435,147,168,"paper"],
      [195,440,98,94,"cart"],
      [1519,424,181,125,"speaker"],
      [211,652,128,113,"booth"],
      [1601,651,149,110,"crate"],
      [302,912,157,122,"deck"],
      [643,911,137,123,"hat"],
      [1134,925,143,116,"screen"],
      [1408,903,173,152,"plant"]
    ],
    roads:[
      [[83,253],[245,253],[418,99],[700,99],[828,226],[1004,226],[1134,101],[1497,101],[1740,253]],
      [[83,253],[83,1040],[1740,1040],[1740,253]],
      [[343,166],[343,567]],
      [[613,99],[613,567]],
      [[1046,186],[1046,567]],
      [[83,567],[1740,567]],
      [[83,808],[480,808],[727,567],[978,567],[1230,808],[1740,808]],
      [[480,808],[480,1040]],
      [[820,567],[820,1040]],
      [[1230,808],[1284,858],[1284,1040]],
      [[384,567],[384,808]],
      [[1434,567],[1434,808]]
    ],
    labels:{
      camera:"Caméra du plateau blanc",
      lamp:"Projecteurs du studio",
      paper:"Panneau de fond blanc",
      cart:"Chariot des accessoires",
      speaker:"Moniteur de prise",
      booth:"Loge du studio",
      crate:"Boîte de costumes",
      deck:"Table de montage",
      hat:"Chapeau de répétition",
      screen:"Viseur de contrôle",
      plant:"Plante en carton"
    },
    relay:["Studio lights","White backdrop"],
    focus:"Corps carré en métal orange sur trois pieds, deux grandes bobines ajourées, objectif conique et volet de cadrage bleu nuit."
  },
  "The Binding of Isaac: Rebirth":{
    style:"cellar",colours:["#3a282a","#79563d","#955c38","#eaca6f","#84ccc6"],pass:343,
    brief:"Construire une suite de pièces décalées en terre brune. Les cloisons s’interrompent aux changements de direction et le rond de lumière fait ressortir les fissures sous les poutres.",
    plots:[
      [847,458,258,122,"bulb"],
      [461,427,193,148,"shed"],
      [1160,436,194,163,"tube"],
      [195,437,96,152,"crate"],
      [1534,410,154,142,"stairs"],
      [221,645,168,113,"web"],
      [1595,649,152,130,"drum"],
      [303,886,170,135,"rock"],
      [640,897,183,120,"key"],
      [1082,916,117,131,"chest"],
      [1364,906,179,128,"candles"]
    ],
    roads:[
      [[85,101],[296,101],[296,263],[667,263],[667,105],[1070,105],[1070,260],[1419,260],[1419,102],[1740,102]],
      [[85,101],[85,1040],[1740,1040],[1740,102]],
      [[343,263],[343,557]],
      [[628,263],[628,668]],
      [[1358,260],[1358,667]],
      [[85,557],[456,557],[456,668],[806,668],[806,559],[1251,559],[1251,667],[1451,667],[1451,555],[1740,555]],
      [[85,749],[457,749],[457,668]],
      [[576,668],[576,785],[981,785],[981,666],[1251,666]],
      [[1251,666],[1251,773],[1740,773]],
      [[457,749],[457,1040]],
      [[820,785],[820,1040]],
      [[1205,666],[1205,1040]]
    ],
    labels:{
      bulb:"Ampoule du sous-sol",
      shed:"Cellier des provisions",
      tube:"Conduit des soupirs",
      crate:"Caisse de planches",
      stairs:"Escalier de la cave",
      web:"Toile du recoin",
      drum:"Vieux tonneaux",
      rock:"Tas de gravats",
      key:"Clé de cuivre",
      chest:"Coffre oublié",
      candles:"Bougies du seuil"
    },
    relay:["Food cellar","Whisper duct"],
    focus:"Ampoule nue en poire jaune avec filament en zigzag, câble lâche sous deux poutres basses. Marquer une tache lumineuse au sol."
  },
  "The Darkness":{
    style:"track",colours:["#101a31","#2c4354","#49537e","#de9544","#98e4c3"],pass:1036,
    brief:"Installer les quais de part et d’autre des rails parallèles. Dessiner deux aiguilles en biseau vers l’îlot central, carrelage bleu nuit et traînées d’ombre qui débordent de la rame.",
    plots:[
      [818,450,307,142,"subway"],
      [465,426,161,136,"booth"],
      [1176,424,119,164,"vent"],
      [203,443,151,154,"stairs"],
      [1512,455,167,150,"tower"],
      [206,663,128,109,"tube"],
      [1627,661,142,107,"fence"],
      [303,905,216,148,"cart"],
      [623,917,137,118,"lamp"],
      [1168,915,191,113,"screen"],
      [1454,914,122,126,"crate"]
    ],
    roads:[
      [[90,119],[310,119],[506,280],[720,280],[899,135],[1132,135],[1301,282],[1539,282],[1740,133]],
      [[90,119],[90,1040],[1740,1040],[1740,133]],
      [[339,143],[339,579]],
      [[611,280],[611,579]],
      [[1036,135],[1036,579]],
      [[1369,282],[1369,579]],
      [[90,579],[1740,579]],
      [[90,769],[500,769],[686,724],[1074,724],[1260,769],[1740,769]],
      [[480,579],[480,1040]],
      [[820,579],[820,1040]],
      [[1324,579],[1324,1040]],
      [[606,579],[775,724]],
      [[1158,579],[989,724]]
    ],
    labels:{
      subway:"Rame du dernier départ",
      booth:"Guichet de nuit",
      vent:"Extracteur du tunnel",
      stairs:"Escalier du quai",
      tower:"Signal de voie",
      tube:"Tuyau de vidange",
      fence:"Grille du quai",
      cart:"Chariot du personnel",
      lamp:"Veilleuses du quai",
      screen:"Tableau de départ",
      crate:"Bagages en consigne"
    },
    relay:["Night ticket window","Tunnel extractor"],
    focus:"Face avant d’une rame de métro bleu acier à trois baies vitrées. Portillon central à barre chromée et deux phares jaunes à ras des rails."
  },
  "The Expendables":{
    style:"board",colours:["#1e4849","#9f804c","#6e7549","#ffbf51","#9cebc3"],pass:633,
    brief:"Disposer les passerelles de Vilena autour de la cour salée. La pente des planches suit les deux rampes opposées et la piste rayée remonte vers la tôle du hangar.",
    plots:[
      [846,441,238,144,"hangar"],
      [479,436,155,164,"palm"],
      [1198,454,149,149,"tower"],
      [184,407,93,154,"van"],
      [1514,409,214,129,"shed"],
      [212,659,105,96,"drum"],
      [1618,645,133,91,"fence"],
      [241,914,134,124,"raft"],
      [596,911,202,113,"crate"],
      [1071,894,133,126,"radio"],
      [1441,925,160,108,"cart"]
    ],
    roads:[
      [[82,204],[248,114],[503,114],[714,260],[1094,260],[1255,100],[1529,100],[1664,209],[1740,209]],
      [[82,204],[82,1040],[1740,1040],[1740,209]],
      [[336,114],[336,570]],
      [[633,204],[633,744]],
      [[1366,100],[1366,543]],
      [[82,545],[307,545],[537,744],[1103,744],[1321,543],[1511,543],[1740,543]],
      [[82,805],[411,805],[537,744],[719,568],[1103,568],[1321,770],[1740,770]],
      [[411,805],[411,1040]],
      [[820,568],[820,1040]],
      [[1321,770],[1249,893],[1249,1040]],
      [[537,744],[537,770],[822,801],[961,1040]]
    ],
    labels:{
      hangar:"Hangar de Vilena",
      palm:"Palmiers du tarmac",
      tower:"Tour de la piste",
      van:"Navette de la cour",
      shed:"Entrepôt du quai",
      drum:"Bidons du port",
      fence:"Grille du ponton",
      raft:"Canot des pilotes",
      crate:"Bagages du départ",
      radio:"Radio du port",
      cart:"Remorque de piste"
    },
    relay:["Apron palms","Runway tower"],
    focus:"Large toiture cintrée en tôle nervurée. Deux battants olive ouverts sur un petit avion de fret à hélice immobile."
  },
  "The Horribly Slow Murderer":{
    style:"tile",colours:["#5d4d5e","#c1927f","#d16241","#f5d795","#71dbdd"],pass:1045,
    brief:"Exagérer l’échelle des meubles de la cuisine de Jack. Faire serpenter les allées comme deux anses de casserole et réserver le triangle sous le tiroir à un reflet argenté.",
    plots:[
      [859,431,225,164,"spoon"],
      [480,423,162,165,"sink"],
      [1193,434,161,126,"stove"],
      [201,440,158,149,"plant"],
      [1529,435,212,113,"tank"],
      [193,668,119,149,"scale"],
      [1619,652,124,128,"cart"],
      [313,931,218,101,"crate"],
      [679,932,159,97,"pot"],
      [1133,913,141,111,"radio"],
      [1433,927,190,118,"flowers"]
    ],
    roads:[
      [[78,275],[232,140],[432,97],[697,118],[875,267],[1034,277],[1309,130],[1556,133],[1740,261]],
      [[78,275],[78,1040],[1740,1040],[1740,261]],
      [[616,112],[616,703]],
      [[1045,271],[1045,680]],
      [[78,562],[464,562],[599,703],[1012,703],[1220,556],[1740,556]],
      [[78,804],[370,804],[599,703],[834,562],[1012,703],[1275,804],[1740,804]],
      [[464,562],[464,804],[464,1040]],
      [[820,703],[820,1040]],
      [[1275,804],[1275,1040]],
      [[1454,556],[1454,804]]
    ],
    labels:{
      spoon:"Tiroir à cuillères",
      sink:"Évier de Jack",
      stove:"Four de la cuisine",
      plant:"Basilic du rebord",
      tank:"Chauffe-eau",
      scale:"Balance de cuisine",
      cart:"Desserte du repas",
      crate:"Casier des bocaux",
      pot:"Marmite à couvercle",
      radio:"Poste de cuisine",
      flowers:"Fleurs de la fenêtre"
    },
    relay:["Jack’s sink","Kitchen oven"],
    focus:"Buffet de cuisine en bois verni, tiroir en saillie rempli de couverts, grande cuillère argentée inclinée contre le rebord."
  },
  "The Purge":{
    style:"asphalt",colours:["#162039","#445673","#5c708c","#f5983f","#e4425c"],pass:1349,
    brief:"Placer des volets d’acier derrière la cour de la résidence. Les rectangles emboîtés de la chaussée ne sont interrompus que par le caniveau rouge et la bande d’éclairage du poste de surveillance.",
    plots:[
      [822,432,296,141,"blind"],
      [441,433,143,152,"house"],
      [1178,446,169,144,"lab"],
      [203,420,122,109,"car"],
      [1510,424,175,155,"shed"],
      [204,650,175,104,"fence"],
      [1644,653,117,120,"tree"],
      [358,927,188,115,"flowers"],
      [675,918,154,129,"radio"],
      [1169,937,169,108,"cell"],
      [1448,902,172,140,"pump"]
    ],
    roads:[
      [[87,262],[302,262],[302,112],[618,112],[849,262],[1006,262],[1240,112],[1552,112],[1740,262]],
      [[87,262],[87,1040],[1740,1040],[1740,262]],
      [[342,112],[342,566]],
      [[614,112],[614,785]],
      [[1349,112],[1349,566]],
      [[87,566],[551,566],[551,785],[1129,785],[1129,566],[1740,566]],
      [[87,785],[551,785]],
      [[1129,785],[1740,785]],
      [[551,566],[1129,566]],
      [[814,566],[814,1040]],
      [[551,785],[513,855],[513,1040]],
      [[1316,785],[1316,1040]]
    ],
    labels:{
      blind:"Fenêtre blindée des Sandin",
      house:"Pavillon du voisin",
      lab:"Poste de surveillance",
      car:"Coupé de la résidence",
      shed:"Garage du lotissement",
      fence:"Grille du jardin",
      tree:"Arbre du trottoir",
      flowers:"Bacs de la résidence",
      radio:"Récepteur d’alerte",
      cell:"Batterie de la résidence",
      pump:"Borne de la rue"
    },
    relay:["Neighbour’s bungalow","Watch station"],
    focus:"Bow-window sombre, volet métallique à demi descendu, lames d’acier larges et sirène à deux pavillons sur le pignon."
  },
  "The Silence of the Lambs":{
    style:"tile",colours:["#2d393f","#777566","#4e6f71","#92d8c6","#eed092"],pass:633,
    brief:"La galerie de Baltimore s’organise en deux couloirs aux traverses irrégulières. Aligner les carreaux clairs sur les montants du parloir, briques sombres et reflets vert pâle au seuil.",
    plots:[
      [847,429,283,150,"glass"],
      [457,437,179,163,"booth"],
      [1175,445,173,128,"screen"],
      [211,440,119,126,"lamp"],
      [1520,414,173,156,"stairs"],
      [203,651,145,112,"vent"],
      [1621,655,154,113,"fence"],
      [292,933,200,112,"cart"],
      [632,913,167,142,"radio"],
      [1160,900,170,112,"chest"],
      [1443,907,171,131,"plant"]
    ],
    roads:[
      [[88,110],[254,110],[425,259],[641,259],[818,110],[1189,110],[1295,217],[1539,217],[1740,217]],
      [[88,110],[88,1040],[1740,1040],[1740,217]],
      [[333,179],[333,568]],
      [[633,259],[633,568]],
      [[1359,217],[1359,568]],
      [[88,568],[1740,568]],
      [[88,783],[1740,783]],
      [[461,568],[461,1040]],
      [[624,568],[624,783]],
      [[818,568],[818,1040]],
      [[1037,568],[1037,783]],
      [[1292,568],[1292,1040]],
      [[1451,568],[1451,783]]
    ],
    labels:{
      glass:"Parloir de verre",
      booth:"Bureau de l’accueil",
      screen:"Écran du couloir",
      lamp:"Éclairage des archives",
      stairs:"Escalier de l’aile",
      vent:"Ventilation du sous-sol",
      fence:"Grille intérieure",
      cart:"Chariot des dossiers",
      radio:"Interphone du sas",
      chest:"Coffre des registres",
      plant:"Fougère de l’accueil"
    },
    relay:["Reception desk","Corridor screen"],
    focus:"Vitre épaisse divisée en trois par des piliers de brique, reflets obliques verts et petits orifices circulaires au-dessus d’une tablette vide."
  },
  "Tommy Heavenly6":{
    style:"stained",colours:["#38244f","#754995","#c43587","#ffc569","#69f6d5"],pass:1037,
    brief:"Au pied de la haute rosace, les dalles reprennent les motifs colorés du vitrail. Deux losanges accolés desservent le cloître et la fontaine, fines nervures sombres sur les joints.",
    plots:[
      [821,445,314,154,"rose"],
      [486,419,188,161,"arch"],
      [1181,441,148,158,"chapel"],
      [205,434,152,133,"tree"],
      [1541,448,180,167,"tower"],
      [204,656,117,113,"candles"],
      [1613,660,146,120,"fence"],
      [300,930,216,126,"pool"],
      [635,916,168,117,"flowers"],
      [1108,920,158,110,"amp"],
      [1423,916,206,132,"case"]
    ],
    roads:[
      [[89,256],[285,92],[489,256],[698,92],[889,256],[1079,92],[1288,256],[1503,92],[1740,256]],
      [[89,256],[89,1040],[1740,1040],[1740,256]],
      [[331,129],[331,569]],
      [[609,162],[609,685]],
      [[1037,128],[1037,687]],
      [[1356,204],[1356,569]],
      [[89,569],[406,569],[820,805],[1254,569],[1740,569]],
      [[89,807],[406,807],[820,569],[1254,807],[1740,807]],
      [[820,569],[820,1040]],
      [[406,807],[477,890],[477,1040]],
      [[1254,807],[1254,1040]],
      [[406,569],[406,807]],
      [[1254,569],[1254,807]]
    ],
    labels:{
      rose:"Rosace de la chapelle",
      arch:"Grille de la nef",
      chapel:"Oratoire du parvis",
      tree:"Arbre aux rubans",
      tower:"Flèche du cloître",
      candles:"Bougies du parvis",
      fence:"Grille des jardins",
      pool:"Fontaine de l’allée",
      flowers:"Bouquets de la nef",
      amp:"Ampli des vitraux",
      case:"Coffret des rubans"
    },
    relay:["Nave grille","Churchyard oratory"],
    focus:"Rosace à huit pétales turquoise et rose vif sur un haut pignon, clochetons noirs et retombées en ogive sur le perron."
  },
  "Torbahead":{
    style:"paper",colours:["#29404b","#678988","#ec714f","#ffdb6f","#7ddfea"],pass:344,
    brief:"Dessiner une piste en huit avec des retours plats devant le pupitre de la salutation. Des paires de marques de ruban orange annoncent à la fois le début et la fin de la boucle.",
    plots:[
      [825,438,225,161,"clock"],
      [474,439,162,140,"camera"],
      [1166,426,170,128,"screen"],
      [202,467,153,114,"paper"],
      [1537,434,186,135,"booth"],
      [213,657,110,118,"radio"],
      [1596,669,169,110,"lamp"],
      [320,931,176,101,"crate"],
      [672,895,131,105,"key"],
      [1084,925,141,121,"deck"],
      [1431,912,157,119,"plant"]
    ],
    roads:[
      [[88,287],[261,136],[484,102],[647,173],[822,278],[1058,166],[1255,101],[1525,156],[1740,287]],
      [[88,287],[88,1040],[1740,1040],[1740,287]],
      [[344,123],[344,563]],
      [[1041,174],[1041,683]],
      [[1342,119],[1342,563]],
      [[88,563],[490,563],[704,783],[941,783],[1160,563],[1740,563]],
      [[88,798],[490,798],[704,566],[941,566],[1160,798],[1740,798]],
      [[820,783],[820,1040]],
      [[490,798],[490,1040]],
      [[1160,798],[1280,920],[1280,1040]]
    ],
    labels:{
      clock:"Horloge de la salutation",
      camera:"Caméra du matin",
      screen:"Écran de reprise",
      paper:"Panneau d’ouverture",
      booth:"Loge du plateau",
      radio:"Retour du présentateur",
      lamp:"Feux de démarrage",
      crate:"Malle de rangement",
      key:"Clé du mécanisme",
      deck:"Platine de reprise",
      plant:"Plante de plateau"
    },
    relay:["Morning camera","Replay screen"],
    focus:"Horloge de plateau au cadran crème, deux flèches orange enroulées en cercle et clapet à ressort fixé sur un pupitre."
  },
  "Trololo":{
    style:"board",colours:["#5c3533","#ac7550","#cb4d29","#ffe4a7","#8ed5d5"],pass:1356,
    brief:"Prolonger les degrés du plateau jusque dans le dessin des rues. Souligner les retours horizontaux par des bandes crème et les marches du studio par de petits globes chauds.",
    plots:[
      [822,449,309,155,"stairs"],
      [467,444,167,140,"speaker"],
      [1190,429,159,153,"camera"],
      [199,411,130,131,"lamp"],
      [1508,440,187,154,"booth"],
      [203,663,157,120,"paper"],
      [1614,657,131,111,"radio"],
      [302,912,178,93,"crate"],
      [641,918,156,111,"amp"],
      [1128,905,180,118,"deck"],
      [1444,915,199,112,"flowers"]
    ],
    roads:[
      [[83,257],[276,257],[276,201],[557,201],[557,143],[839,143],[839,93],[1178,93],[1178,198],[1490,198],[1740,198]],
      [[83,257],[83,1040],[1740,1040],[1740,198]],
      [[331,201],[331,563]],
      [[608,143],[608,655]],
      [[1356,198],[1356,817]],
      [[83,563],[598,563],[598,655],[808,655],[808,757],[1046,757],[1046,817],[1740,817]],
      [[83,798],[408,798],[408,674],[598,674],[598,655]],
      [[808,655],[1046,655],[1046,565],[1740,565]],
      [[460,674],[460,1040]],
      [[808,757],[808,1040]],
      [[1316,565],[1316,1040]]
    ],
    labels:{
      stairs:"Escalier de la vocalise",
      speaker:"Enceinte du studio",
      camera:"Caméra du direct",
      lamp:"Rampes de lumière",
      booth:"Cabine de la régie",
      paper:"Panneau d’éclairage",
      radio:"Moniteur du direct",
      crate:"Malle du décor",
      amp:"Ampli de la régie",
      deck:"Platine du studio",
      flowers:"Bouquets du rideau"
    },
    relay:["Studio speaker","Broadcast camera"],
    focus:"Six marches évasées bordées de deux rampes courbes, grand rideau ocre à plis réguliers et rang de globes laiteux."
  },
  "Ultra Vomit":{
    style:"grass",colours:["#193737","#806042","#49785a","#ffad40","#b4e953"],pass:618,
    brief:"Les sentiers terreux de Kammthaar se faufilent dans une clairière de résineux. Au nord des ornières, suspendre une arche de bois brut et laisser des pommes de pin au pied de la scène.",
    plots:[
      [807,432,236,136,"fir"],
      [464,435,198,147,"drumkit"],
      [1182,456,168,122,"speaker"],
      [212,439,141,136,"pine"],
      [1527,420,214,124,"van"],
      [182,655,130,97,"rock"],
      [1643,656,121,95,"tent"],
      [312,920,197,143,"crate"],
      [651,917,194,126,"amp"],
      [1138,945,127,99,"mushroom"],
      [1423,916,183,120,"cart"]
    ],
    roads:[
      [[91,259],[206,92],[489,285],[632,104],[815,268],[1023,145],[1171,284],[1425,108],[1740,269]],
      [[91,259],[91,1040],[1740,1040],[1740,269]],
      [[342,185],[342,573]],
      [[618,122],[618,654]],
      [[1043,164],[1043,581]],
      [[91,543],[473,589],[803,737],[1017,575],[1381,665],[1740,502]],
      [[91,793],[376,739],[648,762],[771,549],[1040,786],[1381,665],[1740,812]],
      [[473,589],[473,1040]],
      [[803,737],[820,1040]],
      [[1381,665],[1248,906],[1248,1040]]
    ],
    labels:{
      fir:"Arche de Kammthaar",
      drumkit:"Batterie de la clairière",
      speaker:"Baffles de la forêt",
      pine:"Sapins de la lisière",
      van:"Fourgon des bois",
      rock:"Bloc du sentier",
      tent:"Tente du concert",
      crate:"Malles des câbles",
      amp:"Ampli du sous-bois",
      mushroom:"Champignons de la clairière",
      cart:"Chariot des rondins"
    },
    relay:["Clearing drums","Forest speakers"],
    focus:"Deux grands sapins penchés supportent une arche de troncs liés par de la corde. Suspensions de fer et projecteurs orange entre les écorces."
  },
  "Universal Soldier":{
    style:"asphalt",colours:["#293e57","#557698","#4272a0","#9eeef8","#ffb072"],pass:1035,
    brief:"Dessiner une halte routière avec deux voies à dégagement oblique et une bretelle en U. Des traces de givre quittent les pneus du compartiment, glace bleu pâle devant les portes.",
    plots:[
      [826,435,322,160,"freezer"],
      [422,431,151,154,"van"],
      [1192,446,150,137,"vent"],
      [204,430,155,146,"drum"],
      [1525,436,186,148,"shed"],
      [197,639,141,116,"tube"],
      [1606,635,140,130,"tank"],
      [330,923,192,121,"fence"],
      [662,928,169,132,"cell"],
      [1186,929,170,102,"lab"],
      [1461,910,136,135,"crate"]
    ],
    roads:[
      [[87,233],[255,233],[387,103],[648,103],[786,239],[1090,239],[1217,111],[1567,111],[1740,231]],
      [[87,233],[87,1040],[1740,1040],[1740,231]],
      [[603,103],[603,707]],
      [[1035,239],[1035,707]],
      [[1359,111],[1359,611]],
      [[87,554],[443,554],[581,707],[1262,707],[1417,554],[1740,554]],
      [[87,782],[358,782],[583,554],[1262,554],[1470,782],[1740,782]],
      [[450,692],[502,835],[502,1040]],
      [[820,554],[820,1040]],
      [[1262,707],[1332,805],[1332,1040]],
      [[581,707],[750,832],[954,832],[1121,707]]
    ],
    labels:{
      freezer:"Compartiment réfrigéré",
      van:"Fourgon du convoi",
      vent:"Groupe de ventilation",
      drum:"Fûts isothermes",
      shed:"Entrepôt du convoi",
      tube:"Conduite isolée",
      tank:"Réservoir du froid",
      fence:"Barrières de la halte",
      cell:"Batterie de réfrigération",
      lab:"Poste de température",
      crate:"Caisses de rechange"
    },
    relay:["Convoy van","Fan array"],
    focus:"Longue remorque bleu glacier sur essieux jumelés, double vitrage couvert de givre, groupe froid et gros tuyaux isolés."
  },
  "VelociPastor":{
    style:"stained",colours:["#461e39","#904c46","#b23839","#f2cc84","#7ee3b6"],pass:352,
    brief:"Relier le parvis de Chinatown à la sacristie par des chemins de tuiles rouges. Les guirlandes s’arrêtent au-dessus des passages latéraux, sous la cloche une rosace dorée au sol.",
    plots:[
      [817,438,261,155,"chapel"],
      [483,449,187,139,"arch"],
      [1188,442,168,159,"house"],
      [205,406,130,128,"tree"],
      [1513,441,208,156,"booth"],
      [222,657,168,107,"fence"],
      [1623,646,155,114,"lamp"],
      [304,922,193,111,"cart"],
      [607,908,168,135,"flowers"],
      [1147,913,172,137,"candles"],
      [1421,903,166,135,"crate"]
    ],
    roads:[
      [[90,125],[298,125],[445,268],[672,268],[820,117],[975,268],[1241,268],[1390,125],[1740,125]],
      [[90,125],[90,1040],[1740,1040],[1740,125]],
      [[352,178],[352,555]],
      [[630,268],[630,666]],
      [[1046,268],[1046,742]],
      [[1352,161],[1352,598]],
      [[90,555],[512,555],[711,742],[1180,742],[1403,555],[1740,555]],
      [[90,786],[454,786],[712,555],[1178,555],[1455,786],[1740,786]],
      [[454,786],[454,1040]],
      [[820,555],[820,1040]],
      [[1288,651],[1288,1040]],
      [[1403,555],[1403,786]]
    ],
    labels:{
      chapel:"Paroisse aux lanternes",
      arch:"Porche de Chinatown",
      house:"Maison de la sacristie",
      tree:"Arbre de la ruelle",
      booth:"Échoppe des lanternes",
      fence:"Clôture du parvis",
      lamp:"Lampes de la venelle",
      cart:"Chariot du marché",
      flowers:"Jardinière de la paroisse",
      candles:"Bougies de la sacristie",
      crate:"Caisses du marché"
    },
    relay:["Chinatown gateway","Sacristy house"],
    focus:"Pignon de briques rouges, clocher à trois baies et tuiles vertes, deux lanternes de papier à franges de part et d’autre du portail."
  },
  "Within Temptation":{
    style:"grass",colours:["#133d3d","#506c5a","#426065","#b1f692","#56e7fc"],pass:1049,
    brief:"Au pied des écrans, croiser les allées comme les nervures d’une feuille. Interrompre les dalles foncées sous les racines et reprendre le cyan du grand panneau dans de petites flaques.",
    plots:[
      [836,449,322,145,"vine"],
      [466,438,195,149,"tree"],
      [1181,449,152,146,"screen"],
      [207,430,153,149,"pine"],
      [1541,442,185,159,"arch"],
      [203,646,131,139,"rock"],
      [1629,653,144,120,"speaker"],
      [318,927,218,122,"pool"],
      [627,905,173,136,"flowers"],
      [1165,917,176,115,"cell"],
      [1441,920,182,104,"mushroom"]
    ],
    roads:[
      [[92,256],[216,136],[476,223],[661,109],[840,260],[1125,139],[1328,245],[1495,101],[1740,249]],
      [[92,256],[92,1040],[1740,1040],[1740,249]],
      [[339,177],[339,556]],
      [[1049,171],[1049,753]],
      [[1358,219],[1358,561]],
      [[92,556],[449,556],[692,747],[863,799],[1080,745],[1333,561],[1740,561]],
      [[92,779],[478,779],[665,593],[903,557],[1127,602],[1323,796],[1740,796]],
      [[478,779],[478,1040]],
      [[863,799],[820,912],[820,1040]],
      [[1323,796],[1300,1040]],
      [[665,593],[1080,745]],
      [[1127,602],[692,747]]
    ],
    labels:{
      vine:"Écran des ruines",
      tree:"Arbre des racines",
      screen:"Écran du sous-bois",
      pine:"Bosquet de la ruine",
      arch:"Portique de la scène",
      rock:"Rochers de mousse",
      speaker:"Enceinte des lianes",
      pool:"Bassin envahi",
      flowers:"Fleurs de la scène",
      cell:"Cellule du panneau",
      mushroom:"Champignons des pierres"
    },
    relay:["Root tree","Forest screen"],
    focus:"Panneau turquoise à stries de lumière enchâssé dans un portique de pierres ébréchées. Lianes retombant sur le verre jusqu’aux marches."
  },
  "Wrong Turn":{
    style:"grass",colours:["#262b28","#736041","#705031","#ee9f4f","#ccc27f"],pass:1351,
    brief:"Trois fausses directions contournent la bifurcation de Virginie-Occidentale. Distinguer les ornières du passage carrossable et les marques de bottes du sentier, lanterne en haut de la vigie.",
    plots:[
      [850,451,217,150,"firewatch"],
      [445,425,136,155,"pine"],
      [1166,445,194,134,"shed"],
      [211,439,150,130,"rock"],
      [1535,449,180,148,"car"],
      [201,650,121,106,"fence"],
      [1599,643,141,110,"tree"],
      [290,917,174,103,"tent"],
      [645,908,167,124,"radio"],
      [1121,939,182,105,"lens"],
      [1448,900,165,141,"crate"]
    ],
    roads:[
      [[87,261],[298,102],[505,246],[698,92],[923,277],[1110,184],[1336,263],[1526,114],[1740,173]],
      [[87,261],[87,1040],[1740,1040],[1740,173]],
      [[337,129],[337,578]],
      [[612,161],[612,671]],
      [[1351,251],[1351,558]],
      [[87,547],[373,583],[763,727],[959,598],[1353,558],[1740,558]],
      [[87,774],[279,774],[568,705],[738,577],[1019,787],[1409,749],[1740,787]],
      [[373,583],[481,836],[481,1040]],
      [[763,727],[838,901],[820,1040]],
      [[1409,749],[1256,886],[1299,1040]],
      [[959,598],[1409,749]]
    ],
    labels:{
      firewatch:"Vigie des bois",
      pine:"Sapins du virage",
      shed:"Abri des forestiers",
      rock:"Roc du sous-bois",
      car:"Coupé du chemin",
      fence:"Barrière du sentier",
      tree:"Arbre de la fourche",
      tent:"Bivouac de la route",
      radio:"Émetteur du guet",
      lens:"Longue-vue des bois",
      crate:"Réserve des randonneurs"
    },
    relay:["Bend firs","Ranger shed"],
    focus:"Cabine vitrée coiffée de bardeaux, très haute base à montants croisés, escalier extérieur en zigzag et lampe de veille."
  },
  "Zombi":{
    style:"board",colours:["#204a40","#a08755","#a06037","#ffd277","#a3dc85"],pass:615,
    brief:"Les longues diagonales de la passerelle surélevée se rejoignent dans le sable de Matul. Ajouter de grandes palmes aux pieds des bâtiments et des débris de coquillage sur les marches de chaux.",
    plots:[
      [821,437,286,155,"mission"],
      [453,421,196,164,"palm"],
      [1176,434,168,136,"rock"],
      [201,427,136,114,"house"],
      [1516,419,200,132,"shed"],
      [218,661,174,119,"plant"],
      [1619,652,143,141,"tree"],
      [314,909,178,126,"raft"],
      [650,922,172,119,"crate"],
      [1175,928,171,94,"radio"],
      [1450,900,153,122,"tank"]
    ],
    roads:[
      [[85,251],[228,96],[436,143],[608,265],[849,118],[1099,281],[1247,169],[1438,93],[1740,234]],
      [[85,251],[85,1040],[1740,1040],[1740,234]],
      [[615,261],[615,646]],
      [[1049,248],[1049,641]],
      [[1351,128],[1351,550]],
      [[85,550],[473,550],[820,784],[1194,550],[1740,550]],
      [[85,784],[391,784],[665,567],[999,567],[1361,784],[1740,784]],
      [[473,550],[473,1040]],
      [[820,784],[820,1040]],
      [[1361,784],[1301,850],[1301,1040]],
      [[820,567],[820,784]]
    ],
    labels:{
      mission:"Vieille mission de Matul",
      palm:"Palmiers du sentier",
      rock:"Muret des vestiges",
      house:"Pavillon du rivage",
      shed:"Abri des îles",
      plant:"Fougère du talus",
      tree:"Arbre des lianes",
      raft:"Canot du rivage",
      crate:"Provisions du port",
      radio:"Émetteur de Matul",
      tank:"Citerne de la mission"
    },
    relay:["Path palms","Ruined wall"],
    focus:"Façade de chaux fissurée, cloche unique entre deux merlons, voûte ouverte aux lianes et quatre marches inégales rongées de mousse."
  },
};
const details={
  amp:'Baffle rectangulaire à coins renforcés, bandeau de voyants colorés et grille de dix lames claires.',
  arch:'Deux piliers veinés portant une traverse à ampoules et une guirlande incurvée.',
  booth:'Édicule en bois à auvent de toile bicolore, large vitre en retrait et comptoir en saillie.',
  camera:'Caméra sur trois pieds, deux grandes bobines ajourées et un objectif évasé à volet sombre.',
  candles:'Cinq cierges ivoire étagés sous des flammes ambrées sur un socle commun de métal.',
  car:'Capot large aux quatre reflets, pare-brise en trapèze, deux pneus visibles et pare-chocs chromé.',
  cart:'Benne peinte trapézoïdale à trois nervures, deux roues à rayons et longues poignées de bois.',
  case:'Petit coffre cerclé de cuivre à couvercle renforcé, poignée rigide et fermeture à serrure.',
  cell:'Trois accumulateurs verticaux à jauge lumineuse au-dessus d’une semelle métallique.',
  chapel:'Clocher à trois baies sur un fronton de briques, double porte cintrée et lanternes à franges.',
  chest:'Couvercle biseauté sur une caisse cerclée de métal, deux ferrures et serrure centrale.',
  crate:'Trois caisses à renforts croisés, une caisse en retrait plus haute, étiquettes vierges.',
  deck:'Platine vue de dessus, disque à sillons colorés, bras de lecture coudé et quatre curseurs.',
  dish:'Parabole argentée inclinée, deux arcs superposés, capteur au sommet des deux étais.',
  drum:'Trois fûts à bouchons excentrés en métal, deux anneaux rapportés sur chaque cylindre.',
  drumkit:'Grosse caisse centrale cerclée, deux toms séparés par des cymbales de laiton sur pied.',
  fence:'Six potelets à tête plate liés par deux traverses, clous apparents et pied irrégulier.',
  flowers:'Neuf inflorescences à corolle claire au-dessus d’une caisse étroite de planches verticales.',
  grill:'Barbecue ovale sur pieds inclinés, grille en métal et trois filets de vapeur.',
  hat:'Chapeau à large bord, ruban de tissu contrasté, couronne haute et boucle de cuivre.',
  house:'Pavillon de bois peint à deux fenêtres allumées, porte cintrée et toit aux grandes rives.',
  key:'Grande clé inclinée à anneau de laiton et deux dents découpées sur le bord supérieur.',
  lab:'Panneau de commande à courbe lumineuse, châssis peint et rangée de boutons rétroéclairés.',
  lamp:'Trois spots de hauteurs différentes sur pied avec un foyer central dominant et deux ailes plus basses.',
  lens:'Longue-vue sur trépied, gros objectif incliné vers la droite et cerclage lumineux.',
  mushroom:'Trois chapeaux tachetés à différentes hauteurs, pieds ivoire et petits reflets.',
  nut:'Fruit ovale verni, cupule écailleuse en relief et courte queue inclinée à droite.',
  palm:'Deux palmes en éventail sur des troncs effilés de hauteurs différentes, cœurs de bois apparents.',
  paper:'Grand panneau blanc sur deux pieds de métal, ourlet inférieur coloré et traverse haute.',
  pick:'Médiator aux coins coupés à double liseré et poinçon rond, pointe tournée au sol.',
  pine:'Trois sapins denses à houppier en quatre étages, aiguilles en clair à gauche et troncs courts.',
  plant:'Sept grandes feuilles lancéolées en éventail dans un pot peint à rebord épais.',
  pool:'Fontaine à deux vasques ovales, colonne cannelée et deux filets d’eau au bord de la vasque haute.',
  pot:'Large marmite émaillée à deux poignées et couvercle de métal à bouton central.',
  pump:'Colonne peinte à deux bouches latérales, écrou circulaire en façade et sommet bombé.',
  radio:'Petit poste à antenne inclinée, haut-parleur à fentes et deux molettes de réglage.',
  raft:'Coque de canot à bordage clair, deux bancs de bois et rame en diagonale sur le plat-bord.',
  rock:'Trois blocs gris anguleux à pans clairs et fines bandes de mousse, le plus petit à l’avant.',
  scale:'Balance à large plateau ovale et cadran à aiguille rouge orientée vers le haut à droite.',
  screen:'Moniteur à stries sur un pied bas, scintillement de la courbe au milieu du verre teinté.',
  shed:'Petit entrepôt rectangulaire à auvent court, porte à deux panneaux de lattes renforcés en croix.',
  sink:'Évier émaillé sur meuble gris, robinet en col de cygne argenté et goutte suspendue.',
  solar:'Grille de sept par trois cellules sur support métallique, reflet oblique sur les capteurs.',
  speaker:'Caisson haut rectangulaire à deux petits haut-parleurs au-dessus d’une membrane annulaire.',
  stairs:'Escalier de six marches de plus en plus larges, deux rampes et rangée d’ampoules au sommet.',
  stove:'Four de cuisine à porte vitrée, poignée en saillie, quatre boutons et deux plaques noires.',
  tank:'Citerne verticale à double cerclage, épaulement rond et indicateur de niveau sur la droite.',
  target:'Trois cibles concentriques à hauteur décalée, deux latérales plus basses sur des montants séparés.',
  tent:'Toile tendue de deux couleurs sur un faîtage court, entrée triangulaire et bordure basse.',
  tower:'Pylône étroit composé de trois croisillons superposés et d’un feu de position au sommet.',
  tree:'Tronc court à embranchements latéraux sous une couronne arrondie à quatre volumes.',
  tube:'Conduite coudée en U renversé, reflet argenté en continu, deux colliers à chaque extrémité.',
  valve:'Vanne à sept ouvertures sur une conduite coudée, moyeu clair et bagues de maintien.',
  van:'Camion de face, grand pare-brise partagé, feux clairs, roues apparentes et galerie courte.',
  vent:'Ventilateur double installé dans un cadre rectangulaire de métal à casquette peinte.',
  web:'Toile en trois anneaux sur huit fils clairs tendus en étoile, ombre fine sous les brins.',
  wheel:'Roue de fête foraine sur deux montants, neuf nacelles suspendues et axe cerclé au centre.'
};

function survey(world,{plots,roads,pass,brief,labels,relay,focus}) {
  const [main,left,right]=plots.map(p=>p[4]);
  const sprites={pass:'Barrière de '+labels[main].toLowerCase()+'. Poteaux peints et feux ronds. À la fermeture, traverse rayée et disque rouge. Après ouverture, conserver uniquement les montants et les deux chevrons au sol.'};
  for(const [id,title] of Object.entries(labels))sprites[id]=title+'. '+(id===main?focus:details[id]);
  function plan() {
    const top=roads[0], a=top[1], b=top.at(-2);
    return {
      landmarks:[...plots.map(([x,y,w,h,id])=>block(id,id===main?'tower':'plinth',x,y,w,h)),block('pass','gate',pass,437,93,42)],
      paths:roads.map((points,i)=>path(i===0?main:i===1?'rim':'spur-'+i,i===0?72:i===1?64:58,...points)),
      sites:[site('A',...a,labels[left],relay[0]),site('B',...b,labels[right],relay[1])],
      flow:run(...STREET_ROUTES[world].slice(3),a,top[3],top[Math.floor(top.length/2)],top.at(-4),b)
    };
  }
  return {plan,ground,prop,air,sprites,brief};
}

export default Object.fromEntries(Object.entries(surveys).map(([world,s])=>[world,survey(world,s)]));
