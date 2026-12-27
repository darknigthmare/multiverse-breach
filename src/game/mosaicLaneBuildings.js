import { paintCourtGlass } from './mosaicCourtGlass.js';

export const ink = '#091528', cream = '#fff2c3', honey = '#ffb964', mint = '#85ffe1';
export function mix(a,b,t) {
  const x = parseInt(a.slice(1),16), y = parseInt(b.slice(1),16);
  const channel = shift => Math.round(((x>>shift)&255)*(1-t)+((y>>shift)&255)*t);
  return '#'+[16,8,0].map(shift=>channel(shift).toString(16).padStart(2,'0')).join('');
}
export function line(c,color,width,...points) {
  c.beginPath();
  points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
export function poly(c,color,...points) {
  c.beginPath();
  points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.closePath();c.fillStyle=color;c.fill();
}
export function oval(c,x,y,rx,ry,fill) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
}
export function halo(c,x,y,r,color,strength='94') {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color+strength);g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
export function gradient(c,top,bottom,a,b) {
  const g=c.createLinearGradient(0,top,0,bottom);
  g.addColorStop(0,a);g.addColorStop(1,b);return g;
}
export function rect(c,x,y,w,h,fill) {
  c.fillStyle=fill;c.fillRect(x,y,w,h);
}

// Dimensions are measured along the two sloping axes of the floor. All
// architectural layers share the point at the centre of the entrance.
export const iso = (x,y,h=0) => [x-y,(x+y)/2-h];
export function solid(c,x,y,w,d,h,bottom,top,front,side) {
  const k=bottom+h;
  const a=iso(x,y,k), b=iso(x+w,y,k), f=iso(x+w,y+d,k), l=iso(x,y+d,k);
  poly(c,side,b,f,iso(x+w,y+d,bottom),iso(x+w,y,bottom));
  poly(c,front,l,f,iso(x+w,y+d,bottom),iso(x,y+d,bottom));
  poly(c,top,a,b,f,l);
}
export function spire(c,x,y,w,d,bottom,h,top,front,side) {
  const a=iso(x,y,bottom), b=iso(x+w,y,bottom), f=iso(x+w,y+d,bottom), l=iso(x,y+d,bottom);
  const peak=iso(x+w/2,y+d/2,bottom+h);
  poly(c,top,a,b,peak);poly(c,side,b,f,peak);poly(c,front,f,l,peak);poly(c,top,l,a,peak);
  line(c,top,1,l,peak,f);
}
export function lantern(c,x,y,accent=honey) {
  halo(c,x,y,24,accent);
  line(c,ink,3,[x,y-9],[x,y+8]);
  rect(c,x-4,y-5,8,11,ink);
  rect(c,x-3,y-4,6,8,accent);
  rect(c,x-2,y-3,3,6,cream);
  line(c,cream,1,[x-4,y-6],[x+4,y-6]);
}

function arched(c,x,base,w,h,fill) {
  c.beginPath();c.moveTo(x-w,base);c.lineTo(x-w,base-h+w);
  c.arc(x,base-h+w,w,Math.PI,2*Math.PI);c.lineTo(x+w,base);
  c.closePath();c.fillStyle=fill;c.fill();
}
function aperture(c,x,y,trim,glass,tall=false) {
  const h=tall ? 24 : 15;
  arched(c,x,y,6,h+2,ink);
  arched(c,x,y-1,4.3,h-1,glass);
  rect(c,x-.7,y-h,1.4,h,ink);
  rect(c,x-5,y-h*.51,10,1.5,ink);
  rect(c,x-7,y,14,1.5,trim);
}
function wall(c,plan,b,h,d,side) {
  const [stone,base,,trim]=plan.palette;
  const light=mix(trim,cream,.52),dark=mix(base,ink,.5);
  const glazing='hgiix'.includes(b.style);
  const w=side?d:116;
  c.save();
  if (side) c.transform(1,-.5,0,1,58,29);
  else c.transform(1,.5,0,1,-58,-29);
  for (let j=0;j<h-10;j+=8) {
    rect(c,1,-j-6,w-2,1,ink+'54');
    for(let i=5+(j/8%2)*9;i<w;i+=18) rect(c,i,-j-6,1,7,ink+'54');
  }
  for(const x of [3,w-7]) {
    rect(c,x,-h,5,h,dark);rect(c,x,-h,1,h,light);rect(c,x-1,-h+6,7,3,trim);
  }
  if (side) {
    for(let x=14;x<w-7;x+=15) {
      aperture(c,x,-12,base,(x+b.roof)%2?trim:dark,glazing);
      if(h>=64) aperture(c,x,-41,trim,stone);
    }
  } else {
    for(const dir of [-1,1]) {
      for(const dx of [26,42]) {
        const col=(dx*3+b.roof+dir)%3?light:stone;
        aperture(c,58+dir*dx,-10,trim,col,glazing);
        if(h>=64) aperture(c,58+dir*dx,-41,trim,dx===42?base:light);
      }
    }
    const arch='abdcplrq'.includes(b.style);
    const opening=(w,h,fill)=>{
      if(arch) arched(c,58,0,w,h,fill);
      else rect(c,58-w,-h,2*w,h,fill);
    };
    opening(16,39,stone);opening(13,36,light);opening(11,34,ink);
    opening(8,30,gradient(c,-30,-1,dark,trim));
    rect(c,57,-29,2,29,dark);rect(c,50,-14,16,2,light);
    rect(c,36,-41,44,4,dark);rect(c,34,-42,48,1.5,light);
    rect(c,47,-h+6,22,22,ink);
    paintCourtGlass(c,plan.world,57,-h+16,2,trim,cream);
    for(const x of [37,79]) lantern(c,x,-27);
  }
  c.restore();
}

