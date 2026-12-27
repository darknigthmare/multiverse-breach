import {contacts,exposed,gateGap,finishLine,duelCue} from './dawnMissions.js';

const gold='#ffd27a',cream='#fff0c4',night='#081529',red='#ff655b',mint='#6bffe2';
function line(c,a,b,x,y,colour,width=2){
  c.strokeStyle=colour;c.lineWidth=width;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke();
}
function poly(c,fill,...points){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let n=2;n<points.length;n+=2)c.lineTo(points[n],points[n+1]);
  c.closePath();c.fillStyle=fill;c.fill();
}
function box(c,x,y,w,h,fill,r=0){
  c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}
function dot(c,x,y,r,fill){
  c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
function label(c,text,x,y,size,fill=cream){
  c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px system-ui';c.fillStyle=fill;c.fillText(text,x,y);
}
function glow(c,x,y,r,tone){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tone);g.addColorStop(1,'transparent');dot(c,x,y,r,g);
}
function sky(c,p){
  const shade=c.createLinearGradient(0,0,0,560);
  shade.addColorStop(0,'#05132496');shade.addColorStop(.47,'#09162d40');shade.addColorStop(1,'#020817d0');
  box(c,0,0,1000,560,shade);
  glow(c,520,170,350,p.post.color+'55');
}
function parcel(c,x,y,r){
  box(c,x-r,y-r*.69,2*r,1.38*r,'#57301f',5);
  box(c,x-r,y-r*.78,2*r,1.35*r,cream,4);
  line(c,x-r,y-r*.75,x,y,r>20?'#af7330':'#724125',r*.12);
  line(c,x+r,y-r*.75,x,y,'#af7330',r*.12);
  dot(c,x,y,r*.25,'#c43c36');dot(c,x-1,y-2,r*.12,gold);
}
function wing(c,sign,flight){
  c.save();c.scale(sign,1);c.rotate(flight);
  poly(c,'#591e39',8,8,50,-60,113,-44,93,-10,32,31);
  poly(c,'#ec5655',16,-5,55,-55,105,-42,70,-12);
  poly(c,'#ae2448',24,6,97,-29,72,8,31,20);
  poly(c,gold,9,-9,50,-64,118,-46,76,-47,53,-55,25,-5);
  poly(c,gold,29,30,83,4,43,38,77,65,21,47);
  for(let j=0;j<3;j++)dot(c,49+j*14,-27-j*4,4,cream);
  c.restore();
}
function drone(c,x,y,r,t,armoured,leader){
  c.save();c.translate(x,y);c.scale(r/72,r/72);
  glow(c,0,0,100,'#fc5a3680');
  for(const sign of [-1,1])wing(c,sign,.1*Math.cos(t));
  if(leader)poly(c,gold,-33,-34,-48,-89,-14,-65,0,-103,14,-65,48,-89,33,-34);
  poly(c,night,-43,-4,0,-62,43,-4,0,69);
  poly(c,'#da9e4c',-28,16,0,58,28,16,0,37);
  for(const [a,col] of [[43,night],[38,armoured?mint:gold],[34,'#713429'],[29,'#1a1025'],[23,red],[14,cream],[7,night]])dot(c,0,0,a,col);
  if(armoured){
    c.strokeStyle=mint;c.lineWidth=5;c.beginPath();c.arc(0,0,64,0,Math.PI*2);c.stroke();
  }
  c.restore();
}
function engine(c,s,t){
  c.save();c.translate(500,438);c.rotate(s.v*.34);
  c.fillStyle='#0208149c';c.beginPath();c.ellipse(0,67,142,24,0,0,Math.PI*2);c.fill();
  for(const sign of [-1,1]){
    c.save();c.scale(sign,1);
    box(c,66,-54,45,63,night,13);
    box(c,86,-7,53,82,night,16);
    for(let i=0;i<5;i++){
      const y=-1+(i*13+t*6)%66;
      line(c,94,y,108,y+5,'#39485b',5);line(c,130,y,116,y+5,'#34445b',5);
    }
    box(c,84,21,10,27,'#c07b37');
    poly(c,'#095c77',22,-26,87,-42,101,17,75,47,19,31);
    poly(c,'#45e8e2',27,-28,84,-43,95,-18,56,-11);
    box(c,61,8,37,19,gold,7);box(c,64,10,30,14,red,6);
    box(c,47,40,33,23,'#703924',8);box(c,50,45,27,17,night,6);
    if(s.boost)poly(c,mint,48,53,75,53,60,101+20*Math.sin(t));
    c.restore();
  }
  box(c,-51,-61,102,81,'#143653',31);
  poly(c,'#1bbeb7',-12,-56,-117,-92+9*Math.sin(t),-77,-69,-86,-55,-16,-41);
  dot(c,0,-88,44,night);dot(c,0,-90,40,'#8e431e');dot(c,0,-98,34,'#bc7238');
  box(c,-43,-94,86,12,night,4);box(c,-6,-131,12,56,gold,4);
  box(c,-64,-29,128,91,gold,15);box(c,-60,-25,120,82,'#106284',13);
  box(c,-45,-18,90,58,'#b74430',7);parcel(c,0,9,26);
  box(c,-59,52,118,10,cream,4);
  c.restore();
}
function circuit(c,p,s,t){
  const point=distance=>{
    const z=1/(1+distance*.023);
    const bend=p.gates[Math.max(0,Math.min(p.gates.length-1,Math.floor((distance+s.metres)/gateGap)))]?.bend||0;
    const curve=Math.sin((distance+s.metres)*.041+p.seed)*.65+bend*.09;
    return {x:500+(1-s.x)*242*z+curve*205*(1-z),y:142+329*z,z};
  };
  const corners=[-1.6,-.5,.5,1.6];
  for(let d=168;d>-12;d-=3){
    const a=point(d),b=point(d-3);
    const dark=Math.floor((d+s.metres)/6)%2===1;
    const strip=(l,r,col)=>poly(c,col,a.x+l*a.z,a.y-.6,a.x+r*a.z,a.y-.6,b.x+r*b.z,b.y+1,b.x+l*b.z,b.y+1);
    strip(-416,416,dark?'#112841':'#19354c');
    for(const side of corners){
      const x=side*242;
      if(Math.abs(side)>1){
        strip(x-17,x+17,dark?gold:'#854738');
        strip(x-2,x+2,mint);
        line(c,a.x+x*a.z,a.y-54*a.z,b.x+x*b.z,b.y-54*b.z,gold,5*a.z);
        if((s.metres+d)%12<3)line(c,a.x+x*a.z,a.y,a.x+x*a.z,a.y-59*a.z,'#c48349',8*a.z);
      }else if(dark)strip(x-3,x+3,'#b3ddeb');
    }
  }
  for(let n=p.gates.length-1;n>=s.next;n--){
    const d=(n+1)*gateGap-s.metres;
    if(d>160)continue;
    const a=point(d),g=p.gates[n];
    const x=a.x+(g.lane-1)*242*a.z,b=a.x+(g.block-1)*242*a.z;
    c.save();c.translate(b,a.y);c.scale(a.z,a.z);
    box(c,-80,-112,160,112,night,7);box(c,-74,-106,148,100,'#782639',5);
    for(const sign of [-1,1])line(c,-43,-56+sign*37,43,-56-sign*37,red,15);
    c.restore();
    c.save();c.translate(x,a.y);c.scale(a.z,a.z);
    glow(c,0,-80,134,'#ffb427b0');
    c.strokeStyle=gold;c.lineWidth=9;c.beginPath();c.arc(0,-80,72,0,Math.PI*2);c.stroke();
    parcel(c,0,-80,40);c.restore();
  }
  if(s.next===p.gates.length){
    const a=point(finishLine(p)-s.metres);
    box(c,a.x-385*a.z,a.y-13,770*a.z,12,mint);
  }
  engine(c,s,t);
  if(s.flash)box(c,0,0,1000,560,'#ff675131');
}
function turret(c,p,s,t,aim){
  poly(c,'#071424d1',0,255,1000,255,1000,560,0,560);
  for(let n=-7;n<=7;n++)line(c,500+n*29,255,500+n*160,560,'#326078',3);
  for(let n=0;n<9;n++)line(c,0,255+n*n*5,1000,255+n*n*5,'#295272',3);
  for(let n=0;n<3;n++)for(const r of [-1,1]){
    const x=500+r*(303+n*88),h=247+n*74;
    box(c,x-15,0,30,h,'#112438');box(c,x-9,0,6,h,'#b07744');
    line(c,x,h,500+r*650,h+210,'#dea759',7);
  }
  for(const d of contacts(p,s).reverse()){
    drone(c,d.x,d.y,d.r,t+d.n,false,d.leader);
    box(c,d.x-60,d.y-d.r-26,120,12,night);
    box(c,d.x-60,d.y-d.r-26,120*(1-d.z),12,d.z>.65?red:gold);
    for(let n=0;n<d.health;n++)dot(c,d.x-10*(d.health-1)+n*20,d.y+d.r+15,7,cream);
  }
  if(s.guard)box(c,0,0,1000,560,'#51eddf36');
  const [x,y]=s.flash?s.last:aim;
  c.save();c.translate(540+x*.17,480+(s.reload?65:s.flash?13:0));c.rotate((x-500)*.0004);
  poly(c,night,-67,90,-26,-55,49,-55,167,90);
  poly(c,'#987142',-48,90,-18,-45,42,-45,134,90);
  poly(c,'#245175',-35,90,-13,-39,33,-39,100,90);
  box(c,-27,-57,75,28,gold,9);box(c,-19,-54,59,19,night,7);
  dot(c,11,-45,5,mint);
  for(let n=0;n<s.rounds;n++)box(c,-9+n*16,31,10,30,mint,4);
  c.restore();
  if(s.flash){line(c,552+x*.17,440,x,y,s.hit?gold:cream,5);glow(c,x,y,90,'#fff78c');}
  const colour=s.hit?gold:cream;
  for(const i of [-1,1]){
    line(c,x+10*i,y,x+29*i,y,colour,4);line(c,x,y+10*i,x,y+29*i,colour,4);
  }
  dot(c,x,y,4,colour);
}
function tactics(c,p,s,piece){
  const f=p.post.field;
  for(let i=0;i<42;i++){
    const x=230+(i%7)*90,y=55+Math.floor(i/7)*90;
    const wall=f.cells[i]==='#',danger=exposed(p,s,i);
    box(c,x-42,y-39,84,84,'#030d1c',9);
    box(c,x-42,y-44,84,80,wall?'#0c1822':danger?'#77283a':'#245069',9);
    if(wall){
      box(c,x-38,y-53,76,58,'#4e5264',8);
      box(c,x-34,y-48,68,48,'#292d41',6);
      line(c,x-17,y-24,x+17,y-24,'#7a7182',5);
    }else{
      if(danger)label(c,'×',x-24,y-25,24,'#ffb7a3');
      const goal=p.targets.indexOf(i);
      if(goal!==-1){
        const color=goal?mint:gold;
        poly(c,color,x-37,y,x,y-40,x+37,y,x,y+33);
        label(c,goal+1,x,y,38,night);
      }
      const both=s.units[0]===s.units[1];
      for(const [j,point] of s.units.entries())if(i===point){
        const cx=x+(both?j?19:-19:0);
        const cy=y+(goal===-1?-3:10);
        dot(c,cx,cy,both?20:28,j===piece?cream:night);
        dot(c,cx,cy,both?16:23,j===0?'#874000':'#005761');
        label(c,j+1,cx,cy,30);
        if(piece===j)poly(c,cream,cx-12,cy-39,cx+12,cy-39,cx,cy-28);
      }
    }
  }
}
function duel(c,p,s,t){
  poly(c,'#091628db',0,379,1000,379,1000,560,0,560);
  for(let i=-5;i<=5;i++)line(c,500+i*80,379,500+i*200,560,'#446075',3);
  for(const x of [236,751]){
    c.beginPath();c.ellipse(x,428,161,39,0,0,Math.PI*2);c.fillStyle='#0a1a2a';c.fill();
    c.strokeStyle=x===236?mint:gold;c.lineWidth=4;c.stroke();
  }
  drone(c,751,274+Math.sin(t)*9,127,t,duelCue(p,s).armour,p.guardian);
  if(s.guard){line(c,460,135,460,402,mint,10);glow(c,451,255,158,'#93ffff92');}
  if(s.effect?.dealt){
    glow(c,451,174,79,'#ffc554');
    for(let i=0;i<5;i++)dot(c,480+i*24,180+i*10,8-i,gold);
  }
  if(s.effect){
    if(s.effect.damage)label(c,'−'+s.effect.damage,210,61,51,'#ffc1b0');
    label(c,'−'+s.effect.dealt,748,83,51);
  }
}
export function paintDawn(c,p,mode,s,{aim=[500,260],piece=0,time=0}={}){
  c.clearRect(0,0,1000,560);
  sky(c,p);
  if(mode==='rpg')duel(c,p,s,time);
  if(mode==='tactics')tactics(c,p,s,piece);
  if(mode==='kart')circuit(c,p,s,time);
  if(mode==='fps')turret(c,p,s,time,aim);
}
