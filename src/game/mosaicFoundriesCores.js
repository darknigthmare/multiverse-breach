// The Coppermarket is suspended above the furnace district. The port votes
// between two moorings at night. Florence lies on three sunlit roof terraces.
// The moving parts never displace a character or alter a saved position.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const copper='The Aether Crown', sea='The Crownless Sea', city="Assassin's Creed";
const course=(name,...pins)=>run(...STREET_ROUTES[name].slice(3),...pins);

function marketPlan() {
  const catwalk=[[180,245],[346,245],[478,113],[642,113],[756,227],[931,227],
    [1055,103],[1284,103],[1388,207],[1388,291],[1580,291],[1626,245],[1740,245]];
  return {
    landmarks:[
      block('gondola','turbine',446,440,217,164),
      block('boilers','stacks',851,446,302,141),
      block('exchange','kiosk',1176,413,197,196),
      block('sling','turbine',182,436,98,165),
      block('vent','turbine',648,261,75,92),
      block('cap','stacks',875,98,136,90),
      block('sky','plinth',1167,223,227,88),
      block('lift','turbine',1414,443,104,144),
      block('pass','gate',1520,443,102,44),
      block('engine','turbine',1633,459,110,176),
      block('clouds','plinth',194,687,150,149),
      block('furnace','plinth',571,919,326,95),
      block('depths','plinth',1330,916,536,98),
      block('breather','kiosk',1656,657,85,87),
      block('mill','turbine',243,908,118,92)
    ],
    paths:[
      path('ascent',60,...catwalk),
      path('strut',63,[180,245],[79,346],[79,939],[180,1040],[1740,1040],[1740,245]),
      path('declivity',60,[346,245],[281,310],[281,560],[371,650],[371,812]),
      path('exchange-deck',92,[79,574],[1376,574],[1431,629],[1520,629],[1520,812]),
      path('boiler-loop',66,[756,227],[756,297],[680,341],[625,393],[625,574],[625,686],
        [704,765],[928,765],[1038,655],[1038,299],[1113,299],[1388,291]),
      path('observation',47,[625,393],[570,390]),
      path('truss',45,[1331,294],[1331,574]),
      path('toll',60,[1520,291],[1520,629]),
      path('gas',51,[1520,629],[1520,735],[1590,735],[1740,735]),
      path('transporter',89,[79,812],[1740,812]),
      path('cable',89,[820,574],[820,1040]),
      path('weighbridge',50,[371,812],[371,1040]),
      path('south-balcony',44,[710,1040],[710,1010])
    ],
    sites:[site('A',1740,245,'Passerelle des dirigeables','Airship gangway'),site('B',180,1040,'Quai des purges','Bleeder quay')],
    flow:course(copper,catwalk[1],catwalk[3],catwalk[5],catwalk[7],catwalk[10])
  };
}

function portPlan() {
  const tow=[[180,245],[362,245],[477,130],[650,130],[650,297],[929,297],
    [1085,141],[1290,141],[1415,266],[1552,266],[1610,208],[1703,208],[1740,245]];
  return {
    landmarks:[
      block('gulf','plinth',834,152,248,172),
      block('mooring','turbine',571,253,77,92),
      block('brig','stacks',842,443,397,143),
      block('poll','kiosk',1190,401,152,212),
      block('inn','kiosk',484,446,193,128),
      block('harbor','plinth',1441,426,93,144),
      block('watch','stacks',1612,415,107,181),
      block('capstan','turbine',286,450,93,171),
      block('pass','gate',180,450,110,48),
      block('prow','turbine',80,450,76,172),
      block('moor','plinth',222,700,110,115),
      block('trawl','plinth',1651,680,94,189),
      block('barge','stacks',603,915,215,95),
      block('shallows','plinth',1274,921,475,93),
      block('crates','kiosk',1223,65,128,54)
    ],
    paths:[
      path('election',72,...tow),
      path('net',55,[180,245],[180,584],[258,584],[388,714],[492,714],[651,812],[1740,812],[1740,245]),
      path('circumvent',52,[362,245],[362,583],[258,584]),
      path('boardwalk',91,[258,584],[1248,584],[1316,552],[1740,552]),
      path('bowsprit',41,[650,297],[612,335],[612,584]),
      path('stern',53,[929,297],[1083,297],[1083,584]),
      path('masthead',54,[1290,141],[1340,191],[1340,552]),
      path('crane',43,[1552,266],[1518,300],[1518,552]),
      path('plaza',85,[820,584],[820,1040]),
      path('gangway',58,[820,760],[1061,760],[1248,584]),
      path('moorings',52,[180,584],[79,685],[79,939],[180,1040],[1740,1040],[1740,812]),
      path('wet-dock',53,[79,814],[651,812]),
      path('boatworks',50,[388,714],[388,910],[270,910],[270,1040]),
      path('starboard',64,[1460,552],[1460,812]),
      path('keel',42,[1606,812],[1606,1040])
    ],
    sites:[site('A',1740,245,'Haut du môle','Upper breakwater'),site('B',180,1040,'Quai de la réparation','Careening wharf')],
    flow:course(sea,tow[1],tow[3],tow[5],tow[7],tow[9])
  };
}

function rooftopPlan() {
  const bells=[[180,245],[300,125],[495,125],[612,242],[809,242],[862,189],
    [1062,189],[1134,261],[1302,261],[1391,172],[1554,172],[1627,245],[1740,245]];
  return {
    landmarks:[
      block('dome','stacks',823,436,238,148),
      block('belfry','turbine',1055,416,90,170),
      block('loggia','kiosk',504,438,226,137),
      block('guild','stacks',1261,456,198,100),
      block('orchard','planter',285,309,84,139),
      block('apse','stacks',710,116,172,90),
      block('terrace','plinth',1214,115,148,121),
      block('house','kiosk',1585,427,206,173),
      block('well','turbine',230,661,91,97),
      block('doorpost','stacks',554,909,143,122),
      block('pass','gate',684,911,104,37),
      block('column','turbine',761,911,42,112),
      block('palazzo','stacks',1286,915,272,99),
      block('garden','planter',1590,690,89,158),
      block('cistern','plinth',335,936,158,105)
    ],
    paths:[
      path('peal',69,...bells),
      path('buttress',56,[180,245],[134,291],[134,958],[216,1040],[1740,1040],[1740,245]),
      path('south-roofs',77,[180,245],[180,445],[304,569],[1680,569],[1740,629]),
      path('tiles',78,[134,812],[1740,812]),
      path('viola',57,[304,569],[405,670],[405,812]),
      path('bottega',52,[495,125],[495,273],[420,348],[361,348],[361,569]),
      path('loggia',67,[612,242],[664,294],[664,569],[776,681],[820,681]),
      path('rosette',92,[820,569],[820,1040]),
      path('leap',56,[820,748],[950,748],[1134,564],[1134,261]),
      path('clock',55,[1302,261],[1420,379],[1420,569],[1420,763],[1469,812]),
      path('alba',60,[684,812],[684,1040]),
      path('canal',41,[454,812],[454,1040]),
      path('carriage',60,[1506,812],[1506,1040]),
      path('patio',46,[820,748],[620,748],[536,664],[536,569])
    ],
    sites:[site('A',180,245,'Belvédère des villas','Villa terrace'),site('B',1740,1040,'Porte des tisserands','Weavers’ gate')],
    flow:course(city,bells[1],bells[3],bells[6],bells[8],bells[10])
  };
}

