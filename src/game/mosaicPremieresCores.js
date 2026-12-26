import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, windowPane, door } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

// The five rings follow the skyline. A second route under the shutters
// returns to the player plaza, with the longer alleys open from the start.
// The long axes at x=1740 and y=1040 meet the promenade beyond the centre.
function plan(world, parade, shutter, alleys, plots, names) {
  const [x,y]=shutter;
  const [start,,middle,,end]=parade;
  const [west,east]=[start[0],end[0]];
  return {
    landmarks:[...plots.map(([id,cx,cy,w,h])=>block(id,h>=130?'tower':h<88?'plinth':'kiosk',cx,cy,w,h)),
      block('pass','gate',x,y,88,44)],
    flow:run(...STREET_ROUTES[world].slice(3),...parade),
    sites:[site('A',...start,...names[0]),site('B',...end,...names[1])],
    paths:[
      path('parade',74,[80,245],...parade,[1740,245]),
      path('shutter',64,[x,parade.find(([u])=>x===u)?.[1] ?? middle[1]],[x,548]),
      path('promenade',62,[80,245],[80,1040],[1740,1040],[1740,245]),
      path('west',58,[west,start[1]],[west,548]),
      path('east',58,[east,end[1]],[east,548]),
      path('arrival',65,[820,760],[820,1040]),
      ...alleys.map(([width,...points],i)=>path('lane-'+i,width,...points))
    ]
  };
}

function star(c,x,y,r,tint,arms=4){
  const v=Array.from({length:arms*2},(_,i)=>{
    const a=TAU*i/(arms*2),k=r*(i%2?.38:1);
    return [x+Math.sin(a)*k,y-Math.cos(a)*k];
  });
  poly(c,v,tint,null);
}
function wheel(c,x,y,r,tint,rim=cream,count=8){
  oval(c,x,y,r,r,ink,rim,3);
  for(let i=0;i<count;i++){
    const a=i*TAU/count;
    line(c,[[x,y],[x+(r-4)*Math.cos(a),y+(r-4)*Math.sin(a)]],tint,4);
  }
  oval(c,x,y,r*.33,r*.33,rim,ink,2);
  oval(c,x,y,r*.15,r*.15,ink);
}
function box(c,x,y,w,h,shell,edge){
  floor(c,x,y,w,h,shell);
  rect(c,x+2,y+2,w-4,4,edge);
  rect(c,x+w-8,y+6,7,h-6,'#160d304c');
  rect(c,x,y+h-5,w,5,'#160d3060');
}
function clock(c,x,y,r,tone) {
  oval(c,x,y,r,r,tone,ink,4);
  oval(c,x,y,r-5,r-5,cream,ink);
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    oval(c,x+(r-9)*Math.cos(a),y+(r-9)*Math.sin(a),1.6,1.6,ink);
  }
  line(c,[[x-r*.37,y-r*.29],[x,y],[x+r*.23,y-r*.59]],ink,4);
  oval(c,x,y,3,3,'#e53746');
}
function arch(c,x,y,w,h,tint){
  oval(c,x,y-h,w,w,tint,ink,4);
  rect(c,x-w,y-h,w*2,h,tint);
  for(const s of [-1,1])rect(c,x+s*w-2,y-h,4,h,ink);
}
function bulbs(c,x,y,n,space,color){
  for(let i=0;i<n;i++)oval(c,x+i*space,y,3,3,i%2?color:cream,ink,1);
}
function cabinet(c,x,y,r,color){
  box(c,x-r,y-2*r,2*r,2*r,color,cream);
  oval(c,x,y-r,r*.77,r*.77,ink,'#79758e',3);
  oval(c,x,y-r,r*.56,r*.56,'#413858','#251932',4);
  oval(c,x,y-r,r*.26,r*.26,color,ink);
}
function record(c,x,y,r,tint) {
  oval(c,x,y,r,r,ink,cream,3);
  for(let j=1;j<=4;j++)oval(c,x,y,r*j/5,r*j/5,null,'#595574');
  oval(c,x,y,r*.35,r*.35,tint);oval(c,x,y,r*.13,r*.13,cream);
  poly(c,[[x-5,y-7],[x-r*.8,y-r*.43],[x-r*.4,y-r*.8]],'#fbece539',null);
}
function pot(c,x,y,w,tint){
  poly(c,[[x-w,y-31],[x+w,y-31],[x+w-6,y],[x-w+6,y]],tint,ink,3);
  rect(c,x-w+7,y-28,6,25,'#fbedbd66');floor(c,x-w-2,y-36,w*2+4,10,tint);
}
function plant(c,x,y,tint){
  for(let i=-2;i<=2;i++){
    const h=65-Math.abs(i)*10;
    line(c,[[x,y],[x+i*10,y-h]],'#33565b',5);
    oval(c,x+i*10,y-h,12,16,i%2?tint:'#70ac66',ink);
    line(c,[[x+i*10-6,y-h],[x+i*10,y-h-10]],'#c5e285',3);
  }
}
function film(c,x,y,r,metal){
  oval(c,x,y,r,r,metal,ink,4);
  oval(c,x,y,5,5,ink);
  for(let i=0;i<6;i++)oval(c,x+r*.6*Math.sin(i*TAU/6),y+r*.6*Math.cos(i*TAU/6),r*.23,r*.23,ink,cream,1);
}
function bass(c,x,y,tint){
  oval(c,x,y,47,47,tint,ink,4);
  oval(c,x,y,39,39,cream,ink,3);
  for(let i=0;i<10;i++)oval(c,x+34*Math.cos(i*TAU/10),y+34*Math.sin(i*TAU/10),2,2,ink);
  oval(c,x,y,11,11,ink,tint,3);
}
function chair(c,x,y,tint){
  for(const s of [-1,1])floor(c,x+15*s-3,y-32,6,32,cream);
  box(c,x-21,y-82,42,49,tint,cream);box(c,x-24,y-36,48,13,tint,cream);
  rect(c,x-11,y-67,22,6,ink);
}
function tomato(c,x,y,r){
  oval(c,x,y,r,r*.9,'#b1223d',ink,3);oval(c,x-2,y-4,r*.9,r*.68,'#f44c39');
  oval(c,x-r*.45,y-r*.31,r*.21,r*.14,'#ffc471');
  star(c,x,y-r*.68,r*.51,'#236343',6);
  line(c,[[x,y-r*.7],[x+r*.15,y-r*1.1]],'#7bcb5a',4);
}
function screen(c,x,y,w,h,tint){
  box(c,x,y,w,h,'#554967',tint);floor(c,x+7,y+9,w-14,h-19,'#17243c');
  poly(c,[[x+9,y+10],[x+w*.48,y+10],[x+w*.34,y+h-11],[x+9,y+h-11]],'#aadcff26',null);
  rect(c,x+w-14,y+h-7,6,4,tint);
}

