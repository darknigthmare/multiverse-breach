// Three independent walks in the Cité. The names and moods come from the
// district catalogue. Paths, silhouettes and painted surfaces are original.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function burg() {
  // A low bench on the south side. Two staircases and a steep ascent
  // through the tenements lead to the northern battlement.
  const ledge = [[180,245],[298,245],[413,360],[529,360],[688,201],[828,201],
    [933,306],[1120,306],[1250,176],[1365,176],[1499,310],[1655,310],[1740,245]];
  return {
    landmarks: [
      block('gulf','plinth',952,47,1904,94),
      block('west-tower','stacks',243,415,131,197),
      block('abbey','stacks',510,468,216,103),
      block('barbican','stacks',830,443,238,140),
      block('ruin','stacks',1122,437,174,157),
      block('trench','plinth',1343,301,89,101),
      block('watch','stacks',1535,425,228,129),
      block('manor','kiosk',1112,168,113,102),
      block('chimney','kiosk',560,172,105,114),
      block('cinders','kiosk',260,635,85,91),
      block('moat','plinth',550,916,246,85),
      block('roofs','stacks',1229,918,307,115),
      block('well','kiosk',1497,924,68,67),
      block('winch','stacks',1643,655,77,145),
      block('pass','gate',1740,655,116,43),
      block('chain','stacks',1836,655,76,145)
    ],
    paths: [
      path('wall-walk',63,...ledge),
      path('ash-stairs',53,[688,201],[665,224],[665,557]),
      path('pilgrims',80,[180,245],[104,321],[104,525],[147,568],[1250,568],[1365,508],[1550,508],[1740,565]),
      path('militia',50,[413,360],[350,423],[350,568]),
      path('loophole',52,[996,306],[996,568],[996,690],[925,761],[820,761]),
      path('old-toll',67,[1740,245],[1740,812]),
      path('shrines',73,[1740,812],[430,812],[330,712],[330,568]),
      path('burnt-stair',56,[104,525],[104,810],[334,1040],[1740,1040],[1740,812]),
      path('ash-ladder',56,[581,812],[400,812],[400,1040]),
      path('new-toll',55,[1550,508],[1550,812]),
      path('graves',45,[1397,812],[1397,1040]),
      path('furnace-lane',54,[1250,176],[1250,568],[1250,812]),
      path('hearth',93,[820,568],[820,1040]),
      path('buttress',49,[104,810],[430,812]),
      path('refuge',44,[665,557],[665,714],[712,761],[820,761])
    ],
    sites: [site('A',180,245,'Guet des cendres','Ash watch'),site('B',1740,1040,'Porte des caves','Cellar gate')],
    flow: run(...STREET_ROUTES['Dark Souls'].slice(3),ledge[2],ledge[4],ledge[6],ledge[8],ledge[10])
  };
}

function castle() {
  // Twin staircases circle the centre court. The west postern is a
  // shortcut between the scriptorium and a little headland.
  const salt = [[180,245],[349,245],[493,101],[660,101],[660,249],[956,249],
    [1224,249],[1224,101],[1387,101],[1531,245],[1740,245]];
  return {
    landmarks:[
      block('surf','plinth',955,26,1910,52),
      block('pillar','stacks',88,439,77,134),
      block('pass','gate',180,439,104,46),
      block('crypt','stacks',282,439,83,134),
      block('cove','plinth',515,400,172,173),
      block('basilica','stacks',850,430,330,162),
      block('organ','stacks',1157,423,146,177),
      block('vestry','kiosk',1470,401,218,131),
      block('spire','stacks',937,119,204,82),
      block('garden','planter',191,697,90,116),
      block('wall','stacks',1630,692,125,155),
      block('archive','kiosk',1657,397,62,126),
      block('rose','planter',587,912,177,106),
      block('tide','plinth',1225,915,256,102),
      block('reliquary','kiosk',1520,927,123,86)
    ],
    paths:[
      path('archangel',65,...salt),
      path('scarlet',111,[850,553],[850,815],[820,845],[820,1040]),
      path('mosaic',82,[180,556],[640,556],[820,736],[1000,556],[1490,556],[1607,488],[1740,488]),
      path('pediment',64,[640,556],[1000,556]),
      path('west-flight',53,[660,249],[637,272],[637,556]),
      path('east-flight',53,[1224,249],[1298,323],[1298,556]),
      path('postern',48,[180,245],[180,556]),
      path('organ-walk',57,[349,245],[376,272],[376,556],[376,812]),
      path('butler',61,[1740,245],[1740,1040]),
      path('north-cloister',56,[180,556],[72,664],[72,930],[182,1040],[1740,1040]),
      path('south-cloister',67,[72,930],[211,930],[376,812],[1740,812]),
      path('salt-steps',55,[455,812],[455,1040]),
      path('mirrors',53,[1350,556],[1406,612],[1406,1040]),
      path('vespers',43,[1232,556],[1232,694],[1114,812]),
      path('procession',46,[820,736],[640,736],[460,556])
    ],
    sites:[site('A',1740,245,'Escalier des vitraux','Glass stair'),site('B',182,1040,'Promontoire des marées','Tide overlook')],
    flow:run(...STREET_ROUTES['Devil May Cry'].slice(3),salt[2],salt[4],salt[5],salt[6],salt[8])
  };
}

function bastion() {
  // An octagonal transfer yard. Narrow inspection lanes loop round each
  // half of the pumping station while the lower trench cuts across the yard.
  const gantries = [[180,245],[297,245],[297,170],[540,170],[540,287],[756,287],[839,204],
    [1037,204],[1112,279],[1239,279],[1371,147],[1553,147],[1651,245],[1740,245]];
  return {
    landmarks:[
      block('slag','plinth',921,49,1842,98),
      block('train','kiosk',285,417,179,174),
      block('intake','turbine',579,443,200,147),
      block('crusher','stacks',933,435,229,157),
      block('conduit','turbine',1199,436,153,155),
      block('crack','plinth',1488,401,176,136),
      block('bore','turbine',1193,172,148,74),
      block('pipes','turbine',286,674,119,152),
      block('sink','plinth',602,904,269,82),
      block('spill','plinth',1262,915,362,97),
      block('power','kiosk',1627,907,106,108),
      block('relay','kiosk',316,938,69,117),
      block('pillar','turbine',1648,587,76,147),
      block('pass','gate',1740,587,104,48),
      block('piston','turbine',1832,587,76,147)
    ],
    paths:[
      path('compressor',68,...gantries),
      path('level-3',67,[180,245],[118,307],[118,944],[214,1040],[1740,1040],[1740,245]),
      path('lift',86,[118,557],[1321,557],[1394,630],[1503,630],[1503,812],[1740,812]),
      path('ring',71,[430,557],[430,687],[555,812],[1191,812],[1321,682],[1321,557]),
      path('gantry-2',57,[297,245],[430,245],[430,557]),
      path('gantry-3',60,[756,287],[756,557]),
      path('gantry-4',60,[1112,279],[1080,311],[1080,557]),
      path('gantry-5',54,[1239,279],[1321,361],[1321,557]),
      path('funnel',62,[1651,245],[1651,483],[1565,483],[1503,630]),
      path('cut',83,[118,812],[1503,812]),
      path('bridge',71,[756,557],[756,696],[820,760],[820,1040]),
      path('iron',52,[405,812],[405,1040]),
      path('servo',52,[1503,812],[1503,1040]),
      path('yard',57,[820,760],[975,760],[1103,632],[1103,557]),
      path('return',51,[1503,716],[1740,716])
    ],
    sites:[site('A',1740,245,'Quai sous pression','Pressure berth'),site('B',214,1040,'Paroi de confinement','Containment wall')],
    flow:run(...STREET_ROUTES['Doom'].slice(3),gantries[1],gantries[3],gantries[5],gantries[7],gantries[10])
  };
}

