// Four City walks based on the original universes manifest and v2 stage
// paintings. Roads use actor coordinates. The art adds the foot offset.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const MYTH='Mythos Primordia', LAW='Aetherion: Seven Laws of Magic';
const PIT='Infernum: Nine Pits', CROWN='Valedor: The Shattered Crown';

function archive() {
  // A cut through the western rim joins two concentric galleries.
  const orbit=[[180,245],[388,245],[553,137],[770,108],[973,108],
    [1238,139],[1420,245],[1740,245]];
  const echo=[[344,548],[405,418],[568,315],[795,315],[1070,315],
    [1260,400],[1339,548],[1170,762],[820,762],[520,762],[344,548]];
  return {
    landmarks:[
      block('sky','plinth',900,24,1800,48),
      block('birth','stacks',820,442,267,135),
      block('names','stacks',524,462,155,94),
      block('end','stacks',1118,455,159,108),
      block('breath','kiosk',766,211,85,91),
      block('stone','stacks',1044,219,141,95),
      block('mirror','kiosk',521,230,63,38),
      block('dusk','stacks',1495,432,182,156),
      block('shell','kiosk',1538,705,72,76),
      block('abyss','plinth',238,916,273,119),
      block('west','stacks',94,423,65,125),
      block('pass','gate',180,423,107,48),
      block('east','stacks',266,423,64,125),
      block('star','kiosk',620,924,98,89),
      block('shelf','stacks',1268,926,266,96),
      block('page','plinth',1823,945,129,106)
    ],
    paths:[
      path('heaven',67,...orbit),
      path('echo',60,...echo),
      path('interval',83,[180,548],[1526,548],[1740,772],[1740,812]),
      path('first',62,[180,245],[180,548],[315,690],[315,762],[520,762]),
      path('breath',55,[388,245],[388,429],[344,548]),
      path('voice',48,[638,126],[638,548],[820,762]),
      path('silence',61,[888,108],[888,315]),
      path('prism',63,[1238,139],[1238,400],[1260,400],[1260,548],[985,762]),
      path('ray',82,[820,548],[820,1040]),
      path('void',66,[1577,245],[1660,328],[1660,692],[1740,772]),
      path('rim',67,[1740,245],[1740,812],[1512,1040],[470,1040],[470,762]),
      path('coda',64,[315,762],[415,812],[1700,812],[1740,772]),
      path('return',47,[1400,548],[1400,812],[1489,901],[1489,1040]),
      path('notes',54,[1060,762],[1060,1040]),
      path('space',52,[180,548],[69,659],[69,1040],[470,1040])
    ],
    sites:[site('A',1740,245,'Balcon du premier nom','First name balcony'),site('B',470,1040,'Marge du silence','Margin of silence')],
    flow:run(...STREET_ROUTES[MYTH].slice(3),...orbit.slice(1,6))
  };
}

function library() {
  // Each land is a long shelf. Use the staggered stairs or take the
  // restricted eastern stack directly between the first and third tiers.
  const folios=[[180,245],[354,245],[354,183],[620,183],[620,258],[879,258],
    [879,188],[1142,188],[1142,272],[1390,272],[1390,245],[1740,245]];
  return {
    landmarks:[
      block('drop','plinth',960,40,1920,80),
      block('seven','stacks',937,449,254,143),
      block('index','stacks',541,428,185,172),
      block('shelf','stacks',1207,456,117,129),
      block('script','stacks',1493,443,193,118),
      block('lamp','kiosk',207,403,94,105),
      block('codex','kiosk',238,625,147,138),
      block('breach','plinth',1589,686,144,99),
      block('quill','stacks',628,917,191,92),
      block('reader','kiosk',366,916,145,100),
      block('margin','stacks',1269,918,195,112),
      block('door','stacks',1653,388,67,133),
      block('pass','gate',1740,388,104,51),
      block('latch','stacks',1827,388,67,133),
      block('binder','kiosk',763,156,98,86),
      block('press','kiosk',1275,149,136,135)
    ],
    paths:[
      path('folios',57,...folios),
      path('reading',78,[193,539],[695,539],[695,566],[1405,566],[1405,551],[1740,551]),
      path('ladder',44,[354,245],[354,727],[700,727]),
      path('law',58,[727,258],[727,390],[700,390],[700,727],[820,727]),
      path('shelf',57,[1142,188],[1097,233],[1097,566],[1004,566],[1004,727]),
      path('aisle',68,[1341,272],[1341,747],[1482,747],[1482,812]),
      path('entry',97,[820,566],[820,740],[845,765],[845,1040]),
      path('table',74,[119,812],[1740,812]),
      path('loose',57,[461,727],[461,812],[489,840],[489,1040]),
      path('binding',59,[1341,747],[1004,747],[1004,727],[820,727]),
      path('spine',63,[1740,245],[1740,1040],[119,1040],[119,245],[180,245]),
      path('ink',49,[193,539],[119,539]),
      path('secret',46,[1109,747],[1109,1040]),
      path('leaf',47,[1458,551],[1458,747]),
      path('gloss',50,[1458,812],[1458,1040])
    ],
    sites:[site('A',119,1040,'Escalier des copistes','Scribes’ stair'),site('B',1740,245,'Réserve des licences','Licence repository')],
    flow:run(...STREET_ROUTES[LAW].slice(3),folios[2],folios[3],folios[5],folios[7],folios[9])
  };
}

function contracts() {
  // The lower market opens on a fast double ramp. The outer catwalks are
  // connected by the weighbridge. Its northern landing has a free bypass.
  const debt=[[180,245],[314,302],[530,302],[688,170],[947,170],[1108,321],
    [1315,321],[1433,222],[1740,245]];
  return {
    landmarks:[
      block('glow','plinth',896,35,1792,70),
      block('balance','stacks',833,435,307,159),
      block('wax','stacks',532,445,169,143),
      block('stalls','stacks',1229,458,189,89),
      block('deed','kiosk',891,261,116,100),
      block('chains','stacks',243,459,175,124),
      block('toll','kiosk',1590,418,109,155),
      block('due','kiosk',413,709,72,76),
      block('flame','plinth',312,932,318,114),
      block('pit','plinth',657,915,201,97),
      block('book','kiosk',1190,919,142,107),
      block('bailiff','stacks',1434,926,106,108),
      block('knot','stacks',1479,425,62,143),
      block('pass','gate',1391,425,103,49),
      block('hook','stacks',1824,675,69,123),
      block('red','plinth',1822,935,134,95)
    ],
    paths:[
      path('fees',64,...debt),
      path('souls',70,[105,558],[386,558],[502,597],[1187,597],[1391,558],[1740,558]),
      path('fork',58,[314,302],[386,374],[386,558],[181,763],[181,812]),
      path('payout',66,[688,170],[649,285],[649,548],[820,760],[991,548],[1055,548],[1055,271]),
      path('appeal',50,[1315,321],[1391,321],[1391,745],[1458,812]),
      path('red',67,[1740,245],[1740,812],[105,812],[105,320],[180,245]),
      path('hook',55,[1740,558],[1592,706],[1592,1040],[528,1040],[528,812]),
      path('weight',72,[820,548],[820,1040]),
      path('trade',56,[386,558],[640,812],[820,760],[1000,812],[1254,584]),
      path('exit',62,[105,812],[105,1040],[528,1040]),
      path('ledger',46,[1055,271],[1110,390],[1110,597]),
      path('claim',49,[1289,812],[1289,1040]),
      path('bond',54,[1095,812],[1095,1040]),
      path('embers',42,[1740,812],[1592,956]),
      path('shade',45,[820,760],[1500,760],[1592,706])
    ],
    sites:[site('A',105,1040,'Caisse des rémissions','Pardon desk'),site('B',1740,245,'Crochet des saisies','Seizure hook')],
    flow:run(...STREET_ROUTES[PIT].slice(3),...debt.slice(1,6))
  };
}

