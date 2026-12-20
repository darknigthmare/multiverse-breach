import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const world = 'Voyage de Chihiro';

function baths() {
  const high = [[180,245],[300,125],[525,125],[626,226],[758,226],[862,122],[1100,122],
    [1206,228],[1356,228],[1456,128],[1623,128],[1740,245]];
  return {
    landmarks: [
      block('cedar','kiosk',824,438,300,150),
      block('mill','turbine',493,414,172,174),
      block('kettle','turbine',1136,429,165,162),
      block('boiler','stacks',916,280,126,66),
      block('pine','planter',206,462,123,167),
      block('rain','planter',335,225,102,92),
      block('mint','kiosk',1426,418,156,160),
      block('ferry','kiosk',1598,270,115,131),
      block('pool-west','plinth',259,658,150,106),
      block('pool-east','plinth',1248,908,293,99),
      block('inn','kiosk',584,915,235,91),
      block('ticket','kiosk',229,923,142,88),
      block('valve','turbine',1483,627,96,98),
      block('pass','gate',1583,627,104,42),
      block('outlet','stacks',1672,627,74,98),
      block('willow','planter',1602,914,161,106),
      block('reed','planter',1200,108,74,70)
    ],
    paths: [
      path('steam',71,...high),
      path('wheel',73,[180,245],[83,342],[83,726],[170,812],[405,812]),
      path('locks',62,[180,245],[341,366],[341,537],[405,601],[405,812]),
      path('dressing',51,[626,226],[626,565],[405,565],[341,530]),
      path('buckets',58,[758,226],[758,293],[626,293]),
      path('boiler-stairs',55,[948,122],[948,205],[1015,205],[1015,565]),
      path('service',62,[1206,228],[1286,308],[1286,513],[1234,565],[626,565]),
      path('vermillion',113,[820,565],[820,1040]),
      path('candles',74,[170,812],[460,812],[703,757],[945,757],[1195,812],[1740,812]),
      path('basin',54,[460,812],[460,620],[520,565]),
      path('tea',61,[1234,565],[1308,565],[1390,647],[1390,812]),
      path('herbs',53,[1356,228],[1356,289],[1286,358]),
      path('shutters',60,[1286,513],[1352,541],[1583,541],[1583,812]),
      path('jetty',57,[1740,365],[1630,475],[1583,541]),
      path('salt',72,[1740,245],[1740,1040],[110,1040],[110,872],[170,812]),
      path('tickets',55,[405,812],[405,1040]),
      path('willows',54,[1460,812],[1460,1040])
    ],
    sites: [site('A',180,245,'Source des cèdres','Cedar spring'), site('B',1740,1040,'Débarcadère des brumes','Mist landing')],
    flow: run(...STREET_ROUTES[world].slice(3),high[1],high[3],high[5],high[7],high[10])
  };
}

const ink='#201a31', pine='#13444c', jade='#4b9d92', gold='#f9b561', silk='#fff0bb';
const red='#ca4131', wood='#77312e', coal='#423144', tau=2*Math.PI;
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function ring(c,x,y,r,h,fill,edge,width=2) {
  c.beginPath(); c.ellipse(x,y,r,h,0,0,tau);
  if(fill) {c.fillStyle=fill; c.fill();}
  if(edge) {c.strokeStyle=edge; c.lineWidth=width; c.stroke();}
}
function line(c,points,tint,width=2) {
  c.beginPath(); for(const [x,y] of points)c.lineTo(x,y);
  c.strokeStyle=tint;c.lineWidth=width;c.stroke();
}
function polygon(c,points,tint,edge) {
  c.beginPath(); for(const [x,y] of points)c.lineTo(x,y);
  c.closePath();c.fillStyle=tint;c.fill();
  if(edge){c.strokeStyle=edge;c.lineWidth=2;c.stroke();}
}
function halo(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,1,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,'transparent');
  rect(c,x-r,y-r,2*r,2*r,g);
}

