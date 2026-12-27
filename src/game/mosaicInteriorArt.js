import { streetWindow } from './mosaicArcadesElevation.js';
import { districtRoute } from './districtRpgSites.js';
import { drawInteriorVista } from './mosaicInteriorVistas.js';
import { glacierFloor, glacierObstacle, glacierRail, glacierSide, glacierSkyline } from './mosaicGlacierArt.js';
import { drawArenaBanners, drawInteriorSign } from './mosaicInteriorSigns.js';

// Original pixel backgrounds for the City. Each cell occupies 32 working
// pixels, drawn at 2× into the 832 × 576 board. Keep the centre of every
// walkable cell clear for the avatar, interaction marks and line of sight.
// Colours follow mosaicLeafArchitecture, mosaicRingArt and mosaicRainArt.
const styles = {
  // grout, floor, raised edge, shadow, metal/timber, cap, trim, lamps
  glacier:  ['#194161','#23547a','#327ca4','#0a1a39','#498eae','#9ad5e9','#ffcf81','#76ffdb'],
  dojo:     ['#472831','#774338','#a76042','#251626','#913d25','#c36636','#ffd277','#ffa258'],
  bastion:  ['#152633','#2c4050','#445c6b','#081425','#425650','#6d8269','#c7d39b','#78e8ff'],
  precinct: ['#192333','#374557','#556577','#0d1222','#553440','#986048','#e9b675','#fc4753'],
  vault:    ['#0d2b37','#19505a','#2e6968','#091529','#764335','#c38041','#ffd677','#58e6d2'],
  neon:     ['#101833','#242451','#393b6e','#090e24','#3a255d','#63538b','#ef68ae','#62eeff'],
  tomb:     ['#402830','#79533e','#9e744d','#261923','#815431','#c48742','#ffdf81','#52ebc6'],
  stage:    ['#221b36','#422853','#69416a','#100f25','#3d2961','#815593','#fb92bc','#ad8fff'],
  mill:     ['#242330','#493c3e','#6a5450','#0f1521','#713420','#bc542d','#ffbf56','#ff842d'],
  manor:    ['#341b30','#692b3b','#974455','#170e1e','#612e32','#a25934','#e8b465','#ff9664'],
  lab:      ['#1a303e','#385560','#537783','#101c2a','#496978','#90b3bd','#e4ffe8','#4bffbc']
};

// Preserve each building material while changing the local light and
// flooring. Seeds belong to the room, never to the save or frame clock.
const lights={
  dojo:['#ff965b','#f4ac52','#ff8651','#f5cd7a'],
  bastion:['#73dcff','#ffbf62','#95fbcb','#84b9ff'],
  precinct:['#fc4753','#f96642','#eb4054','#d9445c'],
  vault:['#66eed1','#9ee4fe','#9bcde8','#58e6d2'],
  neon:['#62eeff','#ff58cd','#8affcb','#ffc861'],
  tomb:['#fba355','#54ead2','#ffb43e','#5de7da'],
  stage:['#63d6ff','#f5758f','#5bffdb','#ad8fff'],
  mill:['#ff842d','#ffac4d','#e87736','#eb572f'],
  manor:['#ff9664','#e9966f','#ffa453','#e9c578'],
  lab:['#4bffbc','#63deff','#87ffa6','#f3db72']
};
function roomPalette(style,p,seed){
  if(!Object.hasOwn(lights,style))return p;
  const colors=p.slice();
  colors[7]=lights[style][seed%4];
  return colors;
}

function brushes(c, seed) {
  function random(n) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(n*seed/4294967296);
  }
  function box(x,y,w,h,tint){
    c.fillStyle=tint;
    c.fillRect(x,y,w,h);
  }
  function line(x,y,u,v,col,width=1) {
    const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);
    for(let i=0;i<=n;i++)box(Math.round(x+i*(u-x)/n),Math.round(y+i*(v-y)/n),width,width,col);
  }
  function disc(x,y,r,col){
    for(let i=-r;i<=r;i++){
      const span=Math.round(Math.sqrt(r*r-i*i));
      box(x-span,y+i,2*span+1,1,col);
    }
  }
  function haze(x,y,r,col){
    const glow=c.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,col);
    glow.addColorStop(1,col.slice(0,7)+'00');
    box(x-r,y-r,2*r,2*r,glow);
  }
  function panel(x,y,w,h,body,edge,shade){
    box(x,y,w,h,shade);
    box(x,y,w-1,h-1,body);
    box(x,y,w-1,1,edge);
    box(x,y,1,h-1,edge);
  }
  return {box,line,disc,haze,panel,random};
}

