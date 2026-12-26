// The last bus and the last call. All streets, including reflections, are
// projected from the same actor-centred coordinates as the walking graph.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const fogTown = 'Silent Hill', glassCity = 'The Matrix';
const stone = (id,...rect) => block(id,'stacks',...rect);
const low = (id,...rect) => block(id,'kiosk',...rect);
function relay(universe, pins) {
  const [, , , fr,en] = STREET_ROUTES[universe];
  return {
    sites:[site('A',1740,245,'Passerelle haute','Upper catwalk'),site('B',180,1040,'Quai de service','Service dock')],
    flow:run(fr,en,...pins)
  };
}

function valePlan() {
  // The missing stretch of road forces a turn north through the pines.
  // The south fork stays open even when the freight crossing is locked.
  const stops=[[285,355],[610,90],[854,290],[1205,343],[1550,383]];
  return {
    ...relay(fogTown,stops),
    landmarks:[
      stone('clinic',272,195,184,179), stone('ravine',603,209,211,124),
      stone('wood',889,160,197,135), stone('rooms',1170,201,304,139),
      stone('depot',1571,204,123,96), low('pines',216,531,164,218),
      low('shelter',539,452,190,126), stone('diner',859,448,324,153),
      stone('inn',1192,459,245,120), low('wreck',1464,472,150,78),
      stone('abutment',1636,580,80,85),block('pass','gate',1740,580,128,44),
      stone('fence',1846,580,84,85),
      low('coach',596,918,258,84), stone('sink',1206,927,301,117),
      low('woods',238,909,178,109),low('cedars',1615,892,97,146)
    ],
    paths:[
      path('night-bus',82,[104,355],stops[0],[418,355],[418,130],[458,90],stops[1],
        [746,90],[746,290],stops[2],[1036,290],[1089,343],stops[3],[1374,343]),
      path('fork-4',65,[1374,343],[1374,94],[1680,94],[1740,154],[1740,245],[1740,383],stops[4],[1414,383],[1374,343]),
      path('ramp-1',58,[418,355],[374,399],[374,589],[414,629]),
      path('ramp-3',54,[1374,343],[1360,357],[1360,566],[1435,641]),
      path('hollow',58,[460,225],[418,225]),
      path('station',62,[104,355],[74,385],[74,695],[126,747],[503,747]),
      path('bus-bay',62,[374,589],[611,589],[667,533],[667,290],[746,290]),
      path('lakeside',123,[503,747],[766,747],[820,760],[1129,760],[1236,711],[1505,711],[1606,761],[1740,761]),
      path('loop',72,[414,629],[414,704],[457,747],[503,747]),
      path('diner-walk',60,[667,533],[714,580],[1360,580],[1360,566]),
      path('glass',66,[1435,641],[1505,711]),
      path('rail',80,[1740,383],[1740,812],[1740,1040]),
      path('shores',79,[180,1040],[452,1040],[820,1040],[1200,1040],[1570,1040],[1740,1040]),
      path('portal',82,[820,760],[820,1040]),
      path('cache',56,[355,747],[355,977],[292,1040]),
      path('cliff',62,[1514,716],[1514,976],[1480,1015],[1480,1040])
    ]
  };
}

function exchangePlan() {
  // A pair of narrow lanes around the server hall mirrors the repeated
  // telephone booths. Five perpendicular streets lead back to the exchange.
  const calls=[[254,240],[554,86],[926,87],[1245,86],[1588,245]];
  return {
    ...relay(glassCity,calls),
    landmarks:[
      stone('bureau',260,133,164,100), stone('tower',591,205,202,99),
      stone('grid',902,194,228,86),stone('vault',1228,195,267,95),
      stone('lofts',1594,133,147,94),stone('atrium',278,424,152,197),
      low('booths',557,459,175,112),stone('central',873,455,349,135),
      low('echo',1206,459,175,112),stone('stock',1518,449,197,134),
      low('scanner',1634,582,84,60),block('pass','gate',1740,582,128,48),
      low('switch',1846,582,84,60),
      low('subway',288,890,154,120),low('ticker',484,926,102,83),
      low('line',681,918,103,112),stone('garage',1204,920,263,104),
      low('taxi',1614,884,131,69)
    ],
    paths:[
      path('long-distance',76,[100,240],calls[0],[411,240],[411,86],calls[1],[752,86],calls[2],
        [1064,86],calls[3],[1405,86],[1405,245],calls[4],[1740,245]),
      path('fork-2',57,[752,86],[752,310],[1064,310],[1064,86]),
      path('ramp-0',77,[411,240],[411,333],[411,587]),
      path('ramp-1',52,[752,310],[673,310],[673,587]),
      path('ramp-2',49,[990,310],[990,330],[1083,330],[1083,587]),
      path('ramp-3',68,[1405,245],[1360,294],[1360,587]),
      path('ramp-4',66,[1740,245],[1740,812],[1740,1040]),
      path('eastbound',98,[100,587],[411,587],[673,587],[1083,587],[1360,587],[1496,587],[1567,658],[1740,658]),
      path('broadway',133,[100,750],[820,750],[1550,750],[1740,750]),
      path('belt',69,[180,1040],[452,1040],[820,1040],[1200,1040],[1570,1040],[1740,1040]),
      path('slip-west',61,[590,750],[590,1020],[590,1040]),
      path('western',65,[100,240],[100,960],[180,1040]),
      path('mirror',57,[673,587],[673,750]),
      path('double',57,[1001,587],[1001,750]),
      path('gallery',68,[820,750],[820,1040]),
      path('underpass',68,[1398,587],[1398,1040])
    ]
  };
}

// Both palettes use a solid mid-tone for walkable ground. The weather is
// independent of this paint so reduced motion also freezes the reflections.
const rust='#85452f', fogInk='#273539', cream='#ffdf98';
const black='#07191a', jade='#6ccda2', mint='#ceffd6', sea='#2e6354';
const full=Math.PI*2;
const floor=Math.floor;
function sequence(seed) {
  let n=seed;
  return () => (n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296;
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,vertices) {
  c.beginPath();
  for(let i=0;i<vertices.length;i++) {
    const [x,y]=vertices[i];
    if(i===0)c.moveTo(x,y);
    else c.lineTo(x,y);
  }
}
function poly(c,p,tint) {
  shape(c,p);
  c.fillStyle=tint;
  c.closePath();
  c.fill();
}
function line(c,p,w,tint) {
  shape(c,p);
  c.lineWidth=w;
  c.strokeStyle=tint;
  c.stroke();
}
function oval(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.beginPath();
  c.ellipse(x,y,w,h,0,0,full);
  c.fill();
}
function glow(c,x,y,r,tint) {
  const bloom=c.createRadialGradient(x,y,0,x,y,r);
  bloom.addColorStop(0,tint);
  bloom.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,r*2,r*2,bloom);
}
function label(c,text,x,y,size,width,tint) {
  c.font='900 '+size+'px monospace';
  c.textAlign='center';
  c.textBaseline='middle';
  c.fillStyle=tint;
  c.fillText(text,x,y,width);
}
function road(c,paths,fog) {
  c.lineJoin='round';
  c.lineCap='round';
  // Draw all the curbs before surfacing any streets. Intersections should
  // flow over the old lane edge, never run through a raised pavement.
  const layers=fog ? ['#25323a','#849496','#606e6e','#253137','#3f4b52'] :
    ['#050f10','#7c9f8c','#426659','#0b211e','#183430'];
  for (const [i,edge] of [24,19,15,7,0].entries()) {
    for(const {points,width} of paths)line(c,points,width+edge,layers[i]);
  }
  c.lineCap='butt';
  for(const {points,width} of paths) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      const d=Math.hypot(u-x,v-y);
      c.save();
      c.translate(x,y);
      c.rotate(Math.atan2(v-y,u-x));
      if (width>=73) {
        for(let a=15;a<d-12;a+=46) {
          box(c,a,-2,Math.min(d-7-a,25),4,fog?'#e4be7799':'#bde6c994');
          if (width>100) box(c,a,5,Math.min(d-7-a,25),2,fog?'#e4be7799':'#bde6c994');
        }
      }
      for(const s of [-1,1]) {
        const q=s*(width/2-5);
        if(d>105)box(c,45,q,d-90,2,fog?'#bcc0b958':'#85b9a44c');
        for(let a=51;a<d-48;a+=90) {
          box(c,a,q,14,4,fog?'#283437a2':'#85ffd76a');
          if(!fog)box(c,a+8,q-1,4,6,'#a8ffdca6');
        }
      }
      c.restore();
    }
  }
}

