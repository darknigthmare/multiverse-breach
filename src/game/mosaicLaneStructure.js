export const ink = '#091528', cream = '#fff2c3', honey = '#ffb964', mint = '#85ffe1';
export function mix(a,b,t) {
  const x = parseInt(a.slice(1),16), y = parseInt(b.slice(1),16);
  const channel = shift => Math.round(((x>>shift)&255)*(1-t)+((y>>shift)&255)*t);
  return '#'+[16,8,0].map(shift=>channel(shift).toString(16).padStart(2,'0')).join('');
}
export function line(c,color,width,...points) {
  c.beginPath();
  points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
export function poly(c,color,...points) {
  c.beginPath();
  points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.closePath();c.fillStyle=color;c.fill();
}
export function oval(c,x,y,rx,ry,fill) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
}
export function halo(c,x,y,r,color,strength='94') {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color+strength);g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
export function gradient(c,top,bottom,a,b) {
  const g=c.createLinearGradient(0,top,0,bottom);
  g.addColorStop(0,a);g.addColorStop(1,b);return g;
}
export function rect(c,x,y,w,h,fill) {
  c.fillStyle=fill;c.fillRect(x,y,w,h);
}

// Dimensions are measured along the two sloping axes of the floor. All
// architectural layers share the point at the centre of the entrance.
export const iso = (x,y,h=0) => [x-y,(x+y)/2-h];
export function solid(c,x,y,w,d,h,bottom,top,front,side) {
  const k=bottom+h;
  const a=iso(x,y,k), b=iso(x+w,y,k), f=iso(x+w,y+d,k), l=iso(x,y+d,k);
  poly(c,side,b,f,iso(x+w,y+d,bottom),iso(x+w,y,bottom));
  poly(c,front,l,f,iso(x+w,y+d,bottom),iso(x,y+d,bottom));
  poly(c,top,a,b,f,l);
}
export function spire(c,x,y,w,d,bottom,h,top,front,side) {
  const a=iso(x,y,bottom), b=iso(x+w,y,bottom), f=iso(x+w,y+d,bottom), l=iso(x,y+d,bottom);
  const peak=iso(x+w/2,y+d/2,bottom+h);
  poly(c,top,a,b,peak);poly(c,side,b,f,peak);poly(c,front,f,l,peak);poly(c,top,l,a,peak);
  line(c,top,1,l,peak,f);
}
export function lantern(c,x,y,accent=honey) {
  halo(c,x,y,24,accent);
  line(c,ink,3,[x,y-9],[x,y+8]);
  rect(c,x-4,y-5,8,11,ink);
  rect(c,x-3,y-4,6,8,accent);
  rect(c,x-2,y-3,3,6,cream);
  line(c,cream,1,[x-4,y-6],[x+4,y-6]);
}
