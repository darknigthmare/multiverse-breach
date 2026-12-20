// Six public spaces of the City. Keep the existing relay identities and
// landmark coordinates in actor space, including on raised foundations.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function decks() {
  return [site('A',1740,245,'Passerelle haute','Upper catwalk'),site('B',180,1040,'Quai de service','Service dock')];
}

// Parallel galleries overlook the returns ramp. The outer catwalk at x=86
// stays open even while the blast door on the shorter x=272 route is shut.
function earth() {
  const catwalk=[[180,245],[419,245],[419,329],[664,329],[664,158],[945,158],
    [945,253],[1195,253],[1195,138],[1411,138],[1411,245],[1740,245]];
  return {
    landmarks:[
      block('iris','turbine',819,442,207,156),
      block('booth','kiosk',507,444,212,130),
      block('probe','stacks',1164,452,182,117),
      block('clock','kiosk',1080,150,117,101),
      block('truss','turbine',1352,441,56,131),
      block('radios','kiosk',282,377,159,153),
      block('lockers','stacks',1508,413,159,155),
      block('crates','stacks',560,916,212,91),
      block('cells','turbine',1211,914,241,91),
      block('pass','gate',272,632,103,55),
      block('beam','turbine',189,626,57,129),
      block('pylon','turbine',351,631,51,81),
      block('duct','stacks',1728,466,96,101),
      block('vent','stacks',1628,700,140,109)
    ],
    paths:[
      path('rail',67,...catwalk),
      path('fire',58,[180,245],[86,245],[86,1040],[1740,1040],[1740,812],[1822,812],[1822,245],[1740,245]),
      path('ramp',128,[819,558],[819,847]),
      path('hoist',78,[664,329],[664,558],[272,558],[272,812],[86,812]),
      path('lab',56,[945,253],[994,302],[994,558],[1822,558]),
      path('link',81,[664,558],[994,558]),
      path('sickbay',55,[270,245],[158,245],[158,503],[86,503],[86,812]),
      path('pit',56,[419,329],[384,329],[384,558]),
      path('gear',70,[1411,245],[1640,245],[1640,558],[1726,558],[1726,812]),
      path('transfer',85,[272,812],[1740,812]),
      path('watch',46,[1195,253],[1292,253],[1292,558],[1491,558],[1491,812]),
      path('cable',53,[441,558],[441,812],[415,1040]),
      path('service',55,[664,558],[664,703],[994,703],[994,558]),
      path('walk',58,[1284,558],[1284,703],[1491,703]),
      path('exit',76,[819,847],[819,1040])
    ],
    sites:decks(),
    flow:run(...STREET_ROUTES.Stargate.slice(3),catwalk[1],catwalk[3],catwalk[5],catwalk[7],catwalk[9])
  };
}

// A coastal crown: six radiating bridges, one tide lock, two joined
// crescents. The ocean and reflections are seen through the floor glass.
function pegasus() {
  const sea=[[180,245],[307,118],[471,118],[612,259],[754,259],[873,140],[1063,140],
    [1170,247],[1409,247],[1529,127],[1630,127],[1740,245]];
  return {
    landmarks:[
      block('spire','kiosk',843,437,252,174),
      block('prism','turbine',522,435,192,168),
      block('gallery','kiosk',1212,456,246,122),
      block('shield','turbine',1521,386,108,118),
      block('antenna','turbine',1150,123,62,81),
      block('docks','stacks',228,412,117,120),
      block('pool','planter',568,906,200,76),
      block('tree','planter',238,715,98,86),
      block('fountain','planter',1288,920,291,89),
      block('beacon','turbine',1632,918,77,74),
      block('pass','gate',1773,578,112,44),
      block('shell','stacks',1672,581,80,93),
      block('fin','stacks',1861,586,53,98)
    ],
    paths:[
      path('crown',81,...sea),
      path('flood',68,[180,245],[81,344],[81,941],[180,1040],[1740,1040],[1740,812],[1773,715],[1773,342],[1740,245]),
      path('delta',99,[612,259],[669,316],[669,525],[820,676],[1016,526],[1016,187],[1063,140]),
      path('wings',72,[471,118],[386,203],[386,533],[424,571],[714,571],[820,571],[993,571],[1380,571],[1448,502]),
      path('trident',89,[820,571],[820,1040]),
      path('coral',69,[180,245],[326,245],[331,396],[331,551],[428,648],[428,748],[365,811],[365,1040]),
      path('ocean',62,[81,552],[331,552],[408,475],[408,220]),
      path('bridge',89,[81,811],[590,811],[820,676],[1068,811],[1740,811]),
      path('lock',64,[1409,247],[1409,514],[1379,572],[1379,811]),
      path('watch',54,[1630,127],[1630,457],[1518,569],[1518,811]),
      path('current',56,[1016,355],[1170,247]),
      path('fish',48,[428,648],[668,648],[820,811],[948,683],[1134,683],[1263,812]),
      path('foam',53,[1518,702],[1660,702],[1773,715]),
      path('dawn',50,[365,811],[512,811],[666,657])
    ],
    sites:[site('A',180,245,'Sentier haut','High trail'),site('B',1740,1040,'Pied des collines','Foothills')],
    flow:run(...STREET_ROUTES['Stargate Atlantis'].slice(3),sea[1],sea[3],sea[5],sea[7],sea[9])
  };
}

function cadets() {
  const arrows=[[180,245],[259,166],[534,166],[657,289],[919,289],[1054,154],[1230,154],
    [1382,306],[1598,306],[1659,245],[1740,245]];
  return {
    landmarks:[
      block('rescue','kiosk',824,438,225,164),
      block('trainer','stacks',497,421,196,175),
      block('triage','kiosk',1160,425,191,167),
      block('badge','turbine',1463,429,121,141),
      block('stack','stacks',281,440,124,111),
      block('pod','stacks',1093,265,87,106),
      block('low','planter',567,931,264,83),
      block('high','planter',1196,915,315,100),
      block('sign','turbine',193,908,118,92),
      block('pass','gate',1596,637,107,48),
      block('aid','kiosk',1500,641,70,95),
      block('wall','kiosk',1697,637,86,103),
      block('life','turbine',207,663,98,114),
      block('rack','stacks',1762,456,133,97)
    ],
    paths:[
      path('arrows',76,...arrows),
      path('loop',72,[180,245],[94,331],[94,1040],[1740,1040],[1740,812],[1873,679],[1873,378],[1740,245]),
      path('rally',108,[657,289],[657,494],[749,586],[820,586],[822,1040]),
      path('ward',68,[919,289],[990,360],[990,585],[820,586]),
      path('over',61,[534,166],[365,335],[365,553],[465,653],[465,715],[319,861],[319,1040]),
      path('relay',55,[1230,154],[1338,262],[1338,581],[1224,695],[1224,812]),
      path('bench',98,[94,812],[1740,812]),
      path('drill',72,[94,553],[365,553],[649,553],[820,724],[990,554],[1338,554],[1873,554]),
      path('line',52,[1598,306],[1596,812],[1754,970],[1754,1040]),
      path('diversion',54,[1338,554],[1415,631],[1415,812]),
      path('check',52,[94,553],[282,553],[346,617],[346,812]),
      path('gates',51,[465,715],[550,715],[648,813],[747,714],[820,714]),
      path('rush',61,[990,585],[1057,652],[1182,652],[1342,812]),
      path('cool',52,[365,553],[490,678],[724,678])
    ],
    sites:decks(),
    flow:run(...STREET_ROUTES['Stargate Infinity'].slice(3),arrows[1],arrows[3],arrows[5],arrows[7],arrows[9])
  };
}

// The abandoned ring is on the left of the observation bay, not at the
// end of the central aisle. Air lines follow the bend of the old hull.
function destiny() {
  const curve=[[180,245],[269,156],[620,156],[730,266],[960,266],[1123,103],[1316,103],
    [1410,197],[1410,300],[1580,300],[1635,245],[1740,245]];
  return {
    landmarks:[
      block('porthole','kiosk',864,442,345,151),
      block('relic','turbine',511,429,228,162),
      block('air','stacks',1223,457,140,106),
      block('vents','stacks',1515,441,185,122),
      block('archives','kiosk',291,401,106,140),
      block('dais','kiosk',740,125,103,82),
      block('tube','turbine',520,921,138,84),
      block('wing','stacks',1277,921,359,97),
      block('pass','gate',377,664,97,46),
      block('stone','stacks',291,668,62,86),
      block('weight','stacks',454,677,49,71),
      block('spill','turbine',1680,656,75,90),
      block('lens','turbine',118,883,64,69)
    ],
    paths:[
      path('curve',68,...curve),
      path('beam',73,[620,156],[656,192],[656,551],[820,715],[820,1040]),
      path('double',71,[1123,103],[1095,131],[1095,522],[997,562],[997,812]),
      path('walk',84,[180,245],[180,474],[280,574],[656,574],[820,574],[997,574],[1150,574],[1248,672],[1352,672],[1430,750],[1564,750],[1740,812]),
      path('arch',60,[180,245],[91,334],[91,687],[217,813],[217,1040],[1740,1040],[1740,812],[1740,245]),
      path('seal',61,[269,156],[377,264],[377,812]),
      path('leak',65,[377,574],[540,574],[540,812],[217,812]),
      path('bridge',78,[540,812],[1288,812],[1428,812],[1564,750]),
      path('glass',66,[1410,300],[1360,350],[1360,673]),
      path('post',49,[1580,300],[1663,383],[1663,551],[1558,656],[1558,750]),
      path('knob',55,[1189,813],[1360,642],[1468,534],[1663,534],[1740,456]),
      path('centre',54,[820,574],[820,715],[997,574]),
      path('recovery',55,[180,1040],[217,1040],[337,920],[337,812]),
      path('dry',53,[1467,812],[1740,812])
    ],
    sites:decks(),
    flow:run(...STREET_ROUTES['Stargate Universe'].slice(3),curve[1],curve[2],curve[4],curve[6],curve[9])
  };
}

function galley() {
  const queue=[[180,245],[374,245],[479,140],[704,140],[704,245],[954,245],[1108,91],
    [1213,91],[1213,245],[1498,245],[1577,166],[1740,166],[1740,245]];
  return {
    landmarks:[
      block('mess','kiosk',796,441,263,154),
      block('plumbing','stacks',497,429,183,166),
      block('locker','stacks',1189,439,155,144),
      block('boiler','turbine',1434,436,151,154),
      block('pipe','turbine',1325,119,124,96),
      block('cup','kiosk',234,399,147,138),
      block('console','kiosk',1715,401,87,138),
      block('can','stacks',551,923,197,97),
      block('cargo','stacks',1251,906,267,88),
      block('pass','gate',1442,677,88,53),
      block('bell','turbine',898,111,70,88),
      block('gas','stacks',1533,667,73,125),
      block('tank','stacks',306,712,122,142),
      block('duct','stacks',1672,856,94,110)
    ],
    paths:[
      path('queue',75,...queue),
      path('rations',82,[704,245],[625,324],[625,554],[820,554],[820,1040]),
      path('home',67,[180,245],[83,342],[83,943],[180,1040],[1740,1040],[1843,937],[1843,348],[1740,245]),
      path('laundry',68,[374,245],[374,559],[127,559],[83,603]),
      path('dish',65,[954,245],[1038,329],[1038,623],[899,762],[820,762]),
      path('crew',67,[1213,245],[1316,348],[1316,511],[1200,627],[1200,812]),
      path('storage',68,[1498,245],[1594,341],[1594,554],[1442,554],[1442,812]),
      path('hail',51,[1594,554],[1843,554],[1843,812],[1740,812]),
      path('drain',52,[1594,554],[1630,590],[1630,737],[1544,823],[1544,1040]),
      path('table',88,[83,812],[245,812],[400,812],[540,812],[1200,812],[1442,812],[1544,823]),
      path('salt',49,[83,603],[190,603],[190,812]),
      path('pot',70,[374,559],[625,554],[1038,554],[1266,554],[1442,554]),
      path('tea',57,[400,812],[515,697],[740,697],[820,777]),
      path('bins',49,[374,559],[424,609],[424,812],[424,1040])
    ],
    sites:decks(),
    flow:run(...STREET_ROUTES['Les Aventuriers du Survivaure'].slice(3),queue[1],queue[3],queue[5],queue[8],queue[10])
  };
}