function floorCell(b,x,y) {
  if(b.style==='glacier')return glacierFloor(b,x,y);
  const {style,box,line,panel,random,p}=b;
  const [joint,floor,light]=p;
  box(0,0,32,32,joint);
  box(1,1,31,31,floor);
  const mid=(x+2*y+b.seed)%4;
  if (style==='dojo') {
    for(let k=0;k<4;k++){
      const row=k*8;
      box(0,row,32,1,'#29162276');box(0,row+1,32,1,'#fabc7138');
      const jointX=(mid+k)%4*8;
      box(jointX,row,1,8,joint);
      box(jointX+2,row+4,1,1,light);
      for(let j=0;j<3;j++)box(random(25),row+2+random(6),3+random(5),1,j%2?'#ffcd7425':'#3b1a2934');
    }
    box(0,0,1,32,'#32162a78');box(0,0,32,1,'#32162a78');
    if(x===1||x===11) {
      const rail=x===1?3:25;
      box(rail,0,5,32,'#214346');box(rail+2,0,1,32,'#d7ad6590');
    }
  } else if (style==='precinct'||style==='vault') {
    // A continuous border around the central inlaid stone.
    box(1,1,31,1,light);
    box(1,1,1,31,light);
    if((x+y)%2)box(1,1,31,31,'#ccdafa0e');
    for(let i=0;i<5;i++){
      box(1,1+i,5-i,1,joint);box(27+i,1+i,5-i,1,joint);
      box(1,31-i,5-i,1,joint);box(27+i,31-i,5-i,1,joint);
    }
    if(style==='vault'){
      for(let k=0;k<3;k++){
        line(1,29-k*4,16,14-k*4,'#e1c2812e');
        line(16,14-k*4,31,29-k*4,'#e1c2812e');
      }
    }else{
      const rim=x===1||x===11||y===1||y===7;
      if(rim)box(4,4,25,25,'#101c3036');
      if(y===1||y===7)box(0,y===1?5:26,32,1,'#daa36773');
      if(x===1||x===11)box(x===1?5:26,0,1,32,'#daa36773');
    }
  } else if (style==='manor'){
    const carpet=x>=4 && x<=8;
    if(carpet) {
      for(let i=-1;i<=1;i+=2){
        line(16,5,16+i*11,16,light);line(16+i*11,16,16,27,light);
        line(16,12,16+i*4,16,joint);line(16+i*4,16,16,20,joint);
      }
      if(x===4||x===8)for(const off of [1,3,7])box(x===4?off:32-off,0,1,32,'#f7b97682');
    }else{
      box(1,1,31,31,'#623c39');
      for(let i=0;i<4;i++){
        line(i*8,0,0,i*8,joint);line(32,i*8,i*8,32,joint);
      }
    }
  } else if(style==='tomb'){
    const v=random(6);
    box(1,1,31,2,light);box(1,1,1,31,light);
    box(1,30,31,2,'#43233272');
    if(v<2) {
      line(9,1,5,8,joint);line(5,8,7,10,joint);
      line(7,10,1,17,joint);
    }
    for(let i=0;i<24;i++)box(random(32),random(32),random(3)+1,1,i%2?'#fabe5f42':'#27192340');
  } else {
    const grate=(style==='mill'&&y%3===1)||(style==='bastion'&&x%4===0);
    panel(1,1,31,31,floor,light,joint);
    if(grate){
      box(4,4,24,24,joint);
      for(let i=5;i<28;i+=3)box(5,i,22,2,floor);
      for(const i of [6,15,24])box(i,5,1,22,light);
    }else if(style==='neon'){
      for(let i=0;i<5;i++)box(3+random(20),random(28),3+random(7),1,'#7973de33');
      if(mid===0)line(3,28,28,3,'#ec60b028');
    }else if(style==='stage'){
      for(let k=5;k<31;k+=7)box(2,k,29,1,joint);
      if(y===2||y===6)box(1,14,30,3,'#f385b23b');
    }else if(style==='lab'){
      for(const v of [3,26])box(4,v,24,2,'#1b334d82');
      box(13,2,6,2,light);
    }else if(mid===1){
      box(2,7,3,18,joint);box(27,7,3,18,joint);
      line(7,28,27,8,'#c7e8d11c',2);
    }
    for(const i of [3,27])for(const j of [3,27])box(i,j,2,2,joint);
  }
  if(mid)box(0,0,32,32,'#080e2012');
}

// The north wall doubles as a view beyond the playing surface. Every
// skyline is clipped to the same unwalkable strip as its support beams.
// A covered tram crossing two terraces. The high gallery looks out above
// the line of falls, while lower windows reveal the water under the track.
function transitWindow({box,line,disc,haze,panel,random,upper}){
  box(0,0,416,32,upper?'#314578':'#11586e');
  for(let x=0;x<416;x+=3){
    const y=8+random(15);
    box(x,y,3,32-y,'#233a60');
    if(x%2)box(x+1,y+1,1,1,'#ffdea2');
  }
  disc(297,7,9,'#ffca90');haze(297,7,40,'#ffbe7999');
  for(let x=0;x<416;x++){
    const y=upper?18:6;
    const r=Math.round(y-5*Math.cos((x-208)/65));
    box(x,r,1,7,'#102031');box(x,r,1,2,'#aed8da');
    if(x%7<5)box(x,r+4,1,1,'#65c5dc');
    if([1,4,7,9,10].includes(Math.floor(x/36)) && x%36<21){
      box(x,r+6,1,27,x%9<3?'#8debfc':'#41b8da');
      box(x,r+7+random(14),1,5,'#cdffff75');
    }
  }
  for(const x of [36,101,166,231,296,361]){
    panel(x,1,10,31,'#58758c','#eafaff','#092035');
    line(x-8,0,x,14,'#adc7db',3);
    box(x+3,22,3,6,'#edc576');
  }
  box(0,28,416,4,'#102031');box(0,28,416,1,'#8becff');
}