function clock(c,x,y,base,trim,k) {
  c.save();c.translate(x,y);c.transform(1,.5,0,1,0,0);
  for(const [r,color] of [[17,ink],[15,trim],[13,base],[11,cream]]) oval(c,0,0,r,r,color);
  for(let i=0;i<12;i++){
    rect(c,-.8,-10,1.6,2,ink);c.rotate(Math.PI/6);
  }
  line(c,ink,2,[0,-8],[0,0],[6,k-4]);
  c.restore();
}
function dome(c,x,y,bottom,r,h,base,trim) {
  const [cx,cy]=iso(x,y,bottom);
  oval(c,cx,cy,r+2,r*.46+2,ink);
  for(let n=0;n<10;n++){
    const angle=n*Math.PI/20;
    oval(c,cx,cy-h*Math.sin(angle),r*Math.cos(angle),r*.47*Math.cos(angle),
      mix(base,trim,.08+n*.075));
  }
  for(let i=-2;i<=2;i++){
    const path=[];
    for(let n=0;n<=10;n++){
      const a=n*Math.PI/20, b=i*Math.PI/6;
      path.push([cx+r*Math.sin(b)*Math.cos(a),cy+r*.47*Math.cos(b)*Math.cos(a)-h*Math.sin(a)]);
    }
    line(c,trim,1.3,...path);
  }
  line(c,cream,2,[cx,cy-h],[cx,cy-h-10]);
}

