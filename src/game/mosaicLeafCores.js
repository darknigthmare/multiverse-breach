// The viaducts of Ame, the intact stadium and the broken eastern approach
// keep independent collision plans. LeafEras paints the weather, rail shadows
// and rents in the pavement on top of these surfaces.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround, drawBiomeAir } from './mosaicBiomeGround.js';

const rain='Naruto Shippuden';
const arena='Boruto: Naruto Next Generations';
const scars='Boruto: Two Blue Vortex';
const flow=(name,...pins)=>run(...STREET_ROUTES[name].slice(3),...pins);

function ame() {
  const high=[[180,245],[316,245],[431,130],[632,130],[776,274],[1016,274],
    [1116,174],[1316,174],[1396,254],[1578,254],[1740,245]];
  return {
    landmarks:[
      block('inlet','plinth',236,415,166,178),
      block('pump','turbine',549,405,162,183),
      block('needle','stacks',851,437,268,159),
      block('bell','turbine',1166,401,165,204),
      block('drydock','kiosk',1378,449,110,97),
      block('spillway','plinth',1624,400,117,166),
      block('chimney','stacks',905,131,171,89),
      block('cistern','turbine',565,224,132,68),
      block('tanks','stacks',170,655,163,172),
      block('canal','plinth',590,906,273,104),
      block('pool','plinth',1255,924,309,99),
      block('floodgate','kiosk',254,916,161,96),
      block('valve','turbine',1633,652,76,108),
      block('pass','gate',1740,652,119,42),
      block('gauge','turbine',1844,652,77,108)
    ],
    paths:[
      path('drip',63,...high),
      path('gallery',82,[180,245],[64,361],[64,779],[97,812],[1740,812],[1740,245]),
      path('rainwalk',72,[64,554],[655,554],[718,617],[1005,617],[1070,552],[1510,552],[1608,509],[1740,509]),
      path('aqueduct',58,[316,245],[397,326],[397,812]),
      path('ramp-a',53,[632,130],[672,236],[672,571]),
      path('ramp-b',53,[1016,274],[1033,294],[1033,589]),
      path('drain',48,[1316,174],[1284,245],[1284,552]),
      path('lift',66,[1510,254],[1510,552],[1510,812],[1510,1040]),
      path('sieve',83,[820,617],[820,1040]),
      path('corridor',58,[97,812],[97,975],[180,1040],[1740,1040],[1740,812]),
      path('jetty',60,[397,812],[397,1040]),
      path('quay',54,[397,812],[565,715],[655,554]),
      path('mooring',52,[1284,552],[1284,733],[1205,812]),
      path('siphon',49,[1070,552],[1070,749],[1007,812])
    ],
    sites:[site('A',1740,245,'Sonde d’amont','Upstream sensor'),site('B',180,1040,'Écluse des pluies','Rain lock')],
    flow:flow(rain,high[1],high[3],high[4],high[6],high[9])
  };
}

function exams() {
  const crown=[[180,245],[340,245],[456,361],[658,361],[807,212],[1045,212],
    [1190,357],[1396,357],[1525,228],[1644,228],[1740,245]];
  return {
    landmarks:[
      block('grandstand','stacks',851,434,288,164),
      block('booths','kiosk',555,455,168,91),
      block('screen','kiosk',1223,452,190,101),
      block('dojo','stacks',552,192,182,132),
      block('east-dojo','stacks',1214,186,172,137),
      block('station','kiosk',904,101,252,117),
      block('tram','turbine',285,427,154,93),
      block('annex','stacks',1630,406,142,136),
      block('lamps','turbine',97,540,60,106),
      block('pass','gate',180,540,98,38),
      block('lockers','turbine',266,545,66,100),
      block('trees','planter',231,910,158,121),
      block('west-bank','stacks',608,914,238,93),
      block('east-bank','stacks',1250,906,240,92),
      block('market','kiosk',1619,673,123,88)
    ],
    paths:[
      path('crown',64,...crown),
      path('ticket',65,[180,245],[115,357],[115,451],[180,475],[180,812],[119,812],[115,893],[115,975],[180,1040],[1740,1040],[1740,245]),
      path('plaza',93,[342,569],[1740,569]),
      path('quays',84,[180,812],[1740,812]),
      path('ticket-hall',53,[456,361],[410,407],[410,501],[342,569],[342,812]),
      path('west-arc',64,[658,361],[658,569],[658,707],[708,812]),
      path('east-arc',65,[1045,212],[1059,315],[1059,569],[1059,707],[1009,812]),
      path('lower-arc',62,[708,812],[820,864],[1009,812]),
      path('exam',86,[820,569],[820,1040]),
      path('podium',66,[1396,357],[1436,397],[1436,812],[1436,1040]),
      path('signal',55,[115,357],[340,357],[340,245]),
      path('locker-room',60,[180,674],[342,674],[658,674]),
      path('plum',55,[405,812],[405,1040]),
      path('garden',45,[820,864],[1002,864],[1064,926],[1064,1040]),
      path('campus',48,[1740,569],[1472,569],[1436,605])
    ],
    sites:[site('A',240,674,'Accès des équipes','Team entrance'),site('B',1644,228,'Dernier tram','Last tram')],
    flow:flow(arena,crown[1],crown[3],crown[4],crown[6],crown[8])
  };
}

