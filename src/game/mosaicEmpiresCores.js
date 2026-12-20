// The forum, judgement hall, living labyrinth and river bureau are separate
// city plans. Coordinates locate the actor; paint floors at the actor's feet.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const roman='Imperium Aeternum',kemet='Kemet: The Devoured Sun';
const aegea='Aegea: War of the Moirai',mandate='Mandate of Nine Heavens';
const circuit=(world,...points)=>run(...STREET_ROUTES[world].slice(3),...points);

function forumPlan() {
  const high=[[180,245],[342,245],[433,154],[621,154],[713,246],
    [854,246],[947,153],[1060,153],[1060,235],[1293,235],[1415,113],
    [1578,113],[1710,245],[1740,245]];
  return {
    landmarks:[
      block('seasons','stacks',853,437,104,144),
      block('senate','kiosk',1150,442,254,142),
      block('vestals','fountain',548,438,200,143),
      block('aqueduct','stacks',248,428,201,158),
      block('rostra','stacks',1493,443,275,138),
      block('calendar','turbine',1189,97,96,78),
      block('altar','fountain',829,101,146,91),
      block('archive','kiosk',578,266,96,81),
      block('autumn','planter',240,681,148,147),
      block('ash','planter',1595,655,132,110),
      block('winter','planter',1429,919,139,92),
      block('janus','stacks',1275,912,157,99),
      block('tablets','stacks',455,915,130,96),
      block('pass','gate',580,915,108,44),
      block('eagle','turbine',678,915,71,109),
      block('vine','planter',271,920,114,107)
    ],
    paths:[
      path('omens',69,...high),
      path('forum',100,[78,573],[1740,573]),
      path('sacred',74,[853,246],[853,294],[723,368],[723,524],[820,621],[820,1040]),
      path('curia',68,[853,294],[965,364],[960,523],[862,621],[820,621]),
      path('arch',64,[342,245],[389,292],[389,624],[460,695],[575,695],[692,812],[1740,812]),
      path('seasons',65,[460,695],[343,812],[65,812]),
      path('upper',60,[1293,235],[1313,255],[1313,578],[1196,695],[1079,812]),
      path('foreign',54,[1196,695],[1313,812]),
      path('circus',64,[180,245],[78,347],[78,920],[180,1040],[1740,1040],[1740,245]),
      path('tribune',56,[343,812],[692,812]),
      path('threshold',67,[580,812],[580,1040]),
      path('twelve',51,[1079,812],[1079,1040]),
      path('laurel',59,[1740,812],[1635,812],[1530,917],[1530,1040]),
    ],
    sites:[site('A',1740,245,'Entrée des présages','Gate of omens'),site('B',180,1040,'Parvis des cultes','Household court')],
    flow:circuit(roman,high[1],high[3],high[5],high[9],high[11])
  };
}

function judgementPlan() {
  const rite=[[180,245],[375,245],[375,119],[586,119],[586,299],[707,299],
    [794,212],[946,212],[1033,299],[1154,299],[1154,119],[1365,119],[1365,245],[1740,245]];
  return {
    landmarks:[
      block('balance','stacks',870,445,294,141),
      block('dawn','kiosk',870,89,335,94),
      block('heart','stacks',573,438,145,151),
      block('feather','stacks',1167,438,145,151),
      block('reed','turbine',348,437,80,164),
      block('ink','turbine',1392,437,80,164),
      block('offerings','kiosk',166,443,142,146),
      block('barque','turbine',1580,440,187,154),
      block('scribe','kiosk',235,673,171,91),
      block('first','turbine',467,915,67,97),
      block('last','turbine',1273,915,67,97),
      block('basin','plinth',673,914,171,104),
      block('lotus','plinth',1067,914,171,104),
      block('sun','turbine',1442,660,65,123),
      block('pass','gate',1537,660,110,43),
      block('moon','turbine',1632,660,65,123)
    ],
    paths:[
      path('ritual',66,...rite),
      path('balance',105,[65,577],[1740,577]),
      path('barge',64,[180,245],[51,245],[51,1040],[1740,1040],[1740,245]),
      path('inner',64,[707,299],[674,332],[674,577],[740,643],[740,813]),
      path('outer',64,[1033,299],[1066,332],[1066,577],[1000,643],[1000,813]),
      path('truth',62,[674,332],[870,332],[1066,332]),
      path('names',66,[375,245],[444,314],[444,577],[382,639],[382,812]),
      path('vault',66,[1365,245],[1296,314],[1296,577],[1358,639],[1358,812]),
      path('trial',102,[870,577],[870,710],[820,760],[870,810],[870,1040]),
      path('census',52,[51,787],[250,787],[275,812],[1740,812]),
      path('tombs',57,[275,812],[275,1040]),
      path('light',51,[1160,1040],[1197,1003],[1197,812]),
      path('passage',65,[1537,577],[1537,812]),
      path('chapel',52,[1740,812],[1638,914],[1638,1040]),
      path('portal',47,[270,245],[270,577])
    ],
    sites:[site('A',180,245,'Maison des noms','House of names'),site('B',1740,1040,'Cale solaire','Sun dock')],
    flow:circuit(kemet,rite[1],rite[3],rite[5],rite[8],rite[11])
  };
}

function labyrinthPlan() {
  const balcony=[[180,245],[272,153],[460,153],[460,295],[602,295],[718,179],
    [913,179],[1029,295],[1202,295],[1202,153],[1464,153],[1556,245],[1740,245]];
  return {
    landmarks:[
      block('loom','kiosk',819,442,207,146),
      block('talos','turbine',532,432,164,151),
      block('gorgon','turbine',1115,432,164,151),
      block('loomWall','stacks',819,273,168,68),
      block('masonry','stacks',345,331,107,227),
      block('shuttle','turbine',146,455,89,107),
      block('twist','stacks',1313,468,94,103),
      block('needle','stacks',1520,417,193,101),
      block('weft','turbine',1431,658,58,87),
      block('pass','gate',1520,637,98,45),
      block('warp','turbine',1613,637,74,96),
      block('ivy','planter',269,923,159,117),
      block('knots','stacks',585,918,289,90),
      block('mirror','stacks',1188,914,255,86),
      block('cliff','plinth',1513,910,224,89),
      block('well','plinth',206,647,126,126)
    ],
    paths:[
      path('balcony',61,...balcony),
      path('thread',58,[460,295],[415,340],[415,532],[534,651],[534,725],[621,812],[974,812],[1117,669],[1117,578],[1165,578],[1233,510],[1233,326],[1202,295]),
      path('weaver',67,[718,179],[718,211],[651,278],[651,502],[725,576],[929,576],[991,514],[991,261],[913,183]),
      path('coil',50,[651,502],[575,578],[460,578],[330,708],[330,725],[417,812],[621,812]),
      path('corridor',63,[819,576],[819,759],[819,1040]),
      path('tail',49,[929,576],[1011,658],[1117,658]),
      path('seam',51,[651,332],[991,332]),
      path('spool',52,[991,514],[1054,577],[1165,577],[1233,509],[1233,462]),
      path('outside',68,[180,245],[72,353],[72,961],[180,1040],[1740,1040],[1740,245]),
      path('coil-outer',61,[180,245],[237,302],[237,469],[327,559],[327,728],[243,812],[72,812]),
      path('around',51,[327,559],[460,578]),
      path('bend',66,[1202,295],[1348,295],[1390,337],[1390,504],[1460,535],[1740,535]),
      path('shelf',57,[1390,535],[1273,652],[1273,812],[974,812]),
      path('shutter',64,[1520,535],[1520,738],[1446,812],[1273,812]),
      path('shelf-end',57,[1446,812],[1740,812]),
      path('glade',55,[417,812],[396,833],[396,1040]),
      path('side',50,[1356,812],[1356,1040]),
      path('return',42,[1100,1040],[1100,1000]),
    ],
    sites:[site('A',1740,245,'Porte des bobines','Spindle gate'),site('B',180,1040,'Rive du fil perdu','Lost thread shore')],
    flow:circuit(aegea,balcony[1],balcony[4],balcony[6],balcony[8],balcony[10])
  };
}

function petitionPlan() {
  const river=[[180,245],[314,245],[460,99],[749,99],[850,200],
    [1068,200],[1158,290],[1320,290],[1471,139],[1634,139],[1740,245]];
  return {
    landmarks:[
      block('court','stacks',837,438,298,140),
      block('current','turbine',511,441,149,150),
      block('bamboo','turbine',1150,441,148,150),
      block('ancestors','turbine',1490,443,149,150),
      block('pagoda','stacks',210,430,197,173),
      block('prayer','kiosk',518,219,173,78),
      block('seal','turbine',1004,101,84,86),
      block('channel','plinth',1317,469,69,101),
      block('falls','plinth',1578,694,151,145),
      block('river','plinth',1511,905,276,88),
      block('ledger','kiosk',252,670,178,101),
      block('western','stacks',227,905,100,98),
      block('pass','gate',344,905,102,45),
      block('eastern','stacks',465,915,101,94),
      block('heron','planter',651,920,123,111),
      block('library','kiosk',1193,922,237,99)
    ],
    paths:[
      path('flood',67,...river),
      path('verdict',105,[58,570],[1287,570],[1357,640],[1357,753],[1416,812],[1740,812]),
      path('ramp',60,[314,245],[368,299],[368,570],[558,760],[820,760]),
      path('heaven',63,[749,99],[639,209],[639,570],[707,638],[707,760]),
      path('petition',82,[820,570],[820,1040]),
      path('court',58,[1068,200],[1031,237],[1031,570],[940,661],[940,760],[820,760]),
      path('gates',51,[639,313],[1031,313]),
      path('cross',65,[1031,570],[1142,681],[1265,681],[1357,753]),
      path('current',56,[1158,290],[1099,349],[1031,349]),
      path('canal',51,[1375,235],[1375,540],[1441,606],[1441,812]),
      path('temple',48,[1634,139],[1634,547],[1740,653]),
      path('parade',74,[180,245],[58,367],[58,923],[175,1040],[1740,1040],[1740,245]),
      path('index',63,[58,812],[356,812],[414,754],[507,754],[565,812],[1416,812]),
      path('inquiry',67,[344,812],[344,1040]),
      path('garden',45,[580,760],[580,812],[547,845],[547,1040]),
      path('curator',54,[1164,812],[1004,812],[1004,1040]),
      path('pier',42,[1343,812],[1343,1003],[1293,1040]),
    ],
    sites:[site('A',180,245,'Porte des requêtes','Petition gate'),site('B',1740,1040,'Escalier du fleuve','River stair')],
    flow:circuit(mandate,river[1],river[3],river[5],river[7],river[9])
  };
}

