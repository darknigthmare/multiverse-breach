import { drawInteriorRoom } from './mosaicInteriorArt.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { guardianPortrait } from './mosaicGuardianArt.js';
import { guildColors } from './mosaicCounter.js';
import { floorProjection } from './rpgArenaFloor.js';
import { isPulse, nextRune, threat } from './mosaicDescent.js';

const ice='#bffaff',mint='#55ffd5',ink='#08172f',gold='#ffd675',red='#ff5a6c';
const cellX=i=>i%13*64+32,cellY=i=>Math.floor(i/13)*64+32;
function tile(ctx,x,y,w,h,tint){
  ctx.fillStyle=tint;ctx.fillRect(x,y,w,h);
}
function jewel(ctx,x,y,r,tint){
  for(let i=0;i<r;i+=2)tile(ctx,x-r+i,y-i,2*(r-i),2*i+2,tint);
}
export function descentFloor(ctx,plan,depth){
  const floor=plan.floors[depth];
  drawInteriorRoom(ctx,floor,false,guildColors(plan.room));
  if(!depth)return;
  tile(ctx,0,0,832,576,'#080e28a8');
  // The vault has a low ceiling with buttresses instead of a window.
  tile(ctx,0,0,832,64,ink);
  for(let x=0;x<832;x+=64){
    tile(ctx,x,0,62,54,'#243348');
    tile(ctx,x,51,62,4,'#627b92');
    for(let i=0;i<6;i++)tile(ctx,x+5*i,24+i*4,62-i*10,5,'#132337');
    if(x%128===0){
      tile(ctx,x+23,4,16,24,ink);
      jewel(ctx,x+31,20,8,plan.site.color);
    }
  }
  for(const p of [floor.exit,...floor.targets]){
    const x=cellX(p),y=cellY(p);
    const gradient=ctx.createRadialGradient(x,y,0,x,y,116);
    gradient.addColorStop(0,plan.site.color+'6a');gradient.addColorStop(1,plan.site.color+'00');
    tile(ctx,x-116,y-116,232,232,gradient);
  }
  floor.floor.forEach((open,p)=>{
    if(!open)return;
    for(const d of [-13,-1,1,13])if(!floor.floor[p+d]){
      tile(ctx,cellX(p)+(d===1?29:-31),cellY(p)+(d===13?29:-31),
        Math.abs(d)===1?3:62,Math.abs(d)===1?62:3,'#9cc8e165');
    }
  });
}
function roomArt(ctx,plan,s,background,outfit){
  const floor=plan.floors[s.level],choice=s.level?s.second:s.first;
  ctx.drawImage(background,0,0);
  for(let p=14;p<104;p++)if(floor.floor[p]){
    const x=cellX(p),y=cellY(p);
    tile(ctx,x-31,y-31,62,62,'#87dfff10');
    if(isPulse(floor,s.turn,p)){
      tile(ctx,x-29,y-29,58,58,'#b4254dce');
      for(let j=0;j<3;j++)for(let i=0;i<10;i++)tile(ctx,x-27+j*16+i*2,y+18-i*4,5,4,'#ffd9a8');
      tile(ctx,x-28,y+25,56,4,red);
    }else if(isPulse(floor,s.turn+1,p)){
      for(let j=-1;j<2;j++)tile(ctx,x+10*j-3,y+21,6,5,gold);
    }
  }
  const exit=floor.exit,x=cellX(exit),y=cellY(exit);
  const c=choice<0?'#8894b5':mint;
  tile(ctx,x-29,y-29,58,58,ink);
  for(let i=0;i<5;i++)tile(ctx,x-22+5*i,y+18-i*9,8,6,c);
  tile(ctx,x+14,y-19,7,32,c);tile(ctx,x+9,y+6,17,5,c);tile(ctx,x+13,y+11,9,5,c);
  if(choice<0){
    tile(ctx,x-12,y-4,24,22,gold);tile(ctx,x-9,y-14,18,14,gold);
    tile(ctx,x-5,y-10,10,6,ink);tile(ctx,x-2,y+3,4,9,ink);
  }
  floor.targets.forEach((p,i)=>{
    const x=cellX(p),y=cellY(p);
    const unavailable=i===s.first && !!s.level || (choice!==-1 && choice!==i);
    const tint=unavailable?'#77839b':i===nextRune(plan,s)?gold:choice===i?mint:ice;
    jewel(ctx,x,y,32,tint);jewel(ctx,x,y,26,ink);
    ctx.font='bold 28px system-ui';ctx.textAlign='center';ctx.fillStyle=tint;
    ctx.fillText(unavailable?'×':choice===i?'✓':i+1,x,y+10);
  });
  const px=cellX(s.at),py=cellY(s.at);
  tile(ctx,px-30,py+27,60,4,mint);tile(ctx,px-30,py-31,60,4,mint);
  ctx.translate(px,py);paintScout(ctx,outfit);
}