function post(c,x,y) {
  rect(c,x-7,y-31,14,33,ink);
  rect(c,x-4,y-28,8,27,red);
  rect(c,x-4,y-26,3,23,'#f58051');
  rect(c,x-8,y-32,16,6,pine);
  ring(c,x,y-34,6,6,gold,ink);
  rect(c,x-2,y-38,3,4,silk);
}
function bridge(c) {
  // Gaps in the balustrades align with the west and east footpaths.
  const x=820;
  for(let y=513;y<1034;y+=9) {
    const w=56+Math.floor(Math.sin((y-516)*.006)*20);
    rect(c,x-w-6,y,2*w+12,9,ink);
    rect(c,x-w,y,2*w,8,y%4?'#bd4134':'#973332');
    rect(c,x-w,y,2*w,1,'#ffb465');
    rect(c,x-w+(y*17)%64,y+4,42,1,'#eb7458');
    for(const s of [-1,1]) {
      rect(c,x+s*(w-9),y,3,9,gold);
      rect(c,x+s*(w-14),y,2,9,coal);
    }
  }
  for(const s of [-1,1]) for(const [a,b] of [[594,710],[810,876],[952,1008]]) {
    const w=y=>x+s*(58+Math.floor(Math.sin((y-516)*.006)*20));
    for(let i=a;i<=b;i+=7)rect(c,w(i)-3,i-17,6,21,wood);
    for(const [offset,width,tint] of [[0,7,ink],[-3,5,red],[-17,8,ink],[-18,5,red],[-20,2,gold]]) {
      line(c,[[w(a),a+offset],[w(b),b+offset]],tint,width);
    }
    for(const y of [a,b])post(c,w(y),y);
  }
  // Flower of five drops inlaid on the crown of the bridge.
  c.save();c.translate(x,760);c.scale(1,.62);
  for(const r of [55,50])ring(c,0,0,r,r,null,'#ffc471',2);
  for(let i=0;i<5;i++){
    c.rotate(tau/5);ring(c,0,-24,10,17,'#932e2e',gold);
    rect(c,-1,-30,2,20,gold);
  }
  ring(c,0,0,8,8,red,gold);c.restore();
}

function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  const g=c.createLinearGradient(0,0,0,1095);
  g.addColorStop(0,'#1c344b'); g.addColorStop(.52,'#285355');g.addColorStop(1,'#233d4a');
  rect(c,22,12,1870,1074,g);
  for(let y=14;y<1080;y+=36)for(let x=24+(y%72===14?0:29);x<1850;x+=62) {
    rect(c,x,y,60,34,(x*y)%19<8?'#fae2ad0d':'#1824342e');
    rect(c,x,y,56,1,'#a8eac928');
    rect(c,x,y+34,59,2,'#19202d66');
  }
  // Polished slate and stone steps under the verandas.
  c.lineJoin='round'; c.lineCap='round';
  for(const [extra,color] of [[16,'#111831'],[11,'#bd946a'],[7,'#483441'],[0,'#756060'],[-6,'#937368']]) {
    for(const p of layout.paths) if(!p.id.startsWith('outer-')) line(c,p.points,color,p.width+extra);
  }
  for(const avenue of layout.paths) {
    if(avenue.id.startsWith('outer-')) continue;
    const half=avenue.width/2-5;
    for(let i=1;i<avenue.points.length;i++) {
      const [x,y]=avenue.points[i-1],[u,v]=avenue.points[i];
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      const len=Math.hypot(u-x,v-y);
      for(let d=0;d<len;d+=19) {
        rect(c,d,-half,1,half*2,'#3f2a3c95');
        rect(c,d+1,-half,1,half*2,'#ffc79886');
        rect(c,d,(d%2?1:-1)*half/3,19,1,'#33203377');
      }
      c.restore();
    }
  }
  for(const b of layout.landmarks) {
    if(b.id.startsWith('outer-')||b.id==='pass') continue;
    halo(c,b.x,b.y+12,b.w*.9,'#171837ca');
    const {x,y,w,h}=b;
    rect(c,x-w/2-4,y-h/2-4,w+8,h+8,ink);
    rect(c,x-w/2,y-h/2,w,h,'#50363c');
    // Small fragments of reflected lantern light beneath the eaves.
    for(let i=0;i<24;i++) {
      const dx=(b.x+i*73)%w;
      rect(c,x-w/2+dx,y+h/2+6+(i*7)%29,3+i%11,2,i%3?'#ffc57166':'#f67d5a99');
    }
  }
  // Narrow rows of wet tiles pick up the lanterns. Small stone aprons
  // tie the two display stands to the sides of the raised walkway.
  for(const x of [461,523,1121,1164]) {
    const light=c.createLinearGradient(0,604,0,752);
    light.addColorStop(0,'#ffb8543e');light.addColorStop(1,'#ff9b4a00');
    rect(c,x-17,604,34,143,light);
    for(let i=0;i<35;i++) {
      const col=(i*17)%47;
      rect(c,x-24+col,609+i*4,4+col%13,2,i%3?'#ffc88450':'#f3874b7e');
    }
  }
  for(const x of [600,1080]) {
    for(const [w,h,color] of [[53,31,ink],[50,29,gold],[48,27,coal],[42,23,pine],[36,19,jade]]) {
      ring(c,x,650,w,h,color);
    }
    for(let j=0;j<20;j++){
      const a=j*tau/20;
      rect(c,x+45*Math.cos(a)-1,650+24*Math.sin(a)-1,3,2,silk);
    }
  }
  bridge(c);
  for(let i=0;i<670;i++) {
    const x=27+(i*551)%1850,y=14+(i*i*31+i*81)%1040;
    rect(c,x,y,2+i%4,1+i%2,i%4?'#ffd3ac5c':'#ffb5a4a6');
  }
  c.restore();
}