const tau=Math.PI*2,round=Math.round,night='#151027',bone='#fff2bf';
const ochre='#b86b32',gold='#ffd163',red='#b22e32',jade='#5ff4d1',water='#57dfff';

function dice(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(round(x),round(y),round(w),round(h));
}
function shape(c,tint,points,size=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(round(x),round(y));
  if(size){c.strokeStyle=tint;c.lineWidth=size;c.stroke();}
  else {c.closePath();c.fillStyle=tint;c.fill();}
}
function disc(c,x,y,r,h,fill,edge,t=2) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.lineWidth=t;c.strokeStyle=edge;c.stroke();}
}
function wash(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function bevel(c,x,y,w,h,color,top,side,b=3) {
  box(c,x-2,y-2,w+4,h+4,night);box(c,x,y,w,h,color);
  box(c,x,y,w,b,top);box(c,x,y,b,h,top);
  box(c,x+w-b,y+b,b,h-b,side);box(c,x+b,y+h-b,w-b,b,side);
}
function diamond(c,x,y,r,tint,rim=night) {
  for(const [v,col] of [[r,rim],[r*.67,tint]])shape(c,col,[[x-v,y],[x,y-v],[x+v,y],[x,y+v]]);
  box(c,x-2,y-2,3,3,bone);
}
function sparks(c,x,y,rx,ry,n,color,seed) {
  const rand=dice(seed);
  for(let i=0;i<n;i++)box(c,x+(2*rand()-1)*rx,y+(2*rand()-1)*ry,1+rand()*2,1+rand()*3,color);
}
function sun(c,x,y,r,h,teeth,tint) {
  c.save();c.translate(x,y);c.scale(1,h/r);
  for(let i=0;i<teeth;i++) {
    shape(c,tint,[[0,-r],[r*.083,-r*.58],[-r*.081,-r*.58]]);
    c.rotate(tau/teeth);
  }
  disc(c,0,0,r*.58,r*.58,night,tint,3);
  disc(c,0,0,r*.42,r*.42,null,tint,1);
  c.restore();
}
function fire(c,x,y,r,color) {
  c.save();c.translate(x,y);c.scale(r,r);
  const a=[[-1,0],[-1,-3],[0,-2],[1,-5],[2,-3],[2,-1],[1,0]];
  shape(c,color,a);shape(c,bone,[[-1,0],[0,-2],[1,-1],[1,0]]);
  c.restore();wash(c,x,y-r,r*5,color+'6e');
}
function surface(c,room,dx,dy,palette,seed) {
  const rand=dice(seed);
  box(c,0,0,room.worldW,room.worldH,night);
  for(let j=0;j*dy<room.worldH;j++) {
    for(let x=j%2?-dx/2:0;x<room.worldW;x+=dx) {
      const y=j*dy;
      box(c,x,y,dx-1,dy-1,palette[Math.floor(rand()*palette.length)]);
      box(c,x,y,dx-1,2,'#fffae528');
      box(c,x,y+1,2,dy-2,'#ffefcb1c');
      box(c,x+3,y+dy-3,dx-4,2,'#180b284f');
      if(rand()>.74)shape(c,'#190d2840',[[x,y],[x+11,y+4],[x+17,y+14],[x+23,y+15]],2);
      for(let i=0;i<4;i++)box(c,x+4+rand()*(dx-13),y+5+rand()*(dy-9),2+rand()*7,2,i%2?'#160a2454':'#fffad01f');
    }
  }
  c.translate(0,FOOT);
  return rand;
}

const paving={
  [roman]:['#321e31','#a74432','#eeb255','#8b493f','#bd8058','#61323e'],
  [kemet]:['#181523','#236060','#e3ad52','#3b232a','#805029','#cc8c31'],
  [aegea]:['#1a173e','#675377','#e4c078','#4b4d83','#ac9386','#464186'],
  [mandate]:['#0b1429','#932d2b','#fab04f','#563137','#75443b','#d58939']
};
// Draw entire layers at once so the joined paving never closes a crossing.
function avenues(c,layout,world) {
  const [ink,side,rim,gap,floor,trim]=paving[world];
  c.lineCap=world===aegea?'round':'square';
  c.lineJoin=world===aegea?'round':'bevel';
  for(const [offset,tint] of [[13,ink],[10,side],[6,rim],[2,gap],[-6,floor]]) {
    for(const a of layout.paths)shape(c,tint,a.points,a.width+offset);
  }
  c.lineCap='butt';
  c.setLineDash(world===kemet?[2,42]:world===mandate?[3,19]:[2,29]);
  for(const p of layout.paths)shape(c,gap+'88',p.points,p.width-8);
  c.setLineDash([]);
  for(const p of layout.paths)for(let k=1;k<p.points.length;k++) {
    const [x,y]=p.points[k-1],[u,v]=p.points[k],len=Math.hypot(u-x,v-y);
    if(len<71)continue;
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    for(const sign of [-1,1]) {
      const edge=sign*(p.width/2-8);
      box(c,24,edge,len-48,2,trim);
      for(let j=42;j<len-25;j+=54) {
        if(world===aegea) {
          shape(c,trim,[[j-12,edge],[j-12,edge-10*sign],[j+8,edge-10*sign],[j+8,edge-5*sign],[j-5,edge-5*sign]],3);
        } else if(world===roman) {
          box(c,j-7,edge-5,14,9,side);box(c,j-4,edge-4,8,7,rim);
        } else if(world===mandate) {
          box(c,j-8,edge-4,16,8,gap);box(c,j-6,edge-3,12,5,side);box(c,j-3,edge-2,6,3,rim);
        } else diamond(c,j,edge,7,j%4?rim:jade,ink);
      }
    }
    c.restore();
  }
}

function forumGround(c,room,layout) {
  c.save();
  const rand=surface(c,room,70,37,['#594346','#69504b','#53393e','#83564a'],18);
  // Four periods meet at a single plinth. Each casts its own shadow.
  box(c,0,-24,853,460,'#ffb3462b');box(c,853,-24,1067,460,'#1c1028a6');
  box(c,0,436,853,775,'#ca471136');box(c,853,436,1067,775,'#7caffe38');
  for(let i=0;i<2100;i++) {
    const x=rand()*1860,y=470+rand()*600;
    box(c,x,y,2+rand()*6,2+rand()*4,x<853?(i%2?'#ff8b3296':'#b6261eaa'):'#efffff68');
  }
  for(const b of layout.landmarks)wash(c,b.x,b.y,Math.max(100,b.w),'#18091ece');
  avenues(c,layout,roman);
  for(const [x,y] of [[853,438],[820,760],[460,695],[1196,695],[1060,235]]) {
    const r=x===820?126:58;
    disc(c,x,y,r,r*.61,'#a85640',night,6);
    for(const k of [.95,.86,.54])disc(c,x,y,k*r,k*r*.61,null,bone,2);
    for(let i=0;i<24;i++) {
      const a=i*tau/24;
      const tint=['#efaa4c','#a33028','#734943','#aec8ef'][Math.floor(i/6)];
      diamond(c,x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.42,r*.083,tint,'#762d27');
    }
    sun(c,x,y,r*.54,r*.32,12,gold);
  }
  for(const [x,y,w] of [[122,190,54],[1574,139,47],[451,985,28],[1283,953,32]]) {
    shape(c,'#170b235a',[[822,492],[891,492],[x+w,y+8],[x-w,y-8]]);
  }
  c.restore();
}
function waterCourt(c,b,tint,seed) {
  const {w,h}=b;
  c.save();c.translate(b.x-w/2,b.y-h/2);
  bevel(c,0,0,w,h,'#4e3740',gold,ochre,4);
  box(c,6,6,w-12,h-12,'#082444');
  const rand=dice(seed);
  for(let j=0;j<w*h/125;j++) {
    const x=8+rand()*(w-43),y=8+rand()*(h-17);
    box(c,x,y,6+rand()*24,rand()*3+1,j%3?tint+'63':'#061437a9');
    if(j%6===0)box(c,x+6,y-2,8,1,bone);
  }
  c.restore();
}
function judgementGround(c,room,layout) {
  c.save();
  surface(c,room,82,52,['#32202a','#57312a','#472929','#51302a'],12);
  for(let x=50;x<room.worldW;x+=82) {
    box(c,x,0,1,room.worldH,'#ee92322e');
    for(let y=53;y<room.worldH;y+=104)box(c,x,y,8,4,'#ffb53264');
  }
  for(const b of layout.landmarks) {
    wash(c,b.x,b.y,b.w+99,'#fa9e191d');
    if(b.id==='lotus'||b.id==='basin')waterCourt(c,b,jade,b.x);
  }
  for(const x of [870,540,1200]) {
    shape(c,'#f9b53717',[[848,130],[892,130],[x+104,1090],[x-87,1090]]);
  }
  avenues(c,layout,kemet);
  for(const [x,y,r] of [[870,715,145],[250,785,52],[1154,119,41],[375,245,48],[1296,577,55]]) {
    c.save();c.translate(x,y);c.scale(1,.72);
    disc(c,0,0,r,r,'#172a32',gold,5);
    for(let i=0;i<32;i++) {
      box(c,-3,-r*.96,6,r*.16,i%2?ochre:gold);
      c.rotate(tau/32);
    }
    sun(c,0,0,r*.76,r*.76,24,gold);disc(c,0,0,r*.36,r*.36,'#aa4631',ochre,4);
    disc(c,0,0,r*.31,r*.31,'#151326',bone,2);
    c.restore();
  }
  for(const x of [740,1000])for(let i=0;i<8;i++) {
    box(c,x-26,656+i*9,52,5,'#352321');box(c,x-26,656+i*9,52,2,gold);
  }
  c.restore();
}
function labyrinthGround(c,room,layout) {
  c.save();
  const rand=surface(c,room,50,24,['#232444','#343353','#3a3557','#433d65'],49);
  c.save();c.translate(819,442);c.scale(1,.57);
  for(const radius of [272,365,466,635,726,830,966]) {
    for(let i=0;i<3;i++) {
      c.beginPath();c.arc(0,0,radius,0,tau);
      c.strokeStyle=[night,'#403276','#b6a67d'][i];c.lineWidth=[25,19,3][i];c.stroke();
    }
    for(let j=0;j<68;j++) {
      box(c,-2,-radius-10,4,20,'#aa8b7b');
      c.rotate(tau/68);
    }
  }
  c.restore();
  for(const b of layout.landmarks) {
    wash(c,b.x,b.y,Math.max(118,b.w),'#150935b0');
    if(b.id==='well'||b.id==='cliff') {
      const x=b.x-b.w*.5,y=b.y-b.h*.5;
      bevel(c,x,y,b.w,b.h,night,'#a89076','#524a82',7);
      for(let k=0;k<8;k++)box(c,x+12+rand()*(b.w-28),y+7,6,b.h*.4*rand(),'#524993');
      sparks(c,b.x,b.y,b.w*.42,b.h*.37,44,'#a992fb',b.x);
    }
  }
  avenues(c,layout,aegea);
  for(const [x,y,r] of [[819,760,117],[330,725,56],[460,295,54],[1356,812,55]]) {
    disc(c,x,y,r,r*.65,'#33315e',gold,3);
    const line=[];
    for(let i=0;i<106;i++) {
      const len=r*(.16+.0071*i),angle=i*tau/27;
      line.push([x+Math.cos(angle)*len,y+Math.sin(angle)*len*.65]);
    }
    shape(c,night,line,10);shape(c,'#db9df8',line,5);shape(c,bone,line,2);
  }
  c.restore();
}
function bureauGround(c,room,layout) {
  c.save();
  const rand=surface(c,room,90,25,['#362533','#452432','#412838','#493036'],25);
  for(let j=0;j<120;j++) {
    const x=rand()*2800,y=rand()*1790;
    for(let n=0;n<6;n++) {
      const r=rand()*47+16;
      disc(c,x+32*n,y-9*(n%2),r,.6*r,'#1e2d5051','#779ad12b',1);
    }
  }
  for(const b of layout.landmarks) {
    wash(c,b.x,b.y,Math.max(b.w,121),'#12071bc9');
    if(['channel','falls','river'].includes(b.id))waterCourt(c,b,water,b.x);
  }
  avenues(c,layout,mandate);
  for(const [x,y] of [[820,760],[314,245],[850,200],[1320,290],[368,570],[639,570],[1031,570],[1357,753],[1416,812]]) {
    const r=x===820?99:41;
    c.save();c.translate(x,y);c.scale(1,.68);
    if(r>45)c.rotate(Math.PI/4);
    bevel(c,-r,-r,r*2,r*2,'#6f161d','#f69f48','#54142f',6);
    box(c,-r*.86,-r*.86,r*1.72,r*1.72,'#b13731');
    for(let i=0;i<4;i++) {
      const p=[[-.7,-.7],[.58,-.7],[.58,-.49],[-.42,-.49],[-.42,-.23],[-.03,-.23]].map(([u,v])=>[r*u,r*v]);
      shape(c,gold,p,r*.10);c.rotate(Math.PI/2);
    }
    diamond(c,0,0,r*.19,bone,red);
    c.restore();
  }
  c.restore();
}

// A landmark is anchored to its southern edge. Stamps are local to the
// rendering context so closing a map releases the associated image cache.
function painter(draw) {
  const sheets=new WeakMap();
  return function prop(c,room,b,time,{player}={}) {
    if(b.kind==='plinth')return;
    c.save();
    c.translate(b.x,b.y+b.h*.5+FOOT);
    if(player && Math.abs(player.x-b.x)<b.w/2+21 && player.y<b.y && player.y>b.y-298)c.globalAlpha*=.35;
    if(!b.opened)disc(c,6,-3,b.w*.54,17,'#0e061e96');
    const doc=c.canvas?.ownerDocument;
    if(!doc)draw(c,b);
    else {
      let atlas=sheets.get(c);
      if(!atlas){atlas=new Map();sheets.set(c,atlas);}
      const key=b.id+(b.opened?'-open':'');
      const px=Math.ceil(b.w*.5)+84;
      if(!atlas.has(key)) {
        const layer=doc.createElement('canvas');
        layer.width=2*px;layer.height=394;
        const brush=layer.getContext('2d');
        brush.translate(px,350);
        draw(brush,b);
        atlas.set(key,layer);
      }
      c.drawImage(atlas.get(key),-px,-350);
    }
    c.restore();
  };
}
const warm=['#cb8757','#8d4a3a','#ffe3a1','#622f35'];
const cool=['#ac9ac3','#5b548c','#fbe4cd','#3e355e'];
const sand=['#c37734','#704028','#f9b548','#441f29'];
const brass=['#d18b3b','#8b4937','#ffee82','#54242e'];

function steps(c,x,y,r,n,p,dy=7) {
  for(let i=0;i<n;i++) {
    const v=y-dy*(i+1),a=r-i*5;
    bevel(c,x-a,v,a*2,dy,p[0],p[2],p[1],2);
    box(c,x-a,v+dy-2,a*2,2,p[3]);
    for(let k=29;k<a*2;k+=41)box(c,x-a+k,v,2,dy-1,p[1]);
  }
}
function column(c,x,y,r,h,p) {
  box(c,x-r-2,y-h,r*2+4,h,night);
  box(c,x-r,y-h,r*2,h,p[0]);
  for(let i=-2;i<=2;i++) {
    const u=x+i*r*.4;
    box(c,u-r*.11,y-h,r*.18,h,p[1]);
    box(c,u+r*.07,y-h,r*.08,h,p[2]);
  }
  box(c,x-r,y-h+5,r*2,13,'#220d2855');
  for(const z of [y-10,y-h+5])bevel(c,x-r-5,z,2*r+10,9,p[0],p[2],p[1],2);
  for(const z of [y-4,y-h-2])bevel(c,x-r-8,z,2*r+16,6,p[1],p[2],p[3],2);
}
function pennant(c,x,y,r,h,tint,sigil) {
  const tail=[[x-r,y],[x+r,y],[x+r,y+h],[x,y+h-9],[x-r,y+h]];
  shape(c,night,tail,5);shape(c,tint,tail);
  box(c,x-r+3,y,2,h-5,gold);box(c,x+r-5,y,2,h-5,gold);
  box(c,x-r-4,y-4,r*2+8,5,gold);
  box(c,x,y,6,h-11,'#1c102841');
  box(c,x-r+4,y,r*.54,h-13,'#ffb9422f');
  sun(c,x,y+h*.47,r*.71,r*.81,9,sigil);
}
function marbleRoof(c,r,y,depth) {
  const triangle=[[-r,y],[0,y-depth],[r,y],[-r,y]];
  shape(c,night,triangle,8);shape(c,'#b04432',triangle);
  for(let i=-15;i<=15;i++) {
    const x=i*r/16;
    const h=depth*(1-Math.abs(x/r));
    box(c,x,y-h,3,h,'#702536');
    box(c,x+3,y-h,2,h,'#f69755');
  }
  shape(c,bone,triangle,5);
  shape(c,'#81383a',[[-r*.72,y-4],[0,y-depth+12],[r*.72,y-4]]);
  sun(c,0,y-depth*.37,depth*.53,depth*.28,12,gold);
  bevel(c,-r-3,y,r*2+6,10,'#c78c53',bone,'#652e36',3);
  for(let i=0;i<17;i++)box(c,-r+6+i*(r*2-12)/17,y+12,6,6,bone);
}
function senate(c,r) {
  steps(c,0,0,r-4,5,warm);
  bevel(c,-r+16,-160,r*2-32,123,'#773737','#b17749','#44192e');
  for(let i=-4;i<=4;i++) {
    const x=i*22;
    box(c,x-8,-150,16,104,'#331b31');
    for(let j=0;j<4;j++)box(c,x-5,-139+j*24,9,16,j===0?gold:'#a96034');
  }
  for(const i of [-5,-3,-1,1,3,5])column(c,i*20,-35,11,122,warm);
  marbleRoof(c,r,-176,52);
  for(const sign of [-1,1]) {
    pennant(c,sign*80,-150,14,76,red,gold);
    fire(c,sign*102,-35,4,'#ff672d');
  }
}
function eagle(c,x,y,s) {
  c.save();c.translate(x,y);c.scale(s,s);
  for(const sign of [-1,1]) {
    c.save();c.scale(sign,1);
    for(let k=0;k<6;k++) {
      const line=[[0,-9],[45-k*5,-44+9*k],[39-k*5,-27+8*k],[4,2]];
      shape(c,night,line,4);shape(c,k%2?gold:ochre,line);
      shape(c,bone,[[7,-5],[42-k*5,-40+9*k]],2);
    }
    c.restore();
  }
  disc(c,0,-13,8,15,ochre,gold);
  shape(c,gold,[[-3,-20],[-5,-33],[-16,-32],[-6,-38],[5,-38],[8,-24]]);
  box(c,-6,-37,3,3,night);diamond(c,0,-11,7,red);
  c.restore();
}
function arches(c,r,n,h) {
  const w=(2*r-18)/n;
  steps(c,0,-2,r,2,warm);
  for(let i=0;i<n;i++) {
    const x=-r+9+w*(i+.5),v=-h+w*.54+6;
    for(const [a,tint] of [[.51,night],[.46,'#b76a4b'],[.39,bone],[.36,'#65353b'],[.32,'#281934']]) {
      disc(c,x,v,w*a,w*a,tint);
      box(c,x-w*a,v,w*2*a,-v-17,tint);
    }
    for(let j=0;j<9;j++) {
      const u=(j+.5)*Math.PI/9;
      box(c,x+w*.44*Math.cos(u)-2,v-w*.44*Math.sin(u),4,5,'#ffdd9c');
    }
    diamond(c,x,-h+13,7,gold);
  }
  for(let j=0;j<=n;j++)column(c,-r+9+w*j,-16,8,h-w*.59-18,warm);
  bevel(c,-r,-h-9,r*2,13,'#ad6245',bone,'#5a3037');
  for(let j=0;j<n*3;j++)box(c,-r+7+j*w/3,-h-18,12,8,'#da9a6b');
}
function brazier(c,x,y,r,color) {
  const bowl=[[x-r,y-r*.56],[x-r*.47,y],[x+r*.47,y],[x+r,y-r*.56]];
  shape(c,night,bowl,6);shape(c,'#893c30',bowl);
  disc(c,x,y-r*.59,r,r*.18,night,gold,4);
  for(let j=-2;j<=2;j++) {
    const a=x+j*r*.32;
    fire(c,a,y-r*.56,(1-Math.abs(j)*.25)*r*.29,color);
    box(c,a,y-r*.41,4,r*.22,gold);
  }
}
function laurel(c,r,frost) {
  const p=frost?['#565482','#8ba1d1','#b6d6ee','#f0ffff']:['#7c1d29','#aa4024','#d46829','#ffb149'];
  const rand=dice(round(r*6));
  for(let i=-2;i<=2;i++){
    shape(c,night,[[0,-10],[3,-74],[i*r*.31,-125]],12);
    shape(c,'#874034',[[0,-10],[3,-74],[i*r*.31,-125]],6);
  }
  for(let i=0;i<38;i++) {
    const a=i*tau/15,k=rand()*.78;
    const x=Math.cos(a)*r*k,y=-119+Math.sin(a)*61*k;
    for(let j=0;j<4;j++) {
      const w=r*(.33-.061*j);
      disc(c,x-j*2,y-j*4,w,w*.75,p[j]);
    }
    sparks(c,x,y,18,14,16,p[3],i);
  }
  bevel(c,-r+6,-27,r*2-12,26,'#7c4437','#dfb473','#4c2940');
  for(let i=-2;i<=2;i++)diamond(c,r*.31*i,-13,7,gold);
}
function forumProp(c,b) {
  const r=b.w*.5;
  switch(b.id) {
    case 'seasons':
      steps(c,0,0,r,4,warm);column(c,0,-31,27,178,warm);
      for(const [i,tint] of [gold,red,'#965438','#b1dcff'].entries()) {
        const y=-185+i*37;
        bevel(c,-31,y,62,11,tint,bone,'#5b3342',2);
        diamond(c,0,y+6,10,tint);
      }
      bevel(c,-40,-231,80,21,ochre,gold,'#592b33');
      eagle(c,0,-230,1.14);
      break;
    case 'senate':senate(c,r);break;
    case 'vestals':
      steps(c,0,0,r,4,warm);
      disc(c,0,-32,r-17,21,'#663440',gold);
      for(const s of [-1,1]) {
        column(c,s*67,-38,11,91,warm);
        pennant(c,s*67,-119,14,57,red,gold);
      }
      brazier(c,0,-25,59,'#ff6826');break;
    case 'aqueduct':arches(c,r,3,123);break;
    case 'rostra':arches(c,r,4,91);pennant(c,0,-98,18,71,'#78162a',gold);break;
    case 'calendar':
      column(c,0,-6,16,76,warm);disc(c,0,-106,41,41,night,gold);
      sun(c,0,-106,38,38,16,bone);diamond(c,0,-106,12,red);break;
    case 'altar':
      steps(c,0,0,r,3,warm);brazier(c,0,-23,34,'#f34d2e');break;
    case 'archive':
      bevel(c,-r,-82,r*2,79,'#64303b',bone,night);
      for(let j=-2;j<=2;j++)box(c,j*17-4,-75,8,62,ochre);
      marbleRoof(c,r,-91,32);
      for(const s of [-1,1])column(c,s*(r-5),-3,6,74,warm);
      break;
    case 'ash':case 'autumn':case 'vine':case 'winter':
      laurel(c,r,b.id==='winter'||b.id==='ash');break;
    case 'janus':arches(c,r,2,112);break;
    case 'tablets':
      steps(c,0,0,r,2,warm);
      for(const s of [-1,1]) {
        const x=s*31;
        bevel(c,x-25,-86,50,73,'#c88955',bone,ochre);
        for(let j=0;j<7;j++)box(c,x-17,-74+j*8,24+(j%3)*5,3,'#672c31');
      }
      break;
    case 'eagle':
      steps(c,0,0,r,2,warm);column(c,0,-17,13,72,warm);eagle(c,0,-90,.82);break;
    case 'pass':
      if(!b.opened) {
        for(const s of [-1,1])pennant(c,s*22,-67,22,63,red,gold);
        box(c,-47,-76,94,8,ochre);
      }
      for(const s of [-1,1]) {
        column(c,s*47,-3,8,80,warm);fire(c,s*47,-84,3,b.opened?jade:'#ff6727');
      }
      break;
  }
}

const lapis='#106a81',turquoise='#30d4c8';
function cartouche(c,x,y,w,h,tint) {
  disc(c,x,y,w,w,lapis,gold,2);disc(c,x,y+h,w,w,lapis,gold,2);
  box(c,x-w-1,y,w*2+2,h,gold);box(c,x-w+1,y,w*2-2,h,lapis);
  for(let i=0;i<h-8;i+=16) {
    if(i%32===0) {
      shape(c,tint,[[x-w*.6,y+i+5],[x,y+i],[x+w*.6,y+i+5],[x,y+i+10]]);
      box(c,x-2,y+i+2,4,5,night);
    } else {
      box(c,x-6,y+i,12,2,tint);box(c,x-1,y+i,2,11,tint);
      box(c,x-6,y+i+9,12,2,tint);
    }
  }
  box(c,x-w-5,y+h+w,2*w+10,4,gold);
}
function obelisk(c,x,y,r,h,light) {
  const silhouette=[[x-r,y],[x-r*.64,y-h+24],[x,y-h],[x+r*.64,y-h+24],[x+r,y]];
  shape(c,night,silhouette,6);shape(c,'#986035',silhouette);
  shape(c,'#542c2a',[[x+r*.39,y],[x+r*.24,y-h+24],[x+r*.64,y-h+24],[x+r,y]]);
  shape(c,light,[[x-r*.64,y-h+24],[x,y-h],[x+r*.64,y-h+24]]);
  for(let j=40;j<h-9;j+=19) {
    box(c,x-r*.6,y-h+j,r*.8,3,gold);box(c,x-r*.55,y-h+j+5,4,5,gold);
    box(c,x-r*.22,y-h+j+6,r*.47,2,ochre);
  }
  steps(c,x,y+3,r+10,2,sand);
}
function winged(c,x,y,r) {
  c.save();c.translate(x,y);
  for(const s of [-1,1]) {
    c.save();c.scale(s,1);
    for(let i=0;i<11;i++) {
      const t=r*(.16+.073*i);
      const points=[[t,-t*.21],[t+r*.1,-t*.23],[t+r*.05,26-i*4],[t-7,29-i*4]];
      shape(c,night,points,5);shape(c,i%2?lapis:'#4ebaba',points);
      shape(c,gold,points,1);
    }
    shape(c,ochre,[[10,-7],[r*.64,-r*.15],[r,-r*.29]],12);
    shape(c,gold,[[10,-11],[r*.64,-r*.15-4],[r,-r*.29-4]],3);
    c.restore();
  }
  sun(c,0,0,r*.31,r*.31,24,gold);
  disc(c,0,0,r*.15,r*.15,'#250d24',ochre,2);disc(c,0,0,r*.12,r*.12,null,'#fc7237',2);
  c.restore();
}
function lotusLamp(c,x,y,r,tint) {
  bevel(c,x-r,y-r*2,2*r,r*2,sand[0],gold,sand[3]);
  box(c,x-r*.64,y-r*2,r*1.27,r*1.82,lapis);
  diamond(c,x,y-r,r*.57,tint);
  for(let j=-2;j<=2;j++) {
    const z=x+j*r*.65;
    shape(c,night,[[x,y-r*2],[z-7,y-r*3],[z+7,y-r*3]],5);
    shape(c,j%2?lapis:tint,[[x,y-r*2],[z-7,y-r*3],[z+7,y-r*3]]);
  }
  fire(c,x,y-r*2.9,r*.29,tint);
}
function featurePylon(c,r,s) {
  const wall=[[-r,-4],[-r*.72,-161],[r*.72,-161],[r,-4]];
  shape(c,night,wall,8);shape(c,'#915430',wall);
  for(let i=0;i<12;i++){
    const a=r*(.714+i*.023);
    box(c,-a,-153+12*i,2*a,2,'#5a3024');
    box(c,(i%3-1)*32-12,-153+12*i,2,12,'#603834');
  }
  bevel(c,-r*.86,-171,1.72*r,22,lapis,gold,'#12273d');
  for(let j=-5;j<=5;j++)box(c,j*r*.14-2,-167,4,13,gold);
  for(const j of [-1,1])cartouche(c,36*j,-129,11,82,j===s?bone:turquoise);
  cartouche(c,0,-118,15,67,gold);
  steps(c,0,1,r+5,3,sand);
  sun(c,0,-175,27,27,12,gold);
  diamond(c,0,-175,14,s===1?turquoise:'#f34542');
}
function scaleBeam(c) {
  // A feather on the left, the heart on the right, a dark sun between.
  steps(c,0,0,86,4,sand);
  column(c,0,-27,15,166,brass);
  cartouche(c,0,-129,10,69,bone);
  for(const s of [-1,1]) {
    lotusLamp(c,s*121,-8,13,turquoise);
    const x=s*97;
    for(const t of [-1,0,1]) {
      shape(c,night,[[x,-149],[x+40*t,-57]],5);
      shape(c,gold,[[x,-149],[x+40*t,-57]],2);
    }
    disc(c,x,-53,43,12,ochre,night,3);disc(c,x,-57,41,9,'#432832',gold,3);
    for(let j=-3;j<=3;j++)box(c,x+j*9,-48,4,4,gold);
    bevel(c,x-12,-155,24,8,ochre,bone,night,2);
  }
  shape(c,night,[[-121,-159],[0,-171],[121,-159]],16);
  shape(c,ochre,[[-121,-159],[0,-171],[121,-159]],11);
  shape(c,gold,[[-121,-163],[0,-175],[121,-163]],3);
  for(let j=-6;j<=6;j++)diamond(c,j*17,-170+Math.abs(j),6,turquoise);
  winged(c,0,-181,74);
  const x=97;
  shape(c,red,[[x-15,-70],[x+15,-70],[x,-50]]);
  for(const s of [-1,1])disc(c,x+s*7,-72,9,10,'#ed2328');
  disc(c,x-7,-76,4,3,'#ffb34e');wash(c,x,-67,36,'#ff383b78');
  shape(c,bone,[[-114,-52],[-76,-95]],3);
  for(let i=0;i<12;i++) {
    const u=-107+i*2.3,v=-61-i*2.6;
    shape(c,bone,[[u-3,v-8],[u,v],[u+11,v+2]],2);
  }
  wash(c,-96,-70,38,'#fff68864');
}
function barque(c,r) {
  for(const x of [-43,43])column(c,x,-3,9,49,sand);
  bevel(c,-24,-110,48,67,red,gold,night);
  box(c,-16,-98,32,49,lapis);sun(c,0,-79,19,19,12,gold);
  const hull=[[-r,-111],[-r*.66,-67],[-28,-57],[36,-57],[r*.66,-67],[r,-112],
    [r*.82,-58],[42,-31],[-49,-31],[-r*.82,-64]];
  shape(c,night,hull,7);shape(c,'#a65728',hull);shape(c,gold,hull,3);
  for(const s of [-1,1]) {
    diamond(c,s*r,-110,11,water);
    shape(c,lapis,[[s*r*.77,-67],[s*31,-43],[0,-43]],5);
  }
  sun(c,0,-120,36,36,21,gold);disc(c,0,-119,15,15,'#f0822f');
}
function judgementProp(c,b) {
  const r=b.w*.5;
  switch(b.id){
    case 'balance':scaleBeam(c);break;
    case 'dawn':
      bevel(c,-r,-118,r*2,115,'#57332c',gold,night);
      for(let j=-4;j<=4;j++)cartouche(c,j*34,-84,11,47,ochre);
      winged(c,0,-96,r-9);steps(c,0,1,r,2,sand);break;
    case 'heart':case 'feather':featurePylon(c,r,b.id==='heart'?-1:1);break;
    case 'reed':case 'ink':
      obelisk(c,0,-5,27,b.id==='reed'?186:156,jade);break;
    case 'first':case 'last':case 'sun':case 'moon':
      lotusLamp(c,0,-5,21,b.id==='sun'||b.id==='first'?gold:turquoise);break;
    case 'offerings':
      steps(c,0,0,r,3,sand);
      for(let j=-2;j<=2;j++) {
        const x=j*25,h=39+(2-Math.abs(j))*14;
        disc(c,x,-h,13,16,lapis,gold);
        box(c,x-6,-h-24,12,11,gold);box(c,x-8,-h-18,16,5,ochre);
        diamond(c,x,-h,7,turquoise);
      }
      break;
    case 'barque':barque(c,r);break;
    case 'scribe':
      bevel(c,-r,-67,2*r,65,'#78502f',gold,'#462235');
      for(const s of [-1,1]) {
        box(c,s*51-17,-59,34,48,lapis);diamond(c,s*51,-35,13,gold);
        lotusLamp(c,s*70,-66,10,turquoise);
      }
      bevel(c,-38,-84,76,45,bone,gold,ochre);
      for(let j=0;j<5;j++)box(c,-27,-77+7*j,j%2?54:39,2,'#693339');
      break;
    case 'pass':
      if(!b.opened) {
        bevel(c,-44,-66,88,60,'#4f2a30',gold,night);
        winged(c,0,-35,44);
      }
      for(const s of [-1,1])obelisk(c,46*s,-4,9,83,b.opened?jade:gold);
      break;
  }
}

const violet='#c572ff',iris='#7454ba';
function meander(c,x,y,w) {
  const count=Math.floor(w/25),unit=w/count;
  bevel(c,x,y,w,19,'#372d67',gold,'#2a183f',2);
  for(let j=0;j<count;j++) {
    const u=x+unit*j;
    shape(c,bone,[[u+2,y+5],[u+unit-4,y+5],[u+unit-4,y+13],[u+8,y+13],[u+8,y+9],[u+14,y+9]],2);
  }
}
function vine(c,x,y,h,seed) {
  const rand=dice(seed);
  const pts=[];
  for(let k=0;k<h;k+=5)pts.push([x+Math.cos(k/13)*5,y+k]);
  shape(c,'#191733',pts,4);
  for(let i=0;i<pts.length;i++) {
    const [u,v]=pts[i],s=i%2?1:-1,k=4+rand()*11;
    shape(c,i%3?'#3b784d':'#54884b',[[u,v],[u+k*s,v+1],[u+k*s,v+10],[u,v+4]]);
    box(c,u+s*5,v,5,3,i%4?'#93be62':'#cac574');
  }
}
function rampart(c,w,h,seed) {
  const x=-w*.5,y=-h-4;
  bevel(c,x,y,w,h,'#342c52','#eddeaf','#0f183c');
  for(let j=0;j<h-9;j+=17) {
    for(let d=(j%2?-21:0);d<w-4;d+=43) {
      const px=x+Math.max(3,d),v=y+j;
      const span=Math.min(x+w-px-4,41+Math.min(d,0));
      if(span<4)continue;
      box(c,px,v,span,15,(d+j)%3?'#76669b':'#686190');
      box(c,px,v,span,3,'#aba1be');
      box(c,px+2,v+5,span*.42,3,'#e1cdac40');
    }
  }
  meander(c,x-4,y-8,w+8);
  bevel(c,x-3,y-20,w+6,10,'#b1a1b5',bone,'#533f66');
  for(let i=8;i<w-3;i+=19)box(c,x+i,y-20,2,9,'#625675');
  vine(c,x+17,y-18,round(h*.84),seed);
  if(w>167)vine(c,x+w-26,y-19,round(h*.48),seed+1);
}
function face(c,x,y,s,gorgon) {
  c.save();c.translate(x,y);c.scale(s,s);
  const blue=gorgon?'#7b82a9':ochre,lit=gorgon?'#aad6dc':gold,dark=gorgon?'#314166':'#64303b';
  if(gorgon) {
    for(let i=0;i<11;i++) {
      const a=i/10*Math.PI;
      const u=Math.cos(a)*61,v=-Math.sin(a)*67;
      const p=[[u*.42,v*.41],[u*1.04,v*.73],[u,v-18],[u*.83-6,v-20]];
      shape(c,night,p,16);shape(c,'#397e83',p,10);shape(c,'#8bdac8',p,3);
      disc(c,u*.83-6,v-20,8,7,'#3b9296',night,2);
      box(c,u*.83-9,v-23,5,3,gold);
    }
  } else {
    for(const dir of [-1,1]) {
      c.save();c.scale(dir,1);
      const horn=[[22,-18],[44,-27],[58,-52],[58,-83],[72,-55],[67,-23],[46,-6],[29,-3]];
      shape(c,night,horn,6);shape(c,'#aa6429',horn);
      shape(c,gold,[[23,-16],[46,-27],[60,-51],[58,-81],[66,-46],[57,-20],[33,-10]]);
      for(let j=0;j<3;j++)shape(c,night,[[39+j*6,-20-j*6],[50+j*7,-7-j*6]],3);
      c.restore();
    }
  }
  const front=[[-39,-34],[0,-51],[39,-34],[33,11],[15,38],[-15,38],[-33,11],[-39,-34]];
  shape(c,night,front,8);shape(c,blue,front);
  shape(c,dark,[[0,-46],[35,-31],[29,14],[14,34],[0,29]]);
  for(const sign of [-1,1]) {
    const eye=[[sign*5,-3],[sign*31,-15],[sign*22,2],[sign*10,3]];
    shape(c,night,eye,5);shape(c,gorgon?violet:'#ff8e35',eye);
    shape(c,lit,[[sign*4,-16],[sign*32,-25],[sign*22,-33]],3);
    shape(c,lit,[[sign*6,7],[sign*8,20],[sign*22,19]],3);
  }
  diamond(c,0,-29,14,gorgon?violet:gold);
  if(!gorgon) {
    disc(c,0,23,26,13,dark,lit,3);
    for(const sign of [-1,1])disc(c,14*sign,23,5,4,night);
    disc(c,0,39,11,11,null,gold,4);
  } else shape(c,'#da9fc8',[[-12,23],[0,25],[12,23]],3);
  c.restore();
}
function shrine(c,r,gorgon) {
  steps(c,0,0,r,3,cool);
  for(const s of [-1,1])column(c,s*(r-21),-25,10,85,cool);
  meander(c,-r+4,-64,r*2-8);
  disc(c,0,-103,69,69,'#252342',gold,3);
  disc(c,0,-103,63,63,null,iris,5);
  face(c,0,-91,.92,gorgon);
  vine(c,-r+16,-113,61,125);
  wash(c,0,-94,77,gorgon?'#b257fb29':'#ffb03b27');
}
function threadLoom(c,r) {
  steps(c,0,0,r,3,cool);
  for(const s of [-1,1]) {
    column(c,s*80,-26,13,157,cool);
    vine(c,81*s,-170,89,round(r)+s);
    fire(c,s*80,-186,6,violet);
  }
  box(c,-60,-165,120,112,'#241739');
  for(let i=-9;i<=9;i++) {
    const x=i*6;
    shape(c,[gold,water,violet][(i+9)%3],[[x,-176],[x*.36,-93],[-x,-31]],2);
  }
  for(const y of [-38,-170])bevel(c,-72,y,144,14,'#905637',gold,'#281839');
  meander(c,-r,-197,2*r);
  for(const j of [-1,0,1]) {
    const x=j*45,y=j===0?-123:-89,tint=[water,gold,violet][j+1];
    disc(c,x,y,23,24,'#31214a',gold,2);
    diamond(c,x,y,20,tint);
    wash(c,x,y,38,tint+'68');
  }
  for(let j=-4;j<=4;j++)diamond(c,j*14,-18,8,j%2?violet:bone);
}
function shuttle(c,r,h,tint) {
  steps(c,0,0,r,2,cool);
  column(c,0,-17,r*.42,h-20,cool);
  const outline=[[0,-h-58],[r*.59,-h-27],[0,-h+6],[-r*.59,-h-27],[0,-h-58]];
  shape(c,gold,outline,6);shape(c,night,outline);
  disc(c,0,-h-27,10,17,tint,night);
  wash(c,0,-h-28,42,tint+'84');
}
function labyrinthProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'loom':threadLoom(c,r);break;
    case 'talos':case 'gorgon':shrine(c,r,b.id==='gorgon');break;
    case 'loomWall':rampart(c,b.w,54,24);break;
    case 'masonry':rampart(c,b.w,186,77);break;
    case 'twist':rampart(c,b.w,111,32);break;
    case 'needle':rampart(c,b.w,97,9);break;
    case 'knots':
      rampart(c,b.w,71,3);for(const j of [-1,0,1])diamond(c,j*68,-39,18,j?violet:gold);break;
    case 'mirror':
      rampart(c,b.w,56,110);disc(c,0,-46,45,38,'#384585',gold,3);
      for(const i of [-1,1])shape(c,'#b3dcfe',[[-14+i*9,-24],[13+i*9,-70]],6);
      break;
    case 'warp':case 'weft':case 'shuttle':
      shuttle(c,r,b.id==='shuttle'?93:59,{warp:water,weft:violet,shuttle:gold}[b.id]);break;
    case 'ivy':
      rampart(c,b.w,91,11);
      for(let j=-3;j<=3;j++)vine(c,j*20,-109,65+round(Math.cos(j)*28),j+3);
      break;
    case 'pass':
      if(!b.opened) {
        rampart(c,b.w-16,46,7);
        diamond(c,0,-23,18,violet);
      }
      for(const s of [-1,1]) {
        column(c,41*s,-2,7,72,cool);
        diamond(c,41*s,-83,9,b.opened?jade:violet);
      }
      break;
  }
}