function jazz() {
  const blues=[[180,245],[308,245],[389,164],[556,164],[630,238],[832,238],[935,135],[1101,135],
    [1238,272],[1455,272],[1561,166],[1661,166],[1740,245]];
  return {
    landmarks:[
      block('tug','turbine',807,435,330,170),
      block('music','kiosk',454,429,207,169),
      block('winch','stacks',1186,451,198,122),
      block('bar','kiosk',1487,434,204,151),
      block('fan','turbine',738,118,151,102),
      block('lamp','turbine',231,393,105,145),
      block('fork','stacks',1696,418,84,108),
      block('crate','stacks',589,911,241,88),
      block('drums','stacks',1207,927,276,88),
      block('pass','gate',404,919,78,50),
      block('spring','turbine',327,936,61,73),
      block('wire','stacks',194,706,77,85),
      block('rivet','turbine',1645,716,117,93)
    ],
    paths:[
      path('blues',61,...blues),
      path('line',89,[180,245],[99,326],[99,959],[180,1040],[1740,1040],[1740,812],[1825,727],[1825,330],[1740,245]),
      path('swing',81,[630,238],[598,270],[598,542],[630,574],[820,574],[820,1040]),
      path('bass',72,[1101,135],[1017,219],[1017,532],[932,617],[820,617]),
      path('bay',60,[308,245],[308,553],[415,660],[415,813],[404,919],[404,1040]),
      path('old',66,[99,553],[598,553],[755,710],[906,710],[1063,553],[1825,553]),
      path('side',62,[1238,272],[1327,361],[1327,553],[1224,656],[1224,812]),
      path('bow',49,[1455,272],[1623,272],[1623,558],[1535,646],[1535,813]),
      path('low',77,[99,813],[415,813],[638,813],[754,697],[906,697],[1021,812],[1740,812]),
      path('over',70,[1327,553],[1425,651],[1425,812],[1541,928],[1541,1040]),
      path('duet',56,[415,660],[612,660],[764,812],[1021,812]),
      path('skip',58,[99,813],[211,925],[211,1040]),
      path('coil',52,[1017,532],[1017,812]),
      path('truss',49,[1825,553],[1740,638],[1740,812])
    ],
    sites:decks(),
    flow:run(...STREET_ROUTES['Cowboy Bebop'].slice(3),blues[2],blues[4],blues[6],blues[8],blues[10])
  };
}
const tau=2*Math.PI;
const ink='#0b1120',white='#fbfffd',gold='#ffd082',cyan='#79f9fe';
const orange='#ff7e33',red='#f44a31',mint='#84e984';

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
function paintLight(c,x,y,w,h,tint) {
  rect(c,x-2,y-2,w+4,h+4,ink);rect(c,x,y,w,h,tint);
  rect(c,x+1,y+1,w-2,1,white);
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
function basin(c,x,y,rx,ry,h,face,rim,edge) {
  ellipse(c,x,y,rx,ry,face,edge,3);
  rect(c,x-rx,y-h,rx*2,h,face);
  ellipse(c,x,y-h,rx,ry,rim,edge,3);
}

function trim(c,x,y,w,h,tint) {
  rect(c,x,y,w,h,ink);
  for(let i=0;i<w-13;i+=14)poly(c,[[x+i,y+h],[x+i+6,y],[x+i+13,y],[x+i+7,y+h]],tint);
}
function row(c,x,y,w,color) {
  for(let i=4;i<w-3;i+=13) {
    rect(c,x+i,y,4,4,ink);rect(c,x+i,y,3,2,color);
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
function pipes(c,pts,w,mid,edge,light) {
  line(c,pts,ink,w+4);line(c,pts,edge,w);line(c,pts,mid,w*.68);line(c,pts,light,2);
}
function disk(c,x,y,r,tint,edge,width=2) {
  ellipse(c,x,y,r,r,tint,edge,width);
}
function arrows(c,x,y,w,tint) {
  for(let k=0;k<2;k++)line(c,[[x-5+k*10,y-w],[x+2+k*10,y],[x-5+k*10,y+w]],tint,4);
}

// SGC. A deeply recessed return lane in an underground reinforced-concrete
// bunker. The wide ramp has its own steel tread and independent handrails.
const zinc='#84959b',grey='#536672',steel='#3b4e55',brass='#d5a255';
function earthFloor(c,room,layout) {
  const next=rand(830);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,'#273436');
    for(let j=0;j<20;j++)for(let i=0;i<26;i++) {
      const x=i*122-22,y=j*94-40;
      bevel(c,x,y,120,93,3,next()>.6?'#38484c':'#3e4c4e','#253137',1);
      rect(c,x+6,y+3,110,1,'#646d6a');
      if(next()>.76)slats(c,x+24,y+34,71,29,'#4e6268');
      for(const u of [x+6,x+111])for(const v of [y+8,y+81]) {
        rect(c,u,v,4,4,'#1d282c');rect(c,u,v,3,1,zinc);
      }
    }
    for(const x of [98,277,660,979,1403,1789,2341,2672]) {
      rect(c,x,0,45,room.worldH,ink);
      for(let j=0;j<3;j++) {
        rect(c,x+4+j*14,0,10,room.worldH,'#446064');
        rect(c,x+5+j*14,0,3,room.worldH,'#738983');
      }
      for(let y=51;y<room.worldH;y+=71)rect(c,x,y,45,7,'#253133');
    }
    roads(c,layout,[[ink,19],[zinc,12],['#1b2832',8],['#384550',3],['#64717c',-4]],(l,r,id)=>{
      if(id==='ramp')return;
      for(let x=28;x<l-21;x+=41) {
        rect(c,x,6-r,2,r*2-12,steel);
        for(const y of [10-r,r-10]) {
          rect(c,x-14,y,29,3,id==='rail'||id==='hoist'?gold:'#96a6a4');
          rect(c,x-6,y,4,2,ink);
        }
        if(id==='transfer')arrows(c,x,0,11,'#abb8ae');
      }
    });
    rect(c,750,516,138,344,ink);
    for(let y=518;y<860;y+=9) {
      rect(c,754,y,130,7,'#67757b');rect(c,754,y+1,130,1,'#98a8a2');
      for(let x=762;x<880;x+=8)rect(c,x,y+3,4,2,steel);
    }
    for(const x of [752,875]) {
      rect(c,x,517,11,342,steel);rect(c,x+4,517,4,342,brass);
      for(let y=529;y<854;y+=44)paintLight(c,x,y,10,6,'#cdf4ed');
    }
    for(let y=571;y<=836;y+=126) {
      bevel(c,778,y,82,23,4,'#283842');
      for(const x of [790,814,838])line(c,[[x,y+15],[x+6,y+7],[x+12,y+15]],gold,3);
    }
    flecks(c,room,23000,['#141d203d','#d5d9c832']);
    glow(c,819,555,218,'#5fe9ff5b');
  });
}
function blastBeam(c,x,h,w) {
  bevel(c,x-w/2,-h,w,h,4,grey);
  rect(c,x-w*.31,10-h,w*.62,h-29,'#20313c');
  for(let y=14-h;y<-32;y+=22) {
    rect(c,x-w*.27,y,w*.54,9,'#49616b');
    rect(c,x-w*.27,y,w*.54,2,zinc);
  }
  for(const y of [-27,8-h,-h*.5])bevel(c,x-w*.61,y,w*1.22,11,3,zinc);
  trim(c,x-w*.5,-12,w,9,gold);
}
function waterRing(c) {
  const next=rand(713);
  c.save();c.translate(0,-99);
  disk(c,0,0,87,grey,ink,5);
  for(let i=0;i<48;i++) {
    rect(c,-4,-85,8,17,i%3?'#8f9996':'#b8c2bf');
    rect(c,-4,-83,3,6,steel);rect(c,-2,-73,5,3,'#334958');
    c.rotate(tau/48);
  }
  disk(c,0,0,66,'#013669',ink,3);
  c.save();c.clip();
  glow(c,-9,-18,90,'#6ddddfef');
  for(let i=0;i<140;i++) {
    const x=next()*130-65,y=next()*130-65;
    arc(c,x,y,2+next()*19,1+next()*5,0,2.7,i%3?'#77dcff89':'#d0ffff8f',1.5);
  }
  for(let j=0;j<6;j++)arc(c,0,0,18+j*8,18+j*8,j,j+2.25,'#d3fdff91',2);
  c.restore();
  disk(c,0,0,65,null,'#98f6ff',3);
  for(let i=0;i<8;i++){
    poly(c,[[-14,-87],[-10,-93],[10,-93],[14,-87],[11,-70],[0,-62],[-11,-70]],steel,ink,3);
    line(c,[[-8,-81],[0,-73],[8,-81]],red,5);
    rect(c,-6,-88,12,4,'#fdac54');c.rotate(tau/8);
  }
  c.restore();
  for(const s of [-1,1]) {
    const x=84*s;
    blastBeam(c,x,74,21);
    paintLight(c,x-6,-76,12,6,red);
  }
  bevel(c,-91,-26,182,24,7,grey);
  trim(c,-69,-21,138,10,gold);
}
function command(c,w,id) {
  const h=id==='booth'?159:119;
  bevel(c,-w*.49,-h,w*.98,h-6,9,steel);
  const gap=w*.8;
  bevel(c,-gap*.5,12-h,gap,h-43,7,'#172d33');
  const n=Math.floor(w/35),unit=(gap-9)/n;
  for(let i=0;i<n;i++) {
    const x=i*unit-gap*.5+4;
    const face=fade(c,x,20-h,0,h*.36,'#b3def0','#4a889b','#28485c');
    rect(c,x,22-h,unit-4,h*.33,face);
    line(c,[[x+2,49-h],[x+unit-7,22-h]],'#effffe8a',3);
    rect(c,x,39-h,unit-4,2,'#32607a');
  }
  bevel(c,-w*.5,27-h*.65,w,18,4,grey);
  row(c,-w*.43,34-h*.65,w*.86,zinc);
  for(const s of [-1,1]) {
    const x=s*w*.42;
    blastBeam(c,x,h-11,14);paintLight(c,x-6,-h,12,8,red);
  }
  slats(c,-w*.3,-48,w*.6,39,zinc);
  paintLight(c,-w*.26,6-h,w*.52,6,cyan);
  if(id==='booth') {
    for(let k=-1;k<=1;k++) {
      const x=k*47;
      bevel(c,x-20,-76,40,35,3,ink);
      rect(c,x-15,-71,30,22,'#1b5b59');
      for(let j=0;j<4;j++)rect(c,x-11,-67+4*j,13+7*Math.sin(k+j),2,mint);
    }
  } else if(id==='clock') {
    disk(c,0,-91,24,white,ink,3);line(c,[[-11,-89],[0,-91],[0,-107]],ink,3);
  }
}
function rover(c,w) {
  for(let j=-1;j<=1;j++) {
    const x=j*44;
    disk(c,x,-25,23,ink,grey,4);disk(c,x,-25,12,zinc,steel,4);disk(c,x,-25,5,ink);
  }
  bevel(c,-w*.46,-83,w*.92,49,10,'#7d8467',ink,3);
  trim(c,-56,-48,112,10,gold);
  slats(c,-35,-78,70,23,grey);
  for(const x of [-55,55])paintLight(c,x-8,-67,16,10,gold);
  pipes(c,[[1,-84],[-24,-107],[-24,-134],[10,-134]],10,grey,steel,zinc);
  bevel(c,-2,-150,51,32,5,zinc);
  disk(c,13,-135,11,'#174270',ink,3);disk(c,10,-139,4,cyan);
  paintLight(c,30,-136,12,6,red);
  line(c,[[58,-84],[58,-164]],ink,4);rect(c,55,-166,7,5,red);
}
function earthSprite(c,b) {
  const {w,id}=b;
  if(id==='iris')waterRing(c);
  else if(['booth','clock','radios'].includes(id))command(c,w,id);
  else if(id==='probe')rover(c,w);
  else if(id==='pass') {
    for(const x of [-43,43]) {
      blastBeam(c,x,86,17);paintLight(c,x-6,-88,12,8,b.opened?mint:red);
    }
    if(!b.opened) {
      bevel(c,-36,-76,72,74,4,zinc);
      slats(c,-31,-69,62,47,steel);trim(c,-29,-17,58,11,gold);
    }
  } else if(b.kind==='turbine'&&id!=='cells')blastBeam(c,0,id==='truss'?151:93,w*.75);
  else if(id==='crates'||id==='lockers') {
    const n=id==='crates'?3:4,d=w/n,h=id==='crates'?63:132;
    for(let i=0;i<n;i++) {
      const x=i*d-w*.5;
      bevel(c,x,-h,d-2,h,5,i%2?steel:'#536551');
      slats(c,x+6,10-h,d-14,22,grey);
      paintLight(c,x+9,37-h,9,4,gold);
      rect(c,x+d-13,-20,6,13,zinc);
    }
  } else {
    const n=Math.floor(w/31);
    for(let i=0;i<n;i++) {
      const x=i*w/n-w*.5+2;
      bevel(c,x,-85,27,82,5,fade(c,x,0,27,0,steel,zinc,grey,ink));
      for(const y of [-72,-28])rect(c,x,y,27,6,id==='cells'?brass:zinc);
    }
    slats(c,-w*.48,-61,w*.96,26,zinc);
  }
}
function earthAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<6;i++) {
      const y=542+(t*63+i*52)%306;
      rect(c,758,y,122,2,'#b5fbff65');
    }
    for(const x of [272,929,1704])glow(c,x,581,46+14*Math.sin(t*2+x),'#ff3e3133');
  });
}

