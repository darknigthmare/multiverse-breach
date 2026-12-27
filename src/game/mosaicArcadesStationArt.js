import { stationVista } from './mosaicArcadesElevation.js';
import { scenicCar } from './mosaicArcadesLineArt.js';
import { arcWidth, arcHeight, arcX, arcY } from './mosaicArcadesGrid.js';
import { ink,paper,mint,sun,red,px,py,box,panel,gem,glow,badge,stair,resident } from './mosaicArcadesPaint.js';
import { arcadeStation, departureIn, dutyAt, stationGoal } from './mosaicArcadesStation.js';

const lilac='#dabfff',navy='#25304a';
const line=(c,x,y,w,color)=>box(c,x,y,w,1,color);

// A vaulted glass facade frames the actual district skyline. Iron spandrels,
// overhead cables and brass signs sit above the walkable grid.
function windows(c,plan,sky,stop){
  const [,base,edge,trim]=plan.palette;
  const x=stop.x*24+12;
  c.drawImage(sky,stop.k*40,30,312,110,x-156,0,312,65);
  box(c,x-156,0,312,65,'#09162a55');
  for(let n=-3;n<=3;n++){
    const left=x+n*44-22;
    for(const i of [0,22]){
      box(c,left+i,0,3,65,ink);box(c,left+i,0,1,65,edge);
    }
    for(let i=0;i<8;i++){
      const width=15-i*2;
      for(const side of [-1,1])box(c,left+(side>0?44-width:0),i*2,width,2,base);
      box(c,left+4+i,33-i*2,4,2,'#d7f6ff42');
      box(c,left+10+i,33-i*2,1,2,'#d7f6ff42');
    }
    line(c,left,21,44,ink);line(c,left,22,44,edge);
    for(const y of [48,52,55,59]){
      box(c,left,y,44,4,base);line(c,left,y,44,edge);
    }
  }
  for(const z of [-100,100]){
    box(c,x+z,0,2,27,ink);
    panel(c,x+z-6,25,14,17,trim,paper);box(c,x+z-1,26,4,12,paper);
    glow(c,x+z,34,32,sun);
  }
  stationVista(c,plan,stop,x);
  panel(c,x-46,23,92,25,ink,trim);
  for(const side of [-1,1])for(let n=0;n<3;n++)line(c,x+(side<0?-39:23),31+4*n,16,trim);
  badge(c,x,35,stop.k+1,sun);
  panel(c,x-156,62,312,11,base,trim);
}

function machine(c,x,y,trim,n){
  box(c,x+2,y,22,14,'#01081377');
  panel(c,x-11,y-13,22,24,navy,trim);
  panel(c,x-9,y-12,18,14,ink,lilac);
  for(let j=0;j<4;j++){
    const h=3+((n+j*7)%6);
    box(c,x-6+j*3,y-h,2,h,j===3?sun:trim);
  }
  box(c,x-7,y+3,8,2,ink);box(c,x+4,y+3,3,2,mint);
  box(c,x-8,y+7,16,1,ink);
}

function garden(c,x,y,n,frost){
  panel(c,x-11,y-6,22,17,'#90534c',sun);
  panel(c,x-10,y-8,20,11,'#3b2736','#bf7157');
  for(let j=0;j<7;j++){
    const u=x-8+(j*7)%15,v=y-2-(n*3+j*13)%11;
    box(c,u,v,2,2+y-v,'#1c5e55');
    gem(c,u,v,5,frost?'#417497':'#195342');
    gem(c,u-1,v-1,3,frost?'#bdf1fa':'#6aa573');
    if(j%2)box(c,u-2,v-2,3,3,[sun,red,lilac][n%3]);
  }
}

// The three bays share a silhouette with their district interior. Small
// markings and shadows never create false walls or cover the route markers.
function furnishings(c,x,y,layout,trim,p){
  if(layout===0){
    panel(c,x-11,y-9,23,19,'#92472d','#efb469');
    for(let i=0;i<4;i++)box(c,x-9+i*5,y-7,1,14,'#5b3340');
    panel(c,x-13,y-14,27,9,'#984733',sun);
    for(let i=0;i<5;i++)box(c,x-10+i*5,y-12,3,7,trim);
    panel(c,x-6,y-2,12,8,ink,sun);box(c,x-3,y+1,6,2,paper);
  }else if(layout===1){
    panel(c,x-11,y-14,23,25,'#583650','#deb275');
    for(const z of [-11,-1]){
      for(let j=0;j<5;j++){
        const h=5+((p+j)%3);
        box(c,x-9+j*4,y+z+7-h,3,h,[trim,red,mint,sun][(p+j)%4]);
      }
      line(c,x-10,y+z+7,20,sun);
    }
    line(c,x-12,y-14,25,paper);
  }else if(layout===2){
    panel(c,x-11,y-12,22,23,navy,trim);
    for(let k=0;k<8;k++)line(c,x-8,y-9+k*2,16,k%3?ink:trim);
    for(const z of [-10,8])box(c,x+z,y-9,2,15,paper);
    line(c,x-7,y+6,14,ink);
  }else machine(c,x,y,trim,p);
}