// Operations deck. Monitor banks show the weather station, a fan trace
// and life support readings behind the defensive positions.
function operationsWindow({box,line,disc,panel,random,haze}){
  box(0,0,416,32,'#061720');
  for(let x=12;x<400;x+=44){
    panel(x,1,41,30,'#314247','#607371','#07131a');
    panel(x+3,3,35,20,'#092834','#091a23','#596469');
    const color=x===188?'#ff8b57':'#7aecba';
    if(x%3===0){
      for(let y=6;y<19;y+=3)box(x+6,y,5+random(21),1,color);
      box(x+30,6,4,13,'#264e53');
    }else if(x%3===1){
      for(let j=0;j<29;j++)line(x+6+j,16,x+6+j,6+random(11),'#37535b');
      line(x+6,17,x+11,12,color);line(x+11,12,x+20,17,color);
      line(x+20,17,x+30,8,color);
    }else{
      for(const r of [8,6,4,2])disc(x+20,12,r,r%4?'#0c2530':'#286054');
      line(x+20,12,x+27,8,color);disc(x+14,11,1,color);
    }
    for(let k=0;k<8;k++)box(x+4+k*4,25,3,2,k<2?color:'#14252a');
    haze(x+20,12,23,color+'22');
  }
}

function skyline(b){
  if(drawInteriorVista(b))return;
  if(b.style==='glacier')return glacierSkyline(b);
  if(b.world==='Mass Effect')return transitWindow(b);
  if(b.world==='Aliens')return operationsWindow(b);
  const {p,style,box,line,disc,haze,random,panel}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  box(0,0,416,32,ink);
  if(style==='dojo'){
    // Glowing paper screens, cedar posts and green glazed pantiles.
    for(let x=28;x<385;x+=24){
      box(x,8,22,19,'#cf7440');
      box(x+1,11,20,14,'#f4b65d');
      for(let i=0;i<5;i++)box(x+i*5,10,1,16,'#87422e');
      for(let i=0;i<3;i++)box(x,11+i*6,22,1,'#87422e');
    }
    for(let x=30;x<391;x+=48){
      panel(x-4,9,7,22,body,trim,ink);
      box(x-6,9,11,4,body);box(x-5,25,9,4,cap);
    }
    for(let x=0;x<416;x+=8){
      box(x,0,7,8,'#286465');box(x+1,1,2,7,'#419b86');box(x+4,0,2,8,'#20434c');
      disc(x+3,7,4,'#173342');disc(x+3,7,2,'#459482');box(x+2,5,3,1,'#91d3a7');
    }
    for(const x of [65,110,304,349]){
      box(x-1,8,2,20,ink);disc(x,18,7,'#ad3022');disc(x,18,5,'#ff5532');
      box(x-3,13,6,11,'#ff9b43');box(x-1,13,2,11,'#ffd57b');
      box(x-4,11,9,2,ink);box(x-4,24,9,2,ink);box(x-1,26,2,4,body);
    }
    panel(163,6,90,22,body,trim,ink);
    box(166,8,83,17,'#183b43');
    for(const x of [178,191,224,237])for(const y of [12,16,20])box(x-5,y,10,1,'#ab8f56');
    disc(208,16,9,trim);disc(208,16,7,'#b73829');disc(206,14,3,'#ff8153');
  } else if(style==='bastion'){
    // A curved cloud deck crossing several separate pressure panes.
    for(let i=0;i<150;i++)box(24+random(368),random(30),1,1,i%5?'#527dbb':'#def9ff');
    const horizon=153+random(106);
    for(let x=30;x<=386;x++){
      const y=5+Math.floor((x-horizon)**2/850);
      if(y>29)continue;
      box(x,y-3,1,3,'#1c497c');box(x,y,1,25,'#20679a');
      box(x,y,1,1,'#9bfcff');box(x,y+1,1,2,'#51bfd7');
      if(Math.sin(x*.15)+Math.sin(x*.35)>.14)box(x,y+4,1,1+random(5),'#84c4d2');
      box(x,y+12,1,20,'#124575');
    }
    for(const x of [50,330]){
      line(x,8,x+18,11,'#73bcdb');box(x+16,10,4,1,'#d6ffff');
    }
    for(const x of [38,83,137,284,337,382]){
      const foot=x<208?x-9:x+9;
      line(x,0,foot,27,ink,6);line(x+1,0,foot+1,27,cap,2);
    }
    box(20,0,376,3,ink);
    box(30,26,356,6,ink);box(32,26,352,2,body);
    for(const x of [60,110,305,355])box(x-12,26,24,1,lit);
  } else if(style==='precinct'||style==='manor'){
    const library=style==='manor';
    for(let x=28;x<378;x+=40){
      box(x,0,40,31,body);box(x+2,2,35,25,ink);
      if(library)books(b,x+3,4,6);
      else {
        disc(x+20,13,11,'#6da4c4');box(x+9,13,23,12,'#386584');
        for(const y of [10,17,23])box(x+8,y,25,1,'#142d4b');
        for(const dx of [-5,0,5])box(x+20+dx,4,1,22,'#1c3659');
        box(x+8,25,25,2,cap);
      }
      panel(x-2,1,5,29,cap,trim,ink);
      panel(x-4,2,9,3,body,cap,ink);panel(x-4,25,9,4,body,cap,ink);
    }
    // A clock flanked by broad, stepped wooden cornices.
    for(let i=0;i<4;i++)panel(177+i*4,28-i*3,63-8*i,4,body,cap,ink);
    disc(208,14,14,ink);disc(208,14,12,trim);disc(208,14,10,'#edd5a2');
    for(let i=0;i<12;i++){
      const angle=Math.PI*i/6;
      box(208+Math.round(Math.cos(angle)*9),14+Math.round(Math.sin(angle)*9),1,1,ink);
    }
    const hour=(b.seed%12)*Math.PI/6,minute=(b.seed%60)*Math.PI/30;
    line(208,14,208+Math.round(Math.sin(hour)*5),14-Math.round(Math.cos(hour)*5),ink,2);
    line(208,14,208+Math.round(Math.sin(minute)*8),14-Math.round(Math.cos(minute)*8),ink);
    for(const x of [68,148,268,348]){
      box(x-4,12,8,7,ink);box(x-3,13,6,4,lit);
      box(x-2,13,4,1,'#fffada');haze(x,15,17,lit+'93');
    }
  }else panoramicWall(b);
}

