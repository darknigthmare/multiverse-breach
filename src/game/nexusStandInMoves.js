// Eight poses of the original Nexus crews. Each column gives the torso's
// horizontal and vertical travel, tool extension and hand height respectively.
// Frames 0..2 prepare, 3..4 strike, 5..7 dissipate. Feet stay on the ground.
const movements = {
  signal:   [[0,0,1,2],[-1,1,0,-1],[-2,1,-1,-5],[2,0,5,-4],[3,-1,7,-4],[1,0,6,-3],[0,1,4,0],[0,0,1,1]],
  fan:      [[0,0,0,2],[-1,-1,1,-2],[-1,-3,2,-6],[0,-4,5,-7],[2,-3,7,-4],[1,-2,6,-1],[0,-1,4,1],[0,0,2,2]],
  pistons:  [[0,1,0,3],[-1,2,-1,0],[-3,3,-2,-2],[1,2,5,-1],[4,1,8,2],[3,1,6,3],[2,2,3,4],[0,1,1,4]],
  arc:      [[0,0,1,0],[-1,1,0,-4],[-2,1,0,-7],[2,0,5,-5],[4,0,8,-1],[3,1,6,3],[1,2,3,5],[0,1,1,2]],
  tandem:   [[0,0,0,2],[-2,0,1,4],[-3,2,2,6],[1,1,6,3],[3,0,7,-3],[1,-1,5,-5],[-1,0,3,-3],[0,0,1,0]],
  moons:    [[0,0,0,1],[0,-2,-1,-2],[-1,-3,-1,-5],[0,-4,3,-6],[1,-3,6,-2],[2,-2,5,0],[1,-1,3,2],[0,0,1,3]],
  streamer: [[-1,0,0,2],[-2,1,-1,4],[-2,2,0,5],[2,0,6,1],[4,-1,8,-4],[2,-1,6,-5],[1,0,4,-3],[0,0,2,0]],
  shell:    [[0,0,1,1],[-1,2,0,2],[-1,3,0,3],[1,2,3,0],[2,1,5,-2],[1,1,4,-2],[0,1,2,-1],[0,0,1,0]],
  stacks:   [[0,1,1,2],[-1,2,0,3],[-2,3,-1,2],[2,1,4,-1],[4,-1,7,-4],[3,0,6,-3],[1,1,4,-1],[0,1,1,1]],
  pincer:   [[0,0,0,0],[-1,1,-1,-2],[-2,2,-2,-3],[1,1,4,-2],[4,0,8,-1],[3,1,7,0],[2,2,4,1],[0,0,1,1]],
  vent:     [[0,0,1,1],[-1,1,0,2],[0,2,-1,1],[2,0,4,-2],[0,-1,5,-3],[-2,0,4,-2],[-1,1,3,-1],[0,0,2,0]],
  coil:     [[0,0,0,1],[-1,-1,1,-1],[-1,-2,2,-4],[2,-1,5,-3],[1,-2,7,-2],[-1,0,5,-1],[0,1,3,0],[0,0,1,1]],
  pack:     [[0,0,0,2],[-1,0,0,-2],[-2,-1,1,-7],[1,0,5,-5],[3,2,7,2],[3,3,5,4],[1,2,3,3],[0,0,2,2]],
  radar:    [[-1,0,0,2],[-1,-2,1,1],[0,-3,2,-4],[1,-4,3,-6],[2,-3,5,-2],[1,-2,5,1],[0,-1,3,3],[-1,0,1,3]],
  sail:     [[0,0,0,1],[-2,1,0,3],[-3,2,1,5],[0,-2,4,-1],[3,-4,7,-5],[4,-3,6,-3],[2,-1,4,-1],[0,0,2,1]],
  magnets:  [[0,0,1,2],[0,1,3,1],[1,2,6,0],[2,0,8,-2],[-2,-2,3,-4],[-3,-1,1,-3],[-1,0,0,-1],[0,0,0,1]],
  briar:    [[0,0,1,0],[-1,1,0,1],[-1,2,1,3],[2,3,4,4],[3,2,5,4],[2,1,4,3],[1,0,2,2],[0,0,1,1]],
  arch:     [[0,0,1,1],[0,-1,0,-2],[-1,-3,1,-6],[-1,-4,3,-8],[1,-4,6,-6],[2,-3,6,-2],[1,-2,3,1],[0,0,1,2]],
  feathers: [[0,0,1,1],[-1,1,2,2],[-1,-1,1,0],[0,-4,3,-5],[2,-3,6,-3],[2,-2,7,-1],[1,-1,4,1],[0,0,2,2]]
};