// Carved wooden fretwork, lit through silk screens.
function screens(c,x,y,w,h) {
  rect(c,x-3,y-3,w+6,h+6,ink);
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,'#cf5937');g.addColorStop(.4,'#ffac4f');g.addColorStop(1,silk);
  rect(c,x,y,w,h,g);
  for(let k=4;k<w;k+=6)rect(c,x+k,y,1,h,'#8e3b2a');
  for(let k=7;k<h;k+=9)rect(c,x,y+k,w,2,'#7d2c24');
  for(let d=0;d<w;d+=24) {
    rect(c,x+d-2,y-2,5,h+4,wood);
    rect(c,x+d+2,y,1,h,gold);
  }
}
function lamp(c,x,y,r) {
  halo(c,x,y,r*3.6,'#ffa85691');
  rect(c,x-1,y-r*2,2,r,ink);
  ring(c,x,y,r,r*1.35,'#f15332',ink,2);
  ring(c,x-1,y,r*.68,r*1.28,'#ff9b4e');
  ring(c,x-2,y,r*.33,r*1.21,'#ffe596');
  for(const s of [-1,1]) {
    rect(c,x-r*.6,y+s*r*1.26-2,r*1.2,5,ink);
    rect(c,x-r*.52,y+s*r*.82,1.04*r,1,wood);
  }
  rect(c,x-1,y+r*1.4,3,6,gold);
}
function eaves(c,y,r,h) {
  // Broad upswept end tiles and turned copper caps.
  const hem=[[-r,y-9],[-r+9,y-3],[-r*.67,y+1],[r*.67,y+1],[r-9,y-3],[r,y-9]];
  const ridge=[[-r*.65,y-h-5],[-r*.54,y-h],[r*.54,y-h],[r*.65,y-h-5]];
  rect(c,-r+12,y-4,2*r-24,12,ink);
  polygon(c,[...ridge,...hem.slice().reverse()],pine,ink);
  for(let i=-r+10;i<r-6;i+=7) {
    const k=i/r;
    const edge=y-Math.max(0,Math.abs(k)-.65)*13;
    line(c,[[i*.64,y-h+1],[i*.82,edge-7],[i,edge]],ink,3);
    line(c,[[i*.64+1,y-h+2],[i*.82+1,edge-8],[i+1,edge-1]],jade,1.35);
    rect(c,i-2,edge+1,3,3,gold);
  }
  line(c,hem,ink,6);line(c,hem,jade,2);line(c,ridge,ink,6);line(c,ridge,gold,2);
  for(const side of [-1,1])ring(c,side*r*.66,y-h-4,4,4,gold,ink);
}
function floor(c,y,r,h) {
  rect(c,-r,y-h,2*r,h,ink);
  rect(c,3-r,y-h+2,2*r-6,h-4,red);
  screens(c,-r+11,y-h+8,2*r-22,h-18);
  for(let x=6-r;x<r;x+=24) {
    rect(c,x-4,y-h,7,h,wood);
    rect(c,x-2,y-h,2,h,'#ea7950');
    rect(c,x-4,y-12,7,4,gold);
  }
  for(const side of [-1,1])rect(c,r*side-3,y-h,6,h,ink);
  rect(c,-r-4,y-7,r*2+8,6,wood);
  rect(c,-r-4,y-7,r*2+8,2,gold);
}
function curtains(c,y,r,tint) {
  rect(c,-r,y-38,r*2,38,ink);
  for(let i=-2;i<=2;i++) {
    const x=i*r*.4;
    rect(c,x-r*.2+1,y-40,r*.4-2,24,tint);
    rect(c,x-r*.2+1,y-20,r*.4-2,2,gold);
    ring(c,x,y-28,3,4,silk);
  }
  rect(c,-r-4,y-41,2*r+8,4,ink);
  for(let i=0;i<3;i++) {
    rect(c,-r-i*3,y-8+i*4,r*2+i*6,5,'#493746');
    rect(c,-r-i*3,y-8+i*4,r*2+i*6,2,'#bb9780');
  }
}
function pavilion(c,r,main) {
  floor(c,-6,r,54);
  floor(c,-59,r-8,43);
  eaves(c,-98,r+5,28);
  if(main) {
    floor(c,-119,79,43);
    eaves(c,-159,106,26);
    for(let i=-1;i<=1;i++) {
      c.save();c.translate(94*i,0);eaves(c,-56,i?52:58,i?23:34);c.restore();
    }
    // A brass sun above five teal curtains.
    ring(c,0,-80,21,21,ink,gold,3);
    ring(c,0,-80,14,14,red,gold);
    for(let i=-1;i<=1;i++)line(c,[[6*i-1,-73],[6*i+1,-77],[6*i-1,-82],[6*i+1,-87]],silk,2);
  } else eaves(c,-54,r+4,22);
  curtains(c,-5,main?47:26,main?pine:'#9c3241');
  for(const side of [-1,1]) {
    lamp(c,(r-16)*side,-59,11);
    if(main) lamp(c,side*60,-35,14);
  }
}