function panoramicWall(b){
  const {p,style,box,line,disc,haze,random,panel}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  if(style==='vault'){
    for(let i=0;i<8;i++)box(20,i*4,380,4,['#308d86','#24887d','#1b7a79','#1a6c76','#125f6c','#135365','#12475a','#0d3244'][i]);
    for(let i=0;i<27;i++) {
      const x=random(348)+28;
      line(x,31,x+random(10)-4,18+random(10),'#0c3948',2);
    }
    for(let i=0;i<18;i++){
      const x=34+random(350),y=5+random(16);
      box(x,y,6,2,ink);box(x+6,y-1,2,4,ink);box(x+1,y-1,3,1,ink);
    }
    for(let j=0;j<20;j++)box(38+random(340),3+random(24),1,2,'#a5e8c1');
    // Brass radiating frame of the observation gallery.
    for(let x=28;x<=388;x+=60){
      for(const d of [-1,1]){
        line(x,12,x+d*16,0,ink,3);
        line(x,11,x+d*16,0,trim);
      }
      panel(x-3,0,8,31,body,cap,ink);panel(x-1,4,4,22,cap,trim,ink);
    }
    panel(25,27,370,4,body,trim,ink);
  }else if(style==='neon'){
    box(0,0,416,30,'#702467');
    disc(166,12,16,'#f47989');
    box(148,15,37,2,'#943974');box(148,19,37,2,'#943974');
    for(let z=0;z<2;z++){
      for(let x=26;x<=392;){
        const width=7+random(11),y=random(16)+(z?11:0);
        const color=z?'#121631':'#392651';
        box(x,y,width,30,color);box(x+2,y-2-random(4),1,8,color);
        for(let k=x+2;k<x+width-1;k+=4)
          for(let i=y+2;i<28;i+=3)
            if(random(3))box(k,i,2,1,random(2)?'#3f8eab':trim);
        x+=width+random(3);
      }
    }
    for(let x=38;x<390;x+=69) {
      panel(x,1,6,30,body,cap,ink);box(x+1,3,1,24,lit);
      box(x+6,3,13,16,ink);box(x+7,4,11,14,trim);
      box(x+9,6,7,10,ink);
      for(let j=0;j<3;j++)box(x+10,7+j*3,5-random(3),1,'#ffd3ab');
      haze(x+12,12,15,'#fe4c9455');
    }
    for(const y of [23,27])box(22,y,372,2,ink);
  }else if(style==='tomb'){
    // A stone lintel with a feathered sun at the top of the burial hall.
    for(let i=0;i<3;i++)for(let x=12*i;x<416;x+=25){
      panel(x,i*10,25,10,body,cap,ink);
      line(x+6,3+i*10,x+6,7+i*10,ink);
      line(x+6,3+i*10,x+10,6+i*10,ink);
      box(x+13,4+i*10,5,2,'#d7a364');
    }
    for(const d of [-1,1]) {
      for(let i=0;i<14;i++){
        const x=208+d*(10+i*4),y=12-Math.floor(i/2);
        panel(x-2,y,4,15-Math.floor(i/2),i%2?'#30766d':'#266266',trim,ink);
        box(x-1,y,2,3,cap);
      }
      for(const x of [105,163])torch(b,208+d*x,16);
    }
    disc(208,15,14,ink);disc(208,15,12,trim);disc(208,15,10,body);
    disc(208,15,8,'#37a898');disc(206,13,4,lit);
  }else if(style==='stage'){
    for(const y of [1,9])box(26,y,368,2,cap);
    for(let x=30;x<385;x+=18){
      line(x,2,x+9,9,cap);line(x+9,9,x+18,2,cap);
    }
    for(let x=30;x<385;x+=4){
      const h=3+random(12);
      for(let j=0;j<h;j+=3)box(x,27-j,3,2,j>=9?trim:j>=6?lit:cap);
    }
    for(let x=48;x<390;x+=53){
      box(x-8,3,16,12,ink);box(x-5,6,10,10,body);
      for(let y=0;y<4;y++)box(x-7,4+y*2,14,1,cap);
      const light=x%2?trim:lit;
      box(x-6,14,12,3,light);box(x-5,14,10,1,'#f9f8cf');
      haze(x,18,21,light+'95');
    }
  }else if(style==='mill'){
    // Smelting floor beneath a service catwalk.
    for(let x=18;x<382;x+=12){
      const hot=random(3);
      box(x,7,9,21,'#aa3823');
      box(x+2,9,6,17,'#fc691f');
      box(x+3,12+hot,4,12,'#ffd348');
      haze(x+4,18,19,'#ff672455');
    }
    for(let x=14;x<409;x+=57){
      panel(x,0,7,30,'#363646','#878984',ink);
      line(x+8,26,x+53,4,'#282936',4);
      box(x-1,4,9,4,cap);box(x-1,22,9,4,cap);
    }
    for(const k of [3,26])panel(0,k,416,4,'#282938','#676565',ink);
  }else {
    for(let x=42;x<382;x+=50){
      panel(x,0,37,29,body,cap,ink);box(x+3,3,30,21,ink);
      for(let j=0;j<3;j++){
        const center=x+9+j*9;
        box(center-3,4,7,19,'#226473');box(center-2,7,5,14,'#287d7e');
        const col=random(6)?lit:'#ecbe74';
        const fluid=5+random(7);
        box(center-2,21-fluid,5,fluid,col+'66');box(center-2,21-fluid,5,1,col);
        box(center-2,6,1,13,'#c7ffff99');
      }
      panel(x+2,22,33,5,body,cap,ink);box(x+5,23,9,2,lit);
      box(x+39,3,5,22,'#178b98');box(x+40,4,3,19,trim);haze(x+42,13,14,'#57e5e657');
    }
  }
}

