// The steel works wrap around an open tank. The test wing is bisected by a
// trolley junction instead. Both approaches use the existing mission anchors.
import { path, block, run, site, checkpoint } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function makoPlan() {
  const rails = [[180,245],[313,245],[411,147],[659,147],[797,285],[925,285],
    [1049,161],[1265,161],[1366,262],[1490,262],[1576,348],[1660,348],[1740,268],[1740,245]];
  return {
    landmarks: [
      ...checkpoint(1740,'turbine'),
      block('reactor','turbine',857,435,299,158),
      block('inlet','stacks',471,422,238,165),
      block('valves','turbine',1204,414,156,166),
      block('station','kiosk',858,149,186,101),
      block('condenser','turbine',1436,421,146,136),
      block('drain','plinth',182,433,143,178),
      block('pipe-rack','stacks',264,711,123,136),
      block('depot','kiosk',590,926,187,83),
      block('return','plinth',1183,925,324,95),
      block('elevator','stacks',1633,880,107,117),
      block('flue','turbine',1216,725,90,49)
    ],
    paths: [
      path('rail-shadow',70,...rails),
      path('switchback',72,[180,245],[313,245],[313,391],[303,401],[303,530],[395,622],[405,812]),
      path('supply',74,[180,245],[65,360],[65,861],[180,976],[180,1040],[1740,1040]),
      path('cage',73,[1740,245],[1740,812],[1740,1040]),
      path('grating',91,[303,530],[352,579],[1320,579],[1395,654],[1543,654],[1628,739],[1740,739]),
      path('relief',62,[65,861],[175,861],[224,812],[405,812],[1460,812],[1516,756],[1611,756],[1628,739]),
      path('valve-loop',60,[659,147],[659,505],[733,579],[833,579],[833,1040]),
      path('exhaust',64,[1049,161],[1059,171],[1059,501],[981,579]),
      path('vent',48,[1059,501],[1059,638],[977,720],[977,812]),
      path('silo',52,[1366,262],[1320,308],[1320,579],[1320,712],[1420,812]),
      path('tank-rim',57,[1576,348],[1576,621],[1543,654]),
      path('transfer',63,[405,812],[405,1040]),
      path('coolant',58,[1460,812],[1460,1040]),
      path('pressure',49,[395,622],[500,727],[711,727],[796,812])
    ],
    sites: [site('A',1740,245,'Aiguillage des wagons','Train turnout'),
      site('B',180,1040,'Quai des purges','Bleed platform')],
    flow: run(...STREET_ROUTES['Final Fantasy VII'].slice(3),rails[1],rails[3],rails[5],rails[7],rails[9])
  };
}

function mesaPlan() {
  const tracks = [[180,245],[333,245],[333,352],[482,352],[520,314],[520,240],[713,240],
    [790,163],[1071,163],[1151,243],[1151,341],[1317,341],[1397,261],[1638,261],[1654,245],[1740,245]];
  return {
    landmarks: [
      ...checkpoint(1740,'stacks'),
      block('chamber','turbine',918,439,187,148),
      block('cart','kiosk',589,436,198,115),
      block('review','stacks',1234,455,184,96),
      block('crates','kiosk',271,449,235,104),
      block('spectra','stacks',1275,166,145,194),
      block('power','turbine',1511,432,192,145),
      block('gantry','stacks',704,352,89,108),
      block('silica','plinth',228,696,208,129),
      block('tram','kiosk',1212,919,290,96),
      block('lockers','stacks',649,918,159,83),
      block('barrels','kiosk',1579,714,83,90),
      block('scanner','turbine',614,111,125,94)
    ],
    paths: [
      path('cart-turnout',67,...tracks),
      path('gallery',68,[180,245],[80,245],[80,1040],[1740,1040]),
      path('track-extension',84,[1740,245],[1740,812],[1740,1040]),
      path('return-track',82,[80,567],[1460,567],[1535,642],[1740,642],[1740,812],[80,812]),
      path('freight',72,[433,352],[433,567],[433,812],[433,1040]),
      path('anteroom',49,[790,163],[790,567],[790,766],[836,812],[836,1040]),
      path('clean-room',57,[1071,163],[1071,567],[1071,703],[1180,812]),
      path('airlock',59,[1397,261],[1371,287],[1371,567],[1371,715],[1490,715],[1490,812]),
      path('cables',63,[1638,261],[1664,287],[1664,430],[1740,430]),
      path('trolley-spur',73,[433,720],[1490,720]),
      path('dry-dock',53,[80,812],[180,812],[180,1040]),
      path('tram-yard',59,[1490,812],[1490,1040]),
      path('weigh',54,[983,812],[983,1040])
    ],
    sites: [site('A',1740,245,'Portique de détection','Scanning arch'),
      site('B',180,1040,'Quai de transfert','Transfer dock')],
    flow: run(...STREET_ROUTES['Half-Life'].slice(3),tracks[2],tracks[5],tracks[7],tracks[9],tracks[12])
  };
}

