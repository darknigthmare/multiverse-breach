import { courtGlass } from '../mosaicCourtGlass.js';
import { ridgeX,ridgeY,ridgeTile,ridgeWidth,ridgeHeight } from '../mosaicRidges.js';
import { watchRoute } from './round.js';

const steps=[-ridgeWidth,1,ridgeWidth,-1];
const indexToX=a=>ridgeX(a)+.5,indexToY=a=>ridgeY(a)+.5;
const gold='#ffda87',jade='#7cf4d7',cream='#fff7e2',ink='#081926';
const paints=['#24445c','#2d516c','#406886','#547e92','#699598','#94ada6','#afc6b8'];

export function watchCrest(ctx,world){
  const w=ctx.canvas.width;
  const rows=courtGlass(world);
  const t=w/13;
  ctx.clearRect(0,0,w,w);
  ctx.strokeStyle='#c89c5a';ctx.lineWidth=t*.22;
  ctx.beginPath();ctx.arc(w/2,w/2,w*.48,0,Math.PI*2);ctx.stroke();
  rows.forEach((bits,y)=>{
    ctx.fillStyle=y<4?gold:jade;
    for(let x=0;x<9;x++)if(bits&1<<(8-x))ctx.fillRect((x+2.03)*t,(y+2.03)*t,t*.93,t*.93);
  });
}

export function paintWatchMap(c,plan,snap,small=false){
  const {s,yaw}=snap,street=plan.street;
  const scale=c.canvas.width/ridgeWidth;
  c.save();
  c.scale(scale,scale);
  c.fillStyle=ink;c.fillRect(0,0,ridgeWidth,ridgeHeight);
  for(const a of street.ground){
    const type=street.floor[a],x=ridgeX(a),y=ridgeY(a);
    c.fillStyle=type===4?'#b48358':type===5?'#182b40':paints[street.height[a]];
    c.fillRect(x,y,1.02,1.02);
  }
  for(const [i,p] of plan.posts.entries()){
    c.strokeStyle=i<s.index?jade:i===s.index?gold:'#66859b';
    c.lineWidth=.138;
    c.strokeRect(ridgeX(p.centre)-1,ridgeY(p.centre)-1,3,3);
  }
  let at=s.at;
  const line=snap.guideTo!=null?watchRoute(plan,s,snap.guideTo):snap.route;
  if(line&&!s.finish){
    c.lineCap=c.lineJoin='round';
    c.beginPath();c.moveTo(indexToX(at),indexToY(at));
    for(const dir of line){
      at+=steps['URDL'.indexOf(dir)];
      c.lineTo(indexToX(at),indexToY(at));
    }
    c.strokeStyle=ink;c.lineWidth=small?.75:.55;c.stroke();
    c.strokeStyle=gold;c.lineWidth=small?.39:.256;c.stroke();
  }
  function mark(a,n,color){
    const x=indexToX(a),y=indexToY(a);
    c.fillStyle=color;c.strokeStyle=ink;c.lineWidth=.283;
    c.beginPath();c.arc(x,y,small?1.417:1.027,0,Math.PI*2);c.fill();c.stroke();
    c.fillStyle=ink;c.font='bold '+(small?1.837:1.294)+'px system-ui';
    c.textAlign='center';c.textBaseline='middle';
    c.fillText(n,x,y+.05);
  }
  for(const [i,p] of plan.posts.entries())mark(p.at,i+1,i<s.index?jade:i===s.index?gold:'#a9c5d3');
  mark(street.initial,'◆',s.index===plan.posts.length?gold:cream);
  c.translate(indexToX(s.at),indexToY(s.at));c.rotate(yaw);
  const k=small?1.49:1;
  c.scale(k,k);
  c.lineWidth=.57;c.strokeStyle=ink;c.lineJoin='round';
  c.beginPath();c.moveTo(0,-1.47);c.lineTo(.967,.96);c.lineTo(0,.61);c.lineTo(-.967,.96);c.closePath();
  c.stroke();c.fillStyle='#ff8055';c.fill();
  c.restore();
}

export function watchMapPick(plan,u,v){
  if(!(u>=0&&u<1&&v>=0&&v<1))return null;
  const x=Math.floor(u*ridgeWidth),y=Math.floor(v*ridgeHeight);
  const a=ridgeTile(x,y);
  const p=plan.posts.find(site=>
    Math.abs(ridgeX(site.centre)-x)<=1&&Math.abs(ridgeY(site.centre)-y)<=1);
  if(p)return p.at;
  return plan.street.floor[a]&&plan.street.floor[a]!==5?a:null;
}