function aftermath() {
  const alley=[[180,245],[180,371],[315,371],[460,226],[661,226],[736,151],
    [884,151],[976,243],[1175,243],[1270,148],[1430,148],[1595,313],[1740,313],[1740,245]];
  return {
    landmarks:[
      block('scar','stacks',822,436,243,156),
      block('fragment','stacks',1030,452,84,108),
      block('ruin','stacks',1244,459,212,108),
      block('fallen','turbine',542,421,146,153),
      block('car','kiosk',267,179,156,78),
      block('rail','turbine',271,491,177,116),
      block('hazard','kiosk',1128,134,119,90),
      block('rubble','plinth',1643,440,108,140),
      block('split','plinth',607,926,190,68),
      block('bank','stacks',1211,916,283,94),
      block('seal','kiosk',274,917,183,102),
      block('beacon','turbine',1438,434,59,109),
      block('pass','gate',1510,434,79,46),
      block('relay','turbine',1568,434,30,108),
      block('blossom','planter',1626,677,126,85)
    ],
    paths:[
      path('claw',60,...alley),
      path('severed',65,[180,371],[95,456],[95,852],[95,982],[168,1040],[1740,1040],[1740,245]),
      path('triage',82,[95,589],[652,589],[795,578],[1084,578],[1180,630],[1426,630],[1510,546],[1740,546]),
      path('bypass',56,[315,371],[413,371],[413,589],[413,1040]),
      path('scaffold',60,[661,226],[661,589]),
      path('broken-tram',68,[884,151],[884,278],[1104,278],[1104,589]),
      path('east-lock',47,[1510,228],[1510,546],[1510,812],[1510,1040]),
      path('concourse',77,[95,812],[413,812],[560,771],[820,771],[1010,812],[1740,812]),
      path('spiral',65,[413,589],[561,589],[720,748],[720,846],[820,946],[820,1040]),
      path('spectators',57,[1010,812],[1010,1040]),
      path('ruin-lane',54,[1180,630],[1180,714],[1082,812]),
      path('sapling',56,[1426,630],[1426,812],[1426,1040]),
      path('shelter',60,[180,245],[95,245],[95,456]),
      path('scarred-arc',66,[820,946],[923,843],[923,748],[1084,578])
    ],
    sites:[site('A',180,245,'Abri des voies','Track shelter'),site('B',1740,1040,'Dalle rescapée','Surviving slab')],
    flow:flow(scars,alley[2],alley[4],alley[6],alley[8],alley[10])
  };
}

const ink='#101c32', pale='#ffe8b7', jade='#67fff2', red='#dc4d3e';
const tau=2*Math.PI;
const {floor,sin,cos}=Math;
function box(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(floor(x),floor(y),Math.ceil(w),Math.ceil(h));
}
function ring(c,x,y,w,h,fill,edge,width=1) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
  if(fill) { c.fillStyle=fill;c.fill(); }
  if(edge) { c.strokeStyle=edge;c.lineWidth=width;c.stroke(); }
}
function draw(c,pts,color,width=0) {
  c.beginPath();
  for(const [x,y] of pts) c.lineTo(x,y);
  if(width) { c.strokeStyle=color;c.lineWidth=width;c.stroke(); }
  else { c.fillStyle=color;c.fill(); }
}
function halo(c,x,y,r,tone) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tone); g.addColorStop(1,tone.slice(0,7)+'00');
  box(c,x-r,y-r,r*2,r*2,g);
}
function windows(c,x,y,n,m,step,tint,k=0) {
  for(let i=0;i<n;i++) for(let j=0;j<m;j++) {
    const u=x+i*step, v=y+j*11;
    box(c,u,v,step-2,9,ink);
    box(c,u+1,v+1,step-5,6,(i*19+j*7+k)%5<2?tint:'#294258');
    box(c,u+2,v+2,1,4,'#ffe9c572');
  }
}

