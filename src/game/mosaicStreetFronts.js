import { cream,ink,honey,mint,rect,oval,line,poly,gradient,halo,mix } from './mosaicLaneStructure.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';
import { surfacePattern } from './stageLighting.js';
import { BLOOM,RELIEF } from './sceneOptics.js';

// West to east in each score. The capital letters are the three pickups.
// The sill of every frontage is the local, walkable pavement at (0,0).
export const streetStyles={
  a:['Galerie','Arcade'],b:['Pont suspendu','Suspension bridge'],
  c:['Cheminées','Chimneys'],d:['Coupole','Dome'],
  e:['Sapinière','Fir grove'],f:['Manufacture','Mill'],
  g:['Jardin suspendu','Hanging garden'],h:['Maisons à pignon','Gabled houses'],
  i:['Banquise','Ice shelf'],j:['Pavillon','Pavilion'],
  k:['Châtelet','Gatehouse'],l:['Phare','Lighthouse'],
  m:['Manoir','Manor'],n:['Enseignes','Neon signs'],
  o:['Observatoire','Observatory'],p:['Conduites','Pipes'],
  q:['Quai','Quay'],r:['Ruines','Ruins'],
  s:['Scène','Stage'],t:['Tour','Tower'],
  u:['Grotte','Cavern'],v:['Cristaux','Crystals'],
  w:['Moulin','Windmill'],x:['Hangar','Hangar'],
  y:['Palmeraie','Palm grove'],z:['Dunes','Dunes']
};
export function streetColours(lane,sky){
  const [stone,base,light,trim]=lane.palette,night=sky.clock.night;
  const dark=mix(ink,stone,.34),shade=mix(dark,base,.54);
  const mid=mix(base,light,.42-night*.23),rim=mix(light,cream,.32-night*.22);
  return {dark,shade,mid,rim,glint:mix(trim,mint,.28),gold:mix(honey,cream,.36),
    lit:mix(rim,honey,.52+.48*night),effects:sky.effects,night};
}

