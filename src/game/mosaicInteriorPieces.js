import { walkerPose,walkSprite } from './crossingWalker.js';
import { suitLayer } from './mosaicScoutSuits.js';
import { adjacentSentry, upperFloor, levelSize, barrier, collected, interiorColumn, interiorReady, interiorRow, threatened } from './mosaicInterior.js';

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

export function paintScout(ctx,outfit,pose){
  const palette=outfit?{...cloth,a:outfit.scarf||cloth.a,y:outfit.stitch||cloth.y,
    c:outfit.coat||cloth.c,b:outfit.shade||cloth.b}:cloth;
  if(outfit?.pennant){
    const {wing,coat,stitch,gold:bright}=outfit.pennant;
    ctx.save();
    if(wing)ctx.scale(-1,1);
    ctx.fillStyle=ink;ctx.fillRect(-21,-37,6,46);
    ctx.fillStyle=bright?gold:stitch;ctx.fillRect(-19,-36,2,43);
    for(let i=0;i<5;i++){
      ctx.fillStyle=ink;ctx.fillRect(-22-i*3,-36+i,5,17-2*i);
      ctx.fillStyle=bright?gold:coat;ctx.fillRect(-21-i*3,-34+i,3,13-2*i);
    }
    ctx.fillStyle=bright?pearl:stitch;ctx.fillRect(-28,-30,6,4);
    if(outfit.pennant.beacon){
      // A silver star stays readable even when the pennant also has gold trim.
      ctx.fillStyle=ink;ctx.fillRect(-31,-35,11,13);ctx.fillRect(-33,-32,15,7);
      ctx.fillStyle=mist;ctx.fillRect(-27,-35,3,13);ctx.fillRect(-33,-30,15,3);
      ctx.fillStyle=pearl;ctx.fillRect(-29,-32,7,7);
    }
    if(outfit.pennant.favor){
      ctx.fillStyle=ink;ctx.fillRect(-21,-44,11,12);
      ctx.fillStyle='#ffcb6b';ctx.fillRect(-19,-42,7,8);
      ctx.fillStyle=ink;ctx.fillRect(-17,-40,3,4);
    }
    if(outfit.pennant.overture){
      ctx.fillStyle=ink;ctx.fillRect(-39,-42,7,21);
      ctx.fillStyle='#ffae87';ctx.fillRect(-38,-40,5,16);
      ctx.fillStyle=pearl;
      for(let j=0;j<3;j++)ctx.fillRect(-37,-39+j*5,3,3);
    }
    if(outfit.pennant.scenic){
      // Three glass lenses earned on the upper route, under the silver star.
      for(let j=0;j<3;j++){
        ctx.fillStyle=ink;ctx.fillRect(-38+j*6,-21,6,8);
        ctx.fillStyle='#78ffdf';ctx.fillRect(-37+j*6,-20,4,5);
        ctx.fillStyle=pearl;ctx.fillRect(-37+j*6,-20,2,2);
      }
    }
    ctx.restore();
  }
  if(!outfit?.walker||!walkSprite(ctx,outfit,pose)){
    if(outfit?.suit)suitLayer(ctx,outfit.suit,false);
    bitmap(ctx,scout,palette,4);
    if(outfit?.suit)suitLayer(ctx,outfit.suit,true);
  }
  if(outfit?.brooch){
    const {wing,orbit,stitch}=outfit.brooch;
    ctx.fillStyle=ink;ctx.fillRect(2,3,14,13);
    ctx.fillStyle=orbit;ctx.fillRect(4,5,10,9);
    ctx.fillStyle=stitch;ctx.fillRect(wing?4:7,wing?8:4,wing?10:4,wing?3:11);
    ctx.fillStyle=pearl;ctx.fillRect(8,8,3,3);
  }
  if(outfit?.crest){
    const {stitch,coat,seed}=outfit.crest;
    ctx.fillStyle=ink;ctx.fillRect(-18,-31,36,13);
    for(let i=-2;i<=2;i++){
      const height=4+((seed+Math.abs(i)*2)%3)*3;
      ctx.fillStyle=coat;ctx.fillRect(i*6-3,-20-height,6,height);
      ctx.fillStyle=stitch;ctx.fillRect(i*6-2,-20-height,4,3);
    }
    ctx.fillStyle='#fff9c1';ctx.fillRect(-2,-24,4,5);
  }
  if(outfit?.orbit){
    ctx.save();
    for(const dir of [-1,1]){
      ctx.translate(dir*28,-11);
      for(let y=-6;y<=6;y+=2){
        const span=8-Math.abs(y);
        ctx.fillStyle=ink;ctx.fillRect(-span-2,y-1,span*2+4,4);
      }
      for(let y=-6;y<=6;y+=2){
        const span=8-Math.abs(y);
        ctx.fillStyle=outfit.orbit;ctx.fillRect(-span,y,span*2,2);
      }
      ctx.fillStyle='#fff';ctx.fillRect(-2,-3,4,6);
      ctx.translate(-dir*28,11);
    }
    ctx.restore();
  }
}

