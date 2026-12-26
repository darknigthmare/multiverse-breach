import { stationArt } from './mosaicStationArt.js';
import { armGoals, atCup, beatPeriod, cupRadius, waveCount } from './mosaicWorkshop.js';

const tau=Math.PI*2;
const white='#fbfaf3', black='#091326', teal='#66ffda', amber='#ffd273';

export function drawWorkshop(ctx,m,still) {
  function box(x,y,w,h,c) {
    ctx.fillStyle=c;
    ctx.fillRect(x,y,w,h);
  }
  function disc(x,y,r,c) {
    ctx.fillStyle=c;
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fill();
  }
  function arc(x,y,r,c,width,amount=1) {
    ctx.strokeStyle=c;
    ctx.lineWidth=width;
    ctx.beginPath();
    ctx.arc(x,y,r,-tau/4,-tau/4+tau*amount);
    ctx.stroke();
  }
  function link(x,y,b,d,c,width) {
    ctx.lineWidth=width;
    ctx.strokeStyle=c;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(b,d); ctx.stroke();
  }
  function numeral(text,x,y,c,size=16) {
    ctx.font='bold '+size+'px monospace'; ctx.textAlign='center'; ctx.fillStyle=c;
    ctx.fillText(text,x,y);
  }
  ctx.save();
  ctx.scale(ctx.canvas.width/560,ctx.canvas.height/220);
  box(0,0,560,220,black);
  const pulse=m.kind==='pulse', jade=m.kind==='jade';
  const dim=pulse?'#291d4b':jade?'#16353a':'#182c43';
  for(let i=0;i<560;i+=22) box(i,0,1,220,dim);
  for(let i=0;i<220;i+=22) box(0,i,560,1,dim);
  if (['grid','optics','cart'].includes(m.kind)) stationArt(ctx,m,still);
  else if (pulse) {
    const phase=m.time/beatPeriod(m.stage)%1;
    const colours=['#ff71ae','#ff9570','#ffdc5c','#65ffd7','#65ffd7','#71ccff','#a299ff','#ff87df'];
    for(let i=0;i<40;i++) {
      const n=2+Math.floor(6*Math.abs(Math.sin(i*.45+(still ? 0 : phase*tau))));
      for(let j=0;j<n;j++) box(22+i*13,74-j*7,10,5,j>5?'#8654b7':'#513373');
    }
    const glow=m.feedback==='hit' ? teal : white;
    for(let i=0;i<8;i++){
      const left=24+64*i, c=colours[i];
      box(left+2,91,60,55,c);
      box(left+4,93,56,51,i===3||i===4 ? '#195152' : '#1c1835');
      numeral(i===3||i===4?'◆':i+1,left+32,126,c,24);
    }
    box(216,83,128,4,teal);
    box(216,150,128,4,teal);
    const x=24+(still ? Math.floor(phase*8)*64+32 : phase*512);
    box(x-6,64,12,100,black);
    box(x-3,64,6,100,glow);
    box(x-11,60,22,9,glow);
    box(x-11,159,22,9,glow);
    const count=waveCount(m.stage);
    for(let i=0;i<count;i++) {
      const px=280+(i-(count-1)*.5)*38;
      arc(px,192,10,i<m.hits?teal:'#655788',3);
      if (i<m.hits) disc(px,192,5,teal);
    }
  } else if (jade) {
    for(let i=0;i<7;i++){
      const x=4+i*80;
      box(x,0,72,23,'#324146');box(x,5,72,4,'#a7814a');
      box(x+27,10,18,14,'#5e604b');box(x+30,13,12,7,'#ebc57d');
    }
    for (const dir of [-1,1]) {
      link(280,142,280+dir*56,206,'#8d774d',24);
      link(280,142,280+dir*56,206,amber,4);
    }
    box(198,199,164,10,'#b39862');
    ctx.save();ctx.translate(280,144);ctx.rotate(.127*m.slope);ctx.translate(-280,-144);
    box(15,142,530,16,'#7c613e');box(15,142,530,4,'#ebca81');
    for(let i=0;i<=20;i++) box(50+i*23,146,2,i%5===0?10:4,'#201e22');
    for (const x of [18,524]) {
      box(x,92,18,53,'#bf9358');box(x,92,18,6,'#ffe9a8');
      disc(x+9,108,5,'#385a54');
    }
    const goal=50+m.goal*460, w=cupRadius(m.stage)*460;
    box(goal-w,142,w*2,16,atCup(m)?teal:amber);
    for(const dir of [-1,1]) {
      box(goal+dir*w-2,82,4,60,teal);box(goal+dir*w-6,78,12,6,teal);
    }
    numeral('▼',goal,67,teal,21);
    ctx.save();ctx.translate(50+460*m.x,119);ctx.rotate(m.angle);
    disc(0,0,24,'#052629');disc(0,0,22,'#137569');arc(0,0,21,teal,3);
    for(let i=0;i<4;i++){ctx.rotate(tau/4);box(-5,-17,10,7,amber);box(-2,-11,4,5,white);}
    disc(0,0,6,'#afffe5');ctx.restore();ctx.restore();
    disc(280,161,13,'#212d32');arc(280,161,11,amber,3);
    if(m.settled) arc(280,161,16,teal,5,Math.min(1,m.settled/400));
  } else {
    box(9,16,542,11,'#677f95');box(9,20,542,5,'#17202b');
    for(let i=0;i<21;i++) link(16+i*26,13,23+i*26,29,i%2 ? '#f6bc4f' : '#303842',9);
    for(let i=0;i<2;i++) {
      const dir=i ? -1:1, x=i?494:66;
      const goal=armGoals[m.stage][i], pos=m.arms[i], active=m.selected===i;
      const c=pos===goal ? teal : active ? amber : '#879cb2';
      const reach=n=>x+dir*(47+n*28);
      for(let j=0;j<6;j++){
        const dx=reach(j);
        box(dx-10,174,20,9,j===goal?teal:'#546b7f');
        numeral(j+1,dx,205,j===goal?teal:white);
      }
      const target=reach(goal);
      arc(target,156,15,teal,3);
      link(target,136,target,175,teal,2);
      link(target-19,156,target+19,156,teal,2);
      const hand=reach(pos), elbow=(hand+x)*.5, height=153-Math.sqrt(108**2-((hand-x)/2)**2);
      for(const [a,b,d,e] of [[x,153,elbow,height],[elbow,height,hand,153]]) {
        link(a,b,d,e,black,31);link(a,b,d,e,'#38739c',24);link(a,b,d,e,'#80c7de',5);
      }
      for(const [a,b] of [[x,153],[elbow,height],[hand,153]]){
        disc(a,b,16,black);arc(a,b,12,c,4);disc(a,b,5,white);
      }
      box(x-25,168,50,14,c);box(x-32,182,64,7,'#506078');
      if (active) numeral('▼',x,68,c,26);
    }
  }
  ctx.restore();
}