const tau = Math.PI*2;
const coal = '#16161d', ember = '#fc7b3b', flax = '#ffd780';
const wine = '#49162b', night = '#101125', red = '#bf2241', moon = '#ffe4ae', aqua = '#71faf4';
const iron = '#150f12', steel = '#786860', lava = '#ff4a14', zinc = '#c9b29a';

function seed(n) {
  let s=n|0;
  return () => {
    s=Math.imul(s,1664525)+1013904223|0;
    return (s>>>0)/4294967296;
  };
}
function box(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
}
function shape(c,vertices,fill,edge,width=1) {
  c.beginPath();
  for(const [x,y] of vertices) c.lineTo(x,y);
  c.closePath();
  if(fill) { c.fillStyle=fill; c.fill(); }
  if(edge) { c.lineWidth=width; c.strokeStyle=edge; c.stroke(); }
}
function line(c,path,color,w) {
  c.beginPath();
  for(const [x,y] of path) c.lineTo(x,y);
  c.strokeStyle=color;
  c.lineWidth=w;
  c.stroke();
}
function oval(c,x,y,r,h,fill,edge,width=1) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(fill) { c.fillStyle=fill; c.fill(); }
  if(edge){ c.strokeStyle=edge;c.lineWidth=width;c.stroke(); }
}
function aura(c,x,y,r,color) {
  const bloom=c.createRadialGradient(x,y,0,x,y,r);
  bloom.addColorStop(0,color);
  bloom.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,bloom);
}
function face(c,x,y,w,h,bg,hi,lo) {
  box(c,x,y,w,h,bg);
  box(c,x,y,w,2,hi);box(c,x,y,2,h,hi);
  box(c,x+w-2,y,2,h,lo);box(c,x,y+h-2,w,2,lo);
}
function bevel(c,x,y,w,h,k,fill,edge,lw=2) {
  shape(c,[[x+k,y],[x+w-k,y],[x+w,y+k],[x+w,y+h-k],[x+w-k,y+h],[x+k,y+h],[x,y+h-k],[x,y+k]],fill,edge,lw);
}
function masonry(c,x,y,w,h,tile,palette,n) {
  const rand=seed(n);
  const hh=Math.round(tile*.56);
  box(c,x,y,w,h,palette[0]);
  for(let row=0; row*hh<h; row++) {
    for(let i=-(row%2)*tile/2;i<w;i+=tile) {
      const col=Math.max(i,0), iw=Math.min(i+tile,w)-col;
      const ih=Math.min(hh,h-row*hh);
      const ix=x+col, iy=y+row*hh;
      if(iw<4||ih<3) continue;
      const paint=palette[1+Math.floor(rand()*(palette.length-1))];
      box(c,ix+1,iy+1,iw-1,ih-1,paint);
      box(c,ix+1,iy+1,iw-3,1,'#ffeece44');
      box(c,ix+1,iy+ih-1,iw-1,1,'#15141c61');
      if(rand()<.38) box(c,ix+rand()*iw*.55+1,iy+rand()*(ih-3)+1,iw*.3,2,'#0c0c142b');
      if(rand()<.15) box(c,ix+1,iy+1,3,2,palette[0]);
    }
  }
}

const stone=[coal,'#55504b','#635d55','#58534e','#4d4a47','#6e6453','#4e4b46'];
const obsidian=[night,'#383646','#464151','#3f3d54','#51475b','#443950','#4a3e4c'];

// Where two streets meet, keep interior striping and brass studs out of
// the crossing. Painting the core and its extension together hides joins.
function avenues(c,layout,style) {
  const palette=[
    ['#1e1d1b','#9c8158','#413932','#76644e','#a79270'],
    ['#121325','#b3834d','#411726','#85203c','#ec9b54'],
    ['#160e13','#d77b30','#272429','#4c4844','#ffcb6a']
  ][style];
  const [cut,rail,dark,paint,hue]=palette;
  c.lineCap=c.lineJoin='round';
  for(const [color,d] of [[cut,12],[rail,7],[dark,3],[paint,-7]]) {
    for(const road of layout.paths) line(c,road.points,color,road.width+d);
  }
  const joins=[];
  for(const {points,width} of layout.paths) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      const d=Math.hypot(u-x,v-y);
      if(d>0) joins.push({x,y,dx:(u-x)/d,dy:(v-y)/d,d,width});
    }
  }
  const rand=seed(773);
  for(const seg of joins) {
    const {x,y,dx,dy,d,width}=seg, r=width/2-6;
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    for(let t=12;t<d;t+=style===0?16:24) {
      const tx=x+dx*t, ty=y+dy*t;
      if(joins.some(s=>{
        if(s===seg) return false;
        const u=tx-s.x,v=ty-s.y,q=Math.max(0,Math.min(s.d,s.dx*u+s.dy*v));
        return (u-s.dx*q)**2+(v-s.dy*q)**2<(s.width*.56)**2;
      })) continue;
      if(style===0) {
        box(c,t,-r,1,2*r,'#2c23297c');
        box(c,t+1,-r,1,2*r,'#f1cb9839');
        for(let y=-r+rand()*24; y<r;y+=23) {
          box(c,t+1,y,15,1,'#18172095');
          box(c,t+1,y-6,14,6,rand()<.5?'#cebb8f24':'#0904171a');
        }
      } else if(style===1) {
        shape(c,[[t-6,0],[t,-4],[t+6,0],[t,4]],'#de6f6755');
        for(const y of [r-5,4-r]) {
          box(c,t-12,y,24,1,hue);
          shape(c,[[t-5,y],[t,y-3],[t+5,y],[t,y+3]],hue);
        }
      } else {
        box(c,t,-r,2,r*2,iron);
        box(c,t+2,-r,1,r*2,'#e5e0bb70');
        for(const y of [r-6,3-r]) {
          box(c,t+4,y,16,5,cut);
          box(c,t+6,y+1,12,2,(t%72)===12?hue:'#ff613a');
        }
        for(const y of [r-9,9-r]) box(c,t+6,y,15,1,zinc+'5a');
      }
    }
    c.restore();
  }
}

