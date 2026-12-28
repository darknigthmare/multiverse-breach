import { courtGlass } from '../mosaicCourtGlass.js';
import { ridgeX,ridgeY,ridgeTile,ridgeWidth,ridgeHeight } from '../mosaicRidges.js';
import { lanternClosed } from './lanternPath.js';
import { watchRoute } from './round.js';

const steps=[-ridgeWidth,1,ridgeWidth,-1];
const indexToX=a=>ridgeX(a)+.5,indexToY=a=>ridgeY(a)+.5;
const gold='#ffda87',jade='#7cf4d7',cream='#fff7e2',ink='#081926';
const paints=['#24445c','#2d516c','#406886','#547e92','#699598','#94ada6','#afc6b8'];

// These tiny signs are geometry so the printed plan, the small radar
// and the downloadable sheet use the same legible stencil at every DPI.
const marks={
  1:[[-2,-2,0,-4,0,4],[-2,4,2,4]],
  2:[[-3,-2,-1,-4,2,-4,3,-2,3,-1,-3,4,3,4]],
  3:[[-3,-4,3,-4,0,0,2,0,3,1,3,3,2,4,-2,4,-3,3]],
  4:[[2,4,2,-4,-3,1,3,1]],
  A:[[-3,4,-.4,-4,.4,-4,3,4],[-2,1.3,2,1.3]],
  B:[[-3,-4,-3,4,1,4,3,3,3,1,1,0,-2,0],[1,0,2.4,-1,2.4,-3,1,-4,-3,-4]],
  C:[[3,-2,1,-4,-1,-4,-3,-2,-3,2,-1,4,1,4,3,2]],
  '◆':[[0,-4,3,0,0,4,-3,0,0,-4]]
};

const instruments={
  a:[[0,4,0,-1],[-3,4,0,0,3,4],[-3,-1,-2,-2,0,-3,2,-2,3,-1],[-1,-1,1,-1]],
  g:[[-4,-3,4,-3],[0,-3,0,1,2,2,2,4,0,5,-2,4,-2,3],[-3,-1,3,-1]],
  v:[[-3,-4,-3,3],[3,-4,3,3],[-3,-2,3,-2],[-4,3,-2,2,0,3,2,2,4,3]],
  h:[[-3,4,-4,1,-1,-2,-1,-4,2,-2,3,0,4,2,3,4,-3,4],[-1,4,0,1,2,4]],
  p:[[-3,4,-3,-4,3,-4,3,4],[0,-4,0,0],[-2,0,2,0],[-4,3,4,3]],
  r:[[0,-4,3,-3,4,0,3,3,0,4,-3,3,-4,0,-3,-3,0,-4],[0,-2,0,0,2,1]],
  b:[[-4,2,-3,0,-3,-2,0,-4,3,-2,3,0,4,2,-4,2],[-1,4,1,4]],
  m:[[0,-5,4,-1,0,3,-4,-1,0,-5],[0,3,0,5],[-2,5,2,5],[-1,0,1,-2]],
  f:[[0,4,0,-2],[0,1,3,0,4,-4,1,-3,0,-2,-1,-3,-4,-4,-3,0,0,1]],
  l:[[-4,3,-4,-4,-1,-3,0,-2,1,-3,4,-4,4,3,1,3,0,4,-1,3,-4,3],[0,4,0,-2]]
};

function engrave(c,paths,x,y,unit){
  for(const path of paths){
    c.moveTo(x+unit*path[0],y+unit*path[1]);
    for(let i=2;i<path.length;i+=2)c.lineTo(x+unit*path[i],y+unit*path[i+1]);
  }
}

// On the full map each riser faces its uphill neighbour. The dark lower
// edge and the bright upper lip distinguish stairs from bridge planks.
function contour(c,s,a,x,y){
  const h=s.height[a];
  if(s.floor[a]===4){
    c.fillStyle='#77462d88';
    for(let k=1;k<=3;k++)c.fillRect(x+.25*k,y,.057,1);
  }
  for(let d=0;d<4;d++){
    const b=a+steps[d],edge=!s.floor[b],rise=!edge&&s.height[b]>h;
    if(!edge&&!rise&&s.height[b]===h)continue;
    const dark=d===1||d===2;
    const rect=(offset,t,w)=>{
      const side=dark?1-offset-t:offset;
      if(d%2)c.fillRect(x+side,y+(1-w)*.5,t,w);
      else c.fillRect(x+(1-w)*.5,y+side,w,t);
    };
    c.fillStyle=dark?'#071829a8':'#eaffff99';
    rect(0,edge?.104:.061,1);
    if(!rise||s.floor[a]===5||s.floor[b]===5)continue;
    c.fillStyle='#0a1c30ad';
    rect(.015,.38,.76);
    c.fillStyle='#ece2bfda';
    for(let j=0;j<4;j++)rect(.04+j*.096,.054,.676);
  }
}

