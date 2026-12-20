// Three public districts of the Mosaic City, seen at the southern end of
// each deck. Room coordinates are actor centres. Keep the 24-pixel contact
// offset out of the street simulation and out of the collision rectangles.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function hold() {
  const catwalk=[[180,245],[300,245],[416,129],[663,129],[663,248],[770,248],
    [865,343],[1050,343],[1050,250],[1157,143],[1399,143],[1399,260],[1740,260],[1740,245]];
  return {
    landmarks:[
      block('sky','plinth',952,26,1904,52),
      block('derrick','turbine',836,455,284,116),
      block('cells','stacks',515,429,228,154),
      block('crusher','turbine',1241,454,244,117),
      block('tag','kiosk',922,163,139,92),
      block('coil','stacks',1268,276,145,111),
      block('ballast','stacks',1656,411,87,154),
      block('hook','turbine',1485,443,108,127),
      block('hoist','turbine',261,413,116,145),
      block('cold','stacks',288,698,86,83),
      block('muster','kiosk',1608,704,111,132),
      block('cage','stacks',592,920,263,85),
      block('duct','turbine',1204,913,319,87),
      block('pass','gate',180,571,111,48),
      block('axle','turbine',89,571,65,91),
      block('drum','turbine',272,571,67,91)
    ],
    paths:[
      path('freight',72,...catwalk),
      path('lock',74,[180,245],[150,275],[150,470],[180,500],[180,812],[180,1040]),
      path('forklift',90,[300,245],[357,302],[357,803],[446,892],[446,1040]),
      path('chain',66,[663,248],[663,535],[716,588],[820,588],[820,1040]),
      path('crane',70,[1050,343],[1050,572],[977,645],[977,769],[1020,812]),
      path('rail',47,[1399,260],[1399,517],[1460,578],[1460,812],[1460,1040]),
      path('tow',54,[1740,260],[1790,310],[1790,762],[1740,812],[1740,1040]),
      path('turret',52,[1570,260],[1570,542],[1460,652]),
      path('stow',64,[357,588],[1050,588],[1120,658],[1460,658]),
      path('tender',61,[357,686],[458,686],[586,814]),
      path('chain-pit',57,[180,812],[1740,812]),
      path('ballast',51,[180,1040],[1740,1040]),
      path('platform',52,[820,729],[1146,729],[1229,812]),
      path('inspection',50,[1229,812],[1460,581])
    ],
    sites:[site('A',1740,245,'Balcon du treuil','Winch balcony'),site('B',180,1040,'Écoutille de chargement','Loading hatch')],
    flow:run(...STREET_ROUTES.Alien.slice(3),catwalk[1],catwalk[3],catwalk[6],catwalk[9],catwalk[11])
  };
}

function transit() {
  // The mezzanine links the north terraces. At the ends of the arc, an
  // express lane bypasses the arrivals hall and drops to the baggage quay.
  const rim=[[180,245],[263,328],[400,328],[595,133],[764,133],[900,269],
    [1073,269],[1218,124],[1374,124],[1520,270],[1715,270],[1740,245]];
  return {
    landmarks:[
      block('view','plinth',960,27,1920,54),
      block('terminal','kiosk',844,436,272,153),
      block('shuttle','stacks',483,454,250,109),
      block('board','kiosk',1183,422,161,182),
      block('cascade','planter',1430,427,172,111),
      block('antennas','turbine',179,415,102,111),
      block('garden','planter',952,137,156,80),
      block('basin','planter',362,221,160,63),
      block('tree','planter',285,718,82,92),
      block('frond','planter',1644,739,98,74),
      block('terrace','plinth',535,912,393,74),
      block('lagoon','plinth',1285,907,433,88),
      block('pass','gate',1740,558,134,40),
      block('left','kiosk',1631,558,79,87),
      block('right','kiosk',1848,558,80,87)
    ],
    paths:[
      path('promenade',83,...rim),
      path('pier',93,[180,245],[67,358],[67,927],[180,1040],[1740,1040],[1740,245]),
      path('west-sweep',58,[400,328],[298,430],[298,551],[405,658],[530,658],[680,808],[820,808]),
      path('atrium',108,[595,133],[659,197],[659,560],[734,635],[820,635],[820,1040]),
      path('departures',84,[1073,269],[1035,307],[1035,557],[957,635],[820,635]),
      path('delegations',61,[1374,124],[1307,191],[1307,555],[1237,625],[1035,625],[912,748],[820,748]),
      path('ramp',60,[1520,270],[1570,270],[1630,330],[1630,425],[1565,490],[1565,559],[1520,604],[1240,604]),
      path('drop',74,[1480,604],[1526,650],[1526,746],[1460,812]),
      path('embark',89,[67,812],[1740,812]),
      path('luggage',66,[298,551],[659,551],[820,551],[1035,551],[1307,551]),
      path('concierge',58,[405,658],[405,812],[310,840],[255,962],[255,1040]),
      path('ferry',51,[530,658],[530,734],[449,815]),
      path('diplomat',40,[1526,746],[1572,792],[1572,1040]),
      path('return',52,[1740,670],[1530,670])
    ],
    sites:[site('A',1740,245,'Terrasse des arrivées','Arrival terrace'),site('B',180,1040,'Dépose des navettes','Shuttle drop-off')],
    flow:run(...STREET_ROUTES['Mass Effect'].slice(3),rim[1],rim[3],rim[5],rim[7],rim[9])
  };
}

function mining() {
  const ring=[[180,245],[355,245],[407,297],[612,297],[730,179],[947,179],[1075,307],
    [1248,307],[1391,164],[1575,164],[1656,245],[1740,245]];
  return {
    landmarks:[
      block('sky','plinth',957,37,1914,74),
      block('orrery','kiosk',848,439,289,152),
      block('helm','turbine',536,432,185,158),
      block('rig','stacks',1188,459,190,115),
      block('tower','turbine',1490,425,214,177),
      block('piston','turbine',248,409,168,181),
      block('crown','stacks',546,173,146,101),
      block('split','turbine',1178,174,128,120),
      block('duct','turbine',1719,409,81,112),
      block('west','stacks',194,658,109,117),
      block('east','stacks',1628,655,99,127),
      block('scar','plinth',1239,909,324,88),
      block('bridge','plinth',573,921,279,95),
      block('cutter','turbine',1338,449,70,95),
      block('pass','gate',1454,683,106,38),
      block('anchor','stacks',1379,723,38,72),
      block('block','turbine',1543,686,58,107)
    ],
    paths:[
      path('chocks',65,...ring),
      path('spine',63,[180,245],[99,326],[99,959],[180,1040],[1740,1040],[1740,812]),
      path('bolt',56,[355,245],[386,276],[386,539],[291,634],[291,790],[405,904],[405,1040]),
      path('gantry',73,[612,297],[664,349],[664,558],[791,685],[791,815]),
      path('blast',76,[947,179],[1048,280],[1048,559],[950,657],[950,765],[997,812]),
      path('zero',65,[1391,164],[1391,260],[1331,320],[1331,350]),
      path('maintenance',66,[1656,245],[1647,254],[1647,525],[1618,554],[1578,554],[1536,610],[1454,610],[1454,812],[1454,1040]),
      path('escape',71,[1740,245],[1860,365],[1860,692],[1740,812]),
      path('section',81,[99,558],[386,558],[664,558],[1048,558],[1402,558],[1454,610]),
      path('fault',78,[291,791],[405,812],[1740,812]),
      path('stern',79,[820,558],[820,1040]),
      path('stack',55,[1082,812],[1196,698],[1196,558]),
      path('return',47,[1294,558],[1294,812]),
      path('live',59,[405,812],[509,708],[705,708],[791,794]),
      path('abyss',55,[1536,610],[1536,554],[1740,554],[1860,554])
    ],
    sites:[site('A',1740,245,'Vigie des extractions','Mining watch'),site('B',180,1040,'Accès au sas de maintenance','Service lock')],
    flow:run(...STREET_ROUTES['Dead Space'].slice(3),ring[1],ring[3],ring[5],ring[7],ring[9])
  };
}