// Local coordinates are relative to the bottom centre of the footprint.
// The shared fixtures have different materials from one street to the next.
function fixture(c,id,[, ,a,b,d,l],opened) {
  const sides=[-1,1];
  switch(id) {
    case 'pass':
      for(const s of sides) {
        box(c,65*s-10,-76,20,77,d,l);
        floor(c,65*s-14,-64,28,14,a);
        oval(c,65*s,-83,10,10,opened?'#83ffaf':'#ff5154',ink,4);
        rect(c,65*s-4,-89,7,5,cream);
      }
      if(opened)for(const y of [-28,-12])line(c,[[-21,y],[0,y-9],[21,y]],l,6);
      else {
        box(c,-60,-46,120,21,b,l);
        for(let x=-42;x<50;x+=23)line(c,[[x-6,-28],[x+5,-43]],d,9);
        oval(c,0,-36,19,19,'#d63451',cream,3);rect(c,-13,-39,26,6,cream);
      }
      break;
    case 'pendulum':
      box(c,-44,-149,88,132,d,b);box(c,-56,-19,112,18,a,l);
      floor(c,-28,-108,56,86,ink);line(c,[[0,-109],[11,-48]],gold,6);
      oval(c,11,-46,16,16,gold,cream);clock(c,0,-130,53,a);
      break;
    case 'mirror':
      arch(c,0,-12,56,103,b);arch(c,0,-16,48,98,'#8bd3df');
      for(const i of [0,20])line(c,[[-38+i,-52],[16+i,-123]],'#e0fbff',i?4:11);
      box(c,-63,-18,126,17,a,l);
      for(const s of sides)for(let y=-30;y>=-113;y-=20)oval(c,s*52,y,5,5,l,ink);
      break;
    case 'piano':
      box(c,-68,-130,136,82,d,b);
      for(const s of sides)box(c,s*57-7,-50,14,50,a,b);
      floor(c,-71,-75,142,30,ink);
      for(let i=0;i<16;i++){
        rect(c,-64+i*8,-71,7,20,cream);
        if(![2,6].includes(i%7))rect(c,-59+i*8,-71,5,12,ink);
      }
      floor(c,-25,-119,50,37,cream);
      for(let y=-110;y<-90;y+=6)rect(c,-17,y,34,2,ink);
      break;
    case 'curtain':
      box(c,-72,-147,144,143,d,a);arch(c,0,-9,59,80,ink);
      for(const s of sides) {
        const xy=(x,y)=>[x*s,y];
        for(let j=0;j<4;j++)poly(c,[xy(64-j*11,-137),xy(72-j*11,-140),xy(61-j*4,-51),xy(67-j*8,0),xy(51-j*8,0),xy(55-j*4,-49)],j%2?a:b);
        floor(c,52*s-14,-59,28,11,gold);
      }
      box(c,-77,-153,154,17,b,l);bulbs(c,-63,-144,10,14,gold);
      break;
    case 'plant':
      plant(c,0,-35,d);pot(c,0,0,37,a);
      break;
    case 'bench':
      for(const s of sides)box(c,51*s-5,-76,10,74,d,b);
      for(const y of [-81,-61,-35])box(c,-70,y,140,17,a,l);
      break;
    case 'stairs':
      for(let j=0;j<7;j++)box(c,-44-j*5,-130+j*19,88+10*j,18,d,j%2?a:l);
      break;
    case 'lantern':
      floor(c,-10,-134,20,128,d);box(c,-43,-15,86,14,a,b);
      poly(c,[[-39,-132],[-27,-79],[27,-79],[39,-132]],l);
      for(const x of [-27,0,27])rect(c,x-2,-131,4,54,d);
      poly(c,[[-51,-131],[0,-171],[51,-131]],a,ink,4);
      glow(c,0,-107,62,'#ffc35b73');
      break;
    case 'books':
      box(c,-68,-120,136,118,d,l);
      for(let j=0;j<2;j++) {
        const y=-18-j*54;
        floor(c,-61,y-46,122,50,ink);
        for(let i=0;i<7;i++){
          const h=44-5*((j+i)%3);
          rect(c,-57+16*i,y-h,14,h,[a,b,l][(j+i)%3]);rect(c,-55+16*i,y-9,10,4,cream);
        }
      }
      break;
    case 'lockers':
      for(let i=-1;i<2;i++){
        const x=i*47-22;
        box(c,x,-137,44,135,i?d:a,l);
        for(let y=-124;y<-100;y+=7)rect(c,x+11,y,24,3,ink);
        floor(c,x+4,-82,8,19,b);rect(c,x+11,-27,24,12,cream);
      }
      break;
    case 'trophy':
      for(const s of sides)oval(c,s*35,-102,28,29,null,gold,9);
      box(c,-9,-64,18,44,gold,cream);
      poly(c,[[-48,-134],[48,-134],[38,-85],[14,-59],[-14,-59],[-38,-85]],gold);
      line(c,[[-36,-126],[-27,-90],[-10,-72]],cream,6);star(c,0,-99,16,d,5);
      box(c,-56,-23,112,22,d,l);rect(c,-21,-17,42,10,gold);
      break;
    case 'hoop':
      box(c,-6,-140,12,139,d,l);
      floor(c,-67,-160,134,92,cream);
      line(c,[[-29,-88],[-29,-124],[29,-124],[29,-88]],a,5);
      for(let i=-2;i<=2;i++)line(c,[[i*16,-90],[-i*9,-45]],'#F6F4DB',4);
      oval(c,0,-94,32,7,null,'#ed4a37',7);box(c,-37,-20,74,19,d,b);
      break;
    case 'bell':
      for(const s of sides)box(c,55*s-6,-128,12,127,d,l);
      box(c,-71,-138,142,22,a,l);oval(c,0,-44,14,15,gold,ink);
      arch(c,0,-61,34,19,gold);
      box(c,-46,-65,92,16,gold,cream);rect(c,-26,-93,6,26,cream);
      break;
    case 'roof':
      box(c,-71,-130,142,121,d,l);
      for(const x of [-49,0,49])windowPane(c,x,-69,true);
      box(c,-77,-149,154,20,a,l);
      for(let x=-65;x<66;x+=22)floor(c,x,-188,5,41,d);
      line(c,[[-67,-185],[71,-185]],l,5);
      box(c,-76,-13,152,11,a,l);
      break;
    case 'twins':
      for(const s of sides){
        cabinet(c,36*s,0,34,d);cabinet(c,36*s,-71,34,a);
      }
      break;
    case 'discs':
      box(c,-70,-60,140,57,d,l);record(c,-31,-74,42,b);record(c,32,-66,40,a);
      for(const s of sides)rect(c,s*29-19,-19,38,5,l);
      break;
    case 'light':
      box(c,-10,-130,20,130,d,l);box(c,-48,-16,96,16,d,a);
      box(c,-66,-148,132,22,d,b);
      for(const i of [-1,0,1]){
        oval(c,i*46,-115,22,25,d,ink,3);
        oval(c,i*46,-108,16,16,i?l:a,ink);glow(c,i*46,-108,36,l+'58');
      }
      break;
    case 'amp':
      box(c,-71,-85,142,83,d,b);
      for(let i=0;i<24;i++)rect(c,-58+i*5,-56,2,40,'#837796');
      for(let i=0;i<7;i++)oval(c,-49+i*16,-71,5,5,i<3?a:l,ink);
      break;
    case 'mic':
      for(const s of sides)line(c,[[0,-34],[43*s,-4]],ink,9);
      line(c,[[0,-24],[0,-119],[-48,-134]],l,6);
      at(c,-16,-133,()=>{
        c.rotate(.39);box(c,-23,-13,75,26,d,l);oval(c,-29,0,26,26,a,ink,4);
        for(const y of [-8,0,8])rect(c,-46,y,36,3,l);
      });
      break;
    case 'drums':
      for(const s of sides){
        line(c,[[56*s,-120],[56*s,-3]],cream,4);oval(c,56*s,-121,23,9,gold,ink);
        box(c,28*s-23,-103,46,37,a,l);
      }
      bass(c,0,-49,b);
      break;
    case 'sticks':
      for(const s of sides){
        line(c,[[-46*s,-26],[44*s,-155]],ink,13);line(c,[[-46*s,-26],[44*s,-155]],cream,7);
        oval(c,45*s,-157,7,10,gold,ink);
      }
      box(c,-54,-49,108,49,a,l);
      for(let i=-1;i<2;i++)star(c,i*34,-25,11,l);
      break;
    case 'metronome':
      poly(c,[[-60,-12],[-17,-148],[17,-148],[60,-12]],a,ink,4);
      for(let y=-132;y<-67;y+=9)rect(c,-8,y,16,4,l);
      line(c,[[0,-38],[52,-152]],ink,8);
      oval(c,36,-118,10,10,l,ink);
      box(c,-63,-28,126,25,d,l);
      break;
    case 'beat':
      screen(c,-75,-108,150,106,b);
      for(let i=0;i<10;i++){
        const size=2+(i*7%5);
        for(let j=0;j<size;j++)rect(c,-59+12*i,-26-j*10,9,7,[a,b,l][Math.floor(j/2)]);
      }
      break;
    case 'hall':
      box(c,-71,-113,142,107,d,b);box(c,-77,-124,154,14,a,l);
      for(const s of sides) {
        box(c,49*s-13,-99,26,99,a,l);
        floor(c,49*s-17,-18,34,16,b);
      }
      poly(c,[[-81,-124],[0,-174],[81,-124]],b,ink,4);
      poly(c,[[-55,-131],[0,-164],[55,-131]],d);
      star(c,0,-144,13,gold);
      door(c,0,-3,b,21,66);
      break;
    case 'court':
      box(c,-74,-100,148,98,d,l);
      for(const s of sides) {
        box(c,s*29-27,-96,54,94,a,l);
        floor(c,s*29-17,-81,34,29,'#91dfdf');
        rect(c,s*10-3,-46,6,25,gold);
      }
      box(c,-78,-128,156,29,b,cream);
      clock(c,0,-127,29,l);
      break;
    case 'coffin':
      for(const s of sides)at(c,s*33,-1,()=>{
        c.rotate(s*.12);
        poly(c,[[-21,-4],[-33,-119],[-14,-151],[14,-151],[33,-119],[21,-4]],d,ink,5);
        poly(c,[[-15,-10],[-24,-116],[-9,-142],[9,-142],[24,-116],[15,-10]],a,b,3);
        rect(c,-3,-121,6,84,l);rect(c,-19,-102,38,7,l);
      });
      break;
    case 'organ':
      for(let i=-4;i<=4;i++) {
        const h=102+Math.abs(i)*16;
        box(c,i*16-7,-h,14,h-19,b,l);
        oval(c,i*16,-h,7,5,ink,l);rect(c,i*16-5,-h+18,10,8,ink);
      }
      box(c,-78,-56,156,55,d,b);
      for(let i=0;i<18;i++)rect(c,-72+i*8,-42,7,i%3?16:23,cream);
      break;
    case 'neon':
      arch(c,0,-4,71,94,d);arch(c,0,-7,54,92,ink);
      poly(c,[[-63,-98],[-44,-74],[-15,-87],[0,-74],[15,-87],[44,-74],[63,-98],[47,-44],[26,-57],[0,-25],[-26,-57],[-47,-44]],a,b,4);
      for(const s of sides)poly(c,[[s*27,-85],[s*10,-80],[s*19,-51]],cream,ink);
      star(c,0,-129,14,l);
      break;
    case 'booth':
      box(c,-74,-147,148,146,d,l);floor(c,-62,-129,124,91,'#2d3858');
      bass(c,-12,-81,a);rect(c,34,-112,11,53,d);
      line(c,[[-53,-66],[-18,-119]],'#f7f1e888',7);
      box(c,-70,-41,140,26,a,l);bulbs(c,-54,-28,10,12,b);
      break;
    case 'ecg':
      box(c,-67,-44,134,42,d,l);screen(c,-77,-157,154,122,l);
      for(let i=0;i<9;i++)rect(c,-61+i*15,-141,1,86,'#538697');
      for(let i=0;i<7;i++)rect(c,-61,-141+i*14,123,1,'#538697');
      line(c,[[-64,-90],[-39,-90],[-22,-111],[-9,-69],[2,-134],[18,-95],[32,-106],[43,-90],[64,-90]],b,6);
      for(const s of sides)rect(c,43*s-17,-22,34,7,a);
      break;
    case 'battery':
      for(let i=-1;i<=1;i++)at(c,i*46,0,()=>{
        const h=i?102:133;
        box(c,-19,-h,38,h-5,d,l);floor(c,-11,-h-9,22,10,b);
        floor(c,-13,-h+16,26,h-31,'#2a3750');
        for(let y=-23;y> -h+20;y-=15)rect(c,-9,y,18,10,y< -81?a:b);
      });
      break;
    case 'fan':
      box(c,-69,-135,138,133,d,b);
      for(const s of sides)for(const e of sides)oval(c,s*59,-68+e*54,4,4,l);
      oval(c,0,-69,55,55,ink,cream,3);
      for(let i=0;i<5;i++)at(c,0,-69,()=>{
        c.rotate(i*TAU/5);poly(c,[[0,-9],[2,-43],[19,-46],[32,-34],[13,-13]],a,b,2);
      });
      oval(c,0,-69,13,13,b,ink);
      break;
    case 'stacks':
      for(const i of [1,-1,0])at(c,i*44,0,()=>{
        const h=i?96:138;
        box(c,-23,-h,46,h,d,l);
        for(let y=21;y<h;y+=42)floor(c,-26,-y-10,52,10,b);
        oval(c,0,-h,23,10,ink,l,3);
      });
      break;
    case 'robot':
      for(const s of sides){
        box(c,s*52-18,-121,36,85,a,l);wheel(c,s*53,-45,22,d,b);
        box(c,s*20-14,-58,28,58,d,l);
      }
      box(c,-42,-132,84,89,b,l);
      wheel(c,0,-89,28,d,cream);
      box(c,-40,-187,80,54,d,l);
      floor(c,-33,-166,66,21,ink);
      rect(c,-26,-159,52,7,a);
      for(const s of sides)floor(c,s*35-4,-203,8,21,gold);
      break;
    case 'carousel':
      box(c,-71,-17,142,15,d,b);
      for(const x of [-48,0,48]){
        floor(c,x-4,-112,8,94,gold);
        box(c,x-19,-57+(x?12:0),38,20,a,l);
      }
      poly(c,[[-78,-109],[0,-164],[78,-109]],b,ink,3);
      for(const s of sides)poly(c,[[0,-164],[18*s,-109],[51*s,-109]],a);
      box(c,-76,-114,152,19,d,l);bulbs(c,-64,-104,9,16,cream);
      break;
    case 'ferris':
      for(const s of sides)line(c,[[0,-89],[52*s,-2]],d,14);
      wheel(c,0,-95,67,a,l);
      for(let i=0;i<8;i++){
        const x=67*Math.cos(i*TAU/8),y=67*Math.sin(i*TAU/8)-95;
        box(c,x-13,y,26,19,i%2?a:b,l);
      }
      box(c,-68,-16,136,14,d,l);
      break;
    case 'ticket':
      box(c,-58,-110,116,107,d,a);
      floor(c,-43,-94,86,48,'#88bdcb');rect(c,-4,-94,8,46,a);
      poly(c,[[-70,-98],[-53,-145],[53,-145],[70,-98]],a);
      for(let i=-2;i<=2;i++)poly(c,[[i*23-5,-145],[i*23+5,-145],[i*28+6,-98],[i*28-6,-98]],l);
      box(c,-68,-50,136,14,b,l);
      break;
    case 'bucket':
      for(const s of sides)at(c,36*s,0,()=>{
        oval(c,0,-83,34,47,null,l,5);pot(c,0,-20,36,a);
        box(c,-29,-24,58,22,a,l);
        for(let i=-1;i<=1;i++)rect(c,16*i-5,-46,10,40,l);
      });
      break;
    case 'volcano':
      poly(c,[[-78,0],[-45,-68],[-29,-138],[27,-138],[39,-80],[77,0]],d,ink,4);
      poly(c,[[-38,-112],[-29,-138],[27,-138],[39,-82],[10,-106],[-8,-53],[-16,-107]],a);
      oval(c,0,-140,29,9,gold,b,3);
      line(c,[[11,-115],[30,-72],[17,-40],[37,-3]],b,5);
      glow(c,0,-144,62,'#ff432941');
      break;
    case 'ship':
      line(c,[[-15,-41],[-15,-161]],cream,6);
      poly(c,[[-8,-152],[-8,-69],[61,-69]],b,ink,4);
      poly(c,[[-24,-132],[-24,-67],[-67,-67]],a);
      poly(c,[[-77,-60],[-19,-39],[42,-43],[77,-60],[53,-6],[-51,-6]],d,l,4);
      for(let i=-2;i<=2;i++)oval(c,22*i,-22,5,5,gold,ink);
      break;
    case 'gem':
      box(c,-66,-27,132,27,d,l);
      for(const i of [-1,1,0])at(c,i*40,-27,()=>{
        const h=i?84:147;
        poly(c,[[0,-h],[26,-h*.71],[21,-18],[0,0],[-21,-17],[-26,-h*.71]],i?b:a,ink,4);
        poly(c,[[0,-h],[0,-12],[-19,-25],[-19,-h*.7]],'#ffeeed55',null);
        star(c,-9,-h*.68,12,l);
      });
      break;
    case 'brazier':
      for(const s of sides)line(c,[[s*22,-58],[s*46,-2]],d,14);
      for(const i of [-1,1,0])poly(c,[[i*30,-54],[i*30-22,-106],[i*30-3,i?-122:-160],[i*30+6,-121],[i*30+19,-103],[i*30+15,-65]],i?a:gold,b,3);
      poly(c,[[-68,-80],[68,-80],[42,-37],[-42,-37]],d,l,3);
      rect(c,-48,-66,96,7,b);
      break;
    case 'crossing':
      for(const s of sides)box(c,s*49-13,-97,26,94,d,l);
      for(let i=0;i<7;i++)box(c,-74+i*21,-110+Math.abs(i-3)*7,21,32,a,b);
      box(c,-76,-16,152,13,d,l);
      break;
    case 'van':
      box(c,-74,-86,148,64,b,l);box(c,-69,-120,106,38,d,l);
      floor(c,-51,-111,73,28,'#83adc7');
      poly(c,[[36,-120],[64,-86],[36,-86]],'#8ce3e0',ink,3);
      for(const s of sides)wheel(c,47*s,-24,23,a,cream,6);
      rect(c,56,-69,16,15,cream);rect(c,-64,-66,103,10,a);
      break;
    case 'cans':
      for(let i=-2;i<=2;i++)at(c,i*28,0,()=>{
        const h=[81,108,97,128,88][i+2];
        box(c,-13,-h,26,h,i%2?b:a,l);floor(c,-6,-h-10,12,10,d);
        rect(c,-11,-h+19,22,28,l);rect(c,-8,-h+25,16,6,d);
      });
      break;
    case 'boxes':
      for(const [x,y] of [[-36,-3],[36,-3],[0,-70]]){
        box(c,x-33,y-63,66,63,d,l);
        for(const s of sides)line(c,[[x+s*26,y-52],[x-s*26,y-9]],b,6);
        for(const s of sides)rect(c,x+s*27-3,y-61,6,57,a);
      }
      break;
    case 'steel':
      for(const s of sides) {
        box(c,s*55-9,-154,18,152,d,l);
        line(c,[[s*48,-136],[-s*48,-14]],ink,17);
        line(c,[[s*48,-136],[-s*48,-14]],a,9);
      }
      for(const y of [-155,-83,-17])box(c,-72,y,144,14,d,l);
      break;
    case 'vinyl':
      box(c,-75,-83,150,81,a,l);
      record(c,0,-83,68,b);
      line(c,[[59,-58],[33,-128],[8,-109]],l,7);
      break;
    case 'counter':
      box(c,-72,-147,144,144,d,l);
      floor(c,-59,-129,118,71,'#97cdd5');
      for(const x of [-22,22])rect(c,x-4,-128,8,69,a);
      oval(c,0,-82,16,16,ink,b);
      for(const i of [-1,0,1])rect(c,i*6-1,-89,3,14,b);
      box(c,-77,-62,154,19,a,l);
      rect(c,-45,-35,90,22,b);rect(c,-31,-28,62,7,d);
      break;
    case 'files':
      for(const x of [-34,34]) {
        box(c,x-33,-133,66,131,d,l);
        for(let i=0;i<3;i++){
          const y=-126+i*40;
          box(c,x-28,y,56,35,i===1?a:b,l);floor(c,x-13,y+8,26,12,cream);
          rect(c,x-11,y+25,22,5,ink);
        }
      }
      break;
    case 'stamp':
      box(c,-58,-25,116,25,d,b);box(c,-47,-54,94,28,a,l);
      box(c,-12,-110,24,57,d,b);
      oval(c,0,-119,37,29,a,ink,4);oval(c,-13,-126,11,7,l);
      break;
    case 'desk':
      for(const s of sides)box(c,s*52-14,-71,28,70,d,b);
      box(c,-74,-81,148,21,a,l);
      for(let i=0;i<5;i++)box(c,-70+i*2,-87-9*i,65,8,i%2?l:b,cream);
      box(c,22,-127,33,45,d,l);
      for(let i=-1;i<2;i++)line(c,[[38+i*6,-112],[38+i*18,-159]],i?b:a,6);
      break;
    case 'marquee':
      box(c,-61,-105,122,105,d,l);
      for(const s of sides){
        box(c,s*26-23,-89,46,87,a,b);
        floor(c,s*26-15,-80,30,39,'#77c3d1');
      }
      poly(c,[[-81,-87],[-69,-138],[0,-177],[69,-138],[81,-87]],b,ink,4);
      box(c,-79,-125,158,38,a,l);bulbs(c,-68,-115,12,12,cream);bulbs(c,-68,-97,12,12,gold);
      star(c,0,-143,28,gold,5);
      break;
    case 'camera':
      for(const s of sides)line(c,[[0,-76],[s*49,-2]],l,10);
      box(c,-54,-119,95,59,d,b);
      for(const x of [-30,22])film(c,x,-136,26,a);
      poly(c,[[41,-102],[75,-120],[75,-65],[41,-82]],b,ink,3);
      rect(c,-38,-98,61,8,l);
      break;
    case 'film':
      box(c,-72,-35,144,33,d,l);
      film(c,-25,-76,48,b);film(c,31,-55,39,a);
      break;
    case 'seats':
      for(let i=-1;i<=1;i++)at(c,i*49,-3,()=>chair(c,0,0,i?a:b),.96);
      break;
    case 'target':
      for(const s of sides)line(c,[[0,-100],[s*51,-2]],d,12);
      for(let i=0;i<5;i++)oval(c,0,-101,65-i*13,65-i*13,i%2?l:a,ink);
      star(c,0,-101,13,l,5);
      break;
    case 'ribbon':
      for(const s of sides) {
        line(c,[[0,-33],[s*32,-141]],l,7);
        line(c,[[s*30,-139],[s*65,-113],[s*34,-82],[s*63,-52],[s*41,-23]],s<0?a:b,15);
      }
      box(c,-37,-37,74,37,d,l);
      star(c,0,-44,35,gold,5);
      break;
    case 'medal':
      for(const s of sides)poly(c,[[0,-59],[s*62,-146],[s*19,-146],[-s*14,-66]],s<0?a:b);
      oval(c,0,-56,44,44,gold,ink,4);
      oval(c,0,-56,36,36,null,cream,4);star(c,0,-56,33,d,5);
      box(c,-57,-16,114,15,d,l);
      break;
    case 'lift':
      for(const s of sides) {
        box(c,s*63-9,-157,18,157,d,l);
        box(c,s*24-23,-126,46,111,a,b);
        rect(c,s*25-14,-100,28,48,ink);
        for(let j=0;j<3;j++)rect(c,s*25-14,-98+j*15,28,5,b);
      }
      box(c,-72,-155,144,22,b,l);
      line(c,[[-13,-137],[0,-149],[13,-137]],d,5);
      box(c,-75,-23,150,20,d,l);
      break;
    case 'vent':
      box(c,-73,-84,146,84,d,l);
      for(let i=-3;i<=3;i++)box(c,i*19-6,-69,12,58,a,b);
      break;
    case 'umbrella':
      for(const s of sides)at(c,s*29,s===1?0:-30,()=>{
        line(c,[[0,-100],[0,-10],[-13,-4],[-19,-13]],ink,9);
        line(c,[[0,-100],[0,-10],[-13,-4],[-19,-13]],gold,4);
        arch(c,0,-62,46,4,s===1?a:b);
        poly(c,[[-27,-62],[0,-114],[27,-62]],l);
      });
      break;
    case 'house':
      box(c,-60,-111,120,110,a,l);
      box(c,27,-160,21,52,b,l);
      poly(c,[[-79,-100],[0,-169],[79,-100]],d,ink,4);
      poly(c,[[-41,-104],[0,-140],[41,-104]],b);
      for(const s of sides)windowPane(c,s*39,-42,true);
      door(c,0,-4,d,12,48);
      break;
    case 'fountain':
      oval(c,0,-26,76,26,d,l,3);oval(c,0,-33,69,20,'#5aaacf',ink);
      box(c,-9,-103,18,71,b,l);
      oval(c,0,-96,49,15,b,ink);oval(c,0,-102,44,10,'#74cbdb',l);
      for(const s of sides)line(c,[[0,-104],[16*s,-148],[41*s,-141],[55*s,-96],[51*s,-42]],'#afffff',5);
      break;
    case 'flowers':
      for(const i of [-1,1,0])at(c,i*46,0,()=>{
        plant(c,0,-34,'#5daa65');pot(c,0,0,32,b);
        for(let j=-1;j<2;j++){star(c,18*j,-106+7*j,17,j?a:l,6);oval(c,18*j,-106+7*j,6,6,gold);}
      },i?.72:1);
      break;
    case 'automaton':
      for(const s of sides){
        box(c,22*s-8,-51,16,51,d,l);wheel(c,23*s,-15,14,b,l);
        line(c,[[s*32,-87],[s*59,-68],[s*69,-100]],d,11);
        oval(c,s*69,-100,9,10,b,ink);
      }
      box(c,-36,-116,72,77,a,l);
      wheel(c,0,-78,25,b,l);
      arch(c,0,-116,30,17,d);
      line(c,[[0,-154],[0,-174]],cream,4);oval(c,0,-177,8,7,gold,ink);
      break;
    case 'wagon':
      box(c,-59,-119,118,92,a,l);arch(c,0,-29,24,44,d);
      for(const s of sides){
        wheel(c,42*s,-24,24,b,cream);
        windowPane(c,s*42,-70,true);
      }
      poly(c,[[-70,-115],[-47,-145],[47,-145],[70,-115]],d,ink,3);
      bulbs(c,-55,-119,10,12,gold);
      break;
    case 'tents':
      for(const s of sides) {
        poly(c,[[s*78,-6],[s*62,-101],[0,-160],[s*32,-95],[s*33,-5]],a,ink,3);
        poly(c,[[s*38,-5],[s*19,-5],[0,-160],[s*42,-98]],l);
        floor(c,s*44-34,-99,68,12,b);
      }
      star(c,0,-167,17,gold,5);
      break;
    case 'stalls':
      box(c,-67,-84,134,83,a,l);
      for(let i=-1;i<=1;i++) {
        const x=42*i;
        floor(c,x-18,-76,36,70,d);
        star(c,x,-41,18,i?l:b,6);
      }
      box(c,-72,-102,144,20,d,l);
      for(const i of [-2,-1,0,1,2])oval(c,i*27,-114,14,18,i%2?b:a,l);
      break;
    case 'spool':
      box(c,-72,-17,144,17,d,l);
      for(let i=-1;i<=1;i++){
        const x=i*47,h= i?87:139;
        box(c,x-17,-h,34,h-16,b,l);
        for(let y=-h;y<-19;y+=9)rect(c,x-17,y,34,2,ink);
        box(c,x-23,-h,46,16,i?a:d,l);
      }
      break;
    case 'arches':
      for(let i=-1;i<2;i++){
        const h=i?66:109;
        arch(c,50*i,-4,26,h,d);
        arch(c,50*i,-7,18,h-4,a);
        rect(c,i*50-10,-h+6,20,h-20,ink);
        box(c,i*50-26,-11,52,10,b,l);
      }
      break;
    case 'parade':
      for(const s of sides) {
        poly(c,[[s*58,-61],[s*69,-150],[0,-95]],a,ink,4);
        oval(c,s*70,-149,11,11,gold,ink);
        wheel(c,s*47,-20,19,l,a);
      }
      poly(c,[[-32,-65],[0,-167],[32,-65]],b,ink,4);
      oval(c,0,-166,12,12,gold,ink);
      box(c,-73,-69,146,40,d,a);bulbs(c,-61,-50,8,17,l);
      break;
    case 'barrier':
      for(const s of sides) {
        box(c,s*55-8,-103,16,102,d,l);
        oval(c,s*55,-109,12,12,s<0?'#ec374d':'#3eaeff',ink);
      }
      for(const y of [-86,-48]){
        floor(c,-76,y,152,26,l);
        for(let i=-3;i<4;i++)line(c,[[i*21-5,y+22],[i*21+5,y+4]],d,11);
      }
      break;
    case 'beacon':
      for(let i=-1;i<=1;i++){
        const h=i?61:114;
        box(c,i*47-20,-h,40,h-2,d,l);
        arch(c,i*47,-h,18,16,i?'#ed3546':'#519cff');
        rect(c,i*47-11,-h-17,8,11,cream);
        for(let k=0;k<3;k++)rect(c,i*47-13,-h+17+9*k,26,4,a);
      }
      break;
    case 'coil':
      box(c,-65,-29,130,29,d,l);
      box(c,-11,-124,22,95,d,b);
      for(let i=0;i<5;i++)oval(c,0,-131+i*21,57-i*3,13,null,i%2?a:b,9);
      glow(c,0,-118,79,b+'40');
      break;
    case 'tank':
      box(c,-56,-154,112,151,d,l);
      floor(c,-46,-135,92,111,'#13323d');
      for(let i=0;i<13;i++) {
        const x=31*Math.sin(i*1.52),y=-40-((i*37)%85);
        oval(c,x,y,4+i%6,4+i%6,a,b,2);
      }
      rect(c,-38,-131,9,94,'#ccffff68');box(c,-61,-23,122,22,a,l);
      break;
    case 'dish':
      for(const s of sides)line(c,[[0,-94],[s*39,-8]],b,12);
      at(c,0,-104,()=>{
        c.rotate(-.63);oval(c,0,0,74,42,d,ink,3);oval(c,0,-9,73,30,a,l,3);
        line(c,[[0,0],[0,-69]],cream,7);oval(c,0,-69,11,11,b,ink);
      });
      box(c,-53,-20,106,20,d,l);
      break;
    case 'radio':
      box(c,-45,-140,90,54,d,l);rect(c,-32,-132,64,32,ink);
      box(c,-77,-101,154,99,a,l);
      for(const s of sides)record(c,s*44,-47,30,d);
      floor(c,-17,-88,34,22,b);rect(c,-11,-82,22,6,cream);
      break;
    case 'ladder':
      for(const s of sides)box(c,s*39-8,-166,16,164,a,l);
      for(let i=0;i<7;i++)box(c,-35,-153+22*i,70,10,d,b);
      break;
    case 'projector':
      box(c,-70,-139,140,132,d,b);
      floor(c,-56,-123,112,95,'#fbebc6');
      poly(c,[[-47,-40],[-17,-89],[6,-57],[26,-76],[48,-40]],a);
      oval(c,19,-99,12,12,b,ink);
      for(const s of sides)bulbs(c,s*63,-121,1,2,l);
      break;
    case 'lab':
      box(c,-75,-33,150,30,d,l);
      for(let i=-1;i<2;i++){
        const x=i*48,h=i?94:140;
        box(c,x-13,-h,26,h-31,'#70c7d7',cream);
        rect(c,x-10,-h+21,20,h-54,i?a:b);rect(c,x-6,-h+9,4,h-45,cream);
        floor(c,x-18,-h,36,12,d);
      }
      break;
    case 'harvest':
      for(const s of sides)tomato(c,s*37,-44,38);
      tomato(c,0,-95,42);
      box(c,-68,-46,136,46,d,b);
      for(let i=-3;i<=3;i++)rect(c,i*18-4,-35,8,28,l);
      break;
    case 'glass':
      box(c,-70,-99,140,95,'#40889d',l);
      for(const i of [-1,0,1]){
        tomato(c,i*43,-48,19);
        rect(c,i*43-18,-99,6,95,b);
      }
      poly(c,[[-78,-98],[0,-159],[78,-98]],'#80dbd9',l,4);
      line(c,[[-31,-97],[0,-154],[31,-97]],d,5);
      box(c,-74,-19,148,18,a,l);
      break;
    case 'seat':
      at(c,0,-32,()=>chair(c,0,0,a),1.42);
      for(const s of sides){
        star(c,56*s,-66,18,b);star(c,37*s,-13,11,l);
      }
      oval(c,0,-4,47,5,'#43306957');
      break;
    case 'candy':
      for(const i of [-1,1,0])at(c,i*43,-2,()=>{
        const h=i?82:138;
        floor(c,-4,-h,8,h,l);
        oval(c,0,-h,33,33,i?a:b,ink,3);
        const spiral=Array.from({length:42},(_,j)=>[j*.71*Math.sin(j/3),-h+j*.71*Math.cos(j/3)]);
        line(c,spiral,l,7);
      });
      break;
    case 'closet':
      box(c,-65,-142,130,141,d,l);
      for(const s of sides){
        box(c,s*31-28,-132,56,124,s<0?a:b,l);
        oval(c,s*13,-56,6,6,gold,ink);star(c,s*32,-88,23,l);
      }
      box(c,-71,-153,142,17,a,l);
      break;
    case 'mill':
      box(c,-59,-110,118,110,a,l);
      poly(c,[[-74,-102],[0,-166],[74,-102]],d,ink,4);
      wheel(c,0,-73,65,b,l,12);
      for(let i=0;i<12;i++)at(c,0,-73,()=>{c.rotate(i*TAU/12);box(c,-13,-69,26,10,b,cream);});
      break;
    case 'forge':
      box(c,-62,-77,124,75,b,l);
      for(const s of sides){
        line(c,[[s*32,-58],[-s*41,-142]],ink,17);
        line(c,[[s*32,-58],[-s*41,-142]],gold,9);
        at(c,-s*41,-142,()=>{c.rotate(-s*.69);box(c,-27,-12,54,24,d,l);});
      }
      wheel(c,0,-39,31,d,l);
      break;
    case 'reeds':
      for(let i=0;i<13;i++){
        const x=(i-6)*11,h=59+i*83%64;
        poly(c,[[x-9,-6],[x*1.16,-h],[x+10,-5]],i%2?'#529250':'#9bc951');
        if(i%3===0)oval(c,x*1.16,-h,6,15,'#af613b',ink);
      }
      break;
    case 'mug':
      oval(c,39,-60,34,26,null,l,13);
      box(c,-59,-99,99,97,a,l);oval(c,-9,-98,50,12,'#713e36',l,5);
      for(const i of [-1,0,1])line(c,[[i*18-11,-119],[i*18-16,-138],[i*18-9,-151]],cream,5);
      break;
    case 'tools':
      for(const s of sides){
        line(c,[[s*24,-42],[s*44,-139]],gold,9);oval(c,s*44,-139,16,20,d,l,5);
        rect(c,s*44-6,-161,12,22,ink);
      }
      box(c,-72,-80,144,79,a,l);
      box(c,-76,-76,152,23,d,b);
      for(const s of sides)floor(c,s*44-6,-66,12,25,l);
      break;
    case 'cone':
      for(const i of [-1,1,0]){
        const x=i*47,y=i?-96:-153;
        poly(c,[[x-25,-8],[x-5,y],[x+5,y],[x+25,-8]],'#f4662b',ink,3);
        rect(c,x-10,y*.72,20,13,l);rect(c,x-16,y*.45,32,13,l);
        floor(c,x-29,-14,58,13,d);
      }
      break;
    case 'tv':
      for(const s of sides)line(c,[[0,-102],[49*s,-160]],d,6);
      box(c,-74,-119,148,116,d,l);
      screen(c,-68,-109,107,96,a);
      for(let i=0;i<6;i++)rect(c,-61+i*15,-98,15,68,[l,b,'#42b9c9','#62be82',a,'#db517c'][i]);
      for(const y of [-85,-47])wheel(c,55,y,12,b,l,5);
      break;
    case 'sofa':
      box(c,-57,-109,114,106,a,l);
      for(const s of sides) {
        box(c,60*s-15,-69,30,67,b,l);
        box(c,22*s-20,-55,40,33,a,l);
        oval(c,22*s,-81,4,4,l,ink);
      }
      for(const s of sides)wheel(c,48*s,-7,9,d,l,4);
      break;
    case 'board':
      for(const s of sides)box(c,s*49-6,-97,12,97,d,l);
      box(c,-75,-148,150,111,b,l);
      for(let i=0;i<6;i++)at(c,-52+i*49%108,-125+(i%2)*44,()=>{
        c.rotate(i*.08-.27);
        floor(c,-13,-8,30,34,i%3?l:a);rect(c,-8,3,18,3,d);rect(c,-8,10,14,3,d);
        oval(c,0,-7,3,3,'#ec454e');
      });
      break;
    case 'number':
      box(c,-10,-94,20,92,d,l);
      box(c,-49,-23,98,21,a,l);
      screen(c,-76,-146,152,97,b);
      for(let x=-44;x<49;x+=44){
        for(const y of [-127,-101,-75])rect(c,x-14,y,28,5,b);
        for(const s of sides)rect(c,x+s*14-3,-122,5,s===-1&&x===0?18:45,b);
      }
      break;
    case 'dispenser':
      box(c,-48,-133,96,132,a,l);
      box(c,-51,-124,102,58,d,b);
      floor(c,-41,-105,82,11,ink);
      floor(c,-28,-99,56,62,cream);
      for(let y=-88;y<-43;y+=11)rect(c,-21,y,42,5,d);
      break;
  }
}

