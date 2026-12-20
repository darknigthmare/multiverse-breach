// Historic and fantastic sites of the City. Plans describe walking space.
// Raised artwork uses the southern edge of its own solid footprint.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function entries() {
  return [site('A',180,245,'Galerie du nord','North gallery'),site('B',1740,1040,'Porte du sud','South gate')];
}

// Eroded slabs meet at acute angles. A second causeway crosses the gulf
// behind the tilting stone when the lower slot is still closed.
function risen() {
  const edge=[[180,245],[365,133],[478,195],[629,134],[824,255],[1070,147],[1199,219],
    [1340,138],[1457,238],[1561,196],[1740,245]];
  return {
    landmarks:[
      block('fold','stacks',631,434,367,165),
      block('keel','turbine',1004,436,154,158),
      block('lintel','stacks',1216,452,121,107),
      block('blade','turbine',1511,417,179,151),
      block('slit','kiosk',235,414,156,147),
      block('rise','stacks',795,111,135,90),
      block('tide','turbine',580,915,191,89),
      block('sunken','stacks',1287,921,339,95),
      block('reef','stacks',1649,654,134,115),
      block('pass','gate',393,680,91,47),
      block('rune','stacks',482,662,69,117),
      block('jaw','stacks',304,624,70,80),
      block('foam','planter',181,875,122,87)
    ],
    paths:[
      path('horizon',75,...edge),
      path('seam',76,[365,133],[408,257],[385,498],[393,680],[393,1040]),
      path('upper',68,[180,245],[69,403],[90,742],[89,934],[180,1040],[1740,1040],[1740,812],[1845,633],[1816,381],[1740,245]),
      path('lip',98,[824,255],[871,318],[871,542],[820,746],[820,1040]),
      path('slant',71,[1199,219],[1131,338],[1136,535],[820,746],[1084,812],[1740,812]),
      path('groove',68,[1457,238],[1370,342],[1386,541],[1235,719],[1138,807]),
      path('split',74,[90,742],[181,755],[393,812],[625,797],[820,746]),
      path('deep',68,[77,539],[503,550],[691,605],[871,542],[1039,591],[1136,535],[1386,541],[1816,522]),
      path('foam',56,[503,550],[704,726],[820,746],[1041,646],[1363,707],[1547,811]),
      path('incline',51,[1084,812],[820,812]),
      path('steps',64,[1386,541],[1518,675],[1536,807],[1536,1040]),
      path('invert',52,[1740,245],[1683,423],[1788,563],[1740,812]),
      path('shelf',63,[90,742],[178,668],[164,541])
    ],
    sites:entries(),flow:run(...STREET_ROUTES.Cthulhu.slice(3),edge[1],edge[3],edge[4],edge[6],edge[8])
  };
}

// Reserve and reading room. The catalogue aisle on the right continues
// behind the librarian's screen, bypassing the barred stack entrance.
function campus() {
  const row=[[180,245],[327,245],[327,116],[561,116],[561,342],[845,342],[845,124],
    [1120,124],[1120,249],[1435,249],[1435,115],[1662,115],[1662,245],[1740,245]];
  return {
    landmarks:[
      block('window','kiosk',1048,444,343,153),
      block('lectern','stacks',667,448,205,127),
      block('maps','stacks',412,366,111,282),
      block('cabinet','stacks',1472,433,143,147),
      block('orb','turbine',236,429,103,127),
      block('folio','stacks',707,214,119,125),
      block('stacks','stacks',1279,127,162,94),
      block('scroll','kiosk',553,921,277,102),
      block('desk','stacks',1216,903,262,93),
      block('pass','gate',1640,692,116,43),
      block('deskLamp','turbine',1533,675,69,96),
      block('lamp','turbine',1747,673,74,114),
      block('west','stacks',206,696,75,124)
    ],
    paths:[
      path('manuscript',66,...row),
      path('plinth',95,[845,342],[817,342],[817,1040]),
      path('aisle',68,[327,245],[327,1040]),
      path('outer',62,[180,245],[96,245],[96,1040],[1740,1040],[1740,812],[1840,812],[1840,245],[1740,245]),
      path('turn',76,[96,555],[1840,555]),
      path('wing',63,[561,342],[532,342],[532,555],[532,807]),
      path('card',74,[1435,249],[1348,249],[1348,555],[1453,555],[1453,812],[1453,1040]),
      path('lock',61,[1640,245],[1640,812]),
      path('index',57,[1268,249],[1268,706],[1453,706]),
      path('green',76,[96,812],[1740,812]),
      path('read',53,[532,722],[1268,722]),
      path('low',52,[327,636],[446,636],[446,812]),
      path('lamp',48,[1024,555],[1024,812])
    ],
    sites:entries(),flow:run(...STREET_ROUTES.Necronomicon.slice(3),row[1],row[3],row[5],row[7],row[9])
  };
}

function dig() {
  const trail=[[180,245],[296,161],[423,237],[543,237],[673,118],[893,118],[1012,237],
    [1214,237],[1340,111],[1588,111],[1740,245]];
  return {
    landmarks:[
      block('shaft','kiosk',1045,440,419,163),
      block('camp','stacks',495,436,225,164),
      block('derrick','turbine',701,428,97,153),
      block('obelisk','turbine',1427,416,90,189),
      block('well','stacks',1681,423,162,154),
      block('campfire','planter',250,438,128,98),
      block('sign','kiosk',937,290,122,62),
      block('tools','stacks',560,907,182,89),
      block('pots','stacks',1178,916,236,99),
      block('pass','gate',1736,686,95,54),
      block('drum','stacks',1614,704,111,97),
      block('stake','turbine',1823,679,57,139),
      block('crate','stacks',312,918,117,107)
    ],
    paths:[
      path('dunes',72,...trail),
      path('cut',82,[180,245],[90,414],[90,892],[180,1040],[1740,1040],[1740,812],[1736,686],[1736,551],[1851,551],[1851,352],[1740,245]),
      path('sail',70,[423,237],[347,313],[347,620],[589,811],[805,811]),
      path('winch',59,[673,118],[625,166],[625,541],[756,672],[819,736]),
      path('return',105,[893,118],[790,221],[790,580],[819,736],[819,1040]),
      path('shadow',56,[1214,237],[1322,345],[1322,532],[1474,684],[1474,812],[1474,1040]),
      path('camp',93,[90,554],[347,554],[625,554],[819,554],[1322,554],[1851,554]),
      path('causeway',110,[1040,554],[1040,705],[930,815],[820,815]),
      path('kiln',64,[1588,111],[1536,245],[1536,559],[1443,652],[1164,652],[1040,705]),
      path('pottery',59,[930,815],[1474,815],[1736,812]),
      path('tent',52,[90,812],[429,812],[411,990],[411,1040]),
      path('step',46,[1184,554],[1184,815])
    ],
    sites:entries(),flow:run(...STREET_ROUTES['The Mummy'].slice(3),trail[1],trail[3],trail[5],trail[7],trail[9])
  };
}

function necropolis() {
  const climb=[[180,245],[252,173],[481,173],[481,259],[705,259],[809,155],[1064,155],
    [1064,255],[1286,255],[1396,145],[1520,145],[1620,245],[1740,245]];
  return {
    landmarks:[
      block('temple','kiosk',566,426,327,191),
      block('vase','stacks',886,407,113,184),
      block('tomb','stacks',1163,433,187,172),
      block('urn','stacks',1515,428,165,144),
      block('broken','turbine',251,441,91,131),
      block('steps','stacks',635,120,99,81),
      block('slab','stacks',657,912,173,85),
      block('altar','kiosk',1312,917,340,104),
      block('cypress','planter',1690,705,72,86),
      block('pass','gate',432,689,90,42),
      block('pillar','turbine',337,671,64,100),
      block('urns','stacks',537,655,61,97)
    ],
    paths:[
      path('ascent',74,...climb),
      path('sea',63,[180,245],[86,339],[86,945],[180,1040],[1740,1040],[1740,812],[1844,708],[1844,349],[1740,245]),
      path('portico',113,[481,259],[368,259],[368,555],[675,555],[820,700],[820,1040]),
      path('lyre',59,[705,259],[785,339],[785,555],[1010,555],[1010,255],[1064,255]),
      path('hearth',84,[1286,255],[1356,325],[1356,539],[1057,539],[888,708],[888,812]),
      path('hills',75,[86,812],[1740,812]),
      path('frieze',78,[86,555],[1844,555]),
      path('urn',72,[1620,245],[1710,335],[1710,555],[1533,732],[1533,1040]),
      path('gate',55,[432,555],[432,812],[432,1040]),
      path('seaRoad',56,[86,655],[175,566],[175,703],[284,812]),
      path('vow',61,[675,555],[675,812]),
      path('sword',51,[1356,555],[1356,732],[1178,732],[1098,812],[1098,1040]),
      path('rite',59,[820,700],[1009,700],[1154,555])
    ],
    sites:entries(),flow:run(...STREET_ROUTES['Altered Beast'].slice(3),climb[1],climb[3],climb[5],climb[7],climb[9])
  };
}

function churchyard() {
  const walk=[[180,245],[359,303],[516,207],[600,111],[781,162],[875,249],[1081,176],
    [1283,156],[1397,266],[1551,282],[1657,157],[1740,245]];
  return {
    landmarks:[
      block('crypt','kiosk',1180,446,184,141),
      block('oak','planter',542,414,172,184),
      block('coffin','stacks',803,457,254,123),
      block('tomb','stacks',1465,439,191,134),
      block('yew','planter',251,445,165,136),
      block('tree','planter',1717,402,102,161),
      block('graves','stacks',636,915,229,85),
      block('urn','stacks',1182,931,122,93),
      block('fence','stacks',298,857,149,82),
      block('pass','gate',1519,917,105,43),
      block('post','turbine',1391,912,89,116),
      block('briar','planter',1647,907,101,92),
      block('stone','stacks',604,228,76,74)
    ],
    paths:[
      path('moon',75,...walk),
      path('bats',64,[180,245],[69,408],[98,923],[180,1040],[1740,1040],[1740,812],[1851,668],[1851,392],[1740,245]),
      path('tomb',81,[516,207],[379,344],[373,573],[480,653],[420,806],[420,1040]),
      path('crook',66,[781,162],[655,288],[655,563],[789,697],[820,804],[820,1040]),
      path('shadow',90,[1081,176],[990,340],[990,539],[921,617],[789,697]),
      path('mound',52,[1397,266],[1328,326],[1328,547],[1194,681],[1075,804],[1075,1040]),
      path('briar',61,[1551,282],[1617,348],[1617,504],[1460,661],[1519,812],[1519,1040]),
      path('cross',72,[83,569],[373,573],[533,540],[791,579],[1043,560],[1328,547],[1603,554],[1851,529]),
      path('church',70,[85,717],[256,735],[420,806],[663,784],[820,804],[1075,804],[1519,812],[1740,812]),
      path('rose',57,[1043,560],[1132,649],[1321,664],[1460,661]),
      path('fork',55,[480,653],[663,784],[789,697]),
      path('moss',44,[1328,547],[1328,812]),
      path('mist',49,[1640,554],[1740,655],[1740,812])
    ],
    sites:entries(),flow:run(...STREET_ROUTES.MediEvil.slice(3),walk[1],walk[3],walk[5],walk[7],walk[9])
  };
}

// Nine independent pillars. The southern pair opens the original view,
// then two paths trace the material and spectral sides of the sanctuary.
function sanctuary() {
  const arch=[[180,245],[339,126],[465,126],[563,224],[719,224],[934,114],
    [1141,212],[1326,212],[1401,137],[1597,137],[1740,245]];
  return {
    landmarks:[
      block('balance','turbine',821,437,169,153),
      block('mind','turbine',557,437,119,150),
      block('time','turbine',1073,440,112,159),
      block('nature','turbine',413,654,93,135),
      block('energy','turbine',1419,453,102,120),
      block('conflict','turbine',638,918,105,109),
      block('states','turbine',1251,914,113,108),
      block('death','turbine',1660,689,104,121),
      block('dimension','turbine',281,441,101,145),
      block('altar','kiosk',1150,302,149,63),
      block('pass','gate',1548,445,101,50),
      block('wall','stacks',1674,434,123,128),
      block('crack','stacks',299,907,177,89)
    ],
    paths:[
      path('shadow',62,...arch),
      path('outer',71,[180,245],[88,337],[88,948],[180,1040],[1740,1040],[1740,812],[1835,717],[1835,340],[1740,245]),
      path('west',74,[465,126],[401,235],[401,529],[507,563],[507,644],[485,810],[485,1040]),
      path('heart',102,[719,224],[667,276],[667,534],[820,687],[820,1040]),
      path('branch',72,[934,114],[950,336],[951,548],[820,687]),
      path('mirror',71,[1326,212],[1273,328],[1273,567],[1436,730],[1534,813],[1534,1040]),
      path('bone',70,[1597,137],[1548,245],[1548,576],[1548,822]),
      path('blood',67,[88,563],[401,529],[686,559],[951,548],[1273,567],[1548,576],[1835,527]),
      path('vault',84,[88,806],[485,810],[820,781],[1186,812],[1740,812]),
      path('rise',47,[485,613],[612,740],[820,687],[1034,748],[1186,812]),
      path('thorn',69,[1176,561],[1176,801],[1088,889],[1088,1040]),
      path('inner',53,[1034,748],[1273,567]),
      path('shade',55,[401,529],[301,529],[294,636],[294,806])
    ],
    sites:entries(),flow:run(...STREET_ROUTES['Legacy of Kain'].slice(3),arch[1],arch[3],arch[5],arch[7],arch[9])
  };
}