// Native scale, dark outlines and hard highlights. The largest areas of
// colour on all three decks are painted once by the floor cache.
const tau=Math.PI*2;
const black='#090f18', paper='#f8fdff', amber='#ffc561', cyan='#70fdfa';
const orange='#ff873c', red='#ff5652';
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function points(c,vertices) {
  c.beginPath();
  for(const [x,y] of vertices) c.lineTo(x,y);
}
function line(c,vertices,tint,w=1) {
  points(c,vertices);
  c.strokeStyle=tint;
  c.lineWidth=w;
  c.stroke();
}
function poly(c,vertices,tint,edge,w=2) {
  points(c,vertices);c.closePath();c.fillStyle=tint;c.fill();
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function oval(c,x,y,rx,ry,tint,edge,w=2) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
  if(tint){c.fillStyle=tint;c.fill();}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,g);
}
function blend(c,x,y,dx,dy,...colors) {
  const g=c.createLinearGradient(x,y,x+dx,y+dy);
  for(let i=0;i<colors.length;i++)g.addColorStop(i/(colors.length-1),colors[i]);
  return g;
}
function metal(c,x,y,w,h,d,color,edge=black) {
  const r=x+w,b=y+h;
  poly(c,[[x+d,y],[r-d,y],[r,y+d],[r,b-d],[r-d,b],[x+d,b],[x,b-d],[x,y+d]],color,edge);
}
function boxLight(c,x,y,w,h,tint) {
  rect(c,x-2,y-2,w+4,h+4,black);
  rect(c,x,y,w,h,tint);
  rect(c,x+1,y+1,w-2,Math.max(1,h/3),paper);
}
function stripes(c,x,y,w,h,color) {
  rect(c,x,y,w,h,black);
  for(let u=0;u<=w-14;u+=14) {
    poly(c,[[x+u,y+h],[x+u+7,y],[x+u+14,y],[x+u+7,y+h]],color);
  }
}
function random(seed) {
  return ()=> {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}
function panels(c,x,y,w,h,tint,accent) {
  rect(c,x,y,w,h,black);
  rect(c,x+2,y+2,w-5,h-5,tint);
  rect(c,x+3,y+3,w-7,1,accent);
  for(const u of [x+6,x+w-9])for(const v of [y+6,y+h-9]){
    rect(c,u,v,3,3,black);
    rect(c,u,v,2,1,accent);
  }
}
function roads(c,layout,strokes) {
  c.lineCap=c.lineJoin='round';
  for(const [color,inset] of strokes)for(const road of layout.paths) {
    line(c,road.points,color,road.width+inset);
  }
}
function laneDetails(c,layout,draw) {
  c.lineCap='butt';
  for(const {points:p,width,id} of layout.paths) {
    for(let i=1;i<p.length;i++) {
      const [x,y]=p[i-1],[x1,y1]=p[i];
      const length=Math.hypot(x1-x,y1-y);
      if(length<40)continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(y1-y,x1-x));
      draw(c,length,width/2,id);
      c.restore();
    }
  }
}
function shade(c,layout,tint) {
  for(const {x,y,w} of layout.landmarks) glow(c,x,y,Math.min(w*1.25,300),tint);
}

// Nostromo. Dim, oil-slick chequer plate outside the amber cargo lanes.
// The cargo lift extends from the grating behind a movable pair of chains.
function holdGround(c,room,layout) {
  const rand=random(712);
  c.save();
  rect(c,0,0,room.worldW,room.worldH,black);
  for(let y=-10;y<room.worldH;y+=74) for(let x=-15;x<room.worldW;x+=104) {
    const metalTint=rand()>.42?'#192d30':'#1c3133';
    panels(c,x,y,104,74,metalTint,'#324749');
    if(rand()>.74) {
      rect(c,x+12,y+12,78,49,'#0e2025');
      for(let j=0;j<14;j++) {
        rect(c,x+14+j*5.5,y+13,3,47,'#253c3c');
        rect(c,x+14+j*5.5,y+13,1,42,'#485758');
      }
    } else {
      for(let i=0;i<21;i++)rect(c,x+7+rand()*83,y+8+rand()*53,3+rand()*5,1,'#b9d1c71c');
    }
  }
  c.translate(0,FOOT);
  for(const x of [295,668,1050,1399,1780,2250,2675]) {
    rect(c,x-9,0,31,room.worldH,black);
    for(let i=0;i<3;i++) {
      rect(c,x-7+i*10,0,7,room.worldH,'#294449');
      rect(c,x-6+i*10,0,2,room.worldH,'#436266');
    }
    for(let y=72;y<room.worldH;y+=64) {
      rect(c,x-9,y,31,9,black);rect(c,x-9,y,31,2,'#766d54');
    }
  }
  shade(c,layout,'#020a11ef');
  roads(c,layout,[[black,16],['#79827c',10],['#523d2d',6],['#182629',2],['#34464a',-3],['#314446',-10]]);
  laneDetails(c,layout,(ctx,l,r,id)=>{
    const freight=id==='stow'||id==='freight'||id==='forklift';
    for(let x=14;x<l-14;x+=37) {
      rect(ctx,x,-r+6,2,2*r-12,'#122022');
      rect(ctx,x+2,-r+6,1,2*r-12,'#637471');
      for(let j=0;j<3;j++)rect(ctx,x+5,-6+j*4,Math.min(18,l-x-5),2,'#26393b');
    }
    for(const s of [-1,1]) {
      const y=s*(r-6);
      if(l>64)rect(ctx,23,y-2,l-46,4,freight?'#c79347':'#70807b');
      for(let x=25;x<l-25;x+=67) {
        rect(ctx,x-8,y-5,16,10,black);rect(ctx,x-5,y-2,10,4,freight?amber:'#96cdc0');
        if(freight)glow(ctx,x,y,16,'#ffb64552');
      }
    }
  });
  for(const [x,y,r] of [[820,760,119],[357,588,47],[1050,250,56],[1399,578,54]]) {
    c.save();c.translate(x,y);c.scale(1,.72);
    oval(c,0,0,r,r,'#152e32',black,9);
    oval(c,0,0,r-4,r-4,null,'#90968a',3);
    oval(c,0,0,r*.64,r*.64,'#294044','#ac7e3c',3);
    for(let i=0;i<32;i++) {
      rect(c,-3,8-r,6,r*.12,i%4?'#b3924e':amber);c.rotate(tau/32);
    }
    for(let k=-1;k<=1;k++) {
      line(c,[[-r*.29,r*.22*k],[0,r*.22*k-r*.12],[r*.29,r*.22*k]],'#71827d',5);
    }
    c.restore();
  }
  for(const [x,y] of [[580,562],[894,574],[1284,575],[1725,760],[218,796]]) {
    glow(c,x,y,185,'#c7eec126');
  }
  for(let i=0;i<2500;i++)rect(c,rand()*room.worldW,rand()*room.worldH,rand()*4+1,1,'#d7e8d521');
  c.restore();
}

