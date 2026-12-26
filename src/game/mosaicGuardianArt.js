import { guildColors } from './mosaicCounter.js';
import { guardianHazard, strikePower } from './mosaicGuardians.js';
import { interiorColumn, interiorRow } from './mosaicInterior.js';
import { paintScout } from './mosaicInteriorPieces.js';

// Each guardian fits a three-tile footprint. The 48-pixel drawing grid
// stays independent from the board so it can also appear on the counter.
const ink='#070f21',silver='#d6edf9',gold='#ffd276',red='#ff586c',mint='#6bffe8';
const materials={
  dojo:['#73313a','#e96642'],bastion:['#354748','#89a598'],precinct:['#323557','#8596c7'],
  vault:['#68402d','#c68c43'],neon:['#492975','#b873ef'],tomb:['#78543b','#dbac68'],
  stage:['#5c315b','#f17da3'],mill:['#733025','#df7035'],manor:['#53263d','#ad5652'],
  lab:['#18545e','#63bdb9'],glacier:['#256291','#8fe9fc']
};
function pixels(ctx){
  function box(x,y,w,h,tint){
    ctx.fillStyle=tint;ctx.fillRect(x,y,w,h);
  }
  function orb(x,y,r,tint){
    for(let i=-r;i<=r;i++){
      const dx=Math.round(Math.sqrt(r*r-i*i));
      box(x-dx,y+i,2*dx+1,1,tint);
    }
  }
  function gem(x,y,r,tint){
    for(let i=-r;i<=r;i++)box(x-r+Math.abs(i),y+i,2*(r-Math.abs(i))+1,1,tint);
  }
  function mirror(fn){
    ctx.save();fn();ctx.scale(-1,1);ctx.translate(-1,0);fn();ctx.restore();
  }
  return {box,orb,gem,mirror};
}