function court(c,x,y,r,style) {
  c.save();
  c.translate(x,y);c.scale(1,.66);
  if(style===2) {
    c.scale(r/100,r/100);
    bevel(c,-100,-100,200,200,53,'#544641',iron,8);
    bevel(c,-91,-91,182,182,47,'#473f3d','#ec701f',3);
    bevel(c,-69,-69,138,138,32,'#393337',iron,6);
    box(c,-3,-69,6,138,iron);
    for(let i=0;i<4;i++) {
      hazard(c,-35,-89,70);
      for(const u of [-73,56]) face(c,u,-65,17,8,aqua,zinc,iron);
      c.rotate(tau/4);
    }
    for(const sign of [-1,1]) {
      for(let y=-30;y<=30;y+=12) box(c,sign<0?-56:13,y,43,6,iron);
      for(const y of [-55,45]) face(c,sign<0?-36:15,y,21,11,'#817067',zinc,iron);
    }
    c.restore();
    return;
  }
  const outline=style===0?coal:night;
  const gold=style===1?'#eec18f':'#b69661';
  const base=style===1?'#43182e':'#57534a';
  oval(c,0,0,r+4,r+4,base,outline,9);
  for(const ratio of [1,.88,.79,.51]) oval(c,0,0,r*ratio,r*ratio,null,gold,ratio===1?5:1.75);
  for(let i=0;i<32;i++) {
    box(c,-2,r*.89,4,r*.1,outline);
    if(i%2===0) {
      if(style===0) line(c,[[0,r*.5],[0,r*.79]],'#221b1d',2);
      if(style===1) shape(c,[[-10,r*.37],[0,r*.78],[10,r*.37],[0,r*.45]],'#8a2744',gold,1.7);
      oval(c,0,r*.835,2,2,gold);
    }
    if(i%4===0) shape(c,[[0,0],[-8,r*.25],[0,r*.49],[8,r*.25]],gold);
    c.rotate(tau/32);
  }
  if(style===1) {
    oval(c,0,0,r*.34,r*.34,null,moon,2);
    for(let i=0;i<6;i++) {
      oval(c,0,r*.17,r*.17,r*.17,wine+'9b',gold,1.8);
      c.rotate(tau/6);
    }
  }
  c.restore();
}

function relief(c,b,style) {
  const {w,h,x,y}=b;
  const colors=[
    ['#2b2726','#130f19','#756858','#4a4442','#302e2b'],
    ['#457795','#17284c','#77b6c1','#477b97','#304e71'],
    ['#fe7220','#9c1511','#ffb627','#fa3a0c','#5a2016']
  ][style];
  const [bg,abyss,edge,rock,tone]=colors;
  const rand=seed(x+y);
  c.save();c.translate(x-w/2,y-h/2);c.beginPath();c.rect(0,0,w,h);c.clip();
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,bg);g.addColorStop(.85,abyss);
  box(c,0,0,w,h,g);
  if(style===0) {
    for(let i=0;i<w/3;i++) {
      const u=rand()*w,v=rand()*h*.66;
      const color=v<h*.3?'#3e3b37':'#242127';
      box(c,u,v,12,h,color);
      shape(c,[[u-2,v],[u+5,v-11],[u+15,v]],color);
      if(rand()<.35) box(c,u+4,v+5,3,6,'#eb9d4c86');
    }
  } else {
    for(let i=0;i<w*h/140;i++) {
      const u=rand()*w,v=rand()*h;
      const color=style===1?(i%4?'#8fdfec75':'#eeffffce'):(i%4?'#ff6523':'#ffc644');
      box(c,u,v,rand()*17+3,i%4?2:4,color);
    }
  }
  for(const sign of [-1,1]) {
    const start=sign===1?0:h;
    for(let i=0;i<w;i+=11) {
      const depth=Math.floor(rand()*20)+8;
      box(c,i,start,12,sign*depth,style===2?iron:tone);
      box(c,i+1,start,10,sign*depth*.78,rock);
      box(c,i+1,start+sign*(depth-4),9,2,edge);
    }
  }
  for(const left of [0,w-6]) box(c,left,0,6,h,tone);
  c.restore();
}

function floor(style) {
  return (c,d,layout)=>{
    const {worldW:w,worldH:h}=d;
    const random=seed(57209);
    c.save();
    if(style===2) {
      box(c,0,0,w,h,'#20171b');
      for(let y=0;y<h;y+=83) for(let x=0;x<w;x+=113) {
        const color=random()>.36?'#363132':'#403536';
        face(c,x+1,y+1,111,81,color,'#6a5046','#251d22');
        if(random()>.35) bevel(c,x+9,y+8,95,67,9,null,iron+'85',2);
        for(const u of [6,104]) for(const v of [5,74]) box(c,x+u,y+v,3,3,zinc+'72');
        if(random()<.18) for(let i=0;i<7;i++) box(c,x+25+i*10,y+28,5,25,iron+'80');
      }
    } else {
      masonry(c,0,0,w,h,style===0?32:48,style===0?stone:obsidian,889);
      if(style===1) {
        for(let y=0; y<h; y+=54) for(let x=0; x<w; x+=48) {
          shape(c,[[x-5,y],[x,y-9],[x+5,y],[x,y+9]],'#211c36','#bc986747');
        }
      }
    }
    c.translate(0,FOOT);
    for(let i=0;i<190;i++) {
      const x=random()*w,y=random()*h;
      aura(c,x,y,90+80*random(),style===0?'#161c1d69':style===1?'#11142e79':'#11091067');
      if(style===0) {
        for(let j=0;j<90;j++) {
          const u=x+random()*100-50, v=y+random()*56-28;
          box(c,u,v,3+random()*11,2+random()*7,j%3?'#28331c77':'#66814564');
        }
      }
    }
    for(const b of layout.landmarks) {
      const radius=Math.min(265,b.w*1.1);
      aura(c,b.x,b.y,radius,'#070814fa');
      if(!b.id.startsWith('outer-') && b.kind==='plinth') relief(c,b,style);
    }
    avenues(c,layout,style);
    const courts=[
      [[820,759,101],[350,568,46],[1250,812,55]],
      [[820,736,145],[376,812,64],[1406,812,62],[956,249,69]],
      [[820,760,119],[430,557,57],[1321,557,60]]
    ][style];
    for(const [x,y,r] of courts) court(c,x,y,r,style);
    if(style===0){
      for(const x of [350,665,996,1250]) {
        for(let j=0;j<10;j++) {
          box(c,x-22,533-j*7,44,4,'#352f2d');
          box(c,x-22,533-j*7,44,2,'#beb099');
        }
      }
    } else if(style===1) {
      for(const x of [637,1298]) {
        for(let j=0;j<18;j++) {
          box(c,x-24,508-j*9,48,7,'#371023');
          box(c,x-24,508-j*9,48,5,red);
          box(c,x-24,508-j*9,48,1,'#f3bf97');
        }
      }
    } else {
      for(const [x,y,s] of [[430,555,-1],[1321,555,1],[118,812,-1],[1503,812,1]]) {
        for(let j=0;j<5;j++) {
          const ox=x+s*(72+j*20);
          line(c,[[ox,y-13],[ox+10*s,y],[ox,y+13]],'#fbc94d88',5);
        }
      }
    }
    for (let i=0;i<13500;i++) box(c,w*random(),h*random()-24,random()*7,2,i%2?'#01031524':'#ffffdb15');
    c.restore();
  };
}