function zebra(c,x,y,length,tint,horizontal=false) {
  c.save();
  c.translate(x,y);
  if(horizontal) c.rotate(Math.PI/2);
  for(let k=0;k<8;k++)box(c,-22,(k-4)*length/8,44,length/13,tint);
  box(c,-36,-length/2,4,length,tint);
  box(c,32,-length/2,4,length,tint);
  c.restore();
}
function pavement(c,w,h,fog,rng) {
  box(c,0,0,w,h,fog?'#616e73':'#1c4139');
  for(let y=0;y<h;y+=42) {
    for(let x=0;x<w;x+=54){
      const color=fog ? ['#7c898c','#727e82','#747e81'] : ['#395f54','#477063','#416859'];
      box(c,x+2,y+2,52,40,color[floor(rng()*3)]);
      box(c,x+2,y+2,51,2,fog?'#c3c4b757':'#9adebc42');
      if(!fog && (x+y)%11===0)box(c,x+5,y+5,7,7,'#102e2a72');
    }
  }
}
function texture(c,w,h,rng,fog) {
  for(let i=0;i<18500;i++){
    box(c,rng()*w,rng()*h,2+rng()*6,1+rng()*2,rng()>.45?'#0c171a32':'#edfff121');
  }
  for(let i=0;i<174;i++){
    const x=rng()*w,y=rng()*h;
    if(fog){
      let dx=x,dy=y;
      for(let j=0;j<7;j++){
        const a=dx+rng()*24-5,b=dy+rng()*15-4;
        line(c,[[dx,dy],[a,b]],1+rng()*2,'#24283465');
        if(j===3)line(c,[[a,b],[a+12,b-7],[a+24,b-4]],1.5,'#26272755');
        dx=a;dy=b;
      }
    } else {
      box(c,x,y,32,14,'#071c1f75');
      box(c,x,y,32,2,'#7eb0998c');
      for(let k=0;k<6;k++)box(c,x+3+5*k,y+4,2,8,'#0516119e');
    }
    const width=rng()*61+13;
    for(let n=0;n<12;n++){
      const length=width*(.24+.64*Math.sin(n/12*Math.PI));
      box(c,x-length*.7+rng()*14,y+n*2,length,2,fog?'#d1e6e52b':'#9af2ca19');
    }
  }
}
// Water-darkened newsprint and dead leaves collect along the edge of
// the pavement. The middle of the road stays clear for the bus markings.
function roadside(c,rng) {
  for(const [x,y] of [[307,358],[482,684],[621,680],[1098,546],[1314,709],[764,853],[207,1063],[948,332],
    [1568,350],[1034,748],[417,864],[1518,1015],[1098,1003],[320,227],[1601,738]]) {
    c.save();
    c.translate(x,y);
    c.rotate(rng()-.5);
    for(let i=0;i<36;i++){
      const u=(rng()-.5)*68,v=(rng()-.5)*26;
      box(c,u,v,6,3,i%3?'#5e3f2a88':'#d99b5788');
      box(c,u+3,v-2,3,3,'#5741206b');
    }
    for(let i=0;i<2;i++){
      c.rotate(rng()-.5);
      box(c,-3,-5,18,14,'#27332f98');
      box(c,-5,-7,18,14,i?'#c3bb9d':'#969178');
      box(c,-3,-6,13,2,'#645f54');
      for(let j=0;j<3;j++)box(c,-3,-2+j*3,6,1,'#755f4e');
      box(c,5,-2,6,7,'#726659');
      c.translate(18+rng()*30,11);
    }
    c.restore();
  }
  for(const [x,y,sign] of [[455,903,1],[1085,835,-1],[1195,835,1],[1394,992,-1],[791,389,1]]) {
    for(let i=0;i<4;i++) {
      const px=x+sign*i*28;
      line(c,[[px-8,y+12],[px+6,y-9]],6,'#ad8f55a3');
      for(let j=0;j<11;j++)box(c,px-9+rng()*14,y-7+rng()*15,4,2,'#515a55a1');
    }
  }
  // Diffuse ribbons of mist backlight road paint around the closed loop.
  for(let i=0;i<42;i++){
    const x=rng()*1870,y=rng()*1100;
    haze(c,x,y,145+rng()*198,12+rng()*36,'4e');
  }
}
function paintGround(c,d,l) {
  const fog=d.universe===fogTown;
  const {worldW:w,worldH:h}=d;
  const rng=sequence(fog ? 503:206);
  c.save();
  pavement(c,w,h,fog,rng);
  c.translate(0,FOOT);
  road(c,l.paths,fog);
  if(fog) {
    zebra(c,752,747,110,'#dfd7b494');
    zebra(c,350,747,68,'#dee3db87');
    zebra(c,1635,761,110,'#dfd7b494');
    // Worn bus bay markings, a faded transit number and broken edge stripe.
    for(let k=0;k<5;k++)box(c,449+k*38,544,29,4,'#ffe691ce');
    label(c,'B U S   0 7',548,565,24,164,'#feebafc5');
    for(let i=0;i<440;i++)box(c,445+rng()*204,540+rng()*44,1+rng()*4,2,'#7281819c');
    for(let i=0;i<64;i++){
      const x=820+rng()*174-87,y=531+rng()*103;
      box(c,x,y,8+rng()*21,2,'#ef704752');
    }
    for (const [x,y] of [[342,475],[1062,721],[317,946],[1670,274],[1476,676]]) {
      oval(c,x,y,22,13,'#27383b');
      oval(c,x,y-2,20,11,'#767a72');
      for(let i=-2;i<=2;i++)box(c,x-11,y+i*3-2,22,2,'#3b4341');
    }
  } else {
    for(const x of [180,520,750,1110,1330,1614])zebra(c,x,750,124,'#b0d6b694');
    for(const x of [320,584,923,1198])zebra(c,x,587,90,'#8fc1a999');
    // The drains, transfer codes and doubled reflections share the same
    // alignment as the four real telephone bays in each block.
    for(const x of [557,1206]){
      for(let n=-1.5;n<=1.5;n++){
        const u=x+n*40;
        for(let i=0;i<43;i++){
          const length=2+rng()*25;
          box(c,u+5-length*.5+rng()*8,521+i*2,length,2,i%8?'#64eeae43':'#caffc386');
        }
      }
    }
    for (const x of [365,955,1465])label(c,'↓',x,781,48,42,'#b9d1ba98');
    for(let i=0;i<112;i++) {
      const x=rng()*w,y=rng()*h;
      const t=1000+floor(rng()*9000);
      label(c,'0'+t,x,y,12,48,'#72ebbe61');
    }
  }
  if(fog)roadside(c,rng);
  texture(c,w,h,rng,fog);
  for (const b of l.landmarks) {
    const x=b.x,y=b.y+b.h/2;
    glow(c,x,b.y,Math.max(b.w*.76,b.h),'#01181ccc');
    if(!b.id.startsWith('outer-')) {
      glow(c,x,y+34,108,fog?'#ffbf6a46':'#43f39d55');
      if(!fog)for(let i=0;i<26;i++) {
        const u=x+rng()*b.w-b.w/2;
        box(c,u,y+8,rng()*4,77*rng(),'#8bffe231');
      }
    }
  }
  c.restore();
}