// The paint on the plaza is part of the ground, never a hidden collider.
// Keep the lower tip of each inlay near the spawn to orient an arriving player.
function inlay(c,motif,[,road,a,b,d,l]){
  const sides=[-1,1];
  function stroke(col,w,...points){line(c,points,col,w);}
  function ring(x,y,r,h,col,width=3){oval(c,x,y,r,h,null,col,width);}
  function stripe(x,y,w,h,tint){
    for(let i=0;i<9;i++)rect(c,x+i*w/9,y,w/15,h,tint);
  }
  switch(motif){
    case 'waltz':
      for(let i=0;i<41;i++){
        const x=385+i*24,y=707+Math.sin(i*.27)*52;
        at(c,x,y,()=>{c.rotate(i*.27);oval(c,-6,-2,7,4,i%2?d:b);oval(c,5,-2,2,4,i%2?d:b);});
      }
      for(const x of [431,1278])for(let i=0;i<3;i++)ring(x,687,98+13*i,47+6*i,b);
      break;
    case 'basket':
      stroke(l,4,[440,562],[1260,562],[1260,795],[440,795],[440,562]);
      stroke(l,4,[850,562],[850,795]);
      ring(850,676,93,76,l,5);ring(850,676,53,43,l);
      for(const x of [566,1134]) {
        ring(x,676,65,57,l,4);
        rect(c,x<800?440:x,627,126,99,a+'88');
      }
      break;
    case 'eclipse':
      oval(c,874,677,213,101,d,l,5);
      oval(c,874,677,175,84,a,b,4);oval(c,908,666,151,72,d);
      for(let i=0;i<19;i++)star(c,770+i*11,623+i*32%88,i%3?4:9,b);
      break;
    case 'stave':
      for(const y of [627,652,677,702,727])stroke(l,3,[310,y+34],[579,y],[1120,y],[1490,y+34]);
      for(let i=0;i<8;i++){
        const x=582+i*77,y=724-(i*50%75);
        oval(c,x,y,17,11,i%2?a:d,l);rect(c,x+12,y-71,5,71,l);
      }
      break;
    case 'tiles':
      for(let i=-6;i<=6;i++){
        const x=846+i*69;
        for(let j=0;j<4;j++)rect(c,x,592+j*49,65,44,(i+j)%2?b+'81':l+'7f');
        if(!(i%2))star(c,x+31,658,16,a,5);
      }
      break;
    case 'pulse':
      for(let i=0;i<4;i++){
        const y=658+i*12;
        stroke(i===0?b:i===1?l:d,5,[289,y],[597,y],[670,y-66],[731,y+48],[816,y-117],[883,y+97],[953,y],[1480,y]);
      }
      break;
    case 'sprocket':
      for(const [x,y,r] of [[807,677,112],[1088,667,73],[581,657,52]]){
        at(c,x,y,()=>{
          c.scale(1.48,.76);ring(0,0,r,r,a,17);ring(0,0,r-24,r-24,l,4);
          for(let i=0;i<14;i++){c.rotate(TAU/14);rect(c,-9,r,18,17,b);}
        });
      }
      break;
    case 'embers':
      for(const s of sides){
        const x=851+s*262;
        stroke(d,19,[x-85,524],[x+69,606],[x,673],[x+80,713],[x-75,821]);
        stroke(a,11,[x-85,524],[x+69,606],[x,673],[x+80,713],[x-75,821]);
        stroke(b,5,[x-85,524],[x+69,606],[x,673],[x+80,713],[x-75,821]);
      }
      break;
    case 'stencil':
      for(const s of sides){
        stroke(a,15,[814,641],[814+s*153,708],[814+s*299,619],[814+s*353,729]);
        stroke(l,6,[814,661],[814+s*153,728],[814+s*299,639],[814+s*353,749]);
      }
      for(let i=0;i<71;i++)oval(c,392+i*113%902,553+(i*81%248),3+i%7,3+i%7,i%2?a:b);
      break;
    case 'seal':
      ring(817,667,163,99,a,14);ring(817,667,142,83,l);
      star(c,817,667,73,gold,7);ring(817,667,42,42,d,3);
      for(const s of sides)for(let i=0;i<4;i++)rect(c,s<0?392:1000,628+26*i,246-i*36,9,b);
      break;
    case 'filmstrip':
      for(const s of sides)at(c,871,684,()=>{
        c.rotate(s*.187);
        rect(c,-572,-54,1144,108,d);
        for(let i=0;i<10;i++){
          rect(c,-558+i*113,-33,105,66,i%2?a:b);
          for(const y of [-48,40])for(let j=0;j<6;j++)rect(c,-558+i*113+j*18,y,9,7,l);
        }
      });
      break;
    case 'loops':
      for(const s of sides){
        const points=Array.from({length:82},(_,i)=>[322+i*13,665+Math.sin(i*.24)*s*93]);
        line(c,points,l,20);line(c,points,s>0?a:b,12);
      }
      for(let i=0;i<6;i++)star(c,405+i*170,664,26,l,5);
      break;
    case 'airlock':
      for(const y of [584,763]){
        rect(c,371,y,960,23,b);rect(c,371,y+7,960,4,d);
        for(let i=0;i<28;i++)rect(c,372+i*35,y+2,15,19,l);
      }
      for(let i=0;i<8;i++)stroke(a,9,[591+i*66,623],[607+i*66,677],[591+i*66,731]);
      break;
    case 'rain':
      for(let i=0;i<26;i++){
        const x=349+i*173%1054,y=570+i*39%223;
        ring(x,y,21,9,l);ring(x,y,33,12,l,1);
      }
      for(let i=0;i<7;i++)at(c,471+i*121,686+Math.sin(i)*54,()=>{
        for(let j=0;j<8;j++){c.rotate(TAU/8);poly(c,[[0,0],[22,-48],[-22,-48]],j%2?l:i%2?a:b,d,1);}
      });
      break;
    case 'sunburst':
      at(c,842,676,()=>{
        c.scale(1,.43);
        for(let i=0;i<33;i++){
          c.rotate(TAU/33);poly(c,[[-7,-61],[6,-61],[32,-299],[-35,-299]],i%2?a:d,l,1);
        }
        star(c,0,0,117,l,9);
      });
      break;
    case 'remix':
      for(const s of sides) {
        const x=852+201*s;
        at(c,x,687,()=>record(c,0,0,118,s>0?a:b));
        stroke(l,5,[x+112,618],[x+51,600],[x+27,647]);
      }
      for(let i=0;i<14;i++)rect(c,790+i*9,672,6,Math.cos(i)*68,l);
      break;
    case 'procession':
      for(let i=0;i<9;i++)at(c,415+i*114,673+31*Math.cos(i),()=>{
        poly(c,[[0,-63],[46,0],[0,63],[-46,0]],i%2?b:a,l,4);star(c,0,0,22,d);
      });
      break;
    case 'fault':
      for(let i=0;i<13;i++){
        const x=361+78*i;
        stroke(b,5,[x,599],[x,681-i%3*26],[x+48,698],[x+48,741+i%4*10]);
        ring(x,599,11,11,l,4);ring(x+48,741+i%4*10,8,8,a);
      }
      break;
    case 'waveform':
      for(let i=0;i<90;i++) {
        const h=12+Math.abs(Math.cos(i*.083)*Math.sin(i*.37))*109;
        rect(c,401+i*11,680-h,6,h*2,i%7?b:l);
      }
      break;
    case 'garden':
      for(let i=0;i<7;i++){
        const x=411+128*i,y=661+55*Math.cos(i*1.41);
        ring(x,y,47,37,b);ring(x,y,27,17,l);star(c,x,y-18,17,'#73bc4d',6);
      }
      break;
    case 'sprinkles':
      for(let i=0;i<19;i++){
        const x=321+57*i,y=569+i*71%215;
        oval(c,x,y,39,26,i%2?a:b,l,5);
        star(c,x,y,18,l,5);
      }
      break;
    case 'stream':
      for(const w of [106,92,84])stroke(w===106?d:w===92?l:'#59a8c3',w,[333,626],[563,739],[838,676],[994,607],[1374,705]);
      for(const x of [561,834,1201])for(let i=0;i<8;i++)box(c,x-56,564+i*30,116,29,b,l);
      break;
    case 'depot':
      for(let i=0;i<6;i++) {
        const x=369+157*i;
        stroke(l,6,[x,582],[x+62,766],[x+166,766]);
      }
      stripe(612,573,527,33,b);
      break;
    case 'bars':
      for(let i=0;i<6;i++)rect(c,549+i*94,613,91,113,[l,b,'#42b9c9','#62be82',a,'#db517c'][i]+'ae');
      for(const s of sides)stroke(l,9,[847+s*324,572],[847+s*415,614],[847+s*415,720],[847+s*324,766]);
      break;
    case 'queue':
      for(const w of [41,26,6])stroke(w===41?d:w===26?road:l,w,[462,596],[1135,596],[1206,633],[1184,687],[509,687],[458,725],[488,781],[1296,781]);
      break;
  }
}
function ground(c,room,layout,colors,motif){
  drawBiomeGround(c,room,layout);
  const [base,road,a,b,d,l]=colors;
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.rect(4,-FOOT,1873,1128);c.clip();
  rect(c,0,-FOOT,1880,1130,base);
  const wet=['stream','embers','rain'].includes(motif);
  const wood=['waltz','basket','stave','seal','waveform','depot'].includes(motif);
  const height=wood?23:wet?34:66, width=wood?152:wet?105:82;
  for(let j=0;j<1150/height;j++)for(let i=0;i<1920/width+1;i++){
    const x=i*width-j%2*width/2,y=j*height-FOOT;
    if(wet) {
      line(c,[[x,y],[x+21,y+7],[x+38,y-4],[x+72,y+1]],b+'47',3);
      rect(c,x+21,y+14,21,3,l+'45');
    }else{
      rect(c,x,y,width-2,height-2,(i+j)%4?d+'33':a+'29');
      rect(c,x+3,y+1,width-8,3,l+'21');
      rect(c,x+8,y+7,wood?56:4,3,l+'52');
      if(!wood)rect(c,x+width-10,y+height-10,4,3,l+'52');
    }
  }
  const route=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  for(const [tone,expand] of [[ink+'85',18],[d,12],[b,6],[road,0]]){
    for(const lane of route)line(c,lane.points,tone,lane.width+expand);
  }
  for(const lane of route) {
    const {points,width:w}=lane;
    c.save();
    c.setLineDash(wet?[5,12]:wood?[2,28]:[17,23]);
    line(c,points,l+'39',wet?w*.94:wood?w*.88:3);
    c.restore();
    for(const [x,y] of points){
      oval(c,x,y,w*.26,w*.22,base+'6f',b+'96',2);
      star(c,x,y,w*.15,l+'ae',4);
    }
  }
  c.save();c.globalAlpha=.76;inlay(c,motif,colors);c.restore();
  c.restore();
}

