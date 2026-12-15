// All roads, joints, lights and ground cover are painted into the same
// world-sized layer once, including the 24-unit offset from feet to centre.
// The two special locations have their own ground painters.
import { MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';

// Surface, road construction, air, terrain midtone, shadows, paving and rim.
const materials = {
  orbital:  ['alloy','rail','stars', '#304356','#122133','#496076','#72e9fa'],
  foundry:  ['alloy','rail','ash',   '#493135','#241a21','#714743','#ffac54'],
  lab:      ['ceramic','rail','dust','#547880','#1b3544','#779ba2','#96f9f0'],
  metro:    ['brick','asphalt','dust','#53636e','#1e2639','#3a4454','#ffd485'],
  noir:     ['brick','asphalt','rain','#352b3c','#131626','#292737','#ffb46e'],
  neon:     ['alloy','asphalt','rain','#392951','#141529','#253352','#e965ee'],
  harbor:   ['timber','boards','rain','#614c46','#182c37','#81614a','#f7bc71'],
  island:   ['dune','boards','petals','#c9a464','#775d40','#956141','#ffefaf'],
  forest:   ['leaves','trail','pollen','#275143','#0e2527','#806040','#c2e987'],
  garden:   ['leaves','stone','petals','#39705c','#192d33','#89735e','#ffdbb0'],
  ruins:    ['broken','stone','dust','#58584e','#292f34','#746759','#bdc590'],
  citadel:  ['brick','stone','dust','#434c60','#1e2133','#68758a','#fbd08c'],
  shrine:   ['leaves','stone','petals','#495948','#252638','#856354','#ff9473'],
  desert:   ['dune','trail','sand','#c27c45','#783e37','#a05734','#ffc673'],
  frost:    ['ice','stone','snow','#5896ab','#1d4466','#467087','#dcffff'],
  volcanic: ['broken','rail','ash','#412936','#170f1c','#563742','#ff6930'],
  cavern:   ['broken','trail','stars','#362a51','#191329','#63486a','#b58fff'],
  meadow:   ['leaves','trail','pollen','#558a51','#254944','#a37d4f','#fdff9c'],
  village:  ['leaves','stone','pollen','#596c46','#262f33','#9d7354','#ffd886'],
  dream:    ['prism','mosaic','stars','#5f4987','#24234d','#73578f','#ffb2de'],
  stage:    ['timber','mosaic','stars','#342135','#140f22','#5c344a','#ffbd5b'],
  manor:    ['timber','carpet','dust','#4e3540','#211722','#752944','#efca86'],
  arena:    ['ceramic','mosaic','dust','#425776','#16203c','#33517b','#88e0ff'],
  highland: ['ice','trail','pollen','#557164','#263844','#786553','#fee79c']
};

const {floor, sin, cos} = Math;
function generator(key) {
  let bits = 2166136261;
  for (const ch of key) bits = Math.imul(bits ^ ch.codePointAt(0), 16777619);
  return () => {
    bits ^= bits << 13;
    bits ^= bits >>> 17;
    bits ^= bits << 5;
    return (bits >>> 0) / 4294967296;
  };
}

function path(ctx, points) {
  ctx.beginPath();
  points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
}
function stroke(ctx, points, color, width) {
  path(ctx, points);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function box(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(floor(x),floor(y),w,h);
}
function glow(ctx,x,y,r,color) {
  const g = ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);
  g.addColorStop(1,color.slice(0,7)+'00');
  ctx.fillStyle=g;
  ctx.fillRect(x-r,y-r,2*r,2*r);
}
function clusters(ctx, rand, w, h, ground, shade, accent, biome) {
  for (let n=0;n<150;n++) {
    const x=rand()*w, y=rand()*h;
    const size=35+rand()*120;
    const high=rand()>.42;
    for (let j=0;j<20;j++) {
      const px=x+(rand()-.5)*size*2, py=y+(rand()-.5)*size;
      box(ctx,px,py,8+floor(rand()*17)*3,5+floor(rand()*5)*3,high?'#ffedbd0a':shade+'25');
    }
  }
  if (ground==='leaves') {
    // Bushy meadow tufts, clover and local flowers. No raised trunk on a
    // walkable tile. Larger vegetation belongs to a physical island.
    const bloom=biome==='shrine' ? '#f68c9e' : biome==='meadow' ? '#fff1aa' : biome==='forest' ? '#7dddb0' : '#f392b5';
    for (let i=0;i<5300;i++) {
      const x=rand()*w,y=rand()*h;
      const scale=1+floor(rand()*2);
      box(ctx,x-2,y,9*scale,2,shade+'51');
      const leaf=rand()>.5?'#b4d95851':'#c6ffe72d';
      for (let j=0;j<3;j++) {
        const height=scale*(1+floor(rand()*3)), px=x+j*3*scale;
        box(ctx,px,y-height,2*scale,height,leaf);
        box(ctx,px+scale*(j-1),y-height-scale,scale*2,scale,leaf);
      }
      if (i%21===0) {
        box(ctx,x,y-6,5,3,bloom);
        box(ctx,x+2,y-8,2,7,bloom);
        box(ctx,x+2,y-6,2,2,'#ffec93');
      }
    }
  } else if (ground==='dune') {
    for(let i=0;i<550;i++) {
      const x=rand()*w,y=rand()*h;
      const wind=18+rand()*84;
      stroke(ctx,[[x,y],[x+wind*.34,y-4],[x+wind,y-6]],shade+'4f',2);
      box(ctx,x+wind*.4,y-8,wind*.5,2,'#ffe7bd46');
    }
  } else {
    for(let i=0;i<420;i++) {
      const x=rand()*w,y=rand()*h,size=6+rand()*21;
      const points=[[x-size,y+5],[x-3,y-size*.5],[x+size,y-2],[x+size*.7,y+6]];
      path(ctx,points);
      ctx.fillStyle=shade+'85';ctx.fill();
      stroke(ctx,points.slice(0,3),'#fffce547',2);
      if (ground==='ice') {
        box(ctx,x-size,y+5,size*1.35,2,'#dafff77a');
      } else if(i%3===0) {
        stroke(ctx,[[x-size,y+7],[x+3,y+10],[x+size,y+5]],accent+'97',2);
        glow(ctx,x,y,27,accent+'32');
      }
    }
  }
}

function pavement(ctx,rand,w,h,ground,shade,accent) {
  const [tileW,tileH] = { timber:[154,19], alloy:[106,70], brick:[53,28], prism:[68,40], ceramic:[59,47] }[ground];
  for (let y=-tileH,row=0;y<h;y+=tileH,row++) {
    const stagger = ground==='brick' ? row%2*26 : ground==='timber' ? floor(rand()*110) : 0;
    for(let x=-tileW+stagger;x<w;x+=tileW) {
      box(ctx,x,y,tileW,tileH,rand()<.49?'#00000012':'#c4f1ff0b');
      box(ctx,x,y,tileW,2,shade+'ad');
      box(ctx,x,y,2,tileH,shade+'9f');
      box(ctx,x+3,y+2,tileW-4,1,'#c7edff48');
      if(ground==='alloy') {
        stroke(ctx,[[x+9,y+8],[x+9,y+tileH-16],[x+17,y+tileH-9],[x+tileW-10,y+tileH-9]],shade+'8a',2);
        for (const dx of [6,tileW-7]) for(const dy of [6,tileH-6]) box(ctx,x+dx,y+dy,3,3,shade);
        if(rand()<.24) {
          for(let dx=20;dx<84;dx+=6) box(ctx,x+dx,y+19,3,19,shade+'be');
          box(ctx,x+19,y+44,14,2,accent);
        }
      } else if(ground==='prism') {
        stroke(ctx,[[x,y+20],[x+34,y],[x+68,y+20],[x+34,y+40],[x,y+20]],accent+'56',2);
      } else if(ground==='timber') {
        box(ctx,x+6,y+4,2,2,shade);
        box(ctx,x+7+rand()*56,y+8+rand()*6,rand()*75,1,shade+'aa');
      } else if(rand()<.03) {
        box(ctx,x+9,y+8,tileW/4,2,accent+'b0');
      }
    }
  }
}

function routes(ctx,rand,paths,kind,shade,surface,accent) {
  const track=kind==='trail', road=kind==='asphalt', rail=kind==='rail', carpet=kind==='carpet';
  ctx.save();
  ctx.translate(0,MOSAIC_PERSON_FOOT_OFFSET);
  ctx.lineJoin=rail?'bevel':'round';
  ctx.lineCap=track?'round':'butt';
  // Paint connected layers, so no kerb ever runs across a junction.
  for (const [offset,color] of [[22,shade+'66'],[14,shade],[10,track?surface:accent+'a0'],[6,shade],[0,surface]]) {
    for (const lane of paths) stroke(ctx,lane.points,color,lane.width+offset);
  }
  for(const {points,width} of paths) {
    for (let i=1;i<points.length;i++) {
      const [x,y]=points[i-1], [xx,yy]=points[i];
      const length=Math.hypot(xx-x,yy-y);
      const edge=width/2;
      if (length<16) continue;
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(Math.atan2(yy-y,xx-x));
      if (track) {
        for(let j=0;j<length*.8;j++) {
          const u=rand()*length,v=(rand()-.5)*(width+22);
          box(ctx,u,v,3+rand()*10,2+rand()*3,rand()>.55?shade+'45':'#ffe6b746');
          if(Math.abs(v)>edge-7)box(ctx,u,v,4,3,'#acbd6961');
        }
      } else if (road) {
        for (const side of [-1,1]) box(ctx,37,side*(edge-6),Math.max(1,length-74),2,'#ffdf9a8b');
        for (let n=52;n<length-65;n+=51) box(ctx,n,-1,22,3,'#fff6d681');
        if (length>235) for (let v=7-edge;v<edge-8;v+=11) box(ctx,46,v,23,6,'#d7efff85');
      } else if(carpet || kind==='mosaic') {
        for(const y of [edge-6,-edge+6]) box(ctx,0,y,length,2,accent+'af');
        for(let n=30;n<length-25;n+=55) {
          const t=width*.22;
          stroke(ctx,[[n-t,0],[n,t],[n+t,0],[n,-t],[n-t,0]],accent+'90',2);
          box(ctx,n-2,-2,4,4,accent);
        }
      } else {
        const boards=kind==='boards';
        const stride=boards?16:rail?68:32;
        for(let n=stride;n<length-6;n+=stride) {
          const v=6-edge, height=width-12;
          box(ctx,n,v,2,height,shade+'a9');
          box(ctx,n+2,v,1,height,'#ffffff4d');
          if(boards) {
            for(const dy of [v+4,-v-4])box(ctx,n+5,dy,3,3,shade);
          } else if(rail) {
            for(const dy of [v,-v-3])box(ctx,n+5,dy,15,3,accent+'d4');
          } else {
            box(ctx,n-13,0,Math.min(length-n,32),2,shade+'59');
          }
        }
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

export function drawBiomeGround(ctx,district,layout) {
  const {worldW:w,worldH:h,place,universe}=district;
  const [ground,road,,base,shade,surface,accent]=materials[place.biome];
  const rand=generator(universe);
  ctx.save();
  box(ctx,0,0,w,h,base);
  if(['leaves','dune','ice','broken'].includes(ground)) clusters(ctx,rand,w,h,ground,shade,accent,place.biome);
  else pavement(ctx,rand,w,h,ground,shade,accent);
  routes(ctx,rand,layout.paths,road,shade,surface,accent);
  // Fine grain shared by the roads and surrounding tiles.
  for(let i=0;i<14000;i++) {
    box(ctx,w*rand(),h*rand(),1+floor(rand()*4),1+floor(rand()*2),rand()>.5?'#ffffda1a':'#0a0a231e');
  }
  // Bright pools near services, softer natural patches in open terrain.
  for(let i=0;i<33;i++) glow(ctx,w*rand(),h*rand(),105+rand()*185,
    i%2 ? shade+'90' : accent+'30');
  for(const {x,y,w:width,h:height} of layout.landmarks) {
    if (width>0 && height>0) glow(ctx,x,y+24,Math.max(width,height),shade+'ca');
  }
  for(const side of [0,1]) {
    const shadeEdge=ctx.createLinearGradient(0,side*h,0,side?h-92:92);
    shadeEdge.addColorStop(0,shade+'f4');
    shadeEdge.addColorStop(1,shade+'00');
    box(ctx,0,side?h-92:0,w,92,shadeEdge);
  }
  // A pair of guide strips delineates the actual walking boundary.
  ctx.strokeStyle=shade;
  ctx.lineWidth=7;
  ctx.strokeRect(10,26,w-20,h-35);
  ctx.lineWidth=2;
  ctx.strokeStyle=accent+'91';
  ctx.strokeRect(16,31,w-32,h-46);
  ctx.restore();
}

export function drawBiomeAir(ctx,district,layout,time,{reducedMotion}) {
  const {worldW:w,worldH:h,place}=district;
  const [,,air,,,,accent]=materials[place.biome];
  const t=reducedMotion?0:time;
  const drift={snow:43,petals:28,sand:8,rain:580,ash:-31,stars:-7,dust:-12,pollen:-16}[air];
  const wet=air==='rain', ash=air==='ash', wind=air==='sand';
  ctx.save();
  if (wet) {
    for (let i=0;i<layout.landmarks.length;i++) {
      const {x,y,h:height} = layout.landmarks[i];
      const color=place.biome==='neon' && i%2===0 ? '#3dfff4' : accent;
      for(let j=0;j<15;j++) {
        box(ctx,x-20+14*cos(j*57+t*2),y+height/2+26+j*4,24+sin(j*3+t)*13,2,color+'35');
      }
    }
  }
  for (let i=0;i<(wet?410:140);i++) {
    const phase=i*31.41;
    const speed=.7+i%7*.074;
    const x=((i*503+18*sin(t*speed+phase)+t*speed*(wind ? 140 : wet ? 88 : 7))%w+w)%w;
    const y=((i*157+t*speed*drift)%h+h)%h;
    ctx.globalAlpha=.23+.38*(1+sin(phase+t*2))*.5;
    if(wet) stroke(ctx,[[x,y],[x+2,y+12]],'#b2def4',1);
    else if (wind) box(ctx,x,y,8+i%16,1,'#ffe0ab');
    else if (air==='snow') box(ctx,x,y,3+i%3,3,'#e1fcff');
    else if (air==='petals') box(ctx,x,y,5,3,'#ffcbbd');
    else if (air==='dust') box(ctx,x,y,2,2,'#f8e9ba');
    else {
      if(i%3===0) glow(ctx,x,y,9,accent+'56');
      box(ctx,x,y,2,ash ? 4 : 2,accent);
      if(air==='stars' && i%6===0) box(ctx,x-2,y+1,6,1,accent);
    }
  }
  ctx.restore();
}
