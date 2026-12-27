import { districtSeal, paintSeal } from './mosaicArcadesSign.js';
import { guildColors } from './mosaicCounter.js';
import { drawInteriorRoom } from './mosaicInteriorArt.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { prismRay } from './mosaicWorksites.js';

const ink='#071528',gold='#ffd76f',teal='#62f8ce',frost='#c1edff',orange='#fa9872';
const x=p=>160+p%9*64,y=p=>96+Math.floor(p/9)*64;
const box=(c,u,v,w,h,tint)=>{c.fillStyle=tint;c.fillRect(u,v,w,h);};
function path(c,points,tint,width){
  c.beginPath();
  points.forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v));
  c.strokeStyle=tint;c.lineWidth=width;c.stroke();
}
function numeral(c,u,v,tint,text,size=28){
  c.fillStyle=tint;c.textAlign='center';c.font='bold '+size+'px system-ui';
  c.fillText(text,u,v+size*.35);
}
function gem(c,u,v,r,tint){
  for(let i=0;i<r;i+=2)box(c,u-r+i,v-i,2*(r-i),2*i+2,tint);
}
export function worksiteBase(c,room,plan){
  const tiles=Array.from({length:9},(_,j)=>Array.from({length:13},(_,i)=>{
    const p=(j-1)*9+i-2;
    if(j<1 || j>7 || i<2 || i>10)return '#';
    return plan.nodes || plan.floor[p]?'.':'#';
  }).join(''));
  const guild=guildColors(room);
  drawInteriorRoom(c,{...room,tiles},false,guild);
  const seal=districtSeal(room.world);
  if(seal)for(const x of [96,736])paintSeal(c,seal,x,139);
  if(plan.nodes){
    box(c,128,64,576,448,'#071323ca');
    for(let i=0;i<63;i++){
      const u=x(i),v=y(i);
      box(c,u-31,v-31,62,62,'#83ecff0c');
      box(c,u-28,v-28,3,3,'#acc4e13d');
    }
    if(plan.links){
      for(const [k,p] of plan.nodes.entries())for(let j=0;j<k;j++){
        if(!(plan.links[k] & (1<<j)))continue;
        const q=plan.nodes[j];
        const pts=[[x(p),y(p)],[x(q),y(q)]];
        path(c,pts,ink,20);
        path(c,pts,'#648bad',12);
        path(c,pts,frost,3);
      }
    }
  }else if(plan.site.kind==='glide'){
    for(let i=0;i<63;i++)if(plan.floor[i]){
      const u=x(i),v=y(i);
      box(c,u-31,v-31,62,62,'#0e2531aa');
      for(const d of [-1,1,9,-9])if(plan.floor[i+d]){
        for(const lane of [-1,1]){
          const a=Math.abs(d)===1?Math.sign(d):0,b=Math.abs(d)===9?Math.sign(d):0;
          path(c,[[u+lane*b*12,v+lane*a*12],[u+lane*b*12+a*32,v+lane*a*12+b*32]],'#95bdc9',4);
        }
      }
      gem(c,u,v,7,'#90d4d7');
    }
  }
  for(const u of [96,736]){
    box(c,u-22,176,44,236,ink);
    box(c,u-16,181,32,226,guild.shade);
    for(let j=0;j<6;j++){
      box(c,u-10,192+36*j,20,20,guild.coat);
      if(plan.master || !(j%2))gem(c,u,202+36*j,8,plan.master?gold:teal);
    }
  }
}
function mirrors(c,plan,s){
  const ray=prismRay(plan,s.bits);
  for(const [p,color] of [[plan.at,teal],[plan.goal,gold]]){
    const u=x(p),v=y(p);
    box(c,u-21,v-24,42,48,color);box(c,u-16,v-19,32,38,ink);
    if(p===plan.goal)gem(c,u,v,13,color);else numeral(c,u,v,color,'▶');
  }
  const pts=ray.path.map(p=>[x(p),y(p)]);
  path(c,pts,'#042325',16);path(c,pts,ray.lit?gold:teal,8);
  for(const [k,p] of plan.nodes.entries()){
    const u=x(p),v=y(p);
    const slope=(1<<k)&s.bits?1:-1;
    const points=[[u-19,v-19*slope],[u+19,v+19*slope]];
    path(c,points,ink,17);path(c,points,ray.path.includes(p)?gold:frost,10);
    box(c,u-31,v-31,25,25,ink);numeral(c,u-19,v-18,frost,k+1,20);
  }
}
function switchboard(c,plan,s){
  for(const [k,p] of plan.nodes.entries()){
    const u=x(p),v=y(p);
    const on=s.bits&(1<<k),goal=plan.goal&(1<<k);
    const color=!!on===!!goal?teal:orange;
    box(c,u-38,v-44,76,88,ink);box(c,u-34,v-40,68,80,color);
    box(c,u-29,v-35,58,70,on?frost:ink);
    numeral(c,u,v,on?ink:frost,k+1,34);
    box(c,u+13,v-44,28,28,ink);
    if(goal)gem(c,u+27,v-31,10,gold);
    else path(c,[[u+19,v-23],[u+35,v-39]],gold,5);
    if(!!on===!!goal)numeral(c,u,v+24,on?ink:teal,'✓',17);
  }
}
function transport(c,plan,s,outfit){
  const rail=!s.boxes;
  for(const [k,p] of plan.goals.entries()){
    const u=x(p),v=y(p),done=rail?k<s.delivered:s.boxes.includes(p);
    const tint=done?teal:rail && k!==s.delivered?frost:gold;
    box(c,u-30,v-30,60,60,tint);box(c,u-26,v-26,52,52,ink);
    numeral(c,u,v,tint,done?'✓':rail?k+1:'◇',32);
  }
  for(const p of s.boxes||[]){
    const u=x(p),v=y(p),done=plan.goals.includes(p);
    const face=done?'#317564':'#8c4f30',edge=done?teal:'#f1ba6d';
    box(c,u-23,v-23,46,46,ink);box(c,u-20,v-20,40,40,face);
    for(const i of [-20,14]){
      box(c,u+i,v-20,6,40,edge);
      box(c,u-20,v+i,40,6,edge);
    }
    numeral(c,u,v,done?teal:gold,done?'✓':'×',21);
  }
  c.save();
  c.translate(x(s.at),y(s.at));c.scale(.79,.79);paintScout(c,outfit);
  if(rail){
    box(c,-36,12,72,19,ink);box(c,-32,14,64,10,gold);
    for(const n of [-26,16])box(c,n,24,10,8,frost);
  }
  c.restore();
}
export function paintWorksite(c,plan,s,base,outfit){
  c.save();
  c.imageSmoothingEnabled=false;
  c.drawImage(base,0,0);
  if(plan.nodes){
    if(plan.links)switchboard(c,plan,s);else mirrors(c,plan,s);
    c.save();c.translate(96,464);c.scale(.85,.85);paintScout(c,outfit);c.restore();
  }else transport(c,plan,s,outfit);
  c.restore();
}