// Atlantis. From the low quay, a copper inlay leads towards the shield
// terrace. Clear panes between the spokes admit the moving light of the sea.
const water='#0a688e',lagoon='#0fb4bb',foam='#8afcf1',pearl='#fff6d2';
const copper='#c37a45',patina='#206679',lapis='#14355a',azure='#3caaf7';
function lancet(c,x,y,w,h,tint,edge,width=2) {
  poly(c,[[x,y],[x-w*.5,y-h*.33],[x-w*.32,y-h*.71],[x,y-h],[x+w*.37,y-h*.72],[x+w*.5,y-h*.27]],tint,edge,width);
}
function tidePlatform(c,x,y,r) {
  c.save();c.translate(x,y);c.scale(1,.63);
  disk(c,0,0,r,lapis,ink,3);
  disk(c,0,0,r*.93,'#5da2ab',pearl,4);
  for(let i=0;i<8;i++) {
    arc(c,0,0,r*.81,r*.81,.05,.735,lapis,6);
    lancet(c,0,-r*.23,r*.47,r*.61,i%2?water:patina,lapis,2);
    lancet(c,0,-r*.34,r*.28,r*.48,i%2?gold:foam,pearl,2);
    line(c,[[0,-r*.36],[0,-r*.8]],lapis,1);
    c.rotate(tau/8);
  }
  disk(c,0,0,r*.28,copper,lapis,3);
  disk(c,0,0,r*.19,water,pearl,3);
  c.restore();
}
function seaFloor(c,room,layout) {
  const next=rand(481);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,room.worldW,room.worldH,water,lagoon,'#196582'));
    for(let i=0;i<780;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      arc(c,x,y,39+next()*68,12,0,Math.PI,i%2?'#53e4e67e':'#184f7970',3);
      rect(c,x+6,y+7,27,2,'#90efed60');
    }
    for(let j=0;j<20;j++)for(let i=0;i<18;i++) {
      const x=i*173+(j%2?86:0),y=100*j;
      const glass=[[x,y-65],[x+86,y-34],[x+86,y+34],[x,y+65],[x-86,y+34],[x-86,y-34]];
      poly(c,glass,j%2?'#1a617834':'#76b2c51f','#caf3ee60',2);
    }
    for(const {x,y,w,h,id} of layout.landmarks)if(!id.startsWith('outer-')) {
      const r=w*.56;
      ellipse(c,x,y+11,r+6,h*.59,'#0e577daa');
      ellipse(c,x,y,r,h*.57,lapis,pearl,5);
      ellipse(c,x,y,r-9,h*.51,patina,copper,5);
      for(let j=0;j<11;j++) {
        const a=Math.PI*j/10;
        rect(c,x+(r-14)*Math.cos(a),y+(h*.51-4)*Math.sin(a),6,4,foam);
      }
    }
    roads(c,layout,[[lapis,25],[pearl,16],[patina,9],[copper,4],['#f5d490',0],['#458799',-5],['#7fa8aa',-14]],(l,r,id)=>{
      for(let x=45;x<l-27;x+=48) {
        line(c,[[x,-r+8],[x-7,0],[x,r-8]],'#477a88',2);
        if(id==='crown'||id==='delta'||id==='bridge') {
          poly(c,[[x-12,0],[x,7],[x+9,0],[x,-7]],gold,patina);
          rect(c,x-4,-2,7,4,pearl);
        }
      }
    });
    for(const [x,y,r] of [[820,718,154],[365,780,61],[1380,571,60],[986,269,64],[428,648,43],[1584,811,44]])tidePlatform(c,x,y,r);
    for(let y=536;y<592;y+=8) {
      const x=776-(y-536)*.45;
      rect(c,x,y,(820-x)*2,6,'#a4ced3');rect(c,x,y,(820-x)*2,2,pearl);
    }
    for(let i=0;i<14;i++)line(c,[[i*225,0],[i*225-600,room.worldH]],'#f7ffef16',42);
  });
}
function seaBase(c,w) {
  const trim=fade(c,-w*.5,0,w,0,lapis,copper,pearl,copper,lapis);
  basin(c,0,-18,w*.49,16,19,trim,water,lapis);
  for(let i=-5;i<=5;i++) {
    const x=i*w*.08,y=-13-i*i*.25;
    rect(c,x-3,y,6,6,lapis);rect(c,x-2,y,4,4,foam);
  }
  ellipse(c,0,-37,w*.45,12,null,pearl);
}
function needle(c,x,y,w,h,tint) {
  poly(c,[[x-w*.5,y],[x-w*.5,y-h*.48],[x-w*.23,y-h*.73],[x,y-h],[x+w*.43,y-h*.63],[x+w*.47,y]],patina,lapis,3);
  poly(c,[[x-w*.46,y-3],[x-w*.39,y-h*.58],[x,y-h],[x-w*.2,y-3]],pearl);
  line(c,[[x,y-6],[x+w*.11,y-h*.6],[x,y-h]],copper,4);
  line(c,[[x+w*.25,y-4],[x+w*.25,y-h*.56]],tint,3);
  line(c,[[x-w*.4,y-h*.26],[x,y-h*.37],[x+w*.43,y-h*.26]],gold,3);
  rect(c,x-1,y-h-10,2,18,lapis);rect(c,x-2,y-h-13,4,5,foam);
}
function windowPane(c,x,y,w,h,tint) {
  const top=y-h;
  poly(c,[[x-w*.5,y],[x-w*.5,top+24],[x,top],[x+w*.5,top+24],[x+w*.5,y]],lapis,copper,2);
  poly(c,[[x-w*.37,y-6],[x-w*.37,top+26],[x,top+8],[x+w*.37,top+26],[x+w*.37,y-6]],water,pearl);
  for(let k=0;k<3;k++) {
    const cy=y-8-k*(h-23)/3;
    lancet(c,x,cy,w*.63,(h-18)*.36,k===1?tint:k===2?foam:azure,lapis);
    line(c,[[x,cy-3],[x,cy-(h-25)*.35]],pearl,1);
  }
  line(c,[[x-w*.4,y-8],[x+w*.4,y-32]],'#eefff9a4',3);
}
function seaHeart(c) {
  seaBase(c,250);
  mirrored(c,()=>{
    needle(c,96,-33,34,132,foam);
    needle(c,66,-40,26,138,azure);
  });
  const grad=fade(c,0,-174,0,126,'#1267b2',foam,water);
  disk(c,0,-109,69,lapis,copper,6);
  disk(c,0,-109,56,grad,pearl,4);
  for(let j=0;j<8;j++)arc(c,0,-109,48-j*4,42-j*4,j*.7,j*.7+2.7,'#ebfffccd',2);
  c.save();c.translate(0,-109);
  for(let i=0;i<12;i++){
    poly(c,[[-8,-62],[0,-73],[8,-62],[0,-56]],i%2?foam:gold,lapis,2);
    c.rotate(tau/12);
  }
  c.restore();
  mirrored(c,()=>{
    windowPane(c,78,-30,37,96,gold);
    windowPane(c,110,-32,23,65,'#dd9242');
    line(c,[[51,-39],[56,-78],[70,-87],[93,-84],[124,-100]],pearl,4);
  });
  for(let j=0;j<4;j++) {
    const w=82+13*j;
    bevel(c,-w/2,-44+9*j,w,11,4,'#388893',lapis);rect(c,1-w/2,-42+9*j,w-2,3,pearl);
  }
}
function gardenVase(c,w) {
  seaBase(c,w);
  const next=rand(w);
  const n=w>165?3:1;
  for(let i=0;i<n;i++) {
    const x=(i-(n-1)/2)*w*.32,h=29+20*(i%2);
    for(let j=0;j<8;j++) {
      const y=-37-h*next();
      poly(c,[[x,-33],[x-22+7*j,y-13],[x+6,-37]],j%2?'#77dc8d':'#26a49a',patina,1);
      ellipse(c,x-22+7*j,y-14,4,5,j%2?gold:pearl);
    }
  }
}
function seaSprite(c,b) {
  const {id,w}=b;
  if(id==='spire')seaHeart(c);
  else if(b.kind==='planter') {
    gardenVase(c,w);
    if(id==='fountain') {
      for(let j=-1;j<=1;j++)line(c,[[j*8,-90],[j*18,-82],[j*29,-33]],foam,4);
      ellipse(c,0,-95,17,9,water,pearl);
    }
  } else if(id==='pass') {
    for(const x of [-47,47])needle(c,x,0,19,86,b.opened?foam:gold);
    if(!b.opened) {
      for(let i=-1;i<=1;i++)windowPane(c,i*24,-7,26,i?63:85,gold);
    }
  } else {
    seaBase(c,w);
    if(['gallery','docks','prism'].includes(id)) {
      const n=id==='gallery'?7:id==='prism'?5:3;
      for(let i=0;i<n;i++) {
        const k=i-(n-1)/2;
        const h=id==='prism'?133-19*Math.abs(k):123-Math.abs(k)*13;
        windowPane(c,k*w*.94/n,-32,w*.96/n,h,k%2?gold:'#f5ad67');
      }
      if(id==='prism') {
        ellipse(c,0,-97,87,28,null,pearl,3,-.24);
        lancet(c,0,-62,39,73,gold,lapis);lancet(c,0,-74,24,44,foam,lapis);
      }
    } else {
      const h=id==='shield'?143:id==='antenna'?77:88;
      needle(c,0,-29,w*.4,h,foam);
      for(const s of [-1,1])needle(c,s*w*.31,-29,w*.22,h*.61,gold);
      if(id==='shield')ellipse(c,0,-108,w*.47,16,null,foam,3);
    }
  }
}
function seaAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<90;i++) {
      const x=i*101%room.worldW+12*Math.sin(i+t*.42),y=i*271%room.worldH;
      rect(c,x,y,9+4*Math.sin(i+t),2,'#e1fffba9');
      if(i%4===0)rect(c,x+4,y-3,2,7,'#efffffcd');
    }
    const phase=t*.024%tau;
    for(const r of [535,564,586])arc(c,820,618,r*1.35,r,3.54+phase,5.91+phase,'#bdfdfb68',2);
  });
}