export function paintLaneBuilding(c,plan,b) {
  const [shade,base,light,trim]=plan.palette;
  const stone=mix(base,cream,.22),rim=mix(cream,trim,.55),deep=mix(base,ink,.68);
  const metal=mix(trim,base,.43), tile=mix(shade,trim,.32);
  const h=65+4*b.roof,d=b.k===2?46:68;
  c.save();c.translate(14,-7);
  const ledge=(w,z,f=0,depth=d)=>solid(c,-w,-depth-f,2*w,depth+f*2,5,z,metal,deep,shade);
  const block=(x,y,w,depth,bottom,height)=>solid(c,x,y,w,depth,height,bottom,metal,stone,deep);
  const peak=(x,y,w,depth,z,height)=>spire(c,x,y,w,depth,z,height,metal,tile,deep);
  // Steps, masonry, deep eaves and windows.
  for(let n=0;n<3;n++)solid(c,-20,n*4,40,4,3-n,-3,stone,rim,shade);
  block(-58,-d,116,d,0,h);
  wall(c,plan,b,h,d,false);wall(c,plan,b,h,d,true);
  // Only draw the exposed moulding. A complete slab here would hide the
  // lower half of the masonry behind its own top face.
  for(const x of [-59,18])solid(c,x,0,41,2,4,0,metal,deep,shade);
  solid(c,58,-d,2,d,4,0,metal,deep,shade);
  ledge(61,h-3,3);
  ledge(63,h+2,5);
  solid(c,-60,-d-2,120,d+4,1,h+7,mix(tile,deep,.6),metal,deep);
  for(let i=0;i<5;i++)line(c,metal,1,iso(-57,-i*d/5,h+8),iso(57,-i*d/5,h+8));
  const z=h+8;
  const roof=(x,y,w,depth,bottom,height)=>{
    const a=iso(x,y,bottom),f=iso(x+w,y+depth,bottom),l=iso(x,y+depth,bottom);
    const tip=iso(x,y+depth/2,bottom+height),end=iso(x+w,y+depth/2,bottom+height);
    poly(c,deep,a,l,tip);poly(c,tile,l,f,end,tip);
    poly(c,shade,f,end,iso(x+w,y,bottom));
    for(let j=0;j<7;j++){
      const t=j/7;
      line(c,j===0?rim:deep,1.8,iso(x,y+depth*(1-t/2),bottom+t*height),iso(x+w,y+depth*(1-t/2),bottom+t*height));
    }
    line(c,rim,3,tip,end);
  };
  switch (b.style) {
    case 'a': // Stepped aqueduct across the sun terrace.
      for(let j=-2;j<=2;j++) {
        block(22*j-4,-d/2-5,8,12,z,22);
        block(22*j-7,-d/2-8,14,18,z+19,5);
      }
      block(-56,-d/2-8,112,18,z+24,6);
      solid(c,-55,-d/2-5,110,12,2,z+30,trim,metal,deep);
      break;
    case 'b':
    case 't':
      for(const x of [-43,15]){
        block(x,-d+5,28,30,z,27);
        for(let i=0;i<3;i++) block(x+i*10,-d+30,6,7,z+26,7);
        if(b.style==='t')peak(x-5,-d,38,40,z+31,26);
      }
      if(b.style==='b')for(let x=-54;x<50;x+=18)block(x,-6,9,8,z,8);
      break;
    case 'c':
      block(-21,-d/2-19,42,38,z,41);
      clock(c,-19+d/2,z*-1-21+9-d/4,deep,trim,b.roof);
      peak(-28,-d/2-24,56,48,z+41,35);
      break;
    case 'd':
    case 'o':
    case 'g': {
      const domeR=b.style==='g'?40:30;
      dome(c,0,-d/2,z+4,domeR,b.style==='g'?20:34,deep,trim);
      if(b.style==='o'){
        const [x,y]=iso(8,-d/2,z+36);
        line(c,ink,12,[x,y],[x+33,y-18]);line(c,stone,8,[x,y],[x+33,y-18]);
        oval(c,x+33,y-18,5,8,cream);
      }
      if(b.style==='g')for(const x of [-41,41])dome(c,x,-d/2,z,15,18,base,trim);
      break;
    }
    case 'f':
      roof(-61,-d-3,122,d+6,z,14);
      for(const x of [-36,26]) {
        block(x,-d+10,15,15,z,44);
        for(let j=1;j<=3;j++)solid(c,x-1,-d+9,17,17,4,z+j*14,deep,honey,ink);
      }
      break;
    case 'h':
    case 'i':
      for(const [x,y,w,v] of [[-48,-d+8,43,26],[4,-d+6,26,34],[28,-20,22,16]]) {
        block(x,y,w,20,z,v);
        for(let j=0;j<2;j++)solid(c,x-1,y-1,w+2,22,2,z+6+7*j,metal,b.style==='i'?trim:deep,shade);
      }
      if(b.style==='h')for(let i=0;i<4;i++)solid(c,-44+i*14,-18,8,12,3,z,cream,deep,shade);
      break;
    case 'j':
      for(let j=0;j<3;j++){
        const w=68-15*j,y=z+j*24;
        if(j)block(-w*.54,-d/2-16,w*1.08,32,y-15,17);
        peak(-w,-d/2-w*.54,w*2,w*1.08,y,21);
        for(const s of [-1,1]) {
          const [x,v]=iso(s*w,-d/2+w*.54,y);
          line(c,rim,3,[x,v],[x+s*7,v-5]);
        }
      }
      break;
    case 'l': {
      for(let j=0;j<4;j++) {
        const w=17-2*j;
        solid(c,-w,-d/2-w,2*w,2*w,12,z+j*12,stone,j%2?stone:cream,base);
      }
      block(-13,-d/2-13,26,26,z+47,5);
      const [x,y]=iso(0,-d/2,z+60);
      halo(c,x,y,40,honey);oval(c,x,y,11,11,cream);
      peak(-16,-d/2-16,32,32,z+68,19);
      break;
    }
    case 'n':
    case 'x':
      for(const x of [-39,36])block(x,-d/2-4,5,8,z,35);
      c.save();c.translate(d/2,-z-d/4);c.transform(1,.5,0,1,0,0);
      rect(c,-46,-39,92,32,deep);rect(c,-44,-37,88,28,ink);
      for(let i=0;i<11;i++) {
        const h=7+(plan.stamp >> (i+3))%18;
        rect(c,-41+i*7.7,-10-h,5,h,i%3===0?cream:trim);
      }
      if(b.style==='x') {
        line(c,rim,1,[0,-39],[0,-68]);
        lantern(c,0,-68);
      }
      c.restore();
      break;
    case 'p':
      for(let x=-53;x<=53;x+=20)block(x,-8,6,9,z,22);
      roof(-62,-d-2,124,d+7,z+22,17);
      break;
    case 'q': {
      const [x,y]=iso(0,-d/2,z);
      line(c,shade,5,[x,y],[x,y-61]);
      line(c,rim,3,[x-26,y-52],[x+36,y-22]);
      poly(c,cream,[x-26,y-50],[x+36,y-20],[x+24,y+3],[x-31,y-25]);
      poly(c,trim,[x+1,y-59],[x+23,y-57],[x+1,y-49]);
      for(const j of [-44,32]) block(j,-d+6,16,18,z,11);
      break;
    }
    case 'r':
      for(const x of [-45,-27,34]){
        const ht=x===-45?30:x===34?17:8;
        block(x,-d+6,11,11,z,ht);
        block(x-2,-d+4,15,15,z+ht,4);
      }
      for(let x=-30;x<40;x+=14) block(x,-17,13,9,z,4);
      break;
    case 'v':
      roof(-63,-d-5,126,d+10,z,26);
      block(26,-d+5,10,14,z+9,25);
      break;
  }
  c.restore();
}