// The water basins have the same edges as their collision rectangles.
// A landing and a sluice occupy the bank nearest the player.
function water(c,b) {
  const {w,h}=b;
  const x=b.x-w/2,y=b.y-h/2;
  box(c,x,y,w,h,ink); box(c,x+3,y+3,w-6,h-6,'#54b7cf');
  box(c,x+7,y+6,w-14,h-12,'#103855');
  for(let i=0;i<w-24;i+=14) {
    const d=floor(.55*h*Math.abs(sin(i+13)));
    box(c,x+9+i,y+8,15,d,'#265b77');
    for(let j=9;j<d;j+=9) box(c,x+i+10,y+j,7,3,(j/3)%2?jade:'#ffa354');
  }
  for(let j=0;j<h-12;j+=5) {
    const u=x+9+(j*19)%(w-47);
    box(c,u,y+8+j,20+j%15,2,j%2?'#9df4ff':'#30859c');
  }
  for(const k of [x+12,x+w-24]) {
    box(c,k,y,9,h,ink); box(c,k+2,y,3,h,'#8bdcea');
    for(let j=0;j<h-9;j+=27) box(c,k-2,y+j,13,6,'#436983');
  }
}

function terrain(c,d,layout) {
  drawBiomeGround(c,d,layout);
  c.save();
  c.translate(0,FOOT);
  const wet=d.universe===rain, broken=d.universe===scars;
  for(const b of layout.landmarks) {
    if(b.id.startsWith('outer-')) continue;
    if(wet&&b.kind==='plinth') water(c,b);
    else if(!wet) {
      halo(c,b.x,b.y,b.w*.87,broken?'#2a192fc0':'#724141b3');
      if(!broken) continue;
      for(let j=0;j<20;j++) {
        const x=b.x-b.w*.53+(j*17)%(b.w+6), y=b.y+b.h*.5+sin(j*3.47)*22;
        box(c,x,y,6+j%8,5,ink);box(c,x,y-3,5+j%8,5,j%3?'#957473':'#aaa1a8');
      }
    }
  }
  c.lineCap=c.lineJoin='round';
  for(const [offset,color] of [[7,wet?'#264862':broken?'#433d53':'#743b35'],
    [1,wet?'#68a8b7':broken?'#a1a0ae':'#ffb460'],[-5,wet?'#335c70':broken?'#645a69':'#b77857']]) {
    for(const lane of layout.paths) if(!lane.id.startsWith('outer-')) draw(c,lane.points,color,lane.width+offset);
  }
  c.lineCap='butt';
  for(const lane of layout.paths) if(!lane.id.startsWith('outer-')) {
    c.setLineDash([2,wet?10:29]);
    draw(c,lane.points,wet?'#0c2847a3':'#3118385f',lane.width-11);
    c.setLineDash([]);
    for(let i=1;i<lane.points.length;i++) {
      const [x,y]=lane.points[i-1],[u,v]=lane.points[i];
      const len=Math.hypot(u-x,v-y);
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      for(const side of [-1,1]) {
        const a=side*(lane.width*.5-10);
        for(let t=34;t<len-25;t+=42) {
          if(broken&&floor(t/42)%3===1) continue;
          box(c,t,a,19,4,wet?ink:'#f3ce9c');
          if(wet)box(c,t+2,a+1,14,2,jade);
        }
      }
      c.restore();
    }
  }
  if(!wet) {
    // The enamel outer arc of the examination court survives the breach.
    for(let j=0;j<52;j++) {
      const a=j*tau/52;
      if(j%13===0 || (broken && (j%3===0 || j>28&&j<45))) continue;
      const x=820+201*cos(a), y=760+116*sin(a);
      c.save();c.translate(x,y);c.rotate(a-Math.PI/2);
      box(c,-8,-4,17,8,ink);box(c,-7,-4,14,6,broken?'#998193':j%3?'#fff3c1':'#ec683f');
      c.restore();
    }
  }
  c.restore();
}

function pipe(c,x,y,w,h,copper=false) {
  const dark=copper?'#743e35':'#325064',mid=copper?'#e57f46':'#6393a2';
  box(c,x-2,y-2,w+4,h+4,ink);box(c,x,y,w,h,dark);
  box(c,x+1,y,w*.66,h,mid);box(c,x+2,y,2,h,copper?'#ffd998':'#a9edef');
  for(let dy=2;dy<h-4;dy+=36) {
    box(c,x-3,y+dy,w+6,7,ink);box(c,x-2,y+dy,w+4,4,mid);
    box(c,x-1,y+dy,w+3,1,pale);
  }
}
function hatch(c,x,y,r) {
  ring(c,x,y,r,r,'#172842','#638fa1',4);
  ring(c,x,y,r*.78,r*.78,null,'#f57847',3);
  c.save();c.translate(x,y);
  for(let i=0;i<6;i++) {box(c,-1,-r*.78,3,r*.78,'#f57847');c.rotate(tau/6);}
  ring(c,0,0,4,4,pale);c.restore();
}