export function paintBlock(c,lane,block,tones){
  const {kind:k,rail,y,i}=block,{dark,shade,mid,rim,glint,gold,lit,night,effects}=tones;
  const h=rail-y,seed=(lane.stamp>>>i)%73;
  const wall=gradient(c,h-136,6,mid,shade);
  const metal=gradient(c,h-120,h+72,rim,mid);
  const post=(x,top,w,bottom=9,col=wall)=>{
    rect(c,x,top,w,bottom-top,col);
    rect(c,x,top,w*.13,bottom-top,rim+'98');
    rect(c,x+w*.7,top,w*.3,bottom-top,dark+'a9');
    rect(c,x,top,w,2,rim);
    if(w>12)rect(c,x+3,top+2,1.5,bottom-top-2,glint+'4a');
  };
  const lip=(x,y,w,depth=7)=>{
    rect(c,x-2,y,w+4,depth,dark);rect(c,x,y,w,depth*.53,rim);
    rect(c,x+2,y+2,w-4,depth*.32,mid);
  };
  function lamp(x,y,r,col=lit){
    if(effects&BLOOM)halo(c,x,y,r*6+5,col,'80');
    oval(c,x,y,r+2,r+2,dark);oval(c,x,y,r,r,col);
    oval(c,x-r*.21,y-r*.31,r*.55,r*.54,cream);
  }
  function sash(x,y,w,b,j=0){
    const glow=(seed+3*j)%7<2+night*3;
    const glass=glow?lit:mix(glint,shade,.72);
    rect(c,x-2,y-2,w+4,b+5,dark);
    if(glow&&(effects&BLOOM))halo(c,x+w/2,y+b*.6,b*1.35,glass,'4d');
    rect(c,x+1,y+1,w-2,b-2,gradient(c,y,y+b,glass,mix(glass,mid,.57)));
    rect(c,x,y+b/3,w,2,dark);rect(c,x+w*.5-1,y,2,b,dark);rect(c,x-4,y+b+1,w+8,2,rim);
  }
  const lattice=(x,top,cols,rows,dx,dy,w,b)=>{
    for(let n=0;n<cols;n++)for(let r=0;r<rows;r++)sash(x+dx*n,top+dy*r,w,b,n+5*r);
  };
  function wheel(x,y,r,spokes,angle=0){
    oval(c,x,y,r+5,r+5,dark);oval(c,x,y,r+2,r+2,rim);
    oval(c,x,y,r,r,shade);oval(c,x,y,r*.79,r*.79,mid);
    for(let n=0;n<spokes;n++){
      const a=Math.PI*2*n/spokes+angle;
      line(c,dark,5,[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]);
      line(c,glint,2,[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]);
    }
    lamp(x,y,r*.24);
  }
  function crown(x,y,w,hh){
    poly(c,dark,[x-w,y],[x,y-hh],[x+w,y],[x+w-5,y+7],[x-w+5,y+7]);
    poly(c,mid,[x-w+3,y-1],[x,y-hh+1],[x+3,y-1]);
    line(c,rim,2.3,[x-w,y],[x,y-hh],[x+w,y]);
    for(let n=1;n<4;n++){
      const t=n/4;
      line(c,shade,1.6,[x-w*t,y-hh+hh*t],[x+w*t,y-hh+hh*t]);
    }
    lip(x-w+2,y,2*w-4);
  }
  function arch(x,base,r,t,cap=shade){
    c.beginPath();c.moveTo(x-r,base);c.lineTo(x-r,t);
    c.arc(x,t,r,Math.PI,0);c.lineTo(x+r,base);
    c.fillStyle=cap;c.fill();
    c.strokeStyle=rim;c.lineWidth=7;c.stroke();
    c.lineWidth=4;c.strokeStyle=dark;c.stroke();
    rect(c,x-5,t-r-4,10,14,gold);
  }
  function frieze(x,y,w,n=10){
    lip(x,y,w,19);
    for(let j=0;j<n;j++){
      const u=x+(j+.5)*w/n;
      poly(c,j%2?glint:rim,[u-4,y+11],[u,y+7],[u+4,y+11],[u,y+15]);
    }
  }
  function panel(x,top,w,b,col){
    rect(c,x-4,top-5,w+8,b+10,dark);
    rect(c,x,top,w,b,col);rect(c,x+2,top+2,w-4,b-4,shade);
    for(let j=0;j<4;j++)rect(c,x+4,top+4+j*5,w-8,1.4,col+'96');
  }
  function sail(x,y,w,b){
    post(x-2,y,5,12,dark);
    poly(c,mid,[x+3,y+4],[x+w,y+b],[x+4,y+b-12]);
    poly(c,rim,[x-4,y+26],[x-4,y+b-4],[x-w*.68,y+b+5]);
    line(c,gold,1,[x+w,y+b],[x+3,y+4],[x-w*.68,y+b+5]);
    poly(c,glint,[x,y],[x+26,y+4],[x,y+13]);
  }
  function foliage(x,y,r,base,rain=false){
    for(let j=0;j<14;j++){
      const u=x+Math.sin(seed+2.7*j)*r*.76,v=y+Math.cos(1.63*j)*r*.5;
      const weight=(j*31+seed)%13*.012;
      const tone=mix(base,j%3===0?glint:rim,.06+weight);
      oval(c,u,v,r*(.3+weight),r*.29,tone);
      for(let n=0;n<5;n++)oval(c,u+Math.cos(n*3.23)*r*.3,v-r*.18+n,r*.09,2,j%4?rim+'8f':lit);
      if(rain)line(c,tone,2,[u,v],[u-2,v+r],[u+1,v+r*(1.13+weight)]);
    }
  }
  c.save();
  c.translate(block.at,block.y);
  c.beginPath();c.rect(-216,-block.y,432,block.y+4);c.clip();
  c.lineJoin='round';c.lineCap='round';
  switch(k){
    case 'a':
      for(let j=0;j<5;j++){
        const x=-145+j*72;
        post(x-35,h-76,71);arch(x,4,26,h-8,dark);post(x-38,h-61,11);lip(x-40,h-56,15);
        lamp(x,h-50,3);
      }
      frieze(-189,h-90,378,21);break;
    case 'b':
      for(const x of [-129,129]){
        post(x-12,h-113,24);
        lip(x-17,h-117,34,11);lamp(x,h-127,6);
      }
      for(const side of [-1,1]){
        for(let j=0;j<9;j++){
          const u=j/9;
          line(c,mid,2,[side*u*129,h-19-85*u*u],[side*u*129,h]);
        }
        c.beginPath();c.moveTo(0,h-19);c.quadraticCurveTo(side*66,h-19,side*129,h-106);
        c.lineTo(side*215,h+12);c.strokeStyle=dark;c.lineWidth=8;c.stroke();
        c.lineWidth=3;c.strokeStyle=rim;c.stroke();
      }
      lip(-214,h,428,12);
      for(let n=0;n<10;n++){
        const x=-210+n*42;
        line(c,shade,5,[x,h+7],[x+21,h+34],[x+42,h+7]);
      }
      rect(c,-210,h+32,420,4,mid);
      break;
    case 'c':
    case 'f':
      for(const [x,dy,r] of [[-139,96,23],[-92,142,18],[117,117,25]]){
        const top=h-dy;
        poly(c,wall,[x-r,top],[x+r,top],[x+r*1.39,4],[x-r*1.39,4]);
        poly(c,shade,[x+r*.17,top],[x+r,top],[x+r*1.39,4],[x+r*.42,4]);
        for(let j=0;j<5;j++)lip(x-r-j,top+j*22,r*2+j*2);
        rect(c,x-r+2,top+2,2*r-4,4,lit);
        if(effects&BLOOM)halo(c,x,top,38,honey,'52');
      }
      if(k==='f'){
        post(-182,h-21,364);
        for(let j=0;j<4;j++){
          const x=-182+91*j;
          poly(c,mid,[x,h-12],[x+86,h-62],[x+89,h-12]);line(c,rim,3,[x,h-12],[x+86,h-62]);
          for(let t=0;t<3;t++)rect(c,x+72+t*4,h-48,2,22,lit);
        }
        lattice(-159,h+7,8,2,42,37,24,21);wheel(109,h+50,43,9,.2);
      }else{
        for(let j=0;j<2;j++) {
          const u=-160+j*45;
          line(c,dark,19,[u,7],[u,h-35],[u+54,h-35],[u+54,h+8],[138,h+8]);
          line(c,rim,3,[u-4,7],[u-4,h-39],[u+54,h-39]);
        }
        wheel(56,h+8,35,6);
      }
      break;
    case 'd':
    case 'm':{
      const palace=k==='d';
      for(const x of [-120,120]){
        post(x-41,h-49,82);
        if(palace)frieze(x-44,h-57,88,5);
        else crown(x,h-49,47,63);
        lattice(x-28,h-31,2,3,35,39,19,25);
      }
      post(-87,h-64,174);
      if(palace){
        c.beginPath();c.arc(0,h-66,84,Math.PI,0);c.fillStyle=wall;c.fill();
        c.strokeStyle=rim;c.lineWidth=3;c.stroke();
        for(const x of [-57,-24,24,57]){
          c.beginPath();c.moveTo(0,h-149);c.quadraticCurveTo(x,h-119,x,h-66);
          c.strokeStyle=rim;c.lineWidth=2;c.stroke();
        }
        post(-6,h-164,12,h-149);lamp(0,h-164,6);
      }else{
        crown(0,h-65,93,76);
        wheel(0,h-86,16,6);
        for(const x of [-48,48])lamp(x,h-76,2);
      }
      frieze(-94,h-66,188);
      for(const x of [-73,-43,43,73]){
        post(x-5,h-46,11,12,metal);
        lip(x-8,h-48,16,6);lip(x-7,-14,14,9);
      }
      arch(0,8,27,h+4,dark);
      break;
    }
    case 'e':
    case 'g':
    case 'y':{
      const palm=k==='y',garden=k==='g';
      if(garden){
        post(-122,h+13,244);lattice(-103,h+32,5,1,44,52,29,53);
        lip(-131,h+17,262);arch(0,3,22,h+66,dark);
      }
      for(const j of [3,0,1,4,2]){
        const x=(j-2)*69;
        const top=h-50-(seed+23*j)%66;
        if(palm){
          const tip=x+(j%2?34:-32);
          line(c,shade,16,[x,4],[x,top*.47],[tip,top]);
          line(c,rim,3,[x-7,4],[x-7,top*.47],[tip-7,top]);
          for(const d of [-1,1])for(let n=0;n<4;n++){
            const midY=top+17*n-55;
            const tx=tip+d*(48+12*n);
            poly(c,n%2?mid:shade,[tip,top],[tip+d*30,midY],[tx,midY+6],[tx+14*d,midY+48],[tx-4*d,midY+24]);
            line(c,glint,2,[tip,top],[tip+30*d,midY],[tx,midY+6]);
          }
          lamp(tip,top,5);
        }else if(garden){
          post(x-6,top+9,12,h+23,shade);
          foliage(x,top+13,44,mid,true);foliage(x,h+12,32,shade,true);
        }else{
          post(x-6,top,12,10,shade);
          for(let n=3;n>=0;n--){
            const v=top+n*33,w=27+n*12;
            poly(c,n%2?shade:mid,[x,v-32],[x-w,v+57],[x-7,v+44],[x+w,v+60]);
            poly(c,dark+'88',[x,v-32],[x+w,v+60],[x,v+46]);
            line(c,rim,2,[x-w,v+57],[x-w*.44,v+25],[x-5,v-21]);
            for(let u=0;u<8;u++)oval(c,x-w*.6+w*1.2*u/8,v+41-((u*13+j+seed)%18),2,1.3,glint);
          }
        }
      }
      break;
    }
    case 'h':
      for(const j of [-1,1,0]){
        const x=j*116,v=h-42-(seed+61*(j+1))%37;
        post(x-58,v,116);
        crown(x,v,72,49+(j+1)*8);sash(x-10,v-26,20,20);
        for(const t of [-1,1])line(c,shade,7,[x,t>0?v+8:h+25],[x+54*t,t>0?h+38:v+13]);
        for(const dy of [22,73])lip(x-61,v+dy+19,122,8);
        lattice(x-43,v+10,3,2,32,55,19,24);
        post(x-20,-54,40,9,dark);lamp(x+11,-26,2);
        for(let y=-32;y<=0;y+=6)rect(c,x-58,y,35,2,rim+'44');
      }
      break;
    case 'i':
    case 'v':
    case 'z':
    case 'u':{
      if(k==='u'){
        for(let j=0;j<20;j++){
          const x=j*21-211;
          poly(c,dark,[x,-315],[x+40,-315],[x+17,h-105+Math.cos(j*.74)*39]);
        }
        for(const sign of [-1,1]){
          const u=sign*148;
          poly(c,shade,[sign*207,20],[sign*207,-310],[u,-297],[u-sign*28,-193],[u,-106],[u-sign*24,7]);
        }
      }
      for(const j of [1,5,3,0,6,2,4]){
        const x=(j-3)*52;
        const peak=h-24-(19+seed*3+47*j)%102;
        const tip=x+(seed+27*j)%61-30;
        const gem=k!=='z';
        const bright=k==='i'?mix(rim,'#bcf7ff',.7):k==='v'?glint:k==='z'?mix(mid,gold,.57):rim;
        const width=gem?32:78;
        const a=[tip,peak],b=[x-width,gem?peak*.68:6],d=[x+width,gem?peak*.72:3];
        poly(c,wall,a,b,[x-width*.91,8],[x+width*.91,8],d);
        poly(c,dark+'9a',a,d,[x+width*.91,8],[x+6,3]);
        poly(c,bright+'a1',a,b,[x-width*.91,8]);
        if(gem){
          poly(c,bright,a,b,[x+8,peak*.54]);
          line(c,rim,2,b,[x+8,peak*.54],d);line(c,bright,2,[x+8,peak*.54],[x+12,0]);
        }else{
          for(let n=1;n<6;n++){
            const f=n/6;line(c,mid,2,[tip+(b[0]-tip)*f,peak*(1-f)],[tip+20*f,peak*(1-f)+7]);
          }
        }
        if(k==='v'&&(effects&BLOOM))halo(c,...a,29,glint,'6f');
      }
      break;
    }
    case 'j':
      for(const x of [-99,99]){
        post(x-10,h-64,20);
        for(const top of [h-48,h-21,-28])lip(x-15,top,30);
        lamp(x,h-40,11);
      }
      post(-69,h-46,138);
      lattice(-49,h+37,3,1,37,48,21,49);
      for(let j=0;j<3;j++){
        const w=148-j*34,v=h-10-j*51;
        post(-w*.54,v-36,w*1.08,v+7);
        for(let n=-3;n<=3;n++)rect(c,n*17-4,v-30,8,27,lit);
        poly(c,dark,[-w,v-18],[-w+38,v-13],[-w*.38,v-30],[0,v-51],[w*.38,v-30],[w-38,v-13],[w,v-18],[w-28,v+3],[-w+28,v+3]);
        for(let n=0;n<3;n++)line(c,n===1?rim:glint,2,[-w+n*4,v-18+n*6],[-w+31,v-6+n*4],[w-31,v-6+n*4],[w-n*4,v-18+n*6]);
      }
      lamp(0,h-165,6);break;
    case 'k':
      post(-125,h-13,250);
      arch(0,12,52,h+67,dark);
      for(let j=-3;j<=3;j++)post(j*12-3,h+32,6,h+70-Math.abs(j)*8,metal);
      for(const x of [-111,111]){
        const v=h-99;
        post(x-44,v,88);
        for(let j=0;j<4;j++)post(x-43+24*j,v-17,14,v+4);
        for(const t of [v+8,v+62,-44])lip(x-49,t,98,11);
        for(let j=0;j<6;j++)rect(c,x-41,v+38+j*28,84,1.3,shade);
        lattice(x-20,v+25,2,2,28,66,11,26);
        poly(c,glint,[x-13,v+74],[x+13,v+74],[x+13,v+123],[x,v+135],[x-13,v+123]);
        lamp(x,v+96,6);
      }
      break;
    case 'l':
      for(const x of [-136,144])sail(x,h-23-Math.abs(x-144)*.14,42,-h*.83);
      poly(c,wall,[-27,h-95],[27,h-95],[55,4],[-55,4]);
      for(let j=0;j<3;j++){
        const w=30+j*7,v=h-75+64*j;
        poly(c,shade,[-w,v+4],[w,v-17],[w+3,v+8],[-w-3,v+33]);
        sash(-8,v+21,15,20);
      }
      post(-24,h-142,48,h-95,dark);rect(c,-20,h-137,40,33,lit);
      for(const dir of [-1,1])poly(c,lit+'40',[0,h-125],[dir*210,h-153],[dir*215,h-79],[0,h-116]);
      if(effects&BLOOM)halo(c,0,h-119,74,gold);
      crown(0,h-143,35,25);lip(-44,h-98,88,10);
      break;
    case 'n':
    case 't':
      for(const dir of [-1,1,0]){
        const top=h-82+Math.abs(dir)*69-dir*14;
        const x=dir*122;
        post(x-61,top,122);
        for(let j=0;j<3;j++)post(x-56+j*21,top-12-9*j,19,top+2,shade);
        lip(x-64,top,128,9);
        lattice(x-50,top+17,4,dir?5:7,26,26,18,14);
        if(k==='n'){
          const col=dir>0?glint:dir<0?'#fa729c':gold;
          const u=x+18;
          panel(u,top+4,32,93,col);
          for(let j=0;j<3;j++){
            const t=top+22+j*26;
            line(c,col,2.4,[u+7,t-5],[u+18,t],[u+15,t+7],[u+25,t+3]);
            line(c,col,2,[u+12,t+8],[u+15,t-10]);
          }
          if(effects&BLOOM)halo(c,u+16,top+51,80,col,'6c');
        }else{
          for(const j of [-55,-5,50])post(x+j,top+7,7,-4,metal);
          if(!dir){
            post(x-2,top-79,4,top);lamp(x,top-79,4);
            wheel(x,top+42,30,12,.3);
          }
        }
      }
      break;
    case 'o':
    case 'x':{
      post(-166,h-22,332);
      arch(0,7,92,h+82,dark);frieze(-172,h-29,344,18);
      for(const x of [-134,134]){
        post(x-16,h-49,32);
        for(let n=0;n<6;n++)line(c,glint,2,[x-10,h+7+12*n],[x+10,h+2+12*n]);
        lamp(x,h-49,5);
      }
      if(k==='o'){
        post(-16,h-78,32,h-23);wheel(0,h-76,18,5);
        c.save();c.translate(0,h-88);c.rotate(-.43);
        c.beginPath();c.arc(0,-95,112,Math.PI*.2,Math.PI*.8);c.fillStyle=mid;c.fill();
        oval(c,0,-30,91,16,dark);oval(c,0,-30,89,13,rim);oval(c,0,-30,75,9,shade);
        for(const dx of [-76,0,76])line(c,rim,3,[dx,-25],[0,-92]);
        lamp(0,-91,7,glint);c.restore();
      }else{
        for(let i=0;i<5;i++){
          const x=i*58-145;
          line(c,shade,6,[x,h-28],[x+29,h-76],[x+58,h-28]);
        }
        lip(-135,h-78,270,8);line(c,dark,5,[48,h-78],[48,h+28]);
        post(37,h+25,22,h+43,metal);
        for(const x of [-70,26])panel(x,-57,46,54,glint);
      }
      break;
    }
    case 'p':
      for(let n=0;n<5;n++){
        const u=-139+56*n,t=h-26-(seed+23*n)%99;
        const points=[[u,7],[u,t+24],[u+24,t],[u+64,t],[u+84,t+20],[u+84,5]];
        line(c,dark,29,...points);line(c,mid,22,...points);line(c,rim,6,...points.map(([x,y])=>[x-5,y-4]));
        for(const y of [t+45,t+87,t+132])lip(u-16,y,32,10);
      }
      wheel(0,h-40,45,7);break;
    case 'q':
      for(const [x,v,w] of [[-141,h-62,53],[97,h-96,70],[-30,h-32,54]])sail(x,v,w,132);
      poly(c,dark,[-200,-39],[139,-21],[181,-57],[148,6],[-153,6]);
      line(c,gold,2,[-190,-32],[142,-14],[168,-42]);
      for(let j=0;j<9;j++){
        const x=-171+43*j;
        post(x-6,-37,12,21,shade);
        lamp(x,-40,3);
        if(j)line(c,rim,2,[x-43,-24],[x-22,-12],[x,-24]);
      }
      break;
    case 'r':
      for(let j=0;j<7;j++){
        const x=-168+j*56,v=h+(j<3?-74:j===6?-48:21+((17*j+seed)%61));
        post(x-14,v,28,5,wall);lip(x-22,v,44);lip(x-22,-10,44);
        if(j>=3)poly(c,rim,[x-14,v],[x-11,v-14],[x+5,v-8],[x+14,v]);
        for(let n=0;n<3;n++)rect(c,x-8+n*7,v+5,3,-v-19,shade);
      }
      frieze(-193,h-88,163);
      poly(c,wall,[-191,h-88],[-112,h-141],[-47,h-88]);
      foliage(87,-16,44,shade);
      break;
    case 's':
      for(const x of [-143,143]){
        post(x-17,h-96,34);
        rect(c,x-14,h-93,28,-h+95,dark);
        for(let n=0;n<6;n++)line(c,rim,3,[x-13,h-92+n*34],[x+13,h-75+n*34],[x-13,h-58+n*34]);
      }
      lip(-167,h-99,334);
      for(let n=0;n<6;n++){
        const x=n*47-120,v=h-82,tone=n%2?lit:glint;
        lamp(x,v,9,tone);
        poly(c,tone+'23',[x-6,v],[x+6,v],[76-x,13],[-58-x,13]);
      }
      for(const x of [-139,139]){
        post(x-26,-121,52,10,dark);
        wheel(x,-88,15,7);wheel(x,-34,19,7);
      }
      break;
    case 'w':
      for(const x of [-141,141])post(x-36,-54,72,5,shade);
      post(-62,h-26,124);
      lattice(-48,h+28,3,2,39,41,17,26);crown(0,h-31,84,66);
      c.save();c.translate(0,h-18);c.rotate(.17+seed*.013);
      for(let n=0;n<4;n++){
        c.rotate(Math.PI/2);
        line(c,dark,8,[0,0],[0,-126]);line(c,rim,3,[0,0],[0,-126]);
        poly(c,mid,[0,-127],[31,-127],[24,-38],[0,-33]);
        for(let j=0;j<8;j++)line(c,rim,2,[0,-124+12*j],[30-j,-124+12*j]);
      }
      lamp(0,0,9);c.restore();
      break;
  }
  if(effects&RELIEF){
    c.globalCompositeOperation='source-atop';
    rect(c,-203,-302,406,305,surfacePattern(c));
    c.globalCompositeOperation='source-over';
  }
  if(block.bit){
    const u=block.i%2?117:-120;
    post(u-3,h-80,6);
    panel(u-23,h-75,46,54,glint);
    rect(c,u-20,h-72,40,47,dark);
    paintCourtGlass(c,lane.world,u,h-48,3.8,glint,gold);
    lamp(u,h-83,3);
  }
  c.restore();
}