function landing() {
  const steps=[[180,245],[297,128],[531,128],[531,213],[714,213],[714,303],[908,303],
    [1037,174],[1194,174],[1325,305],[1549,305],[1654,245],[1740,245]];
  return {
    landmarks:[
      block('chasm','kiosk',929,440,247,154),
      block('ferry','stacks',500,440,300,155),
      block('brazier','turbine',702,445,67,111),
      block('spine','stacks',1288,463,219,108),
      block('teeth','stacks',1535,449,161,121),
      block('hook','turbine',233,387,103,154),
      block('tomb','stacks',387,239,125,80),
      block('vent','stacks',600,935,244,81),
      block('embers','turbine',1204,925,168,91),
      block('pass','gate',247,638,94,58),
      block('strap','stacks',147,630,74,87),
      block('horn','turbine',344,661,82,123),
      block('helm','kiosk',1707,684,146,101)
    ],
    paths:[
      path('descent',78,...steps),
      path('bank',74,[180,245],[75,350],[75,935],[180,1040],[1740,1040],[1740,812],[1864,688],[1864,369],[1740,245]),
      path('anchor',70,[531,213],[531,322],[317,322],[317,505],[247,575],[247,812],[247,1040]),
      path('embers',63,[714,303],[769,358],[769,542],[900,673],[900,812]),
      path('toll',84,[1194,174],[1117,251],[1117,543],[1046,614],[900,673],[820,753],[820,1040]),
      path('flow',71,[1549,305],[1672,305],[1672,534],[1580,626],[1580,812],[1580,1040]),
      path('cleft',77,[75,558],[247,558],[439,558],[769,558],[900,605],[1117,543],[1441,570],[1864,570]),
      path('sill',73,[75,812],[1740,812]),
      path('ribs',60,[1441,570],[1353,658],[1353,812]),
      path('return',64,[439,558],[439,812],[439,1040]),
      path('carve',61,[605,558],[605,638],[779,812]),
      path('pact',53,[1117,543],[1117,702],[1353,702]),
      path('knee',51,[900,673],[1065,812],[1065,1040])
    ],
    sites:entries(),flow:run(...STREET_ROUTES["Dante's Inferno"].slice(3),steps[2],steps[4],steps[6],steps[8],steps[10])
  };
}

const tau=2*Math.PI;
const ink='#0b1120',white='#fbfffd',gold='#ffd082';
const orange='#ff7e33';

function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function stroke(c,edge,width) {
  c.strokeStyle=edge;c.lineWidth=width;c.stroke();
}
function fill(c,tint,edge,width) {
  if(tint){c.fillStyle=tint;c.fill();}
  if(edge)stroke(c,edge,width);
}
function trace(c,pts) {
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
}
function line(c,pts,edge,width=1) {
  trace(c,pts);stroke(c,edge,width);
}
function poly(c,pts,tint,edge,width=2) {
  trace(c,pts);c.closePath();fill(c,tint,edge,width);
}
function ellipse(c,x,y,rx,ry,tint,edge,width=2,angle=0) {
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);fill(c,tint,edge,width);
}
function arc(c,x,y,rx,ry,a,b,tint,width=1) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,a,b);stroke(c,tint,width);
}
function bevel(c,x,y,w,h,d,tint,edge=ink,width=2) {
  const b=y+h,r=x+w;
  poly(c,[[x,y+d],[x+d,y],[r-d,y],[r,y+d],[r,b-d],[r-d,b],[x+d,b],[x,b-d]],tint,edge,width);
}
function fade(c,x,y,u,v,...tints) {
  const g=c.createLinearGradient(x,y,x+u,y+v);
  tints.forEach((v,i)=>g.addColorStop(i/(tints.length-1),v));
  return g;
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}
function rand(seed) {
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}
function frame(c,draw) {
  c.save();
  c.translate(0,FOOT);
  draw();
  c.restore();
}
function roads(c,layout,layers,labels) {
  c.lineCap=c.lineJoin='round';
  for(const [tint,gap] of layers)for(const p of layout.paths)line(c,p.points,tint,p.width+gap);
  c.lineCap='butt';
  if(!labels)return;
  for(const {points,width,id} of layout.paths) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      const length=Math.hypot(u-x,v-y);
      if(length<60)continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      labels(length,width/2,id);
      c.restore();
    }
  }
}
function flecks(c,room,n,tints) {
  const next=rand(2679);
  for(let i=0;i<n;i++) {
    rect(c,next()*room.worldW,next()*room.worldH-FOOT,1+next()*4,1+next()*1.5,tints[i%tints.length]);
  }
}
function slats(c,x,y,w,h,color) {
  bevel(c,x,y,w,h,4,ink);
  for(let j=5;j<h-4;j+=6) {
    rect(c,x+4,y+j,w-8,3,color);rect(c,x+4,y+j,w-8,1,'#d7e8ef62');
  }
}
function mirrored(c,paint) {
  for(const s of [-1,1]) {
    c.save();c.scale(s,1);paint(s);c.restore();
  }
}
function disk(c,x,y,r,tint,edge,width=2) {
  ellipse(c,x,y,r,r,tint,edge,width);
}
function rod(c,x1,y1,x2,y2,w,tint,edge) {
  const pts=[[x1,y1],[x2,y2]];
  if(edge)line(c,pts,edge,w+4);
  line(c,pts,tint,w);
}
function glint(c,x,y,r,color) {
  poly(c,[[x,y-r],[x+1,y-1],[x+r,y],[x+1,y+1],[x,y+r],[x-1,y+1],[x-r,y],[x-1,y-1]],color);
}
function dust(c,room,t,amount,speed,tint) {
  for(let i=0;i<amount;i++) {
    const x=(i*137+t*speed)%room.worldW,y=i*281%room.worldH+14*Math.sin(i+t*.42);
    rect(c,x,y,2+i%3,2,tint);
  }
}
function diamond(c,x,y,w,h,tint,edge,width=2) {
  poly(c,[[x-w,y],[x,y-h],[x+w,y],[x,y+h]],tint,edge,width);
}
function stair(c,x,y,w,n,rise,face,tread,edge) {
  for(let j=0;j<n;j++){
    const u=x-w/2-j*4,v=y+j*rise;
    bevel(c,u,v,w+j*8,rise+2,3,face,edge);
    rect(c,u+3,v+1,w+j*8-6,Math.max(2,rise*.46),tread);
  }
}