function air(c,time,still,motif,[, ,a,b,,l]){
  const t=still?0:time;
  c.save();c.globalAlpha*=.55;
  for(let i=0;i<34;i++){
    const x=64+(i*213)%1690+14*Math.cos(.83*i+t*.7);
    const y=49+(i*173+t*(21+i%4*6))%994;
    const r=2+2*Math.sin(i+3*t);
    if(motif==='rain')line(c,[[x,y],[x-8,y+23]],l,2);
    else if(['stencil','procession','sunburst','sprinkles'].includes(motif))at(c,x,y,()=>{
      c.rotate(i+t);rect(c,-4,-1,8,4,[a,b,l][i%3]);
    });
    else if(['fault','airlock','pulse','queue','bars'].includes(motif))rect(c,x,1065-y,r*3,3,b);
    else if(['embers','stream','garden'].includes(motif))oval(c,x,1075-y,r,r,a,l,1);
    else star(c,x,y,r*2,i%3?l:b);
  }
  c.restore();
}

function prop(c,p,colors,player){
  const base=p.y+p.h/2;
  c.save();
  c.translate(p.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-p.x)<=p.w/2+21)c.globalAlpha*=.38;
  // The promenade at the north edge is shallow. Preserve the full silhouette
  // of tall lanterns and clocks when a footplate is close to the map limit.
  const clearance=p.id==='lantern'?177:p.id==='pendulum'?190:0;
  const scaleY=Math.min(1.37,p.h/112,clearance?(base+FOOT-4)/clearance:1.37);
  c.scale(p.w/160,p.id==='pass'?1:scaleY);
  c.lineJoin='round';
  oval(c,0,-5,78,13,'#160d255c');
  fixture(c,p.id,colors,p.opened);
  c.restore();
}