// A live cast can be longer than a gallery loop. Sample the engine's own
// progress so hit stop, non-midpoint impacts and final freeze stay in sync.
export function specialFrame(actor, ticks) {
  let progress=actor.presentationProgress,hit=actor.presentationImpactProgress;
  const action=actor.action || actor.sourceTacticsActionWave16;
  if (!Number.isFinite(progress) && action?.duration>0 && Number.isFinite(action.elapsed)) {
    progress=action.elapsed/action.duration;
    hit=action.hitAt/action.duration;
  }
  // Standard turn-based casts use the 35-tick timer in EngineTactics.
  if (!Number.isFinite(progress) && Number.isFinite(actor.gridX) && Number.isFinite(actor.gridY) &&
    actor.stateTimer>0 && actor.stateTimer<=35) progress=1-actor.stateTimer/35;
  if (!Number.isFinite(progress)) return Math.floor(ticks/4)%8;
  const impact=Number.isFinite(hit) ? Math.max(.01,Math.min(.99,hit)) : .5;
  return progress<impact ? Math.floor(4*Math.max(0,progress)/impact)
    : Math.min(7,4+Math.floor(4*(progress-impact)/(1-impact)));
}

export function fieldMove(gear,phase) {
  const [lean,lift,extension,pitch]=movements[gear][phase];
  return {lean,lift,extension,pitch};
}