function vessel(c,r,h) {
  rect(c,-r,-h,2*r,h-4,ink);
  for(const [w,tint] of [[.92,'#652e30'],[.76,'#bc5c3a'],[.6,'#dd8851']])rect(c,-r*w,-h,2*r*w,h-8,tint);
  rect(c,-r*.55,-h,4,h-23,'#ffe491');
  for(const y of [-h,-h*.6,-11]) {
    ring(c,0,y,r+2,9,ink,jade);
    ring(c,0,y-3,r+1,7,pine,gold);
    if(y===-h)ring(c,0,y-4,r-5,4,ink);
  }
  rect(c,-r+6,-h*.6,r*2-12,9,'#cc7245');
  for(let i=8-r;i<r-6;i+=9)rect(c,i,-h*.6+3,2,2,silk);
}
function gear(c,x,y,r,angle) {
  c.save();c.translate(x,y);
  ring(c,0,0,r,r,ink,gold,2);ring(c,0,0,r-7,r-7,pine,jade);
  c.rotate(angle);
  for(let i=0;i<12;i++){
    c.rotate(tau/12);rect(c,-3,0,6,r,wood);rect(c,-1,0,2,r,gold);
    rect(c,-6,r-5,12,8,ink);rect(c,-6,r-4,12,4,gold);
  }
  ring(c,0,0,10,10,red,gold,2);ring(c,0,0,4,4,ink);c.restore();
}
function furnace(c,r) {
  for(const side of [-1,1]) {
    c.save(); c.translate(side*r*.64,-5); vessel(c,r*.27,side<0?132:107);
    c.restore();
  }
  vessel(c,r*.58,82);
  ring(c,0,-36,25,25,ink,gold,3);
  ring(c,0,-35,19,19,red);
  for(let i=-1;i<=1;i++) {
    ring(c,i*9,-31,5,12,gold);
    rect(c,i*9-1,-54,3,37,ink);
  }
  halo(c,0,-29,32,'#ffb229ba');
}
function grove(c,r,h,willow) {
  for(let i=0;i<9;i++) {
    const x=(i*17)%(2*r-10)-r+5;
    const y=-h*.45-(i*47)%55;
    rect(c,x-4,y,8,-y,ink);rect(c,x-2,y,3,-y-2,'#ac724b');
    for(let j=0;j<4;j++) {
      const px=x+Math.sin(j*4)*10, py=y-17*j;
      const tint=willow?['#195753','#1f7666','#4d9d76','#8bb958']:['#20384c',pine,'#267161',jade];
      ring(c,px,py,23-j*2,15,tint[j],ink);
      ring(c,px-3,py-4,15-j,6,tint[Math.min(3,j+1)]);
      if(willow)for(let k=-15;k<=15;k+=6) {
        const height=26+Math.abs(k)*2;
        rect(c,px+k,py,2,height,'#387e5d');
        for(let v=8;v<height;v+=8)rect(c,px+k-2,py+v,3,5,'#92c066');
      }
    }
  }
  for(const side of [-1,1])lamp(c,side*r*.68,-24,8);
}
function pond(c,w,h) {
  for(const [i,tint] of [[0,ink],[3,'#c9b29a'],[8,coal],[12,'#257278'],[16,'#3fada1']])rect(c,i-w/2,i-h,w-2*i,h-2*i,tint);
  for(let i=0;i<w-10;i+=16) {
    rect(c,i-w/2,-8,2,7,ink);rect(c,i-w/2,-h,2,7,ink);
  }
  for(let i=0;i<72;i++){
    const x=17-w/2+(i*31)%(w-45), y=17-h+(i*17)%(h-36);
    rect(c,x,y,4+i%8,1+i%2,i%3?'#0361748c':'#d0ffdb');
  }
  for(let i=0;i<w/75;i++){
    const x=(i*63+18)%(w-60)-w/2+30,y=i%2?-28:-h+33;
    ring(c,x,y,15,7,'#327453',pine);
    ring(c,x-1,y-5,6,4,'#ffacaa',silk);
  }
}
function passage(c,open) {
  for(const side of [-1,1]) {
    const x=48*side;
    rect(c,x-7,-87,14,87,ink);rect(c,x-4,-85,8,76,red);
    rect(c,x-3,-82,2,72,gold);rect(c,x-8,-10,16,6,gold);
    lamp(c,x,-65,8);
  }
  if(!open) {
    rect(c,-43,-69,86,66,ink);
    for(let i=0;i<10;i++)rect(c,-40+i*8,-66,6,60,wood);
    rect(c,-42,-37,84,5,red);
    ring(c,0,-34,14,14,pine,gold);rect(c,-8,-36,16,4,silk);
  } else {
    for(let i=0;i<3;i++)rect(c,-44,-80+i*6,88,4,jade);
  }
  eaves(c,-84,68,21);
}
function paint(c,b) {
  const {w,h,id}=b,r=w/2-6;
  switch(id) {
    case 'cedar': pavilion(c,r,true);break;
    case 'inn': case 'mint': case 'ferry': case 'ticket':
      pavilion(c,r,false);break;
    case 'willow':case 'pine':case 'rain':case 'reed':
      grove(c,r,h,id==='willow'||id==='reed');break;
    case 'kettle':case 'boiler':furnace(c,r);break;
    case 'valve':case 'outlet':
      vessel(c,r-2,89);gear(c,0,-34,19,0);break;
    case 'mill':
      floor(c,-6,r,64);floor(c,-69,r-8,43);eaves(c,-110,r+7,27);
      for(const s of [-1,1])lamp(c,s*65,-72,10);
      break;
    case 'pool-west':case 'pool-east':pond(c,w,h);break;
    case 'pass':passage(c,b.opened);break;
  }
}

