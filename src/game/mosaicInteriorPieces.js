import { barrier, collected, interiorColumn, interiorReady, interiorRow, threatened } from './mosaicInterior.js';

const mist='#74f7d8', ice='#97e8ff', ink='#081524', gold='#ffcb6b', pearl='#fff7da', rose='#ff697b';
const x=p=>interiorColumn(p)*64+32, y=p=>interiorRow(p)*64+32;
const scout=[
  '    kkkkk    ',
  '   kcwwwck   ',
  '  kcwccccbk  ',
  '  kcccbbbdk  ',
  ' kcckkkkkkkk ',
  ' kbkkwkkkwkk ',
  ' kdbkkkkkkdk ',
  '  kkyaaaayk  ',
  ' kaykkyykkbk ',
  'kakcbkcckbck ',
  ' kkwbkaakbwk ',
  '  kddkbbkddk ',
  '   kbbkkbbk  ',
  '   kwdkkdwk  ',
  '   kkk  kkk  '
];
const cloth={k:'#081423',d:'#223857',w:'#f2fffc',a:'#ff7844',y:'#ffdb73',c:'#55eee5',b:'#1185a6'};
const antlers=[
  '  v     v  ',
  '  vr   rv  ',
  '   vvvvv   ',
  '  vmmmmmv  ',
  ' vrpppprrv ',
  '  vvvvvvv  ',
  ' vrvmrmvrv ',
  'pv vmmmv vp',
  '  vmv vmv  ',
  '  rv   vr  '
];
const shadow={v:'#220f26',m:'#7e274a',p:'#fff1d2',r:'#ff4a52'};
function bitmap(ctx,pattern,palette,k) {
  pattern.forEach((row,j)=>{
    for(let i=0;i<row.length;i++){
      const colour=palette[row[i]];
      if(colour){ctx.fillStyle=colour;ctx.fillRect((i-row.length/2)*k,(j-pattern.length/2)*k,k,k);}
    }
  });
}