function spire(c,x,h,r) {
  c.save();c.translate(x,0);
  box(c,-r,-h,2*r,h,ink);
  box(c,2-r,4-h,2*r-4,h-11,'#385976');
  box(c,2-r,4-h,r*.35,h-11,'#648997');
  box(c,r*.35,4-h,r*.59,h-11,'#192a46');
  windows(c,5-r,13-h,floor((r*2-6)/9),floor((h-23)/11),9,'#ffb462',x);
  for(let q=0;q<3;q++) {
    const v=-h+3+q*floor(h*.28);
    box(c,-r-6,v,2*r+12,9,ink);box(c,-r-5,v,2*r+10,5,'#578299');
    box(c,-r-5,v,2*r+9,1,'#97dce6');
  }
  ring(c,0,-h,r+5,7,'#6993aa',ink,3);ring(c,0,-h,r-4,4,ink);
  box(c,-3,-h-42,6,46,ink);box(c,-2,-h-42,2,43,'#a8c8d6');
  box(c,-7,-h-30,14,3,'#e57457');
  halo(c,0,-h-42,18,'#ff5233cc');box(c,-2,-h-44,5,4,'#fff291');
  c.restore();
}
function sluice(c,b) {
  const r=b.w/2;
  if(b.kind==='plinth') {
    // Small bridge gear independent of the water layer.
    for(let u=-r+17;u<r-7;u+=31) {
      box(c,u-4,-23,10,24,ink);box(c,u-2,-22,4,21,'#72aec0');
      box(c,u-5,-23,12,4,'#ffac66');
    }
    box(c,12-r,-16,b.w-22,5,'#24627e');box(c,12-r,-16,b.w-22,2,jade);
    return;
  }
  if(b.kind==='gate') {
    for(const s of [-1,1]) {
      pipe(c,s*(r-8)-5,-78,9,78,true);
      box(c,s*(r-8)-6,-83,12,7,b.opened?jade:'#fc8647');
    }
    if(!b.opened) {
      box(c,12-r,-49,b.w-24,45,ink);
      for(let x=15-r;x<r-12;x+=9) box(c,x,-47,4,39,'#97aebb');
      hatch(c,0,-29,21);
    }
    return;
  }
  if(b.id==='needle') {
    for(const side of [-1,1]) {
      spire(c,side*97,134,25);spire(c,side*64,193,23);
      pipe(c,side*111-6,-135,12,130,true);
      pipe(c,side*87-7,-114,14,111);
    }
    spire(c,0,231,42);
    for(const side of [-1,1]) {
      pipe(c,side*45-7,-192,14,189,true);
      pipe(c,side*23-5,-155,10,151);
      hatch(c,side*66,-54,16);
      draw(c,[[side*42,-161],[side*91,-176],[side*115,-158],[side*92,-147],[side*42,-151]],ink);
      draw(c,[[side*43,-157],[side*90,-172],[side*108,-159]],'#75c2cf',3);
    }
    box(c,-62,-81,124,80,ink);box(c,-57,-78,114,70,'#486f80');
    for(let i=-1;i<=1;i++) {
      box(c,i*27-10,-68,20,61,ink);
      box(c,i*27-6,-62,12,55,'#1c344f');
      box(c,i*27-3,-59,6,46,jade);
    }
    for(let i=0;i<5;i++) {
      box(c,-43-i*4,-12+i*4,86+i*8,6,ink);
      box(c,-43-i*4,-12+i*4,86+i*8,2,'#83a0b0');
    }
  } else if(b.id==='valve'||b.id==='gauge') {
    pipe(c,-13,-98,26,98);hatch(c,0,-50,21);
  } else {
    const height=b.id==='bell'?161:b.id==='chimney'?106:84;
    if(b.id==='pump') {
      spire(c,-37,119,31);spire(c,24,96,39);
    } else spire(c,0,height,r*.71);
    for(const side of [-1,1]) pipe(c,side*(r-14)-7,-height-12,14,height+10,side>0);
    for(let y=-72;y<=-25;y+=20) {
      box(c,3-r,y,b.w-6,13,ink);
      box(c,4-r,y+2,b.w-8,8,'#50879e');
      box(c,4-r,y+2,b.w-8,2,'#b3dce2');
    }
    if(b.id==='drydock'||b.id==='floodgate') windows(c,11-r,-57,floor((b.w-21)/12),4,12,pale);
    else hatch(c,0,-47,Math.min(31,r*.49));
  }
}