// Façade coordinates are local to the midpoint of the front foundation.
function volume(c,w,h,face,roof,side,lip) {
  const r=w/2;
  box(c,-r,-h,w,h,black);
  box(c,-r+3,-h+2,w-7,h-8,face);
  poly(c,[[-r,-h],[-r+17,-h-24],[r+15,-h-24],[r,-h]],roof);
  poly(c,[[r,-h],[r+15,-h-24],[r+15,-22],[r,0]],side);
  box(c,-r,-h,w,5,lip);
  box(c,-r,-12,w,7,side);
  box(c,-r,-12,w,2,lip);
  box(c,-r+12,-h-19,w-5,3,side);
  for(let x=-r+22;x<r-20;x+=26)line(c,[[x,-h-18],[x-8,-h]],1.3,side);
}
function masonry(c,w,h,seed) {
  const rnd=sequence(seed);
  for(let j=0;j<h-14;j+=9) {
    const y=-h+10+j;
    box(c,-w/2+3,y,w-6,1,'#191b2547');
    for(let i=-w/2+6+(j%2)*12;i<w/2-21;i+=22) {
      box(c,i,y,2,9,'#1715234a');
      if(rnd()<.4)box(c,i+2,y+1,19,7,rnd()>.5?'#fac27828':'#1a143522');
    }
  }
}
function weather(c,w,h,seed) {
  const rnd=sequence(seed);
  for(let i=0;i<w*.37;i++) {
    const x=-w/2+rnd()*w,y=-h+rnd()*(h-14);
    box(c,x,y,rnd()*7+1,2,rnd()>.5?'#deece230':'#040d1554');
    if(i%5===0)box(c,x,y,2,12*rnd()+1,'#15141c45');
  }
}
function vent(c,x,y,w,tint) {
  box(c,x,y-23,w,24,black);
  box(c,x+2,y-21,w-5,19,tint);
  box(c,x+2,y-21,w-5,3,'#b8c2ad');
  for(let i=0;i<4;i++)box(c,x+6,y-14+3*i,w-12,2,black);
}
function timber(c,x,y,w,h) {
  line(c,[[x,y],[x+w,y+h]],11,'#211d1e');
  line(c,[[x,y-1],[x+w,y+h-1]],8,'#805339');
  line(c,[[x,y-4],[x+w,y+h-4]],2,'#c29b6b');
  for(const t of [.12,.87])box(c,x+t*w-2,y+t*h-2,3,3,black);
}
function oldPane(c,x,y,w,h,lit,closed) {
  box(c,x-4,y-4,w+8,h+9,'#322e2f');
  box(c,x-2,y-2,w+4,h+4,'#7d8680');
  box(c,x,y,w,h,lit?'#e2944c':'#2e444a');
  box(c,x,y+6,w,h-6,lit?'#ffce7d':'#486066');
  box(c,x,y+h-13,w,13,lit?'#bb6438':'#28383e');
  poly(c,[[x+2,y+h-3],[x+w*.52,y],[x+w*.83,y],[x+w*.33,y+h-3]],'#ebf4d535');
  for(let u=13;u<w-5;u+=15)box(c,x+u,y,3,h,fogInk);
  box(c,x,y+h*.32,w,3,fogInk);
  box(c,x-5,y+h+2,w+10,5,'#aba187');
  if(closed){
    timber(c,x-4,y+12,w+9,13);
    timber(c,x-3,y+h-5,w+6,-16);
  }
}
function neon(c,text,x,y,w,h,color) {
  box(c,x-w/2-3,y-h/2-3,w+6,h+7,black);
  box(c,x-w/2,y-h/2,w,h,color);
  box(c,x-w/2+2,y-h/2+2,w-4,h-4,'#241e26');
  label(c,text,x,y+2,h*.85,w-9,color);
  glow(c,x,y,w*.55,color+'45');
}