const tau=Math.PI*2;
const ink='#141527', bone='#fff0bb', gold='#efaf54', aqua='#7dfbff', ruby='#f8454c';
const round=Math.round;
function noise(seed) {
  let n=seed;
  return () => {
    n=(Math.imul(n,1664525)+1013904223)>>>0;
    return n/4294967296;
  };
}
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(round(x),round(y),round(w),round(h));
}
function shape(c,tint,points,w=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(round(x),round(y));
  if(w) {c.strokeStyle=tint;c.lineWidth=w;c.stroke();}
  else {c.closePath();c.fillStyle=tint;c.fill();}
}
function oval(c,x,y,w,h,fill,edge,t=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
  if(fill) {c.fillStyle=fill;c.fill();}
  if(edge) {c.lineWidth=t;c.strokeStyle=edge;c.stroke();}
}
function shine(c,x,y,r,color) {
  const b=c.createRadialGradient(x,y,0,x,y,r);
  b.addColorStop(0,color);b.addColorStop(1,color.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,b);
}
function metal(c,x,r) {
  const g=c.createLinearGradient(x-r,0,x+r,0);
  for(const [k,col] of [[0,'#2e2430'],[.18,'#c57442'],[.32,'#ffd680'],[.43,'#c46c39'],[.72,'#703232'],[.9,'#432439'],[1,'#277685']])g.addColorStop(k,col);
  return g;
}
function gem(c,x,y,r,color) {
  shape(c,ink,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]]);
  shape(c,color,[[x-r+3,y],[x,y-r+3],[x+r-3,y],[x,y+r-3]]);
  rect(c,x-2,y-2,4,3,bone);
}
function light(c,x,y,color) {
  rect(c,x-6,y-8,12,16,ink);
  rect(c,x-4,y-5,8,11,color);
  rect(c,x-1,y-4,2,7,bone);
  rect(c,x-7,y-8,14,2,gold);
  shine(c,x,y,23,color+'86');
}
function grid(c,x,y,w,h,step,thick,colors,random) {
  for(let k=0;k*thick<h;k++) {
    for(let i=k%2?-step/2:0;i<w;i+=step) {
      const px=x+Math.max(0,i),py=y+k*thick;
      const span=Math.min(step+Math.min(i,0),x+w-px);
      const ht=Math.min(thick,h-k*thick);
      rect(c,px,py,span-1,ht-1,colors[Math.floor(random()*colors.length)]);
      rect(c,px,py,span-1,1,'#fffada39');
      if(span>11 && ht>3)rect(c,px+4,py+ht*.5,random()*span*.53+1,1,'#1d102525');
    }
  }
}

const deckStyles={
  [city]: ['#382833','#985344','#ffe1a2','#f6c886','#c08d66','#bb7258','#7d3e37'],
  [copper]: [ink,'#4e2c32','#f3b565','#263645','#485569','#62392f','#7acece'],
  [sea]: ['#07152b','#341d33','#ab7660','#311e30','#64414a','#5a3842','#bc8561']
};
function decks(c,layout,world) {
  const [base,dark,rim,inner,material,shade,trim]=deckStyles[world];
  const roads=layout.paths;
  c.lineCap=c.lineJoin='round';
  for(const [delta,col] of [[12,base],[9,dark],[6,rim],[2,inner],[-6,material]]) {
    for(const p of roads)shape(c,col,p.points,p.width+delta);
  }
  c.lineCap='butt';
  c.setLineDash(world===city?[2,23]:world===sea?[2,10]:[3,32]);
  for(const p of roads)shape(c,shade+'a7',p.points,p.width-8);
  c.setLineDash([]);
  for(const {points,width} of roads) {
    for(let n=1;n<points.length;n++) {
      const [x,y]=points[n-1],[u,v]=points[n];
      const length=Math.hypot(u-x,v-y);
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      for(const sign of [-1,1]) {
        const rail=sign*(width/2-9);
        if(length>95) {
          rect(c,35,rail,length-70,2,inner);
          rect(c,35,rail+2,length-70,1,trim);
        }
        for(let d=48;d<length-37;d+=63) {
          if(world===sea) {
            rect(c,d-4,rail-4,9,10,base);rect(c,d-4,rail-4,9,7,'#c08c61');
            rect(c,d-1,rail-3,3,4,dark);
          } else if(world===copper) {
            rect(c,d-10,rail-5,20,10,base);rect(c,d-8,rail-4,16,7,rim);
            rect(c,d-5,rail-3,10,6,base);rect(c,d-3,rail-1,6,2,aqua);
          } else gem(c,d,rail,6,inner);
        }
      }
      c.restore();
    }
  }
}
function rose(c,x,y,r,w) {
  const [base,dark,rim,inner,,shade,trim]=deckStyles[w];
  c.save();c.translate(x,y);c.scale(1,.67);
  oval(c,0,0,r,r,inner,base,6);
  for(const i of [1,.90,.72,.47])oval(c,0,0,r*i,r*i,null,rim,i===1?4:2);
  for(let j=0;j<48;j++) {
    if(w===sea && j%6===0) {
      const R=r*(j%12===0?.81:.59);
      shape(c,'#e4b580',[[-r*.105,0],[0,-R],[0,0]]);
      shape(c,shade,[[0,0],[0,-R],[r*.105,0]]);
    } else if(w===copper) {
      if(j%3===0)rect(c,-r*.06,-r*.88,r*.12,r*.205,rim);
      if(j%6===0) {
        rect(c,-r*.058,-r*.72,r*.116,r*.65,shade);
        rect(c,-r*.013,-r*.72,r*.026,r*.65,rim);
        oval(c,0,-r*.58,r*.049,r*.049,trim,base,2);
      }
    } else if(w===city && j%4===0) {
      const arch=[[0,-.87*r],[r*.16,-.58*r],[0,-.14*r],[-r*.16,-.58*r],[0,-.87*r]];
      shape(c,j%8?serpentine:umber,arch);
      shape(c,bone,arch,2);
      oval(c,0,-r*.58,r*.062,r*.062,inner);
    }
    rect(c,-1,-r*.984,3,r*.064,j%3?rim:base);
    c.rotate(tau/48);
  }
  oval(c,0,0,r*.17,r*.17,dark,rim,3);
  gem(c,0,0,r*.15,w===copper?aqua:rim);c.restore();
}

