import { drawWarden, tile, lens } from './sanctumSprite.js';
import { guildColors } from './mosaicCounter.js';
import { drawInteriorRoom } from './mosaicInteriorArt.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { sanctumThreat } from './mosaicSanctum.js';

const ink='#070f21',silver='#d6edf9',gold='#ffd276',red='#ff586c',mint='#6bffe8';
const x=p=>p%13*64+32,y=p=>Math.floor(p/13)*64+32;
export function sanctumBase(c,plan){
  const tiles=Array.from({length:9},(_,j)=>plan.floor.slice(j*13,j*13+13).map(f=>f?'.':'#').join(''));
  drawInteriorRoom(c,{...plan.room,tiles},false,guildColors(plan.room));
  tile(c,0,0,832,128,'#061328ac');
  tile(c,0,512,832,64,ink);
}
export function paintSanctum(c,plan,s,background,outfit){
  const {hit,phase}=sanctumThreat(plan,s);
  const weak=plan.stones[s.weak]%13;
  c.save();
  c.imageSmoothingEnabled=false;
  c.drawImage(background,0,0);
  if(s.boss)drawWarden(c,plan.room.mode,guildColors(plan.room),phase);
  else{
    c.translate(416,63);c.scale(1.8,1.8);
    paintScout(c,{...outfit,crest:{...guildColors(plan.room),seed:plan.room.seed}});
    c.restore();c.save();
  }
  for(let j=0;j<plan.health;j++)tile(c,416-21*plan.health+42*j,542,37,13,j<s.boss?red:'#293b59');
  for(let p=27;p<104;p++)if(plan.floor[p]){
    const u=x(p),v=y(p);
    tile(c,u-31,v-31,62,62,'#87dfff0c');
    if(hit[p] && s.boss){
      tile(c,u-31,v-31,62,62,'#ab173ccc');
      for(let j=0;j<4;j++)for(let i=0;i<10;i++)tile(c,u-29+14*j+1.5*i,v+18-i*4,4,4,'#ffc6b3');
      tile(c,u-31,v+25,62,6,red);
    }
    if(s.boss && p%13===weak){
      tile(c,u-30,v-32,5,64,gold);tile(c,u+25,v-32,5,64,gold);
      tile(c,u-21,v-24,42,4,gold);
    }
    const k=plan.stones.indexOf(p);
    if(k<0 || s.second>=0)continue;
    const linked=s.first>=0 && plan.site.nodes[s.first].next===k;
    const color=s.first===k?mint:linked?gold:silver;
    lens(c,u,v,26,color);lens(c,u,v,22,ink);
    c.font='bold 27px system-ui';c.fillStyle=color;c.textAlign='center';
    c.fillText(k===s.first?'✓':k+1,u,v+10);
  }
  const u=x(s.at),v=y(s.at);
  c.fillStyle=ink;c.fillRect(u-28,v-28,56,56);
  c.strokeStyle=hit[s.at] && s.boss?red:mint;c.lineWidth=5;c.strokeRect(u-28,v-28,56,56);
  c.translate(u,v);c.scale(.79,.79);paintScout(c,outfit);
  c.restore();
}