function wheel(c,x,y,r,turn) {
  c.save();c.translate(x,y);c.rotate(turn);
  oval(c,0,0,r,r,'#243238',black,4);
  oval(c,0,0,r-4,r-4,'#101d22','#807b63',2);
  for(let i=0;i<8;i++) {
    rect(c,-3,-r+4,6,r-4,'#596565');rect(c,-2,-r+4,2,r-5,'#889087');c.rotate(tau/8);
  }
  oval(c,0,0,r*.43,r*.43,'#383c38',black,3);
  oval(c,0,0,r*.27,r*.27,black,'#cac5a0',2);
  c.restore();
}
function hoistLeg(c,x,h,w) {
  const leg=blend(c,x-w/2,0,w,0,'#383c37','#8d7442','#c9a969','#80663e','#413e35');
  metal(c,x-w/2,-h,w,h,5,leg);
  rect(c,x-w*.24,9-h,w*.48,h-18,black);
  for(let i=1;i<h/22-1;i++) {
    rect(c,x-w*.17,17-h+i*19,w*.34,9,'#35403f');
    rect(c,x-w*.17,17-h+i*19,w*.34,2,'#a79a70');
  }
  for(const y of [-17,8-h,-h/2]) {
    panels(c,x-w/2-3,y,w+6,13,'#57605c','#9ca7a2');
  }
  metal(c,x-w*.65,-20,w*1.3,20,3,'#334447');
  stripes(c,x-w*.5,-16,Math.floor(w/14)*14,9,amber);
}

function freightBox(c,x,y,w,h,tint) {
  const bevel=8;
  metal(c,x,y-h,w,h,bevel,tint,black);
  rect(c,x+4,y-h+8,w-8,3,'#cbe8d644');
  metal(c,x+5,y-h+14,w-10,h-20,5,'#192427');
  for(let i=x+10;i<x+w-12;i+=9) {
    rect(c,i,y-h+17,6,h-27,tint);
    rect(c,i,y-h+17,1,h-27,'#f1e4be47');
  }
  for(const xx of [x+9,x+w-16]) {
    rect(c,xx,y-h+4,6,h-6,black);rect(c,xx+1,y-h+4,4,h-6,'#707a74');
    rect(c,xx,y-17,6,6,'#a38c53');
  }
  rect(c,x+w*.4,y-h+19,w*.3,13,'#d8dcc2');
  for(let i=0;i<w*.3-4;i+=3)rect(c,x+w*.4+i+1,y-h+22,1+i%2,7,black);
}
function derrick(c) {
  metal(c,-138,-75,276,66,8,'#243135');
  for(let i=-1;i<=1;i++)freightBox(c,i*60-29,-5,59,58,i===0?'#97603b':'#354c4b');
  for(const sign of [-1,1]) {
    const x=sign*111;
    hoistLeg(c,x,192,37);
    line(c,[[x,-101],[x*.45,-162],[x,-158],[x,-101]],black,18);
    line(c,[[x,-101],[x*.45,-162],[x,-158],[x,-101]],'#b39253',10);
    line(c,[[x,-99],[x*.45,-160]],'#e4cd8a',2);
    for(const dx of [-11,11]) {
      const u=sign*58+dx;
      rect(c,u-2,-164,4,114,black);
      for(let j=0;j<11;j++) {
        rect(c,u-3,-157+9*j,6,5,'#475253');
        rect(c,u-3,-157+9*j,2,5,'#9b9f87');
      }
    }
    poly(c,[[x-16,-188],[x-8,-214],[x+8,-214],[x+16,-188]],'#57635d',black);
    boxLight(c,x-6,-219,12,8,red);
  }
  metal(c,-151,-195,302,43,9,'#495555');
  metal(c,-147,-191,294,34,8,'#bf9855');
  for(let x=-133;x<=128;x+=22) {
    poly(c,[[x,-187],[x+15,-187],[x+9,-167]],'#5a452f',black,1);
  }
  stripes(c,-133,-163,266,8,amber);
  for(const side of [-1,1]) {
    boxLight(c,side*110-18,-180,36,7,'#adfff2');
  }
  panels(c,-44,-205,88,45,'#3f5050','#7e8c82');
  // Local bay designation, stamped through a steel stencil.
  for(const [i,n] of [0,8].entries()) {
    const x=-22+i*24;
    rect(c,x,-197,18,28,'#fff0c1');
    rect(c,x+4,-193,10,20,'#3f5050');
    if(n===8)rect(c,x,-185,18,4,'#fff0c1');
  }
  metal(c,-79,-75,158,22,5,'#806341');
  stripes(c,-70,-71,140,11,amber);
  boxLight(c,-17,-69,34,5,'#ff8141');
}
function stasis(c,w) {
  const count=Math.floor(w/48);
  metal(c,-w/2,-115,w,111,12,'#213032');
  for(let i=0;i<count;i++) {
    const x=(i-(count-1)/2)*51;
    const sheen=blend(c,x-21,0,42,0,'#879087','#e3e3c6','#c3cbac','#57605b');
    metal(c,x-23,-133,46,125,10,sheen);
    metal(c,x-16,-124,32,88,8,'#122b2b','#505c52');
    metal(c,x-13,-119,26,75,7,blend(c,0,-118,0,74,'#b5fcea','#42776f','#122c31'));
    rect(c,x-8,-107,2,51,'#caffea99');
    for(let k=0;k<4;k++)rect(c,x-9,-68+k*5,18,2,'#142d27');
    rect(c,x-20,-34,40,4,black);
    rect(c,x-17,-30,34,13,'#2d4845');
    for(let j=0;j<6;j++)rect(c,x-15+j*5,-27,3,4,j%3?amber:'#53dba5');
  }
}
function grille(c,x,y,w,h) {
  panels(c,x,y,w,h,'#4e615c','#8d9886');
  rect(c,x+7,y+6,w-14,h-12,black);
  for(let i=x+10;i<x+w-11;i+=7) {
    rect(c,i,y+7,4,h-14,'#5d6e66');rect(c,i,y+7,1,h-14,'#b0b0a1');
  }
}
function holdSprite(c,b) {
  const {w,id}=b;
  if(id==='sky') {
    for(let i=0;i<20;i++)grille(c,i*w/20-w/2,-48,w/20,48);
  } else if(id==='derrick') derrick(c);
  else if(id==='cells') stasis(c,w);
  else if(id==='pass') {
    for(const side of [-1,1]) {
      const x=side*48;
      hoistLeg(c,x,87,18);
      boxLight(c,x-6,-92,12,7,b.opened?'#7bffb4':red);
    }
    if(!b.opened) {
      panels(c,-41,-64,82,61,'#514f3e','#978655');
      grille(c,-36,-61,72,41);
      stripes(c,-35,-16,70,12,amber);
      wheel(c,0,-36,18,0);
    }
  } else if(['cage','tag','cold'].includes(id)) {
    const n=Math.floor(w/77),width=w/n;
    for(let i=0;i<n;i++) {
      const x=i*width-w/2;
      if(i%2===0)freightBox(c,x,-53,width-5,47,'#5a5142');
      freightBox(c,x,-4,width-4,56,i%2?'#965433':'#415458');
    }
  } else if(['hook','hoist','axle','drum'].includes(id)) {
    const tall=w>80;
    hoistLeg(c,0,tall?142:73,w*.64);
    wheel(c,0,tall?-103:-59,w*.34,.27);
    if(tall) {
      boxLight(c,-17,-141,34,6,amber);
      for(let k=-1;k<=1;k++)rect(c,17*k,-59,6,34,'#141e22');
    }
  } else {
    const tall=id==='crusher'||id==='ballast';
    const h=tall?118:76;
    metal(c,-w/2,-h,w,h,8,'#2b3637');
    for(let x=18-w/2;x<w/2-8;x+=28) {
      const pipe=blend(c,x-12,0,24,0,'#192322','#727f75','#424f49','#202f31');
      metal(c,x-12,-h-12,24,h-3,6,pipe);
      for(const y of [-h+12,-42])panels(c,x-12,y,24,11,'#787766','#b0aa83');
    }
    metal(c,-w*.49,-h+31,w*.98,19,4,'#394746');
    for(let x=18-w/2;x<w/2-10;x+=41)boxLight(c,x-7,38-h,15,4,amber);
    if(tall) {
      const n=w>150?3:1;
      for(let i=0;i<n;i++) wheel(c,66*(i-(n-1)/2),-51,31,i*.29);
    } else grille(c,-w*.41,-47,w*.82,33);
    stripes(c,-w*.42,-12,14*Math.floor(w*.84/14),8,amber);
  }
}