function streetLight(c,x,y,side,lit=true) {
  const d=side;
  const rail=[[x,y],[x,y-116],[x+5*d,y-134],[x+18*d,y-140],[x+37*d,y-141]];
  line(c,rail,6,'#202933');
  line(c,rail,2,'#848d83');
  box(c,x-7,y-23,14,24,'#353d3c');
  box(c,x-6,y-23,4,22,'#6f756a');
  const u=x+35*d;
  oval(c,u,y-141,15,7,'#353e3e');
  oval(c,u,y-137,14,3,lit?'#fff5b4':'#767558');
  if(lit){
    poly(c,[[u-11,y-134],[u-49,y-3],[u+49,y-3],[u+11,y-134]],'#fbe5a227');
    glow(c,u,y-126,52,'#ffb9669c');
    glow(c,u,y-5,56,'#ffbe6f5c');
  }
}
function counter(c,x,w) {
  const left=x-w/2;
  oldPane(c,left,-88,w,54,true,false);
  for(let i=left+5;i<left+w-18;i+=31) {
    box(c,i,-54,18,18,'#802921');
    box(c,i,-54,18,4,'#c3412a');
    box(c,i+7,-81,1,13,'#392b29');
    oval(c,i+7,-69,7,3,'#e95329');
    box(c,i+2,-69,10,3,'#fff6bc');
  }
  box(c,left,-49,w,4,'#4e3439');
  box(c,left,-40,w,3,'#c3ab84');
  for(let u=left+11;u<left+w;u+=21)box(c,u,-87,3,53,'#372e2f');
}
function diner(c,w) {
  const r=w/2;
  volume(c,w,139,'#b3a78a','#7f8980','#4f4940','#e8d494');
  for(let y=-128;y<-14;y+=6)box(c,-r+4,y,w-8,2,'#6e594b73');
  for(const s of [-1,1]){
    vent(c,s*99-28,-148,53,'#78807d');
    counter(c,s*96,106);
    box(c,s*34-3,-99,7,95,'#4a4240');
    box(c,s*34-2,-98,2,91,cream);
    for(let i=0;i<8;i++){
      const x=-r+7+20*i+(s===1 ? 151:0);
      box(c,x,-25,13,6,'#a33528');
    }
  }
  box(c,-28,-90,56,89,'#50342b');
  box(c,-24,-87,48,81,'#7c3123');
  oldPane(c,-18,-81,36,49,false,false);
  box(c,15,-26,4,14,cream);
  box(c,-31,-5,62,7,'#675d51');
  box(c,-31,-5,62,2,'#d5c9b5');
  for(const [y,hue] of [[-126,'#5e322d'],[-120,'#bf402f'],[-112,'#742921']]){
    box(c,-r-6,y,w+12,11,hue);
    box(c,-r-5,y,w+10,2,'#ffc586');
  }
  box(c,-r,-100,w,6,'#32262c');
  for(let i=0;i<23;i++){
    box(c,-r+i*14,-98,11,3,i===19?'#463830':'#f9d29b');
  }
  for(const x of [-84,74])box(c,x,-179,6,54,fogInk);
  neon(c,'D I N E R',0,-148,188,42,'#fa5942');
  label(c,'D I N E R',0,-147,34,168,'#fff2bb');
  // A chipped cup sign and bent lifting brackets silhouette the roof.
  box(c,-38,-192,76,23,'#2f4244');
  box(c,-32,-189,64,3,'#a7d6b8');
  for(let x=-21;x<25;x+=21){
    line(c,[[x,-179],[x+5,-186],[x,-194],[x+3,-201]],3,'#f77c48');
  }
  poly(c,[[-25,-181],[20,-181],[13,-166],[-18,-166]],cream);
  line(c,[[15,-178],[26,-178],[23,-171],[16,-171]],3,cream);
  box(c,-27,-166,53,3,'#fe6a45');
  neon(c,'OPEN',-92,-68,64,21,'#ef5939');
  timber(c,69,-48,75,-17);
  weather(c,w,133,81);
  glow(c,-63,-113,75,'#fe55223d');
  glow(c,81,-115,75,'#ec692741');
}
function shelter(c,w) {
  // Transit map, two glass bays and a lopsided route marker.
  const r=w/2;
  volume(c,w-24,112,'#506269','#727e7a','#36474c','#a5b1aa');
  for(let i=-1;i<=1;i++){
    const x=i*49;
    box(c,x-23,-91,46,74,'#1d3036');
    box(c,x-21,-90,41,69,'#506e74');
    poly(c,[[x-20,-49],[x+2,-88],[x+20,-88],[x-18,-26]],'#aacbcc6c');
    box(c,x-20,-54,42,3,'#20343d');
  }
  neon(c,'SOUTH VALE',-7,-107,148,23,'#c4c6a9');
  for(let i=0;i<3;i++)box(c,-25,-47+i*7,87,5,i===2?'#9b6648':'#764934');
  for(const x of [-20,51])box(c,x,-27,6,22,'#30353a');
  box(c,-30,-29,98,8,'#372727');
  box(c,-29,-29,96,3,'#ce835a');
  box(c,-68,-83,37,55,'#25272a');
  box(c,-66,-81,33,51,'#c7c2a8');
  line(c,[[-63,-72],[-54,-72],[-54,-58],[-45,-52],[-45,-40]],3,rust);
  for(let n=0;n<3;n++)box(c,-48,-77+n*5,12,2,fogInk);
  box(c,-r+5,-119,6,116,'#3a3434');
  oval(c,-r+8,-120,19,19,'#412f32');
  oval(c,-r+8,-121,17,17,'#ac392b');
  label(c,'07',-r+8,-119,20,25,'#f6dfb4');
  weather(c,w-10,116,43);
  streetLight(c,r-6,0,-1);
}
function facade(c,id,w) {
  const r=w/2, tall=id==='inn' || id==='rooms' || id==='clinic';
  const rise=tall ? 178:99;
  volume(c,w,rise,id==='clinic'?'#77766d':'#76574a','#626764','#382f32','#c39e7a');
  masonry(c,w,rise,44);
  vent(c,-r+32,-rise-12,45,'#75716a');
  if(tall){
    box(c,r-50,-rise-61,25,48,'#553c36');
    box(c,r-53,-rise-62,33,5,'#8e8879');
    for(let x=-r+21;x<r-42;x+=53)oldPane(c,x,-149,32,41,x>0&&x<70,x<0);
    box(c,-r,-93,w,13,'#3c3131');
    box(c,-r,-91,w,3,'#b09070');
    box(c,-r+2,-117,w-4,4,'#292a2b');
    for(let x=-r+4;x<r;x+=11)box(c,x,-115,3,25,'#393739');
  }
  for(let x=-r+15;x<r-36;x+=52)oldPane(c,x,-65,30,37,x>42,true);
  box(c,-25,-75,50,73,'#312c29');
  box(c,-21,-70,42,68,'#684c3d');
  oldPane(c,-15,-64,30,34,false,false);
  timber(c,-25,-23,54,-8);
  weather(c,w,rise,97);
  if(id==='inn'){
    const u=-r+24;
    for(const dy of [-181,-92])box(c,u-44,dy,58,5,fogInk);
    c.save();c.translate(u-28,-124);c.rotate(-.07);
    box(c,-21,-75,42,148,'#2f3330');
    box(c,-18,-72,36,142,'#a7362e');
    box(c,-15,-69,30,136,'#392d33');
    for(let i=0;i<5;i++){
      label(c,'MOTEL'[i],0,-53+26*i,26,21,i===2?'#804039':'#ffb16e');
      if(i!==2)glow(c,0,-53+26*i,28,'#ff592953');
    }
    c.restore();
    neon(c,'VACANCY',42,-95,105,22,'#d56445');
    streetLight(c,r-12,-3,-1,false);
  } else {
    neon(c,id==='clinic'?'CLINIC':id==='rooms'?'WOOD SIDE':'BUS DEPOT',0,-84,Math.min(w-15,146),24,'#c0be98');
  }
}
function vehicle(c,id,w) {
  const r=w/2, bus=id==='coach', taxi=id==='taxi', h=bus?91:48;
  const dark=taxi?black:'#272c31',main=bus?'#a16c40':taxi?'#97814d':'#8c5443';
  for(const s of [-1,1]){
    const x=s*(r-28);
    oval(c,x,-10,16,14,dark);
    oval(c,x,-10,9,8,'#666764');
    oval(c,x,-10,5,4,dark);
  }
  box(c,-r,-h+23,w,h-37,dark);
  box(c,-r+2,-h+25,w-5,h-45,main);
  box(c,-r,-28,w,4,'#ccb984');
  if(bus) {
    box(c,-r,-h,w,h-53,'#363d40');
    box(c,-r+3,-h+1,w-5,8,'#beb598');
    for(let i=0;i<9;i++){
      const x=-r+7+27*i;
      box(c,x,-h+12,23,29,'#536c73');
      box(c,x,-h+14,21,6,'#92a59e');
      box(c,x+3,-h+24,16,4,fogInk);
      poly(c,[[x,-h+30],[x+12,-h+12],[x+21,-h+12],[x+1,-h+38]],'#bdd3c843');
    }
    poly(c,[[-r,-h],[-r+17,-h-24],[r-13,-h-24],[r,-h]],'#95968c');
    for(const x of [-92,-39,45])box(c,x,-h-17,37,13,'#4e5e5c');
    box(c,r-67,-h+10,35,67,dark);
    for(const x of [r-65,r-48])box(c,x,-h+13,13,59,'#51676d');
    label(c,'SOUTH VALE TRANSIT',-28,-40,15,141,'#302f30');
    for(let i=0;i<4;i++){
      const x=-r+7+i*47;
      box(c,x,-16,33,3,'#40352a');
      box(c,x,-19,33,2,'#cec0a2');
    }
    for(let i=0;i<8;i++){
      const x=-r+20+i*27;
      line(c,[[x,-75],[x-3,-66],[x+5,-58],[x+2,-54]],1.5,'#c7c7b9aa');
    }
    for(const x of [-84,-69,-7,117])box(c,x,-89,4,29+(x+100)%17,'#743e2d8d');
    box(c,r-16,-100,4,76,'#302c2c');
    line(c,[[r-13,-85],[r+10,-80],[r+10,-69]],3,black);
    box(c,r+5,-73,12,17,'#182328');
    box(c,r+8,-71,7,10,'#7f9894');
    weather(c,w,h,157);
  } else {
    poly(c,[[-r+17,-23],[-r+43,-h-17],[r-35,-h-17],[r-16,-23]],dark);
    poly(c,[[-r+24,-27],[-r+44,-h-12],[r-36,-h-12],[r-22,-27]],taxi?sea:'#4d6265');
    box(c,-r+40,-h-19,w-72,12,main);
    box(c,3,-h-8,4,29,dark);
    box(c,-r+10,-29,w-21,6,main);
    box(c,-r+5,-30,29,4,'#a79272');
    box(c,r-24,-30,20,5,'#a79272');
    box(c,-9,-24,14,2,'#eaeece');
    box(c,0,-29,2,14,'#654738');
    box(c,r+1,-25,4,7,'#90968c');
    for(let n=0;n<3;n++)box(c,-r+10+n*4,-30,2,5,black);
    if(taxi)for(let k=-4;k<=4;k++)box(c,k*6,-21+(k%2?3:0),6,4,black);
    if(!taxi) {
      poly(c,[[-r,-36],[-r+28,-33],[-r+33,-29],[-r+4,-28]],rust);
      box(c,-r+5,-35,31,2,'#b79465');
      weather(c,w,50,612);
    }
    if(taxi)neon(c,'CAB',2,-h-23,35,13,mint);
    else line(c,[[-24,-52],[-15,-47],[-23,-42],[-14,-39],[-17,-29]],2,'#a5a89a');
  }
  box(c,r-12,-31,11,8,cream);
  box(c,-r,-29,8,7,'#df4425');
  glow(c,r-4,-23,38,'#fddc785c');
}
function conifer(c,x,y,height,rnd) {
  box(c,x-4,y-height,8,height,'#332f2c');
  const spread=height*.24;
  for(let j=9;j>=1;j--) {
    const v=y-height+height*j*.082;
    const r=spread*(j+1)/10;
    for(const sign of [-1,1]){
      const u=x+sign*r;
      poly(c,[[x-sign*2,v-height*.16],[u,v+4],[x+sign*r*.7,v],[u,v+12],
        [x+sign*r*.4,v+4],[x-sign*2,v+6]],sign<0?'#364644':'#243638');
      for(let k=0;k<8;k++)box(c,x+sign*r*rnd(),v-6+rnd()*14,rnd()*7+1,3,k%3?'#1f333384':'#88988f4a');
    }
  }
}
function woods(c,w,h) {
  const rnd=sequence(w);
  box(c,-w/2,-h,w,h,'#343c39');
  for(let i=0;i<10;i++){
    const x=(i%5+.5)*w/5-w/2;
    conifer(c,x,i<5?-h*.7:-4-rnd()*14,83+rnd()*74,rnd);
  }
  for(let x=-w/2+6;x<w/2-4;x+=28)box(c,x,-49,5,49,'#433934');
  for(const y of [-43,-24])box(c,-w/2,y,w,5,'#695342');
}
function fault(c,w,h) {
  const r=w/2,rnd=sequence(h);
  box(c,-r,-h,w,h,'#121d24');
  for(let i=0;i<42;i++){
    const x=-r+i*w/42,dy=rnd()*h*.26;
    box(c,x,-h,w/42+1,dy+13,'#253037');
    box(c,x,-h,w/42+1,dy,'#424342');
    box(c,x,-h,5,dy*.54,'#806250');
    box(c,x,-h,9,4,'#87877b');
    box(c,x,-rnd()*11-5,9,8,'#4c5250');
  }
  for(let i=0;i<15;i++){
    const x=-r+rnd()*w*.94;
    line(c,[[x,-h],[x+9,-h+18],[x-11,-h+49]],2,'#754530');
  }
  for(const sign of [-1,1]){
    for(let i=0;i<4;i++){
      const x=sign*(r-12-i*18);
      const points=[[x,-2],[x+sign*3,-54+i*4]];
      line(c,points,5,'#2c2826');
      line(c,points,2,'#a77b54');
    }
    line(c,[[sign*(r-6),-50],[sign*(r-78),-33]],7,rust);
  }
  glow(c,0,-h/2,r*.76,'#06091288');
}