function bossArt(ctx,plan,s,outfit){
  const {site,room}=plan;
  const {shade,base,light,metal,accent}=site.material;
  const sky=ctx.createLinearGradient(0,0,0,380);
  sky.addColorStop(0,ink);sky.addColorStop(1,base);
  tile(ctx,0,0,832,576,sky);
  // A cutaway of the boss chamber. Columns carry the same pattern as
  // the entrance. The two inset sockets correspond to the chosen runes.
  for(const x of [18,116,370,680,786]){
    tile(ctx,x-20,0,72,386,shade);
    for(let i=0;i<4;i++)tile(ctx,x-14+16*i,0,4,370,light);
    tile(ctx,x-20,288,72,9,metal);
    tile(ctx,x-27,300,86,80,ink);
    jewel(ctx,x+16,141,32,shade);jewel(ctx,x+16,141,16,accent);
  }
  const p=floorProjection(832,576,.6);
  tile(ctx,0,344,832,232,shade);
  for(let i=0;i<10;i++){
    const z=i*.2-1;
    const [,y]=p(0,z);
    tile(ctx,0,y,832,i+2,base);
    for(let j=-8;j<9;j++){
      const [x,y]=p(j*.18,z),[u,v]=p(j*.18,z+.2);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);
      ctx.strokeStyle=light;ctx.lineWidth=2;ctx.stroke();
    }
  }
  for(const [x,y,w] of [[187,443,106],[580,407,195]]){
    ctx.beginPath();ctx.ellipse(x,y,w,24,0,0,Math.PI*2);ctx.fillStyle='#061425d9';ctx.fill();
    ctx.strokeStyle=x<300?mint:gold;ctx.lineWidth=4;ctx.stroke();
  }
  ctx.save();ctx.translate(184,338);ctx.scale(3.55,3.55);paintScout(ctx,outfit);ctx.restore();
  if(s.boss){
    const t=threat(plan,s);
    const halo=ctx.createRadialGradient(580,240,0,580,240,226);
    halo.addColorStop(0,t?.surge?'#ff525ba1':accent+'a1');halo.addColorStop(1,accent+'00');
    tile(ctx,348,0,468,483,halo);
    guardianPortrait(ctx,room,580,248,7,true,s.boss*2<=plan.health,s.round%4===3);
    for(let i=0;i<(t?.damage||0);i++)jewel(ctx,578+34*(i-(t.damage-1)*.5),51,14,red);
    for(let i=0;i<(t?.guard||0);i++)jewel(ctx,555+i*42,88,14,ice);
  }else{
    ctx.save();ctx.translate(580,282);ctx.scale(4,4);
    paintScout(ctx,{...outfit,suit:{...guildColors(room),style:room.style,seed:room.seed}});
    ctx.restore();
    for(let i=0;i<10;i++)jewel(ctx,450+((i*71)%265),90+(i%3)*15,8,gold);
  }
  for(let i=0;i<5;i++)jewel(ctx,92+i*46,511,17,i<s.energy?mint:light);
  for(let i=0;i<plan.health;i++)tile(ctx,422+i*16,500,12,20,i<s.boss?red:light);
}

export function paintDescent(ctx,plan,s,background,outfit){
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(s.level<2)roomArt(ctx,plan,s,background,outfit);
  else bossArt(ctx,plan,s,outfit);
  ctx.restore();
}