// A ruined watch with stone arrow loops and an open hearth.
function flame(c,x,y,size,phase) {
  c.save();
  c.translate(x,y);
  c.scale(size/24,size/24);
  aura(c,0,-12,60,'#ff76026b');
  const sway=4*Math.sin(phase*4);
  shape(c,[[-12,0],[-10,-19],[-6,-15],[sway-2,-38],[6,-19],[11,-23],[14,-6],[8,1]],'#d84415');
  shape(c,[[-7,1],[-6,-14],[-1,-10],[sway,-29],[6,-9],[9,-4],[5,1]],'#ff9914');
  shape(c,[[-3,1],[0,-14],[4,-3],[3,1]],'#ffeba3');
  c.restore();
}
function crenels(c,x,y,w,rand) {
  const count=Math.floor(w/18);
  const step=w/count;
  face(c,x,y,w,9,'#817768','#b9ac92',coal);
  for(let i=0;i<count;i++) {
    const h=rand()>.24?14:7;
    const px=x+i*step;
    face(c,px,y-h,step*.66,h+3,'#635e53','#c4b799',coal);
    box(c,px+2,y+7,step*.48,11,coal);
    box(c,px+2,y+7,step*.42,9,'#594e41');
  }
}
function tapestry(c,x,y,w,h,shade) {
  box(c,x-4,y,w+8,4,coal);
  shape(c,[[x,y+4],[x+w,y+4],[x+w-1,y+h-5],[x+w*.64,y+h-10],[x+w*.55,y+h],
    [x+w*.34,y+h-6],[x+w*.15,y+h+4],[x,y+h-4]],shade,coal,1.5);
  box(c,x+3,y+6,2,h-15,'#eda467');
  box(c,x+w-5,y+6,2,h-18,'#931f1e');
  shape(c,[[x+w*.5,y+8],[x+w*.71,y+23],[x+w*.5,y+38],[x+w*.29,y+23]],'#ebbd70');
  box(c,x+w*.35,y+4,3,h-10,'#00020f25');
}
function entrance(c,x,y,w,h,edge,stone,light) {
  const r=w/2;
  for(const [offset,color] of [[6,edge],[4,stone],[0,edge]]) {
    oval(c,x,y-h+r,r+offset,r+offset,color);
    box(c,x-r-offset,y-h+r,w+offset*2,h-r,color);
  }
  for(let i=1;i<8;i++) {
    const a=-tau*.5+i*tau/16;
    line(c,[[x+r*Math.cos(a),y-h+r+r*Math.sin(a)],
      [x+(r+7)*Math.cos(a),y-h+r+(r+7)*Math.sin(a)]],edge,1.5);
  }
  const grain=seed(w*11+h);
  for(let u=x-r+3;u<x+r-1;u+=6) {
    const height=h-r+Math.sqrt(Math.max(0,r*r-(x-u)**2))-3;
    box(c,u-1,y-height,5,height,grain()<.5?'#462a24':'#372320');
    box(c,u-1,y-height,1,height,'#9b5b39');
  }
  for(const v of [y-9,y-h*.51]) {
    box(c,x-r,v,w,4,edge);
    for(let i=0;i<w-3;i+=8) box(c,x-r+3+i,v+1,2,2,light);
  }
  box(c,x-1,y-h+4,3,h-4,light);
  box(c,x-r,y-2,w,2,light);
  aura(c,x,y-5,w,light+'47');
}
function moss(c,x,y,w,rand) {
  for(let i=0;i<w/3;i++) {
    const px=x+rand()*w;
    const h=Math.round(4+rand()**3*26);
    box(c,px,y-1,4,h,'#233127');
    box(c,px+1,y-2,3,h*.67,'#454e2b');
    box(c,px+1,y,3,h*.23,'#848747');
  }
}
function turret(c,x,y,w,h,rand,roof) {
  const l=x-w/2;
  box(c,l-2,y-h-2,w+4,h+4,coal);
  masonry(c,l,y-h,w,h,13,stone,w*84+h);
  box(c,l,y-h,w*.17,h,'#ffdaa61e');
  box(c,x+w*.22,y-h,w*.28,h,'#0e101c7b');
  if(roof) {
    shape(c,[[l-8,y-h],[x+5,y-h-w*.83],[l+w+9,y-h]],'#222630',coal,4);
    for(let i=0;i<7;i++) {
      const dx=(w*.58)*(i+1)/7;
      const py=y-h-w*.8*(6-i)/7;
      line(c,[[x-dx+2,py],[x+1,py-3],[x+dx+2,py]],'#5e6267',2);
    }
    box(c,l-7,y-h,w+14,6,coal);
    box(c,x+2,y-h-w*.83-17,3,22,coal);
  } else crenels(c,l-4,y-h,w+8,rand);
  for(let j=0;j<2;j++) {
    const v=y-h*.66+h*j*.38;
    for(const side of [-.25,.25]) {
      box(c,x+w*side-4,v-8,8,19,coal);
      box(c,x+w*side-2,v-5,4,12,rand()<.66?ember:'#211d1a');
      box(c,x+w*side-5,v+11,10,2,'#ac9070');
    }
    face(c,l-1,v+17,w+2,6,'#666055','#8a7f68',coal);
  }
  face(c,l-4,y-8,w+8,9,'#4c433b','#857a68',coal);
  moss(c,l,y-h+3,w*.47,rand);
}
function burgBuilding(c,b) {
  const r=b.w/2;
  const rand=seed(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      turret(c,s*(r-8),0,17,75,rand,false);
      box(c,s*(r-10)-4,-55,8,8,b.opened?'#acdc88':ember);
    }
    if(!b.opened) {
      for(let x=18-r;x<r-14;x+=10) {
        face(c,x,-57,8,55,'#563c27','#9b6e4c',coal);
        shape(c,[[x,-57],[x+4,-70],[x+8,-57]],'#938068',coal);
      }
      for(const y of [-44,-18]) face(c,-r+12,y,b.w-24,7,'#291914','#937351',coal);
    }
  } else if(b.id==='cinders'||b.id==='well') {
    for(let i=0;i<3;i++) {
      oval(c,0,-9-i*9,r-1,12,'#52483b',coal,3);
      oval(c,0,-13-i*9,r-1,11,null,'#a39673',3);
    }
    oval(c,0,-33,r-8,9,coal);
    if(b.id==='cinders') flame(c,0,-31,39,0);
    else {
      for(const x of [-24,21]) box(c,x,-87,6,53,'#392b22');
      shape(c,[[-33,-78],[0,-108],[32,-78]],'#2a3033',coal,3);
      box(c,-1,-79,2,48,'#d4a778');
    }
  } else if(['barbican','watch','abbey','roofs'].includes(b.id)) {
    const main=b.id==='barbican', low=b.id==='roofs';
    const h=main?125:low?62:99;
    masonry(c,-r,-h,b.w,h,16,stone,85);
    for(let x=13-r;x<r-5;x+=22) {
      box(c,x,-h+23,9,25,coal);
      box(c,x+2,-h+27,4,18,rand()<.45?ember:'#372c2c');
      box(c,x-2,-h+48,13,3,'#a29479');
    }
    if(low) {
      for(let i=0;i<4;i++) turret(c,-r+42+i*74,-4,64,i%2?70:53,rand,true);
      return;
    }
    crenels(c,-r,-h,b.w,rand);
    const side=main?69:45;
    for(const s of [-1,1]) {
      const tx=s*(r-side/2);
      turret(c,tx,-3,side,h+(s===-1?64:41),rand,!main);
      tapestry(c,tx-11,-h+8,22,68,main?'#85332a':'#392f34');
    }
    if(main) {
      box(c,-38,-147,76,45,coal);
      masonry(c,-36,-145,72,43,12,stone,48);
      crenels(c,-39,-143,78,rand);
      moss(c,-40,-140,77,rand);
      oval(c,0,-106,20,20,'#33252a',coal,4);
      oval(c,0,-106,14,14,null,'#d0481e',5);
      oval(c,1,-107,14,14,null,'#ffc471',1);
      aura(c,0,-107,45,'#ff4a133e');
    }
    entrance(c,0,-8,main?59:39,main?74:55,coal,'#af9871',flax);
    for(const s of [-1,1]) {
      const x=s*(main?46:32);
      box(c,x-3,-59,6,40,coal);
      box(c,x-7,-53,14,9,'#403127');
      flame(c,x,-54,16,1);
    }
    for(let i=0;i<4;i++)
      face(c,-36-i*4,-12+i*4,72+i*8,6,'#675d50','#c0a986',coal);
  } else if(b.id==='ruin') {
    masonry(c,-r,-82,b.w,79,16,stone,43);
    for(let i=0;i<8;i++) {
      const x=-r+i*22, h=16+Math.floor(61*rand());
      masonry(c,x,-82-h,22,h,14,stone,i+22);
      moss(c,x,-82-h,15,rand);
    }
    entrance(c,-24,-2,50,73,coal,'#827153','#f4842f');
    for(let i=0;i<18;i++) {
      const x=rand()*65,y=-rand()*17;
      face(c,x,y-14,18,13,'#685c4b','#8c856d',coal);
    }
    box(c,47,-39,8,25,coal);flame(c,51,-37,38,5);
  } else turret(c,0,-4,b.w-8,Math.min(149,b.h+17),rand,b.kind==='kiosk');
}