function crossroads() {
  // The four communities meet at the bell walk. The upper guilds have
  // their own connected courtyards, the lower two follow the harbour.
  const guilds=[[180,245],[307,245],[425,330],[642,330],[813,187],[1067,187],
    [1180,289],[1355,289],[1495,206],[1740,245]];
  return {
    landmarks:[
      block('canal','plinth',900,34,1800,68),
      block('bell','stacks',825,441,203,160),
      block('bough','stacks',521,449,191,132),
      block('anvil','stacks',1115,452,195,134),
      block('wood','planter',250,425,146,153),
      block('harp','kiosk',592,189,113,127),
      block('glass','stacks',904,257,82,72),
      block('coal','stacks',1581,418,198,136),
      block('horn','stacks',252,670,173,156),
      block('hide','kiosk',394,910,145,76),
      block('dock','plinth',689,919,167,98),
      block('timber','stacks',1250,919,210,113),
      block('mast','stacks',1641,920,98,116),
      block('tree','planter',1613,662,110,151),
      block('post','stacks',1397,435,65,134),
      block('pass','gate',1310,435,109,54)
    ],
    paths:[
      path('guilds',69,...guilds),
      path('willow',57,[307,245],[374,336],[374,555],[596,777],[820,777]),
      path('forge',60,[1180,289],[1310,289],[1310,555],[1088,777],[820,777]),
      path('brass',91,[120,555],[1740,555]),
      path('wake',67,[180,245],[120,305],[120,1040],[1740,1040],[1740,245]),
      path('timber',76,[120,812],[1740,812]),
      path('steel',62,[1400,260],[1400,325],[1459,342],[1459,553],[1520,618],[1520,812]),
      path('tree',54,[642,330],[672,360],[672,555],[820,703],[974,549],[974,330],[1067,187]),
      path('hammer',88,[820,555],[820,812],[934,926],[934,1040]),
      path('green',53,[120,812],[325,812],[374,763]),
      path('horn',49,[374,812],[374,555]),
      path('sail',53,[1520,812],[1268,560]),
      path('water',51,[534,812],[534,1040]),
      path('port',52,[1103,812],[1103,1040]),
      path('ships',55,[1466,812],[1466,1040])
    ],
    sites:[site('A',120,1040,'Jetée des clans','Clans’ jetty'),site('B',1740,245,'Cour des fondeurs','Casters’ yard')],
    flow:run(...STREET_ROUTES[CROWN].slice(3),...guilds.slice(2,7))
  };
}

const tau=Math.PI*2;
const ink='#100e24', gold='#cb9051', brass='#87513f', sun='#fff1a7', glint='#fff7e2', blue='#7df9ff', pink='#ff70a6';
const ash='#190a12', fire='#ff7b00', wax='#d83936', glow='#ffdf76', bark='#21161d', mint='#8fefb5';

function sequence(seed) {
  let n=seed;
  return ()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;
}

function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
}

function plate(c,x,y,w,h,body,edge,shadow=ink) {
  rect(c,x,y,w,h,shadow);
  rect(c,x,y,w-2,h-2,body);
  rect(c,x,y,w-2,2,edge);
  rect(c,x,y,2,h-2,edge);
}

function finish(c,color,edge,size) {
  if(color) { c.fillStyle=color;c.fill(); }
  if(edge) { c.strokeStyle=edge;c.lineWidth=size;c.stroke(); }
}

function polygon(c,points,color,edge,size=2) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  if(color) c.closePath();
  finish(c,color,edge,size);
}

function stroke(c,points,color,size=2) {
  polygon(c,points,null,color,size);
}

function disc(c,x,y,rx,ry,color,edge,size=2) {
  c.beginPath();
  c.ellipse(x,y,rx,ry,0,0,tau);
  finish(c,color,edge,size);
}

function gem(c,x,y,r,h,fill,edge) {
  polygon(c,[[x,y-h],[x+r,y],[x,y+h],[x-r,y]],fill,edge);
}

function halo(c,x,y,r,color) {
  const sh=c.createRadialGradient(x,y,0,x,y,r);
  sh.addColorStop(0,color);
  sh.addColorStop(1,color.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,sh);
}

function flare(c,x,y,r,color) {
  rect(c,x-r,y-1,r*2,2,color);
  rect(c,x-1,y-r*1.7,2,r*3.4,color);
  gem(c,x,y,r*.54,r*.85,glint);
}

function blocks(c,x,y,w,h,size,colors,rand) {
  const dh=Math.floor(size*.5);
  rect(c,x,y,w,h,colors[0]);
  for(let j=0;j<h;j+=dh) for(let i=(j/dh%2)*-dh;i<w;i+=size) {
    const sx=Math.max(i,0), bw=Math.min(i+size,w)-sx-1,bh=Math.min(dh,h-j)-1;
    const u=x+sx,v=y+j;
    if(bw<2||bh<2) continue;
    rect(c,u,v,bw,bh,colors[1+Math.floor(rand()*(colors.length-1))]);
    rect(c,u,v,bw,2,'#fff0c51c');
    rect(c,u,v+bh-2,bw,2,'#120b2038');
    if(rand()<.38) rect(c,u+rand()*bw*.6,v+rand()*bh,bw*.3,2,'#1009213c');
  }
}

const floorStone=['#24252c','#424441','#393f43','#4f4a45','#453e42','#45444b'];
const vault=['#0b0921','#1c193a','#171435','#201941','#201a39','#252145'];
const char=['#130712','#38181c','#331315','#412021','#260f17','#481e21'];
const slate=['#171626','#555361','#737478','#747374','#62646a','#867465'];
const basalt=['#100910','#2d1f25','#503035','#41222a','#60282a','#29191e'];

function cosmos(c,w,h,rand) {
  rect(c,0,0,w,h,'#090822');
  for(let i=0;i<165;i++) {
    const x=rand()*w,y=rand()*h;
    halo(c,x,y,80+rand()*196,i%3?'#3b3eac46':'#d11a952d');
  }
  for(let i=0;i<6000;i++) {
    const x=rand()*w,y=rand()*h;
    if(i%70===0) flare(c,x,y,3,rand()>.42?'#51cbef99':'#ef669d8e');
    else rect(c,x,y,rand()*3,2,i%5?'#7a87fc87':'#ffb0ca88');
  }
  c.save();
  c.translate(825,FOOT+535);c.scale(1,.7);
  for(let r=108;r<2000;r+=97) disc(c,0,0,r,r,null,'#7df9ff29',2);
  for(let i=0;i<52;i++) {
    stroke(c,[[0,120],[0,2030]],'#53bac93d',1);
    c.rotate(tau/52);
  }
  c.restore();
}

function leaves(c,x,y,r,rand,colors) {
  for(let j=0;j<35;j++) {
    const angle=rand()*tau,distance=Math.sqrt(rand())*r;
    const u=x+Math.sin(angle)*distance,v=y+Math.cos(angle)*distance*.72;
    rect(c,u,v,6,6,colors[0]);
    rect(c,u-2,v,5,4,colors[1]);
    rect(c,u,v-2,4,3,colors[2]);
  }
}

function floors(c,w,h,world) {
  const rand=sequence(431);
  if(world===MYTH) return cosmos(c,w,h,rand);
  if(world===LAW) {
    blocks(c,0,0,w,h,52,vault,rand);
    for(let i=0;i<w;i+=104) for(let j=0;j<h;j+=52) {
      gem(c,i,j,16,19,ink,'#70537183');
      gem(c,i,j,6,10,'#4e3996');
      if(rand()<.15) halo(c,i,j,85,'#6931b242');
    }
  } else if(world===PIT) {
    blocks(c,0,0,w,h,38,char,rand);
    for(let j=0;j<230;j++) {
      const x=rand()*w,y=rand()*h;
      const crack=[[x,y]];
      let a=x,b=y;
      for(let q=0;q<7;q++) crack.push([a+=rand()*50-18,b+=rand()*50-21]);
      stroke(c,crack,'#140716ac',9);
      stroke(c,crack,'#be1d216d',4);
      stroke(c,crack,'#ef4c1754',1.5);
      halo(c,x,y,62,'#fe22002b');
    }
  } else {
    blocks(c,0,0,w,h,30,floorStone,rand);
    for(let i=0;i<420;i++) {
      const x=rand()*w,y=rand()*h;
      halo(c,x,y,rand()*85+42,'#1228169a');
      leaves(c,x,y,46,rand,['#141d1b','#2e412f','#546238']);
    }
  }
}

function drop(c,b,world) {
  const {w,h,x,y}=b;
  const rand=sequence(x+y);
  c.save();c.translate(x-w/2,y-h/2);c.beginPath();c.rect(0,0,w,h);c.clip();
  const color=world===CROWN?'#30758b':world===PIT?'#f8340e':world===LAW?'#7546c6':'#23145f';
  const edge=world===CROWN?'#88d0da':world===PIT?'#ffbf2f':world===LAW?blue:pink;
  const surface=c.createLinearGradient(0,0,0,h);
  surface.addColorStop(0,ink);surface.addColorStop(.85,color);
  rect(c,0,0,w,h,surface);
  for(let j=0;j<w*h/85;j++) {
    const u=w*rand(),v=h*rand();
    rect(c,u,v,rand()*(world===CROWN?18:6),2,j%2?edge+'7b':color);
    if(world===MYTH&&j%16===0) flare(c,u,v,4,sun);
  }
  for(let i=0;i<w;i+=16) {
    const a=4+h*.22*rand();
    plate(c,i,0,16,a,world===CROWN?'#454039':ink,'#443347');
    rect(c,i,a-1,15,2,edge);
    plate(c,i,h-13,16,14,world===CROWN?'#493124':ink,brass);
  }
  rect(c,0,0,5,h,ink);rect(c,w-5,0,5,h,ink);
  c.restore();
}

