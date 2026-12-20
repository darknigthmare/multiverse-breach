import { path, block, site, run } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

// The three suns are reflected in the ponds. Deep water has a real footprint,
// while the thin, pale rim of shallow water remains walkable on every shore.
function namekPlan() {
  const [, , , fr, en] = STREET_ROUTES['Dragon Ball Z'];
  return {
    sites: [site('A',180,245,'Sentier haut','High trail'),
      site('B',1740,1040,'Pied des collines','Foothills')],
    flow: run(fr,en,[180,455],[405,302],[704,560],[1240,551],[1320,295]),
    paths: [
      path('reef',65,[180,245],[315,245],[405,302],[585,302],[704,338],[962,338],
        [1090,285],[1275,295],[1320,295],[1500,287],[1590,245],[1740,245]),
      path('lagoon',79,[180,455],[297,455],[405,503],[405,560],[704,560],[806,585],[962,562],
        [1240,551],[1332,625],[1528,556],[1740,556]),
      path('passage',77,[962,338],[962,562]),
      path('ramp-0',68,[405,302],[405,560],[507,595],[566,688],[566,800]),
      path('ramp-1',56,[704,338],[704,560],[816,701],[820,800]),
      path('ramp-2',57,[962,562],[1026,666],[988,800]),
      path('ramp-4',65,[1320,295],[1290,368],[1290,501],[1240,551],[1240,800]),
      path('fork-1',54,[405,302],[344,363],[297,455]),
      path('fork-3',68,[1240,551],[1050,651],[986,723],[988,800]),
      path('shallows',79,[180,800],[566,800],[660,745],[820,745],[988,800],[1740,800]),
      path('slip-west',61,[180,245],[73,265],[73,352],[73,735],[180,800],[180,1040]),
      path('slip-east',70,[1740,245],[1740,812],[1740,1040]),
      path('cape',70,[180,1040],[1740,1040]),
      path('spring',58,[820,745],[820,1040]),
      path('isthmus',56,[988,800],[940,867],[940,1040]),
      path('orchard',56,[1460,800],[1460,984],[1405,1040])
    ],
    landmarks: [
      block('horizon','plinth',960,47,1920,94),
      block('pool-north','fountain',792,194,365,100),
      block('jade','planter',1280,193,240,100),
      block('cottage','kiosk',185,355,160,103),
      block('pool-west','fountain',237,627,234,217),
      block('pool-mirror','fountain',551,439,224,132),
      block('hearth','kiosk',809,443,172,124),
      block('pass','gate',962,450,130,48),
      block('lookout','plinth',1127,427,196,151),
      block('pool-east','fountain',1495,432,262,146),
      block('elder','planter',450,694,78,97),
      block('bud','planter',923,660,76,80),
      block('twins','planter',1460,689,110,94),
      block('nursery','kiosk',1619,669,135,118),
      block('pool-south','fountain',402,922,332,107),
      block('ridge','plinth',665,920,140,126),
      block('pool-crescent','fountain',1205,922,344,117),
      block('stone','plinth',1600,895,124,94)
    ]
  };
}

// A return hairpin in front of the viewing gallery. Opening both relays
// gives the mechanics a short straight line from the pit to the north track.
function espaPlan() {
  const [, , , fr, en] = STREET_ROUTES['Star Wars'];
  return {
    sites: [site('A',180,245,'Galerie du nord','North gallery'),
      site('B',1740,1040,'Porte du sud','South gate')],
    flow: run(fr,en,[287,602],[404,306],[1094,277],[1310,375],[998,726]),
    paths: [
      path('race',103,[287,602],[213,662],[211,760],[277,824],[640,824],[790,726],
        [998,726],[1149,787],[1376,787],[1467,706],[1467,607],[1400,551],[1320,551],
        [1310,375],[1246,277],[1094,277],[541,306],[404,306],[404,521],[330,602],[287,602]),
      path('ramp-0',66,[180,245],[301,245],[404,306]),
      path('ramp-2',76,[1094,277],[1094,580],[998,726]),
      path('ramp-4',66,[1467,607],[1550,558],[1740,558]),
      path('fork-1',63,[541,306],[541,171],[404,171],[301,245]),
      path('pits',72,[404,521],[484,565],[714,565],[890,595],[1094,580],[1320,551]),
      path('service',55,[627,565],[568,624],[568,752],[640,824]),
      path('slip-west',68,[180,245],[91,334],[91,810],[211,930],[211,1040]),
      path('slip-east',68,[1094,277],[1320,203],[1570,203],[1740,245],[1740,812],[1740,1040]),
      path('stands',58,[1376,787],[1430,841],[1430,1040]),
      path('street',66,[180,1040],[1740,1040]),
      path('return',81,[790,726],[820,816],[820,1040]),
      path('booths',54,[998,726],[960,814],[960,1040]),
      path('shortcut',55,[277,824],[211,930]),
      path('cesspit',64,[1467,706],[1500,790],[1740,812])
    ],
    landmarks: [
      block('horizon','plinth',960,47,1920,94),
      block('fins','plinth',822,194,374,130),
      block('workshop','kiosk',252,444,194,205),
      block('dome','kiosk',551,435,205,147),
      block('terraces','stacks',851,438,340,146),
      block('pass','gate',1094,453,142,54),
      block('pylon','turbine',1208,438,84,145),
      block('lookout','stacks',1476,429,216,132),
      block('stall','kiosk',427,682,114,106),
      block('engine','turbine',696,645,79,107),
      block('tanks','turbine',1217,627,86,52),
      block('paddock','stacks',1607,676,148,125),
      block('south','stacks',501,920,393,96),
      block('jets','turbine',1210,921,264,111),
      block('mesa','plinth',1599,904,146,101)
    ]
  };
}

// Floor marks use world coordinates. The individual sprites below use two
// world pixels per sample, so every rim, window and light has a hard edge.
const TAU=Math.PI*2;
const round=Math.round;
function pen(c,seed) {
  function random(n) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(n*seed/4294967296);
  }
  function box(x,y,w,h,tone) {
    if(w<=0||h<=0)return;
    c.fillStyle=tone;
    c.fillRect(round(x),round(y),round(w),round(h));
  }
  function bar(x,y,w,tone) { box(x,y,w,1,tone); }
  function line(x,y,a,b,size,tone) {
    const n=Math.max(Math.abs(x-a),Math.abs(y-b),1);
    for(let i=0;i<=n;i++)box(x+(a-x)*i/n,y+(b-y)*i/n,size,size,tone);
  }
  function oval(x,y,r,h,tone) {
    r=round(r); h=round(h);
    for(let i=-h;i<=h;i++){
      const span=round(r*Math.sqrt(1-(i/(h+.15))**2));
      bar(x-span,y+i,2*span+1,tone);
    }
  }
  function band(x,y,r,h,cut,tone) {
    for(let i=0;i<h;i++){
      const u=Math.max(0,cut-Math.min(i,h-i-1));
      bar(x-r+u,y+i,2*(r-u),tone);
    }
  }
  function ring(x,y,r,h,tone,size=1) {
    for(let i=0;i<r*8;i++){
      const a=i*TAU/(8*r);
      box(x+r*Math.cos(a),y+h*Math.sin(a),size,size,tone);
    }
  }
  return {c,random,box,bar,line,oval,band,ring};
}

