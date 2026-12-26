import { circuitControls, cartLimit, optics, ramps, readGrid, traceLight } from './mosaicStationPuzzles.js';

const mint='#7effde', gold='#ffcf72', pearl='#fff7e2', shadow='#0b1021', coral='#ff7e80';
const colours=['#31dfdb','#c597ff','#ffbf5b','#9cde73'];

// These views use the same 560 × 220 logical canvas as the other workshops.
export function stationArt(c,m,still) {
  const box=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h);};
  const dot=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();};
  function path(points,tone,width,fill) {
    c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
    if(fill){c.closePath();c.fillStyle=fill;c.fill();}
    if(width){c.strokeStyle=tone;c.lineWidth=width;c.stroke();}
  }
  function text(s,x,y,tone,size=18){
    c.fillStyle=tone;c.font='bold '+size+'px monospace';c.textAlign='center';c.fillText(s,x,y);
  }
  function pointer(x,y) {path([[x-8,y],[x+8,y],[x,y+8]],pearl,1,pearl);}
  c.lineCap='round';c.lineJoin='round';
  if(m.kind==='optics') {
    const {line,lit,connected}=traceLight(m);
    const xy=([x,y])=>[39+60*x,30+40*y];
    const end=optics[m.stage].exit;
    for(let i=0;i<5;i++){
      const y=30+40*i;
      for(let j=1;j<=7;j++)dot(39+60*j,y,2,'#76545c');
      for(const x of [18,542]) {box(x-5,y-14,10,28,'#815339');box(x-8,y-18,16,5,gold);}
    }
    const ray=line.map(xy);
    path(ray,'#813537',10);path(ray,gold,4);path(ray,pearl,1.3);
    dot(39,150,15,gold);dot(39,150,10,shadow);text('▶',39,155,gold,14);
    const ey=30+40*end;
    dot(519,ey,17,connected?mint:gold);dot(519,ey,14,shadow);text('★',519,ey+8,connected?mint:pearl,23);
    circuitControls(m).forEach(([x,y],i)=>{
      const k=m.bits&(1<<i)?1:-1;
      const chosen=m.selected===i;
      dot(x,y,18,chosen?pearl:lit.has(i)?gold:'#67465a');
      dot(x,y,chosen?14:16,shadow);
      path([[x-9,y-9*k],[x+9,y+9*k]],lit.has(i)?mint:'#b2c2e0',5);
      if(chosen)pointer(x,y-28);
      text(i+1,x+26,y+6,chosen?pearl:'#dbb583');
    });
    return;
  }
  if(m.kind==='grid') {
    const {demand,power,pins}=readGrid(m);
    const controls=circuitControls(m);
    // A filled junction means a relay actually supplies the traversed rail.
    pins.forEach((_,i)=>box(controls[i][0]-1,23,3,155,'#405472'));
    demand.forEach((needed,lane)=>{
      const y=24+lane*32, hot=power[lane]>needed;
      const tone=hot?coral:power[lane]===needed?mint:colours[lane];
      box(14,y-10,23,20,colours[lane]);text(lane+1,25,y+6,shadow,16);
      box(37,y-3,444,6,'#253956');box(37,y-1,453,2,tone);
      for(let j=0;j<needed;j++)box(453-j*14,y-6,9,12,power[lane]>j?tone:shadow);
      box(478,y-13,74,26,tone);box(480,y-11,70,22,shadow);
      text((hot?'!':'')+power[lane]+'/'+needed,515,y+6,tone);
    });
    pins.forEach((lanes,i)=>{
      const x=controls[i][0], active=Boolean(m.bits&(1<<i)), chosen=i===m.selected;
      if(active)box(x-2,24+32*lanes[0],4,145-32*lanes[0],pearl);
      lanes.forEach(lane=>{
        const y=24+lane*32;
        dot(x,y,10,shadow);dot(x,y,8,colours[lane]);if(!active)dot(x,y,5,shadow);
      });
      if(chosen)pointer(x,134);
      box(x-24,148,48,54,chosen?pearl:'#426788');box(x-21,151,42,48,shadow);
      box(x-16,156,32,8,active?mint:'#3e556b');text(i+1,x,190,active?mint:pearl,22);
      if(active)text('✓',x+13,190,mint,13);
    });
    return;
  }
  const route=ramps[m.stage], limit=cartLimit(m.stage), x=38+m.x*482;
  const h=t=>route.reduce((a,p)=>a+24*Math.max(0,1-Math.abs(t-p)/.065),0);
  const tilt=(h(m.x-.025)-h(m.x+.025))/28;
  for(let i=0;i<9;i++){
    box(9+63*i,52,48,103,'#172a3d');
    for(let j=0;j<3;j++)box(14+63*i,58+j*31,38,24,'#24364d');
  }
  const edge=Array.from({length:301},(_,i)=>[38+482*i/300,171-h(i/300)]);
  path([[38,200],...edge,[520,200]],shadow,0,'#614341');path(edge,gold,4);
  route.forEach((p,i)=>{
    const x=38+p*482;
    path([[x,147],[x,76]],pearl,2);
    path([[x-15,61],[x,46],[x+15,61],[x,76]],shadow,2,i<m.crossed?mint:gold);
    text(i<m.crossed?'✓':'!',x,67,shadow);
  });
  box(507,99,5,72,mint);box(512,100,26,18,mint);text('✓',525,115,shadow);
  c.save();c.translate(x,164-h(m.x));c.rotate(still?0:tilt);
  for(const d of [-13,13]){dot(d,0,7,shadow);dot(d,0,3,pearl);}
  box(-23,-10,46,8,gold);box(-24,-37,4,34,gold);
  if(!m.broken){
    dot(0,-25,14,'#4890b9');box(-6,-45,12,16,'#4890b9');
    box(-9,-47,18,5,pearl);box(-11,-23,22,4,gold);dot(-6,-30,3,pearl);
  } else for(let j=0;j<5;j++)path([[6*j-14,-10],[6*j-18,-18-3*(j%3)],[6*j-9,-10]],pearl,1,'#58abc9');
  c.restore();
  box(23,11,514,22,shadow);box(28,16,504*limit/.235,12,mint);
  box(28+504*limit/.235,16,504*(1-limit/.235),12,coral);
  for(let j=1;j<10;j++)box(28+50.4*j,16,2,12,shadow);
  box(24+504*m.velocity/.235,8,8,28,pearl);
  text(m.crossed+' / '+route.length,280,198,pearl);
}