const edges={
  [MYTH]:['#110d25','#4c8fbb','#14264d','#23315c','#6ddce3'],
  [LAW]:['#160c2a','#ca9555','#23142f','#47287c','#c68ef9'],
  [PIT]:['#100811','#a0291d','#2d1414','#562320','#ff6025'],
  [CROWN]:['#292528','#8b7b62','#403635','#736855','#a6926d']
};

function streets(c,layout,world) {
  const [cut,rim,edge,top,inlay]=edges[world];
  c.lineCap=c.lineJoin='round';
  for(const [color,padding] of [[cut,12],[rim,7],[edge,2],[top,-6]]) {
    for(const lane of layout.paths) stroke(c,lane.points,color,lane.width+padding);
  }
  const spans=[];
  for(const {points,width} of layout.paths) for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i];
    const d=Math.hypot(u-x,v-y);
    if(d>0) spans.push({x,y,dx:(u-x)/d,dy:(v-y)/d,d,width});
  }
  const rand=sequence(188);
  for(const span of spans) {
    const {x,y,dx,dy,d,width}=span, r=width*.5-5;
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    const gap=world===CROWN?17:28;
    for(let u=gap*.5;u<d;u+=gap){
      const tx=x+dx*u,ty=y+dy*u;
      // Do not lay inlay or chains across the mouth of another path.
      if(spans.some(s=>{
        if(s===span) return false;
        const a=tx-s.x,b=ty-s.y,q=Math.max(0,Math.min(s.d,s.dx*a+s.dy*b));
        return (a-s.dx*q)**2+(b-s.dy*q)**2<(s.width*.56)**2;
      })) continue;
      if(world===CROWN) {
        for(let v=-r;v<r;) {
          const h=Math.min(r-v,Math.round(13+rand()*19));
          rect(c,u-8,v,16,h-1,rand()<.5?'#8f7e64':'#89735b');
          rect(c,u-8,v,15,1,'#ccb691');
          rect(c,u+7,v,1,h,'#493531');
          rect(c,u-8,v+h-1,16,1,'#453932');
          v+=h;
        }
      } else if(world===PIT) {
        rect(c,u,-r,2,r*2,'#1b0e10');
        rect(c,u+2,-r,1,r*2,'#e2481b');
        for(const y of [6-r,r-6]) {
          disc(c,u,y,9,5,cut,'#af6752',2);
          rect(c,u+5,y-2,18,4,edge);rect(c,u+6,y-2,16,1,inlay);
        }
      } else {
        for(const y of [6-r,r-6]) {
          rect(c,u-gap*.5,y,gap,1,world===LAW?gold:inlay);
          gem(c,u,y,4,3,world===LAW?sun:blue);
        }
        if(world===LAW) {
          gem(c,u,0,10,7,'#31185c',inlay+'72');
          gem(c,u,0,4,3,'#966fdd');
        } else {
          rect(c,u,-r,1,r*2,inlay+'71');
          rect(c,u-gap*.5,0,gap,1,inlay+'63');
          disc(c,u,0,2,2,inlay);
        }
      }
    }
    c.restore();
  }
}

function forum(c,world) {
  c.save();
  c.translate(820,world===CROWN?752:760);
  if(world===MYTH) {
    c.scale(1,.58);
    disc(c,0,0,183,183,'#12132c',gold,6);
    for(let i=1;i<=5;i++) disc(c,0,0,i*35,i*35,null,'#40b8ce',2);
    for(let j=0;j<32;j++) {
      stroke(c,[[0,34],[0,175]],'#67e9ed9c',2);
      if(j%4===0) disc(c,0,140,8,8,ink,sun,2);
      if(j%8===0) flare(c,0,140,6,pink);
      c.rotate(tau/32);
    }
    halo(c,0,0,109,'#6c4affb0');
    disc(c,0,0,26,26,null,pink,3);
  } else if(world===LAW) {
    c.scale(1,.64);
    const sept=[];
    for(let i=0;i<7;i++) sept.push([143*Math.sin(i*tau/7),-143*Math.cos(i*tau/7)]);
    polygon(c,sept,'#392163',ink,12);
    polygon(c,sept,'#392163',gold,4);
    for(let i=0;i<7;i++) {
      stroke(c,[sept[i],sept[(i+3)%7]],'#a884f8',2);
      gem(c,0,-125,11,23,ink,gold);
      gem(c,0,-124,6,14,i===0?blue:'#b56dff');
      c.rotate(tau/7);
    }
    disc(c,0,0,74,74,null,'#b56dff',3);
  } else if(world===PIT) {
    polygon(c,[[-174,0],[0,-101],[174,0],[0,101]],'#40151a',ash,12);
    for(let i=0;i<3;i++) gem(c,0,0,173-i*23,101-i*14,'#411621',i===1?fire:wax);
    c.scale(1,.61);
    for(let j=0;j<9;j++) {
      const t=Math.PI*2/9;
      stroke(c,[[0,-63],[Math.sin(t*4)*63,-Math.cos(t*4)*63]],'#ff7632',2);
      disc(c,0,-63,4,4,glow);
      c.rotate(t);
    }
    halo(c,0,0,91,'#ff111168');
  } else {
    for(let j=0;j<5;j++) {
      const r=130-j*14;
      disc(c,0,0,r,r*.65,'#8b7b68',j%2?'#4c4540':'#b59f7b',4);
    }
    for(let i=0;i<7;i++) {
      const u=Math.sin(i*tau/7),v=Math.cos(i*tau/7);
      gem(c,112*u,72*v,8,10,bark,gold);
      gem(c,112*u,72*v,4,7,mint);
    }
    polygon(c,[[-42,-24],[-20,0],[0,-31],[17,-4],[42,-24],[33,18],[-33,18]],'#685040','#48392f',4);
    stroke(c,[[-30,23],[30,23]],sun,3);
    stroke(c,[[-8,-34],[1,-10],[-5,0],[6,26]],'#ae9271',6);
  }
  c.restore();
}

function ground(world) {
  return (c,d,layout)=>{
    const rand=sequence(955);
    c.save();
    floors(c,d.worldW,d.worldH,world);
    c.translate(0,FOOT);
    for(const b of layout.landmarks) {
      if(b.kind==='plinth'&&!b.id.startsWith('outer-')) drop(c,b,world);
      else halo(c,b.x,b.y,Math.min(220,b.w+28),'#090417e1');
    }
    streets(c,layout,world);
    forum(c,world);
    for(let i=0;i<12200;i++)
      rect(c,rand()*d.worldW,rand()*d.worldH-FOOT,3+rand()*6,2,i%2?'#f8eaca18':'#0a00182a');
    c.restore();
  };
}

// Empty niches in the Archive and tightly packed bookcases in the Library
// are intentionally opposites. The same bronze fittings support both.
function finial(c,x,y,light) {
  rect(c,x-4,y-8,8,19,ink);
  plate(c,x-7,y+3,14,9,brass,gold);
  gem(c,x,y-9,9,15,brass,sun);
  gem(c,x,y-9,5,10,light,ink);
  halo(c,x,y-8,26,light+'95');
  rect(c,x-1,y-14,2,5,glint);
}

function casework(c,x,y,w,rows,full,rand) {
  const accent=full?'#bd8eff':pink;
  const h=32*rows+25;
  plate(c,x,y-h,w,h,full?'#311c36':'#241728',brass);
  for(let j=0;j<rows;j++) {
    const foot=y-j*32-13;
    rect(c,x+8,foot-27,w-16,26,full?'#120f2c':'#100c20');
    if(full) {
      const colors=['#864551','#61559a','#5a356a','#294467','#7e4f4b','#214f63','#965827'];
      for(let u=x+9;u<x+w-16;){
        const shade=colors[Math.floor(rand()*colors.length)],bh=14+rand()*12,bw=Math.floor(4+rand()*6);
        rect(c,u,foot-bh,bw-1,bh,shade);
        rect(c,u,foot-bh,bw-1,2,j%2?gold:'#d49e89');
        rect(c,u,foot-5,bw-1,2,'#d99f60');
        if(rand()<.15) rect(c,u+1,foot-bh+5,bw-3,4,blue);
        u+=bw;
      }
    } else {
      for(let u=x+26;u<x+w-21;u+=26) {
        rect(c,u,foot-26,3,26,'#342044');
        if(rand()<.16) flare(c,u-10,foot-11,4,accent);
      }
    }
    plate(c,x+2,foot,w-4,6,brass,gold);
  }
  for(const u of [x+4,x+w-12]) {
    plate(c,u,y-h,8,h,'#503047','#d1904e');
    plate(c,u-4,y-h+5,16,7,brass,gold);
    plate(c,u-4,y-13,16,8,brass,gold);
  }
  plate(c,x-4,y-h-3,w+8,10,'#573447',gold);
  plate(c,x-3,y-9,w+6,10,brass,gold);
  gem(c,x+w*.5,y-6,9,8,ink,gold);
  gem(c,x+w*.5,y-6,4,5,accent);
}