function medallion(c,x,y,layout,trim){
  c.save();
  c.globalAlpha=.6;
  for(let j=-22;j<=22;j++){
    const r=Math.floor(Math.sqrt(22*22-j*j));
    line(c,x-r,y+j,2*r,'#101735');
    for(const k of [-1,1])box(c,x+k*r,y+j,2,1,trim);
  }
  if(layout===0){
    for(let k=-1;k<=1;k++){
      gem(c,x+k*9,y+Math.abs(k)*6-5,7,trim);
      gem(c,x+k*9,y+Math.abs(k)*6-5,4,ink);
    }
    box(c,x-1,y-2,3,15,sun);line(c,x-8,y+12,17,sun);
  }else if(layout===1){
    for(const k of [-1,1])for(let j=0;j<4;j++)box(c,x+(k<0?-13:2),y-9+j*4,11,2,trim);
    box(c,x-1,y-7,2,15,sun);
  }else if(layout===2){
    panel(c,x-9,y-9,19,20,navy,trim);
    gem(c,x,y,5,mint);
    for(const k of [-1,1])for(let j=0;j<3;j++){
      box(c,x-5+j*5,y+(k<0?-14:10),2,5,trim);
      box(c,x+(k<0?-14:10),y-5+j*5,5,2,trim);
    }
  }else{
    for(const k of [-1,1])for(let j=0;j<3;j++)box(c,x+(k<0?-14:4),y-5+j*4,10,2,trim);
    gem(c,x,y,12,trim);gem(c,x,y,8,ink);gem(c,x,y,4,sun);
  }
  c.restore();
}

function ticketGate(c,x,y){
  panel(c,x-11,y-9,23,20,'#452e62',lilac);
  for(const z of [-13,9]){
    panel(c,x+z,y-13,6,24,navy,lilac);
    box(c,x+z+2,y-10,2,5,mint);
  }
  for(let j=0;j<5;j++){
    box(c,x-5+j,y-1+j,2,2,paper);box(c,x+4-j,y-1+j,2,2,paper);
  }
  glow(c,x,y+11,21,lilac);
}