// Show a lower city through breaches in the floor. Every such opening has
// a solid outline in the plan. The hot-air currents are a separate layer.
function skyshaft(c,b,rand) {
  const {w,h}=b;
  c.save();c.translate(b.x-w/2,b.y-h/2);
  rect(c,-4,-4,w+8,h+8,ink);rect(c,-2,-2,w+4,h+4,gold);
  c.beginPath(); c.rect(0,0,w,h); c.clip();
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#344863');g.addColorStop(1,'#e7b580');rect(c,0,0,w,h,g);
  for(let i=0;i<18;i++) {
    const x=rand()*w,y=h*(.19+rand()*.78);
    rect(c,x,y,18,176,'#314055');
    rect(c,x+2,y,2,176,'#b57652');
    rect(c,x+6,y-22,5,23,'#2e3145');
    for(let k=3;k<80;k+=10)rect(c,x+6,y+k,7,3,'#f3bb75');
  }
  for(let i=0;i<30;i++)oval(c,rand()*w,h*(.45+rand()*.64),44,10+rand()*22,'#f3dcaf61');
  for(let i=12;i<w-10;i+=42) {
    rect(c,i,0,15,12,ink);rect(c,i+4,0,6,20,'#733634');
    rect(c,i+5,0,2,16,gold);
  }
  c.restore();
}
function copperGround(c,room,layout) {
  c.save();const rnd=noise(1814);
  rect(c,0,0,room.worldW,room.worldH,ink);
  grid(c,0,0,room.worldW,room.worldH,94,58,['#283243','#2e3746','#2b3146','#353549'],rnd);
  c.translate(0,FOOT);
  for(let i=0;i<32;i++) {
    const x=i*94+31;
    for(const side of [-1,1])rect(c,x+side*24,0,3,room.worldH,'#120b203f');
    for(let y=0;y<1770;y+=58)rect(c,x-9,y+8,5,3,'#bb8d6583');
  }
  for(const b of layout.landmarks) {
    shine(c,b.x,b.y,Math.max(95,b.w),'#0a111de7');
    if(b.kind==='plinth' && !b.id.startsWith('outer-'))skyshaft(c,b,rnd);
  }
  for(const y of [529,698,712,718,721]) {
    const pipe=[[44,y],[501,y],[531,y-30],[1053,y-30],[1083,y],[1730,y]];
    shape(c,ink,pipe,10);shape(c,'#80423a',pipe,7);shape(c,'#f4af62',pipe,2);
  }
  decks(c,layout,copper);
  for(const [x,y,r] of [[820,760,120],[625,393,47],[371,812,54],[1740,245,65],[1740,812,46]])rose(c,x,y,r,copper);
  c.restore();
}

function waterways(c,b,rand) {
  c.save();c.translate(b.x-b.w/2,b.y-b.h/2);
  const w=b.w,h=b.h;
  rect(c,-6,-5,w+12,h+10,'#955b48');rect(c,-4,-3,w+8,h+6,ink);
  c.beginPath();c.rect(0,0,w,h);c.clip();
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#02142d');g.addColorStop(1,'#125179');
  rect(c,0,0,w,h,g);
  for(let i=0;i<w*h/144;i++) {
    const u=rand()*w,v=rand()*h;
    rect(c,u,v,3+rand()*31,1+rand()*3,i%4?'#020a1d5e':'#2ecae47a');
    if(i%5===0)rect(c,u,v-2,12,1,'#b8e4d6aa');
  }
  for(let x=14;x<w-10;x+=67) {
    rect(c,x,0,13,h*.29,'#442736');rect(c,x,0,3,h*.26,'#d08161');
    oval(c,x+6,h*.29,17,5,null,'#8bdbe4aa',1);
  }
  c.restore();
}
function harborGround(c,room,layout) {
  c.save();
  const rnd=noise(1761);
  rect(c,0,0,room.worldW,room.worldH,'#181426');
  grid(c,0,0,room.worldW,room.worldH,99,13,['#323249','#323549','#3d3847','#403442'],rnd);
  c.translate(0,FOOT);
  for(let i=0;i<45;i++) {
    const x=i*68,y=rnd()*1800;
    shine(c,x,y,240,'#0e93fc3b');
  }
  for(let i=0;i<900;i++) {
    const x=rnd()*2880,y=rnd()*1800;
    rect(c,x,y,31*rnd(),3,'#100d2182');
    rect(c,x-5,y-2,21*rnd(),2,'#83adc03a');
  }
  for(const b of layout.landmarks) {
    shine(c,b.x,b.y,Math.max(95,b.w),'#061333d9');
    if(b.kind==='plinth' && !b.id.startsWith('outer-'))waterways(c,b,rnd);
  }
  // The brig is docked in a wet basin. Its mast and sails sort with actors.
  waterways(c,layout.landmarks.find(b=>b.id==='brig'),rnd);
  decks(c,layout,sea);
  for(const [x,y,r] of [[820,760,117],[1190,584,58],[180,245,52],[1083,297,43]])rose(c,x,y,r,sea);
  c.restore();
}

function tileRoof(c,x,y,w,h,direction) {
  const face=direction>0;
  rect(c,x,y,w,h,face?'#9c4d42':'#732f36');
  for(let j=0;j<h;j+=11) {
    const ht=Math.min(h-j,10);
    for(let i=0;i<w;i+=11) {
      rect(c,x+i,y+j,Math.min(w-i,10),ht,face?'#cb6549':'#ac4438');
      rect(c,x+i+2,y+j,3,ht,face?'#f8995b':'#c96745');
      if(ht>2)rect(c,x+i,y+j,10,2,face?'#ffbf6b':'#d56b45');
    }
  }
}
function terraceGround(c,room,layout) {
  c.save();
  const rnd=noise(1491);
  rect(c,0,0,room.worldW,room.worldH,'#62373a');
  grid(c,0,0,room.worldW,room.worldH,41,20,['#ae715c','#9e6856','#aa7055','#bc7c55'],rnd);
  c.translate(0,FOOT);
  for(const b of layout.landmarks) {
    shine(c,b.x,b.y,Math.max(92,b.w),'#4d232c94');
    if(b.id==='terrace'||b.id==='cistern') {
      tileRoof(c,b.x-b.w/2,b.y-b.h/2,b.w/2,b.h,1);
      tileRoof(c,b.x,b.y-b.h/2,b.w/2,b.h,-1);
    }
  }
  for(const x of [51,1823]) {
    for(let y=70;y<1030;y+=134){
      tileRoof(c,x-31,y,42,128,1);tileRoof(c,x+11,y,44,128,-1);
    }
  }
  decks(c,layout,city);
  for(const [x,y,r] of [[820,748,126],[405,812,57],[1134,569,54],[1420,569,42],[960,212,56]])rose(c,x,y,r,city);
  c.restore();
}