// Infinity. Cadet chalk and evacuation arrows cross the formal floor
// paint. A gold star marks the stands on the left as in the local inquiry.
const marine='#153366',teal='#038f9c',kelp='#10c2bf',apricot='#ffac32';
const lime='#f1ed50',sky='#b4ecf8',apron='#5e99b2';
function star(c,x,y,r,tint,edge=marine) {
  const shape=[];
  for(let i=0;i<10;i++) {
    const a=i*tau/10-Math.PI/2,d=i%2?r*.41:r;
    shape.push([x+d*Math.cos(a),y+d*Math.sin(a)]);
  }
  poly(c,shape,tint,edge,2);
}
function wayArrow(c,x,y,h,s,tint,edge) {
  c.save();c.translate(x,y);c.scale(s,1);
  poly(c,[[-h,-h*.5],[0,-h*.5],[0,-h],[h,0],[0,h],[0,h*.5],[-h,h*.5]],tint,edge,2);c.restore();
}
function cadetFloor(c,room,layout) {
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,marine);
    const next=rand(344);
    for(let i=0;i<23;i++)for(let j=0;j<20;j++) {
      const x=-20+i*134,y=-58+j*101;
      bevel(c,x,y,132,100,14,next()>.3?'#3e6994':'#437aa4',marine);
      line(c,[[x+4,y+29],[x+4,y+15],[x+14,y+5],[x+118,y+5]],'#6facc5',3);
      if(next()>.76) {
        for(let k=0;k<4;k++) {
          const u=x+9+k*9;
          line(c,[[u,y+79],[u+11,y+54]],marine,5);
          rect(c,u+1,y+80,5,2,sky);
        }
      }
      rect(c,x+98,y+82,22,6,marine);rect(c,x+99,y+83,12,2,kelp);
    }
    roads(c,layout,[[ink,20],[marine,15],[apricot,10],[marine,4],[sky,-2],[apron,-10]],(l,r,id)=>{
      const evacuation=['arrows','rally','bench','drill'].includes(id);
      for(let x=45;x<l-29;x+=(evacuation?73:46)) {
        if(evacuation) {
          wayArrow(c,x,0,Math.min(14,r*.43),1,id==='bench'?lime:apricot,marine);
          for(const y of [9-r,r-9])rect(c,x-13,y,26,2,white);
        } else {
          line(c,[[x,-r+7],[x+6,10-r],[x+6,r-10],[x,r-7]],'#4279a2',2);
          rect(c,x+6,-7,4,14,'#99c9d6');
        }
      }
    });
    for(const [x,y,s] of [[820,720,1],[465,715,.54],[1415,812,.48],[1490,215,.6]]) {
      c.save();c.translate(x,y);c.scale(s,s*.7);
      bevel(c,-118,-85,236,170,39,marine,ink,3);
      bevel(c,-109,-76,218,152,34,teal,white,4);
      bevel(c,-89,-56,178,112,29,marine,kelp,3);
      wayArrow(c,0,0,40,1,apricot,white);
      arrows(c,51,0,25,sky);arrows(c,-61,0,25,sky);c.restore();
    }
    line(c,[[448,858],[542,858],[608,790],[740,790],[779,831],[956,831]],lime,6);
    star(c,458,855,24,lime);
    for(const [x,y,s] of [[505,285,-1],[990,335,-1],[1300,380,1],[703,788,1],[439,559,-1]]) {
      const jitter=rand(x);
      wayArrow(c,x,y,17,s,'#f3edc4aa','#fffaaf');
      for(let i=0;i<16;i++)rect(c,x-19+jitter()*39,y-15+jitter()*31,2,2,white);
    }
    flecks(c,room,3700,['#f0efa441','#1533662a']);
  });
}
function safetyPillar(c,x,h,w,tint) {
  bevel(c,x-w/2,-h,w,h-3,6,marine,ink,3);
  bevel(c,x-w*.43,3-h,w*.86,h*.63,4,tint,ink);
  rect(c,x-w*.29,11-h,4,h*.3,white);
  paintLight(c,x-w*.26,8-h,w*.52,6,cyan);
  for(let i=0;i<3;i++)rect(c,x-w*.31,-14-6*i,w*.62,3,sky);
  bevel(c,x-w*.61,-12,w*1.22,11,3,teal,ink);
}
function badge(c,x,y,r,tint) {
  disk(c,x,y,r,marine,ink,3);disk(c,x,y,r*.84,teal,sky,2);
  star(c,x,y,r*.66,tint,ink);
}
function hatch(c) {
  const body=[[-99,-5],[-99,-114],[-72,-149],[72,-149],[99,-114],[99,-5]];
  poly(c,body,marine,ink,5);
  poly(c,[[-71,-9],[-71,-111],[-53,-131],[53,-131],[71,-111],[71,-9]],teal,ink,4);
  // Unoccupied evacuation arch with offset transparent doors.
  bevel(c,-61,-112,122,107,14,ink);
  for(const s of [-1,1]) {
    c.save();c.scale(s,1);
    poly(c,[[5,-107],[41,-107],[55,-95],[55,-13],[5,-13]],'#21467c',sky,3);
    bevel(c,12,-95,33,60,8,kelp,marine);
    line(c,[[15,-62],[40,-87]],sky,8);line(c,[[21,-52],[40,-71]],white,3);
    paintLight(c,13,-27,28,5,apricot);
    safetyPillar(c,89,126,37,apricot);
    line(c,[[91,-130],[69,-152],[18,-152]],white,7);
    c.restore();
  }
  badge(c,0,-151,37,lime);
  bevel(c,-79,-13,158,13,4,sky,ink);
  for(let i=-6;i<=6;i++)rect(c,i*10,-10,5,6,marine);
}
function triage(c,w) {
  bevel(c,-w*.49,-132,w*.98,129,15,teal,ink,4);
  bevel(c,-w*.43,-117,w*.86,88,10,marine,ink);
  for(let j=-1;j<=1;j++) {
    const x=j*w*.24;
    bevel(c,x-19,-105,38,64,7,sky,ink,3);
    paintLight(c,x-12,-97,24,7,cyan);
    rect(c,x-11,-75,22,13,teal);rect(c,x-5,-82,10,27,teal);
  }
  paintLight(c,-w*.39,-24,w*.78,6,lime);
  bevel(c,-w*.38,-153,w*.76,32,8,apricot,ink,4);
  for(const s of [-1,1])wayArrow(c,s*40,-137,10,-s,white,marine);
  disk(c,0,-137,19,marine,white);
  rect(c,-3,-149,6,23,white);rect(c,-12,-141,24,7,white);
}
function capsule(c,w,h,tint) {
  bevel(c,-w*.45,-h,w*.9,h-7,16,marine,ink,4);
  bevel(c,-w*.39,6-h,w*.78,h-25,12,tint,ink);
  bevel(c,-w*.33,21-h,w*.66,h-57,7,teal,marine);
  line(c,[[-w*.25,56-h],[w*.06,28-h]],sky,5);
  paintLight(c,-w*.26,-29,w*.52,6,lime);
  rect(c,-w*.24,11-h,w*.38,5,white);
}
function stands(c,w,id) {
  for(let j=0;j<3;j++) {
    const width=w-12*(2-j),y=-79+j*25;
    bevel(c,-width/2,y,width,26,4,apron,ink,3);
    rect(c,4-width/2,y+4,width-8,3,sky);
    const n=Math.floor(width/33);
    for(let i=0;i<n;i++) {
      const x=(i+.5-n/2)*width/n;
      bevel(c,x-12,y-5,24,17,5,id==='low'?apricot:kelp,marine);
      rect(c,x-8,y-2,16,3,white);
    }
  }
  if(id==='low')badge(c,-w*.38,-83,18,lime);
}
function cadetSprite(c,b) {
  const {w,id}=b;
  if(id==='rescue')hatch(c);
  else if(id==='triage')triage(c,w);
  else if(id==='trainer') {
    for(let j=-1;j<2;j++) {
      c.save();c.translate(j*60,0);
      capsule(c,66,j?118:160,j?sky:apricot);
      badge(c,0,-55,19,white);
      c.restore();
    }
  } else if(id==='low'||id==='high')stands(c,w,id);
  else if(id==='sign'||id==='badge') {
    safetyPillar(c,0,114,42,teal);
    badge(c,0,-103,w*.41,lime);
  } else if(id==='pass') {
    for(const s of [-1,1])safetyPillar(c,s*45,78,17,b.opened?mint:apricot);
    if(!b.opened) {
      bevel(c,-37,-59,74,45,11,orange,ink,4);
      line(c,[[-12,-49],[12,-24]],white,6);line(c,[[12,-49],[-12,-24]],white,6);
    }
  } else if(id==='rack'||id==='stack') {
    for(let j=-1;j<=1;j++)safetyPillar(c,j*w*.31,j?93:108,w*.24,j?sky:apricot);
  } else capsule(c,w,id==='life'?149:107,id==='aid'||id==='life'?sky:apricot);
}
function cadetAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let j=0;j<18;j++) {
      const x=137+j*92;
      c.globalAlpha=.52+.44*Math.sin(j-t*3);
      arrows(c,x,844,6,white);
    }
    c.globalAlpha=1;
    glow(c,458,855,39+9*Math.sin(2*t),'#fff671b1');
  });
}