function books(b,x,y,n){
  const {box,random}=b;
  for(let row=0;row<2;row++) {
    for(let i=0;i<n;i++){
      const a=x+i*5,dy=row*11;
      const col=['#dc9154','#50848b','#a14442','#bb7751','#708357'][random(5)];
      const size=5+random(4);
      box(a,y+dy+8-size,4,size,col);
      box(a+1,y+dy+8-size,1,size,'#ffe99249');
      box(a,y+dy+6,4,1,'#edc668');
    }
    box(x-1,y+row*11+8,5*n+1,2,'#7f462c');
    box(x-1,y+row*11+8,5*n+1,1,'#d6914e');
  }
}

function torch(b,x,y){
  const {box,disc,haze,line}=b;
  box(x-2,y,5,10,'#322134');
  box(x-6,y,13,3,'#21152b');box(x-5,y,11,1,'#e1a34b');
  line(x-1,y-6,x+2,y-10,'#ff5332',3);
  disc(x,y-5,4,'#ff8834');disc(x,y-4,2,'#ffe88b');
  haze(x,y-4,23,'#ffc94694');
}

// Shadow and bevel stay inside each solid cell. Only ambient light and the
// short cast shadow reach the adjacent floor, including at wall junctions.
function scrollChest(b,alt) {
  const {p,box,disc,panel}=b;
  const [,,,ink,body,cap,trim]=p;
  panel(1,2,30,28,body,cap,ink);
  panel(4,5,24,22,'#502532','#81362a',ink);
  for(const x of [2,27])box(x,3,2,24,trim);
  if(alt===0) {
    for(const x of [7,15,23])for(const y of [10,20]){
      disc(x,y,4,ink);disc(x,y,3,'#e6b96e');
      disc(x,y,1,'#ad3c29');box(x-1,y-2,2,1,'#fff5b4');
    }
  }else if(alt===1){
    for(let i=0;i<3;i++){
      const y=6+i*7;
      box(5,y+1,21,4,'#edcb90');
      box(5,y,19,2,'#fff0c1');
      box(13+i,y,3,5,i===1?'#319392':'#c94b34');
      disc(24,y+2,2,'#ad602d');disc(24,y+2,1,trim);
    }
  }else {
    for(const x of [7,18])for(const y of [6,17]){
      panel(x,y,8,9,cap,trim,ink);
      box(x+2,y+2,4,2,trim);box(x+2,y+5,4,2,ink);
    }
  }
  for(const y of [2,26])panel(0,y,32,4,body,cap,ink);
  for(const x of [2,26])for(const y of [3,26])box(x,y,3,2,trim);
}

function port(b,x,y,r) {
  const {p,disc,box,line,random}=b;
  const [,,,ink,body,cap,trim]=p;
  disc(x,y,r,ink);disc(x,y,r-2,trim);disc(x,y,r-3,cap);disc(x,y,r-5,body);
  disc(x,y,r-6,ink);disc(x,y,r-7,'#267587');
  line(x-3,y-2,x,y-5,'#9bffe5',2);
  box(x+2,y+3,1,2,'#77c1b6');box(x+4,y-random(3),1,1,'#77c1b6');
  for(const d of [-1,1]) {
    disc(x+d*(r-4),y,1,ink);disc(x,y+d*(r-4),1,ink);
  }
}