function panorama(p,w,desert) {
  const {box,oval,random}=p;
  const colors=desert?
    ['#674663','#88546a','#bb636b','#e87d5c','#ff9557','#ffbd66','#ffcd70','#ffe38c']:
    ['#126d74','#158978','#24a77a','#35c67f','#59d88c','#80ec9b','#9cf8a8','#d0ffba'];
  for(let i=0;i<8;i++)box(0,i*15,w,15,colors[i]);
  for(let i=0;i<85;i++){
    const x=random(w),y=random(100);
    box(x,y,24+random(173),3+random(4),i%2?'#fffbd02a':'#303a651f');
    box(x+20,y+5,24+random(58),3,'#fffbd028');
  }
  for(const [x,y,r] of desert?[[846,45,33],[938,68,17]]:[[622,47,24],[704,30,13],[914,49,32]]){
    oval(x,y,r*1.6,r*1.6,'#ffec8a21');
    oval(x,y,r+8,r+8,'#fffca146');
    oval(x,y,r,r,desert?'#ffcd79':'#ebff9d');
    oval(x,y-2,r-3,r-4,'#ffffd5');
    for(let i=1;i<=3;i++)box(x-r+5*i,y+r-9+i*4,r*2+10,2,desert?'#ff965b':'#9ae39c');
  }
  for(let row=0;row<3;row++){
    const tone=(desert?['#c76853','#a45246','#733647']:['#63c991','#279785','#135775'])[row];
    let x=0;
    while(x<w) {
      const width=42+random(110),height=8+random(50-row*10);
      let top=96+row*8-height;
      if(x>490&&x<1020)top=Math.max(77,top);
      top=round(top/3)*3;
      for(let y=top;y<120;y+=3){
        const flare=round((y-top)/(row===2?3:6))*3;
        box(x-flare,y,width+flare*2,3,tone);
        if(y<top+6)box(x-flare,y,width*.8,3,desert?'#ffac644f':'#a3ffb64f');
      }
      if(row===2){
        if(desert){
          box(x+12,top-12,9,15,tone);
          box(x+14,top-24,4,12,tone);
          if(random(3)===0)oval(x+width/2,top,15,12,tone);
        }else{
          box(x+12,top-19,4,24,tone);
          oval(x+14,top-21,10,9,tone);
        }
      }
      x+=width+random(60);
    }
  }
  box(0,117,w,5,desert?'#733647':'#135775');
  box(0,122,w,3,desert?'#ffbf6a':'#a3efaf');
}

// Shallow water only in the pale halo around a collision area. The dark
// shelves and reflected sky belong to the separate, solid lagoon sprite.
function grassland(p,w,h) {
  const {box,oval,random}=p;
  box(0,0,w,h,'#419996');
  for(let i=0;i<760;i++){
    const x=random(w),y=random(h),r=30+random(104);
    const color=['#76eaa828','#2590a04a','#20818447','#66cd9c36'][i%4];
    for(let j=0;j<20;j++){
      const dx=random(2*r)-r;
      box(x+dx,y+random(48)-23,random(60)+6,random(15)+6,color);
    }
  }
  for(let i=0;i<1950;i++){
    const x=random(w),y=random(h);
    for(let j=0;j<4;j++) {
      const a=x+random(33),b=y+random(19);
      box(a,b,4+random(7),4,'#16687a7e');
      box(a,b-2,3,4,j%2?'#96ef9a99':'#63cdc795');
    }
  }
  for(let i=0;i<143;i++){
    const x=random(w),y=random(h),r=6+random(10);
    oval(x+3,y+3,r,5,'#12506d5f');
    oval(x,y,r-2,5,'#2d7d84');
    box(x-r+3,y-4,r,4,'#87d9a1');
    box(x+r+6,y+3,8,4,'#216879');
  }
}

function sandField(p,w,h) {
  const {box,random}=p;
  box(0,0,w,h,'#da995e');
  // Windward dunes have a narrow gold crest and a wide violet lee slope.
  for(let i=0;i<250;i++){
    const x=random(w+260)-185,y=random(h),length=80+random(264);
    const depth=12+random(39);
    for(let u=0;u<length;u+=6) {
      const r=Math.sin(u/length*Math.PI);
      const b=round((y-1.6*depth*r+u*.16)/4)*4;
      box(x+u,b,6,r*depth,'#963e374a');
      box(x+u,b+depth*r,6,r*depth*.54,'#ac593731');
      box(x+u,b-9,6,9,'#ffd57c61');
      box(x+u,b,6,3,'#f9c476cd');
    }
  }
  for(let i=0;i<1640;i++){
    const x=random(w),y=random(h);
    for(let j=0;j<6;j++){
      const a=x+random(73),b=y+random(47);
      box(a,b,6+random(13),3,'#9b4e4050');
      box(a,b-3,6,3,'#ffe29767');
    }
  }
}

function trails(p,paths,desert) {
  const {c}=p;
  c.lineCap='round';
  c.lineJoin='round';
  const layers=desert?
    [[22,'#86453848'],[11,'#aa5c3c'],[5,'#efac61'],[0,'#c47748'],[-12,'#dc8b56']]:
    [[29,'#144e6879'],[15,'#226e78'],[10,'#81ce86'],[4,'#9cdb92'],[-7,'#79bf8a']];
  // One pass over all routes per layer keeps margins out of junctions.
  for(const [rim,color] of layers)for(const route of paths){
    c.strokeStyle=color;
    c.lineWidth=route.width+rim;
    c.beginPath();
    for(const [i,[x,y]] of route.points.entries()) {
      if(i)c.lineTo(x,y+FOOT);
      else c.moveTo(x,y+FOOT);
    }
    c.stroke();
  }
  for(const {points,width,id} of paths) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      const length=Math.hypot(u-x,v-y);
      const a=(u-x)/length,b=(v-y)/length;
      for(let j=22;j<length-15;j+=19+p.random(24)) {
        const d=(p.random(width)-width/2)*.82;
        const x1=x+a*j-b*d,y1=y+b*j+a*d+FOOT;
        if(!desert&&p.random(5)===0) {
          p.oval(x1,y1,8,4,'#539b7c');
          p.oval(x1-1,y1-2,7,3,'#b1e49b');
        } else p.box(x1,y1,4+p.random(10),3,desert?'#f7b664':'#aae39a');
      }
      if(!desert) {
        // Tall grass crosses the seam of the paths in small windblown clumps.
        for(let j=0;j<length;j+=16+p.random(31)){
          const d=(width/2+5)*(p.random(2)?-1:1);
          const x1=x+a*j-b*d,y1=y+b*j+a*d+FOOT;
          for(let k=0;k<8;k++){
            const u=x1-14+p.random(29),v=y1-9+p.random(20);
            const size=2+p.random(6);
            p.box(u,v,size+2,3,'#306e738a');
            p.box(u,v-3,3,size,'#6ac88b');
            p.box(u+3,v-3,3,3,k===1?'#e4f59b':'#9ade87');
          }
        }
      }
      if(id==='race') {
        for(const offset of [-37,-24,24,37]){
          const inset=Math.abs(offset)===37;
          const weight=inset?4:3,color=inset?'#a65939':'#e9ad64';
          // Intersect the two offset lines at a common miter on each bend.
          function join(point,q,s){
            const dx=q[0]-point[0],dy=q[1]-point[1];
            const dist=Math.hypot(dx,dy);
            const ca=s*dx/dist,cb=s*dy/dist;
            const factor=offset/(1+a*ca+b*cb);
            return [point[0]-(b+cb)*factor,point[1]+FOOT+(a+ca)*factor];
          }
          const start=join(points[i-1],points[i-2]||points.at(-2),-1);
          const end=join(points[i],points[i+1]||points[1],1);
          p.line(...start,...end,weight,color);
        }
        // Alternating enamel kerbs, repeated on the outside of each bend.
        for(let j=6;j<length-26;j+=24){
          const x1=x+j*a-49*b,y1=y+FOOT+j*b+49*a;
          p.line(x1,y1,x1+17*a,y1+17*b,6,j%48<24?'#fbe4a2':'#a23928');
        }
      }
    }
  }
}