// Every raised drawing has its bottom edge at y=0. Copper jackets carry
// horizontal compression bands, airships have a blue concentric intake.
function jacket(c,x,y,r,h,hot=false) {
  rect(c,x-r-3,y-h,r*2+6,h,ink);
  rect(c,x-r,y-h,r*2,h,metal(c,x,r));
  oval(c,x,y,r+3,r*.24,ink);
  oval(c,x,y,r,r*.18,metal(c,x,r));
  const n=Math.max(2,Math.floor(h/37));
  for(let i=0;i<n;i++) {
    const v=y-h+i*(h-5)/(n-1);
    rect(c,x-r-4,v-3,2*r+8,7,ink);
    rect(c,x-r-3,v-2,2*r+6,3,gold);
    rect(c,x-r-2,v+2,2*r+4,2,'#914332');
    for(let k=4;k<2*r;k+=13)rect(c,x-r+k,v,2,2,bone);
  }
  oval(c,x,y-h,r+4,r*.26,ink,gold);
  oval(c,x,y-h,r*.72,r*.18,hot?'#ff8b38':'#311d2e');
  if(hot)shine(c,x,y-h,r*2,'#ff934883');
}
function wheel(c,x,y,r,a) {
  c.save();c.translate(x,y);c.rotate(a);
  for(let i=0;i<12;i++){
    rect(c,-r*.10,-r*1.1,r*.20,r*.27,'#f3bf6b');
    if(i%2===0)rect(c,-3,-r,6,r,metal(c,0,3));
    c.rotate(tau/12);
  }
  oval(c,0,0,r*.8,r*.8,null,'#693137',r*.26);
  oval(c,0,0,r*.88,r*.88,null,gold,2);
  oval(c,0,0,r*.29,r*.29,ink,gold,2);
  oval(c,0,0,r*.17,r*.17,aqua);
  c.restore();
}
function intake(c,x,y,r) {
  oval(c,x,y,r,r,ink,gold,3);
  for(let i=0;i<12;i++) {
    const a=tau*i/12;
    const u=x+r*Math.cos(a),v=y+r*Math.sin(a);
    rect(c,u-2,v-2,4,4,bone);
    rect(c,u-1,v-1,2,2,ink);
  }
  oval(c,x,y,r*.84,r*.84,'#1a7182',aqua);
  oval(c,x,y,r*.67,r*.67,'#102b47');
  for(let i=-2;i<=2;i++) {
    const h=r*(.48-i*i*.04);
    rect(c,x+i*r*.21-2,y-h,5,h*2,aqua);
    rect(c,x+i*r*.21-1,y-h,2,h,bone);
  }
  shine(c,x,y,r*1.48,'#45e5f876');
}
function steamHouse(c) {
  // A cutaway engine hall with a steam dome and two unequal stacks.
  for(const [x,h,r] of [[-117,173,20],[-78,120,14],[102,193,23]]) jacket(c,x,-38,r,h,true);
  for(const s of [-1,1]) {
    const p=[[s*99,-75],[s*132,-75],[s*141,-84],[s*141,-130],[s*118,-153],[s*30,-153]];
    shape(c,ink,p,22);shape(c,'#854040',p,16);shape(c,'#de9151',p,9);
    shape(c,'#ffdb81',p,3);
    jacket(c,95*s,-13,36,81);
    intake(c,95*s,-57,25);
  }
  oval(c,0,-114,75,92,metal(c,0,76),ink,5);
  for(let i=-2;i<=2;i++){
    const u=i*26;
    shape(c,'#55253b',[[u,-101],[u,-156],[u*.83,-177],[u*.22,-202],[0,-203]],5);
    shape(c,gold,[[u-3,-101],[u-3,-156],[u*.83-3,-177],[u*.22,-202]],2);
  }
  jacket(c,0,-199,18,28);
  gem(c,0,-236,14,aqua);
  rect(c,-80,-138,160,119,ink);
  rect(c,-78,-134,156,111,'#563040');
  for(let i=-3;i<=3;i++) {
    const x=i*21;
    rect(c,x-7,-131,15,62,ink);
    rect(c,x-5,-129,11,57,'#ff7229');
    rect(c,x-4,-126,7,49,bone);
    for(let j=0;j<4;j++)rect(c,x-5,-119+j*13,12,2,'#934533');
  }
  shine(c,0,-100,72,'#fa7f467b');
  for(const s of [-1,1])jacket(c,s*74,-21,9,119);
  for(const y of [-144,-73,-28]) {
    rect(c,-88,y,176,12,ink);
    rect(c,-85,y+1,170,7,'#a55639');rect(c,-85,y+1,170,2,'#ffd484');
    for(let i=-80;i<=82;i+=14)rect(c,i,y+4,3,2,gold);
  }
  oval(c,0,-66,46,46,ink,gold,4);
  intake(c,0,-67,36);
  for(let i=0;i<4;i++) {
    rect(c,-42-i*5,-24+i*6,84+i*10,6,ink);
    rect(c,-42-i*5,-24+i*6,84+i*10,2,gold);
  }
  for(const s of [-1,1]) {
    light(c,53*s,-45,aqua);
    for(const n of [0,1])rect(c,(114+n*10)*s-3,-26,7,25,ink);
  }
}
function airship(c) {
  jacket(c,0,-5,24,61);
  for(const s of [-1,1]) {
    shape(c,ink,[[s*16,-29],[s*91,-40],[s*103,-104]],6);
    shape(c,gold,[[s*16,-29],[s*91,-40],[s*103,-104]],2);
  }
  shape(c,ink,[[-58,-91],[61,-91],[40,-53],[-31,-53]]);
  rect(c,-39,-82,84,21,'#8e4840');
  for(let i=-2;i<=2;i++)rect(c,i*14,-77,10,11,bone);
  shape(c,'#8b3c33',[[-65,-141],[-119,-193],[-116,-116],[-70,-103]]);
  shape(c,'#be6c40',[[-63,-135],[-114,-78],[-103,-132]]);
  const curtain=c.createLinearGradient(0,-201,0,-75);
  for(const [p,col] of [[0,gold],[.17,'#e68c4b'],[.47,'#864236'],[.85,'#492135'],[1,'#1b2435']])curtain.addColorStop(p,col);
  oval(c,-6,-137,106,58,curtain,ink,5);
  for(const n of [-2,-1,0,1,2]) {
    const x=n*32-6,h=58*Math.sqrt(1-(n*.299)**2);
    const points=[];
    for(let y=-h;y<=h;y+=3)points.push([x+(h*h-y*y)*n*.002,y-137]);
    shape(c,ink,points,5);shape(c,gold,points,2);
  }
  for(let i=-2;i<=2;i++)rect(c,-57,-132+i*6,121,2,i===0?bone:'#864332');
  intake(c,73,-132,37);
  wheel(c,0,-22,19,.4);
}
function awning(c,r,y,cloth,tape) {
  const width=2*r/8;
  for(let i=0;i<8;i++) {
    const x=-r+i*width;
    shape(c,i%2?cloth:tape,[[x*.8,y-28],[(x+width)*.8,y-28],[x+width,y],[x,y]]);
    rect(c,x,y,width,8,i%2?cloth:tape);
    oval(c,x+width/2,y+7,width*.5,5,i%2?cloth:tape);
    rect(c,x,y,width,2,'#ffffff8e');
  }
}
function crane(c,r,iron) {
  const beam=iron?'#bb6a39':'#7b4241';
  const rim=iron?gold:'#c59870';
  const arm=[[0,-9],[0,-155],[-r,-124],[r+7,-125],[0,-96]];
  for(const [color,w] of [[ink,17],[beam,11],[rim,3]])shape(c,color,arm,w);
  for(const s of [-1,1]) {
    shape(c,ink,[[s*r*.65,-18],[0,-84]],13);
    shape(c,beam,[[s*r*.65,-18],[0,-84]],7);
  }
  rect(c,-r,-18,r*2,16,ink);rect(c,-r+2,-17,r*2-4,9,beam);
  for(const s of [-1,1])rect(c,s*8-r,-126,2,64,'#170f21');
  rect(c,-r-15,-80,33,26,ink);rect(c,-r-13,-78,29,21,beam);
  for(let i=0;i<3;i++)rect(c,-r-10+i*10,-76,3,19,rim);
  wheel(c,0,-53,r*.45,.45);
  light(c,0,-160,iron?aqua:ruby);
}
function marketProp(c,b) {
  const r=b.w/2;
  switch(b.id) {
    case 'boilers':steamHouse(c);break;
    case 'gondola':airship(c);break;
    case 'sling':case 'lift':crane(c,r-6,true);break;
    case 'exchange':
      rect(c,-r+7,-99,b.w-14,91,ink);
      for(let j=-3;j<=3;j++) {
        const x=j*24;
        rect(c,x-9,-84,18,61,'#954133');
        rect(c,x-6,-76,13,44,gold);
        rect(c,x-5,-73,6,38,bone);
      }
      for(const s of [-1,1])jacket(c,s*82,-3,9,123);
      awning(c,r,-87,'#933334','#f0b76b');
      rect(c,-r,-34,2*r,33,ink);
      for(let j=-3;j<=3;j++) {
        jacket(c,j*24,-16,7,16+((j+3)%3)*4);
        rect(c,j*24-8,-10,17,5,gold);
      }
      wheel(c,0,-117,21,.2);
      break;
    case 'pass':
      for(const s of [-1,1]) {
        jacket(c,s*43,-4,8,66);light(c,s*43,-77,b.opened?aqua:gold);
        if(!b.opened)shape(c,gold,[[43*s,-57],[-43*s,-7]],6);
      }
      if(!b.opened){oval(c,0,-33,27,27,ink);wheel(c,0,-33,26,.1);}
      break;
    default:
      jacket(c,0,-6,r-6,b.h*.58+27,b.id==='vent');
      if(b.id==='engine'||b.id==='cap')intake(c,0,-47,r*.56);
      else wheel(c,0,-37,r*.61,.67);
  }
}