function techBlock(b,alt){
  const {box,line,panel,disc,p}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  panel(1,2,30,28,body,cap,ink);
  panel(3,3,26,21,cap,trim,ink);
  if(alt===0){
    box(6,5,20,16,ink);
    for(const d of [-1,1]){
      line(15+d*9,6,15-d*9,18,body,3);
      line(15+d*9,5,15-d*9,17,cap,2);
    }
    panel(12,9,8,8,cap,trim,ink);
  }else if(alt===1) {
    for(let i=0;i<6;i++)box(7,5+i*3,18,2,ink);
    box(13,5,2,17,body);
  }else{
    for(const x of [6,12,18]){
      panel(x,5,6,17,body,ink,ink);
      box(x+1,7,4,1,trim);box(x+1,11,4,7,cap);
      box(x+2,10,1,7,'#fff6b185');
    }
  }
  box(6,24,20,4,ink);box(7,25,6,1,lit);
  for(const x of [20,23])disc(x,25,1,cap);
  for(const x of [1,27])for(const y of [2,19])panel(x,y,4,9,body,trim,ink);
}

function stoneBlock(b,alt) {
  const {box,line,panel,style,p,disc}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  if(alt===0){
    panel(2,2,28,26,body,cap,ink);
    panel(5,3,22,21,cap,trim,ink);
    panel(9,6,14,14,body,ink,trim);
    for(let i=0;i<3;i++){
      box(11+i*3,9,2,8,cap);box(11+i*3,10+i,3,2,trim);
    }
  }else{
    panel(1,21,30,9,body,cap,ink);
    panel(4,17,24,8,body,cap,ink);
    panel(6,1,20,21,body,trim,ink);
    for(const x of [8,12,16,20])box(x,5,2,15,cap);
    panel(1,1,30,6,cap,trim,ink);
    if(alt===2&&style==='tomb'){
      disc(16,12,7,ink);disc(16,12,5,cap);disc(16,12,4,body);
      line(13,13,16,9,lit);line(16,9,19,13,lit);
      line(13,13,16,16,lit);line(16,16,19,13,lit);
    }
  }
}

function obstacle(b){
  if(b.style==='glacier')return glacierObstacle(b);
  const {box,line,disc,panel,p,style,random,haze}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  const alt=random(3);
  box(0,0,32,32,ink);
  if(style==='dojo')scrollChest(b,alt);
  else if(style==='lab') {
    // Refrigerated specimen tanks, centrifuges and paired sample cabinets.
    panel(1,1,30,29,body,cap,ink);
    if(alt===0) {
      disc(16,14,13,ink);disc(16,14,11,cap);disc(16,14,9,body);
      for(const d of [-1,1]) {
        disc(16+6*d,14,2,lit);disc(16,14+6*d,2,lit);
      }
      disc(16,14,3,trim);box(5,26,22,2,ink);
    }else if(alt===1) {
      for(const x of [3,16]){
        panel(x,3,13,25,cap,trim,ink);
        box(x+2,5,8,7,ink);box(x+3,6,6,5,'#2d6d75');
        box(x+4,15,4,1,body);box(x+4,17,4,1,body);
        box(x+2,22,3,2,lit);
      }
    }else{
      box(5,4,22,22,ink);
      for(const x of [8,14,20]){
        box(x,7,4,17,cap);box(x,4,4,2,trim);
        const fluid=5+random(8);
        box(x,23-fluid,4,fluid,lit);box(x,7,1,15,'#d7ffff92');
      }
      box(2,27,28,2,cap);
    }
  }
  else if(style==='bastion')techBlock(b,alt);
  else if(style==='precinct') {
    if(alt===0)stoneBlock(b,1);
    else {
      panel(1,2,30,28,body,cap,ink);
      for(let i=0;i<3;i++){
        const y=4+i*8;
        panel(3,y,26,8,'#764337','#b37953',ink);
        box(10,y+2,12,3,ink);box(12,y+2,8,2,trim);
      }
      if(alt===2) {
        box(5,2,11,10,'#d1af81');box(6,1,11,10,'#f3d9b2');
        for(const y of [3,5,7])box(7,y,7,1,'#8e6664');
      }
    }
  } else if(style==='vault') {
    panel(1,1,30,29,body,trim,ink);
    if(alt===2) {
      for(const x of [5,17]) {
        panel(x,2,9,25,cap,trim,ink);
        for(const y of [4,18])panel(x-2,y,13,5,body,trim,ink);
      }
    }else port(b,16,14,14);
  }else if(style==='manor'){
    panel(1,1,30,29,body,trim,ink);
    if(alt===2)stoneBlock(b,1);
    else {
      box(3,3,25,23,ink); books(b,4,4,5);
      box(1,26,29,2,cap);
    }
  }else if(style==='tomb')stoneBlock(b,alt);
  else if(style==='neon'){
    panel(1,1,30,29,body,cap,ink);
    for(let y=3;y<=24;y+=6){
      box(4,y,24,5,ink);
      for(let x=6;x<26;x+=4)box(x,y+1,2,2,random(4)?cap:alt?lit:trim);
    }
    box(1,4,1,21,alt?lit:trim);
    haze(3,13,12,(alt?lit:trim)+'50');
  }else if(style==='stage'){
    panel(1,2,30,28,body,cap,ink);
    panel(3,4,26,23,'#28223c','#4f3368',ink);
    for(const x of [2,26])for(const y of [2,25])box(x,y,3,3,trim);
    if(alt===0) {
      box(3,13,26,3,cap);for(const x of [6,21])panel(x,10,5,8,body,trim,ink);
    }else{
      disc(16,15,10,ink);disc(16,15,9,cap);disc(16,15,8,body);
      disc(16,15,6,ink);disc(16,15,3,cap);
    }
  }else{
    panel(1,2,30,27,body,cap,ink);
    if(alt===2)techBlock(b,0);
    else {
      disc(16,15,13,ink);
      for(let n=0;n<8;n++){
        const t=n*Math.PI/4;
        line(15,14,15+Math.round(11*Math.cos(t)),14+Math.round(11*Math.sin(t)),cap,3);
      }
      disc(16,15,9,trim);disc(16,15,8,cap);disc(16,15,6,ink);
      disc(16,15,3,body);disc(16,15,1,trim);
    }
  }
}