function ground(ctx,district,layout) {
  const {worldW:w,worldH:h}=district;
  const desert=district.universe==='Star Wars';
  const p=pen(ctx,desert?475:511);
  ctx.save();
  if(desert)sandField(p,w,h);
  else grassland(p,w,h);
  trails(p,layout.paths,desert);
  if(desert) {
    // The timing line is aligned with the two sets of skid marks.
    for(let i=0;i<3;i++)for(let j=0;j<10;j++)
      p.box(885+9*i,705+9*j,9,9,(i+j)%2?'#fce5a4':'#512c38');
    for(const x of [833,959]){
      p.line(x,741,x+11,750,4,'#ffe69c');
      p.line(x,759,x+11,750,4,'#ffe69c');
    }
    for(const x of [608,744,872,995])for(let i=0;i<4;i++)
      p.box(x+i*7,263,5,10,'#783f38');
  } else {
    // Tree roots fan out toward the clearing. Each ring is a change in turf,
    // leaving the service terminals and the arrival pad clear.
    for(const x of [450,923,1460]){
      const y=x===923?684:716;
      for(let j=0;j<3;j++)p.ring(x,y,47+11*j,40+6*j,'#99f69363',3);
    }
  }
  for(let i=0;i<21040;i++)p.box(p.random(w),p.random(h),2+p.random(4),2,
    i%2?'#fffdd62c':'#25193624');
  for(const {id,x,y,w:width,h:height} of layout.landmarks) {
    if(id==='pass'||id==='horizon')continue;
    const rx=width/2,ry=height/2;
    if(desert) {
      for(const [dx,dy] of [[-25,24],[-42,12]]) {
        p.band(x+dx,y+FOOT-ry+dy,rx,height,15,'#56193245');
      }
    } else {
      p.band(x+9,y+FOOT-ry+10,rx+7,height+4,18,'#0a38526c');
      if(id.startsWith('pool-'))p.band(x,y+FOOT-ry-7,rx+8,height+14,18,'#b2f3b3');
    }
  }
  panorama(p,w,desert);
  p.box(0,h-11,w,12,desert?'#944b39':'#237078');
  ctx.restore();
}
const navy='#11344c',salt='#fffedb',turquoise='#52ddcb';
const plum='#442337',rust='#a74733',honey='#ffcf83',brass='#ce7843';

// Namek. Deep steps in pale limestone and blue lawns overhang the pools.
function ledge(p,x,y,r,h,depth) {
  const {random,bar,box,band}=p;
  const bevel=Math.min(9,Math.floor(r/3));
  band(x,y-h,r,h,bevel,navy);
  band(x,y-h+1,r-2,h-3,bevel,'#366783');
  for(let i=0;i<2*r-8;){
    const u=x-r+4+i;
    const w=2+random(6);
    const bottom=y-3-Math.max(0,bevel-Math.min(i,r*2-8-i))-random(3);
    const rise=bottom-y+h-4;
    box(u,y-h+4,Math.min(w,r*2-7-i),rise,['#538995','#84aea1','#699491'][random(3)]);
    box(u,y-h+4,1,rise-1,'#c6daae');
    bar(u,bottom-random(depth),Math.min(w,4),'#385584');
    i+=w;
  }
  band(x,y-h,r,h-depth,bevel,navy);
  band(x,y-h+1,r-1,h-depth-2,bevel-1,'#bdedac');
  band(x,y-h+2,r-2,h-depth-5,bevel-1,'#49af97');
  for(let i=0;i<r;i++){
    const u=x+random(2*r-2*bevel)-r+bevel,v=y-h+3+random(h-depth-7);
    box(u,v,1+random(5),1+random(2),random(2)?'#82da96':'#268d8b');
  }
}

function namekTree(p,x,y,h,r,lean=0) {
  const {random,box,bar,oval,line}=p;
  oval(x,y,r*.76,3,'#153e637f');
  for(let i=0;i<h;i++){
    const a=x+lean*(i/h)**2, w=1+Math.ceil((h-i)*.035);
    bar(a-w-1,y-i,2*w+3,navy);
    bar(a-w,y-i,2*w+1,'#af7840');
    bar(a-w,y-i,w+1,i%8?'#efae54':'#c88745');
    bar(a-w,y-i,1,h>30?'#ffec95':'#fdc55c');
    if(i%8===7)bar(a-w-1,y-i-1,w+1,'#ffe587');
  }
  x+=lean;
  y-=h;
  for(const dir of [-1,1]){
    line(x-1,y+11,x+dir*r*.5,y,3,navy);
    line(x,y+11,x+dir*r*.5,y,1,'#ffd174');
  }
  // Clumps overlap like scales. The last, upper-left layer catches the suns.
  oval(x,y,r,r*.87,navy);
  oval(x,y-1,r-1,r*.84,'#12548f');
  for(let layer=0;layer<3;layer++){
    const swatch=['#156ca4','#1388b4','#36c3d1'][layer];
    for(let i=0;i<17;i++){
      const a=i/17*TAU;
      const d=(.25+random(39)/100)*r;
      const u=x+(d*Math.cos(a)-layer*.09*r),v=y+d*.68*Math.sin(a)-layer*.14*r;
      const size=r*(.25+random(13)*.01);
      oval(u,v,size,size*.8,swatch);
      bar(u-size*.7,v-size*.64,size,'#6bebda');
    }
  }
  for(let j=0;j<r;j++){
    const u=x-r*.85+random(round(r*1.35)),v=y-r*.65+random(round(r*.68));
    box(u,v,1+random(4),1+random(2),random(3)?'#9df7ce':'#79e5e3');
  }
}