export function paintInterior(ctx,room,s,base,from=s,mix=1,outfit) {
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
  const high=upperFloor(s.at);
  if(high)rect(0,0,832,576,'#08657630');
  for(let i=0;i<levelSize;i++)if(room.floor[i+(high?levelSize:0)]){
    if(room.mode==='glide'){
      rect(x(i)-32,y(i)-32,64,64,'#53bfff52');
      const r=(i*17+room.seed)%32;
      line([[x(i)-24+r,y(i)+13],[x(i)+r-6,y(i)-5]],'#d6ffff52',3);
      line([[x(i)-11+r,y(i)+9],[x(i)+r-4,y(i)+2]],'#d6ffff52',2);
    }
    ctx.strokeStyle='#e2f5ff24';ctx.lineWidth=1;
    ctx.strokeRect(x(i)-31.5,y(i)-31.5,63,63);
  }
  for(const p of room.brakes)place(p,()=>{
    rect(-24,-21,48,42,ink);
    for(let i=-1;i<=1;i++)rect(-17,i*10-3,34,6,mist);
  });
  room.stairs.forEach((p,i)=>place(p,()=>{
    const tint=i===0?gold:mist;
    rect(-27,-27,54,54,ink);
    const dir=high?1:-1;
    for(let k=0;k<4;k++){
      rect(-22,dir*(13-k*9)-3,19+7*k,6,'#54768b');
    }
    label(i?'B':'A',-12,0,tint);
    line([[3,0],[12,dir*11],[21,0]],tint,5);
    line([[12,-dir*12],[12,dir*10]],tint,5);
  }));
  if(room.mode==='outage'){
    const n=room.targets.filter((_,i)=>collected(room,s,i)).length;
    const r=172+114*n;
    const dark=ctx.createRadialGradient(x(s.at),y(s.at),60,x(s.at),y(s.at),r);
    dark.addColorStop(0,'#00031000');dark.addColorStop(1,ready?'#010b2222':'#010818b3');
    rect(0,0,832,576,dark);
  }
  const flooded=room.mode==='surge';
  for(const p of threatened(room,s.turn+1,s.mask))place(p,()=>{
    rect(-32,-32,64,64,flooded?'#28bfff73':'#f835517c');
    if(flooded){
      for(const b of [-12,9])line([[-32,b],[-22,b-6],[-8,b],[0,b-6],[9,b],[22,b-6],[32,b]],'#b2fcff',4);
    }else{
      for(let j=-1;j<2;j++)line([[j*16-14,19],[j*16+14,-19]],'#ffc9ae99',4);
      rect(-29,-29,58,3,rose);rect(-29,26,58,3,rose);
    }
  });
  const door=ready?mist:ice;
  if(!high)place(room.door,()=>{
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
    if(high!==upperFloor(p))return;
    const active=collected(room,s,i);
    if(active) {
      disc(0,0,17,ink);line([[-10,0],[-3,8],[10,-8]],mist,5);
      return;
    }
    const unlock=room.mode!=='signal' || s.mask===(1<<i)-1;
    const colour=unlock?gold:'#a9bbd5';
    if(unlock)aura(0,0,45,'#ffb43991');
    switch(room.mode){
      case 'duel': {
        const armed=(s.turn+1+i+room.seed)%3===0;
        const tint=armed?rose:gold;
        if(adjacentSentry(room,s)===i){
          ctx.strokeStyle=mist;ctx.lineWidth=4;ctx.strokeRect(-29,-29,58,58);
        }
        rect(-21,-18,42,36,ink);
        for(const a of [-1,1]){
          rect(a*20-5,-12,10,26,ink);
          rect(a*20-2,-10,5,20,tint);
          rect(a*14-3,-22,6,6,tint);
        }
        rect(-14,-13,28,21,'#704056');
        rect(-15,-9,30,10,ink);
        rect(-10,-7,20,6,tint);
        rect(-4,-7,8,6,pearl);
        const hp=i===2&&!s.damaged?2:1;
        rect(-16,14,32,10,ink);
        for(let k=0;k<hp;k++)rect(k*15-hp*7,16,12,5,rose);
        if(armed)label('!',0,-19,pearl,19);
        break;
      }
      case 'glide': {
        const shard=[[0,-23],[17,-7],[12,11],[0,23],[-12,11],[-17,-7],[0,-23]];
        line(shard,ink,10);ctx.fillStyle='#147faa';ctx.fill();line(shard,ice,4);
        line([[0,-22],[-7,-6],[0,22],[6,-6],[0,-22]],pearl,3);
        line([[-16,-6],[17,-6]],ice);break;
      }
      case 'ascent':
        ctx.rotate(.67);
        disc(0,-10,17,ink);rect(-8,0,17,26,ink);
        disc(0,-10,13,gold);disc(0,-10,7,ink);
        rect(-4,1,7,21,gold);rect(0,9,10,5,gold);rect(0,17,10,5,gold);break;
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
    ctx.translate(0,outfit?.walker?-3:-3-4*Math.sin(mix*Math.PI));
    paintScout(ctx,outfit,walkerPose(from.at,s.at,13,mix,s.done?11:s.crate!==from.crate?10:0,false));
  },from.at);
  ctx.restore();
}