const ink='#101827', seam='#252539', brass='#bf754b', lime='#74ffcf', ivory='#fff4bf';
const hazard='#ff9c3d', ice='#a4f5ff', tau=Math.PI*2;
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function trace(c,pts,color,weight=0) {
  c.beginPath();
  for(const [x,y] of pts)c.lineTo(x,y);
  if(weight) { c.strokeStyle=color; c.lineWidth=weight; c.stroke(); }
  else { c.fillStyle=color; c.fill(); }
}
function oval(c,x,y,rx,ry,fill,border,w=2) {
  c.beginPath();
  c.ellipse(x,y,rx,ry,0,0,tau);
  if(fill) { c.fillStyle=fill; c.fill(); }
  if(border) { c.strokeStyle=border; c.lineWidth=w; c.stroke(); }
}
function light(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);
  g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}
function ribbon(c,x,y,w,colors) {
  const g=c.createLinearGradient(x,y,x+w,y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g;
}
function stripes(c,x,y,w,h) {
  rect(c,x,y,w,h,ink);
  for(let u=x;u<x+w-h-4;u+=14) {
    trace(c,[[u,y+h],[u+h,y],[u+h+5,y],[u+5,y+h]],hazard);
  }
}
function tube(c,points,width,glow) {
  for(const [size,color] of [[width+4,ink],[width,'#684753'],[width*.68,'#b77754'],[width*.3,glow||'#e3b989']]) {
    trace(c,points,color,size);
  }
}
function rivets(c,x,y,w,step=12) {
  for(let i=3;i<w-3;i+=step) {
    rect(c,x+i,y,4,4,ink);rect(c,x+i,y,2,2,ivory);
  }
}
function deck(c,layout,mako) {
  c.lineCap=c.lineJoin='round';
  const layers=mako
    ? [[12,'#071b24'],[8,'#b56e47'],[5,ink],[0,'#44404a'],[-15,'#605662']]
    : [[11,'#172a36'],[6,'#edc339'],[2,'#303a4c'],[0,'#76939c'],[-14,'#91a7a5']];
  for(const [delta,color] of layers) for(const road of layout.paths) {
    trace(c,road.points,color,Math.max(4,road.width+delta));
  }
  for(const {points,width,id} of layout.paths) {
    const isRail=mako ? id==='rail-shadow'||id==='relief' : id==='cart-turnout'||id==='return-track'||id==='freight';
    for(let i=1;i<points.length;i++) {
      const [x,y]=points[i-1];
      const dx=points[i][0]-x,dy=points[i][1]-y,len=Math.hypot(dx,dy);
      c.save(); c.translate(x,y); c.rotate(Math.atan2(dy,dx));
      for(let u=10;u<len-6;u+=mako?13:31) {
        rect(c,u,6-width/2,2,width-12,mako?'#151f2c99':'#34445662');
        rect(c,u+2,6-width/2,1,width-12,'#ffd9a951');
      }
      for(const sign of [-1,1]) {
        const railY=sign*width*.23;
        if(isRail) {
          rect(c,0,railY-4,len,8,mako?ink:'#5d4e4b');
          rect(c,0,railY-2,len,4,mako?'#bc8b66':'#e18036');
          rect(c,0,railY-2,len,1,mako?'#fff6b8':'#ffd699');
          for(let u=10;u<len-6;u+=39) rect(c,u,railY-4,5,8,ink);
        }
        for(let u=32;u<len-23;u+=72) {
          const v=sign*(width/2-5);
          rect(c,u-10,v-4,20,8,ink);
          rect(c,u-7,v-2,14,4,mako?lime:hazard);
          rect(c,u-6,v-2,11,1,ivory);
        }
      }
      if(!mako&&!isRail) for(let u=49;u<len-19;u+=99) {
        trace(c,[[u-9,-8],[u,0],[u-9,8]],'#fbe5ad9a',3);
        trace(c,[[u,-8],[u+9,0],[u,8]],'#fbe5ad9a',3);
      }
      c.restore();
    }
  }
}

function midgarGround(c,room,layout) {
  c.save();
  c.translate(0,FOOT);
  const surface=c.createLinearGradient(0,-FOOT,0,room.worldH);
  for(const [a,tint] of [[0,'#0d1921'],[.32,'#155347'],[.6,'#182a36'],[1,'#0a1f2c']])surface.addColorStop(a,tint);
  rect(c,0,-FOOT,room.worldW,room.worldH,surface);
  // A second rail level is visible between the grates. Bent service pipes
  // climb to the intake from opposite sides, behind the player's walkways.
  for(let x=28;x<room.worldW;x+=102) {
    const y=95+Math.abs(Math.sin(x*.038))*151;
    rect(c,x,0,69,room.worldH,'#0c182945');
    rect(c,x+3,0,4,room.worldH,'#4e646150');
    for(let row=0;row<room.worldH;row+=272) {
      const a=y+row;
      rect(c,x+15,a-83,43,186,'#161d2e');
      rect(c,x+21,a-83,5,176,'#24554e');
      for(let j=0;j<13;j++)rect(c,x+41,a-77+j*12,12,4,j%3===0?'#62c29e':'#825541');
      oval(c,x+36,a-83,21,6,'#182230','#4b7263');
    }
  }
  for(let v=47;v<room.worldH;v+=185) {
    rect(c,0,v,room.worldW,16,ink);rect(c,0,v,room.worldW,3,'#496061');
    for(let u=12;u<room.worldW;u+=109)trace(c,[[u,v],[u+55,v+32],[u+108,v]],'#1b2939',8);
  }
  for(let k=0;k<6;k++) {
    c.globalAlpha=.61;
    tube(c,[[0,303+k*18],[361+k*19,303+k*18],[555+k*19,500+k*18],[904,500+k*18],
      [1032+k*19,362+k*18],[1397+k*18,362+k*18],[1498+k*19,459+k*18],[2000,459+k*18]],11,k%3===1?lime:null);
  }
  c.globalAlpha=1;
  for(const [x,y,w,h] of [[820,735,278,141],[1403,758,168,114],[405,775,140,126]]) {
    oval(c,x,y,w,h,'#342f38','#946747',6);
    oval(c,x,y,w-12,h-8,'#4b4352','#9d795b',2);
    for(let i=0;i<34;i++) {
      const a=tau*i/34;
      rect(c,x+(w-8)*Math.cos(a)-2,y+(h-4)*Math.sin(a)-2,4,4,ivory);
    }
    for(let i=0;i<16;i++) {
      const a=tau*i/16;
      trace(c,[[x,y],[x+(w-12)*Math.cos(a),y+(h-8)*Math.sin(a)]],'#342936',3);
    }
  }
  deck(c,layout,true);
  for(const {x,y,w} of layout.landmarks) light(c,x,y,Math.min(w,220),'#080d20cb');
  light(c,857,501,220,'#67ffb73c');
  for(const [x,y] of [[820,744],[835,285],[1320,579],[1576,348]]) {
    oval(c,x,y,71,42,'#302d39','#ae7651',3);
    oval(c,x,y,58,33,'#4f4850','#141521',5);
    for(let i=-38;i<=38;i+=9)rect(c,x+i,y-19,4,38,'#30323b');
    for(const s of [-1,1])rect(c,x-24,y+s*29-1,48,3,lime);
  }
  c.restore();
}

function mesaGround(c,room,layout) {
  c.save();
  c.translate(0,FOOT);
  rect(c,0,-FOOT,room.worldW,room.worldH,'#243545');
  for(let y=-FOOT;y<room.worldH;y+=46) for(let x=0;x<room.worldW;x+=70) {
    const n=(x/70+(y+FOOT)/46*13)%7;
    rect(c,x+1,y+1,68,44,['#546675','#617483','#657881','#586f7d','#667f84','#536a72','#5b7079'][n]);
    rect(c,x+1,y+1,68,2,'#a5bac4');rect(c,x+1,y+44,68,1,'#243542');
    rect(c,x+4,y+4,2,2,ink);rect(c,x+65,y+39,2,2,ink);
    if(n===4) {
      rect(c,x+12,y+10,46,26,'#314055');
      for(let j=0;j<6;j++)rect(c,x+14,y+11+j*4,42,2,'#73868d');
    }
  }
  for(const {x,y,w,h} of layout.landmarks) {
    rect(c,x-w/2-7,y-h/2-7,w+14,h+14,'#243345');
    stripes(c,x-w/2-6,y+h/2,w+12,9);
    light(c,x,y,Math.min(190,w*.8),'#091934da');
  }
  for(let i=0;i<1900;i++) {
    const x=i*193%room.worldW, y=i*673%room.worldH;
    rect(c,x,y,2+i%8,2,'#f5964d43');
  }
  deck(c,layout,false);
  // The channels meet a rotating sample turntable. The laboratory's
  // orange dust is trampled into pairs of shallow, interrupted tyre marks.
  for(const [x,y,r] of [[790,720,94],[433,567,54],[1490,720,46],[520,240,59]]) {
    oval(c,x,y,r,r*.65,'#304055','#162535',5);
    oval(c,x,y,r-7,(r-7)*.65,'#587482',hazard,3);
    for(let j=0;j<24;j++) {
      const a=j*tau/24;
      rect(c,x+(r-14)*Math.cos(a)-2,y+(r-14)*.65*Math.sin(a)-2,5,4,ivory);
    }
    for(const sign of [-1,1]) {
      rect(c,x-r*.64,y+sign*10,r*1.28,5,ink);
      rect(c,x-r*.64,y+sign*10,r*1.28,2,ice);
    }
  }
  c.save();c.lineCap='butt';
  for(let i=0;i<7;i++) {
    const y=658+i*8;
    trace(c,[[424,y],[565,y+56],[727,y+56],[844,y+102],[982,y+102],[1125,y+47],[1324,y+47]],
      i===1||i===5?'#5c382896':'#e892414d',7);
  }
  c.restore();
  light(c,921,501,185,'#8bd3ff36');
  c.restore();
}

function silo(c,r,h,tint,active) {
  const rim=r*.29;
  const metal=ribbon(c,-r,0,r*2,[ink,'#714953','#ad7c63','#7c5754','#4c3a43','#231f35','#785453']);
  oval(c,0,-rim+2,r+4,rim,ink,ink,3);
  oval(c,0,-rim,r,rim,metal);
  rect(c,-r,-h,r*2,h-rim,metal);
  for(let i=1;i<12;i++) {
    const a=i*Math.PI/12, x=r*Math.cos(a), y=rim*Math.sin(a)-rim;
    const w=Math.sin(a)*r*.13;
    rect(c,x-w/2,-h+rim+y,w,h-2*rim,ink);
    for(let u=0;u<h-rim*2-6;u+=10) {
      rect(c,x-w*.32,-h+rim+y+u,w*.62,6,u%30===0?tint:'#62414a');
    }
  }
  for(const band of [-h,-h+12,-rim-13]) {
    oval(c,0,band,r+3,rim,null,ink,9);
    oval(c,0,band-1,r+3,rim,null,brass,4);
    for(let i=1;i<16;i++) {
      const a=i*Math.PI/16;
      rect(c,(r+3)*Math.cos(a)-1,band+rim*Math.sin(a)-2,3,3,ivory);
    }
  }
  oval(c,0,-h,r,rim,'#13232a',ink,2);
  if(active) {
    oval(c,0,-h,r*.92,rim*.92,'#167b66','#67efc7',3);
    oval(c,0,-h+4,r*.78,rim*.69,lime);
    oval(c,0,-h+6,r*.57,rim*.45,ivory);
    for(let k=0;k<16;k++) {
      const t=k*7.67;
      rect(c,r*.68*Math.sin(t),-h-rim*.72*Math.cos(t),3+k%8,2,ivory);
    }
    light(c,0,-h+2,r*1.14,'#5affc66f');
  } else {
    oval(c,0,-h,r*.82,rim*.79,'#4e3440',brass,2);
    for(let i=-3;i<=3;i++)rect(c,r*.19*i-1,-h-rim*.44,3,rim*.88,ink);
  }
}
function wheel(c,x,y,r,tint) {
  c.save();
  c.translate(x,y);
  oval(c,0,0,r,r,ink,tint,4);
  for(let i=0;i<8;i++) {
    rect(c,-2,-r,4,r,tint);
    c.rotate(tau/8);
  }
  oval(c,0,0,r*.31,r*.31,brass,ink);
  c.restore();
}
function warning(c,x,y,r) {
  trace(c,[[x,y-r],[x+r,y+r*.67],[x-r,y+r*.67]],ink);
  trace(c,[[x,y-r+5],[x+r-5,y+r*.67-3],[x-r+5,y+r*.67-3]],hazard);
  rect(c,x-1,y-r*.36,3,r*.56,ink);
  rect(c,x-1,y+r*.28,3,3,ink);
}
function powerTank(c) {
  for(const sign of [-1,1]) {
    c.save();c.scale(sign,1);
    // Chimneys have different cut heights and a thin illuminated slit.
    const top=sign===1?-192:-223;
    tube(c,[[82,-67],[100,-128],[100,top]],28);
    for(let y=top+8;y<-127;y+=22) {
      rect(c,80,y,40,9,ink);rect(c,81,y,36,4,brass);rect(c,85,y,21,2,ivory);
    }
    oval(c,100,top,20,7,'#004737',ink,5);
    oval(c,100,top,14,4,lime);
    light(c,100,top,33,'#77ffb474');
    for(let i=0;i<3;i++)tube(c,[[57,-151+i*15],[122+i*10,-151+i*15],[122+i*10,-44+i*9],[79,-44+i*9]],10,i===2?lime:null);
    c.restore();
  }
  c.save();c.translate(0,-6);silo(c,106,158,lime,true);c.restore();
  for(const sign of [-1,1]) {
    c.save();c.scale(sign,1);
    tube(c,[[38,-133],[49,-94],[67,-77],[67,-30],[105,-30],[105,-8]],14);
    rect(c,53,-70,27,38,ink);
    for(let i=0;i<5;i++)rect(c,57,-67+i*7,19,4,i===1?lime:brass);
    c.restore();
  }
  // An enamel number plate is legible even when the tank is half size.
  rect(c,-26,-113,52,61,ink);
  rect(c,-22,-109,44,53,'#884c44');
  rect(c,-18,-106,36,47,'#462737');
  rect(c,-3,-98,8,30,ivory);rect(c,-9,-93,9,6,ivory);rect(c,-11,-70,24,5,ivory);
  stripes(c,-48,-38,96,11);
  for(let i=0;i<5;i++) {
    rect(c,-47-i*2,-26+5*i,94+i*4,5,ink);
    rect(c,-46-i*2,-26+5*i,92+i*4,2,'#b08c78');
  }
}
function industrialGate(c,b,lab) {
  const tint=b.opened?(lab?ice:lime):hazard;
  const r=b.w/2;
  for(const sign of [-1,1]) {
    const x=sign*(r-5);
    rect(c,x-8,-89,16,90,ink);
    rect(c,x-6,-85,12,81,lab?'#859da8':brass);
    rect(c,x-4,-75,4,60,tint);
    rect(c,x-10,-9,20,10,ink);
    rect(c,x-8,-96,16,12,ink);rect(c,x-5,-94,10,7,tint);
    light(c,x,-86,23,tint+'80');
  }
  if(b.opened)return;
  if(lab) {
    rect(c,-r+1,-72,b.w-2,70,ink);
    for(let y=-68;y<-8;y+=9) {
      rect(c,-r+4,y,b.w-8,8,'#748897');
      rect(c,-r+4,y,b.w-8,2,'#d9e3dc');
    }
    stripes(c,-r+2,-25,b.w-4,9);
    warning(c,0,-47,17);
  } else {
    for(const sign of [-1,1]) tube(c,[[-sign*(r-10),-62],[sign*(r-10),-14]],11);
    wheel(c,0,-38,21,'#c24e37');
  }
}
function midgarProp(c,b) {
  const r=b.w/2;
  if(b.id==='pass')return industrialGate(c,b,false);
  if(b.id==='reactor')return powerTank(c);
  if(b.id==='inlet'||b.id==='return'||b.id==='drain') {
    const n=b.id==='return'?7:b.id==='drain'?3:5;
    const d=(b.w-10)/n, height=b.id==='inlet'?144:b.id==='return'?55:117;
    rect(c,-r,-height,b.w,height,ink);
    for(let k=0;k<n;k++) {
      const x=-r+(k+.5)*d+5;
      const top=k%2?-height+23:-height+7;
      tube(c,[[x,-10],[x,top]],d*.69,k%2?lime:null);
      for(let y=-26;y>top+7;y-=34) {
        rect(c,x-d*.46,y,d*.92,9,ink);
        rect(c,x-d*.46,y,d*.92,4,'#a07965');
        rect(c,x-d*.31,y,d*.32,2,ivory);
      }
      oval(c,x,top,d*.44,9,'#171525',brass,3);
      oval(c,x,top,d*.32,6,k%2?'#533950':lime);
    }
    stripes(c,-r,-9,b.w,8);
    if(b.id==='inlet') {
      tube(c,[[-r,-83],[r,-83]],13);
      for(const s of [-1,1]) wheel(c,s*52,-83,21,'#ad483b');
    }
    return;
  }
  if(b.kind==='turbine') {
    const height=b.id==='flue'?63:b.id==='valves'?126:111;
    silo(c,r*.87,height,lime,b.id==='condenser');
    if(b.id==='valves') {
      for(const side of [-1,1])wheel(c,side*27,-72,21,'#d74d36');
    }
    return;
  }
  // Suspended transfer stations stand on riveted posts, clear of the track.
  const h=b.id==='depot'?69:b.id==='station'?76:154;
  rect(c,-r,-h-13,b.w,h+13,ink);
  for(const s of [-1,1]) {
    tube(c,[[s*(r-10),-7],[s*(r-10),-h]],11);
    trace(c,[[s*(r-13),-8],[-s*(r-13),-h+23]],'#a36548',7);
  }
  rect(c,-r-6,-h-24,b.w+12,49,'#292438');
  for(let x=6-r;x<r-14;x+=17) {
    rect(c,x,-h-12,13,22,'#bb5d49');rect(c,x,-h-11,12,17,lime);
    rect(c,x,-h-10,10,6,ivory);
  }
  rect(c,-r-11,-h-28,b.w+22,10,ink);
  rect(c,-r-10,-h-29,b.w+20,4,brass);
  rivets(c,-r,-h-22,b.w,14);
  stripes(c,-r,-h+17,b.w,8);
}

function chamber(c) {
  // Octagonal shutters frame the specimen. The sightline through the
  // cylinder is free of foreground cables and the loading door is below.
  for(const s of [-1,1]) {
    const x=s*74;
    rect(c,x-13,-170,26,168,ink);
    rect(c,x-10,-169,20,161,'#688595');
    rect(c,x-8,-162,4,125,ice);
    rect(c,x-16,-173,32,14,ink);
    rect(c,x-13,-171,26,7,hazard);
    for(let i=0;i<5;i++) {
      rect(c,x-14,-140+i*24,28,8,ink);rect(c,x-11,-138+i*24,22,3,'#c6cbba');
    }
    tube(c,[[x,-105],[s*92,-105],[s*92,-35],[s*77,-35]],8,ice);
  }
  oval(c,0,-22,69,21,ink,ink,4);
  rect(c,-70,-46,140,26,'#626d7a');
  oval(c,0,-42,70,19,'#2c364d',ice,3);
  const glass=ribbon(c,-63,0,126,['#247d8a','#c5f8ff','#448598','#233656','#105366','#55c4ca','#28567a']);
  rect(c,-61,-168,122,121,glass);oval(c,0,-47,61,15,glass);
  oval(c,0,-75,46,16,'#16263a',ice,3);
  rect(c,-24,-72,48,20,ink);oval(c,0,-67,24,8,hazard);
  oval(c,0,-87,38,10,null,'#7affee',2);
  light(c,0,-112,82,'#a2ffe782');
  for(const s of [-1,1]) {
    trace(c,[[s*46,-159],[s*37,-124],[s*20,-119],[0,-110]],ice,3);
    trace(c,[[s*44,-155],[s*38,-118],[s*20,-110],[0,-110]],ivory,1);
  }
  const facets=[[-23,-111],[-9,-146],[14,-135],[24,-101],[1,-86]];
  trace(c,facets,'#b24a23');
  trace(c,[facets[0],facets[1],[5,-115],facets[4]],'#ffb829');
  trace(c,[facets[1],facets[2],[5,-115]],ivory);
  trace(c,[facets[2],facets[3],[5,-115]],'#ffec68');
  trace(c,[facets[3],facets[4],[5,-115]],'#ef7d28');
  rect(c,-51,-162,4,109,'#e8ffffba');rect(c,46,-163,2,114,'#a9eeffbf');
  for(const y of [-168,-187]) {
    oval(c,0,y,69,17,'#485a75',ink,5);
    oval(c,0,y-3,62,14,'#547385','#c7d7c7');
    oval(c,0,y-7,47,10,'#272e48',ice);
  }
  for(let i=-2;i<=2;i++) {
    rect(c,i*17-6,-211,12,16,ink);rect(c,i*17-5,-210,7,14,i===0?hazard:ice);
  }
  rect(c,-72,-40,144,31,ink);stripes(c,-70,-39,140,7);
  for(let i=-5;i<=5;i++)rect(c,i*12-3,-26,6,9,ice);
  warning(c,0,-19,16);
}

function trolley(c,b,tram) {
  const r=b.w/2;
  const h=tram?93:70;
  rect(c,-r,-30,b.w,19,ink);
  for(const sign of [-1,1]) {
    for(let i=0;i<2;i++) {
      const px=sign*(r-20-i*26);
      oval(c,px,-12,13,13,ink);
      oval(c,px,-12,8,8,'#718f97',ink);
      oval(c,px,-12,4,4,'#e6d9bb');
    }
  }
  const nose=tram?24:11;
  trace(c,[[8-r,-h-21],[r-nose,-h-21],[r,-h],[r,-23],[-r,-23],[-r,-h]],ink);
  rect(c,4-r,-h+1,b.w-8,h-31,'#bc522b');
  rect(c,4-r,-h+2,b.w-8,h-43,hazard);
  rect(c,9-r,-h-17,b.w-nose-7,14,'#e5e0bb');
  rect(c,16-r,-h-14,b.w-nose-22,5,'#61727c');
  for(let i=0;i<(tram?7:4);i++) {
    const x=12-r+i*31;
    rect(c,x,-h+6,27,tram?37:22,ink);
    rect(c,x+3,-h+8,21,tram?29:16,'#0f5369');
    trace(c,[[x+3,-h+8],[x+19,-h+8],[x+3,-h+22]],ice);
  }
  rect(c,r-52,-h+5,37,h-30,ink);rect(c,r-49,-h+9,30,h-38,'#96402a');
  rect(c,r-46,-h+10,25,18,ice);rect(c,r-31,-h+10,3,18,ink);
  rect(c,r-46,-h+32,9,3,ivory);
  rect(c,r-11,-48,11,11,ink);rect(c,r-10,-46,7,7,ivory);
  rect(c,3-r,-34,b.w-64,4,ivory);
  if(!tram) {
    for(let i=0;i<3;i++) {
      rect(c,i*31-r+13,-h-39,24,22,ink);
      rect(c,i*31-r+16,-h-36,18,19,'#80a299');
      rect(c,i*31-r+18,-h-33,5,14,ice);
      rect(c,i*31-r+12,-h-41,25,5,brass);
    }
    rect(c,r-38,-h-37,6,16,ink);
    rect(c,r-47,-h-43,23,11,'#cc4726');rect(c,r-46,-h-42,18,6,'#ffe384');
  }
  rivets(c,6-r,-28,b.w-18,12);
}

function mesaProp(c,b) {
  const r=b.w/2;
  if(b.id==='pass')return industrialGate(c,b,true);
  if(b.id==='chamber')return chamber(c);
  if(b.id==='cart'||b.id==='tram')return trolley(c,b,b.id==='tram');
  if(b.id==='barrels'||b.id==='power') {
    const n=b.id==='power'?4:2;
    for(let i=0;i<n;i++) {
      const x=-r+(i+.5)*b.w/n, radius=b.w/n*.43;
      const h=b.id==='power'?108+(i%2)*18:54;
      const metal=ribbon(c,x-radius,0,radius*2,[ink,'#9b5137',hazard,'#995138','#412c31']);
      oval(c,x,-10,radius,9,metal,ink,3);rect(c,x-radius,-h,radius*2,h-10,metal);
      for(const y of [-h,-h+13,-20])oval(c,x,y,radius,6,null,ink,4);
      oval(c,x,-h,radius,7,'#a3b7b0',ink);oval(c,x,-h,radius*.53,4,'#223843',ice);
      warning(c,x,-h*.54,13);
    }
    return;
  }
  if(b.id==='crates'||b.id==='silica') {
    for(let i=0;i<3;i++) {
      const x=5-r+i*b.w/3,w=b.w/3-7,h=59+24*(i%2);
      rect(c,x,-h,w,h,ink);rect(c,x+4,4-h,w-8,h-10,b.id==='crates'?'#9e7d57':'#7f959e');
      rect(c,x,2-h,w,4,'#e0cba0');
      for(const u of [9,w-14])rect(c,x+u,6-h,5,h-10,ink);
      rect(c,x+15,13-h,23,12,ivory);rect(c,x+17,19-h,14,2,ink);
      stripes(c,x+3,-13,w-6,9);
    }
    return;
  }
  const h=b.id==='spectra'?150:b.id==='scanner'?76:b.id==='review'?112:91;
  rect(c,-r,-h,b.w,h,ink);
  rect(c,4-r,4-h,b.w-8,h-9,'#5e7285');
  rect(c,5-r,7-h,b.w-10,24,'#d7e6d9');
  rect(c,4-r,21-h,b.w-8,7,'#dc662f');
  for(let x=10-r;x<r-17;x+=23) {
    rect(c,x,34-h,20,h-53,ink);
    rect(c,x+3,38-h,15,h-63,'#2b424e');
    rect(c,x+4,39-h,9,9,ice);
    if(b.id!=='lockers' && h>80) {
      rect(c,x+4,52-h,11,h-80,'#3a99ab');
      rect(c,x+4,52-h,2,h-80,'#c4fcfc');
    }
    rect(c,x+14,-26,3,4,hazard);
  }
  rect(c,-r-6,-h-7,b.w+12,12,ink);rect(c,-r-4,-h-6,b.w+8,6,'#d9ddd5');
  stripes(c,3-r,-14,b.w-6,8);rivets(c,3-r,-h-1,b.w-6);
  if(b.id==='review'||b.id==='spectra') {
    for(const sign of [-1,1]) {
      const x=sign*(r-14);
      rect(c,x-3,-h-42,6,40,ink);rect(c,x-2,-h-40,2,35,ice);
      rect(c,x-5,-h-42,10,6,hazard);
    }
    rect(c,-29,-h-23,58,27,ink);rect(c,-25,-h-19,50,16,'#2c576e');
    trace(c,[[-21,-h-12],[-7,-h-12],[-4,-h-19],[2,-h-6],[8,-h-12],[22,-h-12]],lime,2);
  }
}

// Keep the frame hot path limited to a blit, foreground light and steam.
// Cache keys distinguish the open and closed mechanisms even in one room.
const cache=new WeakMap();
function painter(draw) {
  return (c,district,b,time,{player,reducedMotion}={})=>{
    const key=b.opened?'open':b.id;
    let group=cache.get(c);
    if(!group||group.draw!==draw) {
      group={draw,images:new Map()};cache.set(c,group);
    }
    const mid=Math.ceil(b.w/2)+65;
    let image=group.images.get(key);
    if(!image&&c.canvas?.ownerDocument) {
      const canvas=c.canvas.ownerDocument.createElement('canvas');
      canvas.width=2*mid;canvas.height=324;
      const brush=canvas.getContext('2d');
      if(brush) {
        brush.translate(mid,280);
        brush.lineJoin='round';
        draw(brush,b);
        image=canvas;group.images.set(key,image);
      }
    }
    const t=reducedMotion?0:time;
    c.save();
    c.translate(b.x,b.y+b.h/2+FOOT);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+23)c.globalAlpha*=.35;
    if(!b.opened) oval(c,6,-6,b.w*.55,20,'#060d18a1');
    if(image) {
      c.imageSmoothingEnabled=false;
      c.drawImage(image,-mid,-280);
    } else {
      c.lineJoin='round';draw(c,b);
    }
    if(b.id==='reactor') {
      light(c,0,-162,94+10*Math.sin(t*2),'#5cffe638');
      for(let j=0;j<21;j++) {
        const f=(t*25+j*17)%64;
        rect(c,Math.sin(j*31+f*.045)*73,-151-f,2+j%3,3,j%3===0?ivory:lime);
      }
    }
    if(b.id==='chamber') {
      light(c,0,-115,40+11*Math.sin(t*3),'#ffed504c');
      for(const sign of [-1,1]) {
        trace(c,[[sign*39,-111],[sign*31,-130+12*Math.sin(t*4+sign)],[sign*16,-116]],'#bcfff3d4',2);
      }
    }
    if(b.id==='cart')light(c,b.w/2-36,-109,24+6*Math.sin(t*6),'#ff6c368c');
    c.restore();
  };
}

function makoAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  for(let i=0;i<38;i++) {
    const x=(i*173+t*18)%room.worldW;
    const y=i*131%room.worldH+11*Math.cos(i+t*.4);
    oval(c,x,y,69+i%5*35,9+i%4*6,'#a4ffce0c');
  }
  for(const [x,y] of [[291,462],[1600,452],[1200,924],[224,742]]) {
    for(let i=0;i<12;i++) {
      const f=(t*.21+i/12)%1;
      c.save();
      c.globalAlpha*=1-f;
      oval(c,x+Math.sin(i+t)*34+f*72,y-f*107,16+f*42,8+f*25,'#88ffc122');
      c.restore();
    }
  }
  for(let i=0;i<70;i++)rect(c,(i*109+t*10)%room.worldW,room.worldH-(i*87+t*12)%room.worldH,i%4+1,2,'#b1ffdba3');
  c.restore();
}
function mesaAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save(); c.translate(0,FOOT);
  const x=790+Math.sin(t*.85)*73;
  rect(c,x,687,2,68,'#bafff7cc');
  rect(c,x-4,687,10,68,'#bafff734');
  for(let i=0;i<62;i++) {
    const u=(i*151+t*17)%room.worldW;
    const v=i*83%room.worldH+Math.sin(i+t*.7)*11;
    rect(c,u,v,3,2,i%3?'#ffeecc8f':'#caeeff8d');
  }
  c.restore();
}

