// Common primitives in local, ground-anchored coordinates.
const TAU=Math.PI*2;
const ink='#201a32',cream='#fff0bb',gold='#ffc35e',chestnut='#85432f';
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function line(c,points,tint,width=2) {
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  c.lineWidth=width;c.strokeStyle=tint;c.stroke();
}
function poly(c,points,tint,edge=ink,width=2) {
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  c.closePath();c.fillStyle=tint;c.fill();
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
}
function oval(c,x,y,w,h,tint,edge,width=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
  if(tint){c.fillStyle=tint;c.fill();}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
}
function glow(c,x,y,r,tint) {
  const gradient=c.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,tint);gradient.addColorStop(1,'transparent');
  rect(c,x-r,y-r,2*r,2*r,gradient);
}
function at(c,x,y,draw,scale=1) {
  c.save();c.translate(x,y);c.scale(scale,scale);draw();c.restore();
}
function floor(c,x,y,w,h,tint,edge=ink) {
  rect(c,x-2,y-2,w+4,h+4,edge);rect(c,x,y,w,h,tint);
}
function flag(c,x,y,col) {
  rect(c,x-2,y-44,5,45,ink);rect(c,x-1,y-44,2,43,gold);
  oval(c,x,y-46,4,4,gold,ink);
  poly(c,[[x+2,y-43],[x+19,y-46],[x+38,y-40],[x+48,y-42],[x+41,y-33],[x+48,y-24],[x+35,y-23],[x+18,y-30],[x+2,y-25]],col);
  line(c,[[x+4,y-39],[x+18,y-42],[x+36,y-36],[x+40,y-36]],cream);
}
function stone(c,x,y,w,h,base,light) {
  floor(c,x,y,w,h,base);
  for(let j=0;j<h-3;j+=12){
    for(let i=-(j%24?13:0);i<w-2;i+=26){
      const start=Math.max(i,0),d=Math.min(i+24,w-1)-start;
      rect(c,x+start,y+j,d,Math.min(h-j-2,10),light);
      rect(c,x+start+1,y+j+1,d-1,2,'#ffecb135');
      if((j+i)%7===0)rect(c,x+start,y+j,d,Math.min(h-j-2,10),'#3c184322');
    }
  }
}
function windowPane(c,x,y,lit=false) {
  floor(c,x-10,y-28,20,30,ink);
  for(const a of [-9,1])for(const b of [-26,-11]) {
    rect(c,x+a,y+b,8,12,lit?gold:'#417499');
    rect(c,x+a,y+b,7,8,lit?cream:'#96dbd7');
    rect(c,x+a,y+b,2,10,cream);
  }
  floor(c,x-14,y+3,28,4,lit?gold:cream);
}
function door(c,x,y,col,w=25,high=40,iron=false) {
  at(c,x,y,()=>{
    for(const [d,tint] of [[11,ink],[8,col],[1,ink],[-3,iron?'#150d22':chestnut]]) {
      oval(c,0,-high,w+d,w+d,tint);
      rect(c,-w-d,-high,2*(w+d),high,tint);
    }
    for(let i=8-w;i<w-3;i+=8){
      const h=high+Math.sqrt((w-3)**2-i*i);
      rect(c,i,-h,iron?4:2,h,iron?'#82929a':ink);
      if(iron)rect(c,i,-h,1,h,cream);
    }
    for(const h of [high,high*.35]){
      rect(c,-w,-h,2*w,5,ink);
      for(const d of [-1,1])rect(c,d*(w-6),-h,3,3,gold);
    }
    if(!iron)oval(c,7,-high*.6,5,6,ink,gold);
    for(let i=0;i<3;i++)floor(c,-w-i*4,-10+i*4,w*2+i*8,2,col);
  });
}

export { TAU, ink, cream, gold, chestnut, rect, line, poly, oval, glow, at, floor, flag, stone, windowPane, door };