const rope='#d09468', tar='#372237', plank='#84413c';
function beam(c,x,y,u,v,w) {
  const edge=[[x,y],[u,v]];
  shape(c,ink,edge,w+4);shape(c,plank,edge,w);shape(c,rope,edge,2);
}
function bell(c,x,y,r) {
  c.save();c.translate(x,y);
  oval(c,0,0,r*.24,r*.24,gold,ink,3);
  const lip=[[-r,-4],[-r,-9],[-r*.67,-r*.52],[-r*.54,-r*1.23],[-r*.31,-r*1.53],
    [0,-r*1.6],[r*.31,-r*1.53],[r*.54,-r*1.23],[r*.67,-r*.52],[r,-9],[r,-4],[-r,-4]];
  shape(c,ink,lip,6);shape(c,metal(c,0,r*.82),lip);
  rect(c,-r,-9,r*2,4,gold);
  rect(c,-r*.61,-r*.56,r*1.22,3,bone);
  rect(c,-r*.41,-r*1.32,r*.82,3,gold);
  c.restore();
}
function sail(c,x,y,r,h,cloth) {
  beam(c,x-r-12,y,x+r+12,y,7);
  const canvas=[[x-r,y],[x-r-9,y+h*.54],[x-r-4,y+h],[x-r*.31,y+h*.88],
    [x+r*.34,y+h*.88],[x+r,y+h],[x+r-5,y+h*.53],[x+r,y],[x-r,y]];
  shape(c,ink,canvas,4);shape(c,cloth,canvas);
  shape(c,'#04193868',[[x-r,y],[x+r,y],[x+r-4,y+h*.56],[x+r,y+h],[x+r*.52,y+h*.88],[x+r*.72,y+h*.42],[x-r*.65,y+7]]);
  for(let i=-2;i<=2;i++)shape(c,'#4921366b',[[x+i*r*.35,y+1],[x+i*r*.35-7,y+h*.54],[x+i*r*.35,y+h*.87]],2);
  shape(c,bone,[[x-r*.9,y+8],[x-r*.9-7,y+h*.54],[x-r*.9-3,y+h*.85]],3);
}
function brig(c) {
  beam(c,-194,-129,-119,-72,9);
  for(const [x,y,r] of [[-71,-210,41],[51,-258,57],[134,-176,17]]) {
    beam(c,x,y,x,-65,11);
    for(const dir of [-1,1]) {
      for(let j=0;j<3;j++)shape(c,j===0?rope:ink,[[x,y+6],[x+dir*(r+15-j*12),-76]],2);
      shape(c,tar,[[x,y+17],[x+dir*r,-53]],3);
    }
    light(c,x,y,ruby);
    if(r>20) {
      sail(c,x,y+22,r,-y*.235,'#348c9d');
      sail(c,x,y+25-y*.235,r+8,-y*.35,'#c17754');
      gem(c,x-4,y+50-y*.29,17,'#44afc5');
    }
  }
  shape(c,'#2c7d91',[[-164,-105],[-89,-182],[-139,-90]]);
  shape(c,'#dbad7f',[[140,-150],[172,-118],[179,-92],[140,-93]]);
  shape(c,ink,[[-192,-99],[-114,-87],[-102,-71],[88,-71],[112,-111],[189,-119],
    [181,-51],[151,-39],[141,-13],[-117,-13],[-150,-37]]);
  for(let j=0;j<6;j++) {
    const y=-18-8*j,x=-115-j*8;
    rect(c,x,y,252+j*10,6,j%2?'#602b36':'#864034');
    rect(c,x,y,252+j*10,1,rope);
  }
  for(const x of [-131,-98,-65,-32,1,34,67,100,133]) {
    oval(c,x,-43,10,10,ink,gold,2);oval(c,x,-43,6,6,'#ff9944');
    light(c,x,-43,'#ff9934');
  }
  for(const x of [115,131,147,163]) {
    rect(c,x,-101,12,30,plank);rect(c,x+2,-99,7,23,bone);
    rect(c,x,-91,12,2,ink);
  }
  for(const j of [0,6])shape(c,j?rope:gold,[[-187,-95+j],[-117,-83+j],[-102,-69+j],[88,-69+j],[114,-107+j],[182,-114+j]],3);
  for(const x of [-178,114,180])light(c,x,-117,ruby);
  for(let x=-113;x<156;x+=51)rect(c,x,-10,43,2,'#83deff');
  for(const x of [-168,174]) {
    beam(c,x,-7,x,-51,12);oval(c,x,-52,8,4,rope,ink);
    shape(c,rope,[[x,-38],[x*.75,-67]],4);
  }
}
function portProp(c,b) {
  const r=b.w/2;
  switch(b.id) {
    case 'brig':brig(c);break;
    case 'barge':
      shape(c,ink,[[-108,-78],[108,-78],[87,-9],[-77,-9]]);
      for(let j=0;j<5;j++)rect(c,-76-j*4,-20-j*10,159+j*8,8,plank);
      for(const x of [-59,-19,21,61]) {
        rect(c,x-18,-104,36,39,ink);rect(c,x-16,-101,32,31,plank);
        beam(c,x-12,-74,x+12,-97,5);
      }
      beam(c,-99,-67,104,-67,8);beam(c,-78,-16,88,-16,5);
      for(const x of [-80,-36,22,82])oval(c,x,-47,13,13,ink,rope,3);
      for(const x of [-91,96])light(c,x,-83,ruby);
      break;
    case 'mooring':case 'prow':crane(c,r-6,false);break;
    case 'poll':
      for(const s of [-1,1]) {
        beam(c,s*54,-6,s*54,-202,19);beam(c,s*54,-117,s*12,-169,11);
        beam(c,s*53,-86,s*76,-8,13);
      }
      beam(c,-73,-171,73,-171,22);
      beam(c,0,-184,0,-121,17);
      bell(c,0,-65,43);
      for(const x of [-62,-31,0,31,62]) {
        rect(c,x-12,-39,24,35,tar);rect(c,x-9,-34,18,26,plank);rect(c,x-7,-28,14,4,bone);
      }
      for(const s of [-1,1])light(c,s*54,-204,ruby);
      break;
    case 'inn':
      rect(c,-90,-117,180,111,ink);
      grid(c,-85,-113,170,95,71,9,[plank,tar],noise(11));
      for(const x of [-69,-42,37,64]) {
        rect(c,x-8,-74,19,44,ink);rect(c,x-5,-72,13,39,gold);
        rect(c,x-3,-70,5,34,bone);rect(c,x-6,-49,14,3,tar);
      }
      beam(c,-91,-96,0,-156,13);beam(c,0,-156,91,-96,13);
      wheel(c,0,-115,25,.2);
      awning(c,r,-80,'#af353e','#553148');
      for(const s of [-1,1]) {
        beam(c,s*89,-84,s*89,-3,14);light(c,s*85,-61,ruby);
      }
      rect(c,-24,-64,48,58,ink);light(c,0,-49,gold);
      beam(c,-34,-10,34,-10,12);
      break;
    case 'watch':
      shape(c,ink,[[-52,-3],[-30,-152],[30,-152],[52,-3]]);
      for(let j=0;j<13;j++)rect(c,-47+j*1.5,-15-11*j,94-j*3,10,j%4<2?'#954253':'#bfa07f');
      rect(c,-30,-203,60,61,ink);
      for(let i=-2;i<=2;i++)rect(c,i*10-4,-193,8,40,gold);
      beam(c,0,-237,0,-200,10);
      shape(c,plank,[[-43,-199],[0,-231],[43,-199]]);
      shine(c,0,-177,76,'#ffc47199');light(c,0,-235,ruby);
      break;
    case 'pass':
      for(const s of [-1,1]) {
        beam(c,s*45,-6,s*45,-70,17);light(c,s*45,-72,b.opened?aqua:ruby);
      }
      if(!b.opened) {
        for(let i=-5;i<=5;i++)oval(c,8*i,-26-i*i,7,5,null,rope,3);
        gem(c,0,-27,15,ruby);
      }
      break;
    case 'crates':
      for(const x of [-42,0,42]) {
        rect(c,x-20,-41,40,41,ink);rect(c,x-18,-39,36,36,plank);
        beam(c,x-15,-37,x+15,-5,6);
      }
      break;
    default:
      beam(c,0,-132,0,-6,39);oval(c,0,-127,23,9,rope,tar);
      for(let n=0;n<6;n++)oval(c,0,-108+n*7,29,10,null,rope,4);
      wheel(c,0,-44,43,.5);
  }
}