// Rib vaults and luminous scarlet glass at the salt court.
function roseGlass(c,x,y,r) {
  c.save();
  c.translate(x,y);
  oval(c,0,0,r+6,r+6,night,'#8e7358',3);
  oval(c,0,0,r,r,wine,moon,2);
  for(let i=0;i<12;i++){
    shape(c,[[0,-r*.19],[r*.18,-r*.61],[0,-r*.93],[-r*.18,-r*.61]],
      i%3===0?'#64b5ec':'#df2955',night,2);
    line(c,[[0,-r*.42],[0,-r*.7]],i%3===0?'#d8fbff':'#ffaf84',2);
    oval(c,0,-r*.79,2,2,moon);
    c.rotate(tau/12);
  }
  oval(c,0,0,r*.31,r*.31,red,moon,2);
  oval(c,0,0,r*.19,r*.19,'#ffb890');
  aura(c,0,0,r*1.6,'#ff256a4c');
  c.restore();
}
function lancet(c,x,y,w,h,light) {
  const r=w/2;
  for(const [offset,color] of [[5,night],[3,'#93765f'],[0,night]]) {
    const s=r+offset;
    shape(c,[[x-s,y],[x-s,y-h+r*1.6],[x-s*.8,y-h+r*.76],[x,y-h-offset],
      [x+s*.8,y-h+r*.76],[x+s,y-h+1.6*r],[x+s,y]],color);
  }
  for(const sign of [-1,1]) {
    const tx=x+sign*(r*.54);
    const hh=h-r*.98;
    box(c,tx-r*.31,y-hh,r*.62,hh,light);
    shape(c,[[x+sign*2,y-hh],[x+sign*2,y-h+5],[x+sign*(r-1),y-hh]],light);
    box(c,tx-1,y-hh,2,hh,moon);
    for(let i=0;i<3;i++) box(c,tx-r*.33,y-hh+i*(hh/3),r*.76,2,night);
  }
  face(c,x-r-5,y,w+10,5,'#786878','#b8a78a',night);
}
function pillar(c,x,y,w,h) {
  box(c,x-w/2-2,y-h,w+4,h,night);
  box(c,x-w/2,y-h,w,h,'#584655');
  box(c,x-w/2+1,y-h,w*.26,h,'#927576');
  box(c,x-w/2+2,y-h,2,h,'#d7ad87');
  box(c,x+w*.17,y-h,w*.27,h,'#392c47');
  for(const v of [y-h,y-h+9,y-14,y-7]) face(c,x-w*.5-5,v,w+10,7,'#785567','#c79e83',night);
}
function finial(c,x,y,w,h) {
  shape(c,[[x-w,y],[x-w*.37,y-h*.51],[x,y-h],[x+w*.37,y-h*.51],[x+w,y]],'#322238',night,3);
  shape(c,[[x-w*.8,y-2],[x,y-h+5],[x,y-2]],'#93314d');
  box(c,x-1,y-h-15,2,h+6,'#ecb070');
  oval(c,x,y-h-7,3,3,moon);
  face(c,x-w-1,y-4,w*2+2,7,'#674152','#ca9776',night);
}
function spire(c,x,y,w,h) {
  masonry(c,x-w/2,y-h,w,h,15,obsidian,140);
  for(const s of [-1,1]) pillar(c,x+s*w*.41,y,9,h+8);
  lancet(c,x,y-23,w*.41,h-38,'#9b2861');
  finial(c,x,y-h-6,w*.56,w*.92);
  for(const s of [-1,1])finial(c,x+s*w*.41,y-h-4,9,w*.51);
}
function fountain(c,r) {
  for(let j=0;j<3;j++){
    const y=-13-j*8;
    oval(c,0,y,r-j*3,14,night,'#805561',4);
    oval(c,0,y-3,r-j*3,14,'#5b8392','#cdad85',3);
  }
  pillar(c,0,-28,23,55);
  oval(c,0,-76,39,12,'#42374a','#d7ad86',3);
  oval(c,0,-78,34,8,'#6be3db');
  for(const s of [-1,1]) {
    for(let i=0;i<3;i++) {
      const px=s*(15+i*8);
      line(c,[[px,-75],[1.2*px,-65],[1.2*px,-28]],i===2?'#e1ffed':'#5ad6eb',3);
    }
  }
  roseGlass(c,0,-104,21);
}
function castleBuilding(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      pillar(c,s*(r-6),0,13,72);
      finial(c,s*(r-6),-71,10,26);
      oval(c,s*(r-6),-43,4,6,b.opened?aqua:ember);
    }
    if(!b.opened) {
      for(let x=14-r;x<r-10;x+=12) {
        box(c,x,-72,5,72,night);
        box(c,x+1,-72,1,71,moon);
        shape(c,[[x-3,-67],[x+2,-81],[x+7,-67]],moon);
      }
      for(const v of [-10,-54]) box(c,10-r,v,b.w-20,6,'#391938');
      roseGlass(c,0,-37,22);
    }
    return;
  }
  if(b.id==='basilica') {
    // Tall recess with a backlit lancet gallery and rose, flanked by
    // nearly symmetrical front towers. The broken eastern sail is lower.
    masonry(c,-r,-169,b.w,164,18,obsidian,831);
    const lintel=83;
    shape(c,[[-139,-164],[-81,-233],[81,-233],[139,-164]],'#521d39',night,5);
    for(let i=0;i<9;i++) {
      const x=81+i*6;
      box(c,-x,-229+i*8,x*2,2,'#ac5160');
    }
    for(const s of [-1,1]) {
      spire(c,s*134,-7,54,s===1?162:181);
      for(const xx of [62,97]) lancet(c,s*xx,-18,18,126,'#7f234c');
      pillar(c,s*lintel,-4,9,150);
      tapestry(c,s*lintel-17,-143,32,s===1?65:92,red);
    }
    shape(c,[[-62,-172],[0,-242],[62,-172]],'#403447',night,3);
    line(c,[[-63,-172],[0,-242],[63,-172]],'#d2b58a',3);
    for(const s of [-1,1]) {
      pillar(c,s*49,-2,15,162);
      finial(c,s*49,-164,13,41);
    }
    finial(c,0,-232,9,29);
    roseGlass(c,0,-148,43);
    entrance(c,0,-15,62,81,night,'#d7aa83','#ff526a');
    for(let j=0;j<6;j++) {
      const w=35+j*6;
      face(c,-w,-25+j*5,w*2,6,'#594862','#d6b393',night);
      box(c,-22,-25+j*5,44,5,j%2?red:'#8f1331');
    }
    return;
  }
  if(b.id==='organ') {
    masonry(c,-r,-109,b.w,109,14,obsidian,123);
    for(let i=-5;i<=5;i++) {
      const x=10*i, h=131+Math.abs(i)*10+(i%2===0?8:0);
      box(c,x-5,-h,11,h-33,night);
      box(c,x-4,-h+2,8,h-38,'#8f5f55');
      box(c,x-3,-h+2,2,h-39,moon);
      oval(c,x,-h+2,5,3,night,'#e6b278');
      box(c,x-3,-53,7,9,night);
    }
    for(const s of [-1,1]) {
      pillar(c,s*61,-4,12,164);
      finial(c,s*61,-168,11,45);
    }
    face(c,-r,-38,b.w,32,wine,'#c7ab7b',night);
    for(let i=0;i<24;i++) {
      box(c,i*5-60,-31,4,15,moon);
      if(i%3)box(c,i*5-59,-32,3,10,night);
    }
    return;
  }
  if(b.kind==='planter') {
    fountain(c,Math.min(r,66));
  } else if(b.id==='vestry'||b.id==='spire'||b.id==='reliquary') {
    const h=b.id==='spire'?60:98;
    masonry(c,-r,-h,b.w,h,13,obsidian,b.y);
    shape(c,[[-r-5,-h],[0,-h-59],[r+5,-h]],'#68243e',night,5);
    for(let y=1;y<7;y++) box(c,-r*y/7,-h-57+y*8,2*r*y/7,2,'#c35f74');
    for(let x=21-r;x<r-14;x+=28) lancet(c,x,-9,16,h-20,'#a23961');
    for(const s of [-1,1]) pillar(c,s*(r-5),0,12,h+5);
    roseGlass(c,0,-h-4,19);
  } else spire(c,0,-2,Math.min(89,b.w-8),Math.min(151,b.h));
}