function sideWall(b,row) {
  if(b.style==='glacier')return glacierSide(b,row);
  const {p,style,box,line,panel,disc,random}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  const lamp=row===2||row===6;
  box(0,0,32,32,ink);
  if(style==='dojo'){
    box(1,0,26,32,'#23505b');
    for(let i=0;i<4;i++) {
      const y=i*8;
      box(1,y+1,19,6,'#236c68');box(1,y+2,19,1,'#589679');
      box(1,y+7,19,1,ink);
      disc(18,y+3,4,'#1b3842');disc(18,y+3,2,'#43927b');box(17,y+1,3,1,'#9cc288');
    }
    box(23,0,7,32,body);box(24,0,2,32,cap);
    if(lamp) {
      panel(9,8,21,6,body,cap,ink);
      panel(16,3,14,25,'#b52e25',cap,ink);box(18,6,9,18,lit);
      box(20,6,4,18,'#ffec89');
      for(const y of [5,14,23])box(17,y,11,1,'#892529');
    }
  }else if(style==='precinct'||style==='manor'){
    box(4,0,26,32,body);
    box(7,2,20,28,ink);
    for(let i=0;i<2;i++)panel(9,4+i*13,17,11,body,cap,ink);
    if(lamp) {
      panel(14,12,16,8,ink,cap,ink);
      panel(19,5,11,22,ink,trim,ink);
      box(20,7,8,17,lit);box(22,9,3,13,'#fff2b0');
      for(const y of [6,12,17,23])box(19,y,10,1,body);
    }else if(row%2) {
      box(6,1,22,30,'#50424a');
      for(const x of [7,11,15,19,23])box(x,2,2,28,'#b49279');
      for(const y of [0,26])panel(3,y,28,6,'#95816f','#edd4ad',ink);
    }
  }else if(style==='tomb'){
    for(let i=0;i<2;i++)panel(3,i*16,24,16,body,cap,ink);
    if(lamp)torch(b,20,16);
    else {
      panel(7,3,23,26,cap,trim,ink);
      panel(9,5,18,20,body,ink,trim);
      for(const j of [9,15,21]){
        box(12,j,12,2,cap);box(17,j-2,2,6,cap);
      }
    }
  }else if(style==='vault') {
    for(const x of [2,13,22]){
      box(x,0,7,32,body);box(x+1,0,3,32,cap);box(x+2,0,1,32,trim);
    }
    if(lamp||row%2===0)port(b,16,16,14);
    else {
      panel(2,10,29,12,body,trim,ink);panel(11,7,10,18,cap,trim,ink);
      box(13,11,5,10,lit);
    }
  }else if(style==='stage') {
    // Cascades of velvet under a gathered gold cord.
    for(let i=0;i<4;i++) {
      const x=3+i*7;
      box(x,0,6,32,'#7c2044');box(x+1,0,2,32,'#a63359');
      line(x,2,x+4,30,'#d94c685c',2);
    }
    if(lamp) {
      line(1,7,28,16,'#e4864b',3);line(1,7,28,16,'#ffd678');
      box(22,13,6,14,'#daa156');box(24,15,2,13,'#fff4af');
    }
  }else {
    const steel=style==='bastion',factory=style==='mill';
    const strip=steel?'#a1aca4':factory?'#76472b':cap;
    box(2,0,26,32,'#1b2738');
    for(const off of [3,13]){
      box(off,0,8,32,body);box(off+1,0,4,32,strip);box(off+2,0,2,32,trim);
    }
    box(23,0,7,32,body);box(24,0,2,32,strip);
    if(lamp) {
      panel(7,5,23,22,body,cap,ink);box(16,6,12,18,ink);
      box(18,8,8,14,lit);box(21,8,3,14,'#e8ffff');
      for(const y of [11,17])box(16,y,12,1,body);
    }else {
      panel(1,7,28,17,body,strip,ink);box(4,9,22,12,ink);
      if(steel||factory) {
        for(let i=0;i<3;i++)line(5+6*i,17,9+6*i,10,trim,3);
      }else if(style==='neon'){
        for(let i=0;i<5;i++)box(6+i*4,11,2,2+random(7),random(2)?lit:trim);
      }else{
        box(7,12,13,6,cap);box(22,12,2,6,lit);
      }
    }
  }
}