function sheet(c,x,y,w,angle,marked) {
  c.save();
  c.translate(x,y);c.rotate(angle);
  const pts=[[0,-w*.75],[w*.88,-w*.5],[w*.82,w*.58],[0,w*.87]];
  polygon(c,pts,marked?'#f8dbaf':'#eed1b3',brass,2);
  polygon(c,[[0,-w*.7],[w*.25,-w*.62],[w*.2,w*.78],[0,w*.87]],'#a56f69');
  stroke(c,[[0,-w*.73],[w*.87,-w*.5],[w*.78,w*.59]],glint,2);
  if(marked) for(let j=0;j<4;j++) rect(c,w*.3,j*w*.19-w*.29,w*.38,2,'#774050');
  c.restore();
}

function cosmosLens(c,x,y,r) {
  c.save();c.translate(x,y);
  const rand=sequence(r*13);
  disc(c,0,0,r,r,ink,brass,6);
  disc(c,0,0,r-2,r-2,null,sun,2);
  halo(c,0,0,r,'#5b289cb8');
  for(let j=0;j<r;j++) {
    const a=rand()*tau,d=rand()*(r-5);
    rect(c,d*Math.cos(a),d*Math.sin(a),2,2,j%5?blue:pink);
  }
  disc(c,0,0,r*.26,r*.26,'#100d27',pink,2);
  for(const s of [-1,1]) {
    c.save();c.rotate(.66*s);
    disc(c,0,0,r*1.27,r*.33,null,s===1?pink:blue,2);
    disc(c,r*1.27,0,4,4,s===1?blue:glint);
    c.restore();
  }
  c.restore();
}

function prism(c,x,y,h) {
  gem(c,x,y,h*.59,h,ink,gold);
  polygon(c,[[x,y-h+5],[x-3,y],[x-h*.47,y+h*.13]],blue);
  polygon(c,[[x+2,y-h+9],[x+h*.49,y],[x+2,y]],'#9c6adb');
  polygon(c,[[x-h*.43,y+h*.24],[x,y+3],[x,y+h-6]],'#f689cb');
  polygon(c,[[x+3,y+3],[x+h*.46,y+h*.1],[x+3,y+h-9]],'#6434bc');
  halo(c,x,y,h*.86,'#da9cfb8a');
}

function archiveArt(c,b) {
  const r=b.w/2,rand=sequence(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-9);
      plate(c,x-6,-65,12,65,'#311837',gold);
      finial(c,x,-62,b.opened?blue:pink);
    }
    if(!b.opened) {
      for(let i=0;i<5;i++) {
        const x=17-r+i*18;
        rect(c,x-1,-61,2,59,'#ff70a686');
        gem(c,x,-32,7,22,ink,pink);
      }
      cosmosLens(c,0,-32,24);
    }
    return;
  }
  if(b.id==='birth') {
    // The black centre is deliberately blank, reserved for the next myth.
    for(const s of [-1,1]) {
      casework(c,s*99-32,-4,64,5,false,rand);
      finial(c,s*118,-196,pink);
      for(let j=0;j<2;j++) {
        const u=(j?59:82)*s;
        sheet(c,u,-81-j*45,24,.65*s,false);
      }
    }
    plate(c,-69,-38,138,39,'#231829',gold);
    for(let i=-54;i<=54;i+=18) gem(c,i,-20,5,12,'#713563',brass);
    for(const s of [-1,1]) {
      stroke(c,[[s*55,-40],[s*32,-66],[s*27,-106]],ink,17);
      stroke(c,[[s*55,-40],[s*32,-66],[s*27,-106]],gold,5);
    }
    halo(c,0,-143,125,'#de268978');
    for(let i=0;i<24;i++) {
      const a=i*tau/24;
      const rays=i%3===0?102:88;
      stroke(c,[[0,-143],[Math.cos(a)*rays,Math.sin(a)*rays-143]],pink+'97',2);
    }
    for(const r of [69,79,85]) disc(c,0,-143,r,r,null,pink,2);
    cosmosLens(c,0,-143,55);
    prism(c,0,-57,29);
    for(let j=0;j<4;j++) {
      plate(c,-49-j*5,-17+j*5,98+j*10,8,'#302038','#a17c65');
    }
  } else if(['star','mirror','shell'].includes(b.id)) {
    const h=b.id==='mirror'?33:59;
    disc(c,0,-9,r,11,ink,gold);
    for(const s of [-1,1]) {
      plate(c,s*r*.56-6,-h,12,h-7,'#3c2342',gold);
      finial(c,s*r*.56,-h,pink);
    }
    cosmosLens(c,0,-h-18,r*.56);
    gem(c,0,-25,7,13,pink,gold);
  } else if(b.id==='breath'||b.id==='stone') {
    const h=b.id==='stone'?89:100;
    disc(c,0,-8,r,10,'#321f45',gold);
    for(let j=-1;j<2;j++) {
      const u=j*r*.52, hh=h-(j?39:0);
      polygon(c,[[u-11,-9],[u-11,-hh],[u,-hh-11],[u+11,-hh],[u+11,-9]],ink,brass);
      rect(c,u-9,-hh,4,hh-13,'#6c4a69');
      gem(c,u,-hh+14,4,11,j?blue:pink);
    }
    halo(c,0,-43,r,'#9638b653');
  } else {
    const tall=b.id==='west'||b.id==='east'||b.id==='dusk';
    const cols=b.id==='shelf'?3:r>70?2:1;
    const rows=tall?5:b.id==='shelf'?2:3;
    for(let i=0;i<cols;i++) {
      const w=b.w/cols;
      casework(c,i*w-r,-4,w-2,rows,false,rand);
    }
    for(const u of [16-r,r-16]) finial(c,u,-rows*32-28,pink);
    if(b.id==='shelf') {
      for(let j=0;j<5;j++) sheet(c,-104+j*45,-112+Math.sin(j)*15,20,.4*j-.8,false);
    } else if(b.id==='end'||b.id==='dusk') cosmosLens(c,0,-rows*32-22,r*.34);
    else prism(c,0,-53,31);
  }
}

function folio(c,x,y,w,angle) {
  c.save();c.translate(x,y);c.rotate(angle);
  for(const sign of [-1,1]){
    c.save();c.scale(sign*w/50,w/50);
    polygon(c,[[0,14],[46,2],[48,-31],[57,-31],[59,13],[0,26]],'#6c2e50',ink,4);
    polygon(c,[[0,19],[15,9],[51,6],[51,-26],[24,-25],[0,-17]],'#a87869',gold);
    polygon(c,[[0,13],[16,5],[48,0],[48,-34],[22,-33],[0,-21]],'#ffe0a6',brass);
    stroke(c,[[1,-21],[18,-31],[46,-34]],glint,3);
    for(let i=0;i<4;i++) stroke(c,[[8,i*6-16],[18,i*6-20],[42,i*6-23]],'#9f7058',2);
    c.restore();
  }
  rect(c,0,-w*.19,3,w*.65,'#7d285d');
  c.restore();
}