// Destiny. Bronze ribs continue from the glass bay into the floor. The
// yellow pipe and the larger return duct part just above the elbow in the
// air-filter inquiry. Starlight is strongest at the observation window.
const tar='#130f17',bronze='#876343',coal='#332834',dust='#d8a76a',iron='#4d4642',grape='#6a517a';
function ductwork(c,pts,w) {
  c.lineJoin='round';
  pipes(c,pts,w,bronze,iron,dust);
  for(let i=1;i<pts.length;i++) {
    const [x,y]=pts[i-1],[u,v]=pts[i],l=Math.hypot(u-x,v-y);
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    for(let d=38;d<l-12;d+=68) {
      rect(c,d,-w*.61,9,w*1.22,tar);rect(c,d+2,-w*.6,5,w*1.2,iron);
      rect(c,d+2,1-w*.6,1,w*1.1,dust);
    }
    c.restore();
  }
}
function ancientFloor(c,room,layout) {
  const next=rand(45);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,tar);
    for(let i=0;i<32;i++)for(let j=0;j<20;j++) {
      const x=i*93-28,y=j*108-60;
      const shape=[[x+5,y+4],[x+61,y+4],[x+88,y+33],[x+88,y+101],[x+31,y+101],[x+5,y+77]];
      poly(c,shape,next()>.3?'#3c3438':'#45383b',coal,3);
      line(c,shape.slice(0,4),'#6b5444',2);
      line(c,[[x+22,y+25],[x+49,y+25],[x+71,y+47],[x+71,y+76]],tar,4);
      if(next()>.64)for(let k=0;k<4;k++)rect(c,x+18+k*8,y+46,5,21,tar);
    }
    for(let x=87;x<room.worldW;x+=373) {
      for(let j=0;j<3;j++) {
        const col=x+j*16;
        ductwork(c,[[col,0],[col,170],[col+61,245],[col+61,483],[col-14,573],[col-14,room.worldH]],13);
      }
    }
    ductwork(c,[[1124,392],[1064,451],[844,451],[725,546],[495,546],[413,464],[413,322]],27);
    ductwork(c,[[1287,417],[1287,765],[1240,825],[995,825],[940,880],[940,1106]],19);
    for(const y of [685,1198,1645])ductwork(c,[[0,y],[661,y],[833,y-175],[1072,y-175],[1264,y],[room.worldW,y]],14);
    roads(c,layout,[[tar,19],[bronze,10],['#312326',4],['#645046',-3],['#574943',-11]],(l,r,id)=>{
      for(let x=30;x<l-27;x+=41) {
        line(c,[[x,5-r],[x+6,10-r],[x+6,r-10],[x,r-5]],coal,2);
        if(id==='curve'||id==='walk') {
          rect(c,x-4,-2,7,4,dust);
          rect(c,x-22,-1,18,2,'#ac8c68');
        }
        for(const y of [9-r,r-9]) {
          rect(c,x-9,y-3,19,6,tar);rect(c,x-7,y-1,15,2,x%3?bronze:gold);
        }
      }
    });
    for(const [x,y,r] of [[820,720,122],[470,325,50],[1360,672,43],[1580,765,48]]) {
      c.save();c.translate(x,y);c.scale(1,.58);
      disk(c,0,0,r,coal,tar,8);
      disk(c,0,0,r*.85,'#473f3f',bronze,4);
      for(let i=0;i<15;i++) {
        line(c,[[0,-r*.93],[0,-r*.53],[r*.14,-r*.64]],tar,6);
        rect(c,-3,-r*.87,6,r*.19,i%3===0?gold:bronze);
        c.rotate(tau/15);
      }
      disk(c,0,0,r*.49,iron,tar,3);
      for(let k=0;k<3;k++)arc(c,0,0,r*(.24+k*.08),r*(.24+k*.08),k,k+4,dust,3);
      c.restore();
    }
    flecks(c,room,14600,['#19141857','#edbd7b33']);
    glow(c,839,565,230,'#7fa7e544');
  });
}
function rib(c,x,y,h,s,width) {
  c.save();c.translate(x,y);c.scale(s,1);
  const pts=[[0,-2],[0,-h*.35],[width*.62,-h*.74],[width*1.72,-h]];
  for(const [w,tint] of [[1.14,tar],[1,bronze],[.82,iron],[.54,'#2a2120'],[.31,'#60483b'],[.11,dust]])line(c,pts,tint,width*w);
  for(let i=0;i<3;i++) {
    const a=width*.61,b=-11-i*12;
    bevel(c,-a,b,a*2,8,2,iron,tar);
    rect(c,-a+3,b+1,a*2-6,1,bronze);
  }
  paintLight(c,width*.6-5,-h*.76,9,4,gold);
  c.restore();
}
function starField(c,w,h) {
  const next=rand(732);
  rect(c,-w,-h,2*w,h*2,fade(c,0,-h,0,2*h,'#06070f','#231c40','#12172a'));
  glow(c,-35,-5,h*1.32,'#802c868e');
  glow(c,53,0,h*1.68,'#124ec4a4');
  for(let i=0;i<280;i++) {
    const x=(next()-.5)*2*w,y=(next()-.5)*2*h;
    rect(c,x,y,1+next()*4,i%9===0?2:1,i%3?white:'#909dff');
    if(i%18===0)rect(c,x,y,12,1,cyan);
  }
  // An edge-on spiral over the old hull.
  c.save();c.translate(-26,0);c.rotate(-.27);c.scale(1,.38);
  glow(c,0,0,101,'#ffd7fa9a');
  for(let j=0;j<1200;j++) {
    const r=next()*97,a=j%2*Math.PI+r*.051+next()*.85;
    const x=Math.cos(a)*r+next()*6,y=Math.sin(a)*r;
    rect(c,x,y,2,3,j%3?'#f8e9ffad':'#86f4ffaf');
  }
  disk(c,0,0,14,'#fffadaec');
  c.restore();
}
function airWheel(c,x,y,r,t) {
  c.save();c.translate(x,y);c.rotate(t);
  disk(c,0,0,r,tar,bronze,3);
  for(let j=0;j<7;j++) {
    poly(c,[[0,0],[-r*.34,-r*.78],[r*.09,-r*.91],[r*.25,-r*.47]],iron,dust,1);
    c.rotate(tau/7);
  }
  disk(c,0,0,r*.28,bronze,ink);
  c.restore();
}
function windowHull(c) {
  const window=[[-139,-48],[-127,-128],[-78,-161],[78,-161],[127,-128],[139,-48],[108,-32],[-108,-32]];
  c.save();trace(c,window);c.closePath();c.clip();c.translate(0,-95);
  starField(c,150,79);
  c.restore();
  poly(c,window,null,tar,12);poly(c,window,null,bronze,5);
  mirrored(c,()=>{
    rib(c,151,-4,150,-1,28);
    rib(c,111,-6,121,-1,16);
    const seam=[[65,-37],[66,-95],[47,-162]];
    line(c,seam,tar,11);line(c,seam,bronze,5);line(c,seam,dust,1);
    line(c,[[80,-160],[41,-178],[0,-178]],tar,14);
    line(c,[[80,-160],[41,-178],[0,-178]],iron,8);
    paintLight(c,84,-147,15,4,gold);
    poly(c,[[95,-114],[72,-134],[104,-80],[119,-56]],'#efeaed49');
  });
  bevel(c,-149,-47,298,45,11,iron,tar,4);
  for(let x=-131;x<=123;x+=21) {
    bevel(c,x,-38,15,27,3,tar);
    rect(c,x+4,-34,6,13,'#6b5143');rect(c,x+5,-20,4,5,gold);
  }
  bevel(c,-39,-53,78,43,9,tar,bronze);
}
function dormant(c) {
  c.save();c.translate(0,-95);
  disk(c,0,0,84,iron,tar,7);
  disk(c,0,0,69,tar,bronze,3);
  for(let j=0;j<31;j++) {
    rect(c,-6,-82,12,11,j%2?'#857463':'#624736');rect(c,-4,-81,7,2,dust);
    rect(c,-3,-68,6,6,j%4?iron:gold);c.rotate(tau/31);
  }
  for(let i=0;i<7;i++) {
    line(c,[[-8,-81],[0,-68],[9,-81]],tar,6);
    line(c,[[-6,-82],[0,-72],[7,-82]],dust,2);
    c.rotate(tau/7);
  }
  for(let i=0;i<11;i++) {
    arc(c,0,0,14+i*4,14+i*4,i*.4,2+i*.4,i%2?grape:iron,2);
  }
  c.restore();
  for(const s of [-1,1])rib(c,s*99,-3,104,-s,18);
  bevel(c,-93,-24,186,22,6,iron,tar);
  row(c,-83,-17,166,dust);
}
function ancientSprite(c,b) {
  const {w,id}=b;
  if(id==='porthole')windowHull(c);
  else if(id==='relic')dormant(c);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      rib(c,s*42,-2,87,-s,15);
      paintLight(c,s*42-4,-33,8,6,b.opened?cyan:orange);
    }
    if(!b.opened) {
      bevel(c,-36,-74,72,70,12,iron,tar,4);
      for(const x of [-23,-8,8,23])line(c,[[x,-65],[x*.53,-41],[x,-12]],bronze,6);
      disk(c,0,-39,12,tar,dust);rect(c,-7,-41,14,4,orange);
    }
  } else if(id==='air'||id==='vents'||id==='wing') {
    const h=id==='wing'?71:133;
    const n=Math.floor(w/34),d=w/n;
    for(let j=0;j<n;j++) {
      const x=(j-(n-1)/2)*d;
      const pipe=fade(c,x-15,0,30,0,tar,bronze,dust,iron,tar);
      bevel(c,x-16,-h,32,h-11,6,pipe,tar);
      for(const y of [8-h,-34])bevel(c,x-17,y,34,10,3,iron,tar);
    }
    const r=id==='air'?27:20;
    bevel(c,-w*.46,-52,w*.92,49,6,tar);
    for(let i=0;i<3;i++)airWheel(c,(i-1)*w*.29,-32,r,i*.4);
    if(id==='air')for(const s of [-1,1])rib(c,s*w*.42,-8,122,-s,16);
  } else if(id==='archives'||id==='dais') {
    bevel(c,-w*.46,-126,w*.92,121,13,iron,tar);
    bevel(c,-w*.35,-112,w*.7,91,9,tar,bronze);
    for(let j=0;j<9;j++) {
      const y=-101+j*9;
      rect(c,-21,y,4,4,j%3?dust:cyan);rect(c,-13,y,31+8*Math.sin(j),2,dust);
    }
    for(const s of [-1,1])rib(c,w*s*.43,0,67,-s,12);
  } else {
    const h=id==='spill'?111:83;
    const n=Math.max(Math.floor(w/44),1);
    for(let j=0;j<n;j++)rib(c,(j-(n-1)/2)*w/n,-5,h,j<n/2?1:-1,22);
    airWheel(c,0,-39,Math.min(w*.36,28),.23);
  }
}
function ancientAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<112;i++) {
      const x=(i*173+t*11)%room.worldW,y=(i*127+t*6)%room.worldH;
      rect(c,x,y,1+i%3,2,i%3?'#c2986666':'#fff4bfaa');
    }
    for(const [x,y] of [[1300,385],[927,902],[470,326]])glow(c,x,y,87+21*Math.sin(t+x),'#edb67035');
  });
}

// NHL2987. Two identical plugs send soup orders to the helm. The coloured
// patch leads cross at the intercom, then split towards the kitchen and
// the bridge, well below the crew and all interactive objects.
const plum='#32192a',wax='#ffedaf',soup='#ff9b27',aqua='#419d94';
const maroon='#99483b',mustard='#d6963e',slab='#94715e',creamRed='#ed4b31';
function riveted(c,x,y,w,h,tint) {
  bevel(c,x,y,w,h,7,tint,plum,3);
  rect(c,x+6,y+5,w-13,2,'#fff9c482');
  for(const u of [x+9,x+w-12])for(const v of [y+8,y+h-11]) {
    disk(c,u,v,3,plum);rect(c,u-1,v-1,3,1,gold);
  }
}
function patchCable(c,pts,color) {
  c.lineJoin='round';
  line(c,pts,plum,12);line(c,pts,color,7);line(c,pts,'#ffe2b07f',2);
  for(const [x,y] of [pts[0],pts.at(-1)]) {
    disk(c,x,y,12,plum,'#714936',3);
    disk(c,x,y,7,color,wax);rect(c,x-4,y,8,2,ink);
  }
}
function galleyFloor(c,room,layout) {
  const next=rand(682);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,plum);
    for(let i=0;i<27;i++)for(let j=0;j<20;j++) {
      const x=i*122-51,y=j*98-56;
      riveted(c,x,y,121,96,next()>.3?'#614551':'#6d575c');
      if(next()>.69) {
        const patch=[[x+21,y+25],[x+99,y+15],[x+94,y+61],[x+39,y+72]];
        poly(c,patch,'#786061',plum,2);
        for(const [u,v] of patch)disk(c,u,v,3,gold,plum,1);
        for(let k=0;k<4;k++)line(c,[[x+48+k*9,y+33],[x+51+k*9,y+53]],plum,5);
      }
    }
    for(const x of [393,609,968,1538,2060,2660]) {
      const pts=[[x,-FOOT],[x,502],[x-76,578],[x-76,779],[x+81,936],[x+81,room.worldH]];
      pipes(c,pts,23,'#9b6150',maroon,'#d58a70');
      line(c,[[x-7,486],[x-42,526]],plum,4);
    }
    roads(c,layout,[[plum,20],['#bc6545',13],['#422535',6],['#c98e56',0],['#ae7c58',-10]],(l,r,id)=>{
      for(let x=28;x<l-33;x+=58) {
        line(c,[[x,6-r],[x,r-6]],'#664239',2);
        for(const y of [10-r,r-10]) {
          rect(c,x-6,y-2,12,4,plum);rect(c,x-3,y-1,6,2,gold);
        }
        if(id==='queue'||id==='table') {
          rect(c,x-15,-2,10,4,wax);
          line(c,[[x+6,-9],[x+16,0],[x+6,9]],wax,5);
        }
      }
    });
    for(const [x,y,r] of [[820,720,119],[190,602,47],[1200,812,56],[1640,559,45]]) {
      c.save();c.translate(x,y);c.scale(1,.62);
      disk(c,0,0,r,plum,plum);
      disk(c,0,0,r*.93,mustard,wax,2);
      disk(c,0,0,r*.81,maroon,plum,5);
      for(let i=0;i<14;i++) {
        rect(c,-3,r*.84,6,8,plum);
        c.rotate(tau/14);
      }
      disk(c,0,0,r*.58,'#b06945',plum,3);
      for(let j=0;j<4;j++) {
        poly(c,[[0,-r*.64],[r*.14,0],[0,r*.12],[-r*.14,0]],j?gold:creamRed,plum,2);
        c.rotate(tau/4);
      }
      c.restore();
    }
    flecks(c,room,17600,['#ffe0a932','#41172658']);
    patchCable(c,[[980,790],[934,745],[920,668],[960,620],[973,578],[950,541],[964,434],[990,335]],'#73ddcb');
    patchCable(c,[[998,790],[978,758],[902,787],[820,799],[736,771],[669,804],[575,798],[515,775]],'#ffc047');
    for(let i=0;i<10;i++) {
      const x=691+i*13,y=550+next()*29;
      ellipse(c,x,y,6+next()*9,5,'#c24f2879');
    }
  });
}
function soupBowl(c,x,y,r) {
  c.save();c.translate(x,y);
  ellipse(c,0,6,r*.73,r*.23,plum);
  bevel(c,-r*.43,-4,r*.86,9,3,wax,plum,2);
  c.beginPath();c.ellipse(0,-r*.71,r,r*.75,0,0,Math.PI);c.closePath();
  fill(c,wax,plum,3);
  arc(c,0,-r*.7,r*.97,r*.55,.36,2.77,creamRed,3);
  ellipse(c,0,-r*.71,r,r*.32,soup,plum,2);
  ellipse(c,1,-r*.69,r*.79,r*.15,'#cb5628');
  for(let i=-1;i<=1;i++) {
    rect(c,r*.42*i-2,-r*.78,5,4,i?mint:gold);
  }
  line(c,[[r*.52,-r*.82],[r*.97,-r*1.49]],plum,6);
  line(c,[[r*.52,-r*.83],[r*.97,-r*1.5]],sky,3);c.restore();
}
function menu(c) {
  // A crooked placard obscures half the red safety beacon.
  riveted(c,-121,-162,242,157,maroon);
  bevel(c,-110,-149,220,122,10,plum,ink,3);
  for(const s of [-1,1]) {
    const x=s*104;
    riveted(c,x-11,-149,22,125,aqua);
    paintLight(c,x-9,-159,18,8,red);
  }
  for(let i=0;i<8;i++) {
    const x=i*24-96;
    poly(c,[[x+6,-153],[x+24,-153],[x+24,-123],[x-1,-123]],i%2?creamRed:wax,plum,2);
    ellipse(c,x+11,-122,12,7,i%2?creamRed:wax,plum,2);
  }
  c.save();c.translate(-12,-134);c.rotate(-.07);
  riveted(c,-73,-39,146,69,wax);
  bevel(c,-58,-31,116,52,5,aqua,plum,2);
  soupBowl(c,-29,10,23);soupBowl(c,22,10,23);
  rect(c,-65,-29,6,21,'#ba9b69');rect(c,60,-4,6,23,'#ba9b69');
  c.restore();
  bevel(c,-130,-51,260,41,9,mustard,plum,4);
  rect(c,-118,-46,236,4,wax);
  riveted(c,-99,-39,198,33,maroon);
  for(let k=-3;k<=3;k++) {
    const tint=k%2?gold:mint;paintLight(c,k*22-5,-25,10,5,tint);
  }
  soupBowl(c,-46,-50,26);soupBowl(c,30,-49,27);
  for(const x of [82,94]) {
    bevel(c,x,-86,10,36,3,x===82?red:gold,plum);rect(c,x+2,-91,6,7,wax);
  }
}
function dial(c,x,y,r,turn) {
  disk(c,x,y,r+3,plum);
  disk(c,x,y,r,wax,plum,2);
  arc(c,x,y,r-4,r-4,2.9,5.25,aqua,3);
  arc(c,x,y,r-4,r-4,5.25,6.65,red,3);
  line(c,[[x,y],[x+(r-4)*Math.cos(turn),y+(r-4)*Math.sin(turn)]],plum,2);
  disk(c,x,y,3,red);
}
function plumbing(c,w) {
  riveted(c,-w*.49,-119,w*.98,113,'#477571');
  for(let j=0;j<3;j++) {
    const x=-w*.33+j*w*.32;
    const tube=[[x,-9],[x,-85],[x+19,-103],[x+19,-139+j*7],[x+41,-139+j*7],[x+41,-72]];
    pipes(c,tube,16,j===0?red:mustard,maroon,gold);
    for(const y of [-81,-34])bevel(c,x-13,y,26,10,3,'#999a81',plum);
    if(j===0) {
      disk(c,x,-66,17,red,plum,3);
      for(let a=0;a<3;a++)line(c,[[x,-66],[x+15*Math.cos(a*tau/3),-66+15*Math.sin(a*tau/3)]],plum,3);
      disk(c,x,-66,5,gold,plum);
    } else dial(c,x+6,-105+j*15,14,j+3.8);
  }
  trim(c,-w*.39,-19,w*.78,11,soup);
}
function hotWater(c,w) {
  const r=w*.39;
  const shade=fade(c,-r,0,r*2,0,maroon,mustard,wax,mustard,maroon);
  basin(c,0,-17,r,15,85,shade,slab,plum);
  for(const y of [-87,-39])arc(c,0,y,r,12,0,Math.PI,plum,6);
  for(const s of [-1,1]) {
    const x=s*r;
    bevel(c,x-9,-81,18,59,5,aqua,plum);
    rect(c,x-6,-75,5,24,wax);
  }
  dial(c,0,-64,Math.min(w*.17,23),6);
  pipes(c,[[0,-103],[0,-132],[w*.31,-132]],12,maroon,'#6a3633',mustard);
  bevel(c,w*.27,-145,12,26,3,aqua,plum);
}
function counter(c,w,id) {
  const n=Math.max(Math.floor(w/48),1),d=w/n;
  for(let i=0;i<n;i++) {
    const x=i*d-w*.5,h=id==='locker'?142:92;
    riveted(c,x,-h,d,h-4,i%2?aqua:mustard);
    slats(c,x+6,10-h,d-12,31,maroon);
    rect(c,x+d-13,-45,6,24,plum);
    rect(c,x+d-12,-44,2,17,wax);
    rect(c,x+8,49-h,d*.4,11,wax);
    for(let j=0;j<3;j++)rect(c,x+11,51-h+j*3,11-j,2,plum);
    if(id==='locker'&&i===1) {
      c.save();c.translate(x+d/2,-64);c.rotate(.19);
      rect(c,-15,-13,30,30,wax);
      line(c,[[-8,-5],[6,9]],red,4);line(c,[[8,-5],[-6,9]],red,4);c.restore();
    }
  }
}
function galleySprite(c,b) {
  const {w,id}=b;
  if(id==='mess')menu(c);
  else if(id==='plumbing'||id==='pipe'||id==='duct')plumbing(c,w);
  else if(id==='boiler'||id==='tank'||id==='gas')hotWater(c,w);
  else if(id==='locker'||id==='cargo')counter(c,w,id);
  else if(id==='cup'||id==='can') {
    riveted(c,-w*.5,-49,w,45,maroon);
    trim(c,-w*.42,-19,w*.84,10,gold);
    for(const x of [-w*.23,w*.23])soupBowl(c,x,-46,w*.17);
  } else if(id==='console'||id==='bell') {
    riveted(c,-w*.49,-107,w*.98,104,mustard);
    if(id==='bell')dial(c,0,-74,22,5.85);
    else {
      bevel(c,-w*.38,-96,w*.76,51,7,plum);
      soupBowl(c,0,-52,19);
    }
    for(const x of [-17,0,17])paintLight(c,x-6,-27,11,8,x?mint:red);
  } else if(id==='pass') {
    for(const x of [-37,37]) {
      riveted(c,x-9,-78,18,74,aqua);paintLight(c,x-6,-86,12,8,b.opened?mint:red);
    }
    if(!b.opened) {
      c.save();c.rotate(.08);
      riveted(c,-32,-61,64,43,maroon);
      trim(c,-27,-51,54,18,gold);c.restore();
    }
  }
}
function galleyAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(const [x,y] of [[497,386],[306,610],[1436,417],[1527,645]]) {
      for(let j=0;j<5;j++) {
        const f=(t*.3+.2*j)%1;
        glow(c,x+f*62,y-f*97,16+f*46,'#fff5b85f');
      }
    }
    for(const [x,y] of [[980,790],[998,790],[990,335],[515,775]])glow(c,x,y,24+8*Math.sin(t*5+x),'#fff09cad');
  });
}