export function paintStationBase(canvas,plan,level,sky){
  canvas.width=arcWidth*24;canvas.height=arcHeight*24;
  const c=canvas.getContext('2d'),{stops,layout,[level]:tiles}=arcadeStation(plan);
  c.imageSmoothingEnabled=false;
  const hall=level==='hall';
  const [stone,base,edge,trim]=plan.palette;
  box(c,0,0,canvas.width,canvas.height,ink);
  for(const stop of stops)windows(c,plan,sky,stop);
  if(!hall){
    for(let i=0;i<86;i++){
      const x=i*12;
      box(c,x,77,6,62,stone);box(c,x,77,1,62,edge);
      box(c,x+4,98,4,2,trim);
    }
    for(const y of [79,118,136]){
      box(c,0,y,canvas.width,5,edge);
      line(c,0,y,canvas.width,paper);line(c,0,y+3,canvas.width,base);
    }
  }
  for(const [p,tile] of tiles.entries()){
    if(arcY(p)<(hall?3:6) || tile==='~')continue;
    const x=px(p)-12,y=py(p)-12;
    const n=(p*997+plan.stamp)%31;
    if(tile==='#'){
      panel(c,x,y,25,26,base,edge);
      panel(c,x+3,y+1,18,21,stone,trim);
      for(let j=0;j<4;j++)box(c,x+5+4*j,y+4,2,13,base);
      if(!(p%4)){
        panel(c,x+7,y+3,10,14,trim,paper);
        glow(c,x+12,y+9,27,trim);
      }
    }else{
      const pale=(arcY(p)+arcX(p))%2;
      box(c,x,y,24,24,stone);
      box(c,x,y,23,23,pale?base:edge);
      box(c,x,y,23,23,pale?'#1820353f':'#16172d83');
      line(c,x,y,23,'#fdf1d82a');
      for(const d of [4,18])for(const v of [4,18])box(c,x+d,y+v,1,1,'#ffecbe48');
      if(!n)for(let j=0;j<3;j++)line(c,x+5+j*3,y+7+j*4,6,stone);
      if(layout===0){
        for(const z of [7,15]){
          line(c,x,y+z,23,stone);line(c,x,y+z+1,23,'#ffe9c627');
          line(c,x+(n+z)%14,y+z-4,6,'#ffe9c621');
        }
      }else if(layout===1){
        for(const dx of [0,19])for(const dy of [0,19])box(c,x+dx,y+dy,4,4,'#e2af6c3e');
      }else if(layout===2 && n%5===1){
        for(let j=0;j<4;j++)box(c,x+5,y+5+j*4,13,2,stone);
      }else if(layout===3 && n%7===1){
        box(c,x+3,y+3,17,1,trim+'6f');box(c,x+3,y+3,1,7,trim+'6f');
      }
      if(arcY(p)===16 || (hall && arcX(p)%14===7)){
        box(c,x,y,24,24,'#8e384fa8');
        for(const z of [1,22]){
          if(arcY(p)===16)line(c,x,y+z,24,'#f3c283b0');
          else box(c,x+z,y,1,24,'#f3c283b0');
        }
        gem(c,x+12,y+12,5,'#fde1b497');gem(c,x+12,y+12,3,stone);
      }
      if(tile==='+')for(const z of [0,21])box(c,x,y+z,24,3,trim);
      if(!hall && arcY(p)===6){
        box(c,x,y,24,4,sun);for(let z=0;z<4;z++)box(c,x+z*6,y,3,4,ink);
      }
    }
  }
  for(const {x} of stops)medallion(c,x*24+12,hall?204:252,layout,trim);
  for(const [p,tile] of tiles.entries()){
    if(!['b','g','m'].includes(tile))continue;
    const x=px(p),y=py(p);
    for(let j=0;j<9;j++)box(c,x-12+j,y+8+j,24,1,'#01061660');
  }
  for(const [p,tile] of tiles.entries()){
    const x=px(p),y=py(p);
    if(tile==='H')stair(c,p,hall);
    if(tile==='N')ticketGate(c,x,y);
    if(tile==='g')garden(c,x,y,p,plan.biome==='frost');
    if(tile==='m')furnishings(c,x,y,layout,trim,p);
    if(tile==='b'){
      const fabric=[['#824640','#b86a4e'],['#833446','#b54963'],['#305169','#4f829d'],['#3d3a80','#6267b0']][layout];
      for(const d of [-9,7])box(c,x+d,y-3,3,13,ink);
      for(let j=0;j<3;j++)panel(c,x-11,y-10+j*5,23,7,fabric[j===0?0:1],layout===0?'#f9ae6a':trim);
      for(const d of [-11,9])box(c,x+d,y-5,3,11,stone);
    }
  }
  // Sunlight crosses floors and furniture but never muddies the player or UI.
  for(const {x} of stops){
    for(const side of [-1,1])for(let y=72;y<216;y+=2){
      c.globalAlpha=(216-y)/144*.15;
      const left=x*24+12+side*87-Math.floor((y-72)/3);
      box(c,left,y,32,2,paper);
      box(c,left+39,y,6,2,paper);
    }
    c.globalAlpha=1;
  }
}