// Retain each native-size painting only as long as its rendering surface.
const cache=new WeakMap();
function prop(c,district,b,time,{player,reducedMotion=false}={}) {
  const base=b.y+b.h/2;
  c.save(); c.translate(b.x,base+FOOT);
  if(player && player.y<base && player.y>base-216 && Math.abs(player.x-b.x)<b.w/2+22)c.globalAlpha*=.38;
  const key=b.opened?'raised':b.id;
  let layers=cache.get(c);
  if(!layers) {layers=new Map();cache.set(c,layers);}
  let layer=layers.get(key);
  const mid=Math.ceil(b.w/2)+65;
  if(!layer && c.canvas?.ownerDocument) {
    layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=316;
    const brush=layer.getContext('2d');
    brush.translate(mid,266);paint(brush,b);layers.set(key,layer);
  }
  if(layer)c.drawImage(layer,-mid,-266);
  else paint(c,b);
  if(b.id==='mill')gear(c,0,-54,48,reducedMotion?0:time*.29);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time;
  c.save(); c.translate(0,FOOT);
  for(const {id,x,y,w,h} of layout.landmarks) {
    const chimney=id==='boiler'||id==='kettle';
    if(!chimney && !id.startsWith('pool-') && id!=='cedar')continue;
    const base=y+h/2;
    for(let i=0;i<12;i++) {
      const f=(t*.18+i*.371)%1;
      const px=x+(chimney?(w/2-6)*.64*(i%2?1:-1):Math.sin(i*18)*w*.36)+Math.sin(7*f)*12;
      const py=base-(chimney?(i%2?110:135):id==='cedar'?138:37)-f*68;
      ring(c,px,py,8+f*22,5+f*11,'rgba(205,255,245,'+(.18*(1-f))+')');
    }
  }
  for(let i=0;i<64;i++){
    const x=(17+i*173+t*18)%1910,y=(i*233+t*24+9*Math.sin(i+t))%1080;
    rect(c,x,y,4,2,'#ffb1a2ce');rect(c,x+3,y-1,2,1,silk);
  }
  c.restore();
}

