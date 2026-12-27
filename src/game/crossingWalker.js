import { crossingColours,paintRacingHelmet } from './crossingSuitArt.js';

// Same compass as the kart sheets. The pin is on the tile, between the
// soles. Lifting a foot never translates the whole character or its shadow.
export const walkCell=[176,192],walkPin=[88,160],walkLayers=['stride','helm','hand'];
export const walkRows=12;

export function walkerPose(previous,at,columns,fraction=1,act=0,iso=true){
  const shift=previous==null?0:at-previous;
  const dir=shift===-columns?0:shift===1?2:shift===columns?4:shift===-1?6:null;
  const step=Math.max(0,Math.min(1,fraction));
  const parity=((at%columns)+Math.floor(at/columns))&1;
  return {direction:dir==null?4:dir+(iso?1:0),
    row:dir!=null&&step<1?1+4*parity+Math.floor(step*4):act};
}

export function walkingRig(direction,row){
  const walking=row>0&&row<=8,show=row===9,shove=row===10,wave=row===11;
  const a=direction*Math.PI/4,ca=Math.cos(a),sa=Math.sin(a);
  const px=(side,fwd,y)=>[side*ca+fwd*sa, y+.39*(side*sa-fwd*ca)];
  const phase=walking?(row-1)*Math.PI/4:0;
  const stride=walking?Math.cos(phase):0,lift=Math.sin(phase);
  const rise=Math.abs(lift)*4;
  const lean=shove?10:walking?5:0;
  const hips=110-rise+(shove?7:0),neck=77-rise+(shove?11:0);
  const legs=[-1,1].map(side=>{
    const fwd=side*(15*stride+(shove?12:2));
    const high=walking?Math.max(0,-lift*side):0;
    const foot=px(side*12,fwd,walkPin[1]-high*13);
    const knee=px(side*13,fwd*.49+4+high*10+(shove?7:0),hips+22-high*6);
    return {side,hip:px(side*11,0,hips),knee,foot,high,depth:foot[1]+13*high};
  }).sort((a,b)=>a.depth-b.depth);
  return {walking,show,shove,wave,ca,sa,px,stride,lean,neck,hips,legs};
}