function banner(c,x,y,color) {
  box(c,x-2,y,4,43,ink);box(c,x-1,y,1,42,pale);
  draw(c,[[x+2,y],[x+38,y+7],[x+22,y+12],[x+29,y+19],[x+2,y+15]],ink);
  draw(c,[[x+2,y+1],[x+32,y+7],[x+17,y+11],[x+22,y+16],[x+2,y+13]],color);
  box(c,x+8,y+5,4,6,pale);
}

function eaves(c,r,y,broken) {
  const tiles=broken?'#79687c':'#307da1';
  draw(c,[[-r-9,y+8],[-r+14,y-19],[r-14,y-19],[r+9,y+8],[r,y+16],[-r,y+16]],ink);
  draw(c,[[-r-6,y+6],[-r+15,y-16],[r-15,y-16],[r+6,y+6]],tiles);
  for(let i=12-r;i<r-9;i+=9) {
    draw(c,[[i*.88,y-15],[i,y+5]],'#1c3550',4);
    draw(c,[[i*.88+2,y-15],[i+2,y+5]],broken?'#af9f9f':'#a2e8e7',2);
  }
  box(c,-r-4,y+7,2*r+8,5,broken?'#814752':red);
  box(c,-r-4,y+8,2*r+8,2,broken?'#a16a64':pale);
}
function monitor(c,x,y,r,broken) {
  const color=broken?'#cc839b':'#9af9f1';
  box(c,x-r-4,y-4,r*2+8,58,ink);
  box(c,x-r,y,r*2,50,broken?'#27253b':'#145584');
  for(let j=2;j<50;j+=4) box(c,x-r,y+j,r*2,1,'#73f4e845');
  for(const s of [-1,1]) {
    const u=x+s*(r*.69);
    ring(c,u,y+22,13,13,ink,s>0?'#ff8b67':color,3);
    box(c,u-5,y+20,10,5,s>0?'#ff8b67':color);
    if(!broken||s<0) box(c,u-2,y+17,4,11,pale);
    for(let i=0;i<7;i++) box(c,u-13+i*4,y+40,3,3,i<4?color:ink);
  }
  for(let j=0;j<3;j++) {
    box(c,x-8,y+11+j*11,16,6,color);box(c,x-5,y+12+j*11,12,2,ink);
  }
  if(broken) {
    draw(c,[[x+10,y-4],[x+1,y+16],[x+10,y+21],[x-10,y+55]],ink,4);
    for(let i=0;i<7;i++)box(c,x+15+(i*19)%(r-37),y+i*7,16,3,i%2?ink:'#db648d');
  }
}

// Ranks of seats form a shallow fan. Several bays have collapsed in the
// last era, exposing stepped concrete and the torn ends of the awning.
function stands(c,r,rows,broken) {
  const n=Math.max(2,floor(r/33)),width=2*r/(2*n+1);
  for(let i=-n;i<=n;i++) {
    const x=i*width, w=width*.5+1;
    const steps=broken&&i>0?Math.max(1,rows-i*2):rows;
    const y=-56+Math.abs(i)*3;
    const top=y-steps*10;
    box(c,x-w,y-8,w*2+1,7-y,ink);
    box(c,x-w+2,y-6,w*2-3,3-y,broken?'#a88f86':'#df995f');
    box(c,x-w+4,y-2,w*2-7,1-y,broken?'#786771':'#f3d09e');
    box(c,x-w+5,y+7,w*2-9,7,'#72495a');
    box(c,x-w+7,y+9,w*2-14,4,broken?'#534958':'#f16240');
    box(c,x-w+2,-9,w*2-3,9,'#674350');
    if(i%2!==0) {
      box(c,x-9,y+20,19,-y-19,ink);
      box(c,x-5,y+24,10,-y-27,broken?'#565479':'#62c6cd');
    }
    for(let j=0;j<steps;j++) {
      const v=y-j*10;
      box(c,x-w,v,2*w+1,12,ink);
      box(c,x-w+1,v,2*w-1,9,broken?'#695e77':'#568499');
      box(c,x-w+1,v,2*w-1,2,broken?'#b4a1a1':'#ded4b3');
      for(let k=4;k<width-3;k+=7) {
        if(broken && (k+j+i)%3!==0) continue;
        const u=x-w+k;
        box(c,u,v+3,5,6,broken?'#8a484b':j%3?'#145178':'#c44c36');
        box(c,u,v+3,5,2,broken?'#b56555':j%3?'#94dcf4':'#ffb96a');
      }
    }
    box(c,x-w,top,5,-top,ink);box(c,x-w,top,2,-top,broken?'#6a5772':'#cd492e');
    if(!broken||i<=0) {
      box(c,x-w,top,2*w,10,ink);box(c,x-w,top+2,2*w,4,broken?'#7b8498':'#abcbd2');
    }
    if(!broken && (i+n)%2===0) banner(c,x-w,top-34,i%3?red:'#2095b5');
  }
}