// White calcareous shell with an inset amber oculus, shoulder horns and
// a sunken arched entrance. Its highlight follows the curvature of the dome.
function shell(p,x,y,r,h,large) {
  const {bar,box,oval,line,ring}=p;
  const top=y-h;
  oval(x,y-5,r+1,7,navy);
  for(const dir of [-1,1]){
    const a=x+dir*(r-5);
    for(let i=0;i<26;i++){
      const w=1+Math.floor(i*.25);
      const u=a+dir*Math.floor((26-i)**2/110);
      bar(u-w,top+2+i,w*2+1,navy);
      if(i>1){
        bar(u-w+1,top+2+i,2*w-1,'#76a3ad');
        bar(u-w+1,top+2+i,w,salt);
      }
    }
  }
  let bottomRadius=0;
  for(let i=0;i<h;i++) {
    const t=i/h;
    const radius=round(r*Math.sqrt(1-(1-t*1.44)**2));
    const shade=round(radius*(.11+.32*t));
    const left=x-radius;
    bar(left-1,top+i,2*radius+3,navy);
    bar(left,top+i,2*radius+1,'#608da0');
    bar(left,top+i,2*radius-shade,'#a1c4c9');
    bar(left+1,top+i,2*radius-1.6*shade,'#d7e8d7');
    if(t<.68)bar(left+2,top+i,(2*radius-1.8*shade)*(1-t*.58),salt);
    if(i>h-9)bar(left,top+i,2*radius, i===h-8?'#fffbd9':i<h-4?'#82acae':'#467989');
    bottomRadius=radius;
  }
  // Delicate blue ridges along the roof and the stone seam at the foot.
  for(const dir of [-1,1]) {
    const u=x+dir*r*.54;
    for(let j=0;j<5;j++){
      const width=round(r*.28+j*.15);
      bar(u-width/2,top+12+j*2,width, j%2?'#f4f3cc':'#9ec3c7');
    }
    const a=x+dir*r*.63,b=y-18;
    oval(a,b,6,9,navy); oval(a,b,5,8,'#e4e6cd');
    oval(a,b,4,7,'#d07746'); oval(a+1,b+1,3,5,'#ffb945');
    box(a-2,b-4,2,4,salt); box(a,b-2,1,7,rust);
  }
  const lens=large?9:6;
  oval(x,top+15,lens+2,lens+2,navy);
  oval(x,top+15,lens+1,lens+1,'#dff4e3');
  oval(x,top+15,lens,lens,'#326d92');
  oval(x+1,top+16,lens-2,lens-2,turquoise);
  oval(x-2,top+12,2,2,salt);
  if(large) {
    for(let i=0;i<5;i++){
      const u=x-8+i*4;
      bar(u,top+30-Math.abs(2-i),3,'#e68935');
      bar(u,top+31-Math.abs(2-i),2,'#aa6248');
    }
  }
  const a=large?11:8, b=y-(large?18:12);
  for(const [delta,tone] of [[4,navy],[3,'#f9f2c8'],[1,'#91afb3'],[0,navy]]){
    oval(x,b,a+delta,a+delta,tone);box(x-a-delta,b,2*(a+delta)+1,y-b-1,tone);
  }
  oval(x+1,b+2,a-2,a-2,'#305577');
  box(x-a+3,b+1,2*a-4,y-b-2,'#305577');
  box(x,b-a+5,1,y-b+a-6,navy);
  box(x-3,b+5,2,2,'#ffc450');
  for(let i=0;i<3;i++){
    const u=a+3+i*2;
    bar(x-u,y+2*i,u*2,navy);
    bar(x-u,y+2*i-1,u*2,'#e6efd7');
  }
  for(const dir of [-1,1])line(x+dir*(bottomRadius-2),y-6,x+dir*(a+6),y-5,1,'#a4ced3');
  ring(x,top+15,lens+1,lens+1,'#eff2cf');
}

function lagoon(p,r,h,id) {
  const {box,bar,random,oval}=p;
  const y=-h;
  const colors=['#144d64','#499a94','#8cedc6','#5bdbc5','#2ea7ae','#177ca0','#1b6999'];
  // Each rock shelf has its own eroded outline. Keep the centre contiguous
  // and confine the irregular parts to a very thin, wadeable fringe.
  const phase=r+h;
  for(let i=0;i<colors.length;i++){
    const s=i*2;
    for(let j=-r+s;j<=r-s;j++){
      const cut=Math.max(0,Math.abs(j)-r+s+10);
      const u=Math.floor((j+r)/2);
      const a=round(2.2*Math.sin(.18*u+phase)+1.2*Math.sin(.62*u));
      const b=round(2.4*Math.cos(.26*u+phase)+Math.sin(.48*u+1));
      const upper=y+s+cut+a,lower=-cut-s+b;
      box(j,upper,1,lower-upper,colors[i]);
    }
  }
  // A wind-rippled band of green sky on the far shore.
  for(let j=0;j<r;j++){
    const u=random(2*r-35)-r+13;
    box(u,y+6+random(Math.max(5,round(h*.3))),3+random(8),1+random(3),'#89f4c142');
  }
  if(id==='pool-mirror'||id==='pool-crescent') {
    // Broken reflection of an adjacent house.
    for(let j=0;j<23;j++){
      const width=round(Math.sqrt(23**2-j*j)*1.12);
      const u=-r*.29-3+random(6);
      if(j%5!==3)bar(u-width,y+10+j*1.4,width*2,'#bde6d497');
      if(j<13)bar(u-4,y+10+j*1.4,8,'#165d7e');
      if(j===15||j===16)bar(u-3,y+10+j*1.4,6,'#54c2bb');
    }
  }
  for(let j=0;j<3;j++){
    const u=r*.26+(j-1)*11;
    const b=y*.54+j*3;
    if(id==='pool-east'||id==='pool-west'||id==='pool-south') {
      const k=r*.38;
      for(let n=0;n<6;n++)bar(u+random(7)-k,b+n*2,4+random(9),'#acebd6');
      continue;
    }
    oval(u,b,5-j,4-j,'#c6ffbe');
    for(let i=0;i<5;i++)bar(u-3+random(4),b+6+i*2,random(4)+1,'#c5f9bb');
  }
  for(let i=0;i<r;i++) {
    const u=random(r*2-28)-r+9,b=y+8+random(h-16);
    bar(u,b,2+random(9),i%4?'#7cece579':'#d7ffd8b9');
  }
  for(let i=0;i<34;i++){
    const x=random(r*2-28)-r+14;
    const b=i%2?-3+random(6):y+2+random(6);
    oval(x,b,3+random(4),2,navy);
    oval(x-1,b-1,3,1,'#82c4a4');
    if(i%3===0)box(x-2,b-6,2,5,'#affe8e');
  }
  for(const dir of [-1,1]){
    for(let i=0;i<13;i++){
      const x=dir*(r-5+random(8));
      const b=y+10+random(h-17);
      oval(x,b,3+random(4),2+random(3),navy);
      oval(x-1,b-2,3,2,i%2?'#7bd690':'#5cb48d');
      bar(x-2,b-3,3,'#daef97');
      if(i%2===0)box(x-2,b-random(6)-3,2,4,'#afea7e');
    }
  }
}

