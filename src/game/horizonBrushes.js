// Drawing vocabulary for the 3:1 panoramas. Each plane gets an independent
// noise sequence, so requesting an isolated plane never changes its geometry.
const tau=2*Math.PI;
function sequence(seed) {
  let n=49;
  for(const s of seed)n=(Math.imul(n,33)+s.codePointAt(0))>>>0;
  return size=>((n=(Math.imul(n,1664525)+1013904223)>>>0) / 4294967296)*size;
}
export function landscapeBrushes(c,{palette,basin,sun,key,focus}) {
  const [night,dusk,fog,accent,fire,deep]=palette;
  const light='#fff4c9',ink='#080f25';
  const [sx,sy,sr]=sun;
  const has=(...kinds)=>kinds.includes(basin);
  const rgba=(col,k)=>col+Math.round(Math.max(0,Math.min(1,k))*255).toString(16).padStart(2,'0');
  const linear=(stops,y1,y2,x1=0,x2=x1)=>{
    const g=c.createLinearGradient(x1,y1,x2,y2);
    stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
    return g;
  };
  const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  function path(style,d,width=0) {
    const p=new Path2D(d);
    if(width){c.strokeStyle=style;c.lineWidth=width;c.stroke(p);}
    else {c.fillStyle=style;c.fill(p);}
  }
  function line(color,width,...coords){
    c.beginPath();c.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
    c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function poly(color,...coords){
    c.beginPath();c.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
    c.closePath();c.fillStyle=color;c.fill();
  }
  function ellipse(fill,x,y,rx,ry=rx,width=0,turn=0){
    c.beginPath();c.ellipse(x,y,rx,ry,turn,0,tau);
    if(width){c.lineWidth=width;c.strokeStyle=fill;c.stroke();}
    else {c.fillStyle=fill;c.fill();}
  }
  function place(x,y,callback,scale=1,angle=0,sy=scale){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,sy);
    callback();c.restore();
  }
  function glow(x,y,r,color=fire,alpha=.68){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,rgba(color,alpha));g.addColorStop(.4,rgba(color,.26*alpha));g.addColorStop(1,color+'00');
    rect(g,x-r,y-r,r*2,r*2);
  }
  function bulb(x,y,r=2,color=fire){
    glow(x,y,r*7,color);
    ellipse(color,x,y,r);
    ellipse(light,x-r*.15,y-r*.15,r*.56);
  }
  function crystal(x,y,r,color=accent){
    poly(color,x,y-r,x+r*.66,y,x,y+r,x-r*.66,y);
    poly(light,x,y-r,x,y,x-r*.66,y);
    poly(ink+'86',x,y+r,x,y,x+r*.66,y);
  }
  function star(x,y,r,color=light){
    path(color,`M${x} ${y-r}l${r*.14} ${r*.85} ${r*.6} ${r*.15} ${-r*.6} ${r*.15} ${-r*.14} ${r*.85} ${-r*.14} ${-r*.85} ${-r*.6} ${-r*.15} ${r*.6} ${-r*.15}z`);
  }
  function sky(){
    const rnd=sequence(key+'sky');
    rect(linear([night,dusk,fog,fog],0,278),0,0,864,288);
    glow(sx,sy,sr*3,fog,.95);
    for(let i=0;i<190;i++){
      const x=rnd(864),y=rnd(142);
      ellipse(i%3?light+'ad':accent,x,y,.3+rnd(.67));
      if(i%27===0){glow(x,y,10,accent);star(x,y,2+rnd(3));}
    }
    const eclipse=key==='barque'||key==='terraces';
    ellipse(linear([light,fog,fire],sy-sr,sy+sr),sx,sy,sr);
    ellipse(fog+'80',sx,sy,sr+7,sr+7,.85);
    if(eclipse){
      ellipse(deep,sx+(key==='barque'?9:0),sy-2,sr-3);
      if(key==='terraces')line(fire,3,sx-9,sy-sr-3,sx+8,sy+sr+2);
      for(let i=0;i<32;i++)place(sx,sy,()=>line(light,.85,0,sr+5,0,sr+(i%4?8:17)),1,tau*i/32);
    }else if(['expo','choir','seeds','nexus'].includes(key)){
      place(sx,sy,()=>{
        ellipse(fire+'ae',0,0,sr*1.72,sr*.3,3);
        ellipse(light,0,0,sr*1.9,sr*.38,.9);
        ellipse(night,1.35*sr,-.25*sr,sr*.22);
        ellipse(accent,1.4*sr,-.31*sr,sr*.14);
      },1,-.28);
    } else {
      for(let j=0;j<4;j++)rect(fog+'7f',sx-sr-10,sy+sr*(.24+j*.19),sr*2+20,j+1);
    }
    if(has('ice','reef')&&key!=='loom'){
      for(let i=0;i<56;i++){
        const y=9+i*1.1,t=(i-28)/28;
        const strength=.033*(1-t*t);
        path(rgba(accent,strength),'M-20 '+(y+28)+' C103 '+(y+53)+' 139 '+(y-47)+' 305 '+(y-7)+' S507 '+(y-20)+' 584 '+(y-12)+' S737 '+(y+59)+' 894 '+(y-10),4.3);
      }
      for(let j=0;j<90;j++){
        const x=rnd(864),y=rnd(46);
        line(linear([accent+'00',accent+'24',accent+'00'],y-7,y+24),.4+rnd(2),x-12,y-7,x,y+24);
      }
    }
    for(let k=0;k<34;k++){
      const x=rnd(894),y=45+rnd(118),w=16+rnd(84),h=1+rnd(6);
      place(x,y,()=>{
        path(k%3?fog+'47':dusk+'51','M-1 0 Q-.58 -.29 -.36 -.2 Q-.22 -.98 .12 -.9 Q.45 -.86 .52 -.34 L1 0Z');
        rect(light+'40',-.61,.28,.8,.16);
      },w,0,h);
    }
    if(key==='rental'||key==='cape'){
      for(let i=0;i<230;i++){
        const x=rnd(864),y=rnd(180);
        line(accent+'29',.7,x,y,x-5,y+11);
      }
    }
  }
  function ridge(rnd,y,rise,color,snow=false){
    const points=[-2,294];
    for(let x=-3;x<=891;x+=27){
      const offset=(x>0&&x<864)?Math.pow(Math.cos((x-86)/132),2):1;
      const top=y-rise*(rnd(.7)+.33*offset);
      points.push(x-6,top+6,x,top,x+14,top+10);
      if(snow)poly(light+'85',x-11,top+12,x,top-5,x+15,top+13,x+2,top+4,x-2,top+9);
    }
    poly(color,...points,902,294);
  }
  function tower(rnd,x,y,w,h,near){
    const body=near?deep:deep+'a9',edge=near?night:dusk;
    rect(body,x,y-h,w,h+1);
    rect(edge,x,y-h,w*.24,h);
    rect(fog+'80',x,y-h,w,1.6);
    if(has('city','expo')){
      rect(body,x+3,y-h-5,w*.45,6);
      line(deep,1.4,x+w*.4,y-h,x+w*.4,y-h-17);
      ellipse(accent,x+w*.4,y-h-16,1.1);
      rect(near?accent:fire,x+w*.85,y-h+5,1.5,h*.51);
    }else if(!has('dune','ash')){
      poly(deep,x-3,y-h+2,x+w*.48,y-h-7-w*.25,x+w+3,y-h+2);
      line(fire+'8d',1,x-3,y-h+2,x+w*.48,y-h-7-w*.25);
    }
    for(let ix=4;ix<w-3;ix+=5)for(let iy=5;iy<h;iy+=7){
      rect(rnd(2)>.65?rgba(rnd(2)>1.4?fire:light,near?.68:.39):ink+'89',x+ix,y-h+iy,2.2,3.8);
    }
  }
  function distance(){
    const rnd=sequence(key+'distance'),rough=has('reef','ice','peaks','ash','grove');
    ridge(rnd,158,rough?100:43,rgba(dusk,.76),has('ice','peaks'));
    ridge(rnd,183,rough?75:33,rgba(deep,.38));
    if(has('grove','peaks','ice','reef','ash')){
      for(let i=0;i<65;i++){
        const x=rnd(880),y=172+rnd(43),h=27+rnd(37);
        if(has('grove')){
          rect(deep+'ac',x-2,y-h,5,h);
          for(let j=0;j<6;j++)ellipse(j%3?deep+'8f':night+'a2',x+rnd(34)-17,y-h+rnd(21),rnd(16)+10,6+rnd(7));
        }else poly(deep+'61',x-21,208,x-6,y-h,x+11,y-h+14,x+18,208);
      }
    }else if(has('dune')){
      for(const [x,w,h] of [[48,72,65],[321,117,84],[479,84,66],[807,61,52]]){
        poly(deep+'70',x-w,192,x,192-h,x+w,192);
        poly(deep+'96',x,192-h,x+.22*w,192,x+w,192);
        line(light+'a0',1.7,x-w,191,x,192-h);
      }
    }else {
      for(let i=0,x=-7;x<864;i++){
        const w=10+rnd(23),h=18+rnd(has('city')?125:70);
        tower(rnd,x,197,w,h,false);
        x+=w+rnd(4);
      }
    }
    rect(linear([fog+'00',fog+'51'],106,193),0,106,864,87);
    if(has('mist')){
      for(let i=0;i<56;i++)ellipse(fog+'6b',rnd(865),183+rnd(45),44+rnd(37),16+rnd(10));
    }
    if(has('city','spire','expo','port')){
      for(let x=-8;x<=860;){
        const w=10+rnd(26);
        tower(rnd,x,218,w,12+rnd(57),true);
        x+=w+rnd(4);
      }
    }else ridge(rnd,216,42,deep+'c9');
    rect(linear([dusk+'00',fog+'47'],152,221),0,152,864,69);
  }
  function quay(){
    const rnd=sequence(key+'quay');
    // Valleys, clouds, embankments and tidal flats occupy the same plane.
    const water=has('reef','port','dune','ice')||key==='parade';
    if(water){
      rect(linear([dusk,deep,ink],214,286),0,214,864,74);
      rect(fog+'7f',0,215,864,2);
      for(let i=0;i<65;i++)rect(deep+'ab',rnd(865),216,1+rnd(26),rnd(25));
    }else if(has('mist')){
      rect(linear([fog+'00',dusk,night],188,283),0,188,864,100);
      for(let i=0;i<78;i++){
        const x=rnd(864),y=202+rnd(51);
        ellipse(linear([fog+'e0',dusk+'36'],y-20,y+18),x,y,18+rnd(47),8+rnd(19));
      }
    }else{
      ridge(rnd,249,has('peaks')?44:23,deep);
      if(has('city','spire','expo')){
        for(let x=-25;x<900;){
          const w=17+rnd(24);
          tower(rnd,x,277,w,32+rnd(32),true);
          x+=w;
        }
      }else if(has('grove','peaks')){
        for(let j=0;j<90;j++){
          const x=rnd(864),h=rnd(54)+9;
          poly(ink+'df',x-11,256,x,253-h,x+15,256);
        }
      }
      rect(linear([ink+'00',ink],209,280),0,210,864,78);
    }
    for(const dir of [-1,1])place(dir>0?0:864,0,()=>{
      path(ink,'M0 288 V215 L23 214 L36 227 L78 233 L96 254 L152 268 L202 288Z');
      line(dusk,3,0,215,23,214,37,227,75,232);
      if(key==='parade'||has('grove','reef','peaks')){
        for(let j=0;j<21;j++){
          const x=rnd(73),y=216+x*.32;
          line(ink,3,x,y,x-rnd(21)-10,y-rnd(46)-6);
          ellipse(ink,x,y,12+rnd(5),6);
        }
      }else{
        for(let j=0;j<4;j++)rect(ink,j*18,179+j*9,4,43);
        path(ink,'M0 179 Q10 195 20 188 Q28 204 38 197 Q45 218 55 206',2);
        bulb(19,187,2.4);
      }
    },dir,0,1);
  }
  function reflection(){
    const rnd=sequence(key+'light'),water=has('reef','port','ice','dune')||key==='parade';
    if(water||has('ash')){
      for(let k=0;k<196;k++){
        const y=218+rnd(61),x=rnd(868);
        rect(k%3?accent+'4d':light+'57',x,y,4+rnd(22),.6+rnd(.9));
      }
      for(const [x,color] of [[sx,fog],[focus[0],accent]]){
        for(let j=0;j<89;j++){
          const y=217+rnd(58),w=1+rnd(34);
          rect(rgba(j%3?color:light,rnd(.67)),x-(w*.5)+(rnd(2)-1)*(y-189),y,w,.4+rnd(1.7));
        }
      }
    }else if(has('city','expo','spire')){
      for(let j=0;j<4;j++) {
        const y=242+9*j;
        path(ink,`M0 ${y-4}Q204 ${y+28} 372 ${y+2} T870 ${y-2}`,6);
        path(j%2?accent:fire,`M0 ${y-6}Q204 ${y+24} 372 ${y} T870 ${y-4}`,1.5);
      }
    }
    const hot=has('ash')||key==='anvil';
    for(let i=0;i<38;i++){
      const x=rnd(864),y=128+rnd(152);
      if(hot)line(fire,.9,x,y,x+1,y+4);
      else if(i%5===0)star(x,y,1+rnd(3.2),light+'c5');
      else ellipse(accent+'aa',x,y,.6+rnd(1));
    }
    rect(linear([ink+'00',ink+'8f'],227,288),0,227,864,61);
  }
  return {c,sky,distance,quay,reflection,night,dusk,fog,accent,fire,deep,ink,light,
    path,rect,line,poly,place,ellipse,glow,star,bulb,crystal,linear,rgba};
}