function stencil(c,n,x,y,r){
  const unit=r*.108;
  c.lineCap=c.lineJoin='round';
  c.strokeStyle=ink;c.lineWidth=.184*r;
  c.beginPath();
  engrave(c,marks[n],x,y,unit);
  c.stroke();
}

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
  if(!small){
    c.fillStyle='#82aeb526';
    for(let x=2;x<ridgeWidth;x+=4)for(let y=2;y<ridgeHeight;y+=4)c.fillRect(x-.07,y-.07,.14,.14);
    c.fillStyle='#071320';
    for(const a of street.ground)c.fillRect(ridgeX(a)+.21,ridgeY(a)+.36,1.05,1.05);
  }
  for(const a of street.ground){
    const type=street.floor[a],x=ridgeX(a),y=ridgeY(a);
    c.fillStyle=type===4?'#b48358':type===5?'#182b40':paints[street.height[a]];
    c.fillRect(x,y,1.02,1.02);
    if(!small)contour(c,street,a,x,y);
  }
  for(const [i,p] of plan.posts.entries()){
    c.strokeStyle=i<s.index?jade:i===s.index?gold:'#66859b';
    c.lineWidth=.138;
    c.strokeRect(ridgeX(p.centre)-1,ridgeY(p.centre)-1,3,3);
    if(!small){
      c.lineCap=c.lineJoin='round';
      c.strokeStyle=i<s.index?jade:i===s.index?gold:'#a9c5d3';
      c.lineWidth=.158;
      c.beginPath();
      engrave(c,instruments[p.code],indexToX(p.centre),indexToY(p.centre),.199);
      c.stroke();
    }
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
  const tones=['#ffc66a','#82ddff'];
  if(plan.lanterns)for(const tile of street.bridges){
    const x=indexToX(tile),y=indexToY(tile),site=street.sites[street.gates[tile]-1];
    const closed=lanternClosed(plan,s,tile);
    const color=s.index>plan.posts.findIndex(p=>p.index===site.index)?jade:tones[site.phase];
    c.strokeStyle=ink;c.lineWidth=.21;
    c.fillStyle=closed?ink:color;
    c.fillRect(x-.476,y-.476,.952,.952);
    c.strokeRect(x-.476,y-.476,.952,.952);
    if(closed){
      c.strokeStyle=color;c.lineWidth=small?.321:.233;
      c.beginPath();c.moveTo(x-.36,y-.36);c.lineTo(x+.36,y+.36);
      c.moveTo(x-.36,y+.36);c.lineTo(x+.36,y-.36);c.stroke();
    }
  }
  function mark(a,n,color,shape='circle'){
    const x=indexToX(a),y=indexToY(a);
    c.fillStyle=color;c.strokeStyle=ink;c.lineWidth=.283;
    const r=small?1.417:1.027;
    c.beginPath();
    if(shape==='switch'){
      const d=r*.81;
      c.moveTo(x-d,y-d);c.lineTo(x+d,y-d);c.lineTo(x+d,y+d);c.lineTo(x-d,y+d);c.closePath();
    }else if(shape==='diamond'){
      const d=r*1.194;
      c.moveTo(x,y-d);c.lineTo(x+d,y);c.lineTo(x,y+d);c.lineTo(x-d,y);c.closePath();
    }else c.arc(x,y,r,0,Math.PI*2);
    c.fill();c.stroke();
    if(plan.lanterns&&a===snap.target&&!s.finish){
      c.strokeStyle=cream;c.lineWidth=.176;c.beginPath();c.arc(x,y,r*1.418,0,Math.PI*2);c.stroke();
    }
    stencil(c,n,x,y,r);
  }
  for(const [i,p] of plan.posts.entries()){
    const color=i<s.index?jade:plan.lanterns?tones[p.phase]:i===s.index?gold:'#a9c5d3';
    mark(p.at,i+1,color,plan.lanterns&&p.phase?'diamond':'circle');
  }
  for(const [i,a] of (plan.switches||[]).entries())mark(a,'ABC'[i],a===snap.target?gold:cream,'switch');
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
  if(!plan.street.floor[a]&&plan.lanterns){
    const near=plan.switches.find(t=>Math.abs(ridgeX(t)-x)+Math.abs(ridgeY(t)-y)<=1);
    if(near!=null)return near;
  }
  return plan.street.floor[a]&&plan.street.floor[a]!==5?a:null;
}