function namekBuilding(p,id,r,h) {
  if(id.startsWith('pool-'))return lagoon(p,r,h,id);
  const {box,bar,oval,ring}=p;
  const depth=Math.min(13,Math.floor(h*.26));
  ledge(p,0,0,r,h,depth);
  switch(id) {
    case 'hearth':
      shell(p,0,-13,36,64,true);
      break;
    case 'nursery':
      namekTree(p,17,-28,43,13,4);
      shell(p,-6,-12,24,47,false);
      break;
    case 'cottage':
      shell(p,7,-11,28,47,false);
      namekTree(p,-27,-14,31,11,-2);
      break;
    case 'lookout': {
      ledge(p,0,-20,r-6,h-2,15);
      ledge(p,2,-44,r-12,h-12,14);
      namekTree(p,-20,-65,42,18,-5);
      namekTree(p,21,-64,31,13,6);
      // The three pitted bowls survey the three reflections down below.
      for(let j=-1;j<=1;j++){
        const x=j*10;
        box(x-2,-89+Math.abs(j)*4,5,20,navy);
        box(x-1,-89+Math.abs(j)*4,2,20,salt);
        const b=-90+Math.abs(j)*4;
        oval(x,b,5,5,navy); oval(x,b,4,4,'#ffb844');oval(x-1,b-1,2,2,salt);
      }
      for(let i=0;i<9;i++){
        const width=8+Math.floor(i*.8),b=-60+i*6;
        box(-width,b,width*2,6,'#3b7585');
        box(-width,b,width*2,3,'#b9d1ad');
        bar(-width,b,width*2,salt);
      }
      break;
    }
    case 'jade':
      namekTree(p,-32,-11,42,18,-4);
      namekTree(p,7,-21,68,22,-3);
      namekTree(p,37,-12,35,13,4);
      break;
    case 'twins':
      namekTree(p,-11,-14,66,19,-3);
      namekTree(p,12,-10,38,12,4);
      break;
    case 'elder':
      namekTree(p,0,-13,69,23,3);
      break;
    case 'bud':
      namekTree(p,1,-10,27,15,-3);
      for(const x of [-10,8]) {
        oval(x,-11,5,4,'#273b62'); oval(x-1,-12,4,3,'#d66885');
        box(x-1,-14,2,2,'#ffc4ac');
      }
      break;
    case 'stone':
      ledge(p,0,-22,r-4,h-6,11);
      namekTree(p,-1,-38,30,17,5);
      break;
    case 'ridge':
      ledge(p,-2,-18,r-5,h-3,13);
      ledge(p,-7,-43,r-14,h-13,15);
      ring(-7,-70,15,6,salt);
      oval(-7,-70,10,4,'#327c96');
      oval(-7,-71,7,2,turquoise);
  }
}
const enamel='#27778b', amber='#ff9f37', steel='#7b8084', ivory='#faecc3';
function adobe(p,x,y,r,h,depth) {
  const {box,band,bar,random}=p;
  band(x,y-h,r,h,5,plum);
  band(x,y-h+1,r-2,h-3,4,'#894138');
  for(let i=0;i<2*r-10;){
    const w=2+random(7),u=x-r+5+i;
    box(u,y-depth-1,w,depth-2-random(4),random(2)?brass:'#ba603c');
    box(u,y-depth,1,depth-5,honey);
    i+=w;
  }
  band(x,y-h,r,h-depth,5,plum);
  band(x,y-h+1,r-1,h-depth-2,4,honey);
  band(x,y-h+3,r-3,h-depth-5,3,'#e39855');
  for(let i=0;i<r;i++){
    const u=x-r+6+random(r*2-15),v=y-h+4+random(h-depth-9);
    bar(u,v,1+random(5),i%3?'#ac593c':'#f8bc6d');
  }
  for(const a of [-1,1])box(x+a*(r-5)-1,y-depth-1,3,depth-2,'#763739');
}

function duct(p,x,y,r,h,tone=brass) {
  const {box,oval,bar}=p;
  box(x-r,y-h,2*r+1,h,plum);
  box(x-r+1,y-h,2*r-1,h-2,tone);
  box(x-r+1,y-h,2,h-3,honey);
  box(x+r-3,y-h,3,h-2,'#2e21474c');
  for(let j=6;j<h-4;j+=9){
    box(x-r,y-h+j,r*2+1,2,plum);
    bar(x-r+1,y-h+j,r,steel);
  }
  oval(x,y-h,r,3,plum);
  oval(x,y-h-1,r-1,2,ivory);
  bar(x-r+2,y-h-1,r*2-4,tone);
}

function pennant(p,x,y,h,tone,dir=1) {
  const {box,bar}=p;
  box(x-1,y-h,3,h,plum); box(x,y-h,1,h,ivory);
  box(x-1,y-h-1,3,3,amber);
  for(let i=1;i<=17;i++){
    const top=y-h+3+Math.floor(Math.sin(i*.42)*2),n=14-Math.floor(i*.48);
    const u=x+i*dir;
    box(u,top,1,n,tone);
    bar(u,top,1,ivory);
    bar(u,top+n-1,1,plum);
    if(i>2&&i<12)bar(u,top+Math.floor(n/2),1,honey);
  }
}

function turbine(p,x,y,r,tint) {
  const {oval,ring,line,box}=p;
  oval(x,y,r+2,r+2,plum);
  oval(x,y-1,r+1,r+1,tint);
  ring(x,y,r,r,ivory);
  oval(x,y,r-2,r-2,'#30243b');
  for(let i=0;i<10;i++){
    const t=i*TAU/10;
    line(x-3*Math.cos(t),y+3*Math.sin(t),x+(r-4)*Math.sin(t),y+(r-4)*Math.cos(t),1,steel);
  }
  oval(x,y,4,4,enamel); oval(x,y,3,3,plum);
  oval(x,y-1,2,2,honey); box(x-1,y-2,2,2,ivory);
}