// Oblique office glass. Fluorescent ceilings align across panes while
// individual blinds are drawn or raised. Repeated handsets line the lobby.
function glass(c,x,y,w,h,panes,levels,seed) {
  const cw=w/panes, ch=h/levels, rnd=sequence(seed);
  box(c,x-3,y-3,w+6,h+6,black);
  for(let i=0;i<levels;i++)for(let j=0;j<panes;j++){
    const u=x+j*cw,v=y+i*ch;
    const light=rnd(), open=light>.85;
    box(c,u,v,cw-2,ch-4,open?'#73b998':light>.46?'#285449':'#193d36');
    box(c,u,v+2,cw-2,ch*.35,open?'#aadfbd':'#3e6e5f');
    box(c,u+3,v+4,cw-8,2,open?mint:'#72a08a');
    if(open){
      box(c,u+2,v+ch*.62,cw-8,ch*.2,'#345249');
      box(c,u+cw*.6,v+ch*.38,5,ch*.5,'#193d36');
    } else if(light>.38) {
      for(let q=6;q<ch*.6;q+=4)box(c,u,v+q,cw-3,1,'#0e201f98');
    }
    box(c,u-1,v+ch-4,cw,1,'#4e8a70');
  }
  for(let u=x+6;u<x+w-h*.33-25;u+=93) {
    poly(c,[[u,y+h-5],[u+h*.33,y+2],[u+18+h*.33,y+2],[u+18,y+h-5]],'#b2ffce20');
    line(c,[[u+27,y+h-5],[u+h*.33+27,y+2]],2,'#baeff11a');
  }
}
function pillar(c,x,bottom,height,width) {
  box(c,x-width/2-2,bottom-height,width+4,height,black);
  box(c,x-width/2,bottom-height,width,height-3,'#31524b');
  box(c,x-width/2,bottom-height,width*.57,height-5,'#5e8472');
  box(c,x-width/2,bottom-height,2,height-5,'#a8c9aa');
  for(const y of [bottom-14,bottom-height+3]){
    box(c,x-width/2-3,y,width+6,10,black);
    box(c,x-width/2-1,y,width+2,5,'#658974');
    box(c,x-width/2-1,y,width+1,2,jade);
  }
}
function clock(c,x,y,r) {
  for(const [delta,tint] of [[3,black],[0,'#8cbca0'],[-3,'#36534a'],[-6,'#cfdfad']]) {
    oval(c,x,y,r+delta,r+delta,tint);
  }
  for(let k=0;k<12;k++) {
    const t=k*full/12;
    line(c,[[x+Math.sin(t)*(r-8),y+Math.cos(t)*(r-8)],
      [x+Math.sin(t)*(r-12),y+Math.cos(t)*(r-12)]],2,black);
  }
  line(c,[[x-8,y+7],[x,y],[x+2,y-r+8]],3,black);
  oval(c,x,y,3,3,'#c7362b');
}
function telephone(c,x,y,lit) {
  // The cradle, coiled cord and rotary are visible through each bay.
  const tint=lit ? mint:'#8aa08e';
  box(c,x-12,y-26,24,46,black);
  box(c,x-9,y-22,18,40,lit?'#326650':'#374843');
  box(c,x-7,y-20,14,7,tint);
  box(c,x-4,y-18,8,2,black);
  oval(c,x,y-2,7,7,tint);
  oval(c,x,y-2,4,4,black);
  for(let k=0;k<5;k++)box(c,x-7+k*3,y+10,1,4,tint);
  line(c,[[x-13,y+8],[x-11,y+21],[x-4,y+27],[x+2,y+22],[x+3,y+17]],2,black);
  const handset=[[x-10,y-17],[x-15,y-16],[x-16,y-10],[x-16,y+5],[x-10,y+8]];
  line(c,handset,7,black);
  line(c,handset,3,lit?'#90ffc2':'#648375');
}
function phones(c,w) {
  volume(c,w,121,'#234139','#498876','#182d2d','#b2ffd0');
  box(c,-w/2,-123,w,21,black);
  for(let j=0;j<4;j++) {
    const x=(j-1.5)*40;
    const lit=j===1;
    box(c,x-18,-98,37,93,lit?'#7fc095':'#527c66');
    box(c,x-16,-96,33,90,'#24453c');
    box(c,x-16,-90,33,68,lit?'#6da581':'#375947');
    box(c,x-16,-86,32,3,'#c5fcbc');
    box(c,x-17,-30,35,3,'#122c29');
    box(c,x-18,-11,37,4,'#7ba38a');
    box(c,x-17,-119,35,15,lit?'#bcffc9':'#64957d');
    label(c,'TEL',x,-110,13,31,black);
    telephone(c,x,-57,lit);
    poly(c,[[x-14,-61],[x+6,-94],[x+14,-94],[x-14,-47]],'#e4ffeb23');
    if(lit)glow(c,x,-54,58,'#6af99453');
  }
  box(c,-w/2,-4,w,3,jade);
  box(c,-w/2,-126,w,3,'#1affae');
  box(c,-w/2,-132,w+1,2,'#78bb9d');
  for (const x of [-55,57])box(c,x-2,-176,4,34,black);
  line(c,[[-57,-168],[26,-163],[58,-169]],2,black);
}
function tower(c,id,w) {
  const r=w/2;
  const levels=id==='tower'||id==='stock'?5:id==='atrium'||id==='lofts'?4:3;
  const height=levels*33+37;
  const shades=id==='bureau'||id==='stock';
  volume(c,w,height,shades?'#3e6057':'#224038','#34564e','#0f2323','#709981');
  vent(c,-r+18,-height-12,44,sea);
  vent(c,-r+64,-height-12,32,sea);
  glass(c,-r+8,-height+14,w-16,height-44,Math.max(4,floor(w/19)),levels,w);
  for(let x=-r+7;x<r-2;x+=Math.max(26,(w-14)/6)) {
    box(c,x-3,-height,6,height-6,black);
    box(c,x-2,-height,2,height-9,'#73a68e');
  }
  box(c,-r+2,-30,w-4,25,'#142d29');
  for(let i=-1;i<=1;i++) {
    box(c,i*18-7,-27,14,24,'#609481');
    box(c,i*18-7,-16,14,2,'#274c42');
  }
  if(shades){
    for(let i=0;i<5;i++){
      const left=-r+8, top=-42-i*33;
      box(c,left,top,71,6,black);
      for(let x=left;x<left+70;x+=8)box(c,x,top-12,2,13,black);
      box(c,left,top-12,71,2,'#71a788');
      if(i)line(c,[[left+6,top],[left+54,top+34]],5,black);
    }
  } else {
    box(c,r-22,-height-46,3,43,'#303a3c');
    box(c,r-26,-height-49,9,5,'#ca4e38');
    neon(c,id==='vault'?'TRUST':id==='grid'?'NODE 03':'OFFICE',0,-44,Math.min(w-32,109),18,jade);
  }
}
function central(c,w) {
  const r=w/2;
  // Three set-backs frame a narrow tower. Its illuminated central spine
  // is also visible from the street behind the concourse.
  volume(c,146,265,'#446657','#375e53','#0f2221',jade);
  for(const x of [-59,-42,0,42,59]){
    const top=-283-(59-Math.abs(x))*.66;
    box(c,x-5,top,10,124,black);
    box(c,x-3,top,5,111,'#5b8c71');
    box(c,x-3,top,2,107,jade);
    if(!x)box(c,x-3,top,6,4,mint);
  }
  volume(c,254,216,'#24443f','#4e7361','#0d2724','#99c3a0');
  glass(c,-114,-207,228,67,13,2,424);
  for(const x of [-112,-73,-35,35,73,112])pillar(c,x,-148,78,10);
  volume(c,w,158,'#27463c','#4f766b','#0e2522','#8ecfa7');
  for(const sign of [-1,1]){
    const x=sign*115;
    glass(c,x-49,-146,98,123,5,3,201);
    for(let n=-1;n<=1;n++){
      box(c,x+n*29-10,-85,20,50,'#091f22a9');
      box(c,x+n*29-7,-80,15,6,'#bcffbf80');
      box(c,x+n*29-6,-67,13,20,'#79c99481');
    }
    pillar(c,sign*(r-8),0,166,12);
    pillar(c,sign*60,-1,159,14);
    box(c,x-46,-108,96,7,black);
    box(c,x-46,-107,96,2,jade);
    for(const dy of [-114,-26])box(c,x-42,dy,83,2,'#85ffc4');
  }
  box(c,-50,-192,100,188,black);
  box(c,-44,-190,88,103,'#245340');
  for(let j=-4;j<=4;j++){
    const y=-234+Math.abs(j)*8;
    box(c,j*9-3,y,6,95,'#0a2423');
    box(c,j*9-3,y,2,90,jade);
  }
  clock(c,0,-160,33);
  for(let i=-1;i<=1;i++){
    box(c,i*30-13,-74,26,64,'#94ceb0');
    box(c,i*30-10,-71,20,59,'#295846');
    box(c,i*30-10,-68,19,23,'#72b48d');
    box(c,i*30-7,-42,2,13,mint);
    box(c,i*30-11,-19,21,5,'#122d26');
  }
  for(let j=0;j<4;j++){
    box(c,-52-j*3,-15+j*4,104+j*6,5,'#112820');
    box(c,-52-j*3,-15+j*4,104+j*6,2,'#87a48f');
  }
  for (const dy of [-117,-81])box(c,-87,dy,174,6,jade);
  neon(c,'EXCHANGE',0,-96,167,32,'#acffd4');
  glow(c,0,-96,106,'#1dd58042');
}
function subway(c,w) {
  const r=w/2;
  box(c,-r,-118,w,118,black);
  for(let n=0;n<11;n++){
    box(c,-r+12,-72+6*n,w-24,4,n<6?'#182f29':'#5e8171');
    box(c,-r+12,-70+6*n,w-24,1,n<6?'#2a5242':'#a0b29c');
  }
  for(const x of [-r+6,r-6]) {
    pillar(c,x,0,123,11);
    oval(c,x,-128,11,11,black);
    oval(c,x,-128,8,8,mint);
    glow(c,x,-125,32,'#4eff8c70');
    box(c,x-6,-99,12,100,sea);
    for(let i=0;i<7;i++)box(c,x-5,-86+i*12,9,4,'#adc7a8');
  }
  neon(c,'SUBWAY',0,-109,w-27,24,jade);
}
function terminal(c,id,w) {
  const r=w/2;
  if(id==='garage'){
    volume(c,w,100,'#28443b','#496b61','#112621','#7ab497');
    for(let k=-1;k<=1;k++){
      const x=k*81;
      box(c,x-34,-68,68,65,black);
      for(let j=0;j<10;j++)box(c,x-31,-65+6*j,62,5,'#57695e');
      box(c,x-27,-64,55,2,mint);
      label(c,'0'+(k+2),x,-39,22,32,'#122f26');
    }
    neon(c,'PARK • 24H',0,-88,143,19,jade);
  } else {
    volume(c,w,100,'#34504b','#2d5349','#17302c','#72b787');
    if(id==='line'){
      telephone(c,0,-47,true);
      neon(c,'555',0,-92,w-9,24,jade);
    } else {
      for(let i=0;i<4;i++){
        box(c,-r+7,-83+i*20,w-14,18,black);
        label(c,['01.110','11.010','10.001','00.100'][i],0,-74+i*20,15,w-20,i===2?'#e98472':'#8feac0');
      }
    }
  }
}