function tram(c,r,wreck) {
  c.save();
  if(wreck) c.rotate(.125);
  for(const side of [-1,1]) ring(c,side*r*.62,-10,10,10,ink,'#7898ab',3);
  box(c,-r,-69,2*r,58,ink);
  box(c,5-r,-67,2*r-10,52,wreck?'#a397a2':'#fbeac4');
  box(c,7-r,-80,2*r-14,12,ink);box(c,11-r,-78,2*r-22,7,'#5d8195');
  for(let u=11-r;u<r-23;u+=23) {
    box(c,u,-61,20,23,ink);box(c,u+3,-59,13,17,wreck?'#636d87':'#229db5');
    draw(c,[[u+6,-59],[u+12,-59],[u+4,-44]],wreck?'#33374b':'#a9eff0');
    box(c,u,-58,19,3,'#102748');
  }
  box(c,5-r,-35,2*r-10,10,wreck?'#8a4654':'#e24732');
  box(c,8-r,-34,2*r-16,3,wreck?'#946c61':'#ffa63a');
  box(c,-10,-67,20,50,ink);box(c,-8,-65,16,45,'#327084');
  box(c,0,-65,2,45,ink);
  c.restore();
}
function slash(c,x,y,r) {
  c.save();c.translate(x,y);c.rotate(-.63);
  for(let i=-1;i<2;i++) {
    const yy=i*17;
    draw(c,[[-r,yy+11],[-r*.67,yy-5],[0,yy-9],[r*.55,yy-6],[r,yy-15],[r*.83,yy-2],[0,yy+6],[-r*.68,yy+3]],'#100f20');
    draw(c,[[-r*.64,yy],[0,yy-4],[r*.7,yy-6],[r*.45,yy-2],[0,yy+1]],'#4e3b61');
    for(let j=-1;j<2;j++) {
      const u=j*r*.36;
      ring(c,u,yy-1,4,4,ink,i===j?'#ed6596':'#c49fb0',1.7);
      box(c,u-1,yy-3,2,2,pale);
    }
  }
  c.restore();
}