function livingArt(c,b) {
  const r=b.w/2,rand=sequence(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      plate(c,s*(r-6)-6,-88,12,88,'#774153',gold);
      finial(c,s*(r-6),-79,b.opened?blue:'#b56dff');
    }
    if(!b.opened) {
      plate(c,-39,-74,78,73,'#31224a',gold);
      for(let j=0;j<7;j++) plate(c,10*j-33,-68,9,60,j%2?'#4b426f':'#72314b',gold);
      stroke(c,[[-38,-15],[37,-60]],brass,9);
      stroke(c,[[-38,-15],[37,-60]],sun,3);
      prism(c,0,-39,19);
    }
  } else if(b.id==='seven') {
    for(const s of [-1,1]) {
      const x=s*97;
      casework(c,x-31,-8,62,6,true,rand);
      finial(c,x,-222,blue);
      // The balcony arch frames the floating tome.
      stroke(c,[[x,-173],[s*57,-224],[0,-249]],ink,21);
      stroke(c,[[x,-173],[s*57,-224],[0,-249]],gold,4);
      stroke(c,[[x,-166],[s*57,-217],[0,-242]],brass,3);
    }
    disc(c,0,-123,64,64,'#211447',brass,5);
    halo(c,0,-123,115,'#7922f6d5');
    for(let j=0;j<7;j++) {
      const a=tau*j/7;
      gem(c,65*Math.sin(a),-123-65*Math.cos(a),8,12,blue,gold);
    }
    folio(c,0,-92,54,-.06);
    prism(c,0,-155,32);
    halo(c,0,-139,71,'#1ccff17b');
    for(let i=0;i<4;i++) plate(c,-54-i*7,-44+i*12,108+i*14,13,'#4e256d',gold);
    for(const s of [-1,1]) finial(c,s*64,-40,blue);
  } else if(b.id==='lamp'||b.id==='binder'||b.id==='reader') {
    plate(c,-r+4,-28,b.w-8,28,'#432854',gold);
    for(const s of [-1,1]) plate(c,r*s*.59-7,-69,14,54,brass,gold);
    plate(c,-r,-76,b.w,19,'#542f4c',sun);
    if(b.id==='lamp') {
      prism(c,0,-119,38);
      for(const s of [-1,1]) finial(c,s*30,-83,blue);
    } else folio(c,0,-93,Math.min(43,r*.64),.13);
  } else {
    const cols=b.w>184?2:1;
    const rows=Math.max(2,Math.floor(b.h/31));
    for(let j=0;j<cols;j++) casework(c,-r+j*b.w/cols,-4,b.w/cols-2,rows,true,rand);
    if(b.id==='index'||b.id==='quill') {
      for(let j=0;j<7;j++) plate(c,25-j*5,-35-j*18,44,6,brass,gold);
      for(const u of [22,63]) stroke(c,[[u,-9],[u-43,-171]],'#a16b4a',5);
    }
    if(b.id==='script'||b.id==='codex'||b.id==='press') {
      folio(c,0,-rows*32-53,39,-.07);
      for(const s of [-1,1]) finial(c,s*(r-13),-rows*32-34,blue);
    } else {
      for(const s of [-1,1]) finial(c,s*(r-12),-rows*32-33,'#b56dff');
    }
  }
}

// Infernum. Hooks descend from the suspension frame, never from the sky.
// The pans and chain walk echo one another across the main avenue.
function links(c,x,y,u,v,count) {
  c.save();
  c.translate(x,y);
  c.rotate(Math.atan2(v-y,u-x));
  const step=Math.hypot(u-x,v-y)/count;
  for(let i=0;i<count;i++) {
    disc(c,(i+.5)*step,0,step*.63,i%2?2:4,ash,i%2?'#ce7450':'#895359',2);
  }
  c.restore();
}

function coals(c,x,y,r) {
  c.save();c.translate(x,y);c.scale(r/20,r/20);
  halo(c,0,-18,72,'#ff4014b8');
  polygon(c,[[-17,2],[-16,-32],[-7,-20],[0,-51],[8,-16],[18,-29],[15,0]],'#a71615');
  polygon(c,[[-10,0],[-13,-18],[-5,-10],[-3,-39],[5,-16],[10,-20],[8,0]],fire);
  polygon(c,[[-6,-1],[-2,-21],[6,-1]],sun);
  polygon(c,[[-25,0],[24,0],[14,15],[-12,15]],'#31191f',brass);
  plate(c,-25,-2,50,5,'#893520',glow,ash);
  for(const u of [-12,0,12]) rect(c,u,5,4,5,wax);
  c.restore();
}

function spikes(c,x,y,h) {
  polygon(c,[[x-11,y],[x-11,y-h],[x+1,y-h-23],[x+11,y-h],[x+11,y]],'#32141c',ash,4);
  polygon(c,[[x-8,y],[x-8,y-h],[x,y-h-18],[x,y]],'#642a25');
  for(const v of [y-h,y-14]) plate(c,x-15,v,30,9,brass,'#c96939',ash);
  rect(c,x-1,y-h+15,3,h-33,wax);
  gem(c,x,y-h+11,5,8,glow,ash);
}

function receipt(c,x,y,h) {
  polygon(c,[[x-11,y],[x+10,y],[x+10,y+h],[x+2,y+h-5],[x-6,y+h],[x-11,y+h-4]],'#de9f72',ash);
  for(let i=8;i<h-8;i+=5) rect(c,x-7,y+i,13,2,'#763124');
  disc(c,x+3,y+h-6,5,5,'#e72619',ash);
  rect(c,x-13,y-1,26,4,'#ffdd8a');
}

function booth(c,x,y,w,h,rand) {
  const r=w*.5;
  c.save();c.translate(x,y);
  blocks(c,-r,30-h,w,h-39,16,basalt,rand);
  for(const s of [-1,1]) {
    const u=s*(r-5);
    links(c,u,2-h,u-s*17,20-h,4);
    spikes(c,u,0,h+6);
  }
  rect(c,-r+15,52-h,w-30,h-79,ash);
  halo(c,0,60-h,h*.59,'#f00d1996');
  for(let i=36-r;i<r-32;i+=29) receipt(c,i,56-h,25+rand()*22);
  for(let j=0;j<7;j++) {
    const dx=w/7, u=j*dx-r;
    polygon(c,[[u*.91,8-h],[(u+dx)*.91,8-h],[u+dx,41-h],[u+dx*.5,49-h],[u,41-h]],
      j%2?'#652029':'#a01820',ash);
    rect(c,u,39-h,dx,2,'#ca4830');
  }
  for(const s of [-1,1]) {
    const u=s*(r-31);
    links(c,u,47-h,u,-52,4);
    coals(c,u,-47,10);
  }
  plate(c,-r,-30,w,23,'#49222b','#c35f3a',ash);
  for(let j=-r+8;j<r-7;j+=11) rect(c,j,-24,5,13,'#220919');
  plate(c,-r-6,-10,w+12,9,'#612625',brass,ash);
  for(const s of [-1,1]) gem(c,s*(r-12),-18,8,12,wax,gold);
  c.restore();
}

function scales(c) {
  for(const s of [-1,1]) {
    const x=98*s,y=-92+s*14;
    links(c,x,-185+s*14,x-40,y,12);
    links(c,x,-185+s*14,x+40,y,12);
    links(c,x,-185+s*14,x,y,10);
    disc(c,x,-185+s*14,9,9,ash,gold,3);
    if(s===1) {
      for(let j=-2;j<3;j++) plate(c,x+j*13-6,y-16+Math.abs(j)*4,16,15,brass,glow,ash);
    } else {
      receipt(c,x,y-37,33);
      halo(c,x,y-19,41,'#ff1a177c');
    }
    polygon(c,[[x-43,y],[x+42,y],[x+20,y+19],[x-20,y+19]],'#773432',ash,4);
    plate(c,x-44,y-3,88,7,brass,glow,ash);
    gem(c,x,y+12,7,11,fire,ash);
  }
}

function infernalArt(c,b) {
  const r=b.w/2,rand=sequence(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      spikes(c,s*(r-10),0,72);
      gem(c,s*(r-10),-44,8,13,b.opened?mint:fire,ash);
    }
    if(!b.opened) {
      links(c,13-r,-12,r-13,-67,9);
      links(c,13-r,-67,r-13,-12,9);
      disc(c,0,-42,19,19,'#9b141a',gold,3);
      gem(c,0,-42,9,13,fire,ash);
      halo(c,0,-42,32,'#ff220088');
    }
  } else if(b.id==='balance') {
    for(const s of [-1,1]) {
      spikes(c,s*138,-4,120);
      coals(c,s*138,-129,17);
      links(c,s*138,-86,s*76,-31,10);
    }
    blocks(c,-44,-164,88,146,18,basalt,rand);
    spikes(c,0,-2,241);
    for(const s of [-1,1]) {
      spikes(c,s*36,-25,137);
      stroke(c,[[0,-165],[s*44,-204],[s*36,-237]],ash,15);
      stroke(c,[[0,-165],[s*44,-204],[s*36,-237]],'#9c2528',5);
    }
    stroke(c,[[-116,-207],[116,-175]],ash,18);
    stroke(c,[[-116,-207],[116,-175]],'#a16a38',9);
    stroke(c,[[-116,-210],[116,-178]],glow,2);
    scales(c);
    gem(c,0,-191,31,42,'#70161c',gold);
    gem(c,0,-191,21,32,ash,fire);
    gem(c,0,-191,9,21,glow);
    halo(c,0,-191,71,'#ff3604bc');
    for(let i=0;i<4;i++) plate(c,-53-i*6,-34+i*9,106+i*12,10,'#4e2529','#ad5541',ash);
    for(const s of [-1,1]) coals(c,s*34,-49,15);
  } else if(['wax','stalls','chains','toll'].includes(b.id)) {
    booth(c,0,-3,b.w-16,b.id==='stalls'?123:160,rand);
    if(b.id==='wax') {
      disc(c,0,-152,20,20,'#a20e1b',brass,4);
      gem(c,0,-152,10,14,fire,ash);
    }
  } else if(b.id==='knot'||b.id==='hook'||b.id==='bailiff') {
    blocks(c,-r+5,-b.h,b.w-10,b.h,14,basalt,rand);
    spikes(c,-r+11,-4,b.h+7);spikes(c,r-11,-4,b.h+7);
    if(b.id==='bailiff') receipt(c,0,-95,64);
    else links(c,0,-b.h+4,0,-21,10);
    coals(c,0,-b.h,14);
  } else {
    const num=b.id==='due'?1:3;
    blocks(c,-r,-48,b.w,48,16,basalt,rand);
    for(let i=0;i<num;i++) {
      const x=-r+(i+.5)*b.w/num;
      if(b.id==='book') receipt(c,x,-99+6*i,41);
      else coals(c,x,-58,17);
    }
    plate(c,-r-3,-48,b.w+6,10,brass,gold,ash);
  }
}