const vermilion='#b5222f',cedar='#732539';
function lantern(c,x,y,r,tint) {
  box(c,x-1,y-r-15,2,r+14,gold);
  box(c,x-3,y+r,6,14,red);box(c,x-1,y+r,2,12,gold);
  disc(c,x,y,r,r*1.3,vermilion,night,2);
  disc(c,x,y,r*.69,r*1.25,tint);
  box(c,x-2,y-r,4,r*2,bone);
  for(const s of [-1,1])box(c,x-r*.71,y+s*r,r*1.4,4,ochre);
  wash(c,x,y,r*3.1,tint+'67');
}
function bureauRoof(c,r,y) {
  const peak=Math.min(r*.52,63);
  const ridge=[[-r,y-24],[-r*.87,y-12],[-r*.49,y-peak*.51],[-r*.33,y-peak],[r*.33,y-peak],[r*.49,y-peak*.51],[r*.87,y-12],[r,y-24]];
  const eaves=[[-r,y-24],[-r*.86,y],[-r*.5,y+7],[r*.5,y+7],[r*.86,y],[r,y-24]];
  const points=[...ridge,...eaves.slice().reverse()];
  shape(c,night,points,8);
  shape(c,'#20404f',points);
  for(let j=-9;j<=9;j++) {
    const u=j/9,v=Math.abs(u),x=r*u;
    const px=x*.6,py=y-peak*(1-.78*v);
    const line=[[px,py],[x*.86,y-12],[x,y+3-v*4]];
    shape(c,night,line,6);shape(c,j%2?'#347679':'#376481',line,3);
  }
  shape(c,gold,ridge,4);shape(c,ochre,eaves,7);
  shape(c,gold,eaves.map(([x,v])=>[x,v-2]),2);
  for(const s of [-1,1]) {
    shape(c,ochre,[[s*r*.23,y-peak],[s*r*.36,y-peak-4],[s*r*.42,y-peak-16]],6);
    disc(c,s*r*.42,y-peak-16,4,4,gold);
    diamond(c,s*r,y-24,7,gold);
  }
  diamond(c,0,y-peak-7,10,gold);
}
function bureauFloor(c,r,y,h,n) {
  bevel(c,-r,y-h,r*2,h,cedar,ochre,night);
  const dx=(2*r-12)/n;
  for(let i=0;i<n;i++) {
    const x=-r+6+dx*(i+.5);
    bevel(c,x-dx*.33,y-h+14,dx*.66,h-22,'#cd6e25','#e79d39',night,2);
    for(let j=-1;j<=1;j++)box(c,x+j*dx*.162-2,y-h+15,4,h-26,'#ffeeb1');
    for(let j=0;j<3;j++)box(c,x-dx*.35,y-h+19+(h-26)*j*.32,dx*.7,4,cedar);
    box(c,x-dx*.5-5,y-h+3,11,h-4,vermilion);
    box(c,x-dx*.5-4,y-h+4,3,h-6,'#eb6950');
    box(c,x-dx*.5-6,y-11,13,6,gold);
  }
  box(c,-r+1,y-h+3,r*2-2,11,'#3f102fc4');
}
function arcCloud(c,x,y,r,tint) {
  for(const [a,b,k] of [[-.67,-.1,.37],[.61,-.08,.41],[.26,.1,.51],[-.2,-.33,.68]]) {
    disc(c,x+a*r,y+b*r,r*k,r*k*.73,'#193550',tint,2);
  }
  shape(c,tint,[[x-r*.76,y+2],[x+r*.86,y+2]],4);
}
function court(c,r) {
  steps(c,0,0,r-2,6,sand);
  bureauFloor(c,r-22,-47,93,7);
  bureauFloor(c,r*.54,-168,66,4);
  disc(c,0,-203,79,79,'#ffd178',night,2);
  disc(c,0,-203,70,70,'#ffe8a6','#f3bf66',5);
  for(const s of [-1,1])arcCloud(c,s*58,-199,28,gold);
  bureauRoof(c,r*.68,-153);
  bureauRoof(c,r,-126);
  for(const s of [-1,1]) {
    lantern(c,s*(r-18),-94,12,'#ff6940');
    lantern(c,s*58,-111,8,gold);
    for(let i=0;i<5;i++) {
      const x=s*(76+i*12),y=-44+i*7;
      box(c,x-3,y-17,7,21,'#802333');box(c,x-4,y-17,9,5,gold);
    }
    shape(c,ochre,[[s*76,-60],[s*124,-32]],7);
    shape(c,gold,[[s*76,-63],[s*124,-35]],3);
  }
  bevel(c,-27,-112,54,67,'#3d1732',gold,night);
  for(let j=-2;j<=2;j++)box(c,j*8-2,-108,4,54,vermilion);
  diamond(c,0,-79,19,gold,red);
  box(c,-20,-42,40,44,'#a11a28');
  for(const x of [-17,16])box(c,x,-42,2,44,gold);
}
function petition(c,r,symbol,color) {
  steps(c,0,-2,r,3,sand);
  bevel(c,-r+8,-44,r*2-16,20,cedar,gold,'#3d142d');
  for(let i=-3;i<=3;i++)diamond(c,i*15,-34,6,color);
  wash(c,0,-112,r*1.4,color+'72');
  for(let j=0;j<3;j++)disc(c,0,-50-j*11,r*.8-j*9,13,null,color,2);
  if(symbol==='river') {
    for(let j=0;j<20;j++) {
      const x=43*Math.cos(.28*j),y=-64-6*j;
      disc(c,x,y,13,10,'#115571',color);
      disc(c,x+3,y,6,4,color);
    }
    arcCloud(c,44,-182,20,water);
  } else if(symbol==='forest') {
    for(const s of [-1,1]) {
      shape(c,color,[[22*s,-63],[43*s,-143],[48*s,-201]],5);
      for(let j=0;j<6;j++) {
        const x=(30+j*4)*s,y=-88-j*17;
        shape(c,color,[[x,y],[x+(j%2?21:-21)*s,y-27],[x+5*s,y-9]]);
      }
    }
  } else {
    for(let i=0;i<4;i++)arcCloud(c,(i%2?1:-1)*36,-97-i*23,22,color);
    sun(c,0,-173,37,37,16,color);
  }
  const sheet=[[-32,-48],[25,-48],[39,-61],[27,-126],[13,-143],[-38,-143],[-25,-130],[-15,-72]];
  shape(c,night,sheet,7);shape(c,bone,sheet);shape(c,ochre,sheet,3);
  for(let j=0;j<6;j++) {
    const x=-15+j*2;
    box(c,x,-133+j*9,25+5*(j%3),3,'#76503a');
  }
  box(c,11,-77,14,14,red);box(c,14,-74,8,7,gold);
  for(const [x,y] of [[-39,-146],[-28,-55]]) {
    bevel(c,x,y,57,9,'#a7422a',gold,night,2);
    for(const a of [-4,57])box(c,x+a,y-2,6,12,gold);
  }
  sparks(c,0,-124,r-4,84,53,color,round(r));
}
function books(c,r,n) {
  bevel(c,-r,-70,2*r,65,'#601a27',gold,night);
  const step=(2*r-9)/n;
  for(let i=0;i<n;i++) {
    const x=-r+step*(i+.5)+5;
    for(let j=0;j<3;j++) {
      bevel(c,x-step*.47,-64+j*19,step*.94,15,'#803630',ochre,'#431229',2);
      box(c,x-8,-60+j*19,16,6,gold);
    }
    for(let j=0;j<3+(i%3);j++) {
      box(c,x-14+j%2*4,-81-j*8,26,8,j%2?bone:'#df9e4a');
      box(c,x,-81-j*8,5,8,vermilion);
      disc(c,x+12+j%2*4,-77-j*8,4,4,gold,cedar,1);
    }
  }
}
function bureauProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'court':court(c,r);break;
    case 'current':petition(c,r,'river',water);break;
    case 'bamboo':petition(c,r,'forest',jade);break;
    case 'ancestors':petition(c,r,'clouds',gold);break;
    case 'pagoda':
      steps(c,0,0,r,4,sand);
      for(let i=0;i<3;i++) {
        const y=-29-i*70,a=r-16-i*17;
        bureauFloor(c,a-9,y,56,3);
        bureauRoof(c,a+8,y-48);
        for(const s of [-1,1])lantern(c,a*s,y-23,6,gold);
      }
      break;
    case 'prayer':case 'ledger':case 'library':books(c,r,b.id==='library'?6:4);break;
    case 'seal':
      steps(c,0,0,r,2,sand);bevel(c,-30,-57,60,44,red,gold,cedar);
      disc(c,0,-69,20,15,gold,night);diamond(c,0,-34,12,gold);break;
    case 'western':case 'eastern':
      steps(c,0,0,r,2,sand);bureauFloor(c,r-12,-14,68,2);bureauRoof(c,r,-78);
      lantern(c,0,-56,10,'#ff5637');break;
    case 'heron':
      bevel(c,-r,-22,2*r,20,cedar,gold,night);
      for(let j=-3;j<=3;j++) {
        const u=j*13,v=-123-24*Math.cos(j);
        shape(c,'#295347',[[u,-23],[u+j*4,v]],6);
        for(let i=0;i<6;i++) {
          const y=v+i*14,x=u+j*(4-i*.4);
          shape(c,i%2?'#509b60':'#8aba60',[[x,y+8],[x+(i%2?-23:21),y-13],[x,y]]);
          box(c,x-4,y,9,3,'#93b467');
        }
      }
      break;
    case 'pass':
      if(!b.opened) {
        bevel(c,-43,-67,86,63,red,gold,'#461a38');
        for(let j=-3;j<=3;j++)box(c,j*11-2,-60,4,50,cedar);
        diamond(c,0,-34,19,gold);
      }
      for(const s of [-1,1]) {
        bevel(c,s*43-5,-83,10,78,red,gold,night,2);
        lantern(c,s*43,-91,10,b.opened?jade:'#ff5944');
      }
      break;
  }
}

function forumAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<94;i++) {
    const k=(i*.373+t*.15)%1;
    const x=i%2?70+i*8:926+i*8;
    box(c,x+28*Math.sin(k*9+i),128+885*k,3+i%5,3,i%2?'#ff8f3dbe':'#e2f5ffbc');
  }
  for(const [x,y] of [[548,381],[829,66]]) {
    wash(c,x,y,76+12*Math.sin(6*t),'#ff892e65');
    for(let i=0;i<24;i++) {
      const k=(i*.173+t*.44)%1;
      box(c,x+Math.cos(i)*48+Math.sin(k*6)*14,y+16-k*93,2,4,gold);
    }
  }
  c.restore();
}
function judgementAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  const a=Math.sin(t*.62)*132;
  shape(c,'#ffb34122',[[862,127],[878,127],[978+a,1061],[761+a,1061]]);
  for(let i=0;i<95;i++) {
    const k=(i*.723+t*.095)%1;
    const x=870+(a+136*Math.sin(i))*k,y=107+k*910;
    box(c,x,y,3,3,i%5?'#ffcd598a':'#ffe99fce');
  }
  for(const x of [673,1067])for(let i=0;i<11;i++) {
    const k=(i*.227+t*.24)%1;
    box(c,x+113*k-68,879+(i*19)%72,17,2,'#83e1f3a5');
  }
  c.restore();
}
function labyrinthAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const [i,tint] of [gold,water,violet].entries()) {
    const a=t*.66+i*tau/3,r=91-i*14;
    const x=819+Math.cos(a)*r,y=760+Math.sin(a)*r*.65;
    wash(c,x,y,26,tint+'ac');diamond(c,x,y,10,tint);
    for(let j=1;j<=16;j++) {
      const angle=a-.047*j;
      box(c,819+Math.cos(angle)*r,760+Math.sin(angle)*r*.65,3,3,tint);
    }
  }
  for(let i=0;i<4;i++) {
    const a=i*tau/4+t*.16;
    const x=819+Math.cos(a)*661,y=442+Math.sin(a)*376;
    disc(c,x,y,13,8,null,violet,2);wash(c,x,y,37,'#a959ff7a');
  }
  c.restore();
}
function bureauAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<19;i++) {
    const v=(i*.316+t*.088)%1;
    const x=82+(i*191)%1631+40*Math.sin(v*tau+i),y=1002-804*v;
    c.save();c.translate(x,y);c.rotate(Math.sin(6*v+i)*.67);
    box(c,-8,-4,16,10,'#ffe9b78c');box(c,3,-2,4,4,'#c82727b2');c.restore();
  }
  for(const b of layout.landmarks) {
    if(b.kind!=='plinth'||b.id.startsWith('outer-'))continue;
    for(let j=0;j<12;j++) {
      const y=b.y+((j*.42+t*.3)%1-.5)*(b.h-23);
      box(c,b.x+(b.w*.44-29)*Math.cos(j)-13,y,26,2,'#73ffe291');
    }
  }
  c.restore();
}