// A pressure plant. The furnace, tram and intake use the same cast fittings.
function hazard(c,x,y,w) {
  face(c,x,y,w,13,'#e1a129','#fff2ab',iron);
  for(let i=1;i<w-13;i+=14) {
    shape(c,[[x+i,y+11],[x+i+6,y+2],[x+i+13,y+2],[x+i+7,y+11]],iron);
  }
}
function piston(c,x,y,w,h,lit) {
  bevel(c,x,y,w,h,4,'#352d2b',iron,4);
  face(c,x+3,y+3,w*.42,h-6,steel,zinc,'#502f21');
  for(const u of [y,y+h*.63,y+h-14]) {
    face(c,x-3,u,w+6,11,'#594e4a',zinc,iron);
    box(c,x,u+4,4,4,iron);
    box(c,x+w-5,u+4,4,4,iron);
  }
  if(lit) {
    box(c,x+w*.35,y+14,w*.4,h*.58-12,iron);
    box(c,x+w*.35+2,y+15,w*.4-4,h*.58-15,lava);
    box(c,x+w*.35+2,y+18,3,h*.58-20,'#ffff94');
    aura(c,x+w/2,y+h*.35,w*2,'#ff432266');
  }
}
function impeller(c,x,y,r) {
  c.save();
  c.translate(x,y);
  oval(c,0,0,r,r,iron,zinc,4);
  oval(c,0,0,r*.86,r*.86,'#420d10','#a3351e',3);
  for(let i=0;i<8;i++) {
    shape(c,[[0,0],[r*.75,-r*.28],[r*.85,0],[r*.67,r*.24]],'#403c3d',iron,2);
    line(c,[[r*.75,-r*.25],[r*.79,-r*.09]],zinc,3);
    box(c,r*.92,-2,4,4,lava);
    c.rotate(tau/8);
  }
  oval(c,0,0,r*.36,r*.36,steel,iron,4);
  oval(c,0,0,r*.16,r*.16,flax,lava,3);
  aura(c,0,0,r,'#ff301a59');
  c.restore();
}
function bastionBuilding(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      piston(c,s*(r-8)-8,-75,16,75,false);
      box(c,s*(r-8)-6,-68,12,16,b.opened?'#b8ff65':lava);
    }
    if(!b.opened) {
      bevel(c,-r+11,-61,b.w-22,60,8,'#89422f',iron,5);
      hazard(c,-r+13,-25,b.w-26);
      for(const x of [-26,10]) face(c,x,-51,16,16,lava,flax,iron);
      box(c,-3,-58,6,56,iron);
    }
    return;
  }
  if(b.id==='crusher') {
    for(const s of [-1,1]) {
      const rail=[[s*49,-179],[s*78,-179],[s*99,-156],[s*99,-32]];
      for(const [w,color] of [[30,iron],[24,'#85452e'],[16,'#bd5825'],[4,'#ffad5c']]) line(c,rail,color,w);
      piston(c,s*99-14,-133,28,133,true);
      piston(c,s*45-14,-259,28,163,false);
      for(let y=-245;y<-209;y+=8) box(c,s*45-14,y,28,3,iron);
    }
    bevel(c,-77,-222,154,220,16,'#52423d',iron,7);
    bevel(c,-69,-211,138,196,11,'#833c2d',steel,4);
    for(let i=-56;i<60;i+=16) face(c,i,-234,10,53,steel,zinc,iron);
    face(c,-48,-174,96,129,'#611f18',zinc,iron);
    for(let i=-38;i<=37;i+=12) {
      face(c,i,-168,8,105,lava,flax,'#4e1511');
      box(c,i+2,-139,4,51,'#ffe45e');
    }
    for(const s of [-1,1]) {
      piston(c,s*62-11,-187,22,166,true);
      for(let y=-147;y<=-66;y+=24) box(c,s<0?-50:20,y,30,7,iron);
    }
    aura(c,0,-117,89,'#ff420498');
    bevel(c,-74,-61,148,59,12,'#645a53',iron,5);
    hazard(c,-60,-59,120);
    for(let x=-54;x<50;x+=9) box(c,x,-39,6,30,iron);
    bevel(c,-46,-230,92,44,6,'#292423',iron,4);
    // Stencil 03
    for(const y of [-224,-199]) {
      box(c,-30,y,26,6,zinc); box(c,2,y,27,6,zinc);
    }
    for(const x of [-30,-11,22]) box(c,x,-224,7,30,zinc);
    box(c,5,-211,20,6,zinc);
    return;
  }
  if(b.id==='train') {
    for(const x of [-60,-22,22,60]) oval(c,x,-24,20,20,'#514c4c',iron,6);
    bevel(c,-r,-154,b.w,123,15,'#af4622',iron,5);
    bevel(c,-r+5,-149,b.w-10,32,8,'#61544a',zinc);
    for(let x=-67;x<63;x+=13) box(c,x,-142,8,21,iron);
    bevel(c,-r+10,-107,b.w-20,44,11,'#213d55',iron,6);
    for(let x=-68;x<61;x+=36) {
      box(c,x,-102,28,6,aqua);
      box(c,x+28,-108,8,45,iron);
    }
    for(const x of [-71,57]) face(c,x,-57,16,12,flax,zinc,iron);
    hazard(c,-50,-49,100);
    return;
  }
  const h=b.h+28;
  bevel(c,-r,-h,b.w,h,13,'#4d4441',iron,5);
  bevel(c,-r+7,7-h,b.w-14,h-14,10,'#6a5e50',zinc,2);
  if(b.id==='intake') {
    for(const s of [-1,1]) {
      impeller(c,s*46,64-h,43);
      for(let i=0;i<7;i++) face(c,s*46-34,-55+6*i,68,5,iron,steel,iron);
    }
    hazard(c,-83,-67,166);
  } else if(b.id==='conduit'||b.id==='pipes') {
    for(let i=-r+22;i<r-12;i+=32) piston(c,i-12,11-h,24,h-20,true);
    hazard(c,-r+7,-47,b.w-14);
  } else {
    impeller(c,0,Math.min(49,r)+12-h,Math.min(38,r-9));
    if(b.id==='piston') {
      // Twin oil lines run from the cooler to the sliding pressure shoe.
      for(const s of [-1,1]) {
        const hose=[[s*25,-121],[s*36,-103],[s*36,-65],[s*20,-56]];
        line(c,hose,iron,10);line(c,hose,'#bd3c22',5);
        face(c,s*36-5,-82,10,9,steel,zinc,iron);
      }
      bevel(c,-22,-95,44,43,6,steel,iron,3);
      face(c,-8,-92,16,38,zinc,'#ffecbd',steel);
      for(const y of [-93,-65])face(c,-24,y,48,9,'#5d3830',zinc,iron);
      for(const x of [-16,13])box(c,x,-78,4,10,lava);
    }
    for(let x=14-r;x<r-18;x+=12) face(c,x,-30,10,18,'#3e2e27',zinc,iron);
    hazard(c,-r+9,-47,b.w-18);
  }
}