// Valedor. Four craft languages meet at the bronze bell.
function canopy(c,x,y,r,rand) {
  disc(c,x,y,r*.84,r*.55,'#1c3229',bark,3);
  for(let j=0;j<6;j++){
    const u=x+(rand()-.5)*r*.9,v=y+(rand()-.53)*r*.56;
    leaves(c,u,v,r*.52,rand,j%2?['#19251f','#2e502e','#527541']:['#203f32','#3b6338','#9b9d47']);
  }
  for(let j=0;j<10;j++) rect(c,x+(rand()-.5)*r,y+(rand()-.5)*r*.52,4,4,j%3?mint:'#e08776');
}

function orchard(c,b,rand) {
  const r=b.w*.5;
  disc(c,0,-11,r,15,'#2c4130','#7e7851',4);
  for(const s of [-1,1]) {
    const limb=[[s*r*.61,-5],[s*10,-46],[-s*9,-96],[s*r*.56,-128]];
    stroke(c,limb,bark,22);stroke(c,limb,'#52382c',15);stroke(c,limb,'#906747',4);
    canopy(c,s*r*.46,-128,r*.78,rand);
    leaves(c,s*r*.49,-9,r*.46,rand,['#271d24','#385b2d','#959c46']);
    stroke(c,[[s*16,-76],[s*r*.67,-65],[s*r*.8,-95]],'#5a3c30',9);
    canopy(c,s*r*.68,-89,r*.57,rand);
  }
  canopy(c,0,-167,r,rand);
  halo(c,0,-50,r,'#82fa9d42');
  finial(c,0,-37,mint);
}

function roof(c,x,y,r,h,base,tile) {
  polygon(c,[[x-r,y],[x,y-h],[x+r,y]],base,bark,5);
  for(let j=1;j<=7;j++) {
    const d=j*r/7;
    stroke(c,[[x-d,y-h+j*h/7],[x,y-h+j*h/7-6],[x+d,y-h+j*h/7]],tile,3);
    for(let i=-j;i<j;i++)
      rect(c,x+i*r/7,y-h+j*h/7-7,2,6,'#19132067');
  }
  stroke(c,[[x-r,y],[x,y-h],[x+r,y]],gold,3);
  plate(c,x-r,y-5,2*r,8,brass,gold,bark);
  rect(c,x-2,y-h-18,4,21,gold);
  gem(c,x,y-h-15,4,8,sun);
}

function arch(c,x,y,w,h,lamp) {
  const r=w/2;
  for(const [a,tint] of [[5,bark],[3,gold],[0,'#2d1f24']]) {
    polygon(c,[[x-r-a,y],[x-r-a,y-h+r*1.6],[x,y-h-a],[x+r+a,y-h+r*1.6],[x+r+a,y]],tint);
  }
  for(const s of [-1,1]) {
    const u=x+s*r*.5;
    rect(c,u-r*.34,y-h+1.6*r,.68*r,h-1.6*r,lamp);
    for(let j=1;j<3;j++) rect(c,u-r*.4,y-j*(h-1.6*r)/3,r*.79,2,bark);
  }
  plate(c,x-r-4,y,w+9,6,brass,gold,bark);
}

function elven(c,b,rand) {
  const towers=b.id==='bough'?3:1;
  for(let i=0;i<towers;i++) {
    const x=(i-(towers-1)/2)*b.w/towers,w=Math.min(74,b.w/towers);
    const h=(x?70:108);
    blocks(c,x-w/2,-h,w,h,14,slate,rand);
    arch(c,x,-16,w*.39,h-17,mint);
    roof(c,x,-h,w*.63,x?74:109,'#194941','#307865');
    for(const sign of [-1,1]) {
      plate(c,x+sign*(w/2-5)-4,-h,8,h,'#8e7757','#e7d698',bark);
      leaves(c,x+sign*(w/2-8),-17,16,rand,['#1d3524','#47743b','#9db55f']);
    }
  }
}

function smith(c,b,rand) {
  const r=b.w/2;
  for(const s of [-1,1]) {
    const u=s*(r-28),h=s===1?184:149;
    blocks(c,u-25,-h,50,h,17,slate,rand);
    for(const y of [-h,-h+13,-62,-22]) plate(c,u-28,y,56,11,'#664c3d',gold,bark);
    for(const v of [-10,6]) rect(c,u+v,30-h,6,36,fire);
    coals(c,u,-h+3,14);
  }
  blocks(c,-r+27,-104,b.w-54,100,21,slate,rand);
  plate(c,25-r,-111,b.w-50,17,'#5e4232',gold,bark);
  arch(c,0,-19,53,79,fire);
  halo(c,0,-47,74,'#ff7d13ab');
  for(let j=0;j<3;j++) plate(c,-45-j*4,-18+j*6,90+j*8,9,'#635b5c','#b5956f',bark);
  gem(c,0,-103,24,24,bark,gold);
  c.save();c.translate(0,-104);c.rotate(b.id==='coal'?-.7:.7);
  rect(c,-2,-7,4,22,sun);
  plate(c,-11,-11,23,10,'#91919d',glint,bark);
  c.restore();
}

function hide(c,b) {
  const r=b.w/2,h=b.id==='horn'?128:87;
  polygon(c,[[-r,0],[-r+22,7-h],[0,-h],[r-22,7-h],[r,0]],'#652e25',bark,4);
  for(const s of [-1,1]) {
    polygon(c,[[s*r,-5],[s*(r-12),-h],[0,38-h],[0,-21]],'#85432b',bark,3);
    stroke(c,[[s*r*.81,-9],[s*r*.76,-h-12],[s*r*.63,-h-36]],bark,11);
    stroke(c,[[s*r*.81,-9],[s*r*.76,-h-12],[s*r*.63,-h-36]],'#b99563',5);
    polygon(c,[[s*r*.71,-31],[s*(r+4),-60],[s*r,-100],[s*r*.79,-63]],'#f7e2b1',bark,3);
    for(let j=0;j<5;j++) gem(c,s*(18+j*9),26-h-j*3,5,5,'#eab252');
  }
  polygon(c,[[-28,0],[0,31-h],[28,0]],bark,brass);
  coals(c,0,-19,14);
  disc(c,0,27-h,15,15,'#903222',gold,3);
  gem(c,0,27-h,6,13,sun);
}

function carillon(c,b,rand) {
  const r=b.w/2;
  blocks(c,-r,-70,b.w,70,20,slate,rand);
  for(const s of [-1,1]) {
    const x=s*(r-32);
    blocks(c,x-22,-149,44,114,15,slate,rand);
    roof(c,x,-149,30,55,'#1a3457','#3a5b74');
    arch(c,x,-62,21,72,glow);
    plate(c,x-29,-51,58,12,brass,gold,bark);
    for(let y=-37;y<0;y+=13) plate(c,x-9,y,18,11,'#284659','#f5c376',bark);
  }
  rect(c,-48,-161,96,98,'#201726');
  roof(c,0,-167,62,70,'#203753','#31708a');
  for(const x of [-54,40]) {
    plate(c,x,-172,14,148,'#523834',gold,bark);
    for(const y of [-156,-139,-67,-40]) plate(c,x-4,y,23,9,'#996c46',sun,bark);
  }
  stroke(c,[[-49,-163],[0,-132],[49,-163]],brass,9);
  plate(c,-4,-169,9,39,brass,gold,bark);
  disc(c,0,-135,14,10,gold,bark,3);
  polygon(c,[[-34,-84],[-23,-95],[-18,-132],[18,-132],[23,-95],[34,-84]],'#b47636',bark,4);
  polygon(c,[[-21,-92],[-15,-128],[-6,-132],[-8,-90]],'#f5cd70');
  disc(c,0,-83,35,7,'#723a27',sun,3);
  disc(c,0,-77,8,8,gold,bark,2);
  halo(c,0,-106,50,'#ffc25254');
  for(let j=0;j<5;j++) plate(c,-41-j*4,-32+j*7,82+j*8,10,'#786859','#d4b481',bark);
  for(let j=-3;j<=3;j++) gem(c,j*12,-49,5,10,j?mint:sun,bark);
}