// Closed field rig. The ridges use the actual signal colour for the lantern.
// The counter can replace thread and coat colours without altering the suit.
export function paintWalker(c,item,direction=4,row=0,layer='all',outfit={},signal=null){
  const {ca,sa,px,stride,walking,show,shove,wave,lean,neck,hips,legs}=walkingRig(direction,row);
  const {ink,shade,deep,mid,rim,bright,wire,gem,accent,light}=crossingColours(item,outfit.skin);
  const cloth=outfit.coat||mid,fold=outfit.shade||deep;
  const hem=outfit.stitch||wire,scarf=outfit.scarf||accent;
  const right=sa>.01?1:-1,front=ca<-.01,profile=Math.abs(ca);
  const [cap,back,guard,trim]=item.rig;
  const bulk=item.cut==='armure'||item.cut==='machine'?1.16:item.cut==='mascotte'?.87:1;
  const all=layer==='all';
  const face=front?1:-1;
  const head=px(1.6*stride,lean+1,neck-22);
  const beacon=signal||gem;
  c.save();
  c.translate(walkPin[0],0);
  c.lineCap=c.lineJoin='round';
  const alloy=c.createLinearGradient(-22,76,21,111);
  const polish=[.19,.25,.13,.36,.07,.29][item.finish];
  for(const [k,v] of [[0,rim],[polish,bright],[polish+.07,rim],[.54,mid],[.82,shade],[1,wire]])alloy.addColorStop(k,v);
  const trace=(points)=>{
    c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  };
  const path=(col,w,...points)=>{
    trace(points);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  };
  const fill=(col,...points)=>{
    trace(points);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=2.7;c.stroke();
  };
  function oval([x,y],rx,ry,col,edge=2.3){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();
    if(edge){c.lineWidth=edge;c.strokeStyle=ink;c.stroke();}
  }
  function star([x,y],r,col){
    fill(col,[x,y-r],[x+r*.82,y],[x,y+r],[x-r*.82,y]);
  }
  function leg({side,hip,knee,foot}){
    const [x,y]=foot;
    const tip=[x+sa*8,y-ca*3-3.5];
    const heel=[x-sa*3,y+ca-5.5];
    path(ink,19,hip,knee,heel);path(fold,13,hip,knee,heel);
    path(alloy,12,knee,heel);
    path(hem,3,[knee[0]-1,knee[1]+6],[heel[0]-2,heel[1]-5]);
    oval(knee,8.5,7.5,guard%2?alloy:cloth);
    if(trim%2)path(wire,2,[knee[0]-4,knee[1]],[knee[0]+4,knee[1]]);
    else oval(knee,3,3,gem,1.4);
    path(ink,14,heel,tip);
    path(shade,9,[heel[0],heel[1]-1],[tip[0],tip[1]-1]);
    path(rim,3,[heel[0],heel[1]-3],[tip[0],tip[1]-3]);
    oval([x+side*2,y-5],2.7,1.5,light,0);
  }
  function mantle(){
    const fall=back%3,wind=walking?7+Math.sin((row-1)*Math.PI/4)*4:0;
    const w=17+4*(trim%3),end=hips+11+5*fall;
    const hemPt=(side,y=end)=>px(side*w+stride*3,-15-wind,y);
    fill(fold,px(-14,-4,neck+1),px(14,-4,neck+1),
      hemPt(1),hemPt(.3,end-4),hemPt(0),hemPt(-.34,end+5),hemPt(-1));
    for(const d of [-1,1]){
      const root=px(d*8,-7,neck+10),tail=hemPt(d*.72,end-3);
      path(cloth,7,root,tail);path(hem,2.4,root,tail);
    }
    const a=px(0,-7,neck),b=px(-11,-18-wind,neck+6),p=px(-8,-30-wind,neck+16+stride*4);
    path(ink,11,a,b,p);path(scarf,7,a,b,p);path(hem,1.5,a,b,p);
  }
  function torso(){
    const r=(16+profile*7)*bulk,h=neck+7;
    const [x,y]=px(0,lean,h),[u,v]=px(0,0,hips);
    fill(cloth,[x-r+2,y-11],[x+r-2,y-11],[x+r,y+11],[u+15,v+7],[u-15,v+7],[x-r,y+11]);
    fill(alloy,[x-r+2,y-9],[x+2,y-4],[x+r-2,y-9],[x+r-5,y+7],[u,v-4],[x-r+5,y+7]);
    path(ink,9,[u-14,v+2],[u+14,v+2]);path(hem,4,[u-14,v+1],[u+14,v+1]);
    const cx=x+face*sa*9;
    if(front){
      star([cx,y+6],10,fold);
      if(guard%2)star([cx,y+6],6,gem);
      else oval([cx,y+6],4,4,wire,1.5);
    }else{
      // The backpack is the readable insignia when walking away.
      const k=back%4;
      fill(shade,[cx-11,y-4],[cx+10,y-4],[cx+11,y+17],[cx,y+22],[cx-11,y+17]);
      for(let j=0;j<=k;j++){
        const d=cyclic(j,k+1);
        path(wire,3,[cx+d,y+3],[cx+d,y+15-Math.abs(d)*.5]);
      }
      star([cx,y-1],5,light);
    }
    const [sx,sy]=px(0,lean,neck-1);
    path(ink,13,[sx-15,sy],[sx,sy+4],[sx+15,sy]);
    path(scarf,9,[sx-15,sy],[sx,sy+4],[sx+15,sy]);
    path(hem,2.5,[sx-13,sy+2],[sx,sy+6],[sx+13,sy+2]);
  }
  function cyclic(i,n){return (i-(n-1)/2)*5;}
  function lantern([x,y],side){
    const type=(back+cap)%6;
    const hx=x-stride*3,hy=y+18;
    path(ink,4,[hx-7,hy-8],[x,y-2],[hx+7,hy-8]);
    path(rim,2,[hx-7,hy-8],[x,y-2],[hx+7,hy-8]);
    if(type===0)star([hx,hy],14,alloy);
    if(type===1)oval([hx,hy],11,12,alloy);
    if(type===2)fill(alloy,[hx-11,hy-7],[hx+11,hy-7],[hx+7,hy+11],[hx-7,hy+11]);
    if(type===3){
      oval([hx,hy],10,10,alloy);
      for(const i of [-1,1])path(ink,4,[hx+i*7,hy-6],[hx+i*12,hy-10]);
    }
    if(type===4){
      fill(alloy,[hx-12,hy],[hx-8,hy-11],[hx+8,hy-11],[hx+12,hy],[hx,hy+13]);
      path(hem,2,[hx-8,hy+1],[hx+8,hy+1]);
    }
    if(type===5){
      for(const i of [-1,1])fill(alloy,[hx,hy-8],[hx+i*10,hy-11],[hx+i*11,hy+5],[hx,hy+9]);
      star([hx,hy+10],4,hem);
    }
    if(signal==='#ffb555')fill(beacon,[hx-6,hy-6],[hx+6,hy-6],[hx+6,hy+6],[hx-6,hy+6]);
    else if(signal||trim%2)star([hx,hy],9,beacon);
    else oval([hx,hy],7,7.8,beacon);
    oval([hx-2,hy-1],2.7,4,'#ffffed',0);
    path(ink,4,[hx-6,hy-10],[hx+6,hy-10]);
    path(wire,2,[hx-4,hy-10],[hx+4,hy-10]);
    if(item.guest)oval([hx+side*7,hy+8],3,3,hem,1.3);
  }
  function arm(side){
    const high=show||wave;
    const lampHand=guard%2?1:-1;
    const pose=high&&lampHand===side;
    const center=px(side*20*bulk,lean*.66,neck+9);
    const elbow=px(side*(pose?33:27)*bulk,shove?22:-6-stride*side*6,neck+(pose?11:25));
    const hand=px(side*(pose?42:27),shove?45:pose?23:9-stride*side*15,
      neck+(shove?10:pose?wave?-20:-2:35-Math.abs(stride)*2));
    path(ink,18,center,elbow,hand);path(fold,13,center,elbow,hand);
    path(cloth,10,center,elbow);path(alloy,12,elbow,hand);
    path(wire,2.4,elbow,hand);
    const [x,y]=center;
    if(guard%3===0)oval(center,11,10,alloy);
    else fill(alloy,[x-9,y+8],[x-11,y-6],[x+side*3,y-11-(guard%2)*4],[x+11,y-6],[x+9,y+8]);
    if(trim%3===1)path(hem,3,[x-5,y],[x+5,y]);
    else oval(center,4.6,4.6,bright);
    oval(elbow,6.6,6.6,shade);oval(elbow,3.8,3.8,gem,0);
    if(!shove&&side===lampHand)lantern(hand,side);
    oval(hand,8.5,8,cloth);
    path(wire,2.2,[hand[0]-4,hand[1]-2],[hand[0]+4,hand[1]-2]);
  }

  if(all||layer==='stride'){
    if(front)mantle();
    for(const limb of legs)leg(limb);
    arm(-right);
    torso();
    if(!front){
      // A folded coat leaves the navigation badge and the boots visible.
      const [x,y]=px(0,-10,hips-5);
      fill(fold,[x-14,y],[x+14,y],[x+19,y+18],[x,y+11],[x-19,y+18]);
      path(hem,3,[x-15,y+13],[x,y+7],[x+15,y+13]);
    }
  }
  if(all||layer==='helm'){
    c.save();c.translate(...head);c.rotate((walking?stride*.057:wave?-.12:show?.085:0)*ca);
    const size=item.cut==='mascotte'?1.26:1.16;
    c.scale(size,size);
    paintRacingHelmet(c,item,direction,outfit.skin);
    c.restore();
  }
  if(all||layer==='hand')arm(right);
  c.restore();
}