// Cache one pair of gate states and one image per solid, at two world units
// per pixel. Depth sorting and occlusion still operate on the solid base.
function facade(paint) {
  const buffers=new WeakMap();
  return (ctx,d,b,time,{player}={})=>{
    if(b.kind==='plinth') return;
    ctx.save();
    ctx.translate(b.x,b.y+b.h*.5+FOOT);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+17)
      ctx.globalAlpha*=.35;
    if(!b.opened) oval(ctx,4,-7,b.w*.54,18,'#0d0918a5');
    let cache=buffers.get(ctx);
    if(!cache) {
      cache=new Map();
      buffers.set(ctx,cache);
    }
    const key=b.opened?'open':b.id;
    let sprite=cache.get(key);
    if(!sprite && ctx.canvas?.ownerDocument) {
      const layer=ctx.canvas.ownerDocument.createElement('canvas');
      layer.width=Math.ceil(b.w*.5)+75;
      layer.height=178;
      const brush=layer.getContext('2d');
      if(brush) {
        brush.scale(.5,.5);
        brush.translate(layer.width,310);
        paint(brush,b);
        sprite=layer;
        cache.set(key,sprite);
      }
    }
    if(sprite) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(sprite,-sprite.width,-310,2*sprite.width,2*sprite.height);
    } else paint(ctx,b);
    ctx.restore();
  };
}

function air(style) {
  return (c,d,layout,time,{reducedMotion}={})=>{
    const t=reducedMotion?0:time;
    c.save();
    c.translate(0,FOOT);
    if(style===2) {
      for(const b of layout.landmarks) {
        if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
        for(let i=0;i<b.w/14;i++) {
          const u=(t*.37+i*.67)%1;
          const x=b.x+(i*47%b.w)-b.w/2;
          const y=b.y+21-u*91;
          box(c,x,y,3,9-u*7,i%3?flax:lava);
        }
      }
    } else {
      for(let i=0;i<120;i++) {
        const x=52+(i*53+t*17)%1822+Math.cos(i+t*2)*16;
        const y=(i*127+(style===1?1:-1)*t*(19+i%13)%1056+1056)%1056;
        if(style===0) box(c,x,y,3,3,i%4?'#d9b685a2':ember);
        else shape(c,[[x,y],[x+5,y-6],[x+8,y-5],[x+6,y]],i%2?'#fe3e62':'#ffb9be');
      }
    }
    c.restore();
  };
}