function crossing(c,b,fog) {
  const r=b.w/2;
  if(b.id!=='pass') {
    if(fog) {
      volume(c,b.w,73,'#52423d','#7e7160','#2a282c','#bc9770');
      masonry(c,b.w,73,52);
      const n=b.id==='fence'?-1:1;
      box(c,n*24-4,-136,8,112,'#292d31');
      for(const s of [-1,1])line(c,[[n*24-s*23,-135],[n*24+s*23,-103]],6,'#eee0bc');
      for(const x of [-15,15]){
        oval(c,x,-79,14,14,'#291f21');
        oval(c,x,-79,9,9,'#963422');
      }
    } else {
      volume(c,b.w,93,'#245441','#437c5f','#102821',mint);
      for (let n=-2;n<=2;n++)box(c,n*13-4,-84,8,64,n===0?mint:sea);
      neon(c,b.id==='scanner'?'IN':'OUT',0,-44,58,21,jade);
    }
    return;
  }
  if(!b.opened){
    if(fog) {
      box(c,-r,-72,b.w,69,'#29282d70');
      for(let i=-r+5;i<r;i+=9) {
        box(c,i,-70,3,64,'#683c2d');
        box(c,i,-70,1,64,'#d39265');
      }
      for(const y of [-73,-20])box(c,-r,y,b.w,7,'#3b2a25');
      for(let n=-1;n<=1;n+=2)line(c,[[n*r,-15],[0,-68]],7,rust);
      box(c,-42,-58,84,20,'#aa412a');
      label(c,'CLOSED',0,-47,16,75,cream);
    } else {
      box(c,-r,-68,b.w,64,'#c9404c42');
      for(let k=0;k<5;k++)box(c,-r,-64+k*13,b.w,3,'#f77f6b');
      neon(c,'OFFLINE',0,-42,103,23,'#ff8368');
    }
  }
  for(const x of [-r+6,r-6]){
    pillar(c,x,0,88,11);
    if(!fog) {
      // The card readers face the path. Light the two data tracks once
      // the five red beams have dropped, keeping the lane itself clear.
      box(c,x-11,-75,22,47,sea);
      box(c,x-9,-73,18,43,black);
      box(c,x-7,-69,14,4,b.opened?mint:'#ff7252');
      if(b.opened) {
        const digits=x<0 ? [1,3,2,1,2,3] : [2,1,2,3,1,1];
        digits.forEach((value,i)=>{
          if(value&1)box(c,x-6,-60+5*i,4,3,jade);
          if(value&2)box(c,x+2,-60+5*i,4,3,mint);
        });
        line(c,[[x-7,-22],[x,-14],[x+7,-22]],4,mint);
      }
    }
    box(c,x-7,-92,14,12,b.opened?mint:'#ff7252');
    glow(c,x,-89,38,b.opened?'#68ff9389':'#ff3e37a3');
  }
}