// Citadel. A cool glass mezzanine crosses the lagoon. Through the glass,
// an inhabited skyline curves away from the much brighter public concourse.
const midnight='#122544', ivory='#ecf9ff', pearl='#a9cfda';
function arc(c,x,y,rx,ry,angle,end,tint,width) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,angle,end);
  c.strokeStyle=tint;c.lineWidth=width;c.stroke();
}
function vista(c,b,rand) {
  const {w,h,x,y}=b;
  c.save();c.translate(x,y);
  c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();
  rect(c,-w/2,-h/2,w,h,blend(c,0,-h/2,0,h,'#263967','#2a76a6','#9ce6f6'));
  for(let i=0;i<2;i++) {
    for(let x1=-w/2;x1<w/2;) {
      const t=rand()*h*.6+i*h*.1;
      const side=9+rand()*22;
      const y1=10+i*8-t;
      rect(c,x1,y1,side,h,i?midnight:'#4b91b0');
      rect(c,x1,y1+1,3,h,'#8ac3df');
      for(let j=0;j<7;j++)rect(c,x1+3,y1+4+j*6,rand()*side*.7,2,j===3?amber:'#5fb9e6');
      if(rand()>.4)rect(c,x1+8,y1-9,1,13,paper);
      x1+=side+3;
    }
  }
  for(const yy of [-h*.46,h*.36]) {
    rect(c,-w*.5,yy,w,6,midnight);
    rect(c,-w*.5,yy,w,2,ivory);
  }
  for(let u=-w*.5;u<w*.5;u+=96) {
    line(c,[[u,h*.45],[u+48,-h*.5]],'#b2ebff39',27);
    line(c,[[u+19,h*.45],[u+67,-h*.5]],'#ffffff4b',2);
  }
  c.restore();
}
function transitGround(c,room,layout) {
  const rand=random(813);
  c.save();
  rect(c,0,0,room.worldW,room.worldH,blend(c,0,0,0,room.worldH,'#346884','#4f7b92','#3a6690'));
  c.translate(0,FOOT);
  for(let y=-40;y<room.worldH;y+=72) {
    for(let x=-80;x<room.worldW;x+=110) {
      const off=y%144>0?0:55;
      const tint=rand()>.6?'#51869f':'#6891a4';
      rect(c,x+off+1,y+1,108,70,tint);
      rect(c,x+off+3,y+1,104,1,'#92c4c8');
      if(rand()>.6) {
        rect(c,x+off+12,y+7,85,2,'#456385');
        rect(c,x+off+12,y+7,14,2,'#d7f0ff');
      }
    }
  }
  for(const r of [319,348,401,435,470,522,560]) {
    arc(c,814,553,r*1.72,r,0,tau,'#b3eff434',5);
  }
  for(let x=-900;x<room.worldW;x+=355) {
    line(c,[[x,room.worldH],[x+975,-60]],'#b8fcff16',135);
    line(c,[[x+73,room.worldH],[x+1048,-60]],'#d9faff35',7);
  }
  for(const b of layout.landmarks) {
    if(b.kind==='plinth' && !b.id.startsWith('outer-')) vista(c,b,rand);
    else glow(c,b.x,b.y,Math.min(230,b.w*1.18),'#162a47ac');
  }
  roads(c,layout,[[midnight,17],[pearl,13],[ivory,7],['#819cad',2],['#29476b',-3],['#97e9f4',-7],['#345675',-11]]);
  laneDetails(c,layout,(ctx,l,r,id)=>{
    const main=id==='promenade'||id==='atrium'||id==='pier';
    for(let x=42;x<l-34;x+=56) {
      rect(ctx,x,12-r,1,2*r-24,'#6d9db3');
      for(const s of [-1,1])rect(ctx,x-4,s*(r-11),9,2,main?cyan:paper);
      if(main) {
        line(ctx,[[x-6,-6],[x,0],[x-6,6]],'#6cbedb',3);
        line(ctx,[[x,-6],[x+6,0],[x,6]],'#6cbedb',3);
      }
    }
  });
  for(const [x,y,r] of [[820,737,149],[1520,270,82],[405,812,70],[1460,812,70],[659,551,78],[1035,551,78]]) {
    c.save();c.translate(x,y);c.scale(1,.58);
    oval(c,0,0,r,r,midnight,pearl,7);
    oval(c,0,0,r-7,r-7,'#3f7796',ivory,4);
    for(let i=0;i<3;i++) {
      arc(c,0,0,r*.78,r*.78,.1,1.98,cyan,4);
      arc(c,0,0,r*.61,r*.61,.38,1.69,'#1a4b71',14);
      line(c,[[0,-r*.51],[0,-r*.93]],ivory,5);
      c.rotate(tau/3);
    }
    poly(c,[[0,-r*.45],[r*.24,r*.23],[0,r*.11],[-r*.24,r*.23]],'#a6e3f7',ivory);
    c.restore();
  }
  c.restore();
}

// Front and top of each shell share a vertical axis. The low blue
// reflection stays underneath the white visor, leaving walkway lamps clear.
function saucer(c,x,y,rx,ry) {
  oval(c,x,y+11,rx,ry,midnight,midnight,4);
  oval(c,x,y+5,rx,ry,'#628eaa',midnight,2);
  oval(c,x,y,rx,ry,ivory,midnight,2);
  oval(c,x,y,rx*.83,ry*.8,'#5081a9','#82bde1',2);
  oval(c,x,y,rx*.65,ry*.59,midnight,cyan,2);
  for(let i=-1;i<=1;i++)rect(c,x+i*rx*.23-2,y+ry+2,5,4,cyan);
}
function glazing(c,x,y,w,h,signal) {
  const g=blend(c,0,y,0,h,'#162a4d','#277eac','#5fbdde','#22517a');
  metal(c,x,y,w,h,5,g,midnight);
  for(let i=9;i<w-9;i+=11) {
    rect(c,x+i,y+4,2,h-8,'#244773');
    rect(c,x+i+2,y+3,1,h-7,'#7dc5e6');
    rect(c,x+i+1,y+h-10,6,4,i%3?paper:signal);
  }
  rect(c,x+4,y+h-5,w-8,3,signal);
  for(let i=11;i<w-30;i+=36)line(c,[[x+i,y+h-5],[x+i+21,y+6]],'#c5fbff38',9);
}
function whiteFin(c,x,y,h,s,width) {
  c.save();c.translate(x,y);c.scale(s,1);
  poly(c,[[-width*.44,0],[-width*.45,-h*.51],[width*.3,-h*.81],[width*1.08,-h],[width*.5,-h*.49],[width*.39,0]],'#6e9db5',midnight,4);
  poly(c,[[-width*.45,-h*.51],[width*.3,-h*.81],[width*1.08,-h],[width*.1,-h*.5],[-width*.02,0],[-width*.43,0]],ivory);
  poly(c,[[1,-7],[width*.15,-h*.5],[width*.72,-h*.8],[width*.4,-h*.49],[width*.31,-7]],'#43769a');
  line(c,[[width*.28,-h*.1],[width*.34,-h*.5],[width*.8,-h*.86]],cyan,2);
  for(let i=1;i<4;i++)rect(c,-width*.4,-i*9,width*.35,2,'#6c9ebd');
  c.restore();
}