export function paintInterior(ctx,room,s,base,from=s,mix=1) {
  ctx.save();
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(base,0,0);
  const ready=interiorReady(room,s);
  function rect(a,b,w,h,c){ctx.fillStyle=c;ctx.fillRect(a,b,w,h);}
  function disc(a,b,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(a,b,r,0,2*Math.PI);ctx.fill();}
  function aura(a,b,r,c){
    const glow=ctx.createRadialGradient(a,b,0,a,b,r);
    glow.addColorStop(0,c);glow.addColorStop(1,c.slice(0,7)+'00');
    rect(a-r,b-r,r*2,r*2,glow);
  }
  function line(points,c,w=3) {
    ctx.beginPath();
    for(const [a,b] of points)ctx.lineTo(a,b);
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
  }
  function label(msg,a,b,c,size=22){
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 '+size+'px monospace';
    ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.strokeText(msg,a,b);
    ctx.fillStyle=c;ctx.fillText(msg,a,b);
  }
  function place(p,draw,prev=p) {
    ctx.save();
    ctx.translate(Math.round(x(p)*mix+x(prev)*(1-mix)),Math.round(y(p)*mix+y(prev)*(1-mix)));
    draw();
    ctx.restore();
  }
  for(let i=0;i<117;i++)if(room.floor[i]){
    ctx.strokeStyle='#e2f5ff24';ctx.lineWidth=1;
    ctx.strokeRect(x(i)-31.5,y(i)-31.5,63,63);
  }
  if(room.mode==='outage'){
    const n=room.targets.filter((_,i)=>collected(room,s,i)).length;
    const r=172+114*n;
    const dark=ctx.createRadialGradient(x(s.at),y(s.at),60,x(s.at),y(s.at),r);
    dark.addColorStop(0,'#00031000');dark.addColorStop(1,ready?'#010b2222':'#010818b3');
    rect(0,0,832,576,dark);
  }
  const flooded=room.mode==='surge';
  for(const p of threatened(room,s.turn+1))place(p,()=>{
    rect(-32,-32,64,64,flooded?'#28bfff73':'#f835517c');
    if(flooded){
      for(const b of [-12,9])line([[-32,b],[-22,b-6],[-8,b],[0,b-6],[9,b],[22,b-6],[32,b]],'#b2fcff',4);
    }else{
      for(let j=-1;j<2;j++)line([[j*16-14,19],[j*16+14,-19]],'#ffc9ae99',4);
      rect(-29,-29,58,3,rose);rect(-29,26,58,3,rose);
    }
  });
  const door=ready?mist:ice;
  place(room.door,()=>{
    aura(0,0,52,door+'90');
    rect(-25,-22,50,48,ink);rect(-20,-19,40,44,'#1c5162');
    for(const j of [-1,1])rect(j*22-3,-22,6,48,door);
    for(const a of [-8,6])line([[-12,a],[0,a+9],[12,a]],door,5);
    rect(-29,23,58,5,door);
  });
  room.guards.forEach((p,i)=>place(p,()=>{
    rect(-22,-20,44,44,ink);rect(-16,-16,32,32,'#66354c');
    disc(0,0,16,ink);disc(0,0,11,rose);disc(-2,-3,5,pearl);
    ctx.rotate((Math.floor((s.turn+1+i)/2)+i*2+(room.seed%4))*Math.PI/2);
    line([[-10,-19],[0,-27],[10,-19]],'#ffe197',5);
  }));
  room.gates.forEach((p,i)=>place(p,()=>{
    if(!barrier(room,s,p)){rect(-28,21,56,4,mist);return;}
    rect(-29,-20,58,43,ink);
    for(let k=-2;k<=2;k++)rect(k*10-3,-17,6,36,'#74829a');
    rect(-28,-19,56,5,rose);rect(-28,15,56,5,rose);
    label(i+1,0,1,rose);
  }));
  room.targets.forEach((p,i)=>place(p,()=>{
    const active=collected(room,s,i);
    if(active) {
      disc(0,0,17,ink);line([[-10,0],[-3,8],[10,-8]],mist,5);
      return;
    }
    const unlock=room.mode!=='signal' || s.mask===(1<<i)-1;
    const colour=unlock?gold:'#a9bbd5';
    if(unlock)aura(0,0,45,'#ffb43991');
    switch(room.mode){
      case 'defense': {
        const left=room.limits[i]-s.turn;
        const tint=left<=4?rose:gold;
        const shield=[[-21,-16],[0,-24],[21,-16],[19,6],[0,23],[-19,6],[-21,-16]];
        ctx.beginPath();for(const [a,b] of shield)ctx.lineTo(a,b);ctx.fillStyle=ink;ctx.fill();line(shield,tint,4);
        label(Math.max(0,left),0,-1,tint,24);
        break;
      }
      case 'stealth':
        ctx.rotate(.55);
        rect(-15,-19,30,38,ink);rect(-11,-15,22,32,pearl);
        for(const q of [-1,1]){
          rect(-20,q*16-5,40,11,ink);rect(-16,q*16-2,32,5,gold);
        }
        rect(-12,-3,24,7,'#b33b34');disc(0,0,6,'#ed6138');break;
      case 'outage':
        ctx.rotate(.58);
        rect(-13,-24,26,48,ink);rect(-9,-16,18,32,'#a06422');
        for(const j of [-1,1])rect(-9,16*j-4,18,8,gold);
        line([[3,-11],[-4,0],[4,0],[-3,11]],pearl,4);break;
      case 'freight':
        rect(-26,-26,52,52,ink);
        for(let z=0;z<4;z++){
          ctx.rotate(Math.PI/2);
          rect(-25,-25,19,6,gold);rect(-25,-25,6,19,gold);
        }
        rect(-7,-7,14,14,gold);break;
      case 'surge':
        disc(0,0,23,ink);disc(0,0,18,gold);disc(0,0,13,ink);
        for(let j=0;j<3;j++){ctx.rotate(Math.PI/3);rect(-16,-2,32,4,gold);}
        disc(0,0,6,pearl);break;
      default:
        disc(0,0,25,ink);disc(0,0,21,colour);disc(0,0,17,ink);label(i+1,0,2,colour,27);
    }
  }));
  if(s.crate>=0)place(s.crate,()=>{
    rect(-25,-27,50,53,ink);rect(-21,-22,42,45,'#a75e31');
    for(const k of [-1,1])line([[-18,k*18],[18,-k*18]],gold,5);
    for(const k of [-1,1])rect(-21,k*19-3,42,5,'#ffdb98');
    rect(-6,-5,12,12,ink);rect(-3,-2,6,6,gold);
  },from.crate);
  if(s.pursuer>=0)place(s.pursuer,()=>{
    aura(0,0,59,'#ff1a42b5');bitmap(ctx,antlers,shadow,4);
    if(s.turn%3===2)label('!',0,-25,rose);
  },from.pursuer);
  place(s.at,()=>{
    disc(0,2,28,'#041020cf');
    ctx.strokeStyle=s.failed?rose:mist;ctx.lineWidth=3;ctx.stroke();
    ctx.translate(0,-3-4*Math.sin(mix*Math.PI));
    bitmap(ctx,scout,cloth,4);
  },from.at);
  ctx.restore();
}