// Pixel arcs share the same integer grid as armour and tools. These short
// local cues stay attached to the hand. They never spawn an attack collider.
export function drawFieldMove({tile},gear,x,y,hx,hy,f) {
  const line=(c,x1,y1,x2,y2,w=1)=>{
    const dx=x2-x1,dy=y2-y1,n=Math.max(1,Math.abs(dx),Math.abs(dy));
    for(let i=0;i<=n;i++)tile(c,x1+Math.round(i*dx/n),y1+Math.round(i*dy/n),w,w);
  };
  const arc=(c,cx,cy,r,from=0,to=8,w=1)=>{
    let px,py;
    for(let i=from*4;i<=to*4;i++){
      const X=cx+Math.round(r*Math.cos(i*Math.PI/16)),Y=cy+Math.round(r*Math.sin(i*Math.PI/16));
      if(i>from*4)line(c,px,py,X,Y,w);
      px=X;py=Y;
    }
  };
  const spark=(cx,cy,r=1)=>{
    tile('a',cx-r,cy,r*2+1);tile('a',cx,cy-r,1,r*2+1);tile('w',cx,cy);
  };
  const gem=(cx,cy,r)=>{
    for(let i=-r;i<=r;i++){
      const w=r-Math.abs(i);
      tile(i<0?'a':'b',cx-w,cy+i,w*2+1);
    }
    tile('w',cx,cy-r+1,1,r);
  };
  const peak=[1,2,3,6,8,6,4,2][f];
  const tip=hx+3;
  const sides=[-1,1];
  switch(gear){
    case 'signal':
      spark(tip,hy,2);
      for(let i=0;i<3;i++){
        const r=(f*3+i*5)%16+2;
        arc(i===1?'w':'a',tip,hy,r,-1,1,i===0?2:1);
      }
      break;
    case 'fan':
      for(let i=-2;i<=2;i++){
        const dx=tip+peak*2-Math.abs(i)*2,dy=hy+i*peak;
        line('b',tip,hy,dx,dy);
        gem(dx,dy,Math.max(1,Math.ceil(peak/3)));
      }
      break;
    case 'pistons':
      for(const s of sides){
        tile('k',hx,hy+s*3-2,peak+6,5);
        tile('s',hx,hy+s*3-1,peak+4,3);
        tile('n',hx+1,hy+s*3,peak+3,2);
        tile('a',hx+peak+3,hy+s*3-1,2,3);
      }
      tile('k',hx+peak+5,hy-7,4,15);
      tile('p',hx+peak+6,hy-6,2,13);
      if(f>=3 && f<=5)for(const s of sides)line('w',hx+peak+10,hy+3*s,hx+peak+13,hy+8*s,2);
      break;
    case 'arc': {
      const by=Math.min(-17,hy);
      arc('b',hx-1,by,12,f-5,f-1,3);
      arc('a',hx-1,by,14,f-5,f-1,2);
      arc('w',hx-1,by,15,f-3,f-1);
      break;
    }
    case 'tandem':
      for(const s of sides){
        const by=hy+s*(4-f);
        line('b',tip,by+peak*s,tip+13,by-peak*s,3);
        line('a',tip+2,by+(peak-1)*s,tip+14,by-peak*s);
        spark(tip+14,by-peak*s);
      }
      break;
    case 'moons':
      arc('b',tip+4,hy,3+peak);
      for(let i=0;i<4;i++){
        const t=(i*2+f)*Math.PI/4;
        gem(tip+4+Math.round((3+peak)*Math.cos(t)),hy+Math.round((3+peak)*Math.sin(t)),2);
      }
      spark(tip+4,hy,Math.ceil(peak/2));
      break;
    case 'streamer':
      for(let i=0;i<18;i++){
        const h=hy+Math.round(peak*Math.sin((i-f*2)*.34));
        tile('b',tip+i,h-2,1,6);
        tile('a',tip+i,h-2,1,3);
        tile('w',tip+i,h-2);
      }
      break;
    case 'shell':
      for(let i=0;i<3;i++){
        const r=Math.ceil(peak*(i+2)/4);
        const dx=tip+1+(3*f+8*i)%13,dy=hy-i*4;
        arc('a',dx,dy,r);arc('w',dx,dy,r,4,5);
      }
      break;
    case 'stacks':
      for(const s of sides){
        const bx=x+9*s;
        for(let i=0;i<peak+3;i++){
          const w=i<4?2:1;
          tile(i<4?'w':'a',bx-w+((i+f)%3)-1,y-9-i,w*2);
        }
        line('a',tip,hy+2*s,tip+peak,hy+4*s,2);
        line('w',tip+peak,hy+4*s,tip+peak+3,hy+s);
      }
      break;
    case 'pincer':
      for(const s of sides){
        const gap=(9-peak)*s;
        line('b',tip-2,hy+s*3,tip+4,hy+gap,3);
        line('a',tip+4,hy+gap,tip+8,hy+gap,2);
        tile('w',tip+9,hy+gap);
      }
      if(f===4)spark(tip+10,hy,4);
      break;
    case 'vent':
      for(let i=0;i<peak+5;i++){
        const r=Math.max(1,Math.round((peak+5-i)*.37)),by=hy+Math.round(Math.sin(i+f)*i*.25);
        tile('b',tip+i,by-r,1,2*r+1);
        tile('a',tip+i,by-r+1,1,2*r-1);
        if(i<peak)tile('w',tip+i,by,1,2);
      }
      break;
    case 'coil':
      for(const s of sides){
        const offset=s*(2+(f%3));
        line('b',tip-2,hy,tip+2,hy+offset,2);
        line('a',tip+2,hy+offset,tip+4,hy-2*s);
        line('w',tip+4,hy-2*s,tip+6+peak,hy+offset);
        spark(tip+6+peak,hy+offset);
      }
      break;
    case 'pack': {
      const by=hy+peak;
      line('s',tip,hy,tip+6,hy);
      tile('k',tip+5,hy,3,peak+2);
      tile('a',tip+6,hy,1,peak+1);
      arc('a',tip+9,by,3,0,4,2);
      tile('w',tip+12,by-1,1,3);
      break;
    }
    case 'radar':
      for(let i=0;i<3;i++)arc(i===2?'a':'b',tip+7,hy,3+i*3);
      for(const s of sides){
        tile('s',tip+7+s*9,hy-1,1,3);
        tile('s',tip+6,hy+s*9,3);
      }
      line('w',tip+7,hy,tip+7+Math.round(9*Math.cos(f*Math.PI/4)),hy+Math.round(9*Math.sin(f*Math.PI/4)));
      break;
    case 'sail':
      for(let i=0;i<3;i++){
        const r=3+Math.round(peak*.5),dy=hy-6+i*5,dx=tip+4+(f+i*3)%8;
        arc(i===1?'w':'a',dx,dy,r,-2,1);
        tile('b',dx-4,dy-r,5);
      }
      break;
    case 'magnets':
      for(const s of sides){
        const dx=tip+1+(f<=3?f*3:15-f*2);
        arc('b',tip,hy+4*s,5+Math.round(peak/2),-1,1);
        gem(dx+3,hy+5*s,2);
        gem(dx+6,hy-2*s,1);
      }
      break;
    case 'briar':
      for(let i=0;i<3;i++){
        const bx=tip+4*i,by=hy+3-peak-i;
        line('b',bx,hy+3,bx+2,by,2);
        line('a',bx+1,hy+1,bx+2,by);
        tile('a',bx,by+2,2);
        tile('w',bx+2,by-1);
      }
      break;
    case 'arch':
      arc('a',tip+6,hy,peak+1,0,8,2);
      for(let i=0;i<8;i++){
        const t=(i+f/2)*Math.PI/4;
        const px=tip+6+Math.round((peak+4)*Math.cos(t)),py=hy+Math.round((peak+4)*Math.sin(t));
        spark(px,py);
      }
      break;
    case 'feathers':
      for(let i=-1;i<=1;i++){
        const dx=tip+peak+i*3,dy=hy+i*6;
        line('b',dx-3,dy+1,dx+5,dy-3,3);
        line('a',dx-2,dy,dx+6,dy-4,2);
        line('w',dx,dy,dx+7,dy-4);
      }
      break;
  }
}