function freeCityArt(c,b) {
  const r=b.w/2,rand=sequence(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      plate(c,s*(r-8)-9,-81,18,81,'#7f5736',gold,bark);
      finial(c,s*(r-8),-71,b.opened?mint:fire);
    }
    if(!b.opened) {
      for(let x=14-r;x<r-20;x+=12) {
        plate(c,x,-52,12,52,'#815134','#cd8d54',bark);
        polygon(c,[[x,-51],[x+6,-69],[x+12,-51]],'#ae875b',bark);
      }
      for(const y of [-42,-15]) plate(c,13-r,y,b.w-26,9,'#4d4140',gold,bark);
      disc(c,0,-31,16,16,'#3b5d6e',gold,3);
      gem(c,0,-31,7,13,sun);
    }
  } else if(b.id==='bell') carillon(c,b,rand);
  else if(b.kind==='planter') orchard(c,b,rand);
  else if(b.id==='bough'||b.id==='harp') elven(c,b,rand);
  else if(b.id==='coal'||b.id==='anvil') smith(c,b,rand);
  else if(b.id==='horn'||b.id==='hide') hide(c,b);
  else {
    const count=b.id==='timber'?3:1,w=b.w/count;
    for(let i=0;i<count;i++){
      const x=(i+.5)*w-r,h=75+18*(i%2);
      plate(c,x-w/2,-h,w,h,'#bd885e','#e0be87',bark);
      for(const s of [-1,1]) {
        const u=x+s*(w/2-4);
        rect(c,u-4,-h,8,h,bark);
        stroke(c,[[x,-h+22],[u,-h]],bark,6);
      }
      arch(c,x,-12,25,h-27,glow);
      roof(c,x,-h,w*.59,52,'#233657','#3f607e');
    }
  }
}

// A running game reuses the same small, pixel-sized layers. Draw moving
// details after the cache so the hitboxes never follow bobbing pages.
function detail(c,id,t) {
  if(id==='birth') {
    for(let i=0;i<5;i++) {
      const a=i*tau/5+t*.34;
      const x=Math.cos(a)*79,y=-143+Math.sin(a)*79;
      flare(c,x,y,6,blue);
      halo(c,x,y,21,'#fd47bca4');
    }
  } else if(id==='seven') {
    for(const s of [-1,1]) sheet(c,s*(55+7*Math.cos(t)),-104+s*15+10*Math.sin(t*1.5+s),17,s*.38+t*.11,true);
  } else if(id==='balance') {
    for(const s of [-1,1]) halo(c,s*138,-150,43,'#ff4011'+(Math.sin(t*2+s)>.1?'75':'48'));
  } else if(id==='bell') {
    halo(c,0,-107,43+9*Math.sin(t*2),'#ffd56659');
  }
}

function prop(paint) {
  const buffers=new WeakMap();
  return (ctx,d,b,time,{player,reducedMotion}={})=>{
    if(b.kind==='plinth') return;
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+19)
      ctx.globalAlpha*=.35;
    if(!b.opened) disc(ctx,3,-7,b.w*.54,18,'#0a061490');
    let cache=buffers.get(ctx);
    if(!cache) {
      cache=new Map();
      buffers.set(ctx,cache);
    }
    const key=b.opened?'open':b.id;
    let layer=cache.get(key);
    if(!layer && ctx.canvas?.ownerDocument) {
      const surface=ctx.canvas.ownerDocument.createElement('canvas');
      surface.width=Math.ceil(b.w*.5)+69;
      surface.height=179;
      const brush=surface.getContext('2d');
      if(brush) {
        brush.scale(.5,.5);
        brush.translate(surface.width,316);
        paint(brush,b);
        layer=surface;
        cache.set(key,layer);
      }
    }
    if(layer) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(layer,-layer.width,-316,2*layer.width,2*layer.height);
    } else paint(ctx,b);
    detail(ctx,b.id,reducedMotion?0:time);
    ctx.restore();
  };
}

function vowels(c,d,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(820,760+FOOT);
  // One breath sketches a point, a circle, then a linked pair of arcs.
  for(let i=0;i<5;i++) {
    const a=tau*i/5+t*.18,v=(i*.67+t*.28)%1;
    const x=140*Math.cos(a),y=81*Math.sin(a);
    c.save();c.globalAlpha*=.18+.82*Math.sin(v*Math.PI);
    disc(c,x,y-23*v,6+15*v,7+14*v,null,i%2?pink:blue,2);
    if(v>.4) disc(c,x+10*v,y-37*v,15*v,15*v,null,glint,2);
    flare(c,x,y-23*v,6,sun);
    c.restore();
  }
  c.restore();
}

function margins(c,d,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  for(let i=0;i<11;i++) {
    const x=107+156*i+Math.sin(t*.73+i)*16,y=(i%2?942:515)+Math.cos(t+i)*17;
    halo(c,x,y,36,i%2?'#b56dff82':'#7df9ff69');
    sheet(c,x,y,13,.4*Math.sin(i+t*2),true);
  }
  for(let j=0;j<7;j++) {
    const x=820+Math.sin(tau*j/7)*125,y=FOOT+760-Math.cos(tau*j/7)*80;
    halo(c,x,y,12+6*Math.cos(t*2+j),'#af7bff84');
  }
}

function ashes(c,d,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  for(let i=0;i<106;i++) {
    const v=(i*.37+t*.17)%1;
    const x=41+i*167%1821+Math.sin(t+i)*12,y=(i%2?1036:585)-v*186;
    rect(c,x,y,2,7-5*v,i%3?fire:glow);
    if(i%11===0) {
      c.save();c.translate(x,y);c.rotate(i+t);
      rect(c,-3,-5,7,10,'#b87143');rect(c,-3,3,7,3,fire);
      c.restore();
    }
  }
}

function harbor(c,d,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  for(const b of layout.landmarks) {
    if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
    for(let i=0;i<b.w/7;i++) {
      const x=b.x+(i*59+t*9)%(b.w-21)-b.w/2+5;
      const y=b.y+FOOT+i*37%(b.h*.44)-b.h*.18;
      rect(c,x,y,12,2,'#bce3ff96');
    }
  }
  for(let i=0;i<60;i++) {
    const x=(t*26+173*i)%1830,y=40+(289*i+t*14)%1003+Math.sin(i+t)*7;
    gem(c,x,y,4,2,i%3?'#a4bc6e':'#d18a43');
  }
}