const tallPines=new Set(['wood','woods','pines','cedars']);
const roadblocks=new Set(['abutment','scanner','switch','fence','pass']);
const fadedHeights={
  diner:206,shelter:155,inn:245,clinic:245,rooms:245,depot:139,ravine:124,sink:117,
  coach:120,wreck:78,pass:96,scanner:124,switch:124,abutment:143,fence:143,
  central:327,booths:180,echo:180,subway:148,taxi:83,garage:128,ticker:128,line:128,
  tower:256,stock:256,atrium:224,lofts:224,grid:190,vault:190,bureau:190
};
function paintStructure(c,b,fog) {
  const {id,w,h}=b;
  if(roadblocks.has(id))crossing(c,b,fog);
  else if(['taxi','coach','wreck'].includes(id))vehicle(c,id,w);
  else if(fog) {
    if(id==='diner'){
      diner(c,w);
      // The second set of wires sags below the roof and disappears in fog.
      for(const s of [-1,1]){
        const x=s*(w/2-9);
        box(c,x-4,-193,8,186,'#46382e');
        box(c,x-3,-191,3,181,'#987150');
        for(const py of [-181,-161]){
          box(c,x-19,py,38,5,'#373130');
          for(const j of [-15,-8,8,15])box(c,x+j-1,py-5,3,6,'#182125');
          line(c,[[x+13*s,py-5],[x+30*s,py+4],[x+51*s,py+9]],2,'#24292a');
        }
      }
    }
    else if(id==='shelter')shelter(c,w);
    else if(id==='ravine'||id==='sink')fault(c,w,h);
    else if(tallPines.has(id))woods(c,w,h);
    else facade(c,id,w);
  } else {
    if(id==='central')central(c,w);
    else if(id==='booths'||id==='echo'){
      phones(c,w);
      if(id==='echo'){
        // Keep the four appliances and blinking second lamp in order.
        // Two offset outlines echo the roof, with broken trails on the glass.
        for(const shift of [0,10]){
          const x=shift-66,y=-148-shift;
          line(c,[[x-13,y+11],[x,y],[x+121,y],[x+139,y+11]],4,shift?'#77ffc7':'#4bc799');
          for(let i=0;i<4;i++)box(c,x+8+i*31,y+4,18,4,shift?'#bcffc9':'#44b580');
        }
        for(const x of [-80,-40,0,40,80]){
          for(let i=0;i<4;i++)box(c,x-3+(i%2)*4,-98+i*21,5,14-i,'#9bffbf');
        }
        for(const x of [-60,-20,20,60]){
          line(c,[[x-15,-16],[x+1,-28],[x+13,-28]],3,'#88ffc5');
        }
      }
    }
    else if(id==='subway')subway(c,w);
    else if(['garage','line','ticker'].includes(id))terminal(c,id,w);
    else tower(c,id,w);
  }
}

// Keep a single set of sprites for the active district. Saving a mission can
// rebuild the layout objects, but only the gate needs to change its artwork.
const facades=new WeakMap();
function stamp(c,b,height,fog) {
  const doc=c.canvas?.ownerDocument;
  if(!doc)return paintStructure(c,b,fog);
  let page=facades.get(c);
  if(!page||page.fog!==fog) {
    page={fog,items:new Map()};
    facades.set(c,page);
  }
  let asset=page.items.get(b.id);
  if(!asset||asset.open!==b.opened||asset.w!==b.w||asset.h!==b.h) {
    const image=doc.createElement('canvas');
    image.width=Math.ceil(b.w)+100;
    image.height=height+42;
    const brush=image.getContext('2d');
    if(!brush)return paintStructure(c,b,fog);
    brush.translate(floor(image.width/2),height+10);
    paintStructure(brush,b,fog);
    asset={image,open:b.opened,w:b.w,h:b.h};
    page.items.set(b.id,asset);
  }
  c.drawImage(asset.image,-floor(asset.image.width/2),-height-10);
}