function concourse(c) {
  saucer(c,0,-43,137,28);
  glazing(c,-117,-132,234,95,cyan);
  // A pair of cantilevered lifts frame the domed customs atrium.
  for(const s of [-1,1]) {
    whiteFin(c,s*102,-38,169,s,41);
    whiteFin(c,s*78,-76,163,s,23);
    rect(c,76*s-1,-243,2,72,midnight);
    rect(c,76*s-2,-247,4,5,'#ffb255');
  }
  oval(c,0,-144,86,57,blend(c,0,-202,0,95,'#b1f8fb','#358dd1','#132658'),midnight,4);
  for(let i=0;i<3;i++)oval(c,0,-144,24+i*24,57,null,i===2?ivory:'#91d9fa',i===2?6:3);
  for(let j=-1;j<=1;j++)line(c,[[-64,-175+j*9],[-46,-191+j*7],[-31,-195+j*6]],'#d8fbff7d',3);
  saucer(c,0,-136,99,19);
  for(const side of [-1,1]) {
    c.save();c.scale(side,1);
    poly(c,[[13,-128],[89,-150],[146,-167],[139,-144],[90,-111],[5,-91]],ivory,midnight,3);
    poly(c,[[16,-109],[101,-135],[139,-154],[129,-141],[86,-116],[16,-99]],'#97c5d8');
    line(c,[[12,-97],[85,-119],[129,-143]],'#2262ac',4);
    c.restore();
  }
  for(const s of [-1,1]) {
    metal(c,s*84-15,-108,30,77,5,ivory,midnight);
    boxLight(c,s*84-8,-101,16,5,orange);
    rect(c,s*84-6,-84,12,45,'#387290');
    rect(c,s*84-3,-82,6,40,cyan);
  }
  metal(c,-63,-76,126,56,8,midnight,ivory,4);
  for(let x=-50;x<50;x+=21) {
    rect(c,x,-68,18,40,'#225079');
    rect(c,x,-68,3,40,'#659ec9');
    rect(c,x,-61,18,5,cyan);
  }
  for(let i=0;i<4;i++) {
    rect(c,-59-i*5,-24+i*6,118+i*10,8,midnight);
    rect(c,-59-i*5,-24+i*6,118+i*10,3,i%2?ivory:pearl);
  }
  // Wayfinding beacon.
  oval(c,0,-101,26,26,midnight,ivory,4);
  oval(c,0,-101,21,21,null,cyan,2);
  poly(c,[[0,-117],[-12,-90],[0,-98],[12,-90]],amber);
}

function shuttle(c) {
  saucer(c,0,-30,126,20);
  for(const side of [-1,1]) {
    c.save();c.scale(1,side);c.translate(0,-82*side);
    poly(c,[[-23,-8],[12,-15],[-21,-42],[-97,-53],[-115,-42],[-51,-19]],'#9cc9d9',midnight,4);
    poly(c,[[-107,-44],[-88,-47],[-23,-38],[-51,-28]],ivory);
    poly(c,[[-80,-43],[-59,-40],[-42,-35],[-58,-37]],'#215080');
    c.restore();
  }
  metal(c,-104,-104,192,50,12,pearl,midnight);
  poly(c,[[-90,-103],[37,-117],[74,-110],[114,-85],[107,-74],[60,-61],[-90,-71]],ivory,midnight,4);
  poly(c,[[7,-114],[47,-116],[72,-107],[85,-94],[53,-90],[22,-93]],'#114576',midnight);
  line(c,[[33,-110],[64,-105],[74,-98]],cyan,3);
  for(let i=0;i<3;i++) {
    const y=-111+i*21;
    metal(c,-114,y,70,19,6,'#7a9cba',midnight);
    rect(c,-108,y+3,61,3,ivory);rect(c,-111,y+6,6,8,cyan);
  }
  boxLight(c,20,-68,57,4,orange);
}
function tree(c,x,y,h,seed) {
  const rand=random(seed);
  line(c,[[x,y],[x-3,y-h*.5],[x+7,y-h*.82]],'#284053',7);
  for(const s of [-1,1])line(c,[[x,y-h*.28],[x+s*17,y-h*.68]],'#35585b',5);
  for(let i=0;i<36;i++) {
    const dx=(rand()-.5)*60,dy=-h*.55-rand()*h*.4+Math.abs(dx)*.45;
    const r=6+rand()*10;
    oval(c,x+dx,y+dy,r,r*.75,['#196374','#328f87','#37b198','#59c4a0'][i%4]);
    rect(c,x+dx-5,y+dy-5,10,3,'#9ddd94');
  }
}
function garden(c,w,id) {
  saucer(c,0,-24,w*.47,16);
  if(id==='cascade') {
    whiteFin(c,43,-30,103,1,31);
    glazing(c,-34,-92,71,55,cyan);
    for(let i=-2;i<3;i++) {
      rect(c,i*11-4,-75,8,57,'#44cfec');
      rect(c,i*11-3,-75,3,57,ivory);
    }
    oval(c,0,-23,54,8,'#69dfdc',ivory);
    tree(c,-40,-27,80,2);
  } else {
    tree(c,0,-25,92,w);
    if(w>115)for(const s of [-1,1])tree(c,s*41,-25,58,w+s*14);
  }
}
function signs(c,w) {
  saucer(c,0,-16,w*.48,11);
  for(let i=-1;i<=1;i++) {
    const x=i*w*.3,h=i===0?153:119;
    metal(c,x-8,-h,16,h-13,6,'#7cabc3',midnight);
    metal(c,x-23,-h,46,87,6,ivory,midnight);
    metal(c,x-20,5-h,40,76,5,'#134578',midnight);
    for(let j=0;j<7;j++) {
      const y=14-h+j*9;
      rect(c,x-14,y,4,4,j%3?cyan:amber);
      for(let k=0;k<4;k++)rect(c,x-6+k*5,y,3,1+(i+3*j+k*2+9)%5,ivory);
    }
    rect(c,x-10,71-h,21,4,i?cyan:orange);
  }
}
function quaySprite(c,b) {
  const {id,w}=b;
  if(id==='terminal') concourse(c);
  else if(id==='shuttle')shuttle(c);
  else if(id==='board')signs(c,w);
  else if(b.kind==='planter') garden(c,w,id);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      whiteFin(c,s*58,0,86,s,20);
      boxLight(c,s*58-6,-36,12,6,b.opened?cyan:orange);
    }
    if(!b.opened) {
      const tint=blend(c,0,-59,0,54,'#ffc252f3','#cd47164f','#fa9422b0');
      metal(c,-53,-57,106,52,6,tint,amber);
      for(let y=-51;y<-6;y+=6)rect(c,-49,y,97,1,'#ffcf858c');
      poly(c,[[-9,-40],[0,-45],[9,-40],[9,-20],[0,-15],[-9,-20]],midnight,paper);
      rect(c,-6,-32,12,4,amber);
    }
  } else {
    saucer(c,0,-20,w*.5,13);
    whiteFin(c,0,-23,id==='antennas'?150:86,id==='left'?-1:1,39);
    if(id==='antennas') {
      whiteFin(c,-19,-23,125,-1,25);
      oval(c,0,-103,57,14,null,cyan,3);
    }
  }
}