// Curved grandstand. Alternating coloured upholstery, seat aisles and a
// shaded service arcade are drawn independently of the track geometry.
function grandstand(p,r,upper,mechanics) {
  const {random,bar,box,oval,line}=p;
  const rows=upper?7:4;
  const depth=upper?22:14;
  const lip=i=>-4-Math.round(i*i/(r*r)*10);
  const height=rows*7+depth;
  for(let i=-r+2;i<=r-2;i++){
    const y=lip(i);
    box(i,y-height,1,height,plum);
    box(i,y-depth,1,depth-2,'#994537');
    for(let j=0;j<rows;j++){
      const b=y-depth-7*j;
      const aisle=(i+4)%31;
      const ramp=aisle>=-2&&aisle<=2;
      box(i,b-6,1,5,ramp?'#c06a39':'#894033');
      bar(i,b-6,1,honey);
      bar(i,b-1,1,ramp?'#f0ab59':'#783039');
      if(!ramp&&Math.abs(i)%5<4){
        const swatch=[plum,'#873444','#ce6442','#c28055','#b74436',enamel,enamel,ivory];
        const shade=swatch[(Math.floor((i+r)/5)+3*j)%8];
        box(i,b-5,1,3,shade);
      }
    }
    box(i,y-height-3,1,4,'#ffb762');
    bar(i,y-height-3,1,ivory);
    bar(i,y-depth,1,honey);
  }
  for(let i=-r+12;i<r-9;i+=19){
    const y=lip(i)-2;
    oval(i,y-depth+8,7,6,plum);
    box(i-7,y-depth+8,15,depth-9,plum);
    box(i-6,y-depth+7,2,depth-9,brass);
    box(i+8,y-depth+3,2,depth-3,honey);
    bar(i-4,y-depth+6,9,amber);
    if(!random(3))box(i-1,y-6,4,3,enamel);
  }
  for(const dir of [-1,1]){
    const x=dir*(r-6);
    pennant(p,x,-height-12,31,dir===-1?enamel:'#c33427',-dir);
    duct(p,x,-4,5,height+12);
  }
  if(mechanics) {
    // Tall announcing booth with angled sunshades.
    const y=-height-5;
    box(-26,y-27,52,29,plum);
    box(-24,y-25,48,21,'#e89854');
    box(-23,y-21,46,13,plum);
    for(let i=-20;i<=20;i+=10){
      box(i-2,y-19,7,9,'#27637b');
      line(i-2,y-16,i+2,y-19,1,turquoise);
    }
    box(-30,y-27,60,5,rust); box(-30,y-27,60,2,ivory);
    duct(p,14,y-28,3,16,steel);
    box(-10,y-45,2,18,plum);box(-16,y-42,14,2,honey);
    for(let i=-1;i<=1;i++)oval(i*9,y+1,3,3,i===1?turquoise:amber);
  } else {
    // Tensioned canopy anchored to the upper rail, in three canvas bays.
    const span=Math.floor(r*.57);
    for(let j=-1;j<=1;j++){
      const x=j*span;
      const color=j%2===0?'#b4312a':enamel;
      for(const dir of [-1,1])box(x+dir*(span/2-1),-height-19,2,37,plum);
      for(let i=0;i<span;i++){
        const drop=round(Math.sin(i*Math.PI/span)*7);
        const u=x+i-span/2,b=-height-18+drop;
        box(u,b,1,15,color);
        bar(u,b,1,ivory);
        box(u,b+12,1,3,plum);
        if(i%11===1||i%11===2)box(u,b+1,1,11,'#ffffff3c');
        if(i%5<3)box(u,b+15,1,3,honey);
      }
    }
    if(upper) {
      pennant(p,-span/2,-height-16,26,'#d54126');
      pennant(p,span/2,-height-16,26,enamel);
    }
  }
}

function hangar(p,r,h,workshop) {
  const {box,bar,oval,line,random}=p;
  const deck=-h+4;
  const radius=r-6;
  oval(0,deck,radius,radius*.79,plum);
  oval(0,deck,radius-1,radius*.79-1,'#a55236');
  oval(-2,deck-2,radius-4,radius*.76,'#dd8b47');
  oval(-7,deck-6,radius-10,radius*.62,'#ffc471');
  oval(-11,deck-10,radius-18,radius*.48,'#ffe5a0');
  box(-radius,deck,radius*2,h-10,plum);
  box(-radius+1,deck,radius*2-2,h-13,brass);
  box(-radius+2,deck,radius*1.35,h-16,'#f3a55d');
  box(-radius+3,deck,radius*2-6,3,honey);
  for(let i=0;i<90;i++)bar(-radius+5+random(2*radius-14),deck+random(h-17),1+random(4),
    i%2?'#7733395e':'#f5c57d9c');
  const radiusDoor=workshop?21:13;
  for(const [delta,tone] of [[4,ivory],[2,rust],[0,plum]]){
    const a=radiusDoor+delta;
    oval(0,-26,a,a,tone);
    box(-a,-26,a*2+1,18,tone);
  }
  for(let i=-radiusDoor+2;i<radiusDoor-1;i+=4)box(i,-24,2,14,'#754044');
  bar(-radiusDoor,-19,radiusDoor*2,honey);
  for(const x of [-r+6,r-6])duct(p,x,-5,5,h-2);
  if(workshop) {
    for(let i=0;i<4;i++) {
      const x=-23+i*15;
      box(x,deck+8,10,15,plum);
      box(x+1,deck+9,8,7,enamel);
      bar(x+1,deck+9,6,turquoise);
    }
    for(const dir of [-1,1])turbine(p,dir*22,-24,12,steel);
    pennant(p,17,deck+4,58,enamel);
  } else {
    duct(p,-23,deck+2,6,35,steel);
    line(-25,deck-20,-9,deck-7,1,plum);
    for(const x of [-24,24]){
      box(x-4,-35,9,12,plum);box(x-3,-34,6,7,enamel);
      bar(x-3,-34,6,turquoise);
    }
    // A slim condenser with lateral vanes.
    duct(p,29,-10,5,h+23,steel);
    for(let i=0;i<5;i++){
      bar(19,deck-24-i*4,20,plum);
      bar(20,deck-25-i*4,18,ivory);
    }
    box(28,deck-54,2,14,plum);
  }
}

function mesa(p,r,h,tall) {
  const {box,bar,band,random}=p;
  const n=tall?7:3;
  const span=round((2*r-5)/n);
  for(let i=0;i<n;i++) {
    const u=-r+i*span+span/2+2;
    const rise=h+random(tall?27:46);
    const w=round(span/2)+2;
    band(u,-rise,w,rise-3,5,plum);
    band(u,-rise+2,w-1,rise-7,5,rust);
    for(let j=0;j<w*1.5;j+=3) {
      box(u-w+j+2,-rise+5,3,rise-11-random(6),random(2)?'#c75c38':'#dc7941');
    }
    for(let j=0;j<5;j++)bar(u-w+1,-rise+9+round(j*(rise-16)/5),w*2-2,'#7f3543');
    band(u-1,-rise+1,w-1,9,3,'#f39443');
    bar(u-w+3,-rise+2,w*2-5,ivory);
  }
  for(let i=0;i<11;i++) {
    const x=random(2*r-21)-r+10;
    const k=6+random(7),height=6+random(23);
    band(x,-height-3,k,height,3,'#743437');
    band(x-1,-height-3,k-2,height-3,3,random(2)?'#b34930':'#dd7136');
    box(x-k+2,-height-1,k*.55,height-7,'#eb9144');
    bar(x-k+3,-height-2,k*2-7,honey);
  }
  for(let j=0;j<r/2;j++){
    const u=random(2*r-9)-r+4,v=-random(7)-2;
    box(u,v,4,3,plum);
    bar(u,v,4,honey);
  }
}