function railing(b) {
  if(b.style==='glacier')return glacierRail(b);
  const {p,style,box,line,panel,disc,random}=b;
  const [,,,ink,body,cap,trim,lit]=p;
  box(0,254,416,34,ink);
  if(style==='dojo') {
    for(let x=0;x<416;x+=8) {
      box(x,260,7,21,'#265b5f');
      box(x+1,260,2,21,'#347f78');
      box(x+4,260,2,21,'#1c424b');
      disc(x+3,281,4,ink);disc(x+3,281,3,'#377b73');
      box(x+1,279,5,1,'#67ac8a');
    }
    for(let x=12;x<416;x+=48)panel(x,259,7,29,body,cap,ink);
    panel(0,256,416,6,body,trim,ink);
  } else if(style==='precinct'||style==='manor'||style==='vault'){
    for(let x=7;x<416;x+=16){
      panel(x-2,259,6,25,body,cap,ink);
      panel(x-3,261,8,6,cap,trim,ink);
      panel(x-3,278,8,6,cap,trim,ink);
      disc(x,273,4,cap);disc(x,272,2,body);
    }
    for(const y of [256,282])panel(0,y,416,6,body,trim,ink);
    for(let x=15;x<416;x+=64){
      panel(x-6,257,14,29,body,cap,ink);
      disc(x,263,7,ink);disc(x,262,5,cap);disc(x-1,261,3,trim);
    }
  }else if(style==='tomb'){
    for(let i=0;i<2;i++)for(let x=14*i;x<416;x+=32) {
      const y=257+i*14;
      panel(x,y,32,13,body,cap,ink);
      for(let d=0;d<3;d++){
        box(x+4+d*8,y+3,5,2,cap);box(x+6+d*8,y+3,2,6,cap);
      }
    }
    for(const x of [55,361])torch(b,x,272);
  }else if(style==='stage'){
    for(let x=8;x<416;x+=37){
      panel(x,257,35,28,body,cap,ink);
      panel(x+2,259,31,24,'#171830','#544265',ink);
      for(const [a,r] of [[11,8],[25,5]]){
        disc(x+a,270,r,cap);disc(x+a,270,r-1,body);
        disc(x+a,270,r-3,ink);disc(x+a,270,2,trim);
      }
      box(x+5,281,24,1,lit);
    }
  }else {
    panel(0,256,416,5,body,cap,ink);
    for(let x=0;x<416;x+=32){
      panel(x,261,32,24,body,cap,ink);
      box(x+3,264,25,15,ink);
      if(style==='mill'||style==='bastion'){
        for(let i=0;i<3;i++)line(x+4+i*6,274,x+9+i*6,266,cap,3);
      }else{
        for(let i=0;i<6;i++)box(x+5+3*i,267,2,10,random(4)?cap:trim);
      }
      if(x%96===0)box(x+4,258,23,1,lit);
    }
  }
  for(const x of [0,384])for(const y of [0,256]){
    panel(x,y,32,32,body,cap,ink);
    panel(x+3,y+3,26,26,cap,trim,ink);
    panel(x+6,y+6,20,20,body,ink,trim);
    for(const i of [9,21])for(const j of [9,21])box(x+i,y+j,2,2,cap);
    box(x+11,y+14,9,3,lit);
  }
}

/** Draw the immutable scenery once per room. The caller owns the cache,
 * screen scale and all dynamic actors, hazards and feedback. */
export function drawInteriorRoom(ctx,room,upper=false,banners=null){
  const {style}=room;
  const tiles=upper?room.upper:room.tiles;
  const seed=(room.seed+(upper?17:0))>>>0;
  const p=Object.hasOwn(styles,style)?styles[style]:styles.bastion;
  const b={...brushes(ctx,seed),style,seed,world:room.world,upper,p:roomPalette(style,p,seed)};
  const {box,haze}=b;
  ctx.save();
  ctx.scale(2,2);
  box(0,0,416,288,p[3]);
  const interior=(paint)=>{
    for(let y=1;y<8;y++)for(let x=1;x<12;x++){
      ctx.save();
      ctx.translate(x*32,y*32);
      paint(x,y,tiles[y][x]==='#');
      ctx.restore();
    }
  };
  interior((x,y,wall)=>{
    if(!wall)floorCell(b,x,y);
  });
  interior((x,y,wall)=>{
    if(wall) {
      obstacle(b);
      return;
    }
    if(tiles[y-1][x]==='#'){
      box(0,0,32,4,'#0405165e');box(0,4,32,3,'#0405162e');
    }
    if(tiles[y][x-1]==='#')box(0,0,3,32,'#04051640');
    if(tiles[y][x+1]==='#')box(30,0,2,32,'#0405163b');
  });
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,416,32);ctx.clip();
  skyline(b);
  ctx.restore();
  for(let row=1;row<=7;row++)for(const dir of [1,-1]){
    ctx.save();ctx.translate(dir===1?0:416,row*32);ctx.scale(dir,1);
    sideWall(b,row);
    ctx.restore();
  }
  const route=districtRoute(room.world);
  if(route)for(const x of [1,385]){
    streetWindow(ctx,room.world,route[1],upper?2:x===1?0:1,x,112,30,55,b.p[6]);
  }
  if(banners)drawArenaBanners(ctx,b,banners);
  railing(b);
  drawInteriorSign(ctx,b,room.world);
  const lamp=b.p[7];
  for(const x of [26,390])for(const y of [80,208]){
    haze(x,y,54,lamp+'55');haze(x,y,14,lamp+'52');
  }
  for(const x of [67,151,265,349]){
    haze(x,18,54,(style==='precinct'?'#6cafff':lamp)+'3e');
  }
  const shade=ctx.createRadialGradient(208,141,96,208,141,256);
  shade.addColorStop(0,'#00041200');shade.addColorStop(1,'#00041261');
  box(0,0,416,288,shade);
  ctx.restore();
}