// Ishimura. Three windows into the furnace interrupt rows of bolted ribs.
// The white guidance strip follows the broken line of the control gallery.
const bronze='#87543c', steel='#53423c', rimLight='#e8b47d', iron='#2d2526';
function furnace(c,b,rand) {
  const {w,h,x,y}=b;
  c.save();
  c.translate(x-w/2,y-h/2);
  c.beginPath();c.rect(0,0,w,h);c.clip();
  rect(c,0,0,w,h,blend(c,0,0,0,h,black,'#7d2c19',orange,'#ffec92'));
  for(let i=0;i<w/3;i++)rect(c,rand()*w,rand()*h,rand()*3+1,3,rand()>.5?amber:paper);
  for(let x1=5;x1<w;x1+=67) {
    for(let i=0;i<5;i++) {
      const dx=x1+i*3;
      line(c,[[dx+21,0],[dx,32],[dx,h-13],[dx+11,h]],i===0?orange:i===4?steel:black,4);
    }
    const a=rand()*25;
    poly(c,[[x1+8,h],[x1+24,h-12-a],[x1+48,h-a],[x1+58,h]],iron,black);
  }
  for(const yy of [0,h-11])panels(c,0,yy,w,11,steel,rimLight);
  c.restore();
}
function miningGround(c,room,layout) {
  const rand=random(483);
  c.save();
  rect(c,0,0,room.worldW,room.worldH,black);
  c.translate(0,FOOT);
  for(let x=-15;x<room.worldW;x+=117)for(let y=-36;y<room.worldH;y+=82) {
    const tin=rand()>.7?'#443432':'#392f31';
    metal(c,x,y,116,82,9,tin);
    line(c,[[x+2,y+22],[x+2,y+10],[x+10,y+2],[x+106,y+2]],'#745648',2);
    for(let i=0;i<4;i++) {
      rect(c,x+10+i*6,y+11,3,18,'#1f1a20');
      rect(c,x+11+i*6,y+27,2,2,bronze);
    }
    for(let i=0;i<24;i++)rect(c,x+rand()*117,y+rand()*82,2+rand()*8,2,rand()>.5?'#753d2288':'#e79c5422');
  }
  for(let y=78;y<room.worldH;y+=224) {
    const spine=[[-50,y],[380,y],[437,y+57],[695,y+57],[762,y-10],[951,y-10],[1018,y+57],[1544,y+57],[1601,y],[room.worldW,y]];
    for(const [w,tint] of [[37,black],[31,'#876551'],[26,iron],[19,'#6f4939'],[12,'#483533'],[3,'#211b1e']])line(c,spine,tint,w);
  }
  roads(c,layout,[[black,16],['#86553a',9],['#332727',5],['#645149',0],['#75635a',-12]]);
  laneDetails(c,layout,(ctx,l,r,id)=>{
    for(let x=28;x<l-24;x+=32) {
      line(ctx,[[x,-r+4],[x,r-4]],'#31282994',2);
      for(const s of [-1,1]) {
        rect(ctx,x-9,s*(r-8)-3,19,6,iron);
        rect(ctx,x-8,s*(r-8)-2,16,2,x%96===28?'#eabb87':'#9e7a5a');
      }
    }
    if(id==='chocks'||id==='stern') {
      line(ctx,[[0,0],[l,0]],'#5fdede31',11);
      line(ctx,[[0,0],[l,0]],'#98f8faa1',2);
    }
  });
  for(let i=0;i<5000;i++)rect(c,rand()*room.worldW,rand()*room.worldH,1+rand()*8,1,'#24121845');
  shade(c,layout,'#160d0a99');
  for(const b of layout.landmarks)if(b.kind==='plinth'&&!b.id.startsWith('outer-'))furnace(c,b,rand);
  for(const [x,y] of [[820,580],[1092,560],[363,531],[756,241],[1375,187]])glow(c,x,y,135,'#ff7b262f');
  c.restore();
}
function brace(c,x,h,s,w) {
  c.save();c.translate(x,0);c.scale(s,1);
  const pts=[[0,-9],[0,-h*.67],[w*.73,-h*.8],[w*1.22,-h]];
  for(const [d,tint] of [[1.13,black],[1,bronze],[.78,steel],[.61,'#956b4b'],[.42,'#49302a'],[.19,black]])line(c,pts,tint,w*d);
  line(c,[[w*.5,-12],[w*.5,-h*.66],[w*1.2,-h*.8],[w*1.68,-h*.98]],rimLight,2);
  for(let i=0;i<4;i++)panels(c,-w*.61,-19-i*h*.14,w*1.22,10,steel,'#b58759');
  boxLight(c,-w*.3,-h*.65,w*.6,5,amber);
  c.restore();
}
function planet(c) {
  for(const s of [-1,1]) {
    brace(c,s*121,219,-s,29);
    brace(c,s*89,176,-s,20);
    const pts=[[s*129,-52],[s*112,-105],[s*81,-105]];
    line(c,pts,black,20);line(c,pts,bronze,14);line(c,pts,rimLight,3);
  }
  glow(c,0,-134,147,'#ff814384');
  c.save();c.translate(0,-136);c.rotate(-.27);
  oval(c,0,0,104,30,null,'#ffb558',3);
  oval(c,0,0,62,62,blend(c,0,-60,0,120,'#fff4c4','#ff8637','#84301e','#3d2321'),amber,3);
  c.save();c.clip();
  const rand=random(3972);
  for(let i=0;i<210;i++) {
    const y=rand()*122-62;
    rect(c,rand()*126-66,y,6+rand()*24,rand()*6,rand()>.45?'#ffe98566':'#99362066');
  }
  for(let j=0;j<4;j++) {
    const x=-33+j*20;
    const crack=[[x,-64],[x+7,-30],[x-8,-10],[x+14,21],[x-4,38],[x+13,60]];
    line(c,crack,'#55211381',6);
    line(c,crack,j%2?amber:'#ffec90',2);
  }
  for(let y=-60;y<=60;y+=5)rect(c,-65,y,130,1,'#33131869');
  c.restore();
  arc(c,0,0,104,30,0,Math.PI,'#fff1c1',3);
  arc(c,0,0,111,40,.75,2.4,amber,2);
  oval(c,0,0,70,70,null,'#ffedab9e',1);
  for(let j=0;j<48;j++) {
    rect(c,-1,-73,2,j%6?3:8,'#ffcd70');
    c.rotate(tau/48);
  }
  c.restore();
  metal(c,-142,-51,284,49,10,bronze);
  metal(c,-115,-46,230,42,8,iron);
  for(let i=-5;i<=5;i++) {
    panels(c,i*19-9,-42,18,31,steel,rimLight);
    rect(c,i*19-4,-35,7,18,black);
  }
  metal(c,-53,-54,106,42,7,black,'#ab7c53');
  for(let i=-10;i<=10;i++)rect(c,i*4,-28,3,-4-13*Math.cos(i*.5)**2,cyan);
  boxLight(c,-41,-21,82,4,cyan);
}
function helm(c,w) {
  metal(c,-w/2,-75,w,71,12,bronze);
  for(let i=-1;i<=1;i++) {
    c.save();c.translate(i*w*.29,-84+Math.abs(i)*16);c.rotate(i*.23);
    metal(c,-26,-55,52,118,6,steel);
    metal(c,-24,-52,48,107,6,'#12505aaa',cyan);
    oval(c,0,-22,16,16,null,cyan);
    oval(c,0,-22,6,6,'#51e4c4',paper);
    for(let j=0;j<9;j++) {
      const y=j*5;
      rect(c,-16,y,3,2,i===0?orange:paper);rect(c,-8,y,17+8*Math.cos(j+i),2,cyan);
    }
    c.restore();
  }
  metal(c,-w/2,-32,w,30,6,iron);
  for(let x=12-w/2;x<w/2-9;x+=17)boxLight(c,x-4,-19,8,4,amber);
  glow(c,0,-86,93,'#5bffff53');
}
function miningSprite(c,b) {
  const {id,w}=b;
  if(id==='orrery')planet(c);
  else if(id==='helm')helm(c,w);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      brace(c,s*47,95,-s,13);
      boxLight(c,s*46-5,-42,10,9,b.opened?cyan:red);
      if(!b.opened) {
        metal(c,s<0?-42:0,-75,42,72,5,bronze);
        for(let i=0;i<5;i++)panels(c,s<0?-39:3,-70+i*12,36,11,steel,rimLight);
      }
    }
    if(!b.opened) {
      oval(c,0,-39,23,23,iron,black,3);
      oval(c,0,-39,15,15,black,orange,3);boxLight(c,-8,-42,16,5,red);
    }
  } else {
    const tall=['piston','tower','rig','split'].includes(id);
    const h=tall?161:97;
    metal(c,-w/2,-h*.6,w,h*.6,9,steel);
    const n=Math.max(Math.floor(w/39),1), d=w/n;
    for(let i=0;i<n;i++) {
      const s=i<n/2?-1:1;
      const x=(i+.5-n/2)*d;
      const len=h-12*Math.abs(i-(n-1)/2);
      if(n===1||i===0||i===n-1)brace(c,x,len,-s,Math.min(26,d*.5));
      else {
        metal(c,x-16,-len,32,len-5,8,bronze);
        metal(c,x-12,9-len,24,len-27,5,black);
        const piston=blend(c,x-9,0,18,0,'#805b3b','#ffe39b','#c05323','#602e1f');
        rect(c,x-9,12-len,18,len-34,piston);
        for(let k=0;k<6;k++)panels(c,x-15,-len+20+k*10,30,9,steel,rimLight);
        boxLight(c,x-9,-len+5,18,4,cyan);
      }
    }
    if(n>=3) {
      metal(c,-w*.42,-49,w*.84,32,5,black);
      for(let x=-w*.35;x<w*.36;x+=9)rect(c,x,-43,5,19,bronze);
      for(let i=-1;i<=1;i++)boxLight(c,i*w*.29-11,-29,22,4,i===0?cyan:orange);
    }
  }
}

