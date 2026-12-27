import { createFixedStepClock } from './fixedStepClock.js';
import { drawExtinctionWorld } from './extinctionWorld.js';
import { extinctionFootprint } from './extinctionAssaultHud.js';
import { ExtinctionPractice } from './extinctionPractice.js';
import { projectExtinctionPoint } from './extinctionArena.js';
import { getExtinctionEnemyFrame } from './extinctionEnemies.js';

const keyMap={arrowleft:'left',a:'left',q:'left',arrowright:'right',d:'right',
  arrowup:'up',z:'up',w:'up',arrowdown:'down',s:'down',' ':'jump',f:'fire'};

// The inset uses the very same polygons drawn on the floor. Keep the final
// outline after the projectile has resolved so the player can review a miss.
export function paintThreatPlan(ctx,game){
  const {state,strike,positions,impactIndex}=game;
  const x=v=>150+v*30,y=v=>169-v*30;
  ctx.save();
  ctx.fillStyle='#061320';ctx.fillRect(0,0,300,224);
  ctx.strokeStyle='#224050';ctx.lineWidth=1;
  for(let i=-5;i<=5;i++){
    ctx.beginPath();ctx.moveTo(x(i),0);ctx.lineTo(x(i),224);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,y(i));ctx.lineTo(300,y(i));ctx.stroke();
  }
  ctx.strokeStyle='#badedd';ctx.lineWidth=2;ctx.setLineDash([6,8]);
  ctx.beginPath();ctx.moveTo(150,0);ctx.lineTo(150,224);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#ff635944';ctx.strokeStyle='#ff976e';ctx.lineWidth=1.5;
  ctx.beginPath();
  for(const path of extinctionFootprint(strike)){
    ctx.moveTo(x(path[0].wx),y(path[0].wy));
    for(const p of path.slice(1))ctx.lineTo(x(p.wx),y(p.wy));
    ctx.closePath();
  }
  ctx.fill();
  if(strike.zones?.[0]?.inner){
    // Avoid radial seams from the 40 tessellated faces of a hollow disc.
    const {x:cx,y:cy,inner,r}=strike.zones[0];
    for(const radius of [inner,r]){
      ctx.beginPath();ctx.arc(x(cx),y(cy),30*radius,0,Math.PI*2);ctx.stroke();
    }
  }else ctx.stroke();
  ctx.strokeStyle='#69fce4';ctx.lineWidth=4;
  ctx.beginPath();
  for(const [a,b] of positions)ctx.lineTo(x(a),y(b));
  ctx.stroke();
  const circle=(a,b,r,color)=>{
    ctx.beginPath();ctx.arc(x(a),y(b),r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
    ctx.strokeStyle='#021325';ctx.lineWidth=3;ctx.stroke();
  };
  if(impactIndex!=null)circle(...positions[impactIndex],10,game.result==='hit'?'#ff8b66':'#ffd593');
  circle(state.px,state.py,8+state.jumpHeight*4,'#e8fffe');
  ctx.restore();
}

function paintScene(ctx,game,lang,home){
  const {state,status}=game;
  const {width:w,height:h}=ctx.canvas;
  drawExtinctionWorld(ctx,state,null,null,null,lang,null,null,home);
  const target=state.enemies[0];
  const pose=projectExtinctionPoint(target,state);
  const frame=getExtinctionEnemyFrame(pose,target,w,h,state.jumpHeight);
  const aimed=game.aligned,armed=status==='counter'||game.result==='clear';
  const color=armed?(aimed?'#6cffe2':'#ffd080'):'#d9e7f2';
  const x=w/2,y=frame?frame.y+28*frame.scale:h/2;
  ctx.save();
  ctx.translate(x,y);
  for(const [tint,size] of [['#061125',6],[color,2]]){
    ctx.strokeStyle=tint;ctx.lineWidth=size;ctx.lineCap='round';
    ctx.beginPath();
    for(let i=0;i<4;i++){
      ctx.moveTo(14,0);ctx.lineTo(23,0);
      ctx.arc(0,0,14,0,.47);ctx.rotate(Math.PI*.5);
    }
    ctx.stroke();
  }
  if(armed&&!aimed){
    const sign=state.px>0?-1:1;
    ctx.fillStyle=color;
    ctx.beginPath();ctx.moveTo(sign*47,0);ctx.lineTo(sign*32,-9);ctx.lineTo(sign*32,9);
    ctx.closePath();ctx.fill();
  }
  ctx.restore();
}

export function startPractice({root,viewport,map,home,target,lang,level,notify}){
  const game=new ExtinctionPractice(target,level),clock=createFixedStepClock();
  const ctx=viewport.getContext('2d'),plan=map.getContext('2d');
  const held=new Map();
  const edge={};
  let raf=0,stopped=false,previous=null;
  function refresh(){if(!stopped&&!raf)raf=requestAnimationFrame(frame);}
  function clear(){held.clear();edge.jump=edge.fire=false;clock.reset();}
  function pause(){clear();game.pause();refresh();}
  function reset(){clear();game.reset();previous=null;refresh();}
  function toggle(){
    if(game.status==='result'){reset();return;}
    if(game.active&&!game.paused){pause();return;}
    game.start();clock.reset();refresh();
  }
  function frame(t){
    raf=0;
    if(stopped)return;
    const steps=clock.advance(t,{paused:game.paused||!game.active,speed:level==='standard'?.72:1});
    for(let i=0;i<steps&&game.active;i++){
      const input={...edge};
      for(const key of held.values())input[key]=true;
      game.step(input);
      edge.jump=edge.fire=false;
      if(game.status==='result')clear();
    }
    if(steps||game.paused||!previous||!game.active){
      paintScene(ctx,game,lang,home);
      paintThreatPlan(plan,game);
    }
    const snapshot=game.snapshot();
    if(!previous||snapshot.phase!==previous.phase||snapshot.paused!==previous.paused||
        snapshot.aligned!==previous.aligned||snapshot.danger!==previous.danger||
        snapshot.misses!==previous.misses||Math.abs(snapshot.remaining-previous.remaining)>=3){
      notify(snapshot);previous=snapshot;
    }
    if(game.active&&!game.paused)refresh();
  }
  function press(id,key){
    if(game.paused||game.status==='result')return;
    if(game.status==='ready')toggle();
    if(key==='jump'||key==='fire')edge[key]=true;
    else held.set(id,key);
  }
  function release(id){held.delete(id);}
  function keydown(event){
    if(event.altKey||event.metaKey||event.ctrlKey||event.target.closest('input,select,textarea,[contenteditable]'))return;
    const key=event.key.toLowerCase();
    if(key===' '&&event.target.closest('button'))return;
    if(key==='r'){if(!event.repeat)reset();}
    else if(key==='p'){if(!event.repeat)toggle();}
    else if(Object.hasOwn(keyMap,key)){
      if(!event.repeat)press(event.code||key,keyMap[key]);
    }else return;
    event.preventDefault();event.stopPropagation();
  }
  const keyup=e=>release(e.code||e.key.toLowerCase());
  const hidden=()=>{if(document.hidden)pause();};
  root.addEventListener('keydown',keydown);
  window.addEventListener('keyup',keyup,true);
  document.addEventListener('visibilitychange',hidden);
  window.addEventListener('blur',pause);
  refresh();
  return {press,release,reset,pause,toggle,
    dispose(){
      stopped=true;cancelAnimationFrame(raf);clear();
      root.removeEventListener('keydown',keydown);
      window.removeEventListener('keyup',keyup,true);
      window.removeEventListener('blur',pause);
      document.removeEventListener('visibilitychange',hidden);
    }};
}