const limestone='#ffde9e', serpentine='#38605b', clay='#963830', umber='#582937';
function arcade(c,r,y,h,n,marble=true) {
  rect(c,-r,y-h,r*2,h,umber);
  rect(c,-r+3,y-h+2,r*2-6,h-4,marble?serpentine:'#b26a51');
  rect(c,-r+6,y-h+5,r*2-12,h-11,marble?'#fff0c1':'#f0aa61');
  const step=(2*r-14)/n;
  const w=Math.min(step*.36,h*.33);
  for(let i=0;i<n;i++) {
    const x=-r+7+(i+.5)*step,v=y-h+11+w;
    for(const [z,color] of [[w+2,marble?serpentine:umber],[w-1,umber],[w*.73,'#253040']]) {
      oval(c,x,v,z,z,color);
      rect(c,x-z,v,2*z,y-v-7,color);
    }
    rect(c,x-2,v-w*.62,4,y-v+w*.62-9,limestone);
    rect(c,x-w+3,v,2*w-6,2,limestone);
    rect(c,x-w,v,3,y-v-7,'#c36e49');
    rect(c,x-w-2,y-9,w*2+4,3,'#eb865a');
  }
  rect(c,-r-4,y-h-2,2*r+8,4,umber);
  rect(c,-r-5,y-h-5,2*r+10,5,limestone);
  rect(c,-r-3,y-5,2*r+6,3,'#e5a667');
}
function cupola(c) {
  arcade(c,116,-6,89,6);
  arcade(c,91,-95,52,7);
  const profile=[[0,-260],[24,-247],[51,-225],[71,-198],[84,-168],[87,-149]];
  const edge=[...profile.map(([x,y])=>[-x,y]).reverse(),...profile];
  shape(c,umber,edge,8);
  shape(c,'#e3613b',edge);
  const flats=[-1,-.77,-.32,.32,.77,1];
  for(let i=0;i<5;i++) {
    const a=profile.map(([x,y])=>[x*flats[i],y]),b=profile.map(([x,y])=>[x*flats[i+1],y]);
    shape(c,['#c04d3c','#f58040','#d95130','#ae3a32','#792c35'][i],[...a.reverse(),...b]);
  }
  for(let j=1;j<12;j++) {
    const v=j*9;
    const span=90*Math.sin(v/80*1.14);
    rect(c,-span,-259+v,span*2,2,'#531b3044');
  }
  for(const s of flats) {
    const p=profile.map(([x,y])=>[x*s,y]);
    shape(c,umber,p,8);shape(c,s>0?'#edb488':bone,p,5);
  }
  arcade(c,16,-250,34,2);
  shape(c,clay,[[-23,-287],[0,-312],[23,-287]]);
  oval(c,0,-311,6,6,gold,umber);
  oval(c,0,-69,33,33,bone,umber,4);
  oval(c,0,-69,29,29,serpentine);
  for(let j=0;j<12;j++) {
    const a=j*tau/12;
    oval(c,20*Math.sin(a),-69+20*Math.cos(a),4,4,umber,bone);
  }
  oval(c,0,-69,11,11,clay,limestone);gem(c,0,-69,9,bone);
  for(let i=0;i<4;i++) {
    rect(c,-44-i*4,-21+i*6,88+i*8,6,umber);
    rect(c,-44-i*4,-21+i*6,88+i*8,3,limestone);
  }
}
function cypress(c,x,y,h) {
  rect(c,x-4,y-42,9,38,umber);
  for(let i=0;i<10;i++) {
    const v=y-46-i*h*.081;
    const w=19-i*1.3;
    oval(c,x,v,w,h*.16,'#194038');
    oval(c,x-w*.31,v-9,w*.75,h*.11,'#3f733c');
    oval(c,x-w*.62,v-10,3,h*.08,'#9baf43');
  }
}
function florenceProp(c,b) {
  const r=b.w/2;
  switch(b.id) {
    case 'dome':cupola(c);break;
    case 'belfry':
      for(let j=0;j<4;j++)arcade(c,j===3?r:r-5,-3-j*62,62,j===3?1:3);
      bell(c,0,-207,14);
      for(let j=-3;j<=3;j++)rect(c,j*13-4,-269,8,13,limestone);
      break;
    case 'column':
      rect(c,-16,-110,32,104,umber);rect(c,-13,-110,26,103,'#b67759');
      rect(c,-11,-110,10,101,limestone);
      for(const y of [-117,-107,-15])rect(c,-21,y,42,10,limestone);
      oval(c,0,-132,16,16,gold,umber);
      break;
    case 'orchard':case 'garden':
      for(const j of [1,-1,0])cypress(c,j*27,-42,j?95:154);
      arcade(c,r,-2,40,4,false);
      break;
    case 'well':
      oval(c,0,-18,45,21,umber);
      oval(c,0,-25,43,20,'#df9053');
      oval(c,0,-39,43,21,limestone,umber);
      oval(c,0,-39,35,15,'#2b8a96',serpentine);
      for(const s of [-1,1])beam(c,s*37,-41,s*37,-106,8);
      beam(c,-47,-102,47,-102,7);rect(c,0,-102,2,63,umber);
      break;
    case 'pass':
      if(!b.opened) {
        for(let i=-4;i<=4;i++)rect(c,i*10-4,-57,8,51,umber);
        beam(c,-39,-53,39,-53,9);beam(c,-39,-18,39,-18,9);
        gem(c,0,-39,15,gold);
      }
      for(const s of [-1,1]) {
        rect(c,s*45-7,-69,14,66,clay);
        rect(c,s*45-7,-69,8,64,limestone);
        rect(c,s*45-9,-72,18,8,bone);
        oval(c,s*45,-76,7,7,b.opened?serpentine:gold,umber);
      }
      break;
    default: {
      const porch=b.id==='loggia',h=porch?79:b.id==='apse'?56:123;
      const n=round(b.w/45);
      if(porch)for(const s of [-1,1])cypress(c,s*(r-20),-56,124);
      if(h>99)arcade(c,r-6,-65,58,n,false);
      arcade(c,r-4,-5,porch?79:60,n,porch);
      const y=-h-8;
      tileRoof(c,-r,y-37,b.w,37,1);
      tileRoof(c,-r+9,y-56,b.w-18,19,-1);
      rect(c,-r+7,y-42,b.w-14,4,bone);
      rect(c,-r-1,y-6,b.w+2,5,umber);
      if(porch) {
        rect(c,-r,-18,b.w,12,clay);
        for(let i=-4;i<=4;i++) {
          const x=i*24;
          oval(c,x,-17,13,7,'#436937');
          for(let j=0;j<3;j++)oval(c,x-9+j*8,-23+3*(j%2),3,3,j?bone:ruby);
        }
      } else {
        for(const x of [-r*.62,r*.34]) {
          rect(c,x-9,y-80,18,47,clay);rect(c,x-7,y-80,8,46,'#ffb666');
          rect(c,x-12,y-82,24,7,umber);rect(c,x-11,y-81,22,3,bone);
        }
        if(b.id==='guild')awning(c,r*.61,-78,'#8e2a35',limestone);
      }
    }
  }
}