// Cache only the fixed ironwork. The drums and the orbital marker stay
// in local coordinates so they inherit occlusion and camera transforms.
const frames=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time=0,{player,reducedMotion}={})=>{
    if(b.kind==='plinth' && draw!==holdSprite)return;
    const foot=b.y+b.h/2;
    ctx.save();ctx.translate(b.x,foot+FOOT);
    if(player && player.y<foot && player.y>foot-265 && Math.abs(player.x-b.x)<b.w/2+21)ctx.globalAlpha*=.35;
    if(!b.opened)oval(ctx,0,-9,b.w*.54,18,'#060b1896');
    let group=frames.get(ctx);
    if(!group||group.draw!==draw) {
      group={draw,images:new Map()};
      frames.set(ctx,group);
    }
    const key=b.opened?'open':b.id;
    const mid=Math.ceil(b.w/2)+52,top=b.id==='sky'?68:278;
    let layer=group.images.get(key);
    if(!layer&&ctx.canvas?.ownerDocument) {
      const tile=ctx.canvas.ownerDocument.createElement('canvas');
      tile.width=2*mid;tile.height=top+35;
      const brush=tile.getContext('2d');
      if(brush) {
        brush.translate(mid,top);
        draw(brush,b);
        layer=tile;
        group.images.set(key,layer);
      }
    }
    if(layer)ctx.drawImage(layer,-mid,-top);
    else draw(ctx,b);
    const t=reducedMotion?0:time;
    if(b.id==='derrick')for(const s of [-1,1])wheel(ctx,s*58,-163,24,s*t*.45);
    if(b.id==='orrery') {
      ctx.translate(0,-136);ctx.rotate(-.27);
      const x=104*Math.cos(t*.84),y=30*Math.sin(t*.84);
      glow(ctx,x,y,18,'#9bfffcac');oval(ctx,x,y,5,5,cyan,paper);
    }
    ctx.restore();
  };
}
function holdAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const [x,y] of [[145,500],[1174,760],[598,563],[1560,309],[967,870]]) {
    for(let i=0;i<6;i++) {
      const f=(t*.22+i/6)%1;
      c.globalAlpha=.6*(1-f);
      glow(c,x+35*Math.sin(i+f*2),y-92*f,24+47*f,'#d7f0dd69');
    }
  }
  c.restore();
}
function transitAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks)if(['terrace','lagoon','view'].includes(b.id)) {
    for(let i=0;i<5;i++) {
      const u=(t*(41+7*i)+b.w*.2*i)%(b.w-56);
      const x=b.x+(i%2?-1:1)*(u-b.w/2+28),y=b.y+i*6-18;
      rect(c,x-4,y,12,3,ivory);rect(c,x,y,5,2,cyan);
      rect(c,x+(i%2?7:-18),y+1,14,1,'#73fdfaa2');
    }
  }
  c.restore();
}
function miningAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks)if(['sky','scar','bridge'].includes(b.id)) {
    for(let i=0;i<38;i++) {
      const f=(t*(.09+i*.005)+i*.511)%1;
      const x=b.x-b.w*.5+(i*137)%b.w+24*Math.sin(f*3+i);
      c.globalAlpha=1-f;
      rect(c,x,b.y+12-f*122,2,i%5?2:6,amber);
    }
  }
  c.restore();
}