function haze(c,x,y,width,height,opacity) {
  c.save();
  c.translate(x,y);
  c.scale(width/100,height/100);
  glow(c,0,0,100,'#d7e5df'+opacity);
  c.restore();
}
const cipher='01H7V1A901E35Z0CA0';
const glyphs=new WeakMap();
function glyphAtlas(c) {
  const doc=c.canvas?.ownerDocument;
  if(!doc)return null;
  let image=glyphs.get(c);
  if(!image){
    image=doc.createElement('canvas');
    image.width=cipher.length*12;
    image.height=100;
    const brush=image.getContext('2d');
    if(!brush)return null;
    brush.font='bold 12px monospace';
    brush.textAlign='center';
    for(let n=0;n<cipher.length;n++)stream(brush,n*12+6,96,0,n);
    glyphs.set(c,image);
  }
  return image;
}
function stream(c,x,y,t,n) {
  const phase=t*.85+n;
  const drop=floor(phase);
  for(let i=0;i<8;i++){
    const color=i===0?'#d1ffdbce':i<3?'#5cef9c95':'#4ae48c4e';
    c.fillStyle=color;
    c.fillText(cipher[(drop+i*3)%cipher.length],x,Math.round(y-12*i),10);
  }
}

function paintProp(c,d,b,time=0,{player,reducedMotion=false}={}) {
  const {id,x,y,w,h}=b;
  const fog=d.universe===fogTown;
  const height=tallPines.has(id)?Math.ceil(.7*h+176):fadedHeights[id]||h+43;
  const t=reducedMotion?0:time, r=w/2;
  c.save();
  c.translate(x,y+FOOT+h/2);
  if(!b.opened){
    const shift=fog ? 15:27;
    poly(c,[[-r,-h],[r,-h],[r+shift,-h+23],[r+shift,16],[-r+shift,16],[-r,0]],'#00101660');
    box(c,-r,-h,w,h+4,'#0a161c71');
  }
  if(player&&player.y<y){
    const gap=Math.max(0,Math.abs(player.x-x)-r-4,y+h/2-height-player.y);
    c.globalAlpha*=.32+.68*Math.min(1,gap/22);
  }
  stamp(c,b,height,fog);
  if(fog){
    if(id==='diner'){
      const flicker=Math.cos(t*2.7)>.82 && Math.sin(t*23)>.34;
      if(flicker)box(c,-121,-76,57,15,'#201e20cd');
      else glow(c,-92,-68,55,'#ff43245a');
    }
    if(id==='abutment'||id==='fence')glow(c,Math.sin(t*4)>0?-15:15,-79,21,'#ff4228c8');
    if(id!=='pass')haze(c,Math.sin(x+t*.23)*r*.35,-15,r*1.66,59,'72');
  } else if(id==='booths'||id==='echo') {
    const light=6+3*Math.sin(t*3);
    oval(c,-20,-110,light+17,light+7,'#c1ffbd33');
    glow(c,-20,-91,29+light,'#79ffad81');
  } else if(id==='central'){
    c.font='bold 11px monospace';
    c.textAlign='center';
    for(let i=0;i<4;i++)stream(c,[-143,-86,88,143][i],-30-((40*i+t*22)%47),t,5*i);
  }
  c.restore();
}

function paintAir(c,d,l,time=0,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time;
  const {worldW:w,worldH:h}=d;
  c.save();
  if(d.universe===fogTown) {
    box(c,0,0,w,h,'#cddad82d');
    // Wind rolls in from the lake in low banks with a slower upper layer.
    for(let j=0;j<20;j++){
      const side=j%2?1:-1;
      const x=(j*599+(side>0?14:23)*t)%(w+720)-360;
      const y=(j*313+71)%h+Math.sin(j+t*.15)*28;
      haze(c,side>0?x:w-x,y,480,112,j%3?'70':'a7');
    }
    for(let i=0;i<330;i++){
      const x=(d.worldW+i*307.1+Math.cos(i+t*.5)*22+t*6)%w;
      const y=(i*i*11.41+t*(18+i%11))%h;
      box(c,x,y,2+i%4,2,i%5?'#f5fff0ae':'#43494956');
    }
  } else {
    c.font='bold 12px monospace';
    c.textAlign='center';
    c.globalAlpha*=.67;
    const atlas=glyphAtlas(c);
    for(let i=0;i<109;i++){
      const x=(59+i*431)%w,y=(i*751+t*(58+11*(i%4)))%(h+141);
      if(atlas) {
        const shift=(floor(t*.85)+i)%cipher.length;
        c.drawImage(atlas,shift*12,0,12,100,x-6,Math.round(y)-96,12,100);
      } else stream(c,x,y,t,i);
    }
    c.beginPath();
    for(let i=0;i<385;i++){
      const x=(i*137.63)%w,y=(i*857.34+t*564)%h;
      c.moveTo(x,y);c.lineTo(x-3,y+13);
    }
    c.strokeStyle='#c9ffd441';c.lineWidth=1.5;c.stroke();
  }
  c.restore();
}

const valeSprites={
  diner:'Restaurant de South Vale. Façade en tôle nervurée et chrome piqué, tasse ébréchée sur le toit, tube rouge intermittent, banquettes derrière une vitre condamnée, halo ambre sur le bitume.',
  inn:'Motel à coursive. Deux étages de brique, barreaux rouillés, fenêtres barrées de planches, lettres verticales décalées dont une éteinte. Lampadaire aveugle au coin.',
  shelter:'Abribus 07. Trois baies de verre dépoli sous un toit de zinc, plan de la ligne effacé, banc de bois déchaussé, poteau rouge et cône de lumière sale.',
  coach:'Car abandonné. Caisse ocre et toit poussiéreux, fenêtres opaques, soufflet vitré de la porte, roues enfoncées et phare encore allumé.',
  sink:'Affaissement de chaussée. Dalles disjointes au-dessus d’une faille sombre, ferraille pendante, deux bouts de barrière rouillée perdus dans la brume.',
  pass:'Passage du fret. Fermé, grille rongée, traverses et plaque CLOSED rouge entre deux témoins. Ouvert, le tablier disparaît et deux lampes vert pâle marquent les montants.'
};
const exchangeSprites={
  central:'Central téléphonique. Masse Art déco en trois retraits, verrières miroir, reflets des cabines, nervures de bronze vert, horloge ivoire et trois portes éclairées en contrebas.',
  booths:'Cabines de la ligne. Quatre coffres de verre vert, enseigne TEL, combinés noirs suspendus, cadrans lumineux et cordons bouclés derrière le verre.',
  echo:'Cabines du déjà-vu. Répéter exactement l’ordre des quatre cabines de la ligne, y compris le voyant pulsé du deuxième appareil. Doubler le trait du toit en décalage et zébrer les montants de tirets menthe.',
  subway:'Entrée du métro. Escalier plongeant en perspective noire, globes de verre opalin sur deux fûts et enseigne vert menthe.',
  stock:'Immeuble de la Bourse. Grille étroite de bureaux au néon, stores à différentes hauteurs et échelles de secours en zigzag sur cinq étages.',
  pass:'Contrôle de transfert. Fermé, cinq lignes rouges horizontales et le mot OFFLINE. Ouvert, couloir libre entre deux lecteurs vert sombre. Deux pistes de données menthe descendent du témoin au chevron de chaque lecteur.'
};
const painter={ground:paintGround,prop:paintProp,air:paintAir};
export default {
  [fogTown]:{
    ...painter,plan:valePlan,sprites:valeSprites,
    brief:'La ligne 07 quitte la clinique, remonte entre les pins pour éviter une route effondrée et se divise autour du dépôt. Au sud, le car et la seconde faille encadrent la descente au quai. Au milieu, l’abribus, le restaurant et le motel émergent de la brume face au lac.'
  },
  [glassCity]:{
    ...painter,plan:exchangePlan,sprites:exchangeSprites,
    brief:'Les cinq accès desservent une ville à angles droits. Deux voies entourent la salle des serveurs avant de déboucher devant le central à gradins. Deux rangées identiques de cabines se répondent dans le verre. Un escalier de métro et une passe étroite à l’ouest mènent au quai.'
  }
};