function painter(draw) {
  const atlases=new WeakMap();
  return function prop(c,room,b,time,{player}={}) {
    if(b.kind==='plinth')return;
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
    if(player && Math.abs(player.x-b.x)<b.w/2+20 && player.y<b.y && player.y>b.y-298)c.globalAlpha*=.35;
    if(!b.opened)oval(c,4,-3,b.w*.54,16,'#080a2290');
    const doc=c.canvas?.ownerDocument;
    if(doc) {
      let atlas=atlases.get(c);
      if(!atlas) { atlas=new Map();atlases.set(c,atlas); }
      const key=b.id+(b.opened?'-open':'');
      const px=Math.ceil(b.w/2)+80;
      if(!atlas.has(key)) {
        const layer=doc.createElement('canvas');
        layer.width=2*px;layer.height=380;
        const brush=layer.getContext('2d');
        brush.translate(px,336);draw(brush,b);
        atlas.set(key,layer);
      }
      c.drawImage(atlas.get(key),-px,-336);
    } else draw(c,b);
    c.restore();
  };
}

function air(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  if(room.universe===copper) {
    // A pressure dial on the landing indicates the hot-air cycle.
    c.save();c.translate(820,760);c.scale(1,.67);c.rotate(t*.48);
    shape(c,gold,[[0,-23],[5,-41],[0,-89],[-5,-41]]);
    oval(c,0,-91,5,5,aqua,ink);
    c.restore();
    for(const [x,y] of [[734,304],[953,284],[851,270],[648,218]]) {
      for(let j=0;j<7;j++) {
        const k=(j/7+t*.39+x/83)%1;
        const dx=16*Math.sin(5*k+x)+45*k;
        oval(c,x+dx,y-122*k,13+17*k,12+18*k,'rgba(250,237,205,'+(.34*(1-k))+')');
      }
    }
  } else if(room.universe===sea) {
    for(const b of layout.landmarks) {
      if(b.kind!=='plinth'||b.id.startsWith('outer-'))continue;
      for(let i=0;i<18;i++) {
        const k=(i*.382+t*.22)%1;
        const x=b.x+(k-.5)*(b.w-43);
        const y=b.y+Math.cos(i*2.7)*b.h*.44;
        rect(c,x,y,6+12*Math.sin(k*3),2,'#a8defa88');
      }
    }
  } else {
    for(let i=0;i<12;i++){
      const x=1840-(i*158+t*48)%1810;
      const y=328+(i*141)%554+22*Math.sin(t+i);
      const v=Math.sin(6*t+i)*5;
      shape(c,'#3a1c2a61',[[x-9,y+v],[x,y+3],[x+9,y+v]],3);
    }
  }
  c.restore();
}