export default {
  'Final Fantasy VII': {
    plan:makoPlan,ground:midgarGround,prop:painter(midgarProp),air:makoAir,
    brief:'Suspendre la passerelle au-dessus d’une seconde strate de rails, dans une lueur de Mako. Depuis le médaillon de tôle, remonter vers la cuve n° 1. Les conduites à gauche et le bloc de vannes à droite laissent deux couloirs vers le surplomb. Au nord, les rails passent en biais devant la gare. En contrebas, les purges soufflent sous la voie de desserte. Garder les panaches verts et les particules sur des couches séparées.',
    sprites: {
      reactor:'Cuve du réacteur n° 1. Cylindre cerclé de cuivre à bain de Mako ouvert, deux cheminées décalées, tuyauteries latérales, plaque émaillée et escalier métallique.',
      inlet:'Collecteur de Mako. Cinq conduites nervurées de hauteurs alternées, colliers d’acier, deux volants rouille sur le tube horizontal.',
      station:'Gare suspendue. Deux poutrelles de soutien rivetées en croix sous la rangée de fenêtres turquoise. Liseré ambre et tôle à bandes de sécurité.',
      valves:'Bloc de vannes. Cylindre à nervures lumineuses et double volant rouge en façade, trappe circulaire sombre sur le dessus.',
      condenser:'Condenseur. Réservoir de métal bruni plus bas que la cuve principale, grille de prises d’air et ouverture vert menthe.',
      pass:'Pont de relève. Deux poteaux à lanternes orange, croisillons épais et volant central rouille en position fermée. En position ouverte, laisser les poteaux seuls sous une lueur verte.'
    }
  },
  'Half-Life': {
    plan:mesaPlan,ground:mesaGround,prop:painter(mesaProp),air:mesaAir,
    brief:'Le laboratoire est construit autour d’un embranchement de rails orange. En venant du sud, la table tournante fait face à la chambre expérimentale. Le chariot chargé à gauche indique l’atelier des échantillons, le poste de contrôle à droite ouvre sur les alimentations. Les essais longent la galerie nord en épingles. Les étincelles, la barre de balayage et la poussière de silice restent indépendantes des façades.',
    sprites: {
      chamber:'Chambre d’essai vitrée. Tube bleu entre deux montants à colliers, prisme ambre en suspension et faisceaux pâles convergents. Socle noir à bandes de sécurité.',
      cart:'Chariot orange de laboratoire. Cabine à trois flacons sur le toit, gyrophare rouge à droite, quatre roues apparentes, vitres d’observation et bas de caisse ivoire.',
      review:'Salle des mesures. Façade grise à bande orange, petites baies bleues, deux antennes et oscilloscope à ligne verte au-dessus du toit.',
      tram:'Navette de transfert. Longue caisse orange et crème à fenêtres bleutées, double bogie, porte de service à droite et toit ventilé.',
      crates:'Caissettes de stockage. Trois coffres ocre de hauteurs alternées, sangles noires verticales, étiquettes crème et chevrons en partie basse.',
      pass:'Sas de sécurité. Potelets à feux orange et rideau de fer strié orné d’un triangle de danger. Une fois ouvert, conserver les deux balises cyan et le seuil libre.'
    }
  }
};