function konoha(c,b,broken) {
  const r=b.w/2;
  const wall=broken?'#a48283':'#ffe6b7', rim=broken?'#594259':'#db5536';
  if(b.kind==='gate') {
    for(const s of [-1,1]) {
      const x=s*(r-6);
      box(c,x-7,-69,15,71,ink);box(c,x-4,-67,9,65,rim);
      box(c,x-2,-63,3,59,pale);box(c,x-9,-72,18,11,ink);
      box(c,x-7,-71,14,7,b.opened?jade:'#ff886b');
    }
    if(!b.opened) {
      box(c,8-r,-51,b.w-16,46,ink);
      for(let y=-46;y<=-14;y+=15) {
        box(c,11-r,y,b.w-22,10,wall);
        for(let x=14-r;x<r-16;x+=17) draw(c,[[x,y],[x+7,y+10]],rim,5);
      }
      if(broken) slash(c,0,-30,39);
    }
    return;
  }
  if(b.id==='grandstand'||b.id==='scar'||b.id.includes('bank')||b.id==='fragment') {
    const main=b.id==='grandstand'||b.id==='scar';
    stands(c,r,main?7:3,broken);
    if(main) {
      if(!broken) eaves(c,r,-139,false);
      else {
        c.save();c.translate(-r*.53,0);eaves(c,r*.46,-139,true);c.restore();
      }
      monitor(c,broken?-29:0,-132,54,broken);
      box(c,-36,-67,72,66,ink);box(c,-28,-66,56,66,rim);box(c,-22,-57,44,55,ink);
      box(c,-19,-54,16,52,'#304d6b');box(c,4,-54,16,52,'#304d6b');
      eaves(c,46,-71,broken);
      for(let j=0;j<4;j++) {
        box(c,-24-j*4,-12+j*4,48+8*j,5,ink);
        box(c,-24-j*4,-12+j*4,48+8*j,2,wall);
      }
    }
    if(broken&&r>50) slash(c,13,-63,r*.87);
  } else if(b.id==='car'||b.id==='tram'||b.id==='fallen') {
    tram(c,r,broken);
    if(broken) slash(c,4,-45,r*.69);
  } else if(b.kind==='turbine') {
    const width=Math.min(r,25);
    for(const s of [-1,1]) {
      const x=width*s*.42;
      box(c,x-3,-106,6,105,ink);box(c,x-1,-102,3,95,'#9b93a5');
    }
    for(let i=0;i<5;i++) {
      const y=-92+i*18;
      draw(c,[[-width*.42,y],[width*.42,y+16]],rim,3);
    }
    for(let x=-r+9;x<r-4;x+=16) for(let j=0;j<2;j++) {
      box(c,x-8,-117+j*16,16,16,ink);
      ring(c,x,-109+j*16,6,6,broken?'#685f7b':pale);
    }
  } else if(b.kind==='planter') {
    for(let j=-1;j<=1;j++) {
      const x=j*r*.61,y=-64+22*Math.abs(j);
      box(c,x-9,y,18,-y,ink);box(c,x-6,y,10,-y,'#785049');
      for(let i=0;i<8;i++) {
        const u=x+21*cos(i*2.7),v=y+21*sin(i*2.7);
        ring(c,u,v,19,14,broken?'#915072':'#337c60',ink,2);
        ring(c,u-3,v-4,14,8,broken?'#d57f9b':'#79c869');
        box(c,u-6,v-8,7,3,broken?'#ffc9a9':'#c2e179');
      }
    }
  } else if(b.kind==='plinth') {
    for(let i=0;i<19;i++) {
      const x=(i*17)%(b.w-21)-r, y=-floor(Math.abs(sin(i*1.7))*48);
      box(c,x,y-19,25,24,ink);box(c,x+1,y-17,21,19,i%2?wall:'#756367');box(c,x+2,y-16,20,3,'#c7afab');
    }
  } else {
    const h=b.kind==='stacks'?129:84;
    box(c,-r,-h,b.w,h,ink);box(c,5-r,7-h,b.w-10,h-13,wall);
    for(let u=12-r;u<r-10;u+=36) {
      box(c,u,8-h,10,h-11,ink);box(c,u+2,9-h,6,h-13,rim);
    }
    eaves(c,r,-h,broken);
    if(b.id==='screen') monitor(c,0,-64,66,false);
    else {
      windows(c,16-r,19-h,floor((b.w-27)/13),h>100?4:2,13,broken?'#6f6574':pale);
      eaves(c,r,-43,broken);
      for(let x=10-r;x<r-25;x+=24) {
        box(c,x,-32,21,18,ink);box(c,x+1,-31,19,16,broken?'#754450':red);
        box(c,x+8,-28,4,9,wall);
      }
    }
    if(broken) slash(c,-6,-52,r*.86);
    else if(r>75) banner(c,4-r,-h-48,'#ec7a38');
  }
}

// One atlas per drawing surface. Only the current era is retained. The
// height includes the rain tower antenna and the collapsed station roof.
const pages=new WeakMap();
function building(c,d,b,time,{player,reducedMotion=false}={}) {
  const wet=d.universe===rain,broken=d.universe===scars;
  const x=b.x, y=b.y+b.h/2, mid=Math.ceil(b.w/2)+58;
  let page=pages.get(c);
  if(!page || page.era!==d.universe) {
    page={era:d.universe,images:new Map()};
    pages.set(c,page);
  }
  const key=b.opened?'pass-open':b.id;
  const render=brush=>wet?sluice(brush,b):konoha(brush,b,broken);
  let img=page.images.get(key);
  if(!img && c.canvas?.ownerDocument) {
    const source=c.canvas.ownerDocument.createElement('canvas');
    source.width=2*mid; source.height=356;
    const brush=source.getContext('2d');
    if(brush) {
      brush.translate(mid,308);render(brush);
      page.images.set(key,source);img=source;
    }
  }
  c.save();
  c.translate(x,y+FOOT);
  if(player && player.y<y) {
    const height=b.id==='needle'?285:b.kind==='plinth'?75:173;
    const gap=Math.max(0,Math.abs(player.x-x)-b.w/2,y-height-player.y);
    c.globalAlpha*=.35+.65*Math.min(1,gap/27);
  }
  if(!b.opened) ring(c,2,-3,b.w*.54,10,'#11123476');
  if(img) { c.imageSmoothingEnabled=false;c.drawImage(img,-mid,-308); }
  else render(c);
  const t=reducedMotion?0:time;
  if(b.id==='needle') {
    halo(c,0,-227,48,'#458dff57');
    for(let i=-1;i<=1;i++) halo(c,27*i,-42,29,cos(i+t*2)>0?'#62ffff66':'#62ffff42');
  } else if(b.id==='grandstand'||b.id==='scar') {
    const glow=broken?'#e9629364':'#6befff63';
    halo(c,broken?-29:0,-109,65,glow);
    box(c,(broken?-29:0)-52,-130+floor((t*18)%45),104,2,'#b9ecf86a');
  }
  c.restore();
}