export default {
  [roman]:{
    plan:forumPlan,ground:forumGround,prop:painter(forumProp),air:forumAir,
    brief:'Forum des Quatre Époques. Depuis la mosaïque, remonter la voie sacrée qui se dédouble autour de la colonne. Quatre ombres partent de son pied vers les entrées de quatre Rome superposées. Soleil de bronze au nord-ouest, tribunal assombri à l’est, feuilles de feu et givre dans les deux bas quartiers. La grille aux étendards sépare les Tables de l’aigle. La voie sacrée reste ouverte au sud.',
    sprites:{
      seasons:'Colonne des quatre ombres. Haut fût cannelé sur quatre marches, bagues dorée, écarlate, brune et bleu pâle, aigle de bronze au faîte. Les quatre ombres longues restent au sol.',
      senate:'Curie du Forum. Six colonnes claires sur cinq degrés, deux longues bannières rouges, fronton de tuiles à soleil doré. Deux petites flammes en bord de marche.',
      vestals:'Foyer des Vestales. Large coupe en bronze strié sur soubassement elliptique, flamme orange et cœur crème entre deux colonnes basses à fanions. Isoler les étincelles.',
      aqueduct:'Aqueduc des présages. Trois arches de brique à claveaux ivoire, fûts cannelés, canal sommital ocre et liseré de pierre saillant.',
      rostra:'Tribune aux quatre arches. Long parapet de terre cuite sur quatre arcades sombres. Bannière cramoisie frappée d’un petit astre doré au centre.',
      calendar:'Cadran des calendriers. Disque sombre à seize rayons ivoire et cerclage de laiton sur une colonne courte. Cabochon rouge dans l’axe.',
      altar:'Autel des jours anciens. Coupe à rebord de bronze et petites languettes de feu écarlate, trois degrés très larges en travertin.',
      archive:'Archives des magistrats. Façade étroite sous un fronton triangulaire, cinq bandes de bronze verticales derrière les colonnettes des jambages.',
      autumn:'Laurier du couchant. Large ramure en ombelles rouille et orange, plusieurs branches coudées vers la lumière, bac de pierre à cinq incrustations.',
      ash:'Bosquet des cendres. Feuillage de gris bleuté et blanc en petites touffes, tronc sombre au-dessus d’une vasque rectangulaire à gemmes dorées.',
      winter:'Laurier du gel. Couronne lourde de givre, reflets blancs sur les feuilles de pervenche, rameaux divergents et base de marbre brun.',
      janus:'Arc du double seuil. Deux ouvertures jumelles presque noires encadrées de trois colonnes cannelées. Claveaux de pierre miel et corniche basse.',
      tablets:'Tables des décrets. Deux stèles d’ocre côte à côte sur deux marches, lignes horizontales brunes de longueur inégale, sans texte lisible.',
      pass:'Seuil des étendards. Fermé, les deux oriflammes rouges à emblème solaire pendent entre deux piliers allumés. Ouvert, retirer le linteau et les bannières et garder les deux flammes vertes.',
      eagle:'Aigle des légions libres. Ailes de bronze dressées en V, tablette rouge au poitrail, bec tourné à gauche. Perchoir à chapiteau et deux marches.',
      vine:'Bosquet des cultes. Houppier étroit à feuilles cuivrées et pointes de safran. Racines dans une jardinière brune ornée de cinq losanges.'
    }
  },
  [kemet]:{
    plan:judgementPlan,ground:judgementGround,prop:painter(judgementProp),air:judgementAir,
    brief:'Salle des Deux Vérités dans la Douât. Le premier rayon descend du disque noir ailé entre les cartouches de noms et la balance. Deux nefs encadrent la pesée. Un cadran au sol ouvre les escaliers qui rejoignent les deux bassins et le débarcadère de la Barque solaire. À l’est, une cloison se lève entre deux lampes. Le chemin du scribe reste libre le long des piliers.',
    sprites:{
      balance:'Balance de Maât. Fléau en or ponctué de turquoise, deux plateaux suspendus chacun à trois fils, plume blanche à gauche et cœur écarlate à droite. Soleil ailé au-dessus du montant central.',
      dawn:'Frise du premier rayon. Neuf cartouches sur une longue paroi de grès et un disque noir bordé de feu rouge, ailes étagées en lapis et turquoise ouvertes vers le haut.',
      heart:'Pylône du cœur. Tour de grès trapézoïdale, corniche bleue à bâtons dorés. Trois cartouches verticaux, signes crème à gauche et gemme rouge au sommet.',
      feather:'Pylône de la plume. Pierre stratifiée et trois cartouches bleu profond, marques claires à droite, corniche de lapis surmontée d’un losange turquoise rayonnant.',
      reed:'Obélisque des roseaux. Haute aiguille de grès à face droite ombrée, traits dorés gravés sur la face éclairée, pointe verte et base à deux degrés.',
      ink:'Obélisque des encres. Monolithe court éclairé sur la gauche, rainures dorées superposées et pyramidion vert clair posé au-dessus de la face brune.',
      offerings:'Gradins d’offrandes. Cinq flacons de lapis à épaulement rond, collerette d’or et losange bleu. Le plus haut au centre de trois marches de grès.',
      barque:'Barque solaire immobilisée. Coque d’acajou aux pointes relevées serties de bleu, cabine rouge et or, disque incandescent au-dessus du pont. Deux supports de pierre dessous.',
      scribe:'Table des noms. Grand pupitre en bois doré à deux panneaux de lapis, papyrus déroulé au centre, deux minuscules lampes turquoise au bord supérieur.',
      first:'Lotus du premier degré. Hampe carrée ornée d’un losange doré, calice de cinq pétales en lapis et or, flamme jaune contre le bassin occidental.',
      last:'Lotus du dernier degré. Calice ouvert vers le haut en cinq pétales de turquoise et de lapis, flamme verte, embase de grès à gemme claire.',
      sun:'Veilleuse du jour. Sur le montant occidental du passage, fleur de métal doré, lumière jaune et losange de soleil sur le fût bleu.',
      pass:'Cloison du disque ailé. Fermée, un panneau de pierre rouge sombre à disque noir et ailes de turquoise relie deux petits obélisques. Ouverte, seuls demeurent les deux obélisques à pointe verte.',
      moon:'Veilleuse de nuit. Tige bleu sombre enchâssée dans le grès, pétales en éventail autour d’un feu turquoise et petit losange lumineux côté passage.'
    }
  },
  [aegea]:{
    plan:labyrinthPlan,ground:labyrinthGround,prop:painter(labyrinthProp),air:labyrinthAir,
    brief:'Labyrinthe Vivant. Les rails de bronze dessinent des anneaux concentriques dans une maçonnerie d’ardoise. Une boucle intérieure relie les masques de bronze et de pierre au métier à trois fils. La spirale des navettes rejoint les passages en chicane du sud. Une section de mur coulissante à l’est coupe la boucle extérieure entre deux fuseaux.',
    sprites:{
      loom:'Métier des Moires. Colonnes violettes et traverse à grecques, trois couleurs de fils croisés en sablier. Navettes de cristal bleu, doré et pourpre dans des cercles de bronze. Lierre aux montants.',
      talos:'Masque du taureau. Grand ex-voto en métal fauve sur disque sombre, cornes recourbées vers le haut, anneau au mufle et gemme dorée entre les yeux. Marches en pierre violette.',
      gorgon:'Masque de la Gorgone. Relief frontal de pierre bleue, mèches serpentines de vert-de-gris, gemme violette au front et ombres franches. Socle de marbre veiné de lierre.',
      loomWall:'Mur du métier. Courte levée en blocs d’ardoise, bandeau de méandres blanc et or sur fond indigo. À gauche, une liane franchit la corniche.',
      masonry:'Contrefort du balcon. Haute pile de moellons violets décalés sur onze assises. Frise à grecques et grande tige de lierre courant depuis la gauche.',
      shuttle:'Navette occidentale. Colonne violette à larges cannelures, sertissage losangé en bronze et noyau ovale de lumière dorée. Deux degrés au pied.',
      twist:'Mur du coude. Section étroite de six rangs de pierres violettes, joints sombres, rebord usé de la corniche crème et petite liane claire.',
      needle:'Mur de l’aiguille. Blocs alternés gris mauve et ardoise, deux lianes de longueur différente sous la frise de bronze, partie centrale dégagée.',
      weft:'Fuseau de trame. Petit piédestal bleu grisé, losange de métal dressé en pointe autour d’une lumière violette. Fût plus étroit que le chapiteau.',
      pass:'Mur tournant. En position fermée, une dalle aux grecques de bronze et au cristal pourpre relie deux montants. En position ouverte, escamoter entièrement la dalle et illuminer les bornes en vert.',
      warp:'Fuseau de chaîne. Noyau ovale de lumière azur enchâssé dans un long losange d’or, petite colonne à cannelures et plinthe à deux ressauts.',
      ivy:'Mur du lierre. Sept tiges feuillues retombent sur une section de maçonnerie violette en cachant une partie des méandres. Reflets vert tendre sur les feuilles hautes.',
      knots:'Paroi des trois nœuds. Long mur bas à corniche claire et pierres violettes, losange central d’or entre deux cristaux violets et végétation aux extrémités.',
      mirror:'Miroir des reflets. Grand miroir de verre bleu cerclé de bronze plaqué sur une assise de blocs violet sombre. Deux reflets argentés obliques sur le verre.'
    }
  },
  [mandate]:{
    plan:petitionPlan,ground:bureauGround,prop:painter(bureauProp),air:bureauAir,
    brief:'Bureau des Dix Mille Rouleaux. La voie du fleuve monte en lacets aux guichets. Neuf sceaux vermillon marquent les principaux paliers, le plus grand au pied du palais. Les pétitions bleue, verte et ambre se dressent sur les quais. À l’ouest, le portail des archives évite le détour par le jardin de bambous. Bassins en escalier à l’est.',
    sprites:{
      court:'Bureau céleste. Portes vermillon sur six degrés aux rampes d’or, sept baies éclairées, deux toits de tuiles bleu pétrole aux pointes relevées. Grande lune crème et nuages brodés, lanternes rouges symétriques.',
      current:'Pétition du fleuve. Rouleau ivoire au sceau rouge sur un socle ponctué de bleu, volute d’eau en spirale cyan derrière le papier, trois anneaux de lumière en suspension.',
      bamboo:'Pétition des bosquets. Papier déroulé entre deux montants de bambou vert jade, feuilles effilées de lumière et petits éclats flottants. Trois degrés de bois rouge.',
      ancestors:'Pétition des ancêtres. Rouleau crème sous un disque rayonnant, nuages bleu nuit au liseré d’or et trois cercles ambre au-dessus du socle.',
      pagoda:'Tour des requêtes. Trois étages de taille décroissante, fenêtres de papier lumineuses, toits bleu-vert retroussés vers les lanternes et degrés couleur miel.',
      prayer:'Casier des vœux. Quatre colonnes de tiroirs laqués, étiquettes dorées et piles irrégulières de rouleaux crème noués de rouge au-dessus du meuble.',
      seal:'Tampon du mandat. Poignée arrondie en or sur un gros cachet cubique rouge et or. Losange gravé à l’avant et deux degrés de pierre.',
      ledger:'Registre des quais. Commode vermillon à douze tiroirs bordés de bronze, languettes claires et quatre piles de pétitions roulées maintenues par un ruban rouge.',
      western:'Guérite du couchant. Deux baies claires derrière une lanterne rouge, petit toit retroussé de tuiles bleu nuit et double plinthe de pierre ocre.',
      pass:'Portail des archivistes. Fermé, panneau rouge à barreaux de bois sombre et ferrure en losange entre deux lanternes écarlates. Ouvert, retirer le battant et éclairer les lanternes en jade.',
      eastern:'Guérite du levant. Pavillon de deux travées sous un toit bleu bordé d’or, épi de faîtage et lanterne rouge à gland devant des claustras de bois laqué.',
      heron:'Bambous du jardin des requêtes. Sept cannes de hauteur inégale à nœuds clairs, feuilles fines en diagonale sur un bac laqué de rouge brun.',
      library:'Réserve des rouleaux. Très longue enfilade de dix-huit tiroirs de bois rouge aux poignées de cuivre. Six piles de rouleaux horizontaux fermés de liens vermillon.'
    }
  }
};