// R'lyeh. Skew quays with deep green faces emerge from a shifting sea.
// The apparent joint in the great lintel runs in front, then behind it.
const tar='#071d28',jade='#396862',sea='#0f4e4b',lichen='#acdaa2';
const aqua='#61f9d1',algae='#6ea672',lilac='#d598f5';
function risenFloor(c,room,layout) {
  frame(c,()=>{
    const next=rand(379);
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,2100,1800,'#1b6459',tar,'#214f55'));
    for(let i=0;i<670;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      const shape=[[x,y],[x+38,y-17],[x+98,y+12],[x+165,y-6]];
      line(c,shape,'#377b766e',4);
      line(c,shape.slice(1,3),'#82c59673',1);
      rect(c,x+49,y-3,23,2,'#2db59a87');
    }
    for(const {x,y,w,h} of layout.landmarks) {
      poly(c,[[x-w*.5,y-h*.51],[x+w*.57,y-h*.36],[x+w*.55,y+h*.54],[x-w*.64,y+h*.61]],sea,'#6fb89d',5);
      line(c,[[x-w*.61,y+h*.5],[x-w*.32,y+h*.57],[x+w*.6,y+h*.44]],tar,9);
    }
    roads(c,layout,[[tar,23],['#457d6d',17],[tar,11],['#799a82',7],['#55776b',-5]],(l,r,id)=>{
      for(let x=38;x<l-24;x+=44) {
        const d=(x%3-1)*11;
        line(c,[[x-d,5-r],[x,r-5]],'#294545',3);
        if(id==='slant'||id==='seam'||id==='horizon') {
          line(c,[[x-15,-9],[x-8,5],[x+4,0],[x+6,10]],tar,3);
          rect(c,x-4,-3,4,8,aqua);
        }
      }
    });
    for(const [x,y,a] of [[820,775,.1],[1242,776,-.44],[402,247,.47]]) {
      c.save();c.translate(x,y);c.rotate(a);
      poly(c,[[-66,29],[-28,-41],[71,-54],[29,18]],'#355a53',tar,4);
      line(c,[[-43,15],[-21,-27],[48,-35],[26,1],[-3,5],[10,-15]],lichen,4);
      line(c,[[-39,21],[-15,-21],[34,-30]],tar,3);
      c.restore();
    }
    flecks(c,room,13200,['#021e1e47','#addfbc3c']);
  });
}
function glyph(c,x,y,r,tint) {
  line(c,[[x-r,y+r],[x-r*.5,y-r*.8],[x+r,y-r],[x+r*.2,y],[x+r*.7,y+r]],tint,3);
  rect(c,x-r*.17,y-2,4,5,tint);
}
function prism(c,x,y,w,h,s) {
  c.save();c.translate(x,y);c.scale(s,1);
  const a=[-w*.45,-3],b=[-w*.28,-h*.54],d=[w*.1,-h],e=[w*.78,-h*.88],f=[w*.44,0],g=[w*.22,-h*.55];
  poly(c,[a,b,d,e,f],jade,tar,4);
  poly(c,[d,e,g,b],fade(c,0,-h,0,h*.5,'#69ac83','#274f4c'),tar,2);
  poly(c,[e,f,[w*.06,-3],g],sea,tar,3);
  line(c,[a,b,d,e],lichen,3);
  line(c,[[w*.18,-21],[w*.32,-h*.57],[w*.64,-h*.83]],'#679a78',2);
  line(c,[[w*.04,-h*.69],[-w*.06,-h*.58],[0,-h*.42],[-w*.17,-h*.32]],tar,3);
  glyph(c,-w*.16,-h*.2,Math.min(w*.17,13),aqua);
  for(let i=0;i<6;i++)rect(c,-w*.33+i*w*.1,-h*.45+i*2,3,7,tar);
  c.restore();
}
function paradox(c) {
  prism(c,-132,-3,61,126,-1);prism(c,132,-3,64,174,1);
  glow(c,0,-95,115,'#50ffb493');
  c.save();c.translate(-3,-93);c.transform(1.09,-.09,.05,.79,0,0);
  const edge=[[-115,82],[-7,-109],[32,-109],[128,61],[105,100],[-95,100]];
  poly(c,edge,sea,tar,6);
  poly(c,[[-115,82],[-7,-109],[32,-109],[-55,42],[86,42],[105,82]],algae,tar,3);
  poly(c,[[-95,100],[-73,62],[76,62],[-7,-82],[11,-109],[110,62],[87,100]],'#32716b',tar,3);
  poly(c,[[32,-109],[128,61],[105,100],[14,-57],[34,-86]],'#518764',tar,3);
  poly(c,[[-30,41],[4,-23],[40,41]],tar,aqua,4);
  line(c,[[-93,65],[-10,-80],[6,-80]],lichen,3);
  line(c,[[99,73],[27,-51],[37,-70]],lichen,3);
  line(c,[[-68,75],[50,75],[59,86]],aqua,2);
  for(let i=0;i<5;i++)glyph(c,-82+i*13,44-i*22,5,tar);
  c.restore();
  stair(c,-17,-38,169,4,8,sea,jade,tar);
}
function risenSprite(c,b) {
  const {w,id}=b;
  if(id==='fold')paradox(c);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      prism(c,s*37,-2,18,98,s);
      diamond(c,s*38,-48,5,12,b.opened?aqua:lilac,tar);
    }
    if(!b.opened) {
      poly(c,[[-34,-14],[-27,-67],[32,-52],[30,-3]],jade,tar,4);
      glyph(c,-2,-35,17,lilac);
    }
  } else if(id==='tide'||id==='sunken'||id==='reef'||id==='foam') {
    const n=Math.max(Math.floor(w/48),2),d=w/n;
    for(let i=0;i<n;i++)prism(c,(i-(n-1)/2)*d,0,d*.92,56+25*Math.cos(i*2),i%2?-1:1);
  } else {
    const h=id==='rise'?85:id==='keel'?181:id==='blade'?166:114;
    prism(c,0,-5,w*.66,h,id==='keel'?-1:1);
    prism(c,-w*.31,-3,w*.31,h*.6,-1);
    stair(c,0,-25,w*.78,3,7,sea,jade,tar);
    if(id==='keel') {
      diamond(c,0,-110,28,47,tar,lichen,4);
      diamond(c,0,-110,14,30,aqua,sea);
    }
  }
}
function risenAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<139;i++) {
      const x=i*149%room.worldW+14*Math.sin(t+i),y=i*47%room.worldH;
      rect(c,x,y,7+5*Math.sin(t+i),2,'#79daaf99');
    }
    for(const y of [273,589,812])glow(c,812+113*Math.sin(t*.2+y),y,143,'#a8ffcb26');
  });
}
// Miskatonic. The central reading runner passes between an open folio and
// the great window. Amber pools of light alternate with cold panes.
const walnut='#462725',mahogany='#713739',cedar='#a65f3a',vellum='#ffeac2';
const shade='#271923',ember='#f7a94f',patina='#267157',lamp='#75eb9a';
function readingFloor(c,room,layout) {
  const next=rand(507);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,walnut);
    for(let i=0;i<35;i++)for(let j=0;j<90;j++) {
      const x=-70+i*97+(j%2?48:0),y=-33+j*22;
      rect(c,x,y,95,21,next()>.61?'#754136':'#61312e');
      rect(c,x+3,y+1,88,1,'#a06948');rect(c,x+7,y+6,63*next(),2,'#9b635068');
      rect(c,x+41,y+14,21,1,'#502423');
    }
    for(const {x,y,w,h} of layout.landmarks) {
      rect(c,x-w*.62,y-h*.55,w*1.24,h*1.2,'#27121880');
      rect(c,x-w*.57,y-h*.51,w*1.14,h*1.07,walnut);
      glow(c,x,y,180,'#ffb05f37');
    }
    roads(c,layout,[[shade,14],[cedar,9],[gold,3],['#452031',-2],['#852e40',-9]],(l,r,id)=>{
      for(let x=28;x<l-21;x+=39) {
        for(const y of [10-r,r-10]) {
          diamond(c,x,y,7,3,ember);
          rect(c,x-14,y,4,1,gold);rect(c,x+10,y,4,1,gold);
        }
        if(['manuscript','turn','green'].includes(id))diamond(c,x,0,9,9,mahogany,'#bc6b52');
      }
    });
    for(const x of [768,855]) {
      rect(c,x,353,8,684,'#cf9664');
      rect(c,x+2,354,3,684,'#6d2332');
    }
    for(let y=423;y<1024;y+=140) {
      diamond(c,816,y,36,60,'#581f32','#c77849',2);
      diamond(c,816,y,26,46,null,'#d59b61',2);
      for(const s of [-1,1]) {
        line(c,[[816,y+27],[816+s*13,y-12],[816,y]],'#ac7858',3);
      }
    }
    for(const [x,y,a] of [[548,612,-.21],[1182,764,.25],[904,689,.23],[338,361,.14]]) {
      c.save();c.translate(x,y);c.rotate(a);
      for(let n=0;n<3;n++) {
        rect(c,-13,-18,26,36,walnut);rect(c,-12,-17,24,34,'#c39a71');
        for(let j=0;j<5;j++)rect(c,-8,-11+j*5,12+next()*6,1,mahogany);
        c.translate(10,4);c.rotate(.28);
      }
      c.restore();
    }
    flecks(c,room,8600,['#f8c39236','#341a23a0']);
  });
}
function bookshelf(c,x,y,w,h,seed) {
  const next=rand(seed);
  const tints=['#8c2c32','#993c36','#3a7053','#a36a38','#71517a','#3e5469'];
  bevel(c,x,y,w,h,4,walnut,shade,3);
  rect(c,x+5,y+5,w-10,h-10,shade);
  for(let yy=y+h-7;yy>y+24;yy-=28) {
    for(let u=x+6;u<x+w-12;) {
      const d=4+Math.floor(next()*7),height=14+next()*10;
      rect(c,u,yy-height,d,height,tints[Math.floor(next()*6)]);
      rect(c,u+1,yy-height+3,d-2,2,gold);
      rect(c,u+1,yy-5,d-2,1,'#cc8755');
      rect(c,u,yy-height+5,1,height-12,'#ffc78465');
      u+=d+1;
    }
    rect(c,x+2,yy-2,w-4,5,cedar);rect(c,x+4,yy-2,w-8,1,gold);
  }
  for(const u of [x+2,x+w-5])rect(c,u,y+1,3,h-2,cedar);
  bevel(c,x-5,y-7,w+10,13,3,cedar,shade);
  rect(c,x-1,y-4,w,3,'#d1965c');
}
function glassHouse(c) {
  bevel(c,-156,-157,312,147,10,walnut,shade,4);
  ellipse(c,0,-121,92,55,mahogany,shade,4);
  for(let j=-1;j<=1;j++) {
    const x=j*59,h=j?137:170;
    const frame=[[x-26,-46],[x-26,29-h],[x,-h],[x+26,29-h],[x+26,-46]];
    poly(c,frame,fade(c,0,-h,0,h,'#353857','#36748a','#e7c479'),shade,5);
    poly(c,frame,null,ember,2);
    for(let i=-1;i<=1;i++)rect(c,x+12*i,20-h,2,h-66,shade);
    for(let y=30-h;y<-45;y+=25)rect(c,x-24,y,48,3,shade);
    diamond(c,x,44-h,17,26,'#903d4a',shade,3);
    diamond(c,x,44-h,8,15,gold);
    line(c,[[x-15,-79],[x+21,-109]],'#b1efff5e',4);
  }
  for(const x of [-165,98])bookshelf(c,x,-156,67,141,209+x);
  bevel(c,-139,-47,278,44,4,walnut,shade);
  for(let i=-3;i<=3;i++) {
    const x=i*36;
    bevel(c,x-16,-39,31,29,3,cedar,shade);
    rect(c,x-11,-34,22,18,walnut);rect(c,x-5,-30,10,4,gold);
  }
}
function lampStand(c,x,y,h) {
  rod(c,x,y,x,y-h,5,'#c7954c',shade);
  ellipse(c,x,y,15,4,gold,shade);
  glow(c,x,y-h+11,57,'#ffb955ac');
  ellipse(c,x,y-h,24,16,patina,shade,3);
  rect(c,x-23,y-h-1,46,11,patina);rect(c,x-24,y-h+8,48,5,lamp);
  rect(c,x-14,y-h-7,18,3,'#b4d79a');
}
function lectern(c,w) {
  bevel(c,-w*.46,-68,w*.92,60,8,walnut,shade,4);
  bevel(c,-w*.5,-78,w,19,4,cedar,shade,3);
  for(let i=-2;i<=2;i++) {
    const x=i*w*.16;
    bevel(c,x-w*.06,-49,w*.12,28,4,cedar,shade);rect(c,x-4,-38,8,4,gold);
  }
  mirrored(c,()=>{
    const page=[[0,-131],[32,-148],[76,-143],[87,-80],[36,-86],[0,-74]];
    poly(c,page,vellum,walnut,5);
    line(c,[[0,-69],[40,-79],[89,-72],[83,-135]],gold,4);
    for(let i=0;i<9;i++) {
      line(c,[[7,-126+i*5],[36,-138+i*5],[69,-134+i*5]],i%4?cedar:mahogany,i%4?1:3);
    }
    line(c,[[69,-133],[79,-91]],'#edbe77',3);
  });
  line(c,[[0,-130],[0,-73],[-11,-49]],'#ac2534',6);
  glint(c,23,-117,9,white);
}
function archiveSprite(c,b) {
  const {w,id}=b;
  if(id==='window')glassHouse(c);
  else if(id==='lectern')lectern(c,w);
  else if(id==='pass') {
    for(const x of [-52,52]){
      bevel(c,x-8,-97,16,92,4,cedar,shade);
      disk(c,x,-97,10,b.opened?lamp:gold,walnut);
    }
    if(!b.opened) {
      for(let i=-3;i<4;i++)rod(c,i*13,-11,i*13,-75,4,gold,walnut);
      for(const y of [-68,-24])rod(c,-48,y,48,y,5,cedar,shade);
      diamond(c,0,-46,13,19,walnut,gold);disk(c,0,-46,5,gold);
    }
  } else if(id==='lamp'||id==='deskLamp') {
    bevel(c,-w*.45,-42,w*.9,42,4,mahogany,shade);lampStand(c,0,-42,58);
  } else if(id==='orb') {
    rod(c,0,-9,0,-60,11,cedar,shade);
    ellipse(c,0,-9,41,9,mahogany,shade);
    disk(c,0,-93,41,'#227581',shade,4);
    for(let i=-1;i<=1;i++)ellipse(c,0,-93,16+i*8,39,null,brassTint,2,.31);
    ellipse(c,0,-93,41,14,null,gold,3,.32);
    disk(c,-13,-106,12,'#aad4b55c');
  } else if(id==='desk'||id==='scroll') {
    const r=w*.48;
    bevel(c,-r,-60,r*2,57,6,mahogany,shade,4);
    rect(c,-r,-58,r*2,8,cedar);
    for(let x=-r+11;x<r-32;x+=35) {
      rect(c,x,-43,32,28,walnut);rect(c,x+9,-37,14,4,gold);
    }
    lampStand(c,r*.61,-62,43);
    for(let j=0;j<5;j++) {
      rect(c,-79+4*(j%3),-68-j*8,68,8,j%2?patina:cedar);
      rect(c,-74+4*(j%3),-66-j*8,57,4,vellum);
    }
  } else bookshelf(c,-w*.47,id==='maps'?-198:-133,w*.94,id==='maps'?193:129,w);
}
const brassTint='#c9a158';
function archiveAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    dust(c,room,t,116,7,'#ffc57691');
    for(let j=0;j<3;j++)glow(c,987+j*62,562+8*Math.sin(t+j),106,'#aee7e730');
  });
}
// Hamunaptra. A ramp and paired lines of survey pegs divide the working
// trench from the scaffold and the two canvas shelters on its west rim.
const clay='#a65a32',sand='#e9b564',sun='#ffe89b',turquoise='#116c77';
const date='#6a3623',dune='#d68b49',cloth='#f1d29a',blue='#294b65';
function digFloor(c,room,layout) {
  const next=rand(45);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,1300,1800,'#ffde81','#d98b46','#e5b05a'));
    for(let i=0;i<630;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      arc(c,x,y,32+next()*68,18,3.54,5.6,'#a749243e',4);
      rect(c,x+3,y-14,32,2,'#ffeca586');
      if(i%3===0) {
        const c1=[[x,y],[x+42,y-22],[x+65,y-22],[x+164,y+14]];
        poly(c,c1,'#923d2252');line(c,c1.slice(0,3),'#ffedb2a1',3);
      }
    }
    for(const [x,y,w,h] of [[803,309,509,223],[473,765,208,184],[1203,846,236,117],[218,271,111,225]]) {
      for(let j=0;j<5;j++) {
        const u=x+j*12,v=y+j*11;
        bevel(c,u,v,w-j*24,h-j*22,7,j===4?clay:'#df9951',date,1);
        rect(c,u+9,v+2,w-j*24-18,3,sand);
      }
    }
    roads(c,layout,[[clay,12],[sun,6],['#f5c780',0]],(l,r,id)=>{
      for(let x=28;x<l-25;x+=42) {
        for(const y of [8-r,r-8]) {
          rect(c,x-3,y-2,7,5,clay);rect(c,x-3,y-3,6,2,sun);
        }
        if(['dunes','cut','camp'].includes(id)) {
          rect(c,x-4,-6,9,5,'#c7814b');rect(c,x+9,4,8,4,'#c7814b');
        }
      }
    });
    for(let i=0;i<10;i++) {
      const x=935-i*11,y=527+i*15,w=199+i*12;
      bevel(c,x,y,w,16,3,'#b76737',date,1);
      rect(c,x+3,y+1,w-5,10,'#e7b271');
      rect(c,x+w*.42,y,2,11,clay);
      for(const dx of [x+6,x+w-15])rect(c,dx,y+1,8,10,turquoise);
    }
    for(let i=0;i<8;i++) {
      const x=599+i*32;
      line(c,[[x,828],[x+6,816],[x+12,825],[x+18,817]],clay,3);
      rect(c,x+2,832,17,3,turquoise);
    }
    flecks(c,room,29200,['#ffe8a977','#99462756']);
  });
}
function hieroglyphs(c,x,y,n) {
  for(let i=0;i<n;i++) {
    const v=y+17*i;
    if(i%3===0) {
      poly(c,[[x-7,v+11],[x,v-2],[x+7,v+11]],clay,date,1);
      rect(c,x-3,v+7,7,2,sun);
    } else if(i%3===1) {
      disk(c,x,v+3,4,turquoise,date,1);rect(c,x-1,v+6,3,7,date);
    } else {
      line(c,[[x-6,v+3],[x,v+11],[x+6,v+3]],turquoise,3);rect(c,x-6,v,12,2,date);
    }
  }
}
function pylon(c,x,w,h) {
  const r=w*.5;
  poly(c,[[x-r,-5],[x-r*.72,-h],[x+r*.72,-h],[x+r,-5]],fade(c,x-r,0,w,0,clay,sand,sun,sand,dune),date,3);
  for(let y=-h+17;y<-9;y+=17) {
    rect(c,x-r*.71,y,r*1.41,1,'#a4552570');rect(c,x-9+y%14,y,1,16,'#a4552575');
  }
  for(const s of [-1,1]) {
    const u=x+s*r*.47;
    rect(c,u,-h+23,4,h-36,turquoise);
  }
  hieroglyphs(c,x,25-h,Math.floor((h-39)/17));
  bevel(c,x-r*.89,-h,w*.89,20,5,blue,date);
  rect(c,x-r*.79,10-h,w*.78,5,sun);
  bevel(c,x-r,-19,w,17,3,dune,date);
}
function excavation(c) {
  // A cut in the sandstone with buried stairs and an open lintel.
  for(let j=0;j<6;j++) {
    const x=-171+17*j,y=-51-21*j;
    bevel(c,x,y,-2*x,25,5,clay,date,2);
    rect(c,x+3,y+1,-2*x-6,13,dune);
    rect(c,x+7,y+1,-2*x-14,3,sun);
    for(let u=x+17;u<-x;u+=33)rect(c,u,y+1,2,17,clay);
  }
  rect(c,-64,-102,128,95,walnut);
  rect(c,-45,-96,90,90,shade);rect(c,-31,-80,62,70,ink);
  for(const s of [-1,1]) {
    pylon(c,s*147,110,140);
    pylon(c,s*71,48,113);
    rect(c,s*35-4,-62,8,49,clay);
    diamond(c,s*35,-65,7,13,sun,clay);
    glow(c,s*35,-63,42,'#ff87259a');
  }
  bevel(c,-100,-131,200,30,4,turquoise,date,4);
  for(let j=-4;j<=4;j++) {
    const x=20*j;
    line(c,[[x-8,-125],[x,-115],[x+8,-125]],sun,3);
    rect(c,x-7,-109,14,3,brassTint);
  }
  diamond(c,0,-124,37,26,blue,date,3);
  disk(c,0,-124,14,gold,date,3);disk(c,0,-124,8,clay);
  stair(c,0,-33,115,3,9,clay,sun,date);
}
function shelter(c,w) {
  for(const s of [-1,1]) {
    rod(c,s*w*.31,-109,s*w*.49,-9,3,date);
    rod(c,s*w*.47,-21,s*w*.47,-4,6,walnut);
  }
  poly(c,[[-w*.38,-9],[-w*.3,-104],[-w*.08,-143],[w*.32,-105],[w*.4,-6]],cloth,date,3);
  poly(c,[[-w*.14,-6],[0,-99],[w*.23,-8]],walnut,date);
  poly(c,[[0,-99],[w*.24,-95],[w*.22,-43]],sand,date,2);
  poly(c,[[-w*.41,-71],[-w*.11,-150],[w*.26,-130],[w*.43,-76]],'#f6dfb3',date,4);
  for(let j=0;j<5;j++)rod(c,-w*.1+j*w*.063,-145+j*4,-w*.35+w*j*.153,-78,2,dune);
  rod(c,-w*.41,-71,w*.43,-76,6,clay,date);
  bevel(c,-w*.34,-48,w*.22,46,3,corkTint,date);
  slats(c,-w*.32,-41,w*.18,26,clay);
  rod(c,w*.27,-124,w*.27,-163,4,date);
  poly(c,[[w*.27,-163],[w*.45,-155],[w*.27,-144]],rustTint,date);
}
const corkTint='#bd8755',rustTint='#b53d26';
function pulley(c,w,h) {
  for(const s of [-1,1]) {
    rod(c,w*s*.37,-8,0,-h,7,corkTint,date);
    rect(c,w*s*.37-9,-14,18,13,date);
  }
  rod(c,-w*.24,20-h,w*.24,20-h,8,corkTint,date);
  disk(c,0,10-h,15,date,walnut);
  disk(c,0,10-h,8,gold,walnut);
  rect(c,-2,20-h,4,h-75,walnut);
  bevel(c,-17,-63,34,32,5,clay,date);
  rect(c,-17,-55,34,5,cloth);
}
function pots(c,w) {
  const n=Math.max(Math.floor(w/44),2),d=w/n;
  for(let i=0;i<n;i++) {
    const x=(i+.5-n/2)*d,h=61+14*(i%2);
    ellipse(c,x,-29,d*.41,24,i%2?dune:clay,date,2);
    bevel(c,x-d*.22,-h,d*.44,h-42,4,clay,date);
    ellipse(c,x,2-h,d*.32,7,date,sand,3);
    arc(c,x,-27,d*.39,6,0,Math.PI,sun,4);
    rect(c,x-d*.27,-37,4,13,gold);
  }
}
function digSprite(c,b) {
  const {w,id}=b;
  if(id==='shaft')excavation(c);
  else if(id==='camp')shelter(c,w);
  else if(id==='derrick'||id==='well')pulley(c,w,id==='well'?110:145);
  else if(id==='pots'||id==='campfire'||id==='drum')pots(c,w);
  else if(id==='obelisk'||id==='stake'||id==='sign') {
    const h=id==='obelisk'?141:id==='sign'?68:98;
    poly(c,[[-w*.36,-h],[0,-h-36],[w*.36,-h]],sun,date,3);
    pylon(c,0,w,h);
  } else if(id==='pass') {
    for(const s of [-1,1])pylon(c,s*39,19,75);
    if(!b.opened) {
      bevel(c,-32,-53,64,47,5,dune,date,3);
      for(const x of [-14,0,14])hieroglyphs(c,x,-44,2);
    }
  } else {
    const n=Math.floor(w/55);
    for(let i=0;i<n;i++) {
      const x=-w*.5+i*w/n;
      bevel(c,x,-56,w/n,52,5,corkTint,date);
      rod(c,x+3,-53,x+w/n-5,-9,6,sand,date);
      rod(c,x+3,-9,x+w/n-5,-53,6,sand,date);
    }
  }
}
function digAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    dust(c,room,t,341,88,'#fff0c391');
    for(let i=0;i<80;i++) {
      const x=(i*189+t*64)%room.worldW;
      rect(c,x,i*117%room.worldH,16+i%11,2,'#ffe7a679');
    }
  });
}
// The coastal necropolis. Marble terraces ascend from the sea between
// ochre funerary jars, a ruined portico and raised burial slabs.
const marble='#fff0c8',ochre='#db9570',umber='#664244',indigo='#374887';
const hedge='#346a52',wine='#9a3046',olive='#8ea45b',stone='#bd8d7e';
function greekKey(c,x,y,n,size,tint) {
  for(let i=0;i<n;i++) {
    const u=x+i*size;
    line(c,[[u,y],[u,y-size*.72],[u+size*.75,y-size*.72],[u+size*.75,y-size*.26],
      [u+size*.31,y-size*.26],[u+size*.31,y-size*.49]],tint,2);
  }
}
function tombFloor(c,room,layout) {
  const next=rand(1105);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,room.worldH,'#e9b470','#b67d65','#508ea0'));
    for(let i=0;i<1900;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      ellipse(c,x,y,10+next()*29,4+next()*14,i%3?'#ac645345':'#eec5898b');
      if(i%3===0) {
        for(let j=-1;j<2;j++)line(c,[[x,y],[x+5*j,y-6-next()*9]],i%2?olive:'#876640',2);
      }
    }
    for(const y of [63,349,686,933,1324]) {
      const coast=[[0,y+65],[511,y+65],[741,y+95],[1226,y+95],[1489,y+52],[2046,y+52],[room.worldW,y-30]];
      for(const [w,tint] of [[45,umber],[36,'#844743'],[29,'#ba6e56'],[23,stone],[14,marble]])line(c,coast,tint,w);
    }
    for(let j=0;j<2;j++) {
      const water=fade(c,0,0,0,890,'#368db2','#286894');
      const x=j?1842:0,w=j?95:115;
      rect(c,x,-24,w,1203,water);
      for(let i=0;i<184;i++)rect(c,x+next()*(w-22),next()*1180,19,2,'#b3eaf392');
    }
    roads(c,layout,[[umber,16],[ochre,11],[marble,7],[stone,2],['#e3bf95',-6]],(l,r,id)=>{
      for(let x=28;x<l-24;x+=44) {
        rect(c,x,5-r,2,2*r-10,'#b88c79');rect(c,x+2,6-r,2,2*r-12,marble);
        if(['frieze','portico','ascent'].includes(id)) {
          for(const y of [18-r,r-9])greekKey(c,x+5,y,2,16,indigo);
        }
      }
    });
    c.save();c.translate(819,706);
    for(let j=0;j<12;j++) {
      const y=j*19;
      bevel(c,-83,y,166,19,4,stone,umber);
      rect(c,-80,y+2,160,11,marble);
      rect(c,-30,y+1,60,17,wine);rect(c,-24,y+3,48,2,'#d0735c');
      for(const x of [-32,30])rect(c,x,y,3,18,gold);
    }
    c.restore();
    flecks(c,room,15000,['#a3492e36','#ffefc781']);
  });
}
function flute(c,x,y,w,h,top) {
  const g=fade(c,x-w/2,y,w,0,umber,ochre,marble,marble,ochre,stone);
  bevel(c,x-w/2,y-h,w,h,4,g,umber,2);
  for(let j=-1;j<2;j++)rect(c,x+j*w*.24-1,y-h+8,2,h-15,stone);
  bevel(c,x-w*.69,y-12,w*1.38,14,3,marble,umber);
  if(top) {
    bevel(c,x-w*.74,y-h-5,1.48*w,13,3,marble,umber);
    rect(c,x-w*.6,y-h+3,w*1.2,3,ochre);
    for(const s of [-1,1])disk(c,x+s*w*.56,y-h+2,w*.16,ochre,umber);
  } else {
    poly(c,[[x-w*.5,y-h+11],[x-w*.23,y-h-13],[x+w*.1,y-h],[x+w*.5,y-h-6],[x+w*.5,y-h+10]],marble,umber);
    line(c,[[x-w*.23,y-h],[x+w*.16,y-h+15],[x-w*.09,y-h+29]],umber,2);
  }
}
function portico(c) {
  bevel(c,-122,-114,240,92,4,'#894541',umber,3);
  for(const s of [-1,1]) {
    rect(c,s*65-19,-102,38,72,wine);
    diamond(c,s*65,-62,12,22,ochre,marble);
  }
  rect(c,-42,-92,84,66,umber);
  rect(c,-28,-82,56,56,indigo);
  for(let j=-2;j<=2;j++)if(j!==0)flute(c,j*59,-27,34,93,true);
  bevel(c,-153,-135,306,25,5,indigo,umber,4);
  greekKey(c,-142,-115,15,19,marble);
  poly(c,[[-155,-136],[0,-187],[151,-136]],marble,umber,4);
  poly(c,[[-111,-141],[0,-178],[117,-141]],'#c68360',umber);
  for(const s of [-1,1])line(c,[[s*11,-152],[s*31,-161],[s*52,-151],[s*79,-147]],marble,4);
  diamond(c,0,-157,19,13,gold,wine,3);
  stair(c,0,-28,288,3,8,stone,marble,umber);
}
function amphora(c,x,y,r) {
  c.save();c.translate(x,y);
  for(const s of [-1,1])ellipse(c,r*.68*s,-r*1.96,r*.49,r*.62,null,umber,6);
  ellipse(c,0,-r*1.26,r,r*1.22,fade(c,-r,0,r*2,0,wine,ochre,clay),umber,3);
  rect(c,-r*.51,-r*2.83,r*1.02,r*.59,clay);
  ellipse(c,0,-r*2.83,r*.71,r*.19,umber,ochre,3);
  ellipse(c,0,-r*.1,r*.48,r*.12,umber);
  for(const y1 of [-r*1.62,-r*.79])arc(c,0,y1,r*.9,r*.17,0,Math.PI,umber,4);
  for(let j=-1;j<=1;j++)diamond(c,j*r*.56,-r*1.09,r*.19,r*.31,umber);
  c.restore();
}
function grave(c,w) {
  const front=fade(c,-w*.5,0,w,0,stone,marble,ochre);
  bevel(c,-w*.44,-78,w*.88,61,6,front,umber,3);
  bevel(c,-w*.49,-93,w*.98,24,7,marble,umber,3);
  bevel(c,-w*.46,-68,w*.92,12,2,indigo,umber);
  for(let x=13-w*.4;x<w*.4;x+=23)rect(c,x,-65,11,4,marble);
  diamond(c,0,-40,21,15,wine,umber);
  stair(c,0,-16,w*.89,2,7,stone,marble,umber);
}
function greekSprite(c,b) {
  const {w,id}=b;
  if(id==='temple')portico(c);
  else if(id==='tomb'||id==='slab')grave(c,w);
  else if(id==='vase'||id==='urn'||id==='urns') {
    if(id==='urn')for(const s of [-1,1])amphora(c,s*37,-7,31);
    else amphora(c,0,-7,id==='vase'?43:23);
    stair(c,0,-15,w*.81,2,6,stone,marble,umber);
  } else if(id==='pass') {
    for(const s of [-1,1])flute(c,s*36,-4,16,70,true);
    if(!b.opened) {
      bevel(c,-30,-57,60,53,4,wine,umber);
      greekKey(c,-24,-39,3,17,gold);diamond(c,0,-23,14,11,marble,umber);
    }
  } else if(id==='cypress') {
    for(const s of [-1,1]) {
      const x=s*13;
      rod(c,x,-4,x,-88,7,umber);
      ellipse(c,x,-83,18,59,hedge,umber,2);
      ellipse(c,x-4,-88,8,47,olive);
    }
  } else if(id==='altar') {
    for(const j of [-3,-2,-1,1,2,3])flute(c,j*48,-17,32,63-9*Math.cos(j),false);
    stair(c,0,-17,w*.93,2,7,stone,marble,umber);
  } else if(id==='steps') {
    stair(c,0,-66,66,6,10,stone,marble,umber);
  } else flute(c,0,-5,w*.61,id==='broken'?131:85,false);
}
function greekAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<88;i++) {
      const x=(i*219+t*35)%room.worldW,y=i*173%room.worldH+11*Math.sin(t+i);
      ellipse(c,x,y,6,2,'#8e9a4ac7',null,1,t+i);
    }
  });
}
// Gallowmere. Mossy banks rise either side of a bent path. Silhouettes
// have deliberately angled joints, bulging masonry and crooked spires.
const dusk='#1d1834',violet='#493e76',moss='#476959',night='#100e24';
const moon='#b3c6f5',slate='#6a6594',mint='#b2fa9f',fog='#829377';
function churchFloor(c,room,layout) {
  const next=rand(961);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,900,room.worldH,dusk,'#2e4262','#16394e'));
    for(let i=0;i<2200;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      ellipse(c,x,y,10+next()*38,6+next()*14,i%3?'#263247a9':'#38646383');
      for(let j=0;j<4;j++) {
        const d=(j-2)*5;
        line(c,[[x+d,y],[x+2*d,y-8-next()*11]],i%2?'#1e2a35':'#4b7165',2);
      }
    }
    for(const {x,y,w,h} of layout.landmarks) {
      ellipse(c,x,y,w*.63,h*.58,'#17202c');
      ellipse(c,x-4,y-8,w*.59,h*.57,moss);
    }
    roads(c,layout,[[night,16],[moss,9],['#34404d',2],['#635f70',-4]],(l,r)=>{
      for(let x=28;x<l-28;x+=37) {
        const d=next()*9;
        poly(c,[[x-14,8-r],[x+14,11-r],[x+17,r-13],[x-11,r-8],[x-16,d]],next()>.4?'#837686':'#787888','#514858',2);
        line(c,[[x-11,11-r],[x+9,13-r]],'#b5a7b3',2);
        if(next()>.5)line(c,[[x-13,d],[x+4,d-7],[x+1,d+7]],violet,2);
      }
    });
    for(const [x,y,a] of [[832,746,.26],[1306,692,-.2],[519,628,-.14]]) {
      c.save();c.translate(x,y);c.rotate(a);
      poly(c,[[-25,-49],[29,-42],[49,23],[0,62],[-40,51],[-49,-5]],violet,night,3);
      line(c,[[-22,-47],[4,-23],[-22,0],[4,21],[0,62]],night,5);
      line(c,[[-25,-43],[0,-23],[-25,0],[1,21]],mint,2);
      c.restore();
    }
    flecks(c,room,11300,['#cce2b943','#10102069']);
  });
}
function boneTree(c,w,h) {
  const wood='#563352';
  const scale=w/180;
  c.save();c.scale(scale,h/170);
  poly(c,[[-69,-6],[-19,-32],[-3,-92],[-39,-132],[-19,-161],[3,-169],[-10,-139],
    [24,-105],[6,-36],[48,-14],[17,-16],[38,-2],[0,-8],[-38,-1],[-29,-16]],wood,night,4);
  line(c,[[-47,-15],[-13,-34],[4,-91],[-34,-131],[-17,-157]],'#94668a',4);
  for(const s of [-1,1]) {
    const branch=[[0,-81],[s*48,-99],[s*54,-145],[s*78,-165],[s*93,-148],[s*83,-140]];
    const twig=[[s*49,-104],[s*83,-102],[s*96,-126]];
    line(c,branch,night,13);line(c,branch,wood,7);line(c,twig,night,9);line(c,twig,wood,4);
    line(c,[[s*46,-102],[s*31,-128],[s*39,-147]],night,6);
  }
  line(c,[[9,-51],[-4,-44],[7,-69]],night,3);c.restore();
}
function headstone(c,x,y,h,s) {
  c.save();c.translate(x,y);c.rotate(s*.18);
  const w=h*.24;
  poly(c,[[-w,0],[-w*1.1,-h*.6],[-w*.47,-h*.76],[0,-h],[w,-h*.69],[w*.84,0]],slate,night,4);
  line(c,[[-w,0],[-w*.95,-h*.55],[0,5-h]],moon,3);
  diamond(c,0,-h*.53,w*.48,h*.14,night,mint,1);
  for(let i=0;i<3;i++)rect(c,-w*.58,-h*.31+6*i,w*1.04,3,violet);
  c.restore();
}
function bramble(c,w) {
  for(let j=-4;j<=4;j++) {
    const x=j*w*.099;
    ellipse(c,x,-11,w*.115,8+4*Math.sin(j),moss,night);
    line(c,[[x-5,-14],[x-7,-26],[x+5,-17],[x+7,-29]],fog,3);
  }
}
function gable(c,w) {
  poly(c,[[-72,-8],[-62,-112],[0,-148],[69,-99],[79,-6]],violet,night,5);
  for(let j=0;j<7;j++) {
    rect(c,-60,-93+j*12,124,3,dusk);
    for(let i=-1;i<=1;i++)rect(c,i*36+j%2*13,-91+j*12,3,11,dusk);
  }
  poly(c,[[-48,-8],[-43,-67],[-16,-93],[11,-102],[39,-70],[43,-8]],night,slate,6);
  for(let j=-2;j<=2;j++) {
    const x=j*14;
    const h=65-Math.abs(j)*8;
    rect(c,x-5,-h,9,h-7,'#285159');
    rect(c,x-4,9-h,4,h-20,'#5d9384');
  }
  const ridge=[[-90,-94],[-36,-132],[-19,-160],[10,-182],[6,-155],[80,-111],[92,-94],[24,-118],[-4,-127],[-48,-99]];
  poly(c,ridge,dusk,night,4);line(c,ridge.slice(0,4),moon,3);
  for(const s of [-1,1]) {
    headstone(c,s*62,-9,80,s);
    disk(c,s*62,-55,6,mint,night);
  }
  diamond(c,-4,-119,14,24,dusk,slate,3);
  diamond(c,-4,-119,5,12,mint);
  stair(c,0,-22,w*.56,3,6,violet,slate,night);
}
function openGrave(c,w) {
  const a=w*.43;
  poly(c,[[-a,-16],[-a+31,-87],[a,-73],[a-31,-7]],violet,night,5);
  poly(c,[[-a+17,-25],[-a+40,-72],[a-18,-62],[a-41,-19]],night,moss,4);
  glow(c,0,-56,78,'#5ffab889');
  c.save();c.translate(6,-32);c.rotate(-.16);
  poly(c,[[-a,-57],[-a+42,-112],[a,-92],[a-28,-42]],slate,night,5);
  line(c,[[-a+15,-61],[-a+48,-103],[a-17,-89]],moon,3);
  diamond(c,0,-76,39,14,violet,night,2);
  diamond(c,0,-76,16,6,mint);
  c.restore();
  for(const x of [-85,54])headstone(c,x,-16,44,x>0?1:-1);
}
function graveSprite(c,b) {
  const {w,id}=b;
  if(id==='crypt')gable(c,w);
  else if(id==='coffin')openGrave(c,w);
  else if(id==='pass'||id==='fence') {
    for(const s of [-1,1])headstone(c,w*.43*s,-4,81,s*.4);
    if(!b.opened) {
      for(let i=-2;i<=2;i++) {
        const x=i*w*.14,h=84-16*Math.abs(i);
        rod(c,x,-9,x,-h,4,violet,night);diamond(c,x,-h,6,12,slate,night);
      }
      rod(c,-w*.4,-31,w*.4,-31,5,slate,night);
    }
  } else if(b.kind==='planter') {
    boneTree(c,w*.81,id==='oak'?164:id==='briar'?65:114);bramble(c,w);
  } else {
    const n=Math.max(Math.floor(w/52),1);
    for(let j=0;j<n;j++)headstone(c,(j-(n-1)/2)*w/n,-12,78+37*Math.sin(j*3+1),j%2?-1:1);
    bramble(c,w);
  }
}
function graveAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<63;i++) {
      const x=i*149%room.worldW+13*Math.cos(i+t),y=i*259%room.worldH+9*Math.sin(t+i);
      glow(c,x,y,16,'#a8ffad85');rect(c,x,y,2,3,mint);
    }
    for(let i=0;i<41;i++) {
      const x=(i*321+t*23)%room.worldW,y=116+i*287%room.worldH;
      c.save();c.translate(x,y);c.scale(1,.15);glow(c,0,0,162,'#bed2f733');c.restore();
    }
  });
}
// Nosgoth. The nine stones are individual solids, with a different
// inlay for each domain. Their shadows bend away from the fracture in
// the world. The same fissure divides the materials of the two arcades.
const blood='#942842',voidBlue='#0d2434',nightAsh='#27283d';
const frost='#80ecdc',phantom='#309999',iron='#645466',bone='#ead8b9';
const powers={
  balance:[174,112,'#ffe095',1],mind:[145,79,'#ee92c8',-1],
  time:[164,76,'#98aaff',1],nature:[135,69,'#9dea84',-1],
  energy:[178,61,'#ffe37a',1],conflict:[109,76,'#f96149',-1],
  states:[121,76,'#54ecd3',1],death:[144,71,'#bf82ff',1],
  dimension:[149,78,'#84dafa',-1]
};
function sigil(c,id,x,y,r,tint) {
  c.save();c.translate(x,y);c.scale(r/18,r/18);
  if(id==='balance') {
    rod(c,0,-14,0,16,3,tint);rod(c,-17,-9,17,-9,3,tint);
    for(const s of [-1,1]) {
      const u=s*12;
      poly(c,[[u-6,5],[u,-8],[u+6,5]],null,tint,2);
      poly(c,[[u-8,5],[u,10],[u+8,5]],tint);
    }
    diamond(c,0,-14,5,5,tint);
  } else if(id==='mind') {
    diamond(c,0,0,19,12,null,tint,3);ellipse(c,0,0,4,8,tint);
    line(c,[[-12,-11],[0,-17],[11,-11]],tint,2);
  } else if(id==='time') {
    line(c,[[-13,-17],[13,-17],[-12,17],[12,17],[-13,-17]],tint,3);
    poly(c,[[-7,-11],[7,-11],[0,-2]],tint);poly(c,[[-8,14],[8,14],[0,6]],tint);
  } else if(id==='nature') {
    line(c,[[0,18],[0,-13]],tint,4);
    for(const s of [-1,1])line(c,[[0,8],[s*13,1],[s*15,-11],[0,-1]],tint,3);
    diamond(c,0,-14,5,6,tint);
  } else if(id==='energy') {
    poly(c,[[4,-19],[-14,4],[0,2],[-7,20],[14,-3],[3,-2],[11,-19]],tint);
  } else if(id==='conflict') {
    for(const s of [-1,1]) {
      rod(c,14*s,-15,-14*s,16,4,tint);
      rod(c,-14*s,5,-4*s,14,3,tint);
    }
  } else if(id==='states') {
    for(const s of [-1,1])line(c,[[-16*s,5*s],[-16*s,-8*s],[4*s,-8*s],[4*s,-15*s],[17*s,-6*s]],tint,3);
  } else if(id==='death') {
    diamond(c,0,-6,16,13,null,tint,3);
    for(let i=-1;i<2;i++)rod(c,i*7,4,i*7,15,3,tint);
    disk(c,0,-6,4,tint);
  } else {
    diamond(c,0,0,15,20,null,tint,2);diamond(c,0,0,8,11,null,tint,3);
    line(c,[[-17,0],[17,0]],tint,3);
  }
  c.restore();
}
function splitFloor(c,room,layout) {
  const next=rand(702);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,1840,0,'#471c2a','#412531','#133244','#096774'));
    for(let j=0;j<20;j++)for(let i=0;i<27;i++) {
      const x=i*118-87+(j%2)*59,y=j*93-45;
      const tone=x<832?'#60414d':'#1d5360';
      bevel(c,x,y,116,91,16,tone,night,3);
      line(c,[[x+6,y+34],[x+18,y+7],[x+93,y+7]],x<832?'#845456':'#5f8893',2);
      for(let k=0;k<6;k++)rect(c,x+next()*100,y+next()*73,next()*10,2,'#0e122750');
    }
    const shadows=[];
    for(const b of layout.landmarks)if(powers[b.id]) {
      const {x,y,w,h}=b;
      const s=x<823?-1:1;
      const d=y+h*.5;
      const shadow=[[x-w*.44,d],[x+w*.44,d],[x+117*s+w*.4,d+154],[x+121*s-w*.43,d+154]];
      shadows.push(shadow);
      const r=w*.56;
      diamond(c,x,y,r*1.35,h*.73,nightAsh,iron,4);
      diamond(c,x,y,r*1.09,h*.6,s===1?'#356877':'#693d4b',bone,3);
    }
    const lanes=fade(c,0,0,1650,0,'#805054','#795062','#4b5a76','#377484','#32878f');
    roads(c,layout,[[night,21],[iron,14],[bone,7],[nightAsh,2],[lanes,-7]],(l,r,id)=>{
      for(let x=26;x<l-25;x+=39) {
        const d=next()*12;
        line(c,[[x,7-r],[x+d,0],[x-3,r-7]],'#1c1b33a8',2);
        if(['blood','shadow','heart'].includes(id))diamond(c,x,0,8,4,bone,night,1);
      }
    });
    for(const shape of shadows)poly(c,shape,'#09101e74');
    const crack=[[850,-25],[890,107],[801,227],[873,366],[814,520],[854,623],
      [791,726],[835,795],[788,891],[855,996],[822,1149],[906,1276],[811,room.worldH]];
    line(c,crack,night,24);line(c,crack,phantom,12);line(c,crack,frost,4);
    for(const [x,y] of crack) {
      line(c,[[x,y],[x+49,y-5],[x+61,y+16],[x+118,y-8]],night,5);
      line(c,[[x,y],[x+49,y-5],[x+61,y+16],[x+118,y-8]],frost,1);
      glow(c,x,y,66,'#49e9ce55');
    }
    flecks(c,room,12000,['#cf627123','#42dbd62a']);
  });
}
function stonePillar(c,id) {
  const [h,w,color,s]=powers[id],r=w*.5;
  const light=s>0?'#84c2c1':'#c6a194';
  const face=fade(c,-r,0,w,0,nightAsh,iron,light,bone,iron,nightAsh);
  // A chipped cap and offset break between the two load-bearing sections.
  const k=h*.65;
  const cut=[[-r*.72,-k+6],[-r*.33,-k-9],[r*.03,-k+10],[r*.37,-k-4],[r*.72,-k+6]];
  poly(c,[[-r*.84,-24],...cut,[r*.84,-24]],face,night,4);
  c.save();c.translate(s*4,-5);
  poly(c,[[-r*.77,4-h],...cut,[r*.77,4-h]],face,night,4);
  line(c,cut,color,2);
  bevel(c,-r,1-h,w,12,4,iron,night);
  bevel(c,-r*.87,12-h,w*.87,10,3,light,night);
  const x=s*w*.2;
  poly(c,[[x-9,1-h],[x+1,-h-12],[x+14,1-h]],iron,night,2);
  c.restore();
  for(const a of [-1,1]) {
    const x=r*.61*a;
    rect(c,x,28-h,4,h*.21,nightAsh);
    rect(c,x,-k+15,4,k-39,nightAsh);
    rect(c,x+1,-k+25,1,k-51,light);
  }
  const u=Math.min(w*.37,32),y=-h*.46;
  diamond(c,0,y,u*1.05,u*1.34,night,iron,4);
  diamond(c,0,y,u*.86,u*1.12,voidBlue,color,2);
  sigil(c,id,0,y,u*.63,color);
  if(id==='balance') {
    for(const side of [-1,1]) {
      const x=side*70;
      poly(c,[[x-14,-19],[x-5,-115],[x,-143],[x+8,-103],[x+12,-19]],iron,night,3);
      line(c,[[x,-105],[x,-38]],color,2);
    }
  }
  stair(c,0,-26,id==='balance'?154:w*1.04,3,8,nightAsh,light,night);
}
function pillarSprite(c,b) {
  const {w,id}=b;
  if(powers[id])stonePillar(c,id);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      const x=s*42;
      poly(c,[[x-8,-2],[x-8,-68],[x,-104],[x+9,-58],[x+9,-2]],iron,night,4);
      diamond(c,x,-48,5,16,b.opened?frost:blood);
    }
    if(!b.opened) {
      for(let i=-2;i<=2;i++)line(c,[[i*14,-12],[i*9,-37],[i*14,-65]],blood,6);
      diamond(c,0,-39,26,32,nightAsh,blood,3);
      sigil(c,'death',0,-39,14,bone);
    }
  } else {
    stair(c,0,-46,w*.84,4,10,iron,bone,night);
    if(id==='altar') {
      bevel(c,-51,-73,102,31,9,nightAsh,night,3);
      for(let i=-1;i<=1;i++)diamond(c,i*27,-56,8,9,frost,night);
    } else line(c,[[-43,-44],[-11,-26],[-27,-12],[-4,-3]],night,7);
  }
}
function pillarAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<97;i++) {
      const x=i*179%room.worldW+14*Math.cos(i+t),y=room.worldH-(i*197+t*29)%room.worldH;
      rect(c,x,y,2,4,x<820?'#f54369af':'#8afaffba');
    }
    for(let i=0;i<10;i++)glow(c,808+33*Math.sin(i+t*.4),111*i,42,'#77fce25c');
  });
}
// Gates of Hell. Descending landings and iron treads hang above moving
// embers. Nine inset lintels on the approach mark the beginning of the
// descent. The barge can be reached from upstream around a closed chain.
const obsidian='#180f19',ore='#59303a',lava='#f7511e',coal='#341926';
const soot='#1c1018',fire='#ff9f30',smoke='#ae5344',lemon='#fff08f';
function infernoFloor(c,room,layout) {
  const next=rand(192);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,1500,'#2d0b19','#bc3015','#681321',obsidian));
    for(let i=0;i<380;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      const shape=[[x-41,y+24],[x,y-8],[x+42,y+6],[x+102,y-13],[x+162,y+19]];
      line(c,shape,'#54121f',18);line(c,shape,lava,6);line(c,shape,fire,2);
    }
    for(let j=0;j<20;j++)for(let i=0;i<22;i++) {
      const x=i*149-67+(j%2?70:0),y=98*j-16;
      const d=next()*41;
      if(next()>.86)continue;
      const stones=[[x-65,y-d],[x-8,y-48],[x+64,y-24],[x+58,y+32],[x-4,y+50],[x-69,y+28]];
      poly(c,stones,coal,obsidian,7);
      line(c,stones.slice(0,4),'#813436',3);
      line(c,[[x-46,y+11],[x-7,y-14],[x+12,y+7],[x+33,y-8]],obsidian,5);
    }
    for(const {x,y,w,h} of layout.landmarks) {
      bevel(c,x-w*.58,y-h*.52,w*1.16,h*1.13,16,coal,obsidian,5);
      rect(c,x-w*.46,y+h*.54,w*.92,4,lava);
    }
    roads(c,layout,[[obsidian,25],[smoke,14],[fire,9],[obsidian,4],['#613942',-5]],(l,r,id)=>{
      for(let x=28;x<l-29;x+=32) {
        line(c,[[x,7-r],[x+3,0],[x,r-7]],obsidian,3);
        rect(c,x-4,9-r,7,5,fire);rect(c,x-4,r-13,7,5,fire);
        if(id==='descent')line(c,[[x-6,-10],[x+6,0],[x-6,10]],gold,4);
      }
    });
    c.save();c.translate(911,552);c.rotate(.29);
    for(let j=0;j<9;j++) {
      const y=j*28,w=118-j*3;
      bevel(c,-w,-12+y,2*w,27,6,ore,soot,3);
      rect(c,3-w,y-9,w*2-6,6,'#995243');
      for(const s of [-1,1]) {
        const x=s*(w-15);
        diamond(c,x,y,8,11,obsidian,smoke);
        diamond(c,x,y,4,7,j%3?lava:lemon);
      }
      for(let i=0;i<=j;i++)rect(c,(i-j/2)*7,y,3,7,fire);
    }
    c.restore();
    flecks(c,room,14500,['#f6ae7730','#45101d82']);
  });
}
function flame(c,x,y,r) {
  glow(c,x,y-r,2.1*r,'#ff6c11cc');
  const edge=[[x-r*.48,y],[x-r*.6,y-r],[x-r*.3,y-r*.61],[x-r*.12,y-r*1.88],[x+r*.41,y-r*1.08],[x+r*.6,y-r*.4],[x+r*.35,y]];
  poly(c,edge,orange,lava,3);
  poly(c,[[x-r*.29,y],[x-r*.17,y-r*1.25],[x+r*.27,y-r*.4],[x+r*.19,y]],lemon);
}
function tooth(c,x,y,w,h,s) {
  c.save();c.translate(x,y);c.scale(s,1);
  poly(c,[[-w*.49,0],[-w*.6,-h*.51],[-w*.31,-h*.79],[w*.66,-h],[w*.11,-h*.59],[w*.47,0]],ore,obsidian,4);
  poly(c,[[w*.66,-h],[w*.11,-h*.59],[w*.47,0],[0,-3],[-w*.12,-h*.56]],smoke);
  line(c,[[w*.43,-h*.91],[0,-h*.69],[-w*.31,-h*.49],[-w*.21,-h*.31]],fire,2);
  for(let i=0;i<3;i++)rect(c,-w*.44,-11-i*8,w*.79,5,obsidian);
  c.restore();
}
function links(c,x,y,n,angle) {
  c.save();c.translate(x,y);c.rotate(angle);
  for(let i=0;i<n;i++) {
    ellipse(c,0,i*12,i%2?4:8,10,null,obsidian,6);
    arc(c,0,i*12,i%2?4:8,10,3.54,5.32,smoke,2);
  }
  c.restore();
}
function maw(c) {
  const mouth=[[-78,-8],[-70,-98],[-52,-132],[0,-171],[52,-132],[70,-98],[78,-8]];
  poly(c,mouth,fade(c,0,-179,0,168,obsidian,'#53101a',lava,fire),obsidian,7);
  for(let j=-4;j<=4;j++) {
    const x=j*14,y=-160+Math.abs(j)*13;
    poly(c,[[x-9,y],[x+8,y],[x,y+41+(j%2)*18]],ore,obsidian,3);
  }
  for(const s of [-1,1]) {
    tooth(c,s*99,-6,39,132,-s);
    tooth(c,s*66,-8,47,168,-s);
    links(c,s*49,-121,7,s*.36);
    flame(c,s*86,-33,21);
    line(c,[[s*27,-129],[s*51,-107],[s*48,-66]],fire,4);
  }
  diamond(c,0,-154,28,33,obsidian,lava,3);
  diamond(c,0,-154,12,23,fire);
  diamond(c,0,-154,4,16,lemon);
  for(let j=-2;j<=2;j++)flame(c,j*17,-16,19+7*Math.cos(j));
  stair(c,0,-19,141,3,6,obsidian,smoke,soot);
}
function ferry(c) {
  poly(c,[[-145,-110],[-108,-75],[90,-65],[138,-136],[128,-77],[89,-17],[-82,-18],[-119,-47]],ore,soot,5);
  line(c,[[-137,-98],[-102,-66],[89,-57],[131,-114]],fire,4);
  for(const y of [-44,-30])rod(c,-88,y,94,y,4,smoke,obsidian);
  for(let i=0;i<5;i++) {
    const x=i*31-75;
    rod(c,x,-86,x+22,-8,6,smoke,soot);
    poly(c,[[x+9,-21],[x+21,-32],[x+32,-9],[x+18,-1]],coal,obsidian);
  }
  rod(c,-109,-71,-110,-141,8,smoke,obsidian);
  flame(c,-110,-133,19);
  links(c,124,-116,6,.45);
  for(const x of [-55,65]) {
    rod(c,x,-59,x,-99,5,obsidian);
    flame(c,x,-96,17);
  }
}
function infernoSprite(c,b) {
  const {w,id}=b;
  if(id==='chasm')maw(c);
  else if(id==='ferry')ferry(c);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      tooth(c,s*38,0,15,85,s);flame(c,s*37,-49,b.opened?8:15);
    }
    if(!b.opened) {
      for(const s of [-1,1])links(c,29*s,-65,7,s*.91);
      diamond(c,0,-42,17,21,coal,fire,3);diamond(c,0,-44,7,12,lava);
    }
  } else if(id==='spine'||id==='teeth'||id==='tomb'||id==='vent') {
    const n=Math.floor(w/37);
    for(let j=0;j<n;j++) {
      const x=(j-(n-1)/2)*w/n;
      tooth(c,x,-5,w/n*.82,id==='vent'?49+j%2*21:89+34*Math.sin(j),j<n/2?1:-1);
    }
    stair(c,0,-22,w*.89,3,6,obsidian,smoke,soot);
  } else {
    const h=id==='hook'?102:78;
    tooth(c,0,-5,Math.min(w*.57,45),h,1);
    bevel(c,-w*.43,-h+31,w*.86,27,10,obsidian,smoke,3);
    if(id==='hook'||id==='strap')links(c,-11,11-h,7,-.34);
    for(const x of w>=114?[-32,0,32]:[0])flame(c,x,28-h,Math.min(w*.34,32));
  }
}
function infernoAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<318;i++) {
      const x=i*433%room.worldW+18*Math.sin(t+i),y=room.worldH-(i*87+t*(22+i%37))%room.worldH;
      rect(c,x,y,2,2+i%4,i%2?fire:lemon);
      if(i%11===0)glow(c,x,y,14,'#ff4f2177');
    }
  });
}
// Cache each painted silhouette by its own id. Live accents remain local
// to the same contact point; walking behind an object fades both layers.
const cache=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time=0,{player,reducedMotion}={})=>{
    const foot=b.y+b.h/2,t=reducedMotion?0:time;
    ctx.save();ctx.translate(b.x,foot+FOOT);
    if(player && player.y<foot && player.y>foot-216 && Math.abs(player.x-b.x)<b.w/2+21)ctx.globalAlpha*=.35;
    if(!b.opened)ellipse(ctx,0,-10,b.w*.54,18,'#03061285');
    let sprites=cache.get(ctx);
    if(!sprites||sprites.draw!==draw) {
      sprites={draw,images:new Map()};
      cache.set(ctx,sprites);
    }
    const key=b.opened?'open':b.id;
    const mid=Math.ceil(b.w/2)+65,base=290;
    let layer=sprites.images.get(key);
    if(!layer&&ctx.canvas?.ownerDocument) {
      const tile=ctx.canvas.ownerDocument.createElement('canvas');
      tile.width=2*mid;tile.height=base+39;
      const brush=tile.getContext('2d');
      if(brush) {
        brush.translate(mid,base);draw(brush,b);layer=tile;
        sprites.images.set(key,layer);
      }
    }
    if(layer)ctx.drawImage(layer,-mid,-base);
    else {ctx.save();draw(ctx,b);ctx.restore();}
    if(b.id==='fold')glow(ctx,3,-74,33+12*Math.sin(t*2),'#5fffccb4');
    else if(b.id==='lectern')glow(ctx,23,-117,21+7*Math.sin(t),'#ffed97c4');
    else if(b.id==='shaft')for(const s of [-1,1])glow(ctx,s*35,-65,30+10*Math.sin(t*7+s),'#ffbe6595');
    else if(b.id==='temple')glint(ctx,19*Math.sin(t),-157,8,gold);
    else if(b.id==='coffin')glow(ctx,0,-56,31+12*Math.sin(t),'#6bffc68a');
    else if(powers[b.id]) {
      const [h,,col]=powers[b.id];
      glow(ctx,0,-h*.46,22+10*Math.cos(t*1.35),col+'66');
    }
    else if(b.id==='chasm')glow(ctx,0,-154,46+14*Math.sin(t*3),'#ff61158e');
    ctx.restore();
  };
}
export default {
  Cthulhu:{
    plan:risen,ground:risenFloor,prop:painter(risenSprite),air:risenAir,
    brief:'À R’lyeh, l’océan remplit les angles laissés vides entre les blocs émergés. Les dalles montent de biais vers un triangle de pierre qui se replie sur lui-même. Depuis la fourche, chercher à gauche la petite porte violette ou prendre la longue chaussée du large. Détacher les reflets sous les arêtes, les joints gravés, les prismes et le brouillard salin.',
    sprites:{
      fold:'Seuil des trois angles. Faire passer chaque poutre de jade devant la suivante, puis derrière la précédente. Cinq incisions noires grimpent vers le sommet. Laisser luire le vide turquoise au centre, au-dessus des quatre degrés décalés.',
      keel:'Quille de la cité. Très haute dalle penchée à gauche, avec un fin contrefort strié et une profonde mortaise en losange. Isoler l’amande de lumière qui flotte au creux de la pierre.',
      lintel:'Linteau oblique. Accoler deux blocs étroits de hauteurs inégales, coiffe pâle rongée de sel et pied noir sur trois marches patinées.',
      blade:'Lame de la côte. Tailler une grande face moussue en biais, les flancs en vert bouteille et une profonde entaille noire montant du socle vers la tranche.',
      slit:'Fente de l’ouest. Deux pans de basalte écartés au sommet laissent une rainure sombre entre leurs pieds. Trois petits degrés s’enfoncent dans le joint.',
      rise:'Ressaut du large. Courte table inclinée, contrepoids d’ardoise vert sombre et lignes jaune lichen au bord des deux grandes faces supérieures.',
      tide:'Dents de la marée. Trois morceaux de digue usés, couchés en sens alternés et couverts d’une mince pellicule verte. Concentrer les petites gravures près du pied.',
      sunken:'Gradins engloutis. Former une longue vague de sept piliers tronqués aux angles rentrants, stries de lumière froide dans les creux et algues sur les tranches.',
      reef:'Récif de l’est. Deux grands éclats trapus convergent vers une faille en V. Tailler un signe anguleux turquoise dans chaque partie restée à l’ombre.',
      pass:'Verrou de la chaussée. Fermé, un battant de jade de travers porte un glyphe violet entre deux prismes minces. Ouvert, retirer la dalle et faire virer les deux incrustations latérales au vert d’eau.',
      rune:'Borne de la rive droite. Fine pierre levée à la pointe déportée, inscription lumineuse tout en bas et trois courtes marches noires devant le fût.',
      jaw:'Croc du seuil. Éclat de schiste sombre dont le bord supérieur remonte côté mer. Donner au petit renfort une arête blanchie par le ressac.',
      foam:'Écueil d’écume. Ébrécher une paire de dalles basses en jade noir, puis souligner leurs coupes horizontales par deux liserés vert pâle très fins.'
    }
  },
  Necronomicon:{
    plan:campus,ground:readingFloor,prop:painter(archiveSprite),air:archiveAir,
    brief:'À la bibliothèque de Miskatonic, une allée de tapis grenat file entre le grand livre ouvert et les vitraux de la salle de lecture. Les casiers dessinent de petites cours intérieures et obligent à rejoindre le fonds réservé par la grille des lampes ou par le couloir sud. Séparer parquet ciré, tapis à franges, feuillets égarés, mobilier et poussière dans la lumière.',
    sprites:{
      window:'Baie de la salle de lecture. Trois lancettes de verre bleu enchâssées dans un grand cintre de noyer. Monter en losange les carreaux couleur miel et rubis. Encastrer des casiers de livres aux deux bouts.',
      lectern:'Pupitre du fonds interdit. Déployer deux pages gondolées de vélin au-dessus de cinq panneaux en bois ciré. Un signet carmin pend au centre. Réserver un point de lumière indépendant sur la feuille droite.',
      maps:'Rayon de cartographie. Très haute bibliothèque de noyer à moulure de cuivre. Serrer des dos de livres verts et roux de hauteurs différentes, quelques tranches d’or au fond de chaque case.',
      cabinet:'Armoire des acquisitions. Encadrement d’acajou large et peu profond, tablette débordante, registres indigo et reliures de cuir fauve soulignées par des filets dorés.',
      orb:'Globe des constellations. Suspendre une sphère de verre bleu pétrole sur un petit pied de bois tourné. Tracer les méridiens inclinés au laiton, avec un reflet laiteux au nord-ouest.',
      folio:'Réserve des manuscrits. Petite étagère en noyer sombre à trois côtés saillants. Les volumes serrés gardent une mince bande de parchemin clair sous leur coiffe.',
      stacks:'Rayon du fond. Disposer les ouvrages en groupes compacts derrière une large corniche couleur cannelle. Intercaler du bleu nuit et du vert sombre entre les reliures chaudes.',
      scroll:'Comptoir des retours. Long meuble bas bordé de tiroirs à poignées dorées. Pencher légèrement cinq livres empilés sur la gauche et éclairer le bois à droite sous une opaline verte.',
      desk:'Table des catalogues. Aligner des casiers de bois rouge à fentes en laiton. Poser les registres fermés à l’opposé d’une lampe à pied fin, halo ambre sur le rebord.',
      pass:'Grille des collections. Fermée, sept barreaux de cuivre et deux traverses entourent une serrure en losange. Ouverte, dégager toute la travée et conserver les bornes de chêne aux pommeaux verts.',
      deskLamp:'Lampe intérieure. Petit coffre d’acajou, tige dorée et verre émeraude à bord plat. Sous l’abat-jour, fondre le jaune chaud dans le brun de la tablette.',
      lamp:'Veilleuse du couloir. Vasque de verre vert sur un pied mince de laiton, reflet horizontal très blanc et socle de bois rouge biseauté côté grille.',
      west:'Casier de prêt. Une seule travée de bois foncé à rayons étroits, quelques dos bordeaux entre les verts et des rectangles de papier crème sur les reliures.'
    }
  },
  'The Mummy':{
    plan:dig,ground:digFloor,prop:painter(digSprite),air:digAir,
    brief:'À Hamunaptra, les tranchées de fouille découpent les bancs de sable en longues terrasses. Le grand escalier monte vers les deux flammes de la chambre scellée. La piste passe entre la tente et le treuil, puis contourne le chantier par les caisses au sud et les jarres à l’est. Distinguer vent de sable, ressauts du sol, traces des fouilleurs et objets du camp des années 1920.',
    sprites:{
      shaft:'Entrée des fouilles. Encadrer une ouverture noire de deux pylônes massifs de grès blond, frises géométriques turquoise et disque solaire au-dessus du linteau. Détacher les deux torches de la volée de marches.',
      camp:'Tente des archéologues. Grande toiture de toile écrue tendue sur des haubans bruns, rabat relevé sur un intérieur chocolat, fanion brique au mât droit et malle striée à gauche.',
      derrick:'Treuil du puits. Deux perches de bois reliées au sommet par une roue sombre. Suspendre un seau de cuir fauve sous les câbles et laisser un jour net entre les pieds.',
      obelisk:'Aiguille du désert. Grand monolithe couleur miel à sommet pyramidal très clair. Faire descendre une colonne de signes rouges et bleu Nil sous une corniche de pierre bleue.',
      well:'Poulie des déblais. Écarter les jambes claires du portique au-dessus d’une ouverture brune. Garder la corde bien verticale et la lèvre du seau à mi-hauteur.',
      campfire:'Poteries de cuisine. Deux grands pots bas d’argile rouge aux cols noircis, étroits anneaux crème sur la panse et touche de soleil sur le rebord.',
      sign:'Stèle de chantier. Bloc court à fronton pyramidal, coiffé d’une épaisse traverse bleue. Graver une marque rouge entre deux signes turquoise sur sa face ocre.',
      tools:'Malles de l’expédition. Trois caisses en planches épaisses protégées de lattes croisées couleur paille. Peindre les joints et les coins de bois en brun brûlé.',
      pots:'Dépôt des céramiques. Disposer cinq jarres de tailles alternées, avec les lèvres tournées vers la lumière. Donner à chaque col une ombre dense et une bague de craie.',
      pass:'Porte des réserves. Fermée, la dalle ocre sertie entre deux stèles porte deux colonnes de signes. Ouverte, l’enlever en gardant les deux coiffes bleues et leurs montants sculptés.',
      drum:'Réserve d’eau. Deux jarres ventrues à col étroit posées côte à côte. Rapporter des bandeaux de faïence claire au-dessus du renflement de terre cuite.',
      stake:'Borne de l’est. Très fine stèle de grès, couronnement bleu en surplomb et pointe jaune. Une rainure centrale reçoit les marques minérales de la piste.',
      crate:'Caisses de provisions. Paire de coffres en bois de palmier aux arêtes usées. Les contreventements en X dessinent de grandes diagonales blondes sur les panneaux bruns.'
    }
  },
  'Altered Beast':{
    plan:necropolis,ground:tombFloor,prop:painter(greekSprite),air:greekAir,
    brief:'Dans la nécropole grecque, une bande pourpre gravit le grand escalier de marbre et se divise entre les caveaux. À gauche, longer la frise cobalt pour atteindre le temple à quatre colonnes. À droite, retrouver les cyprès puis les vestiges du péristyle. Garder séparés la roche rose, les allées à méandres, les ombres des urnes et les feuilles d’olivier.',
    sprites:{
      temple:'Temple de la colline. Quatre colonnes cannelées soutiennent une architrave bleu profond ornée de grecques ivoire. Dans le triangle du fronton, un éclat d’or surmonte le vide indigo de la porte.',
      vase:'Amphore votive. Monter sur deux dalles de marbre une haute panse de terre orange aux reflets rouges. Fermer les anses en deux boucles minces autour du col et peindre les losanges à l’engobe brun.',
      tomb:'Tombe du parvis. Poser une table de pierre claire aux angles coupés sur un coffre de marbre rosé. Une frise bleue court sous le rebord et un losange grenat marque la face avant.',
      urn:'Urnes jumelles. Disposer deux amphores plus courtes sur une base commune à deux degrés. Anses rondes, bandes d’ocre rouge et motifs sombres contre les épaules en terre cuite.',
      broken:'Fût du rivage. Colonne solitaire de marbre jaune pâle aux cannelures creuses et à la tête brisée net en biais. Faire ressortir la fracture sur le côté ombré.',
      steps:'Degrés du sommet. Six marches étroites de calcaire aux nez blancs et aux contremarches couleur terre rose, sous une lumière rasante venant du large.',
      slab:'Caveau de la voie basse. Couvercle épais de marbre blanc sur un socle biseauté de pierre tendre. Souligner d’indigo le joint du couvercle et incruster une pierre rouge au centre.',
      altar:'Péristyle ruiné. Deux groupes de trois fûts de colonnes décapitées sur une double estrade de pierre. Laisser une interruption franche au milieu des six sommets dentelés.',
      cypress:'Cyprès funéraires. Deux houppiers élancés très sombres aux reflets vert olive, enracinés côte à côte sur de fins troncs d’écorce brune.',
      pass:'Barrière votive. Fermée, une tenture pourpre à bordure grecque et losange crème joint deux petits fûts cannelés. Ouverte, retirer le tissu en gardant les deux chapiteaux et leurs ombres.',
      pillar:'Tambour de la barrière. Tronçon bas de marbre ivoire, base évasée et fente oblique découpant la partie supérieure. Glisser une ombre rose dans les cannelures.',
      urns:'Offrande du seuil. Petite urne de terre orangée à deux anses, lèvres brun foncé et ruban de losanges grenat, posée seule sur un mince degré de marbre.'
    }
  },
  MediEvil:{
    plan:churchyard,ground:churchFloor,prop:painter(graveSprite),air:graveAir,
    brief:'Au cimetière de Gallowmere, les pavés de guingois bifurquent au pied d’un cercueil entrouvert. Monter entre le vieux chêne et la crypte à pignon, puis redescendre par les tertres vers le portillon du sud-est. Superposer les herbes humides, les pierres de travers, les bancs de brume et les feux follets sans masquer le tracé.',
    sprites:{
      crypt:'Crypte penchée. Coiffer une arcade violette d’un pignon d’ardoise tiré sur la droite. Une lucarne vert menthe surplombe le trou noir de la grille, entre deux stèles inclinées vers le toit.',
      oak:'Chêne du caveau. Tordre un tronc pourpre en plusieurs fourches aux branches crochues. Détourer le vide entre les spirales et couvrir le bas du tronc de ronces couleur mousse.',
      coffin:'Sarcophage entrouvert. Décaler un lourd couvercle d’ardoise marqué d’un losange au-dessus d’une cuve de travers. Laisser filtrer une lueur verte entre les petites stèles des angles.',
      tomb:'Enclos des caveaux. Trois stèles inégales aux sommets cassés alternent les inclinaisons. Évider chaque face d’un petit losange noir ourlé de vert et garnir le pied d’épines.',
      yew:'If des tombes anciennes. Arbre sec à la fourche basse, bois presque noir dans les creux et branches enroulées comme des crochets. Faire ramper les ronces sur toute la largeur.',
      tree:'Bois mort de la lisière. Silhouette noueuse et serrée dont les rameaux reviennent au-dessus du tronc. Deux touffes d’épines retiennent les racines.',
      graves:'Carré des oubliés. Quatre pierres funéraires violettes aux épaules de travers, stries de burin et fentes sombres en losange. Nouer les ronces entre les socles.',
      urn:'Deux stèles du creux. Une grande dalle et sa voisine plus basse émergent d’un massif épineux. Souligner les angles saillants de bleu de lune.',
      fence:'Clôture du couchant. Cinq fers de lance violets piqués sur une traverse rouillée entre deux stèles qui penchent en sens contraire. Faire dépasser la pointe du centre.',
      pass:'Portillon des ronces. Fermé, les cinq pointes de la grille montent en gradins vers le centre. Ouvert, retirer fers et traverse pour laisser un passage entre les stèles obliques.',
      post:'Pierre du gardien. Haute borne de schiste violet coiffée d’une pointe asymétrique. Faire ressortir le motif évidé et trois traits de burin dans le clair de lune.',
      briar:'Épine du portillon. Arbuste bas aux rameaux cassés en angles brusques, bois prune sur un large coussin de griffes vertes recourbées vers le passage.',
      stone:'Stèle de la crête. Pierre isolée aux bords irréguliers creusée d’une encoche noire en losange, au milieu d’une touffe de ronces dissimulant les dernières gravures.'
    }
  },
  'Legacy of Kain':{
    plan:sanctuary,ground:splitFloor,prop:painter(pillarSprite),air:pillarAir,
    brief:'À Nosgoth, la fracture lumineuse sépare le dallage couleur de sang des reliefs bleus du monde spectral. Le chemin des neuf Piliers se divise au pied de l’Équilibre. Longer les failles jusqu’au sceau oriental ou revenir par la transversale basse. Peindre chaque fût rompu, son emblème et sa lueur sur des calques indépendants de la roche fendue.',
    sprites:{
      balance:'Pilier de l’Équilibre. Large colonne entre deux éclats acérés. Inscrire les deux plateaux d’une balance en or sur un écu de pierre nuit, sous une cassure lumineuse décalée vers la droite.',
      mind:'Pilier de l’Esprit. Un œil rose à pupille verticale s’ouvre dans le losange noir du fût. Déporter le couronnement brisé côté pourpre, avec un reflet cuivré dans la pierre.',
      time:'Pilier du Temps. Étirer un sablier bleu pervenche dans un double losange gravé. Donner à la partie supérieure du fût un décalage franc au-dessus du joint lumineux.',
      nature:'Pilier de la Nature. Colonne mince de pierre chaude fendue en trois pointes au-dessus d’un emblème vert tendre. Deux feuilles géométriques entourent un bourgeon de lumière.',
      energy:'Pilier de l’Énergie. Long fût étroit à gorge sombre sur les côtés, fracture soulignée de jaune vif et éclair d’or oblique au milieu de l’écu.',
      conflict:'Pilier du Conflit. Courte colonne aux reflets de cuivre brisée sur la gauche. Croiser deux lames incandescentes sur son cartouche sombre et rehausser la faille de rouge vif.',
      states:'Pilier des États. Deux flèches turquoise de sens opposés décrivent la transformation dans le losange central. Lumière froide en bordure des marches et du fût disloqué.',
      death:'Pilier de la Mort. Un œil creux et trois traits verticaux violets suggèrent un crâne sur la pierre noire. Souligner de mauve la déchirure sous le chapiteau.',
      dimension:'Pilier des Dimensions. Un trait bleu clair traverse deux losanges concentriques sur fond d’abîme. Faire glisser le haut du fût vers la gauche au niveau de la fracture.',
      altar:'Autel spectral. Quatre larges degrés gris à nez d’os pâle soutiennent une pierre d’offrande presque noire. Trois cristaux turquoise affleurent à hauteur identique sur sa face.',
      pass:'Sceau de la Mort. Fermé, cinq liens rouges retiennent une plaque frappée d’un crâne d’ivoire. Ouvert, dissiper le sceau et ses liens, puis illuminer en turquoise les deux pointes latérales.',
      wall:'Mur de l’est. Quatre assises de pierre de fer profilées en marches sous des tranches couleur os. Creuser une seule lézarde en zigzag de la table jusqu’au pied.',
      crack:'Escalier effondré. Massif de quatre degrés très larges à faces mauve sombre. Un trait de rupture noir fend les arêtes claires de biais, près du côté gauche.'
    }
  },
  "Dante's Inferno":{
    plan:landing,ground:infernoFloor,prop:painter(infernoSprite),air:infernoAir,
    brief:'Aux portes de l’Enfer, neuf degrés de basalte se resserrent en oblique, chacun marqué d’une entaille de feu supplémentaire. La voie haute remonte vers la gueule embrasée. Bifurquer vers l’embarcadère de l’Achéron ou franchir le passage aux chaînes à l’ouest. Isoler les coulées sous la croûte noire, les pontons rivetés, les dents de roche et les étincelles.',
    sprites:{
      chasm:'Seuil de la descente. Bâtir une haute arche en forme de mâchoire, deux défenses de chaque côté et des pointes sous la voûte. Suspendre deux chaînes au-dessus de cinq langues de feu. Faire pulser le cristal orange de la clef.',
      ferry:'Barque de l’Achéron. Relever les deux extrémités d’une longue coque brûlée dont le plat-bord rougeoie. Appuyer cinq rames contre le flanc, une torche haute à gauche et une chaîne à la proue.',
      brazier:'Vasque de l’embarcadère. Couronner un éperon de basalte d’une coupe noire à bords saillants. Une unique pointe de feu citron perce le halo rouge.',
      spine:'Crête du gouffre. Cinq grandes côtes volcaniques recourbées vers le milieu surgissent de trois gradins de roche presque noire. Tracer sur les arêtes des filets de lumière orange.',
      teeth:'Défenses de l’est. Quatre lames irrégulières de minerai bordeaux aux pointes tournées les unes vers les autres. Glisser le reflet des coulées dans le pli de chaque lame.',
      hook:'Amarre du passeur. Long croc sombre retenant une chaîne à sept maillons sur son flanc. Une flamme élancée sort du rebord de fer qui embrasse la pierre.',
      tomb:'Tombe de la berge. Aligner trois pointes de roche vitrifiée de hauteurs différentes sur une base en gradins, tranches éclairées de biais par l’Achéron.',
      vent:'Évents de la lave. Alterner six dents de basalte, les plus basses presque couchées sur les trois niveaux du socle. Souligner leurs flancs d’une fente incandescente.',
      embers:'Brasier des degrés. Longue vasque d’obsidienne aux coins biseautés. Trois flammes égales à cœur jaune vif s’élèvent au-dessus de son pied de roche recourbée.',
      pass:'Péage des chaînes. Fermé, croiser deux lourdes chaînes sur un médaillon de lave entre des défenses enflammées. Ouvert, retirer chaînes et médaillon et réduire chaque flamme à une veilleuse.',
      strap:'Attache de la rive. Maillons noirs aux bords rougeoyants pendant sous une coupe de métal sombre. Fixer la coupelle sur une dent de roche presque entièrement dans l’ombre.',
      horn:'Corne du péage. Étroite pointe de pierre fendue, prise dans une épaisse bague de fer. Monter la flamme unique au-dessus du décrochement de la pointe.',
      helm:'Feux du retour. Trois pointeaux de feu jaillissent d’une vasque large en fer noir légèrement cuivré. Dessiner sous la coupe le pied coudé qui l’ancre à la rive.'
    }
  }
};