export function guardianPortrait(ctx,room,x,y,scale,expert=false,fury=false,blink=false){
  ctx.save();
  ctx.translate(x,y);ctx.scale(scale,scale);
  const {box,orb,gem,mirror}=pixels(ctx);
  const {style,seed}=room;
  const [shadow,plate]=materials[style],colors=guildColors(room);
  const light=expert?gold:silver,core=fury?red:colors.orbit,trim=expert?'#ffe394':colors.coat;
  const ridge=seed%3;
  // Paired limbs and rear attachments. Each architecture uses a silhouette
  // drawn for its trade. The front visor remains legible at phone scale.
  mirror(()=>{
    switch(style){
      case 'glacier':case 'tomb':case 'manor':
        for(let i=0;i<5;i++){
          const a=10+i*2,b=(style==='manor'?-14:-17)+i*4;
          for(let j=0;j<20-i*2;j++){
            const offset=style==='tomb'?Math.floor(j/6):Math.floor(j/5);
            box(a-offset,b+j,6,1,ink);
            if(j>0 && j<18-i*2)box(a+1-offset,b+j,4,1,j<6?light:j<11?plate:shadow);
          }
        }
        for(const py of [6,12]){
          gem(15,py,6,ink);gem(15,py,4,plate);gem(15,py,2,trim);
        }
        break;
      case 'lab':case 'neon':
        for(let k=0;k<3;k++){
          for(let i=0;i<17;i++){
            const a=6+5*k+Math.round(3*Math.sin((i+seed%9+k*2)*.33));
            const b=i+3-k*3;
            orb(a,b,3,ink);orb(a,b,2,shadow);box(a,b,1,1,plate);
            if(i===16)orb(a,b,1,core);
          }
        }
        for(let j=0;j<4;j++)gem(13+j*3,-12+j*4,2,core);
        break;
      case 'stage':case 'dojo':
        for(let i=0;i<10;i++){
          box(5+i,-9-i,6,11,ink);box(6+i,-8-i,4,9,i%2?shadow:plate);
        }
        for(let i=0;i<6;i++){
          const a=10+i*2,y=-5+i*4;
          gem(a,y,5,ink);gem(a,y,4,plate);gem(a,y,2,light);
        }
        box(18,9,3,10,trim);box(17,17,5,3,light);break;
      case 'mill':case 'vault':
        for(let i=0;i<8;i++){
          const a=14+Math.round(6*Math.cos(i*Math.PI/4)),b=Math.round(6*Math.sin(i*Math.PI/4));
          box(a-3,b-3,6,6,ink);box(a-2,b-2,4,4,plate);
        }
        orb(14,0,7,ink);orb(14,0,6,shadow);orb(14,0,4,plate);orb(14,0,2,ink);
        for(let j=0;j<3;j++){
          box(10+2*j,6+j*4,9,6,ink);box(11+2*j,7+j*4,7,3,j===1?light:plate);
        }
        break;
      default:
        box(10,-11,11,21,ink);box(11,-10,9,19,shadow);
        box(12,-17,6,9,ink);box(13,-16,4,6,plate);
        box(9,-9,13,9,ink);box(10,-8,11,7,plate);box(11,-7,9,1,light);
        box(11,-4,8,2,ink);box(12,-4,4,1,core);
        box(13,5,9,12,ink);box(14,6,7,8,plate);
        for(let k=0;k<3;k++)box(14+k*2,12,1,4,shadow);
    }
  });
  // Torso, plating and the guild's two-colour power source.
  orb(0,6,12,ink);orb(0,6,10,shadow);
  mirror(()=>{
    for(let i=0;i<3;i++){
      box(5-i,6+i*4,6,3,plate);box(6-i,6+i*4,5,1,light);
    }
    box(6,15,5,4,ink);box(5,18,8,3,ink);box(6,18,6,1,plate);
  });
  gem(0,9,7,ink);gem(0,9,5,trim);gem(0,9,3,shadow);gem(0,9,2,core);
  box(-1,8,2,1,'#ffffff');
  if(style==='vault'||style==='bastion'||style==='mill'){
    box(-11,-13,23,17,ink);box(-9,-12,19,14,plate);box(-8,-11,17,2,light);
    for(let i=-2;i<=2;i++)box(i*3-1,-1,2,3,shadow);
  }else{
    orb(0,-5,11,ink);orb(0,-5,10,shadow);orb(0,-6,9,plate);
    mirror(()=>{box(6,-11,2,3,light);box(8,-8,1,4,light);});
  }
  if(style==='manor'||style==='dojo'||style==='stage'||style==='glacier'){
    mirror(()=>{
      for(let i=0;i<9;i++){
        box(4+i,-14-i,3,9,ink);
        if(i>0)box(4+i,-12-i,2,5,light);
      }
      orb(5,-4,5,ink);orb(5,-4,4,light);orb(4,-4,3,ink);
      box(3,-5,3,blink?1:3,core);
    });
    gem(0,0,2,gold);
  }else if(style==='lab'||style==='mill'||style==='tomb'){
    orb(0,-5,7,ink);orb(0,-5,5,trim);orb(0,-5,4,ink);
    box(-2,-7,5,blink?1:5,core);box(0,-7,2,1,'#fff');
  }else{
    box(-9,-8,19,7,ink);box(-7,-6,15,blink?1:3,core);box(-2,-6,5,2,'#fff');
    for(let i=0;i<ridge+1;i++)box(-3+i*3,-13,2,4,shadow);
  }
  if(expert || style==='precinct' || style==='tomb'){
    for(let i=-1;i<=1;i++){
      gem(i*6,-16,4,ink);gem(i*6,-16,3,light);
      gem(i*6,-17,1,core);
    }
    box(-7,-14,15,2,gold);
  }else gem(0,-13,2,trim);
  ctx.restore();
}