export default {
  'Dark Souls': {
    plan:burg,ground:floor(0),prop:facade(burgBuilding),air:air(0),
    sprites:{
      barbican:'Barbacane aux torches. Deux tours crénelées de grès noirci, meurtrières orange, portail profond et marches éclatées, grande tenture prise dans les pierres.',
      watch:'Guet du péage. Courtine aux créneaux ébréchés avec deux lanternons, mousse olive et anneaux de taille claire sur les tours.',
      abbey:'Hospice de la montée. Façade trapue flanquée de deux tours étroites, embrasures de braise et maçonnerie lavée de suie.',
      cinders:'Vasque des cendres. Trois anneaux de pierre usée en ellipse, foyer presque blanc et flammes découpées sur le vide.',
      ruin:'Chambre éventrée. Coupe irrégulière des anciens étages, torchère au pied du tas de moellons, étroit portail latéral.',
      roofs:'Logis accolés. Quatre échauguettes aux pointes en ardoise, niveaux décalés et rares fenêtres habitées.',
      'west-tower':'Tour du couchant. Large fût en moellons, créneaux érodés et tapis de mousse sur la lèvre du parapet. Deux étages de meurtrières au-dessus du soubassement noir.',
      manor:'Manoir de la corniche. Logis de grès sous une haute coiffe d’ardoise à faîtage de fer, assises en saillie et embrasures jumelles à lueur de chandelle.',
      chimney:'Cheminée du fournil. Tour étroite de pierre enfumée, abat-vent en pointe composé de sept rangs de lauzes et puits de lumière orange sous la corniche.',
      well:'Puits des caves. Margelle ovale à trois ressauts de granit, deux montants de chêne portant un auvent sombre et corde pâle plongeant dans le vide.',
      winch:'Tour du treuil. Flanc ouest du péage, mâchicoulis rongés de lichen, cordons de pierre claire autour des deux niveaux de garde et longues fentes de tir.',
      chain:'Tour de la chaîne. Flanc est de la herse, silhouette crénelée sans toiture, joints charbonneux, liseré de mousse et embrasures prises dans de lourds linteaux.',
      pass:'Herse du péage. Fermée, pieux ferrés et deux traverses cloutées. Ouverte, deux guérites écartées avec veilleuses vertes.'
    },
    brief:'Bourg des Mort-vivants en surplomb. Depuis les dalles d’un foyer rond, monter aux torches de la barbacane. Quatre escaliers étroits recoupent la rue des pèlerins avant les lacets du chemin de ronde. Vers l’est, contourner le péage par le guet. Puits de suie, braises en suspension et silhouettes étagées au fond des douves.'
  },
  'Devil May Cry': {
    plan:castle,ground:floor(1),prop:facade(castleBuilding),air:air(1),
    sprites:{
      basilica:'Basilique du ressac. Deux flèches inégales, rose magenta aux douze lancettes, dais de cuivre vieilli, tentures et six marches tapissées de carmin.',
      organ:'Orgue de plein vent. Onze tuyaux de bronze patiné disposés en éventail entre deux pinacles, clavier en ivoire à hauteur du parvis.',
      spire:'Galerie haute. Fronton écarlate sur une rangée de baies en ogive. Au faîte, un médaillon de verre en pétales.',
      vestry:'Sacristie marine. Vitraux étroits, corniche à reflets roses et deux pilastres nervurés sous un toit lie-de-vin.',
      rose:'Fontaine de la rose. Vasque de marbre noir, jets bleu glacier et rosace sertie d’or contre le fût central.',
      pillar:'Pilier du ponant. Aiguille centrale de métal rouge entre deux épis dorés plus courts, baie gothique enchâssée dans un étroit contrefort de pierre violette.',
      crypt:'Chapelle de la crypte. Flèche bordeaux sur socle de basalte bleuté, fenêtre géminée de verre pourpre et pilastres aux bagues de laiton côté grille.',
      garden:'Vasque du jardin clos. Petit bassin de marbre mauve à gradins, bouquet de jets turquoise tombant de la coupe haute et rose de verre rouge à douze rayons.',
      wall:'Éperon du rempart. Haute tour de flanquement aux assises violettes, large baie divisée par un meneau noir et pinacle central rouge bordé de deux aiguilles.',
      archive:'Tourelle des archives. Fût élancé entre deux nervures cuivrées, étroite fenêtre lie-de-vin rayée de plomb et petite toiture pointue en métal bruni.',
      reliquary:'Reliquaire de la marée basse. Édicule trapu à pignon de tuiles grenat, rosace au centre du tympan et rangée de lancettes pourpres sous le débord de toit.',
      pass:'Grille des marées. Fermée, fer de lance doré et rosace rouge sur ferronnerie noire. Ouverte, piédroits dégagés et gemmes turquoise.'
    },
    brief:'Château de Mallet Island. Un tapis grenat se dédouble autour d’une grande rose de marbre face à la basilique. Longer la crique ou les tuyaux de l’orgue pour gagner les volées jumelles et la terrasse supérieure. L’aile ouest rejoint le cloître par une grille et une coursive intérieure. Mer de nuit entre les dalles, pétales carmin sur les filets d’or.'
  },
  Doom: {
    plan:bastion,ground:floor(2),prop:facade(bastionBuilding),air:air(2),
    sprites:{
      crusher:'Four 03. Chambre de fusion verticale à sept fentes incandescentes, deux collecteurs coudés, radiateurs en fonte et socle hachuré jaune noir.',
      train:'Navette de fret. Cabine blindée rouge oxyde sur quatre galets, pare-brise bleu froid, rampes de phares et volets de dissipation.',
      intake:'Admission jumelée. Deux turbines à huit pales noires dans une coque en acier riveté, moyeux rouges et lames de ventilation sous le liseré de danger.',
      conduit:'Nourrice de transfert. Faisceau de tuyaux de cuivre sous pression, manchons boulonnés et fenêtres rougeoyantes, bride jaune rayée.',
      pillar:'Pylône de confinement. Coffrage étroit à pans coupés, une hélice de refroidissement et évents à la base.',
      bore:'Extracteur de la galerie haute. Caisson large et bas, roue noire à huit pales sertie dans un anneau d’acier clair et bande de danger près du socle.',
      pipes:'Collecteur du quai. Trois cylindres verticaux serrés par des brides d’acier, fentes de contrôle jaune vif au cœur des tubes et plaque rayée au pied du faisceau.',
      power:'Groupe de secours. Bloc d’alimentation à coins biseautés, ventilateur à moyeu incandescent sur le panneau supérieur et rang de petits dissipateurs en bas.',
      relay:'Relais de confinement. Borne haute et mince en fonte brunie, petite turbine cerclée de zinc au sommet et quatre ouïes verticales sous la ceinture jaune.',
      piston:'Vérin du sas est. Carénage vertical à double chanfrein, roue de refroidissement rouge sombre, plaque coulissante à deux brides d’acier entre la roue et les évents de pied. Deux flexibles rouges contournent les brides.',
      pass:'Sas de compression. Fermé, panneau blindé biseauté et deux optiques rouges. Ouvert, panneau escamoté et deux vérins à voyants verts.'
    },
    brief:'Bastion UAC construit au-dessus de fissures de lave. La plateforme octogonale de transfert regarde le four 03. Une boucle trapézoïdale dessert le quai de fret puis quatre passerelles crantées remontent entre les machines. Le sas oriental se contourne par un couloir de maintenance. Dalles métalliques brunes, lumières de soute cyan et scories montantes.'
  }
};