function espaBuilding(p,id,r,h) {
  const {box,bar,band,oval,line}=p;
  adobe(p,0,0,r,h,Math.min(11,round(h*.25)));
  switch(id) {
    case 'terraces': grandstand(p,r,true,false); break;
    case 'south': grandstand(p,r,false,false); break;
    case 'lookout': grandstand(p,r,true,true); break;
    case 'dome': case 'workshop': hangar(p,r,h,id==='workshop'); break;
    case 'mesa': case 'fins': mesa(p,r,h,id==='fins'); break;
    case 'pylon':
      duct(p,0,-12,12,96,steel);
      for(let i=0;i<3;i++){
        const y=-42-i*19;
        box(-17,y-5,34,11,plum);
        box(-16,y-4,32,8,brass);
        for(const x of [-9,0,9])oval(x,y,3,3,i?amber:turquoise);
      }
      duct(p,0,-100,5,19);
      pennant(p,0,-116,22,'#cd3422');
      break;
    case 'engine':
      duct(p,0,-17,13,45,steel);
      box(-12,-54,25,11,'#e03d25');bar(-12,-53,25,honey);
      turbine(p,0,-22,15,amber);
      for(const x of [-17,16])box(x,-41,2,22,plum);
      break;
    case 'jets':
      // Separate pods on blocks, linked only by their slack service hoses.
      for(let i=-24;i<=24;i++) {
        const y=-28+Math.sin((i+24)/48*Math.PI)*9;
        box(i,y,1,3,plum);bar(i,y,1,turquoise);
      }
      for(const x of [-32,32]){
        duct(p,x,-14,18,48,enamel);
        box(x-16,-54,32,8,amber);bar(x-16,-53,32,ivory);
        turbine(p,x,-24,20,'#db572d');
      }
      break;
    case 'paddock':
      for(let i=0;i<3;i++){
        const x=-19+i*19;
        duct(p,x,-13,9,59-i*6,i===1?rust:steel);
        turbine(p,x,-19,8,honey);
      }
      pennant(p,-16,-63,33,'#b52e28');
      break;
    case 'tanks':
      for(const x of [-11,0,11])duct(p,x,-7,5,x?26:34,steel);
      break;
    case 'stall':
      box(-23,-58,46,46,plum);
      for(let k=0;k<6;k++){
        const x=-24+8*k;
        box(x,-65,8,24,k%2?ivory:'#c53c31');
        box(x+1,-41,6,4,k%2?honey:rust);
        bar(x,-62,8,honey);
      }
      for(const x of [-21,21])line(x,-49,x,-11,2,honey);
      for(const x of [-12,0,12])duct(p,x,-16,5,14,enamel);
      band(0,-18,24,9,2,brass);
      bar(-23,-17,46,honey);
  }
}
function passage(p,r,h,desert,open) {
  const {box,bar,oval,line,band}=p;
  const tone=desert?plum:navy;
  const indicator=open?'#70ffd4':'#ffb04b';
  if(open){
    box(-r+9,-h+3,2*r-18,h-5,desert?'#e7a058':'#90dc9b');
    for(let i=0;i<3;i++){
      const y=-h+4+5*i;
      line(-6,y,0,y-3,2,tone); line(0,y-3,6,y,2,tone);
    }
  } else if(desert){
    band(0,-29,r-2,26,3,plum);
    band(0,-27,r-3,20,3,rust);
    for(let i=-r+7;i<=r-12;i+=9)line(i,-23,i+8,-11,4,honey);
    box(-r+3,-8,2*r-6,2,steel);
  } else {
    ledge(p,0,0,r,h,5);
    for(let j=-2;j<=2;j++){
      const x=j*10;
      oval(x,-17,6,9,navy);
      box(x-6,-17,13,13,navy);
      oval(x,-17,5,8,'#94cbbd');
      box(x-5,-17,11,11,'#94cbbd');
      box(x-3,-22,3,14,salt);
      box(x+3,-17,2,9,'#438a9a');
    }
  }
  for(const dir of [-1,1]){
    const x=dir*(r-5);
    if(desert)duct(p,x,-2,5,32,steel);
    else {
      box(x-5,-32,11,29,navy);box(x-4,-32,9,27,'#70a4a9');box(x-3,-32,4,26,salt);
      bar(x-4,-15,9,turquoise);
    }
    oval(x,-33,6,6,tone);oval(x,-33,4,4,indicator);bar(x-2,-35,4,salt);
  }
  if(!open){
    oval(0,-23,6,7,tone); oval(0,-23,4,5,indicator);oval(0,-23,2,3,tone);
    box(-7,-22,15,12,tone);box(-5,-21,11,9,indicator);box(-1,-18,3,4,tone);
  }
}

// Sprite caches are limited to the currently rendered world. Walkable rims
// and impassable water are floor-height and never disappear behind a walker.
const layers=new WeakMap();
function prop(ctx,district,landmark,time,{player,reducedMotion=false}={}) {
  const {id,x,y,w,h,opened}=landmark;
  if(id==='horizon')return;
  const desert=district.universe==='Star Wars';
  const pool=id.startsWith('pool-');
  const r=round(w/4), depth=round(h/2);
  const margin=14, top=pool?depth+2:depth+98;
  let cache=layers.get(ctx);
  if(!cache||cache.desert!==desert) {
    cache={desert,images:new Map()};
    layers.set(ctx,cache);
  }
  const key=id+(opened?'/open':'');
  function paint(c) {
    const p=pen(c,x*1024+y);
    if(id==='pass')passage(p,r,depth,desert,opened);
    else if(desert)espaBuilding(p,id,r,depth);
    else namekBuilding(p,id,r,depth);
  }
  let image=cache.images.get(key);
  if(!image){
    image=ctx.canvas?.ownerDocument?.createElement('canvas');
    if(image){
      image.width=2*(r+margin);
      image.height=top+5;
      const art=image.getContext('2d');
      if(art){
        art.translate(r+margin,top);
        paint(art);
        cache.images.set(key,image);
      }else image=null;
    }
  }
  ctx.save();
  ctx.translate(x,y+FOOT);
  const lift=id==='pass'?44:id==='tanks'?41:145;
  if(player&&!pool&&!opened&&Math.abs(player.x-x)<w/2+14&&player.y<y+h/2&&player.y>y-h/2-lift)
    ctx.globalAlpha*=.4;
  ctx.translate(0,h/2);
  ctx.scale(2,2);
  ctx.imageSmoothingEnabled=false;
  if(image)ctx.drawImage(image,-r-margin,-top);
  else paint(ctx);
  const tick=reducedMotion?0:time;
  if(pool) {
    for(let i=0;i<10;i++){
      const t=(tick*.35+i*.17)%1;
      const u=round(Math.sin(i*9.24)*r*.69+t*5);
      const b=-9-Math.floor((i*71)%(depth-19));
      ctx.fillStyle=t<.5?'#e9ffe286':'#77ffeb87';
      ctx.fillRect(u,b,round(10*Math.sin(t*Math.PI)),1);
      if(t<.18)ctx.fillRect(u+2,b-2,1,5);
    }
  } else if(id==='pylon'||id==='pass'){
    ctx.fillStyle=opened?'#d3ffe6':'#fff4cd';
    if(Math.cos(tick*3)>.25){
      if(id==='pass')for(const dir of [-1,1])ctx.fillRect(dir*(r-5)-2,-34,5,3);
      else for(const x of [-9,0,9])ctx.fillRect(x-1,-77,3,3);
    }
  }
  ctx.restore();
}