const details={
  pass:"Traverse à fanaux. Deux potelets en métal surmontés de feux ronds. À la fermeture, barre à diagonales et disque rouge. À l’ouverture, deux chevrons clairs au sol.",
  pendulum:"Horloge à balancier. Coffre vertical à fronton circulaire, douze chiffres en pastilles et balancier de laiton décentré derrière une vitre sombre.",
  mirror:"Miroir à ampoules. Miroir cintré à deux rais de lumière sur verre d’eau, petits globes alignés sur les montants.",
  piano:"Piano droit. Caisse sur deux pieds massifs et clavier visible de face, partition ivoire ouverte sur le pupitre.",
  curtain:"Rideau à embrasses. Velours en plis alternés resserrés par deux rubans d’or sous une rampe de dix lampes.",
  plant:"Fougère en pot. Feuillage touffu en cinq lobes vert anis sur un pot à lèvre saillante.",
  bench:"Banc à dossier. Deux lattes de bois au dossier, assise à reflets sur deux supports sombres.",
  stairs:"Escalier à sept marches. Sept degrés soulignés de bandes de lumière alternées, plus larges au pied de la montée.",
  lantern:"Lanterne sur pied. Cage de verre à trois barreaux verticaux, chapeau en pyramide et lueur ambrée sur tige métallique.",
  books:"Rayons de manuels. Deux étagères de sept reliures hautes à languette claire, tranche du meuble en bois épais.",
  lockers:"Casiers ventilés. Trois portes à poignée verticale, étiquette crème en pied et fentes de ventilation gravées en tête.",
  trophy:"Coupe à deux anses. Coupe d’or à anses rondes et étoile gravée, haute tige sur socle à cartouche.",
  hoop:"Panier à filet. Panneau clair rectangulaire à tracé central et cerceau orangé, filet blanc en croisillons.",
  bell:"Cloche de la cour. Cloche jaune à large couronne et gros battant suspendu dans un portique à poutre colorée.",
  roof:"Balustrade du toit. Trois fenêtres éclairées sous une frise claire, six piquets de garde-corps découpent le ciel.",
  twins:"Colonnes de basses. Quatre grands cônes noirs à dôme central coloré dans une double tour de caissons bicolores.",
  discs:"Platine double. Deux disques noirs à étiquettes différentes et sillons luisants sur le banc de mixage.",
  light:"Rampe de trois spots. Traverse sur pied unique portant trois lampes rondes et leurs halos de couleurs alternées.",
  amp:"Ampli à grille. Boîtier bas à sept boutons sur une grille sombre de lames d’acier verticales.",
  mic:"Micro sur potence. Capsule inclinée à grille horizontale sur potence à pied en fourche et tige chromée.",
  drums:"Batterie de scène. Grosse caisse à peaux claires et cercle de rivets, deux toms entre des cymbales de cuivre.",
  sticks:"Paire de baguettes. Deux baguettes ivoire croisées, embouts dorés sur un étui à trois étoiles.",
  metronome:"Métronome à masse. Bois en pyramide graduée et tige inclinée vers la droite avec curseur circulaire.",
  beat:"Niveaux sonores. Barres lumineuses segmentées de trois couleurs dans un écran à vitre réfléchissante.",
  hall:"Fronton du manoir. Fronton triangulaire à étoile sur deux larges piliers. Porte cintrée à gonds de fer sur trois marches.",
  court:"Portes du gymnase. Double battant à hublots carrés, poignées de cuivre et grande horloge au sommet du linteau.",
  coffin:"Écrins de minuit. Deux hauts coffrets hexagonaux inclinés, garnitures claires sur chant et croix centrale.",
  organ:"Buffet d’orgue. Neuf tuyaux à bouches elliptiques forment deux ailes autour du clavier en éventail.",
  neon:"Néon aux crocs. Deux ailes déployées sous une étoile en haut du cintre sombre, crocs d’ivoire au centre.",
  booth:"Cabine de percussion. Fenêtre acoustique à reflet oblique révélant une grosse caisse, rangée de diodes en allège.",
  ecg:"Écran clinique. Trace brisée lumineuse sur une grille de contrôle bleue, piétement bas à double voyant.",
  battery:"Accumulateurs. Trois cellules verticales à indicateur de charge à barrettes. Celle du centre monte plus haut.",
  fan:"Ventilateur d’extraction. Turbine à cinq pales en pétales dans une bouche carrée à gros rivets clairs.",
  stacks:"Conduites verticales. Trois conduites métalliques coiffées d’une ouverture elliptique et cerclées de brides de couleur.",
  robot:"Géant mécanique. Automate de manège en blocs d’acier, bras terminés par deux roues latérales et grand moyeu ventral.",
  carousel:"Carrousel à lampes. Trois nacelles à différentes hauteurs sous un chapiteau rayé, rampe de neuf ampoules.",
  ferris:"Grande roue. Huit cabines bicolores autour d’une roue à rayons, chevalet triangulaire sur plate-forme.",
  ticket:"Guichet à auvent. Fenêtre à meneau unique et tablette saillante sous un store rayé à bandes évasées.",
  bucket:"Seaux de la fête. Paire de seaux rayés, grandes anses de fil clair derrière les bords épais.",
  volcano:"Cône de lave. Parois sombres à chenal incandescent. Bouche ovale lumineuse avec petite coulée en zigzag.",
  ship:"Bac à voiles. Voiles triangulaires aux deux côtés du mât, proue relevée et cinq hublots de laiton.",
  gem:"Grappe de cristaux. Trois prismes à pointe effilée sur une assise rectangulaire. Facettes claires à gauche.",
  brazier:"Vasque de braises. Cuve évasée sur deux pieds obliques, flammes découpées dont le centre devient jaune.",
  crossing:"Pont de pierre. Sept claveaux formant un dos d’âne sur deux piles de maçonnerie à socle commun.",
  van:"Fourgon de service. Fourgonnette à pare-brise en pente et bande latérale, roues à six rayons et grand phare.",
  cans:"Bombes de peinture. Cinq aérosols à bouchon saillant et étiquettes claires, hauteurs et teintes alternées.",
  boxes:"Caisses croisillonnées. Pyramide de trois caisses à renforts croisés et feuillards sur les deux bords.",
  steel:"Charpente métallique. Poutrelles à trois traverses et diagonales en croix boulonnées sur deux pieds.",
  vinyl:"Disque sur console. Grand disque de vinyle noir strié à pointe articulée sur console basse bicolore.",
  counter:"Guichet vitré. Plateau sous une vitre divisée en trois, petit interphone rond et plaque à bande sombre.",
  files:"Armoires à tiroirs. Deux colonnes de trois tiroirs à porte-étiquette et poignées horizontales foncées.",
  stamp:"Tampon à poignée. Manche rond de bois laqué à reflet pâle, semelle rectangulaire sur tampon encreur.",
  desk:"Bureau de service. Plateau à pieds massifs, pile de cinq dossiers décalés et pot de crayons en éventail.",
  marquee:"Marquise aux étoiles. Fronton à étoile dorée sur deux battants vitrés, deux guirlandes de douze lampes.",
  camera:"Caméra à bobines. Deux petites bobines perforées sur caméra à pare-soleil évasé à droite et pied en V.",
  film:"Bobines de pellicule. Deux disques de tailles différentes superposés et percés de six trous, socle de métal.",
  seats:"Rang de fauteuils. Trois sièges à dossier ajouré. Distinguer celui du centre par sa couleur contrastée.",
  target:"Cible d’exercice. Cinq cercles alternés autour d’une étoile claire, support en tréteau.",
  ribbon:"Rubans de gymnastique. Deux tiges en éventail et rubans en zigzag, étoile à cinq branches sur le socle.",
  medal:"Médaille d’or. Ruban en V bicolore et médaillon d’or frappé d’une étoile sur une base basse.",
  lift:"Élévateur industriel. Deux portes à grilles, montants d’acier et flèche de montée lumineuse au-dessus.",
  vent:"Grille de soufflage. Sept lames épaisses dans une gaine métallique horizontale aux arêtes contrastées.",
  umbrella:"Parapluies ouverts. Deux toiles déployées à panneaux triangulaires au centre, manches de cuivre en crochet.",
  house:"Maison à pignon. Maison à porte cintrée et deux fenêtres éclairées sous un toit pointu percé d’une cheminée.",
  fountain:"Fontaine à jets. Deux bassins de pierre superposés et jets bleus retombant de part et d’autre.",
  flowers:"Pots fleuris. Groupe de trois pots en terre cuite surmontés de fleurs à six pétales à cœur jaune.",
  automaton:"Automate sur roues. Mannequin de vitrine en fer à cadran denté et antenne, coudes articulés sur deux roulettes.",
  wagon:"Roulotte à guirlande. Petite roulotte en bois à deux roues à rayons et porte cintrée, frise de lumières.",
  tents:"Chapiteau étoilé. Toile rayée en pointe et entrée entrouverte surmontée d’une étoile d’or.",
  stalls:"Stand de la foire. Comptoir à trois panneaux ornés d’étoiles et rang de cinq ballons.",
  spool:"Bobines de montage. Trois cylindres striés de fil à grandes joues bicolores sur une base commune.",
  arches:"Arcades de la place. Baie centrale surélevée entre deux passages plus bas. Fond très sombre et corniche claire.",
  parade:"Char à grelots. Trois pointes à grelots sur chariot à rampe lumineuse et roues claires.",
  barrier:"Barrage rayé. Deux lisses en bandes obliques et montants à signaux rouge et bleu.",
  beacon:"Girophares. Paire de feux rouges entourant un feu bleu, carters métalliques cylindriques à ouïes horizontales.",
  coil:"Bobine sous tension. Cinq enroulements lumineux autour d’une tige verticale isolée sur socle aux arêtes claires.",
  tank:"Cuve à bulles. Réservoir vitré avec bulles en suspension de tailles variées et reflet vertical à gauche.",
  dish:"Antenne orientable. Grande parabole penchée vers la gauche sur trépied, récepteur sphérique au bout du bras.",
  radio:"Poste à poignée. Poste portable à poignée rectangulaire, cadran central entre deux haut-parleurs noirs.",
  ladder:"Échelle du toit. Échelle à sept barreaux sur deux montants aux bords très clairs.",
  projector:"Écran de projection. Panneau clair projetant deux montagnes et un soleil. Encadrement sombre à deux voyants.",
  lab:"Tubes de contrôle. Trois tubes verticaux de tailles différentes remplis de liquide coloré sur un porte-tubes.",
  harvest:"Cagette de tomates. Trois grosses tomates rouges aux feuilles en étoile dépassent d’une cagette ajourée.",
  glass:"Serre du laboratoire. Toit de verre en double pente et trois plants de tomates derrière les montants.",
  seat:"Chaise en lévitation. Chaise à dossier ajouré flottant au-dessus d’une ombre étroite, quatre éclats colorés.",
  candy:"Sucettes spiralées. Trois sucettes à spirale ivoire sur de longues tiges, disque central surélevé.",
  closet:"Armoire pastel. Deux portes de couleurs différentes avec étoile et bouton en laiton, corniche saillante.",
  mill:"Moulin du ruisseau. Petit bâtiment à toiture triangulaire derrière une roue hydraulique à douze aubes de bois.",
  forge:"Atelier aux marteaux. Deux marteaux croisés sur un coffre d’outils orné d’une grande roue à rayons.",
  reeds:"Roseaux de la mare. Hautes feuilles vertes fuselées et masses de roseaux brunes en épi allongé.",
  mug:"Tasse de café. Tasse à anse à droite avec ellipse de café et trois volutes de vapeur.",
  tools:"Boîte à outils. Deux clés dépassent d’un coffre métallique à deux fermoirs couleur ivoire.",
  cone:"Cônes de chantier. Trois cônes orange à bandes réfléchissantes sur de larges semelles, le plus haut au centre.",
  tv:"Téléviseur à mire. Six bandes verticales dans un poste à double antenne, deux boutons ronds sur le bord droit.",
  sofa:"Canapé sur roulettes. Deux coussins encadrés de bras rembourrés et deux roues sous le siège.",
  board:"Panneau d’affichage. Plusieurs avis épinglés de biais à un tableau monté sur deux poteaux.",
  number:"Afficheur de numéros. Triple indicateur numérique à segments lumineux sur écran à pied central.",
  dispenser:"Distributeur de tickets. Boîtier à fente rectangulaire sur pied large, rouleau de tickets clair à quatre traits sombres."
};