export default {
  [world]: {
    plan:baths,ground,prop,air,
    brief:'Un établissement de sources chaudes occupe la rive nord. Trois étages de cèdre et de cuivre coiffent un pont laqué à cinq pétales. Les passerelles de service traversent la chaufferie et le moulin. À l’est, une voie longe les vannes avant de descendre au débarcadère, une autre fait le tour des réserves. Placer les reflets des fenêtres sur les dalles mouillées, la vapeur et les pétales sur des calques mobiles. La passerelle centrale doit rester ouverte au niveau de la rue des bougies.',
    sprites:{
      cedar:'Pavillon des cinq gouttes. Trois étages à charpente écarlate et toitures de cuivre verdi. Écrans ambrés, médaillon de vapeur et cinq pans de rideau bleu nuit entre deux grandes lanternes.',
      mill:'Moulin des bains. Deux niveaux de fenêtres de papier. Roue de bois cerclée de douze palettes en laiton à centrer au-dessus du seuil, axe indépendant pour la rotation lente.',
      kettle:'Foyer du pont. Cuve courte à gueule ronde derrière trois barreaux. Deux cheminées inégales en cuivre à collerettes vertes, bouche d’évacuation sombre sans vapeur intégrée.',
      boiler:'Chaufferie du nord. Paire de conduits étroits, bandes rivetées et foyer à trois flammes. Le rouge se concentre entre les barreaux.',
      pine:'Bois de la source. Cimes étagées en éventails bleu sapin avec crêtes de jade. Deux petites lanternes basses éclairent les fûts.',
      rain:'Bosquet du chemin haut. Masse de pins basse, troncs bruns et feuillage en coussins, deux points de lumière sous les branches.',
      mint:'Herboristerie. Grande devanture aux deux galeries de papier et rideau prune à motifs ponctuels. Les lanternes mordent sur la corniche.',
      ferry:'Pavillon des passeurs. Bâtisse étroite à deux toits recourbés, colonnes vermillon et fenêtres chaudes formant une ligne continue.',
      'pool-west':'Bain des sources. Petit bassin de pierre taillée, pavés séparés par des joints sombres, eau verte et deux nénuphars roses.',
      'pool-east':'Bain des voyageurs. Long bassin rectangulaire à bordure claire, quatre touffes fleuries et rides de lumière courtes. Laisser le pourtour libre.',
      inn:'Auberge du sud. Une longue galerie de petites chambres sur deux niveaux. Au centre, rideaux rouges et trois marches grises sous les fenêtres.',
      ticket:'Billetterie du quai. Guichet à étage et double auvent de tuiles bleu canard, deux globes de papier à franges dorées.',
      valve:'Régulateur de la porte. Réservoir de cuivre à joint vert, volant de bronze et petites fixations alignées sur la ceinture.',
      pass:'Écluse des sources. Portique à lanternes rouges. Fermée, grille en bois avec disque central barré. Ouverte, trois lames vertes repliées sous le toit.',
      outlet:'Évent de l’écluse. Cylindre étroit de cuivre bruni, gros volant à douze rayons et ouverture elliptique au sommet.',
      willow:'Saule du débarcadère. Gerbes de feuilles vert tendre descendant en filets irréguliers jusqu’aux lanternes suspendues.',
      reed:'Jardin suspendu. Bouquet compact de saules courbé vers le bord du quai et ponctué de deux globes de laiton.'
    }
  }
};