export default {
  [MYTH]: {
    plan:archive,ground:ground(MYTH),prop:prop(archiveArt),air:vowels,
    sprites:{
      birth:'Chambre des voyelles. Orbe noir cerclé de rose entre deux ailes de casiers vides, feuilles vierges en suspension et prisme au pied des quatre marches. Détacher les cinq éclats en orbite.',
      names:'Rayons des noms possibles. Six étages répartis sur deux meubles jumelés, montants de bronze, niches encore noires et cristal bicolore à la jointure.',
      end:'Réserve des fins. Double rayonnage bas sans livres, corniche coiffée d’une lentille constellée et deux gemmes roses sous les extrémités.',
      breath:'Stèle du souffle. Sur un socle elliptique, trois aiguilles de basalte striées de mauve. La plus haute porte un trait de lumière rose entre les deux bleues.',
      stone:'Portique des sons. Trois courtes lames minérales aux facettes violettes sur une large base d’or ancien, brève incision de couleur sous chaque pointe.',
      mirror:'Miroir du levant. Petite lentille suspendue à ras de la galerie entre deux lyres de cuivre rose. Un losange marque la face avant du socle.',
      dusk:'Réserve du couchant. Deux hautes piles de niches désertes. Une sphère à double orbite inclinée relie les pinacles comme le dernier point du ciel.',
      shell:'Coquille du bord du monde. Demi-couronne de laiton sur assise noire, deux cristaux magenta et mince globe de constellations surplombant le vide.',
      west:'Montant de la nuit. Cinq cases hautes et étroites aux fonds bleu noir, deux lanternes de rubis et prisme irisé sur les tablettes basses du côté ouest.',
      east:'Montant du matin. Cinq compartiments de bronze sombre, prisme cyan et rose dans le tiers inférieur, double épi lumineux du côté est du passage.',
      star:'Astrolabe du silence. Grand globe étoilé à anneaux entrecroisés rose et cyan, deux montants de cuivre et losange suspendu au-dessus de la base ovale.',
      shelf:'Rayonnage des futurs. Large triptyque de six loges vides, cinq feuillets ivoire sans écriture se soulèvent en éventail le long de la corniche.',
      pass:'Seuil des possibles. Fermé, cinq fuseaux roses traversés par un petit astre. Ouvert, le champ se dissipe et deux pointes turquoise bordent la voie libre.'
    },
    brief:'Archive des Mythes à Naître suspendue dans un ciel indigo. Partir de la grande table ronde où cinq sons tracent des signes fugitifs. Suivre les galeries concentriques vers les casiers vides, franchir le seuil ouest ou passer par les stèles du nord. Les nervures cyan au sol convergent sous les pages de la Chambre des voyelles.'
  },
  [LAW]: {
    plan:library,ground:ground(LAW),prop:prop(livingArt),air:margins,
    sprites:{
      seven:'Chaire des Sept Lois. Entre deux tours de livres, une arche de laiton encadre sept facettes cyan et un grimoire ouvert en lévitation. Isoler les feuillets qui s’échappent des marges.',
      index:'Index mobile. Dix travées de livres en deux baies, tranches colorées et points de lumière sous une corniche de bois. Échelle oblique au premier plan.',
      shelf:'Livres sous licence. Haute bibliothèque à quatre tablettes, reliures prune et bleu nuit soulignées d’or, deux diamants violets plantés aux angles.',
      script:'Scriptorium. Deux baies basses chargées de volumes, un grand livre ouvert entre les lampes turquoise du couronnement et ferrures aux pieds.',
      lamp:'Balise des copistes. Pupitre à double pied, cristal prismatique en apesanteur entre deux petites flammes de verre et reflet violet sur le plateau.',
      codex:'Codex des exceptions. Quatre rayons de reliures en pierre sombre et cuir, deux lanternes bleu glacier éclairent les pages d’un ouvrage hors format.',
      quill:'Réserve des plumes. Enfilade de quatre casiers de livres avec une longue échelle à barreaux de cuivre en appui sur la moitié droite.',
      reader:'Table de consultation. Large plateau en bois de rose à bordure dorée, deux pieds sculptés et pages annotées d’un grand volume couleur de miel.',
      margin:'Section des sorts libres. Deux bibliothèques jumelles, dos de parchemin et tranche cyan parmi les reliures pourpres. Une paire de gemmes au-dessus.',
      door:'Pilier des autorisations. Rayonnage étroit de quatre cases en bois laqué, sceaux violets sur les deux montants et fermoir en losange au ras du sol.',
      latch:'Pilier des révocations. Quatre rangées de minces reliures aux coiffes dorées et deux lanternes mauves en attente sur le montant droit de la barrière.',
      binder:'Table des relieurs. Petit pupitre sur pieds carrés soutenant un volume à couverture grenat, feuillets marqués et épais signet pendant au milieu.',
      press:'Presse des licences. Meuble haut à quatre étages de dossiers serrés, grand registre sur le dessus, ferrures jaunes et deux cristaux éclairant les marges.',
      pass:'Barrière des licences. Fermée, sept dos de cuir réunis par un verrou diagonal et un cristal. Ouverte, deux bornes libres à lampes cyan et intervalle dégagé.'
    },
    brief:'Bibliothèque des Sorts Vivants. Au départ, une étoile à sept pointes inscrit les Lois dans un parquet violet. Les allées à angle droit longent les tranches dorées des livres. Les escaliers du haut montent en décalé jusqu’à la réserve. Le raccourci oriental rejoint la galerie des copistes. Laisser des feuillets s’échapper au-dessus des pupitres.'
  },
  [PIT]: {
    plan:contracts,ground:ground(PIT),prop:prop(infernalArt),air:ashes,
    sprites:{
      balance:'Grande balance des dettes. Au-dessus des marches de basalte, longue traverse de bronze inclinée et deux plateaux suspendus. Un reçu rouge d’un côté, une pile de lingots de l’autre. Quatre brasiers encadrent la pesée.',
      wax:'Échoppe des sceaux. Auvent rouge festonné coiffé d’une pastille de cire, reçus cloués sous la toile et coupelles de feu contre les montants.',
      stalls:'Comptoir des regrets. Large échoppe basse accrochée par les angles. Des contrats scellés pendent du store rayé entre deux petits foyers.',
      deed:'Autel des renoncements. Trois coupelles incandescentes posées sur une table de basalte rose sombre avec une épaisse bordure de cuivre martelé.',
      chains:'Comptoir des saisies. Échoppe suspendue à deux colonnes piquées de fer, baldaquin à sept pans, torches jumelles et longues fiches de dette.',
      toll:'Guichet des amendes. Kiosque vertical rouge sombre, registre suspendu entre des lampes à huile et soubassement fermé par une grille de fer.',
      due:'Brasero des échéances. Une coupe seule à flamme en pointe, retenue par trois rivets de cuivre sur un petit carré de pierre noircie.',
      book:'Grand livre des pénalités. Trois pages de cuir pâle à sceaux rouges disposées en escalier, suspendues au-dessus d’une corniche jaune brûlé.',
      bailiff:'Borne de l’huissier. Une seule décision de justice au sceau rouge fixée entre deux piques de basalte, corbeille de feu sur la corniche.',
      knot:'Montant du péage. Cadre haut et étroit de fer rubis, chaîne à gros maillons entre les montants, flamme jaune au centre de la traverse haute.',
      hook:'Ancrage de la passerelle. Pile de pierre sombre entre deux crocs de fer rouillé, dix anneaux suspendus et lumière d’une coupe à charbon au sommet.',
      pass:'Sceau de saisie. Fermé, deux chaînes en croix sous un lourd cachet rouge. Ouvert, il ne reste que les fers de lance portant deux marques vertes.'
    },
    brief:'Marché des Contrats Brûlants. Les neuf points de la dalle de pesée se détachent devant le fléau de la balance. Deux rampes de chaînes remontent en éventail entre les échoppes suspendues. Passer par le péage des saisies ou contourner les brasiers par la corniche est. Au sud, des quittances se consument au-dessus des gouffres orange.'
  },
  [CROWN]: {
    plan:crossroads,ground:ground(CROWN),prop:prop(freeCityArt),air:harbor,
    sprites:{
      bell:'Cloche des sept ateliers. Deux tours aux tuiles bleues encadrent un bourdon doré dans sa charpente ouverte. Sept losanges au-dessus du perron, vitraux miel sur les côtés.',
      bough:'Atelier des ramures. Trois flèches elfiques aux tuiles vertes, verrières menthe et massifs de feuilles. Le toit central s’élève au-dessus des petites ailes latérales.',
      anvil:'Forge des Marteaux. Façade de granite à deux hautes cheminées, symbole du marteau sur le linteau, gueule du four et deux paniers de braises aux sommets.',
      wood:'Bosquet des artisans. Troncs tressés noueux sur un petit talus bordé de pierre, touffes de feuillage vert et or, pierre runique au pied des racines.',
      harp:'Atelier de lutherie. Pavillon elfique isolé, pointe de cuivre sur un toit de jade très élancé, grande fenêtre vert pâle et lierre autour du seuil.',
      glass:'Maison du verrier. Façade étroite à pans de bois brun, deux carreaux de lumière ambre sous un toit bleu sombre couronné d’un fleuron d’or.',
      coal:'Fonderie de la cour haute. Deux tours de pierre fumante en décalé, brassards de cuivre et cheminées à fentes rouges. Marteau incliné à gauche sur le four.',
      horn:'Atelier des cors. Grand pavillon de cuir rouge tendu sur deux mâts, cornes d’ivoire recourbées vers le haut et foyer de travail sous le rabat central.',
      hide:'Tente des tanneurs. Abri bas de peaux ocre cousues, délimité par deux défenses claires. Écu rond à losange au-dessus du foyer.',
      timber:'Maisons du quai. Trois façades à colombages surplombant le port, pignons d’ardoise bleue décalés et fenêtres à croisillons éclairées de l’intérieur.',
      mast:'Loge des charpentiers. Une large maison à poutres brun sombre et charpente apparente sous son pignon d’ardoise à arête de laiton.',
      tree:'Arbre des serments. Couronne en étages de verts sombres piqués de touches roses, branches croisées en arche au-dessus d’une lanterne vert d’eau.',
      post:'Maison du guet. Pan de bois étroit à deux écharpes, petite baie en pointe couleur de miel et toit d’ardoise bleu nuit au-dessus du péage.',
      pass:'Barrière des guildes. Fermée, palissade à pointes claires renforcée de deux traverses et d’un écu bleu. Ouverte, pieux retirés entre deux fanaux vert clair.'
    },
    brief:'Carrefour de la Cité Libre. La couronne fendue incrustée sur le rond-point fait face à la cloche. Prendre les allées obliques vers les verrières elfiques au nord-ouest et les cheminées naines au nord-est. Les tentes orques au sud-ouest et les quais humains au sud-est longent le canal. Contourner la barrière des guildes par le parvis du fondeur.'
  }
};