export default {
  [copper]:{
    plan:marketPlan,ground:copperGround,prop:painter(marketProp),air,
    brief:'Pont du Marché de Cuivre suspendu entre des puits de chauffe. Deux tabliers rivetés se rejoignent sous les chaudières. Au nord, deux rampes en dents de scie rejoignent le quai des dirigeables. Une vanne contrôle le raccourci oriental entre les deux moteurs.',
    sprites:{
      boilers:'Halle de chauffe. Deux cheminées inégales, coupole de cuivre, foyer à sept baies d’ambre et deux grilles de prise d’air cyan. Isoler la vapeur.',
      gondola:'Dirigeable au mât. Enveloppe brune cerclée de cinq sangles dorées, gouverne rouge, nacelle ajourée et grande soufflante à droite.',
      exchange:'Comptoir de change. Verrière d’ambre, roue haute, auvent rayé vermillon et paille au-dessus de sept poids de cuivre.',
      sling:'Grue à élingue. Flèche triangulée en cuivre et fer, poulie dentée, caisse suspendue à gauche, feu bleu en tête de mât.',
      vent:'Purge de la rampe. Petit cylindre rougi au col, ceinturé de deux brides claires. Roue de cuivre à cœur turquoise au pied. Séparer le panache de vapeur.',
      cap:'Collecteur du nord. Chaudière large et basse dont la grille circulaire cyan couvre presque toute la hauteur. Montrer les rivets et le rebord supérieur en ellipse.',
      lift:'Monte-charge du péage. Portique de laiton sur semelle sombre, deux jambes obliques et treuil à rayons. Suspendre une caisse à gauche de la flèche sous le voyant cyan.',
      breather:'Soupape du retour. Fût de cuivre patiné ouvert en haut et petit volant denté à six rayons. Placer un éclat froid au centre du moyeu.',
      mill:'Moulin de la coursive. Cuve trapue à flancs ambrés, large roue en façade où douze dents claires accrochent la lumière au-dessus de la bride inférieure.',
      engine:'Moteur du pont. Cuve haute aux brides boulonnées, bouche sombre ventilée par des barreaux de verre turquoise.',
      pass:'Vanne du péage. Deux vérins, traverses en croix, volant central et lampes ambre à la fermeture. À l’ouverture ne garder que les vérins aux feux cyan.'
    }
  },
  [sea]:{
    plan:portPlan,ground:harborGround,prop:painter(portProp),air,
    brief:'Port sans pavillon de nuit. Le grand ponton contourne un bassin de radoub entre la taverne et le vote des équipages. Des planches en biais rejoignent la cloche depuis la rose des vents. Le cabestan ouest barre la jetée, une passerelle longe la taverne.',
    sprites:{
      brig:'Brick au mouillage. Coque lie-de-vin à sabords lumineux, voiles bleu pétrole et safran, lanternes rouges aux mâts nus de tout pavillon. Beaupré à gauche.',
      poll:'Cloche du vote. Grand bronze poli sous une traverse de madriers rouge sombre, deux lanternes hautes et cinq urnes en bas.',
      inn:'Taverne des équipages. Pignon ouvert sur une roue de barre, auvent bordeaux à festons, vitres jaunes et deux feux rouges.',
      watch:'Feu de la digue. Fût de briques annelé de rouge et de pierre crème, fanal à cinq vitres dorées et coiffe pointue.',
      mooring:'Grue du môle. Madriers humides, caisse latérale suspendue par deux cordes, treuil de bronze et unique lanterne rouge.',
      capstan:'Cabestan de la jetée. Pieu rouge noirci au pied, six tours de gros cordage clair et grande roue de bronze percée d’un axe bleu.',
      prow:'Grue de la passe. Flèche étroite de chêne contreventée par deux madriers, caisse liée à bâbord. Lanterne rouge au sommet et petit treuil bas face au joueur.',
      barge:'Chaland de réparation. Coque basse en cinq virures rouge sombre, quatre caisses sur le pont, quatre défenses cerclées et deux feux rouges aux extrémités.',
      crates:'Fret du chenal. Trois caisses carrées jointives en bois brun rouge, six montants sombres et une traverse diagonale claire par caisse. Aucune inscription.',
      pass:'Chaîne du quai. Onze maillons en cuivre décrivent un arc sous deux feux rouges. Une fois la chaîne remontée, les bornes passent au turquoise.'
    }
  },
  [city]:{
    plan:rooftopPlan,ground:terraceGround,prop:painter(florenceProp),air,
    brief:'Florence des toits au soleil. Une enfilade de terrasses contourne les versants de tuiles au nord. Deux diagonales longent la coupole et le campanile jusqu’au médaillon de la place. Au sud, la porte de bois s’intercale entre la maison et la colonne.',
    sprites:{
      dome:'Coupole octogonale. Coque de tuiles orange et terre de Sienne, six nervures ivoire visibles, tambour à fenêtres de marbre vert, lanterne et rosace à douze pétales.',
      belfry:'Campanile. Quatre registres en marbre vert et crème rythmés de baies triples. Une seule arche haute pour la cloche de bronze, couronnement crénelé.',
      loggia:'Loggia fleurie. Galerie à cinq arches, deux cyprès derrière le toit de tuiles plates, jardinières de fleurs rouges et crème sur le parapet.',
      guild:'Maison des drapiers. Deux niveaux de fenêtres à meneaux, deux souches de terre cuite et un store rayé rouge et écru à mi-hauteur.',
      well:'Puits des terrasses. Margelle calcaire ovale, eau azur, deux montants de noyer portant une corde à la verticale.',
      orchard:'Cyprès du verger. Trois pointes de feuillage vert olive à contre-jour, sujet central plus haut, jardinière de pierre ocre ajourée de quatre petites baies.',
      apse:'Annexe des cloches. Volume bas sur un seul registre de quatre arcades, corniche crème et deux conduits courts sur un pan de tuiles fauves.',
      house:'Atelier des hauteurs. Façade ocre à deux rangs de cinq fenêtres jumelées, petits appuis en brique et deux cheminées à couronnement de pierre sombre.',
      doorpost:'Maison du portier. Façade étroite à trois travées sur deux étages, ombre brune au revers des arcs, deux cheminées carrées près du faîtage.',
      column:'Borne de la grille. Colonne isolée en pierre blonde à face latérale ocre, chapiteau à deux bandeaux et sphère dorée soulignée de brun.',
      palazzo:'Palais de la terrasse basse. Longue façade couleur miel à six travées sur deux registres. Toiture peu pentue en tuiles rouges, cheminées espacées et corniche sombre.',
      garden:'Jardin du levant. Massif de trois cyprès effilés aux reflets jaune vert du côté gauche. Aligner les bases dans une vasque rectangulaire à quatre arcatures.',
      pass:'Grille des tisserands. Piles de brique à parement clair et boules dorées. Neuf barreaux et médaillon en position fermée. Ouverte, deux piles aux boules de serpentine verte.'
    }
  }
};