function air(ctx,district,layout,time,{reducedMotion=false}={}) {
  const desert=district.universe==='Star Wars';
  const t=reducedMotion?0:time;
  ctx.save();
  for(let i=0;i<140;i++){
    const life=(i*.373+t*.18)%1;
    const x=round(((i*239+t*(desert?58:14))%district.worldW)/2)*2;
    const y=round((135+(i*421)%(district.worldH-149)-life*(desert?12:42))/2)*2;
    ctx.fillStyle=desert?'#ffde91':'#d7ffaf';
    ctx.globalAlpha=Math.sin(life*Math.PI)*.68;
    ctx.fillRect(x,y,desert?8+i%17:3,2);
    if(desert&&i%3===0)ctx.fillRect(x-13,y+4,12,2);
    if(!desert&&i%5===0)ctx.fillRect(x-2,y-2,2,5);
  }
  ctx.restore();
}

const namekArt={
  hearth:'Foyer du lagon. Coque ovoïde blanc nacré, ombres bleu ardoise, deux pointes latérales, hublot turquoise, baies verticales ambrées et porte en retrait sur trois marches.',
  lookout:'Plateau des trois soleils. Trois tables de calcaire en escalier, gazon bleu-vert retombant sur leurs lèvres, escalier axial, trois petites vasques dorées entre deux arbres bleus.',
  cottage:'Refuge du sentier haut. Petite maison arrondie légèrement déportée vers la droite. À gauche, un arbre à fût ocre grêle et houppier bleu d’azur.',
  nursery:'Maison des pousses. Coque blanche à deux pointes et fenêtres miel devant une couronne de feuillage turquoise, seuil en pierre sur un socle de prairie.',
  'pool-mirror':'Lagune du foyer. Eau outremer à contre-jour, couronne de hauts-fonds menthe et reflet blanc interrompu par les rides du vent. La profondeur commence au bord bleu.',
  'pool-crescent':'Lagune de l’isthme. Long bassin sud. Rochers à fleur d’eau, reflet de coque morcelé en filets horizontaux, trois éclats jaune citron.',
  'pool-east':'Lagune des roches. Large dalle d’eau azur sertie de deux lignes de mousse claire. Des galets forment une lèvre sombre au premier plan.',
  'pool-south':'Lagune basse. Bassin allongé bordé de joncs, haut-fond vert sur le bord nord et eau sombre vers le sud.',
  'pool-west':'Lagune profonde. Pièce d’eau presque carrée, bancs d’écume et trois petits soleils reflétés en décalage sur le bleu profond.',
  'pool-north':'Lagune haute. Long miroir cyan sous le panorama, roches basses et reflets parallèles au sentier.',
  elder:'Arbre ancien. Haut tronc miel segmenté, fourche sous une grande sphère de petites feuilles bleu paon éclairées au sommet.',
  jade:'Bosquet du récif. Trois troncs annelés de hauteurs différentes et houppiers presque ronds au-dessus de la prairie émeraude.',
  twins:'Les deux pousses. Deux arbres à houppier bleu sur un même îlot calcaire, le plus petit tourné vers l’est.',
  bud:'Jeune arbre du gué. Courte tige d’or au centre d’un socle de roche bleue et deux bourgeons corail à son pied.',
  ridge:'Crête du puits. Trois promontoires en retrait progressif avec un œil d’eau turquoise ceint de blanc au sommet.',
  stone:'Pierre du cap. Deux étages de calcaire aux arêtes de jade, surmontés d’un unique arbre à fût incliné.',
  pass:'Passe des coques. Fermée, cinq plaques calcaires arrondies entre deux piliers et voyants ambrés. Ouverte, plaques escamotées, témoins menthe sur les piliers et chevrons au sol.'
};
const espaArt={
  terraces:'Grand virage. Sept gradins incurvés, escaliers radiaux, arcades ombragées à la base, toiles bleu paon et vermillon tendues entre quatre mâts.',
  lookout:'Tribune des mécaniciens. Cabine surélevée à cinq vitres bleues, toit en débord, instruments et antenne au-dessus de gradins en éventail.',
  dome:'Atelier à coupole. Dôme sable pâle, épaisse porte cintrée, deux niches bleues, condenseur effilé à ailettes sur le côté droit.',
  engine:'Moteur au premier plan. Turbine verticale posée sur berceau, carter rouge, entrée circulaire profonde et dix ailettes d’acier.',
  jets:'Banc de réglage. Deux nacelles bleu pétrole décalées de la piste, cerclages orangés et gros moyeux. Un câble souple turquoise les relie en courbe basse.',
  south:'Tribune basse. Quatre rangées de sièges sous trois travées de toile bicolore. Une galerie en adobe longe le pied des gradins.',
  paddock:'Parc des pièces. Trois corps de turbine dressés en quinconce, clapets en bronze, fanion rouge sur le plus haut.',
  workshop:'Remise du canyon. Rotonde avec ferrures, quatre fenêtres à reflets azur et deux turbines encadrant le portail. Fanion turquoise au sommet.',
  tanks:'Collecteurs du couloir intérieur. Trois petits cylindres d’acier sombre, colliers de cuivre et bouchons clairs sur dalle de grès.',
  stall:'Échoppe des pièces. Toile rayée écrue et rouge, comptoir en terre et rangée de flacons de métal bleui.',
  pylon:'Mât de départ. Trois rampes de feux, fût annelé en acier, fanion rouille et collerettes d’argile.',
  fins:'Éperons du nord. Sept masses de grès verticales aux sommets horizontaux. Les strates rouges sont tranchées de lumière sur le haut gauche.',
  mesa:'Butte méridionale. Trois colonnes ocre à arêtes sombres, éclats de schiste et rebord illuminé.',
  pass:'Barrière des ateliers. Fermée, traverse rouge à bandes dorées et verrou entre vérins métalliques. Ouverte, traverse rentrée dans le sol et balises vertes sur les deux montants.'
};
export default {
  'Dragon Ball Z':{
    plan:namekPlan,ground,prop,air,sprites:namekArt,
    brief:'Les trois soleils. Sur un ciel vert en strates, trois disques ivoire de diamètres différents au-dessus de falaises tabulaires bleues et de bosquets sphériques. Sur Namek, le haut sentier serpente entre lagunes et plateaux de calcaire. Deux gués contournent les maisons à coque blanche. Le passage des relais mène du platier au récif entre le foyer et le belvédère des trois soleils. À l’ouest le sentier se divise autour de la petite maison. En contrebas, un isthme étroit sépare la crête et la lagune méridionale.'
  },
  'Star Wars':{
    plan:espaPlan,ground,prop,air,sprites:espaArt,
    brief:'Ciel des deux soleils. Deux astres décalés de tailles différentes sur des bandes rose, ocre et or. Trois rangs de mesas et de coupoles rythment l’horizon. À Mos Espa, une piste encaissée revient en épingle au pied de la tribune des mécaniciens. La ligne de chronométrage coupe les traces de patins devant les gradins. Le couloir des ateliers traverse les stands et rejoint, après ouverture de la barrière, la longue droite du nord entre deux parois de grès. Deux ombres s’étirent derrière chaque obstacle.'
  }
};