export function drawKeeper(ctx,room){
  const {box,orb,gem,mirror}=pixels(ctx);
  const {coat,shade,scarf,stitch}=guildColors(room);
  const [deep,steel]=materials[room.style];
  const skin=['#9c5941','#dd9260','#fed0a3','#864631','#c17750'][room.seed%5];
  ctx.save();ctx.translate(41,39);ctx.scale(2,2);
  box(-20,-20,41,41,ink);
  for(let i=17;i>2;i-=3)orb(0,0,i,i%2?deep:ink);
  orb(0,21,15,ink);orb(0,21,13,shade);
  mirror(()=>{
    box(7,12,6,8,coat);box(7,13,5,1,stitch);box(10,16,2,2,ink);
    box(10,-5,4,10,ink);box(11,-4,2,6,gold);
  });
  box(-6,5,13,7,ink);box(-5,5,11,7,skin);
  box(-10,-10,21,15,ink);box(-8,-8,17,13,skin);box(-6,3,13,5,skin);
  mirror(()=>{
    box(3,-2,3,4,ink);box(3,-2,2,1,'#fff');box(2,-4,4,1,deep);
  });
  box(-2,5,5,1,deep);box(-1,5,3,1,silver);
  box(-11,-11,23,6,ink);box(-8,-15,17,6,ink);
  box(-8,-12,17,6,steel);box(-6,-14,13,5,steel);
  if(['dojo','manor','stage','tomb'].includes(room.style)){
    for(let i=0;i<6;i++)box(-7+i,-9+i*2,3,4,deep);
    box(7,-14,4,7,scarf);gem(10,-13,3,stitch);
  }else{
    box(-11,-8,23,2,coat);box(-9,-12,19,4,deep);box(-5,-11,3,2,stitch);
  }
  gem(0,-11,3,ink);gem(0,-11,2,gold);
  box(-8,9,17,5,ink);box(-7,10,15,3,scarf);box(2,12,4,8,scarf);box(3,14,2,3,stitch);
  ctx.restore();
}

export function drawGuardianBattle(ctx,arena,s,floor,outfit){
  ctx.save();
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(floor,0,0);
  const {box,gem,orb}=pixels(ctx);
  for(let p=14;p<104;p++)if(arena.floor[p]){
    const x=interiorColumn(p)*64+32,y=interiorRow(p)*64+32;
    const power=strikePower(s,p);
    const danger=guardianHazard(arena,s,p);
    ctx.strokeStyle='#c2dfff35';ctx.lineWidth=1;ctx.strokeRect(x-31.5,y-31.5,63,63);
    if(power && s.boss){
      box(x-31,y-31,62,62,power===2?'#2ef5bc65':'#20a8fe49');
      ctx.strokeStyle=power===2?mint:'#87d7ff';ctx.lineWidth=4;
      ctx.strokeRect(x-28,y-28,56,56);
      gem(x,y,10,ink);gem(x,y,6,mint);
      if(power===2){gem(x,y-10,6,mint);gem(x,y+10,6,mint);}
    }
    if(danger){
      box(x-31,y-31,62,62,'#fe334d6b');
      for(const i of [-16,0,16]){
        ctx.beginPath();ctx.moveTo(x+i-11,y+20);ctx.lineTo(x+i+11,y-20);
        ctx.strokeStyle='#ffd2bc';ctx.lineWidth=4;ctx.stroke();
      }
      box(x-29,y-29,58,4,red);box(x-29,y+25,58,4,red);
    }
  }
  const trim=s.expert?gold:guildColors(arena).coat;
  // A segmented dais keeps the footprint of the boss visible.
  for(let i=0;i<48;i++){
    const inset=Math.max(0,7-Math.min(i,47-i))*4;
    box(320+inset,192+4*i,192-inset*2,4,ink);
    if(i>0 && i<47)box(324+inset,192+4*i,184-inset*2,4,materials[arena.style][0]);
    if(i>2 && i<45)box(332+inset,192+4*i,168-inset*2,4,'#101c33');
  }
  for(const x of [344,488])for(const y of [216,360]){
    gem(x,y,10,ink);gem(x,y,6,trim);
  }
  if(s.boss){
    guardianPortrait(ctx,arena,416,288,4,s.expert,s.boss*2<=s.maxBoss,s.turn%7===4);
    ctx.save();ctx.translate(416,288);ctx.rotate(s.face*Math.PI/2);
    box(-58,-96,116,7,mint);
    for(let i=0;i<12;i++)box(-24+2*i,-80-i*2,48-4*i,2,mint);
    ctx.restore();
  }else{
    for(let i=0;i<3;i++)gem(360+56*i,288,22,gold);
  }
  const x=interiorColumn(s.at)*64+32,y=interiorRow(s.at)*64+32;
  orb(x,y,30,guardianHazard(arena,s,s.at)?red:s.charged?gold:mint);orb(x,y,26,ink);
  ctx.translate(x,y-1);paintScout(ctx,outfit);
  ctx.restore();
}