function air(c,d,layout,time=0,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time;
  drawBiomeAir(c,d,layout,t,{reducedMotion});
  c.save();
  c.translate(0,FOOT);
  if(d.universe===rain) {
    for(const b of layout.landmarks) if(b.kind==='plinth' && !b.id.startsWith('outer-')) {
      for(let j=0;j<20;j++) {
        const offset=((j*19+t*26)%(b.w-43));
        box(c,b.x-b.w/2+12+offset,b.y-b.h/2+9+(j*34)%(b.h-20),14,2,'#a5effd9e');
      }
    }
  } else {
    const broken=d.universe===scars;
    for(let i=0;i<32;i++) {
      const px=(i*991+56*t)%1830,py=110+(i*113+27*t)%938+9*sin(i+t*3);
      box(c,px,py,6,3,broken?'#ffc8d37a':'#fff1979a');
      box(c,px+3,py-2,5,3,broken?'#cc97c295':'#83dce7a8');
    }
  }
  c.restore();
}

const layers={ground:terrain,prop:building,air};
export default {
  [rain]: {
    ...layers,plan:ame,
    brief:'À Ame, une coursive en lacets surplombe les écluses. Placer les citernes en quinconce dans le ravin humide. Les deux passerelles franchissent les bassins au pied de la tour aux trois fentes de lumière. Laisser au sec la galerie nord et réserver le retour sud aux fanaux de la pompe. Séparer la pluie, les reflets et les grilles des eaux profondes.',
    sprites:{
      needle:'Tour des pluies. Flèche bleue haute, deux paires de tours en retrait, colliers d’acier, conduites de cuivre et portail aux trois lames turquoise.',
      pump:'Pompe du canal. Deux chambres inégales, brides claires et faisceau horizontal de tuyaux autour d’un volant orange.',
      drydock:'Bureau de la cale. Tôle gris-bleu, deux descentes cerclées, damier de fenêtres chaudes sous une antenne fine.',
      bell:'Cloche des eaux. Haut fût à étages métalliques, évent de toiture, colonnes et prise de pression en façade.',
      pass:'Vanne des sondes. Deux piles à voyants cyan en position ouverte. Ajouter la grille d’acier et sa roue de cuivre en position fermée.'
    }
  },
  [arena]: {
    ...layers,plan:exams,
    brief:'La piste de sable se prolonge au nord par les gradins incurvés devant un écran à deux compteurs. Faire converger les allées des équipes aux guichets ouest et à la tour d’affichage est. Deux rails traversent la place. Au-delà des tribunes, la couronne des examens relie les pavillons à la station haute. Détacher les ombres du tram des dalles.',
    sprites:{
      grandstand:'Tribune centrale. Gradins bleu vif et rouges en éventail, galerie sous des tuiles vernies, fanions, tableau double et escalier d’honneur.',
      tram:'Rame des examens. Caisse crème aux filets rouge et orange, fenêtres azur, portes jumelles et pantographe bas.',
      screen:'Tour d’affichage. Long toit bleu, poutres en bois vermillon, afficheur à deux compteurs turquoise et orange.',
      dojo:'Pavillon des équipes. Deux niveaux de corniches bleues, fenêtres de papier, rideaux rouges et fanion de toiture.',
      pass:'Tourniquet des épreuves. Deux montants laqués, trois barrières claires striées de vermillon. Les barrières rentrent et les témoins passent au vert après activation.'
    }
  },
  [scars]: {
    ...layers,plan:aftermath,
    brief:'Conserver le point central du cercle des examens sous la poussière. L’ancienne tribune se brise en deux et son afficheur déporté éclaire les marques noires. L’allée nord contourne un wagon décroché. Les passages obliques par le sud évitent le sas sous surveillance de la partie orientale. Détacher les éclats de verre, les traces au sol et les pétales.',
    sprites:{
      scar:'Tribune mutilée. Corniche sectionnée, écran fendu au-dessus de l’entrée, gradins dépeuplés et trois entailles noires aux rivets lilas.',
      fallen:'Wagon décroché. Caisse en biais, vitrage opaque aux angles cassés, frise passée et trois griffures courbes au centre.',
      ruin:'Pavillon éventré. Couverture gris mauve, rideaux sombres et sillons noirs métallisés en travers de la façade.',
      blossom:'Jardin témoin. Trois troncs courts contre le mur, bouquets de feuilles roses et quelques pétales clairs.',
      pass:'Barrage aux griffures. Doubles piliers cuivrés et traverses marquées de noir. Dégager l’ouverture et éclairer les extrémités en cyan au déverrouillage.'
    }
  }
};