// Bebop hangar. The mooring cradle is repurposed fishing equipment.
// Indigo steel, orange lifting gear and a lacquer-red service tug sit
// opposite a listening booth with a bright dial and an old record player.
const pitch='#121322',denim='#273049',blues='#314059',ochre='#e69042';
const lacquer='#bd3428',chilli='#ff7343',bark='#75322b',ice='#4ff2eb',pink='#ff78a2';
function jazzFloor(c,room,layout) {
  const next=rand(8273);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,pitch);
    for(let i=0;i<30;i++)for(let j=0;j<20;j++) {
      const x=i*117-16,y=j*93-41;
      rect(c,x,y,115,91,next()>.61?'#202337':'#242841');
      rect(c,x+3,y+3,108,2,'#37405c');
      for(const u of [x+6,x+106])for(const v of [y+8,y+79])rect(c,u,v,3,3,'#12152a');
      if(next()>.7) {
        bevel(c,x+13,y+15,91,63,7,pitch);
        for(let u=0;u<8;u++) {
          const ax=x+21+u*10;
          rect(c,ax,y+22,6,49,'#343c50');rect(c,ax,y+22,1,39,'#515666');
        }
      }
    }
    for(const x of [342,783,1274,1668,2222,2656]) {
      for(const dx of [-16,16]) {
        rect(c,x+dx-10,0,20,room.worldH,pitch);rect(c,x+dx-6,0,11,room.worldH,'#5d4552');
        rect(c,x+dx-3,0,3,room.worldH,'#ab6753');
      }
      for(let y=21;y<room.worldH;y+=35)rect(c,x-24,y,48,9,'#171725');
    }
    roads(c,layout,[[pitch,19],['#675260',14],['#b5744b',9],[pitch,4],[blues,-4],['#414c5a',-13]],(l,r,id)=>{
      for(let x=28;x<l-25;x+=43) {
        rect(c,x,6-r,2,r*2-12,denim);
        for(const y of [10-r,r-10]) {
          rect(c,x-6,y-2,14,5,pitch);
          rect(c,x-4,y-1,10,3,id==='blues'?ice:'#db9166');
        }
        if(['swing','bay','old','line'].includes(id)) {
          rect(c,x-15,-2,18,4,'#c7a672');
          rect(c,x-7,-3,3,6,'#7b7264');
        }
      }
    });
    for(const [x,y,r] of [[807,738,165],[270,740,52],[1535,813,71],[1017,537,49],[960,212,53]]) {
      c.save();c.translate(x,y);c.scale(1,.52);
      disk(c,0,0,r,denim,pitch,8);disk(c,0,0,r*.91,blues,ochre,6);
      for(let j=0;j<5;j++)disk(c,0,0,r*(.38+j*.1),null,j%2?'#627387':pitch,2);
      disk(c,0,0,r*.31,bark,pitch,3);
      disk(c,0,0,r*.18,pitch,ochre,3);
      for(let j=0;j<8;j++){
        rect(c,-r*.04,r*.69,r*.08,r*.17,ochre);
        c.rotate(tau/8);
      }
      c.restore();
    }
    for(const x of [709,899]) {
      rect(c,x,519,14,122,pitch);
      for(let y=522;y<636;y+=13)rect(c,x+1,y,13,6,ochre);
    }
    for(const [x,y,tint] of [[454,527,'#d4417785'],[807,562,'#bc472257'],[1491,573,'#18bcdd70']])glow(c,x,y,182,tint);
    for(let j=0;j<114;j++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      ellipse(c,x,y,12+next()*58,6+next()*14,'#110f2048');
      rect(c,x-21,y+8,31,2,'#bb72392b');
    }
    flecks(c,room,16700,['#eed9cd21','#10091e42']);
  });
}
function blueWindow(c,x,y,w,h,tint) {
  bevel(c,x,y,w,h,7,fade(c,x,y,w,h,tint,blues,pitch),pitch,4);
  for(let i=x+21;i<x+w-10;i+=19) {
    rect(c,i,y+2,3,h-6,pitch);rect(c,i+4,y+h-9,7,3,tint);
  }
  for(let i=x+6;i<x+w-24;i+=34)line(c,[[i,y+h-6],[i+19,y+6]],'#fff9cd4d',4);
}
function wharfTug(c) {
  // Blunt-nosed salvage boat on toothed rails. A dorsal lifting yoke and
  // paired searchlights leave both ends clear for work on the cradle.
  for(const s of [-1,1]) {
    const x=s*104;
    bevel(c,x-23,-66,46,61,5,blues,pitch,4);
    poly(c,[[x-6,-63],[x+10,-63],[x+28,-13],[x+12,-13]],ochre,pitch);
  }
  bevel(c,-156,-26,312,21,6,denim,pitch,3);
  trim(c,-143,-20,286,9,ochre);
  const top=[[-135,-95],[-109,-125],[-21,-129],[4,-156],[59,-152],[91,-123],[126,-111],[148,-80],[137,-46],[32,-31],[-129,-43]];
  poly(c,top,fade(c,0,-153,0,108,chilli,lacquer,bark),pitch,5);
  poly(c,[[-21,-129],[4,-156],[66,-154],[91,-121],[66,-113],[-14,-114]],pitch);
  poly(c,[[-11,-127],[9,-149],[36,-148],[42,-121],[-9,-121]],'#4aa5bb',sky);
  poly(c,[[42,-148],[62,-148],[85,-124],[51,-120]],'#285881',sky);
  line(c,[[7,-132],[22,-144]],white,3);
  poly(c,[[-136,-85],[-37,-86],[66,-95],[144,-85],[144,-76],[58,-80],[-41,-67],[-136,-69]],'#fbe5c2',pitch,2);
  for(let i=0;i<3;i++) {
    const x=-150+i*5,y=-51-i*29;
    bevel(c,x,y-23,74,26,6,blues,pitch,3);
    bevel(c,x-5,y-20,31,23,4,'#533840',pitch);
    paintLight(c,x-2,y-14,13,10,orange);
    for(let j=0;j<4;j++)rect(c,x+30+j*8,y-18,5,13,'#6d7482');
  }
  for(const x of [59,107]) {
    disk(c,x,-62,21,pitch,bark,3);
    disk(c,x,-62,14,'#597b87',blues,2);
    disk(c,x,-62,9,gold);disk(c,x-2,-65,4,white);
  }
  bevel(c,-45,-113,75,43,9,lacquer,pitch,3);
  slats(c,-38,-106,61,29,bark);
  row(c,-58,-58,88,'#ed9a76');
  line(c,[[-105,-116],[-85,-152],[-31,-152],[-20,-123]],pitch,12);
  line(c,[[-105,-116],[-85,-152],[-31,-152],[-20,-123]],ochre,6);
  rect(c,-63,-178,6,25,pitch);paintLight(c,-66,-182,11,6,pink);
  line(c,[[93,-119],[136,-138],[138,-107]],pitch,5);
  paintLight(c,125,-113,20,5,cyan);
  glow(c,-143,-78,33,'#f5783169');
}
function record(c,x,y,r,t) {
  c.save();c.translate(x,y);c.rotate(-t);
  disk(c,0,0,r,pitch,ochre,2);
  for(let i=4;i<r-2;i+=5)disk(c,0,0,i,null,'#524557',1);
  for(let j=0;j<3;j++) {
    arc(c,0,0,r*.81,r*.81,.38,.76,grey,5);c.rotate(tau/3);
  }
  disk(c,0,0,r*.39,lacquer);disk(c,0,0,r*.1,gold);rect(c,4,-3,3,4,wax);
  c.restore();
}
function musicBooth(c,w) {
  const body=fade(c,-w*.5,0,w,0,bark,lacquer,bark);
  bevel(c,-w*.46,-105,w*.92,101,12,body,pitch,4);
  for(let j=-1;j<=1;j++) {
    const x=j*59;
    slats(c,x-23,-73,46,52,denim);
    paintLight(c,x-18,-16,36,5,j?ice:pink);
  }
  arc(c,0,-91,78,79,Math.PI,tau,pitch,15);
  arc(c,0,-91,78,79,Math.PI,tau,pink,6);
  arc(c,0,-89,66,69,Math.PI,tau,ice,3);
  for(const s of [-1,1]) {
    const x=s*82;
    rect(c,x-3,-97,6,74,pink);rect(c,x-1,-91,2,61,white);
    rect(c,x*.84-2,-88,5,60,ice);
    for(let i=0;i<5;i++)rect(c,x*.62-5,-96-i*6,10,3,i%2?gold:pink);
    glow(c,x,-85,42,'#ed416944');
  }
  disk(c,0,-107,48,denim,pitch,4);
  bevel(c,-74,-61,148,19,4,pitch);
  for(let j=0;j<19;j++) {
    const x=-67+j*7;
    rect(c,x,-58,6,13,wax);if(j%3)rect(c,x+4,-58,4,7,pitch);
  }
}
function crane(c,w,id) {
  const h=id==='winch'?167:103;
  const col=w*.23;
  for(const s of [-1,1]) {
    const x=s*col;
    bevel(c,x-10,-h,20,h-6,4,ochre,pitch,3);
    rect(c,x-4,9-h,7,h-25,bark);
    row(c,x-8,20-h,17,wax);
  }
  for(let j=0;j<3;j++) {
    const y=30-h+j*(h-62)*.33;
    line(c,[[-col,y],[col,y+21]],pitch,8);line(c,[[-col,y],[col,y+21]],ochre,4);
  }
  bevel(c,-w*.48,-h,w*.96,23,5,bark,pitch);
  trim(c,-w*.42,7-h,w*.84,9,ochre);
  bevel(c,-w*.47,-33,w*.94,28,5,blues,pitch,3);
  if(id==='winch') {
    for(let j=0;j<2;j++) {
      const x=69+j*14;
      rect(c,x-2,-145,4,73,pitch);
      for(let i=0;i<7;i++)rect(c,x-2,-135+i*9,3,4,steel);
    }
    arc(c,75,-68,12,12,0,Math.PI*1.6,pitch,8);
    arc(c,75,-68,12,12,0,Math.PI*1.6,ochre,4);
    bevel(c,-91,-93,112,68,9,denim,pitch,4);
    blueWindow(c,-84,-86,71,33,gold);
    paintLight(c,-79,-39,19,5,red);
  }
}
function spare(c,w,id) {
  const n=Math.max(Math.floor(w/54),1);
  const d=w/n;
  for(let i=0;i<n;i++) {
    const x=(i-(n-1)/2)*d;
    if(id==='drums'||id==='wire') {
      const r=d*.43;
      basin(c,x,-15,r,11,53,i%2?bark:blues,slab,pitch);
      for(const y of [-27,-51])arc(c,x,y,r,8,0,Math.PI,ochre,4);
      ellipse(c,x-6,-68,6,4,pitch);
    } else {
      bevel(c,x-d*.46,-69,d*.92,66,4,i%2?denim:bark,pitch,3);
      for(let j=0;j<3;j++)rect(c,x-17+j*12,-61,9,46,i%2?'#495b67':'#a85035');
      rect(c,x-16,-33,22,12,wax);rect(c,x-11,-29,12,3,denim);
      row(c,x-d*.4,-12,d*.83,zinc);
    }
  }
}
function jazzSprite(c,b) {
  const {w,id}=b;
  if(id==='tug')wharfTug(c);
  else if(id==='music')musicBooth(c,w);
  else if(id==='winch'||id==='fork')crane(c,w,id);
  else if(id==='bar') {
    bevel(c,-91,-125,182,119,10,bark,pitch,4);
    blueWindow(c,-72,-102,144,72,ice);
    for(let i=-5;i<=5;i++) {
      const x=i*12;
      rect(c,x-3,-43,7,14,i%3?teal:ochre);
      rect(c,x-1,-49,3,8,i%3?teal:ochre);
    }
    bevel(c,-99,-126,198,23,6,denim);
    paintLight(c,-85,-120,170,7,pink);
    rect(c,-89,-29,178,4,ice);glow(c,0,-126,85,'#ff497759');
  } else if(id==='pass') {
    for(const s of [-1,1]) {
      bevel(c,s*32-7,-84,14,82,3,denim);
      paintLight(c,s*32-4,-80,9,7,b.opened?ice:orange);
    }
    if(!b.opened) {
      bevel(c,-26,-69,52,64,5,bark);
      slats(c,-22,-62,44,32,denim);trim(c,-21,-21,42,10,ochre);
    }
  } else if(id==='lamp'||id==='rivet') {
    bevel(c,-w*.36,-36,w*.72,33,5,blues);
    rect(c,-9,-126,18,97,pitch);rect(c,-6,-120,6,87,ochre);
    bevel(c,-w*.48,-139,w*.96,44,8,blues);
    for(const x of [-24,0,24]) {
      disk(c,x,-117,11,id==='rivet'?ice:gold,pitch,3);
      glow(c,x,-117,28,id==='rivet'?'#3ae7ffd4':'#ffd775aa');
    }
  } else if(id==='fan') {
    bevel(c,-w*.5,-94,w,91,10,denim);
    for(const x of [-38,38])airWheel(c,x,-50,35,.26);
    trim(c,-55,-16,110,8,ochre);
  } else spare(c,w,id);
}
function jazzAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<87;i++) {
      const x=(i*87+19*t)%room.worldW,y=i*173%room.worldH;
      rect(c,x,y,2,2,i%4?'#fbd99ca2':'#c6543675');
    }
    for(let j=0;j<15;j++) {
      const h=7+6*Math.cos(t*2+j*.76);
      rect(c,384+j*10,554-h,6,h,j%3?ice:pink);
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
    const mid=Math.ceil(b.w/2)+65,base=256;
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
    if(b.id==='iris') {
      glow(ctx,0,-99,32+9*Math.sin(t*1.41),'#94eeff9c');
      for(let j=0;j<3;j++) {
        const a=t*.7+j*2;
        arc(ctx,0,-99,25+8*j,24+8*j,a,a+2,'#b3fcff94',2);
      }
    } else if(b.id==='spire') {
      const angle=t*.72;
      arc(ctx,0,-109,53,53,angle,angle+2,white,3);
      glow(ctx,0,-109,43+9*Math.sin(t),'#8affffd9');
    } else if(b.id==='rescue')glow(ctx,0,-151,41+10*Math.sin(t*2),'#fff334ad');
    else if(b.id==='porthole') {
      for(let j=0;j<7;j++)rect(ctx,((j*47+t*31)%81)-48,-144+j*14,11,1,'#eee4ff9d');
      airWheel(ctx,0,-32,23,t*1.4);
    } else if(b.id==='mess') {
      glow(ctx,104,-155,28+9*Math.sin(t*5),'#ff3e258d');
      for(const x of [-43,28])for(let i=0;i<2;i++) {
        const f=(t*.61+i*.5)%1;
        glow(ctx,x+5*Math.sin(t+i),-76-f*31,9+10*f,'#fff6b8bf');
      }
    } else if(b.id==='music')record(ctx,0,-107,39,t*1.5);
    ctx.restore();
  };
}
export default {
  Stargate:{
    plan:earth,ground:earthFloor,prop:painter(earthSprite),air:earthAir,
    brief:'Dans le bunker du SGC, aligner la large rampe de retour et son plan d’eau vertical. À gauche, la salle vitrée surveille la mécanique de l’iris. À droite, ménager un dégagement pour la sonde. La coursive des équipes suit des angles droits, la galerie de secours longe le mur ouest pour contourner le sas. Isoler les dalles en béton, les caniveaux techniques, le caillebotis de la rampe et les reflets bleus.',
    sprites:{
      iris:'Anneau de retour. Épaisses plaques d’acier usinées en secteurs, huit verrous à témoins corail et traverse rayée entre deux jambes blindées. Remplir le disque intérieur de rides turquoise sur un fond bleu profond.',
      booth:'Galerie de contrôle. Large poste de surveillance gris acier, cinq vitrages bleutés en bandeau, trois terminaux noirs aux lignes vertes devant la grille basse et double feu de veille.',
      probe:'Sonde de reconnaissance. Châssis olive sur trois grandes roues à moyeu gris, phares rectangulaires et caméra à lentille cyan sur un coude articulé. Fin fouet radio à droite.',
      clock:'Poste du calendrier. Pendule ronde à cadran ivoire devant un étroit guichet vitré, montants de béton armé, ouïes superposées et barre de néon froide.',
      truss:'Renfort de la voie de fret. Haute poutre creuse à âme bleu nuit et traverses gris clair, trois bagues rivetées et bande de sécurité au pied.',
      radios:'Écoute des équipes. Cabine courte aux baies réfléchissantes, deux flancs ajourés à feu rouge et bouche de ventilation profonde sous la console de façade.',
      lockers:'Vestiaire des équipes. Quatre grands casiers kaki et acier en alternance, six évents en tête de porte, étiquettes miel et poignées métalliques à droite.',
      crates:'Mallettes de retour. Trois caissons bas olive et gris bleu, couvercles à rainures, bande de lumière chaude et petites attaches en saillie sur chaque coffre.',
      cells:'Réserve du générateur. Sept colonnes métalliques cerclées de laiton derrière un long échangeur noir à lames, rehauts bleutés sur le chant des cylindres.',
      beam:'Butée gauche du sas. Pilier court à section en creux, barres de renfort et socle marqué de jaune sur la face tournée vers le passage.',
      pylon:'Butée droite du sas. Colonne étroite de métal sombre à plaques traversantes, bande de peinture jaune et noire en partie basse et chant éclairé à gauche.',
      duct:'Collecteur nord. Trois tubes courts en métal galvanisé, deux brides par tube et grille transversale reculée sous les capuchons.',
      vent:'Ventilation de la traverse. Rangée de quatre conduites gris froid surmontées de petites bagues, ouverture noire à lamelles sur toute la façade.',
      pass:'Porte de confinement. Fermée, volet gris à grille d’acier et bas de porte rayé entre deux piliers rouges. Ouverte, remonter tout le volet et allumer les veilleuses vertes.'
    }
  },
  'Stargate Atlantis':{
    plan:pegasus,ground:seaFloor,prop:painter(seaSprite),air:seaAir,
    brief:'Sous le bouclier, faire rayonner les ponts autour de la rosace de cuivre. Les escaliers montent vers une Porte turquoise, flanquée de vitraux élancés. La terrasse de Pégase relie les aiguilles du nord et la promenade du couchant longe les jardins clairs. Une seconde passerelle dessert le quai avant le sas de marée. Séparer la houle, les verrières du plancher, les ponts sertis de laiton et les reflets du bouclier.',
    sprites:{
      spire:'Porte des marées. Disque opalin serti de douze pierres dorées et bleues, quatre aiguilles latérales blanc nacré et panneaux de verre plombé. Centrer l’escalier turquoise entre les ailes.',
      prism:'Prisme du couchant. Cinq lancettes de verre bleu et miel de hauteurs décroissantes, grand losange cyan en saillie et ellipse de lumière oblique devant le chœur.',
      gallery:'Baies du levant. Sept lancettes d’azur à pointe claire et fuseaux ambrés, fines montures bleu marine sur un balcon lenticulaire de cuivre poli.',
      shield:'Mât du bouclier. Deux aiguilles latérales courtes entourent une haute pointe de nacre aux nervures de bronze. Tracer un anneau lumineux horizontal autour du fût central.',
      antenna:'Vigie de Pégase. Trio compact de pointes couronnées de petits capteurs turquoise, flancs tournés vers le large en cuivre oxydé, soubassement de verre ovale.',
      docks:'Débarcadère des vitraux. Groupe de trois étroites verrières à losanges, bordure de métal chaud, lanternes basses incrustées dans le rebord de la plateforme.',
      pool:'Jardin lagunaire. Trois touffes de feuilles en pointes émeraude coiffées de petits bourgeons crème et ambre, vasque ovale à fond bleu sur assise de cuivre.',
      tree:'Jardinière des marches. Une seule gerbe compacte de verdure aux extrémités fleuries, double rebord nacré et paroi de bronze brillant en contrebas.',
      fountain:'Source suspendue. Trois jets turquoise tombent d’une coupe de verre entre les bouquets à fleurs jaunes. Garder la margelle elliptique basse et très allongée.',
      beacon:'Balise de la jetée sud. Haute pointe centrale à tranche blanche, deux lames latérales en cuivre et base bleu lagon soulignée d’un trait de nacre.',
      shell:'Appui intérieur de l’écluse. Trois petites flèches d’ivoire et de bronze se rejoignent sur une console en coquille ajourée de points de lumière.',
      fin:'Appui extérieur de l’écluse. Affiner les trois aiguilles dressées sur une minuscule coupe turquoise, en conservant une strie de cuivre sur chaque lame.',
      pass:'Écluse des reflets. Fermée, écran de trois vitraux dont la lancette médiane dépasse les côtés. Ouverte, abaisser les vitraux entre les deux tiges de nacre éclairées de bleu.'
    }
  },
  'Stargate Infinity':{
    plan:cadets,ground:cadetFloor,prop:painter(cadetSprite),air:cadetAir,
    brief:'À la sortie de l’arche d’évacuation, suivre les flèches orange en passant entre le simulateur et le triage. La trace jaune conduit à l’étoile des gradins, à gauche. Un second couloir bifurque avant le contrôle des cadets à droite. Donner à la halle les aplats d’une série animée. Séparer les dalles cyan, le balisage régulier, les dessins de craie à contresens et les rangées de sièges.',
    sprites:{
      rescue:'Arche d’évacuation. Deux battants bleu vif à larges hublots turquoise, montants protecteurs orange, traverse blanche et grande étoile jaune dans un médaillon au sommet.',
      trainer:'Simulateur des cadets. Trois capsules vitrées côte à côte, la cabine centrale plus haute et encadrée de jaune. Fixer un insigne étoilé au bas de chaque verrière.',
      triage:'Poste de triage. Trois compartiments bleu ciel ornés d’une croix de santé turquoise, éclairage citron et deux flèches blanches qui pointent vers le disque du fronton orange.',
      badge:'Insigne du couloir. Grande étoile à cinq branches sur disque turquoise à bord bleu nuit, piédestal bleu vert, découpe des ombres en trois aplats.',
      stack:'Rangement des sacs. Trois colonnes de plastique moulé, volets bleu clair de part et d’autre d’une porte orange plus haute, trois fentes parallèles sur les pieds.',
      pod:'Capsule de liaison. Canopée turquoise dans un encadrement orange aux coins biseautés, poignée haute cyan et ligne jaune sous le vitrage.',
      low:'Gradins à l’étoile. Trois niveaux de sièges oranges sur un bâti bleu clair, éclairer le haut de chaque dossier et accrocher l’étoile jaune au coin gauche.',
      high:'Gradins du rassemblement. Trois longues rangées de petits sièges turquoise avec reflets blancs, assises bleues élargies à chaque marche et contours marqués.',
      sign:'Point de ralliement. Médaillon vert d’eau à étoile jaune sur un poteau court, haut bord bleu nuit et trois encoches blanches à la base.',
      aid:'Module de secours. Étroit casier à façade bleu glacier et verre turquoise en retrait, marque blanche en diagonale et voyant citron sous la vitre.',
      wall:'Module de contrôle. Caisson trapu orange à coins obliques, hublot central turquoise, poignées lumineuses et semelle bleu marine.',
      life:'Capsule de survie. Haut abri de verre aux flancs bleu clair, ouverture centrale cyan et long reflet oblique, rampe de seuil jaune très lisible.',
      rack:'Équipement de sortie. Trois hautes gaines aux extrémités biseautées marquées de bleu ciel et d’orange, indicateurs cyan et pieds ventilés plus larges.',
      pass:'Contrôle des cadets. Fermé, panneau orange frappé d’un grand X blanc entre deux potelets de sécurité. Ouvert, retirer le panneau et colorer les deux potelets en vert.'
    }
  },
  'Stargate Universe':{
    plan:destiny,ground:ancientFloor,prop:painter(ancientSprite),air:ancientAir,
    brief:'Plonger la galerie du Destiny dans la pénombre et laisser la baie stellaire éclairer les côtes de bronze. Regrouper les conduites en deux faisceaux depuis les filtres à droite, l’un vers la Porte éteinte à bâbord, l’autre vers le coude du quai sud. Le détour rejoint la baie avant la cloison. Séparer les tôles brunes abrasées, les canalisations, la poussière, la spirale lointaine et les traînées d’étoiles.',
    sprites:{
      porthole:'Baie des étoiles. Vaste verrière trapézoïdale à nervures de bronze, galaxie mauve vue de biais sur fond d’encre et turbine sous la fenêtre. Découper séparément la roue et les étoiles filantes.',
      relic:'Porte en sommeil. Ancien cercle foncé en segments de bronze oxydé, quelques points couleur miel et spirale à peine visible au fond. Deux côtes enserrent la base rivetée.',
      air:'Filtres de secours. Quatre tubes chauds derrière trois roues à ailettes cerclées de cuivre, montants courbes striés encadrant le faisceau et points lumineux en tête.',
      vents:'Bouches de la galerie. Cinq cylindres verticaux à colliers lourds débouchent sur un cadre sombre à trois rotors. Dessiner des reflets dorés étroits sur les conduites.',
      archives:'Registres de quart. Grande tablette de bronze sur deux pieds obliques, lignes ocre irrégulières et rares témoins cyan sur l’écran presque noir.',
      dais:'Pupitre de la baie. Cadre métallique haut biseauté sur une base patinée, neuf lignes de télémétrie couleur miel et petite série de voyants bleus.',
      tube:'Coude de dérivation. Trois segments de côte articulés au-dessus d’une roue de ventilation, patine chaude aux arêtes et petites brides contre les pieds.',
      wing:'Distribution du pont inférieur. Dix conduites courtes forment une longue aile cannelée. Sur le bandeau noir, espacer trois petites roues à lames de bronze.',
      stone:'Contrepoids extérieur. Morceau de côte plié vers la droite, pieds serrés par des anneaux et rotor central de métal terne sur un axe de cuivre.',
      weight:'Contrepoids intérieur. Étroite poutre coudée à trois plaques superposées en pied, petite roue brun doré et feu d’ambre à la cassure supérieure.',
      spill:'Prise d’air de la coursive. Une côte haute à double pli tient un rotor bas, ailettes mates et rebord de cuivre éclairé par la baie sur le côté.',
      lens:'Vanne du pont sud. Volant à sept branches sur un étai court bordé d’ocre, éclairage très discret de la rainure et du collier de serrage.',
      pass:'Cloison manuelle. Fermée, plaque nervurée à verrou rond orange entre deux montants recourbés. Ouverte, écarter la plaque et éclairer les indicateurs des montants en cyan.'
    }
  },
  'Les Aventuriers du Survivaure':{
    plan:galley,ground:galleyFloor,prop:painter(galleySprite),air:galleyAir,
    brief:'Sur le pont du NHL2987, orienter la rose des vents vers le comptoir de cantine. Les deux prises de l’interphone partent vers le chariot et la barre. Concevoir une file sinueuse entre soupapes et placards, avec une desserte à droite qui évite la barrière. Isoler les plaques rapportées, les câbles de commande, les tuyaux et les panaches de vapeur. Accentuer le décalage entre l’alerte et les deux bols prêts à servir.',
    sprites:{
      mess:'Cantine prioritaire. Comptoir riveté avec deux bols fumants et deux flacons sous un store rouge et crème. Fixer de travers une affiche illustrée des deux potages devant le bandeau de sécurité.',
      plumbing:'Plomberie de la passerelle. Trois grands tubes coudés rouge et moutarde sur une plaque turquoise, volant rouge et deux cadrans à aiguille de travers.',
      locker:'Vestiaire des réparateurs. Trois placards jaunes et turquoise à poignées verticales. Suspendre un avertissement en papier froissé marqué d’une croix au milieu.',
      boiler:'Marmite à pression. Grande cuve couleur miel, anses bleu vert, manomètre en surpression et tuyau de cuivre coudé terminé par un bouchon turquoise.',
      pipe:'Retour de la cuisine. Petit réseau de trois tubes cabossés, brides grises, deux jauges blanc cassé et volant écarlate sur une plaque de récupération.',
      cup:'Comptoir de quart. Deux généreux bols de potage à cuillère inclinée, grumeaux verts et liserés rouges sur un meuble sombre à bande de sécurité.',
      console:'Console du capitaine. Petit poste de navigation jaune cabossé avec trois boutons en façade. L’écran noir présente un unique bol de soupe au lieu du cap.',
      can:'Chariot du potage. Deux larges bols de faïence à filet vermillon sur un long caisson rouge brun, signalisation jaune et noire au ras du sol.',
      cargo:'Coffres de la soute. Cinq compartiments bas turquoise et moutarde, grilles d’aération aux barreaux sombres, fiches papier et poignées sur le côté droit.',
      bell:'Avertisseur du service. Gros cadran dont l’aiguille frôle la zone rouge, boîte jaune à vis apparentes et trois voyants colorés en rang sous la vitre.',
      gas:'Réserve de la desserte. Mince réservoir surmonté d’un tuyau trop large, deux anses vertes, bride sombre et jauge ronde à fond crème.',
      tank:'Chauffe-eau de la cambuse. Cuve courte cerclée de brun, raccord de plomberie en haut à droite et indicateur à aiguille entre deux énormes poignées.',
      duct:'Raccord de fortune. Trois départs de tuyaux entassés, peinture rouge et orange dépareillée, deux jauges serrées au-dessus des bagues et bande rayée au sol.',
      pass:'Contrôle du service. Fermé, planche rayée accrochée de biais entre deux bornes turquoise à voyant rouge. Ouvert, retirer la planche et mettre les deux témoins au vert.'
    }
  },
  'Cowboy Bebop':{
    plan:jazz,ground:jazzFloor,prop:painter(jazzSprite),air:jazzAir,
    brief:'Sur la passerelle d’amarrage, dessiner une plaque tournante comme un disque microsillon. Mettre un remorqueur de service sur le berceau central, un vieux jukebox sous les néons de gauche et un portique de pêche à droite. Un passage bas derrière les caisses ramène au quai sans traverser la grille. Séparer le platelage indigo, les rails, les flaques d’huile, le faisceau des projecteurs et le reflet des néons.',
    sprites:{
      tug:'Remorqueur de service. Coque de travail ramassée rouge laqué sur un rail jaune et noir, trois propulseurs carrés à gauche, deux phares ronds à droite, pare-brise bleu et étrier de levage dorsal.',
      music:'Jukebox du hangar. Meuble de bois rouge à grilles de haut-parleurs et petites touches de piano, arceaux de néon cyan et rose. Isoler le disque noir à étiquette vermillon sur son axe.',
      winch:'Palan des filets. Structure d’acier orange à traverses diagonales, cabine décalée à gauche, bras horizontal rayé et crochet pendant au bout de deux chaînes à droite.',
      bar:'Comptoir de nuit. Petite façade rouge bruni au vitrage quadrillé bleu vert, enseigne horizontale rose, rang de bouteilles et ligne de lumière sur le rebord.',
      fan:'Extraction du hangar. Deux larges roues à sept pales de métal dans un carter bleu nuit, bande rayée d’ocre sous les rotors.',
      lamp:'Projecteur du quai. Trois lentilles jaunes dans une rampe biseautée portée par un unique montant ocre, base de métal terne et halo chaud.',
      fork:'Chèvre de levage. Petit portique à poutrelles orange, croisillons sombres, sommet barré de noir et pied bas en acier bleuté.',
      crate:'Fret de récupération. Quatre caisses de tôle nervurée en alternance rouille et bleu, étiquettes crème à petite barre sombre et rangs de rivets ternis.',
      drums:'Fûts du pont inférieur. Cinq barils ventrus rouge et indigo avec deux anneaux couleur miel, bouchons noirs sur les couvercles vus en plongée.',
      spring:'Coffre des pièces. Caisse isolée de métal rouge passé, trois rainures en façade, étiquette claire et quatre rivets alignés en partie basse.',
      wire:'Tambour de câble. Un gros fût indigo à cercles de métal orange et couvercle brun, bouchon décentré, ombre courte sous le rebord inférieur.',
      rivet:'Feux de la passerelle. Bloc rectangulaire à trois phares turquoise sur un montant laqué ocre, socle bleu lourd et halo cyan sur le métal.',
      pass:'Grille des amarres. Fermée, volet de métal rouge à ouïes bleu nuit et seuil hachuré entre deux feux orange. Ouverte, dégager la grille et passer les bornes au turquoise.'
    }
  }
};
