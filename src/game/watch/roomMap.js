import { roomWalkable } from './roomPlans.js';

// Both the pocket chart and the export use a 12 x 12 drawing. The
// half-cell border is reserved for the compass and never accepts input.
export function roomPick(x,y){
  const u=Math.floor(x*12-.5),v=Math.floor(y*12-.5);
  return u>=0&&v>=0&&u<11&&v<11?u+v*11:null;
}

const point=tile=>[tile%11+1,Math.floor(tile/11)+1];
function line(ctx,points,color,w){
  ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.stroke();
}
function polygon(ctx,points,color){
  ctx.fillStyle=color;ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.closePath();ctx.fill();
}
function circle(ctx,x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
}

function relief(c,x,y,cell){
  c.fillStyle=cell==='~'?'#224c65':cell==='+'?'#587686':roomWalkable(cell)?'#335064':'#122636';
  c.fillRect(x-.484,y-.484,.968,.968);
  if(cell==='~'){
    for(const d of [-.169,.126]){
      const points=[-.358,-.179,0,.179,.358].map((h,i)=>[x+h,y+d+(i%2?.054:-.054)]);
      line(c,points,'#80ccea',.053);
    }
  }else if(cell==='+'){
    for(const d of [-.193,0,.193])line(c,[[x-.31,y+d],[x+.31,y+d]],'#87adbe',.043);
  }else if(cell==='o'){
    circle(c,x,y,.285,'#806945');circle(c,x,y,.183,'#b19b7c');
  }else if(cell==='p'){
    polygon(c,[[x-.29,y+.15],[x-.144,y-.248],[x+.297,y-.284],[x+.234,y+.218],[x,y+.291]],'#74bd98');
    line(c,[[x-.27,y+.267],[x+.166,y-.133]],'#1b4e43',.044);
  }else if(cell==='c'||cell==='k'){
    c.fillStyle='#715643';c.fillRect(x-.315,y-.321,.63,.639);
    for(const d of [-.201,0,.201])line(c,[[x-.236,y+d],[x+.236,y+d]],'#d79d61',.044);
  }
}

function operator(c){
  c.fillStyle='#244055';c.fillRect(3.622,3.588,4.76,2.822);
  c.fillStyle='#b69250';c.fillRect(3.679,5.683,4.642,.532);
  for(const [j,x] of [4.507,6,7.493].entries()){
    circle(c,x,4.762,.581,'#ab8654');
    circle(c,x,4.762,.502,'#0a1a29');
    const a=j*.893-.744;
    line(c,[[x,4.762],[x+Math.sin(a)*.341,4.762-Math.cos(a)*.341]],'#65e6d3',.092);
    circle(c,x,4.762,.092,'#fff0c1');
    for(let i=0;i<=j;i++){
      c.fillStyle='#153144';c.fillRect(x-.051+(i-j*.5)*.178,5.764,.102,.362);
    }
  }
}

export function paintRoomMap(c,room,visit,small=false){
  const {width:w,height:h}=c.canvas;
  const {state,yaw=0}=visit;
  c.save();c.scale(w/12,h/12);
  c.fillStyle='#071727';c.fillRect(0,0,12,12);
  c.lineCap='round';c.lineJoin='round';
  for(let n=0;n<room.map.length;n++)relief(c,...point(n),room.map[n]);
  operator(c);
  const marker=visit.marker??-1;
  const path=visit.queue||visit.route||'';
  if(path){
    let t=state.at;
    const points=[point(t)];
    for(const key of path){
      t=room.steps[t*4+'URDL'.indexOf(key)];
      if(t<0)break;
      points.push(point(t));
    }
    line(c,points,'#122333',small?.317:.245);
    line(c,points,'#ffdb85',small?.161:.101);
  }
  const stops=visit.pieces?.board.stops||room.stops;
  if(visit.pieces)for(const {tile,at} of visit.pieces.panels){
    const [x,y]=point(tile),[u,v]=point(at);
    const a=x+(u-x)*.601,b=y+(v-y)*.601;
    line(c,[[x,y],[a,b]],'#ffda89',.127);
    circle(c,a,b,.141,'#071929');circle(c,a,b,.098,'#fff3c9');
  }
  for(const [i,tile] of [...stops,room.start].entries()){
    const last=i===stops.length;
    const [x,y]=point(tile),done=last?state.finish:state.lit&(1<<i);
    const color=done?'#65f2cf':last?'#a6d7fd':'#ffd584';
    const r=small?.477:.435;
    if(tile===marker)circle(c,x,y,.582,'#fff5d5');
    circle(c,x,y,r,color);
    if(last)polygon(c,[[x,y-.297],[x+.233,y],[x,y+.297],[x-.233,y]],'#0b1c2b');
    else if(done)line(c,[[x-.24,y],[x-.067,y+.156],[x+.224,y-.172]],'#132b35',.12);
    else if(small){
      for(let j=0;j<=i;j++){
        c.fillStyle='#132133';
        c.fillRect(x-.056+(j-i*.5)*.201,y-.213,.112,.426);
      }
    }else{
      c.font='800 .632px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillStyle='#0c2436';c.fillText(String(i+1),x,y);
    }
  }
  if(marker>=0&&roomWalkable(room.map[marker])){
    const [x,y]=point(marker);
    circle(c,x,y,.193,'#feeba6');
  }
  if(!small){
    line(c,[[.651,.243],[5.611,.243]],'#436175',.024);
    line(c,[[6.389,.243],[11.349,.243]],'#436175',.024);
    polygon(c,[[5.805,.344],[6,.073],[6.195,.344],[6,.274]],'#ffe0a2');
  }
  c.translate(...point(state.at));c.rotate(yaw);
  const arrow=(r,col)=>polygon(c,[[0,-r],[r*.7,r*.73],[0,r*.454],[-r*.7,r*.73]],col);
  arrow(small?.684:.554,'#04182a');
  arrow(small?.532:.416,'#fffef1');
  c.restore();
}