export default {
  Alien:{
    plan:hold,ground:holdGround,prop:painter(holdSprite),air:holdAir,
    brief:'Lire la soute depuis le rail des chariots au sud. La travée centrale mène sous le treuil entre cuves et broyeur. À l’ouest le couloir des monte-charges contourne la grille de chargement. Au nord une passerelle en escalier rejoint le balcon. Séparer le platelage vert huile, les flèches ambre, la vapeur, les caisses et les chaînes de levage.',
    sprites:{
      derrick:'Treuil de la baie 08. Portique jaune usé, traverse ajourée, chaînes jumelles sur tambours noirs, trois caisses sous le palan et feux de position rouges.',
      cells:'Réserve cryogénique. Ranger des cuves étroites de verre vert dans une coque sombre, sangles et témoins minuscules sous chaque capsule.',
      crusher:'Broyeur de vrac. Trois roues à huit rayons sur un mur de conduites bridées avec un bandeau de sécurité ocre au ras du sol.',
      cage:'Fret en attente. Empiler en quinconce des caissons pétrole et rouille à panneaux nervurés, verrous extérieurs et étiquettes claires.',
      duct:'Collecteur de vapeur. Long faisceau de tuyaux à brides derrière une grille de récupération, éclairage sale entre les renforts.',
      sky:'Prise d’air de la coursive haute. Aligner vingt grilles basses à ailettes verticales sur toute la largeur du fond de cale, cadre gris olive piqué de rivets et interstices noirs.',
      tag:'Lot de consignation. Deux larges caissons superposés devant le décrochement de la passerelle nord, couvercle brun au-dessus du coffre bleu acier, barres de verrouillage et fiches ivoire.',
      coil:'Serpentin de refroidissement. Faisceau court de cinq tubes aux reflets vert-de-gris, traverses boulonnées, petite grille rectangulaire et liseré noir et jaune sous les conduites.',
      ballast:'Pompe de ballast. Une seule grande roue sombre devant trois conduites hautes sous brides. Poser les deux voyants couleur miel au-dessus du moyeu et rayer le socle de jaune.',
      hook:'Mât de renvoi tribord. Grande poulie de fonte sous un feu ambre, trois câbles sombres descendant face au montant de laiton jusqu’au sabot de sécurité.',
      hoist:'Monte-charge bâbord. Colonne large à colliers d’acier, roue à rayons presque aussi large que le bâti et réglette lumineuse au sommet, trois brins noirs sous le tambour.',
      cold:'Réserve de la chambre froide. Paire de coffres compacts superposés, rainures profondes au centre des portes, agrafes extérieures et rectangles de papier pâle sur le métal bleuté.',
      muster:'Aération du poste de rassemblement. Batterie basse de quatre cylindres serrés derrière une grille de fonte, témoins orangés sous les bagues et marquage de danger à la base.',
      axle:'Palier extérieur du sas. Petite roue à huit branches logée dans une colonne ocre trapue, moyeu d’acier cerclé de jaune pâle à gauche de l’écoutille.',
      drum:'Tambour de rappel. Sur la droite du passage, jante sombre et noyau clair en saillie sur un pied court renforcé par des colliers et une traverse rayée.',
      pass:'Écoutille de chargement. Fermée, grille basse avec roue de verrouillage et chevrons jaunes entre les montants. Ouverte, remonter la grille et passer les deux veilleuses au vert.'
    }
  },
  'Mass Effect':{
    plan:transit,ground:transitGround,prop:painter(quaySprite),air:transitAir,
    brief:'Depuis le médaillon de dépose, longer les baies donnant sur le trafic des niveaux inférieurs. La navette à l’ouest et le panneau des départs à l’est encadrent la verrière. Deux ailes obliques montent vers les terrasses de la corniche. Détacher les tours en contrebas, les reflets du verre, les quais à liseré blanc et les bosquets suspendus.',
    sprites:{
      terminal:'Hall de correspondance. Coiffe vitrée bleu lagon, quatre ailettes blanches élancées et balise de navigation ronde au-dessus des portes alignées.',
      shuttle:'Navette de liaison. Fuselage blanc effilé vers la droite, verrière marine, ailes rejetées vers trois propulseurs turquoise sur un socle lenticulaire.',
      board:'Départs interstellaires. Sur un socle ovale, trois piliers à affichage vertical encadré d’ivoire, horaires en petits traits bleus et ambre.',
      cascade:'Bassin des arrivées. Cinq lames d’eau sur un mur de verre en partie caché par un arbre émeraude, haute voile blanche à droite.',
      antennas:'Balise d’approche. Deux antennes en lames recourbées, de hauteurs différentes, traversées par un anneau lumineux horizontal.',
      garden:'Jardin de la corniche. Un arbre central haut et deux cimes latérales plus basses sur une vasque lenticulaire blanche. Superposer les frondaisons turquoise et les éclats de vert tendre.',
      basin:'Bosquet de la rampe ouest. Vasque basse et large au bord bleu lumineux, trois troncs coudés, feuillage vert d’eau en étages laissant voir la couronne claire du socle.',
      tree:'Arbre du quai ouest. Tronc fourchu isolé dans une jardinière ovale étroite, petites masses de feuilles émeraude aux sommets clairs débordant à peine du rebord blanc.',
      frond:'Arbre de la jetée diplomatique. Couronne en bouquets arrondis de vert profond et de jade, tronc sombre élancé au centre d’un large anneau de céramique blanche sur fond bleu.',
      left:'Ailette intérieure du filtre. Sur un socle de verre et d’ivoire, dresser une lame courbée vers la gauche, rainure cyan et trois évents bleus au pied.',
      right:'Ailette extérieure du filtre. Pylône blanc à pointe rejetée vers la droite, tranche bleu acier et guide lumineux turquoise jusqu’au socle ovale du contrôle.',
      pass:'Filtre de transit. Fermé, écran holographique orange strié et médaillon d’arrêt entre des lames blanches. Ouvert, retirer le champ et allumer deux témoins cyan.'
    }
  },
  'Dead Space':{
    plan:mining,ground:miningGround,prop:painter(miningSprite),air:miningAir,
    brief:'Sur le pont minier, le ruban cyan du couloir axial sépare deux regards sur la fournaise. Au nord la galerie de contrôle suit des coudes sous les nervures. Passer par la dérivation extérieure à tribord si le sas de maintenance est fermé. Isoler les tôles brunes piquées, les regards brûlants, les paires de contreforts et la projection orbitale.',
    sprites:{
      orrery:'Table d’extraction. Globe de roche ambrée fissuré sur une console en arc, double orbite penchée, curseur bleu et quatre grandes côtes de métal patiné.',
      helm:'Poste de pilotage. Triptyque de plaques translucides en éventail avec mire circulaire et télémétrie cyan, pieds de cuivre sur un bandeau de diodes orange.',
      rig:'Banc de vérins. Deux tiges incandescentes sous des colliers de fonte serrés, flanquées de bras de retenue repliés vers le sommet.',
      tower:'Tour de traction. Trois vérins verticaux entre deux nervures coudées et large prise d’air au pied, finitions cuivre rougi et éclats cyan.',
      cutter:'Coupe-circuit. Nervure isolée à coude double, étriers empilés sur la base et témoin ambre enchâssé sous le premier coude.',
      piston:'Presse de bâbord. Paire de vérins cuivrés dressés entre deux montants à pans coupés, colliers resserrés en tête et grille noire à trois voyants au ras du pont.',
      crown:'Couronne de serrage. Large bloc bas au bord de la galerie nord, un piston central enchâssé entre deux épaules de métal brun, rangée de dents sous les diodes ambre et cyan.',
      split:'Séparateur de minerai. Grand cylindre unique au cœur incandescent, capuchon cyan et bagues de maintien épaisses, double armature de bronze rabattue vers la tête du vérin.',
      duct:'Conduit de la vigie. Deux côtes proches l’une de l’autre repliées vers la ligne médiane, supports trapus sur une boîte en tôle sombre, lumières orange à la naissance des coudes.',
      west:'Étai du passage bâbord. Sur un caisson large et bas, écarter deux pieds à bagues brunes dont les extrémités se rejoignent au-dessus d’une ouverture obscure.',
      east:'Étai de la dérivation tribord. Deux bras épais presque jointifs au sommet, rebords de cuivre clair et voyants dorés à mi-hauteur, semelle rectangulaire aux coins coupés.',
      anchor:'Ancrage intérieur du sas. Montant très étroit incliné à droite au sommet, âme noire et quatre bagues aux arêtes de cuivre usées. Conserver un jour autour de la pointe.',
      block:'Butée du sas. Bloc d’acier bas et large sous une seule nervure recourbée vers la droite, face nervurée, témoin ambré encastré et quatre étriers boulonnés.',
      pass:'Sas de maintenance. Deux battants à plaques superposées fermés par un disque orange sous des arcs de métal brut. Ouvert, effacer les battants et allumer les diodes cyan sur les deux piliers.'
    }
  }
};