function district(world,motif,colors,brief,parade,shutter,alleys,plots,names) {
  const sprites=Object.fromEntries([...plots.map(([id])=>[id,details[id]]),['pass',details.pass]]);
  return [world,{
    brief,sprites,
    plan:()=>plan(world,parade,shutter,alleys,plots,names),
    ground:(c,room,layout)=>ground(c,room,layout,colors,motif),
    air:(c,room,layout,time,{reducedMotion=false}={})=>air(c,time,reducedMotion,motif,colors),
    prop:(c,room,p,time,{player}={})=>prop(c,p,colors,player)
  }];
}

// Each entry specifies a surface palette, the five race checkpoints, the
// shutter, then independent alley polylines and occupied ground rectangles.
export default Object.fromEntries([
  district("ASMRZ",'waltz',
    ["#512637","#93424a","#992550","#edba67","#412035","#ffe7a8"],
    "Le vestibule du manoir s’ouvre entre l’horloge et le piano. Une piste en laiton serpente sur le parquet ciré. La galerie rouge contourne le balcon par les loges et rejoint la volée de sept marches.",
    [[333,178],[645,239],[840,112],[1122,239],[1360,166]], [645,389],
    [
      [92,[80,548],[1740,548]],
      [68,[80,762],[333,762],[333,548]],
      [75,[333,762],[1360,762],[1360,548]],
      [63,[1360,762],[1740,762]],
      [73,[621,548],[483,652],[621,762],[834,665],[1054,762],[1206,652],[1054,548]],
      [68,[837,548],[834,665],[820,762]],
      [55,[1122,239],[1040,311],[1040,548]],
      [64,[1360,762],[1325,868],[1325,1040]]
    ],[
      ["hall",841,426,274,154], ["pendulum",503,420,150,159], ["piano",1194,417,183,123],
      ["curtain",1519,409,185,157], ["plant",206,406,102,117], ["bench",170,95,158,67],
      ["lantern",1498,78,79,87], ["mirror",1621,673,97,108], ["flowers",204,661,152,98],
      ["stairs",674,924,183,144], ["books",365,922,162,106], ["seat",1158,912,117,113]
    ],[["Horloge à balancier","Pendulum clock"],["Piano droit","Upright piano"]]),

  district("Atarashii Gakko",'basket',
    ["#86503d","#b27a49","#c4403a","#f6c866","#29415d","#fff1cf"],
    "Au-dessus du gymnase aux vantaux bleus, la rambarde du toit suit la ligne de course. Deux raquettes peintes encadrent la ligne médiane du terrain. Les gradins mènent au panier et les casiers au pavillon de la cloche.",
    [[314,232],[547,117],[819,117],[1035,245],[1372,245]], [1035,422],
    [
      [73,[80,552],[512,552],[512,792],[1305,792],[1305,548],[1740,548]],
      [64,[310,552],[310,791],[512,791]],
      [61,[1372,548],[1372,788],[1740,788]],
      [58,[80,791],[310,791]],
      [68,[512,552],[1035,548],[1305,548]],
      [87,[820,552],[820,792]],
      [57,[547,117],[637,264],[637,552]],
      [55,[512,792],[512,1040]],
      [55,[1305,792],[1305,1040]]
    ],[
      ["roof",824,423,280,160], ["hoop",466,413,149,146], ["lockers",1180,416,192,147],
      ["court",1533,416,212,171], ["bell",187,376,119,123], ["trophy",153,94,82,110],
      ["bench",1138,104,169,68], ["light",1570,87,118,98], ["stairs",1637,684,111,107],
      ["plant",184,650,104,108], ["board",647,926,151,115], ["books",365,937,160,97],
      ["desk",1135,919,161,124]
    ],[["Panier à filet","Basketball hoop"],["Casiers ventilés","Vented lockers"]]),

  district("Aural Vampire",'eclipse',
    ["#221529","#61204c","#d32857","#f76281","#211332","#ffc9d3"],
    "La lune cramoisie encastrée dans la piste fait face aux néons du club. Enrouler les allées par paliers entre orgue et amplis. La scène est prise entre deux retours de son, le balcon se gagne depuis les disques.",
    [[359,144],[643,123],[867,254],[1099,123],[1375,147]], [643,397],
    [
      [89,[80,559],[359,548],[572,570],[871,542],[1158,570],[1375,548],[1740,559]],
      [60,[359,548],[375,718],[604,793],[884,807],[1112,793],[1358,718],[1375,548]],
      [59,[80,841],[375,718],[572,570]],
      [63,[1158,570],[1358,718],[1740,841]],
      [60,[375,718],[477,833],[477,1040]],
      [57,[1358,718],[1295,833],[1295,1040]],
      [58,[1099,123],[1012,293],[1012,558]],
      [64,[643,548],[546,692],[607,792]]
    ],[
      ["neon",822,428,236,155], ["organ",505,428,140,151], ["twins",1187,417,164,160],
      ["coffin",1540,425,143,149], ["amp",207,378,144,104], ["curtain",1124,933,154,126],
      ["discs",1565,665,177,105], ["light",174,644,113,115], ["vinyl",302,939,155,108],
      ["lantern",1595,78,99,97], ["mic",693,899,103,104], ["stairs",148,105,137,87]
    ],[["Buffet d’orgue","Pipe organ"],["Colonnes de basses","Bass stacks"]]),

  district("Beat Banger — Safe Rhythm Studio",'stave',
    ["#263356","#5068a0","#e86669","#8fdceb","#322443","#fddd98"],
    "La portée en cinq lignes débouche sur la cabine vitrée. Faire circuler la piste entre les baguettes en croix, le métronome à contrepoids et les toms. Les retours diagonaux reprennent les angles du pupitre.",
    [[336,204],[604,98],[844,219],[1034,143],[1389,246]], [1034,424],
    [
      [72,[80,551],[336,548],[450,676],[618,550],[1034,548],[1194,672],[1389,548],[1740,548]],
      [62,[450,676],[296,804],[80,804]],
      [71,[296,804],[820,764],[1410,804],[1740,804]],
      [59,[450,676],[625,776],[813,553]],
      [59,[1194,672],[1014,777],[813,553]],
      [59,[1194,672],[1410,804]],
      [62,[604,98],[642,270],[642,550]],
      [57,[1410,804],[1305,863],[1305,1040]]
    ],[
      ["booth",839,426,256,146], ["metronome",488,423,142,154], ["drums",1188,431,182,152],
      ["sticks",1518,441,133,143], ["beat",192,420,162,117], ["discs",847,66,137,85],
      ["amp",1258,96,145,87], ["twins",1625,685,130,106], ["mic",209,650,90,107],
      ["light",662,921,127,119], ["piano",361,922,177,112], ["vinyl",1126,932,170,114]
    ],[["Métronome à masse","Mechanical metronome"],["Batterie de scène","Stage drums"]]),

  district("Big Mouth",'tiles',
    ["#425e5d","#8bb4ac","#d55d38","#e7b042","#2c455d","#fbf4c4"],
    "La sonnerie donne le départ d’un couloir en damier entre deux rangées de service. Le casier central tranche sur les deux autres. Une traverse en T longe la salle des trophées, puis descend aux bancs de la cour.",
    [[338,246],[641,246],[812,123],[1033,123],[1360,238]], [641,388],
    [
      [88,[80,548],[1740,548]],
      [60,[338,548],[338,801],[820,801]],
      [63,[820,801],[1360,801],[1360,548]],
      [56,[80,801],[338,801]],
      [58,[1360,801],[1740,801]],
      [63,[1033,123],[1033,548],[1033,708],[558,708],[558,548]],
      [68,[820,708],[820,801]],
      [58,[514,801],[514,1040]],
      [58,[1311,801],[1311,1040]]
    ],[
      ["court",827,422,253,161], ["lockers",484,435,186,140], ["bell",1172,429,155,137],
      ["books",1517,413,165,136], ["board",194,431,148,149], ["plant",131,107,88,100],
      ["bench",682,67,138,65], ["roof",1619,680,134,117], ["trophy",192,664,121,130],
      ["desk",372,924,149,108], ["stairs",670,916,164,130], ["hoop",1169,921,111,113],
      ["seats",1441,920,146,103]
    ],[["Casiers ventilés","Vented lockers"],["Cloche de la cour","Courtyard bell"]]),

  district("Bring Me the Horizon",'pulse',
    ["#1d3946","#355662","#ff704e","#4bffcc","#152238","#e8fff9"],
    "Le pouls part des accumulateurs, fait un crochet devant le moniteur clinique et rejoint les ventilateurs bleutés. Interrompre les joints des plaques techniques au droit des skids et des passages sous la passerelle.",
    [[305,173],[599,247],[851,94],[1043,242],[1386,123]], [1043,400],
    [
      [95,[80,548],[305,548],[480,604],[667,548],[1043,548],[1161,598],[1386,548],[1740,548]],
      [65,[80,816],[302,816],[480,604],[610,776],[823,594],[962,807],[1161,598],[1396,816],[1740,816]],
      [57,[305,548],[302,816]],
      [55,[1386,548],[1396,816]],
      [64,[610,776],[820,776],[962,807]],
      [57,[667,548],[664,317],[599,247]],
      [61,[1396,816],[1309,914],[1309,1040]],
      [62,[302,816],[182,926],[182,1040]]
    ],[
      ["ecg",841,429,261,153], ["battery",466,425,153,147], ["fan",1188,405,162,155],
      ["stacks",1540,418,162,169], ["twins",172,383,130,172], ["amp",662,82,134,72],
      ["dish",1667,120,94,112], ["vent",1588,659,163,97], ["beat",186,672,151,108],
      ["steel",402,924,163,98], ["light",669,926,143,105], ["coil",1122,918,137,130],
      ["beacon",1458,918,122,95]
    ],[["Accumulateurs","Power cells"],["Ventilateur d’extraction","Extractor fan"]]),

  district("Buckethead",'sprocket',
    ["#5e3a35","#9f5841","#c53436","#ffd258","#3b3141","#fff1ba"],
    "Le géant de métal fait face à trois engrenages incrustés dans le sol. Le circuit s’écarte des seaux du guichet, encercle le chapiteau et se resserre entre les manèges à ampoules. Les rayons des roues doivent rester lisibles de loin.",
    [[352,116],[659,241],[875,117],[1189,247],[1356,171]], [659,398],
    [
      [78,[80,540],[352,548],[458,606],[659,548],[1051,548],[1192,612],[1356,548],[1740,540]],
      [58,[458,606],[434,747],[602,815],[820,757],[977,809],[1196,741],[1192,612]],
      [68,[80,803],[304,803],[434,747]],
      [62,[1196,741],[1398,803],[1740,803]],
      [71,[458,606],[602,815]],
      [62,[977,809],[1192,612]],
      [61,[1189,247],[1051,269],[1051,548]],
      [54,[304,803],[202,932],[202,1040]],
      [54,[1398,803],[1301,917],[1301,1040]]
    ],[
      ["robot",857,429,256,158], ["carousel",506,407,170,171], ["ferris",1183,426,175,148],
      ["ticket",1503,405,178,172], ["bucket",231,388,122,107], ["wagon",135,83,126,86],
      ["stalls",1154,87,132,94], ["tents",1618,668,147,130], ["amp",190,651,146,92],
      ["light",650,937,124,106], ["bench",350,944,176,85], ["automaton",1124,932,106,120]
    ],[["Carrousel à lampes","Lit carousel"],["Grande roue","Ferris wheel"]]),

  district("Despicer",'embers',
    ["#511b39","#703449","#e94b25","#ffcb38","#2a1738","#ffe2a6"],
    "La chaussée haute franchit deux failles dans le basalte du purgatoire. La lave court sous les arches de pierre jusqu’aux brasiers, le bac attend à quai au-delà du dernier éclat de cristal. Détacher chaque reflet du socle des roches.",
    [[324,240],[644,111],[854,254],[1066,112],[1378,240]], [1066,404],
    [
      [76,[80,544],[324,548],[430,605],[644,539],[1066,548],[1260,620],[1378,548],[1740,553]],
      [70,[80,804],[324,804],[430,605]],
      [84,[324,804],[642,753],[813,760],[1091,813],[1378,804],[1740,804]],
      [68,[644,111],[644,539],[813,760],[1066,548]],
      [66,[1260,620],[1378,804],[1298,915],[1298,1040]],
      [56,[324,804],[515,853],[515,1040]],
      [55,[430,605],[642,753]]
    ],[
      ["volcano",852,429,294,152], ["crossing",475,422,178,145], ["ship",1203,406,136,151],
      ["gem",1534,436,162,144], ["brazier",181,425,142,161], ["lantern",212,85,81,90],
      ["stairs",838,90,152,97], ["arches",1596,658,170,135], ["stacks",184,617,122,107],
      ["coil",392,932,144,95], ["steel",657,917,137,138], ["dish",1152,912,112,108]
    ],[["Pont de pierre","Stone crossing"],["Bac à voiles","Sailing ferry"]]),

  district("Die Antwoord",'stencil',
    ["#30313d","#61606e","#f94c73","#f6e840","#191c26","#fbf7ea"],
    "La basse traverse l’entrepôt entre piles de caisses et colonnes de son. Les projections de peinture se rassemblent à la pointe des chevrons du parvis. Un passage latéral traverse la charpente pour rejoindre le fourgon de scène.",
    [[316,196],[630,111],[867,111],[1056,249],[1371,163]], [630,411],
    [
      [86,[80,548],[1740,548]],
      [61,[316,548],[316,749],[472,805],[789,772],[1144,796],[1371,733],[1371,548]],
      [56,[80,822],[316,749]],
      [56,[1371,733],[1740,822]],
      [72,[472,805],[630,548],[789,772],[1056,548],[1144,796]],
      [57,[1056,249],[1056,548]],
      [57,[472,805],[507,894],[507,1040]],
      [57,[1144,796],[1292,869],[1292,1040]]
    ],[
      ["twins",828,425,258,157], ["steel",478,423,165,149], ["van",1182,415,166,134],
      ["cans",1548,431,174,131], ["mic",175,452,102,142], ["amp",186,90,138,88],
      ["boxes",1067,94,138,100], ["discs",1611,659,147,120], ["radio",184,631,145,95],
      ["light",349,904,125,87], ["vent",648,928,174,98], ["vinyl",1122,925,166,117]
    ],[["Charpente métallique","Steel frame"],["Fourgon de service","Service van"]]),

  district("Discipline: The Record of a Crusade",'seal',
    ["#402331","#803c43","#b55a33","#d7ac56","#362333","#fce1ac"],
    "Disposer les armoires de Saint Arcadia autour de la double empreinte de cire. Le guichet administratif fait face à la rosace, le pupitre et le tampon sont installés chacun sur un côté. Les dépôts sont reliés par trois passages à angles droits.",
    [[328,153],[638,153],[849,242],[1038,242],[1378,153]], [1038,377],
    [
      [79,[80,548],[1740,548]],
      [58,[328,548],[328,800],[1378,800],[1378,548]],
      [63,[80,800],[328,800]],
      [63,[1378,800],[1740,800]],
      [65,[638,153],[638,548],[638,800]],
      [65,[1038,548],[1038,800]],
      [57,[328,673],[638,673]],
      [57,[1038,673],[1378,673]],
      [55,[497,800],[497,1040]],
      [55,[1313,800],[1313,1040]]
    ],[
      ["counter",824,430,288,152], ["files",486,397,179,174], ["stamp",1174,436,137,137],
      ["books",1525,411,174,164], ["desk",187,429,137,129], ["pendulum",852,83,101,114],
      ["plant",1616,98,94,85], ["bench",1634,673,134,83], ["lantern",176,653,102,138],
      ["board",348,936,127,106], ["stairs",682,911,166,113], ["hall",1138,936,189,134]
    ],[["Armoires à tiroirs","Filing drawers"],["Tampon à poignée","Hand stamp"]]),

  district("Elvira",'filmstrip',
    ["#271e44","#58326a","#b93979","#ce81fb","#201432","#ffd497"],
    "Le tapis s’enroule autour du guichet de Falwell. La pellicule claire qui le traverse forme un X devant la marquise violette. Les bobines jaillissent à droite du cinéma, une rampe de projecteurs indique la sortie de secours.",
    [[362,219],[645,239],[890,94],[1057,161],[1366,237]], [645,402],
    [
      [94,[80,548],[362,548],[611,578],[645,548],[1057,548],[1101,578],[1366,548],[1740,548]],
      [67,[80,807],[362,797],[820,760],[1366,797],[1740,807]],
      [57,[362,548],[420,691],[362,797],[506,875],[506,1040]],
      [69,[1366,548],[1301,691],[1366,797]],
      [75,[611,578],[1103,779]],
      [75,[1101,578],[594,779]],
      [60,[1057,161],[1057,548]],
      [58,[1366,797],[1571,919],[1571,1040]]
    ],[
      ["marquee",852,426,274,152], ["ticket",492,418,162,150], ["film",1204,430,153,126],
      ["curtain",1521,417,164,161], ["camera",211,443,127,137], ["amp",309,80,126,78],
      ["lantern",1501,86,91,86], ["seats",1606,694,141,87], ["light",195,667,113,123],
      ["stairs",654,927,169,135], ["projector",367,943,138,107], ["mirror",1129,914,105,141]
    ],[["Guichet à auvent","Awning kiosk"],["Bobines de pellicule","Film reels"]]),

  district("Gushing over Magical Girls — Safe Adult Reinterpretation",'loops',
    ["#694383","#9959a2","#e65095","#68eae2","#362459","#fff3af"],
    "La salle d’exercice est balayée par deux rubans qui se croisent devant le podium. Quatre passages en biais conduisent à la cible ou aux médailles. Un ruban de lumière turquoise borde la galerie de repos au sud.",
    [[319,128],[656,256],[899,145],[1048,249],[1381,128]], [1048,391],
    [
      [79,[80,548],[319,548],[463,620],[656,548],[1048,548],[1223,620],[1381,548],[1740,548]],
      [68,[80,838],[313,754],[463,620],[679,810],[865,692],[1007,810],[1223,620],[1379,754],[1740,838]],
      [68,[313,754],[492,806],[679,810]],
      [65,[1007,810],[1227,806],[1379,754]],
      [72,[656,256],[656,548],[865,692],[1048,548]],
      [54,[865,692],[820,760]],
      [61,[492,806],[492,1040]],
      [57,[1379,754],[1322,861],[1322,1040]]
    ],[
      ["ribbon",853,427,258,145], ["target",479,415,172,149], ["medal",1181,429,155,150],
      ["lockers",1537,449,176,135], ["bench",194,445,136,101], ["gem",593,93,95,94],
      ["trophy",1150,92,103,110], ["plant",1651,681,102,106], ["mic",204,650,94,122],
      ["light",380,934,125,116], ["mirror",665,932,135,120], ["stairs",1144,923,151,116]
    ],[["Cible d’exercice","Training target"],["Médaille d’or","Gold medal"]]),

  district("Haydee — Safe Adaptation",'airlock',
    ["#263939","#345450","#558579","#7ffe94","#132233","#cbf8d3"],
    "La porte de la zone verte dessert deux cours techniques, une gaine de ventilation et un anneau de batteries. La double ligne verte recule de marche en marche devant la cage d’élévateur. Séparer les bandes des passerelles des plaques d’acier.",
    [[346,247],[642,111],[811,111],[1045,111],[1366,247]], [642,418],
    [
      [70,[80,549],[346,548],[346,607],[540,607],[540,548],[1139,548],[1139,607],[1366,607],[1366,548],[1740,548]],
      [64,[80,809],[540,809],[540,742],[1139,742],[1139,809],[1740,809]],
      [63,[346,607],[346,809]],
      [64,[1366,607],[1366,809]],
      [64,[1045,111],[1045,548]],
      [76,[642,548],[642,742]],
      [58,[1045,548],[1045,742]],
      [55,[508,809],[508,1040]],
      [55,[1308,809],[1308,1040]]
    ],[
      ["lift",834,427,247,151], ["fan",495,408,157,166], ["vent",1193,439,157,126],
      ["steel",1554,411,187,179], ["boxes",186,402,137,144], ["stacks",218,100,117,109],
      ["beacon",1383,81,121,101], ["tank",1638,663,118,127], ["battery",190,641,133,129],
      ["coil",358,929,146,117], ["ladder",653,916,89,146], ["ecg",1148,921,164,117]
    ],[["Ventilateur d’extraction","Extractor fan"],["Grille de soufflage","Air vent"]]),

  district("Hoshi",'rain',
    ["#273e64","#415b80","#f35673","#83cee1","#242d4b","#ffd694"],
    "Les parapluies d’une rue parisienne masquent les reflets des lampes. Depuis le bassin, deux boulevards longent la petite salle de spectacle, puis une allée pavée serpente entre fleurs et terrasses. Ne pas couvrir les cercles de pluie.",
    [[339,110],[637,230],[825,179],[1031,217],[1361,108]], [1031,402],
    [
      [81,[80,548],[339,548],[637,548],[825,569],[1031,548],[1361,548],[1740,548]],
      [62,[80,791],[303,748],[493,808],[684,733],[820,764],[1049,719],[1222,805],[1468,755],[1740,791]],
      [61,[339,548],[430,642],[303,748]],
      [75,[637,230],[637,548],[493,808]],
      [62,[1361,548],[1254,647],[1468,755]],
      [68,[1031,548],[1222,805]],
      [60,[825,569],[820,764]],
      [57,[493,808],[496,1040]],
      [58,[1468,755],[1571,867],[1571,1040]]
    ],[
      ["curtain",832,426,259,150], ["umbrella",491,423,155,137], ["fountain",1180,421,171,143],
      ["house",1549,411,173,174], ["flowers",190,426,161,108], ["lantern",607,81,96,101],
      ["bench",1130,74,148,76], ["arches",1613,657,157,113], ["plant",201,659,106,103],
      ["ticket",354,915,145,133], ["stairs",647,931,162,106], ["mic",1180,921,122,121]
    ],[["Parapluies ouverts","Open umbrellas"],["Fontaine à jets","Twin fountain"]]),

  district("House of 1000 Corpses",'sunburst',
    ["#583738","#915745","#c94736","#e4ae49","#332236","#ffedbe"],
    "La galerie des curiosités prolonge la roue peinte au sol par un automate de fer. Les deux allées des forains prennent le relais jusqu’à la roulotte. Tracer des éclats crème sur les enseignes et les feux de la petite fête.",
    [[331,217],[667,99],[829,243],[1107,182],[1362,234]], [667,409],
    [
      [84,[80,552],[331,548],[667,548],[1026,548],[1362,548],[1740,548]],
      [67,[80,809],[351,809],[842,685],[1352,809],[1740,809]],
      [68,[331,548],[484,668],[351,809]],
      [68,[1362,548],[1220,668],[1352,809]],
      [74,[667,548],[842,685],[1026,548]],
      [67,[1107,182],[1026,279],[1026,548]],
      [58,[842,685],[820,760]],
      [61,[351,809],[237,898],[237,1040]],
      [59,[1352,809],[1312,909],[1312,1040]]
    ],[
      ["automaton",841,429,222,156], ["tents",501,420,192,150], ["wagon",1174,432,178,148],
      ["stalls",1526,416,192,147], ["ticket",179,433,137,132], ["boxes",211,86,134,90],
      ["lantern",1473,85,88,104], ["ferris",1638,673,128,123], ["seats",195,649,150,98],
      ["camera",389,926,118,104], ["bench",657,910,170,96], ["curtain",1169,921,160,127]
    ],[["Chapiteau étoilé","Star tent"],["Roulotte à guirlande","Bulb-lined wagon"]]),

  district("Italian Brainrot",'remix',
    ["#2f445b","#48688a","#ec6541","#ffcb56","#252044","#93fff5"],
    "Deux platines géantes se découpent sur le pavage de la place du Remix. Des fentes de réglage relient le banc des disques aux arcades. Ouvrir la ligne des bobines vers le projecteur aux images de montagnes.",
    [[359,158],[636,216],[855,112],[1046,252],[1378,182]], [1046,419],
    [
      [74,[80,548],[1740,548]],
      [59,[80,805],[359,805],[512,734],[625,809],[1063,809],[1181,734],[1378,805],[1740,805]],
      [59,[359,548],[512,734]],
      [63,[1378,548],[1181,734]],
      [61,[636,216],[636,548],[752,645],[625,809]],
      [68,[1046,548],[960,647],[1063,809]],
      [74,[752,645],[960,647]],
      [55,[512,734],[501,1040]],
      [55,[1181,734],[1316,876],[1316,1040]]
    ],[
      ["discs",848,433,256,141], ["spool",485,415,156,168], ["arches",1194,408,154,162],
      ["projector",1558,420,171,170], ["twins",202,411,136,167], ["plant",158,96,94,108],
      ["mic",1239,91,104,102], ["beat",1627,674,152,126], ["radio",205,642,161,123],
      ["stairs",646,923,160,114], ["camera",387,924,109,118], ["vinyl",1152,927,154,115]
    ],[["Bobines de montage","Editing spools"],["Arcades de la place","Plaza arches"]]),

  district("Joker New 52",'procession',
    ["#372346","#55416a","#a53bd4","#73ce47","#181d3e","#f7efd3"],
    "Les losanges du cortège traversent la chaussée de Gotham en oblique. Déporter le char à grelots derrière la barricade des feux de circulation. Séparer les confettis des trottoirs, les reflets des vitrines et les caisses de la ruelle.",
    [[337,169],[639,249],[890,172],[1051,99],[1386,196]], [639,382],
    [
      [94,[80,548],[337,548],[639,548],[837,588],[1062,548],[1386,548],[1740,548]],
      [76,[80,786],[381,786],[609,727],[1063,804],[1386,736],[1740,786]],
      [65,[337,548],[381,786],[508,853],[508,1040]],
      [73,[639,548],[609,727],[837,588],[1063,804]],
      [57,[1051,99],[1062,272],[1062,548]],
      [63,[1386,548],[1386,736],[1290,888],[1290,1040]],
      [65,[837,588],[820,760]]
    ],[
      ["barrier",817,428,260,155], ["parade",487,429,169,143], ["beacon",1178,419,157,149],
      ["van",1548,431,181,121], ["boxes",177,411,132,140], ["lantern",614,75,84,95],
      ["booth",1620,103,128,105], ["roof",1629,645,121,137], ["cans",192,636,151,109],
      ["steel",386,923,154,117], ["stairs",659,914,164,128], ["light",1155,923,145,113]
    ],[["Char à grelots","Jingle float"],["Girophares","Warning lights"]]),

  district("Karune Cal",'fault',
    ["#192e38","#3d5360","#9170e2","#65f5ac","#1b162f","#ddffe3"],
    "Dans la friche, le réseau d’anciennes pistes électriques se ramifie depuis la charpente dénudée. La branche courte longe une cuve de verre, l’autre passe entre antenne et faisceau de conduites. Le halo vert doit rester un calque autonome.",
    [[313,225],[652,114],[889,223],[1046,123],[1351,218]], [1046,389],
    [
      [77,[80,548],[313,548],[455,619],[589,548],[1046,548],[1180,631],[1351,548],[1740,548]],
      [68,[80,831],[313,745],[552,801],[720,725],[906,725],[1055,804],[1351,745],[1740,831]],
      [67,[313,548],[313,745]],
      [61,[455,619],[552,801],[589,548]],
      [63,[652,114],[652,258],[589,319],[589,548]],
      [65,[1351,548],[1351,745]],
      [64,[1180,631],[1055,804],[1046,548]],
      [53,[313,745],[499,884],[499,1040]],
      [61,[1351,745],[1321,981],[1321,1040]]
    ],[
      ["steel",822,430,309,153], ["tank",457,434,141,145], ["stacks",1182,430,136,153],
      ["dish",1526,433,176,144], ["vent",186,390,132,108], ["lantern",118,103,83,98],
      ["battery",850,82,128,102], ["coil",1610,688,157,121], ["fan",176,632,141,108],
      ["boxes",342,930,134,112], ["ecg",650,911,158,135], ["ladder",1155,918,109,128]
    ],[["Cuve à bulles","Bubbling tank"],["Conduites verticales","Upright pipes"]]),

  district("Kazaam",'waveform',
    ["#442539","#724239","#c95949","#d8923e","#301d32","#fce7ba"],
    "Le théâtre désaffecté est traversé par la forme d’onde qui part du poste portable. Dessiner les arêtes des marches sous le grand rideau et faire monter l’échelle de service jusqu’à la rambarde du toit. Les places du fond restent accessibles.",
    [[349,110],[634,228],[824,233],[1041,158],[1372,228]], [634,411],
    [
      [86,[80,548],[349,548],[582,590],[820,548],[1041,590],[1372,548],[1740,548]],
      [60,[80,811],[349,750],[573,801],[820,760],[1165,808],[1372,750],[1740,811]],
      [72,[349,548],[349,750],[582,590],[820,760],[1041,590],[1372,750],[1372,548]],
      [59,[1041,158],[1041,590]],
      [55,[349,750],[511,838],[511,1040]],
      [57,[1372,750],[1304,860],[1304,1040]],
      [67,[820,548],[820,760]]
    ],[
      ["radio",826,428,273,153], ["curtain",486,413,155,169], ["ladder",1182,424,103,169],
      ["roof",1543,439,182,136], ["ticket",174,414,130,153], ["bench",758,88,165,73],
      ["light",1469,79,121,98], ["stairs",1630,669,126,120], ["seats",192,637,162,86],
      ["projector",360,932,137,123], ["amp",661,935,165,102], ["mic",1147,932,96,116]
    ],[["Rideau à embrasses","Gathered curtains"],["Échelle du toit","Roof ladder"]]),

  district("Killer Tomatoes from Outer Space",'garden',
    ["#27554c","#507d57","#de4731","#c0dd56","#233548","#ffe3a1"],
    "Les fruits peints au sol roulent entre les serres et la rue de San Diego. Le panneau vitré du laboratoire donne sur une cargaison renversée. Séparer les cageots de bois, les tubes lumineux et les toits translucides.",
    [[326,251],[627,143],[850,117],[1058,219],[1364,197]], [1058,431],
    [
      [84,[80,548],[326,548],[627,548],[876,634],[1058,548],[1364,548],[1740,548]],
      [64,[80,808],[326,808],[564,750],[831,796],[1058,750],[1364,808],[1740,808]],
      [69,[326,548],[564,750],[627,548]],
      [69,[1364,548],[1058,750],[1058,548]],
      [57,[627,143],[627,548]],
      [65,[876,634],[831,796]],
      [57,[326,808],[495,845],[495,1040]],
      [57,[1364,808],[1305,882],[1305,1040]]
    ],[
      ["glass",850,429,277,151], ["lab",467,423,162,157], ["harvest",1188,413,136,164],
      ["tank",1523,419,169,158], ["van",183,410,142,129], ["flowers",197,100,133,89],
      ["bench",1397,76,160,78], ["boxes",1628,677,143,117], ["plant",193,667,103,124],
      ["fan",380,939,138,107], ["desk",647,915,175,126], ["stacks",1130,938,136,116]
    ],[["Tubes de contrôle","Test tubes"],["Cagette de tomates","Tomato crate"]]),

  district("Kyary Pamyu Pamyu",'sprinkles',
    ["#664275","#ab78a8","#f770af","#93efef","#503867","#fff0b2"],
    "Le tapis de pois encadre la chaise suspendue dans la chambre pastel. Le couloir tourne autour des sucettes puis revient vers le miroir à ampoules. Chaque meuble flottant conserve son ombre séparée pour marquer sa position.",
    [[344,182],[666,111],[860,252],[1073,161],[1387,241]], [666,429],
    [
      [74,[80,548],[344,548],[542,602],[666,548],[1040,548],[1198,609],[1387,548],[1740,548]],
      [70,[80,808],[344,808],[542,602],[820,760],[1198,609],[1387,808],[1740,808]],
      [61,[344,548],[344,808],[644,808],[820,760],[1037,808],[1387,808],[1387,548]],
      [60,[1073,161],[1040,253],[1040,548]],
      [64,[666,548],[644,808]],
      [64,[1040,548],[1037,808]],
      [59,[344,808],[182,918],[182,1040]],
      [59,[1387,808],[1572,923],[1572,1040]]
    ],[
      ["seat",848,423,229,166], ["candy",516,415,160,171], ["closet",1174,418,170,159],
      ["mirror",1534,436,128,144], ["flowers",202,425,164,99], ["lantern",866,86,81,100],
      ["umbrella",1338,85,115,87], ["piano",1624,685,173,108], ["plant",205,665,111,115],
      ["bench",352,927,161,90], ["light",694,911,139,125], ["stairs",1159,922,169,121]
    ],[["Sucettes spiralées","Spiral lollipops"],["Armoire pastel","Pastel wardrobe"]]),

  district("Les Aventures de Saturnin",'stream',
    ["#256e77","#965939","#e77844","#e4b765","#2b484d","#ffedb0"],
    "Un ruisseau court entre les roseaux du village et le moulin. Relier les deux rives par trois petits ponts de planches à hauteur des marteaux de Popof. Les toits en pente et les pots de fleurs découpent les façades du village miniature.",
    [[337,242],[637,192],[895,99],[1045,209],[1365,142]], [637,424],
    [
      [73,[80,548],[337,548],[556,553],[637,548],[834,556],[1045,548],[1202,556],[1365,548],[1740,548]],
      [62,[80,808],[337,772],[556,800],[834,761],[1202,798],[1365,773],[1740,808]],
      [85,[556,553],[556,800]],
      [83,[834,556],[834,761]],
      [85,[1202,556],[1202,798]],
      [58,[1045,209],[1045,548]],
      [56,[337,772],[188,875],[188,1040]],
      [58,[1365,773],[1301,878],[1301,1040]]
    ],[
      ["forge",829,428,267,154], ["mill",485,413,166,171], ["house",1186,414,159,168],
      ["crossing",1546,424,190,146], ["reeds",178,393,119,140], ["flowers",243,93,141,88],
      ["tools",1159,85,109,88], ["ship",1628,668,147,133], ["plant",178,661,107,102],
      ["bench",359,925,173,85], ["bell",677,925,122,131], ["fountain",1170,917,146,117]
    ],[["Moulin du ruisseau","Brook mill"],["Maison à pignon","Gabled house"]]),

  district("Les Chevaliers du Fiel",'depot',
    ["#57595e","#74777a","#ec763a","#fbd04e","#27465a","#f7f2ce"],
    "Les places en épi de la cour municipale longent la ligne jaune du dépôt. Le fourgon est garé près des cônes de chantier. Une traverse en biais passe devant le bureau et se termine au pied du café encore fumant.",
    [[342,206],[632,121],[855,194],[1042,248],[1359,222]], [1042,432],
    [
      [96,[80,548],[1740,548]],
      [75,[80,801],[1740,801]],
      [63,[342,548],[445,801]],
      [58,[529,548],[622,801]],
      [58,[743,548],[833,801]],
      [62,[1042,548],[1134,801]],
      [65,[1359,548],[1450,801]],
      [53,[632,121],[632,548]],
      [53,[445,801],[503,930],[503,1040]],
      [53,[1450,801],[1321,903],[1321,1040]]
    ],[
      ["desk",841,432,263,149], ["van",475,422,165,148], ["cone",1186,424,149,143],
      ["tools",1528,426,161,161], ["board",193,411,147,163], ["bench",205,78,146,69],
      ["boxes",1298,93,119,101], ["roof",1629,688,138,126], ["mug",219,657,144,121],
      ["steel",357,926,137,118], ["barrier",664,936,180,104], ["files",1175,932,141,122]
    ],[["Fourgon de service","Service van"],["Cônes de chantier","Traffic cones"]]),

  district("Les Inconnus",'bars',
    ["#224169","#45578c","#ef5278","#67dbce","#252038","#ffee7f"],
    "La mire de télévision est imprimée au milieu du plateau. Les rampes de spots éclairent le canapé sur roulettes et la caméra à deux bobines. Faire alterner les couloirs rectilignes de la régie avec les diagonales du changement de décor.",
    [[327,244],[644,151],[861,243],[1057,151],[1372,243]], [644,416],
    [
      [78,[80,548],[327,548],[470,647],[644,548],[1057,548],[1237,647],[1372,548],[1740,548]],
      [74,[80,808],[327,808],[470,647],[644,808],[1057,808],[1237,647],[1372,808],[1740,808]],
      [61,[327,548],[327,808]],
      [60,[1372,548],[1372,808]],
      [63,[1057,151],[1057,548]],
      [59,[644,548],[644,808]],
      [59,[1057,548],[1057,808]],
      [54,[327,808],[497,878],[497,1040]],
      [54,[1372,808],[1311,912],[1311,1040]]
    ],[
      ["tv",835,426,257,160], ["sofa",486,422,174,145], ["camera",1194,434,142,154],
      ["light",1533,418,162,169], ["curtain",175,423,140,166], ["amp",205,96,128,90],
      ["projector",850,83,152,98], ["seats",1632,682,157,107], ["mic",185,660,98,132],
      ["desk",341,948,156,93], ["radio",665,914,157,108], ["film",1169,921,154,114]
    ],[["Canapé sur roulettes","Wheeled sofa"],["Caméra à bobines","Twin-reel camera"]]),

  district("Les Kassos",'queue',
    ["#51636c","#927556","#f38339","#8ecab9","#303947","#f4efc6"],
    "Une file en S quitte le distributeur orange, longe les fauteuils et se replie devant le numéro lumineux du bureau de médiation. Réserver la galerie du fond aux archives. Poser les petits avis décalés sur un panneau de liège.",
    [[323,166],[622,253],[849,113],[1044,197],[1383,118]], [1044,381],
    [
      [82,[80,548],[1740,548]],
      [73,[80,810],[323,810],[323,548]],
      [74,[1383,548],[1383,810],[1740,810]],
      [65,[323,810],[1383,810]],
      [61,[622,253],[622,548]],
      [65,[323,605],[1169,605],[1169,694],[544,694],[544,794]],
      [60,[1383,737],[1169,737],[1169,694]],
      [58,[323,810],[507,894],[507,1040]],
      [56,[1383,810],[1312,914],[1312,1040]]
    ],[
      ["number",850,430,247,149], ["dispenser",483,426,130,153], ["counter",1194,413,157,168],
      ["board",1535,425,178,153], ["files",184,412,121,157], ["books",561,87,134,88],
      ["bench",1651,80,133,74], ["seats",1610,677,154,114], ["plant",171,660,105,122],
      ["desk",337,945,148,96], ["sofa",676,918,158,109], ["pendulum",1151,926,111,132]
    ],[["Distributeur de tickets","Ticket dispenser"],["Guichet vitré","Glazed counter"]])
]);