export function walkerSheet(page,item,layer='all',scale=1,skin=null){
  const [w,h]=walkCell;
  page.width=w*8*scale;page.height=h*walkRows*scale;
  const c=page.getContext('2d');
  c.scale(scale,scale);
  for(let row=0;row<walkRows;row++)for(let d=0;d<8;d++){
    c.save();c.translate(w*d,h*row);
    paintWalker(c,item,d,row,layer,{skin});
    c.restore();
  }
  return page;
}

// Cached at full source density for the 20–82 pixel city views. No city
// badge or pennant is baked in, so swapping a reward updates immediately.
const frames=new Map();
export function walkSprite(c,outfit,pose={}){
  const item=outfit.walker;
  const {direction=4,row=0,signal=null}=pose;
  const doc=c.canvas?.ownerDocument;
  if(!doc?.createElement||typeof Path2D==='undefined')return false;
  const key=[item.id,direction,row,signal,outfit.skin?.id,outfit.scarf,outfit.stitch,outfit.coat,outfit.shade].join('|');
  let sheet=frames.get(key);
  if(!sheet){
    sheet=doc.createElement('canvas');
    [sheet.width,sheet.height]=walkCell;
    paintWalker(sheet.getContext('2d'),item,direction,row,'all',outfit,signal);
    if(frames.size>=48)frames.delete(frames.keys().next().value);
    frames.set(key,sheet);
  }
  c.save();
  c.translate(0,25);c.scale(.41,.41);
  c.imageSmoothingEnabled=true;
  c.drawImage(sheet,-walkPin[0],-walkPin[1]);
  c.restore();
  return true;
}

// In free exploration the stride follows actual distance, including path
// guidance, wall slides and changes of speed. A blocked input cannot walk.
export function cityWalkPose(prior,before,after,travel,still){
  const dx=after.x-before.x,dy=after.y-before.y;
  const walking=travel>.001&&dx*dx+dy*dy>.000001;
  const direction=walking?(Math.round(Math.atan2(dx,-dy)*4/Math.PI)+8)%8:prior?.direction??4;
  const phase=walking&&!still?((prior?.phase||0)+travel)%56:0;
  return {direction,phase,row:walking&&!still?1+Math.floor(phase/7):0};
}