// The doors share the collision tile's centre. Only the current crossing is
// interpolated. No simulation turn is charged for camera or train animation.
function tram(c,x,trim,k,layout){
  for(const d of [-41,27]){
    panel(c,x+d,118,15,12,navy,paper);
    box(c,x+d+5,120,5,4,ink);
  }
  panel(c,x-54,81,108,44,navy,trim);
  panel(c,x-49,77,98,9,navy,paper);
  if(layout===0){
    for(let j=0;j<3;j++)panel(c,x-43-j*5,68+j*4,86+j*10,8,'#894437',sun);
    for(const side of [-1,1])panel(c,x+side*49-4,73,9,8,red,paper);
  }else if(layout===1){
    for(let j=0;j<16;j++)box(c,x-46+6*j,79,4,4,j%2?sun:trim);
  }else if(layout===2){
    for(const z of [-41,-1,22])panel(c,x+z,72,18,10,navy,trim);
    for(let j=0;j<6;j++)box(c,x-37+6*j,80,3,2,paper);
  }else{
    for(let j=0;j<5;j++)for(const d of [-1,1])box(c,x+d*(j*8+9),78-j*2,3,j*2+4,trim);
  }
  box(c,x-52,109,104,10,trim);line(c,x-52,118,104,paper);
  for(const side of [-1,1]){
    for(let j=0;j<2;j++){
      const a=x+(17+j*17)*side-8;
      panel(c,a,86,16,21,ink,mint);
      box(c,a+2,88,12,15,'#4483a0');
      box(c,a+3,89,10,3,'#9bdef4');
      for(let n=0;n<5;n++)box(c,a+3+n,99-n,2,2,'#bcf7ff');
    }
    box(c,x+side*48-1,110,4,6,paper);glow(c,x+side*48,112,17,sun);
  }
  panel(c,x-12,84,24,41,ink,trim);
  badge(c,x,96,k+1,paper);
  for(let j=0;j<3;j++)box(c,x-10,111+j*5,20,2,mint);
  panel(c,x-10,126,21,17,navy,sun);
  for(let j=0;j<3;j++)line(c,x-8,129+j*4,17,paper);
}

export function paintStation(c,plan,s,previous,frame,mix,bob,u){
  const {stops,layout}=arcadeStation(plan),goal=stationGoal(plan,s);
  const ride=s.level==='platform' && Math.abs(previous-s.at)>1 && arcY(previous)===arcY(s.at) && mix<1;
  const trim=plan.palette[3];
  for(const stop of stops){
    const worker=stop.staff[s.level],{at}=dutyAt(worker,s.turn);
    const before=dutyAt(worker,Math.max(0,s.turn-1)).at,shift=s.at===at?10:0;
    const a=Math.round(px(before)*(1-mix)+px(at)*mix)+shift;
    const b=Math.round(py(before)*(1-mix)+py(at)*mix)-shift;
    const helped=s.level==='hall'?s.ticket:s.tool && s.stop===stop.k;
    resident(c,a,b,worker.style,trim,goal.worker===worker?false:helped?true:null,bob);
    if(s.level!=='platform')continue;
    const x=px(stop.dock),y=py(stop.dock),wait=departureIn(stop,s);
    const color=wait?red:mint;
    if(!wait && !ride){
      tram(c,x,trim,stop.k,layout);
      if(s.ticket)scenicCar(c,plan,x+93,124,frame);
    }
    if(!wait || ride)glow(c,x,y,20,trim);
    badge(c,x,y,stop.k+1,color);
    for(const dx of [-17,17]){
      box(c,x+dx-1,y-17,3,15,ink);
      panel(c,x+dx-3,y-20,8,11,color,paper);
      glow(c,x+dx,y-15,12,color);
    }
    const rx=px(stop.relay),ry=py(stop.relay),broken=s.stop===stop.k && !s.repaired;
    const charge=broken?(s.tool && !goal.wait?sun:red):mint;
    panel(c,rx-10,ry-10,21,22,ink,charge);
    for(let j=0;j<6;j++){
      box(c,rx+1-j,ry-7+j,5,1,charge);
      box(c,rx+2-j,ry+j-1,4,1,charge);
    }
    glow(c,rx,ry,18,charge);
    if(broken)for(let j=0;j<10;j++){
      const phase=(j/10+frame/45)%1;
      box(c,rx+Math.round(Math.sin(j*13)*phase*15),ry-4-Math.round(Math.sin(phase*Math.PI)*15),2,2,j%2?paper:sun);
    }
  }
  if(ride)tram(c,u,trim,Math.floor(arcX(s.at)/14),layout);
}

export function paintStationMap(c,plan,s){
  const site=arcadeStation(plan);
  const colors={'.':'#536b7d','+':'#b98d6a','~':'#142441',H:'#9bd4ff',N:lilac,R:mint,D:paper};
  for(const [p,tile] of site[s.level].entries())box(c,arcX(p)*6,arcY(p)*6,6,6,colors[tile]||ink);
  const mark=(p,r,col)=>gem(c,arcX(p)*6+3,arcY(p)*6+3,r,col);
  for(const stop of site.stops){
    mark(stop.lift,4,colors.H);
    mark(dutyAt(stop.staff[s.level],s.turn).at,4,paper);
    if(s.level==='hall')mark(stop.door,4,lilac);
    else mark(stop.dock,4,departureIn(stop,s)?red:mint);
  }
  mark(stationGoal(plan,s).at,6,sun);
  mark(s.at,7,ink);mark(s.at,5,'#ff94c0');
}
