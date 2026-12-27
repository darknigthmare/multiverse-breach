// Off-centre articulated plates surround the same aiming point as the distant
// silhouettes and the combat resolver. Coordinates are in the 32 × 76 frame.
export const constructCell={width:192,height:336,scale:4,x:96,y:16,core:[96,128]};
export const constructLayers=['wake','frame','armour','signal'];
export const constructPhases=['patrol','windup','fire','recover','fracture'];
export const constructTypes={
  Traqueur:'pursuer', Sniper:'sight', Briseur:'hammer', Essaim:'hive',
  'Drone Protecteur':'drone', 'Champion de Trame':'champion'
};

const clamp=n=>Math.min(1,Math.max(0,n));
const tau=2*Math.PI;
const ink='#070f22',carbon='#131c35',iron='#34405b',steel='#8a9eb2',pearl='#fff6df',white='#efffff';
const complement='#f3af64';

// Read the exact locked attack. There is no charge when a shooter is
// interrupted, waiting for line of sight or standing next to the attacker.
export function constructPose(enemy,tick,assault,still=false){
  const turn=Number.isFinite(tick)?tick:0;
  let phase=enemy.maxHp>0&&enemy.hp/enemy.maxHp<=.3?'fracture':'patrol';
  let pose=still?0:Math.floor(turn/6)%8;
  const live=assault?.pending,last=assault?.after;
  const matches=shot=>enemy.id!=null&&shot?.source===enemy.id&&Number.isFinite(shot.impact);
  if(matches(live)&&live.started<=turn&&turn<live.impact){
    phase='windup';
    pose=still?7:Math.floor(8*(turn-live.started)/(live.impact-live.started));
  }else if(matches(last)&&turn>=last.impact&&turn<last.impact+22){
    const t=turn-last.impact;
    phase=t<8?'fire':'recover';
    pose=still?0:t<8?t:Math.floor((t-8)*8/14);
  }
  return {phase,pose};
}

function blend(a,b,t){
  const read=s=>parseInt(s.length===4?s[1]+s[1]+s[2]+s[2]+s[3]+s[3]:s.slice(1,7),16);
  const x=read(a),y=read(b);
  return '#'+[16,8,0].map(k=>Math.round(((x>>>k)&255)*(1-t)+((y>>>k)&255)*t).toString(16).padStart(2,'0')).join('');
}
function gradient(c,a,b,d){
  const g=c.createLinearGradient(-13,10,9,65);
  if(!g?.addColorStop)return b;
  for(const [x,color] of [[0,a],[.28,d],[.38,b],[.63,a],[.77,d],[.82,b],[1,a]])g.addColorStop(x,color);
  return g;
}
function kit(c,color,phase,k,shield,night){
  const t=k/8*tau;
  const recoil=phase==='fire'?1-k/9:0;
  const tension=phase==='windup'?(k+1)/8:phase==='recover'?(8-k)/24:recoil;
  const beat=Math.sin(t),sway=Math.cos(t);
  const glow=shield?'#6ce1ff':phase==='fire'?'#ffeb8a':blend(color,white,.22+tension*.66);
  const shade=blend(color,ink,.68);
  const light=blend(color,white,.66);
  const face=blend(color,'#213558',.34*night);
  const paint=gradient(c,shade,face,light);
  const chrome=gradient(c,'#222c46','#586d83',blend(white,'#8eabea',night));
  const patch=(fill,points,edge=ink,weight=.84)=>{
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.closePath();c.fillStyle=fill;c.fill();
    if(edge){c.strokeStyle=edge;c.lineWidth=weight;c.stroke();}
  };
  const path=(edge,weight,...coords)=>{
    c.beginPath();c.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
    c.strokeStyle=edge;c.lineWidth=weight;c.stroke();
  };
  const dot=(x,y,w,h,fill,edge=ink,weight=.7)=>{
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
    c.fillStyle=fill;c.fill();
    if(edge){c.strokeStyle=edge;c.lineWidth=weight;c.stroke();}
  };
  const pair=fn=>{
    for(const side of [-1,1]){
      c.save();c.scale(side,1);fn(side);c.restore();
    }
  };
  const gear=(x,y,r)=>{
    dot(x,y,r,r,chrome);
    dot(x,y,r*.54,r*.54,carbon,ink,.4);
    dot(x,y,r*.22,r*.22,glow,null);
  };
  return {c,patch,path,dot,pair,gear,beat,sway,t,tension,recoil,shade,light,paint,chrome,face,glow};
}

function drives(d,form){
  const {patch,path,pair,dot,beat,sway,tension,glow,face}=d;
  const solid=form==='hammer'||form==='drone';
  const jets=solid?6.6:form==='sight'?2.9:4.7;
  pair(sign=>{
    const len=7+sign*beat*2+3*tension;
    const x=jets+sign*sway*.8;
    const y=solid?61:54;
    patch(face+'53',[x-3.1,y-2,x+3.1,y-2,x+.9,y+len+4,x-.4,y+len+4],null);
    patch(glow+'ac',[x-1.6,y,x+1.6,y,x+.38,y+len+2],null);
    path(white,.65,x,y,x,y+len*.6);
    for(let i=0;i<3;i++)dot(x+(i%2?.6:-.9),y+len*.5+i*2+.6*beat,.33,.79,glow,null);
    if(form==='hive'||form==='infestation'){
      for(let j=0;j<3;j++){
        const a=d.t+j*2.1,dx=10+Math.sin(a)*3.9,dy=50+j*8+Math.cos(a)*3;
        patch(face,[dx,dy-3,dx+1.5,dy,dx,dy+2,dx-1.5,dy]);
        dot(dx,dy,.55,.73,white,null);
      }
    }
  });
}
function chassis(d,form){
  const {patch,path,pair,gear,dot,chrome,shade,glow,light,sway,beat,tension,recoil}=d;
  const heavy=form==='hammer',jet=heavy||form==='drone';
  patch(carbon,[0,11,7,18,8,32,5,45,2,53,-2,53,-5,45,-8,32,-7,18]);
  for(let j=0;j<6;j++){
    const y=35+j*2.8;
    path(iron,2.1,-4,y,0,y+1.5,4,y);
    path(j%2?steel:light,.45,-2,y,0,y+1,2,y);
  }
  pair(sign=>{
    const knee=5.1+sign*beat*.9,tip=(jet?6.6:4.7)+sign*sway*.8;
    const end=(jet?61:54)-sign*beat*1.6-2*tension;
    const arm=10.6-recoil;
    path(ink,4.6,3,36,knee,46,tip,end);
    path(chrome,2.6,3,36,knee,46,tip,end);
    gear(knee,46,2.34);
    patch(shade,[tip-2.6,end-6,tip+2.6,end-6,tip+2.2,end+1,tip-2.2,end+1]);
    path(glow,1.11,tip-1.4,end+.6,tip+1.4,end+.6);
    path(ink,3.8,4,22,arm,27,arm-1,39);
    path(chrome,2.4,4,22,arm,27,arm-1,39);
    dot(arm-1,39,1.8,1.8,shade);
    gear(arm,27,2.25);
    for(let i=0;i<3;i++)path(i===0?glow:steel,.81,4+i*1.5,20,5+i*1.5,13+i);
  });
}

// Pursuer blades scissor forward. The sight instead extends a long axial
// rangefinder. Neither animation moves the vulnerable centre of the lens.
function pursuer(d){
  const {pair,patch,path,gear,glow,light,paint,shade,beat,tension,recoil}=d;
  pair(sign=>{
    const tip=12.4+beat*sign*.94-3*tension;
    patch(paint,[1,19,4,10,tip,2+1.2*sign*beat,10,17,7,23,1,25]);
    patch(light,[4,14,tip-1,5,7,14,2.8,19],null);
    path(ink,1,9,12,8,16,5,20);
    const y=38+beat*sign*2.5-recoil*6;
    patch(paint,[5,23,11,19,14.4,24,12.8,y,9.3,y+3,7,31]);
    patch(shade,[11,24,13.4,24,12,y-2,10.5,y],null);
    gear(11,y,2.23);
    const claw=53+beat*sign*4+5*tension;
    patch(paint,[10,y,13,y-1,14.6,y+5,9,claw,5,claw+4,10,y+6]);
    path(glow,.89,13.6,y+4,8.8,claw-1,6.6,claw+1.5);
    patch(shade,[3,43,7,48,7.6,58,11.4,68+beat*sign*3,5,64,.9,53]);
    path(light,.7,6,54,6.6,60,10,66+beat*sign*3);
  });
}
function sight(d){
  const {pair,patch,path,dot,gear,chrome,glow,light,paint,shade,beat,sway,tension,recoil}=d;
  const tip=7-tension*6+recoil*6;
  patch(chrome,[0,tip,3,tip+7,2,23,-2,23,-3,tip+7]);
  path(glow,.66,0,tip+3,0,17);
  for(const y of [10,14,18])path(ink,1.35,-3,y,3,y);
  pair(sign=>{
    const x=11-tension*3,y=10+sign*sway*2;
    patch(paint,[4,25,4,17,x,y,x+1.5,y+4,9,24,6,29]);
    dot(x,y+3,1,2,glow);
    const z=55+sign*beat*4;
    patch(shade,[4,31,9,26,10.8,41,14.3,z,7,47,5,57,3,41]);
    patch(paint,[5,34,8.8,31,10.6,43,13.6,z-1,7,44]);
    path(light,.8,8,33,8,39,11,48);
    gear(8.7,40,1.57);
    patch(chrome,[2,42,5,47,4,63,1.3,73+beat*sign,1,52]);
    path(glow,.78,3,50,2.5,63);
  });
}
function hammer(d){
  const {pair,patch,path,gear,chrome,glow,paint,light,shade,beat,tension,recoil}=d;
  pair(sign=>{
    const y=11+beat*sign*1.2-6*tension+7*recoil;
    patch(chrome,[1,17,3,6,8,5,10,15,12,23,7,28,1,27]);
    patch(paint,[4,16,5,8,7.8,8,9.6,15,9,22]);
    patch(paint,[5,27,7,y+3,12,y,15.2,y+2,15,y+17,10,y+20,7,28]);
    patch(shade,[11,y+2,14.9,y+2,14.6,y+13,11.8,y+15],null);
    path(light,1.2,8,y+5,11,y+2,13,y+2);
    for(const j of [8,11,14])path(ink,1.23,9.2,y+j,13.2,y+j-2);
    const b=48+beat*sign*2-6*tension+recoil*10;
    gear(11,y+18,2.86);
    patch(chrome,[8,b-8,11,b-16,14,b-11,14,b+1,9,b+3]);
    patch(paint,[7.1,b-5,10,b-11,15.2,b-9,15.2,b+6,10,b+8,7.1,b+3]);
    path(glow,1,8.8,b-4,9,b+2,14,b+1);
    path(ink,1.4,10,b+5,14,b+4);
    patch(paint,[2,47,5,43,9,49,9.6,60,5.9,62,3.2,58]);
    path(shade,1.7,5.6,49,6.3,58);
    path(light,.8,4.4,50,5,57);
  });
}
function hive(d){
  const {pair,patch,path,dot,glow,light,paint,beat,sway,tension}=d;
  pair(sign=>{
    const spread=12.5+beat*sign*1.9+tension,y=3+sway*sign*1.5;
    patch(paint,[4,21,6,13,spread,y,spread+.45,15,9.8,27,4,32]);
    patch(ink,[7,20,spread-.83,y+4,spread-1,13,9,22],null);
    path(glow,.93,6,23,9,15);
    const tip=47+beat*sign*4;
    patch(paint,[6,27,10,24,14.7,29,12,40,14,tip,8,42,3,36]);
    path(light,.95,11,26,13,29,11,36);
    for(const [x,cy,r] of [[4,43,3.37],[6,49,2.3],[2.5,54,1.6]]){
      dot(x,cy,r,r*1.22,paint);dot(x-.48,cy-.46,r*.48,r*.62,glow);
    }
    patch(paint,[1,49,4,54,2.4,61,.54,71+sign*beat*2]);
  });
}

function drone(d){
  const {pair,patch,path,dot,gear,chrome,glow,light,paint,shade,beat,tension}=d;
  pair(sign=>{
    const lip=11+sign*beat*1.6+tension*1.4;
    patch(chrome,[2,22,6,9,lip,4,14,9,12,25,7,43,3,44,4,34]);
    patch(paint,[5,24,7,11,lip,6,12.6,11,11,29,6,43,2,35]);
    patch(shade,[7,25,lip-1,12,11,28,8,35],null);
    path(light,1.3,4,20,7.3,11,lip,5.9);
    const y=49+sign*beat*2;
    patch(paint,[8,29,14.4,22,15.2,38,10,y+3,6,y+8,5,39]);
    patch(ink,[11,30,13,28,13,38,9,47,8,41],null);
    for(let i=0;i<3;i++)path(glow,.83,10-i*.28,34+i*3,12.7-i*.43,32+i*3);
    dot(7,56,2,5,chrome);
    gear(12,26,2.1);
  });
  patch(paint,[0,9,4,15,4,42,1.4,55,0,66,-1.4,55,-4,42,-4,15]);
  path(glow,1.14,0,44,0,59);
}

function crown(d,form){
  const {c,pair,patch,path,dot,gear,paint,glow,light,chrome,shade,beat,tension,sway,recoil}=d;
  pair(sign=>{
    const flare=beat*sign;
    // The four wardens carry a visual clue to the first shape they cast.
    if(form==='extraction'){
      const y=16-2*tension;
      c.beginPath();c.arc(0,y,11.8+.65*flare,-Math.PI/2,Math.PI/2);
      c.strokeStyle=ink;c.lineWidth=3.12;c.stroke();
      c.strokeStyle=glow;c.lineWidth=1.5;c.stroke();
      patch(chrome,[4,26,2,y-6,9,y-9,11,y+3,8,23]);
      patch(paint,[5,21,4,y-5,8,y-7,9,17,7,22]);
      gear(12,y,2.48);
      patch(complement,[0,1.6,2,7,0,11,-.3,8]);
      path(glow,.9,1,13,2,18);
    }else if(form==='last_signal'){
      const y=2.7+flare*1.2;
      patch(chrome,[2,23,4,y,7,y,7,14,11,20,9,30]);
      patch(paint,[8,23,11,y+6,14,y+3,14,28,10,37,8,31]);
      path(glow,.97,5.2,y+2,5.7,14,8.5,19);
      path(light,.79,12.7,y+6,12.7,22);
      for(let j=0;j<3;j++)path(ink,1.16,10.5,23+j*2.7,14,21+j*2.7);
    }else if(form==='infestation'){
      for(let j=0;j<3;j++){
        const x=4.5+j*3.79,y=8+j*4+flare*1.9;
        patch(paint,[x-2,28,x-3.4,y,x+2,y-4,x+2.7,y+6,x+1,28]);
        dot(x,y+3,1.94,3.8,shade);
        dot(x-.26,y+1.6,1.14,1.85,glow,null);
      }
    }else if(form==='hunt'){
      const fang=13.7-4.1*tension,z=3+flare*1.7;
      patch(paint,[1,24,3,15,fang,z,12,20,8,29]);
      patch(light,[4,17,fang-1,z+2,9,14],null);
      path(ink,1,8,18,11,15,9,21);
      const jaw=13.4-5*tension;
      patch(chrome,[7,26,14.4,19,15,39,jaw,50,jaw-7,56-recoil*5,jaw-2,41,9,33]);
      patch(shade,[10,26,14,24,14,38,jaw,46,10,37],null);
      path(glow,1.25,13,28,13.3,37,jaw,45);
    }else{
      patch(paint,[1,18,8,13,14,5+flare,11,23,6,33,1,29]);
      path(light,1.22,5,17,12,10);
      gear(7,20,2.71);
    }
    const wide=form==='last_signal'?12:14.5;
    const bottom=58+flare*3-(form==='hunt'?5:0);
    if(form!=='hunt'){
      patch(chrome,[5,26,wide,19-tension*3,15.18,36,13,bottom-10,6,bottom,4,40]);
      patch(paint,[8,32,wide-1,23,13.8,39,11,bottom-11,6,bottom-5,6,39]);
      path(shade,1.1,10,31,11.8,36,10,bottom-14);
      gear(10,32,2.56);
      for(let i=0;i<3;i++)path(glow,.64,8,38+i*2,12-i*.48,37+i*2);
    }
    const tip=form==='last_signal'?10.5:6.5+sway;
    patch(paint,[3,39,8,46,10,bottom,tip,68+flare*2,3.3,55,1,48]);
    patch(shade,[5,46,6,49,tip,65,4.2,54],null);
    path(light,.7,7,47,9,bottom);
    if(form==='infestation')for(let j=0;j<3;j++)dot(11-j*1.34,48+j*4,2.1,2.94,glow);
  });
  patch(chrome,[0,5,3.9,14,3,33,2,51,0,73,-2,51,-3,33,-3.9,14]);
  patch(paint,[0,8,2,16,0,23,-2,16]);
  path(glow,.87,0,42,0,65);
}

function cuirass(d,type,phase){
  const {patch,path,pair,glow,chrome,light,shade,paint,face}=d;
  const tall=type==='hammer'||type==='champion';
  patch(carbon,[0,14,8,20,10,29,7,38,0,46,-7,38,-10,29,-8,20]);
  pair(sign=>{
    patch(paint,[0,16,4,19,8,19,10,27,6,33,7,37,0,tall?47:43],ink,.95);
    patch(sign>0?shade:face,[1,31,8.8,25,5.4,33,6.2,36.4,.15,tall?45:41],null);
    patch(chrome,[1,21,5,19.5,8,21,9,26,4,22],ink,.52);
    path(light,.67,6,30,8,28,9,26);
    for(let k=0;k<3;k++){
      path(ink,1.28,1,36+k*2,5-k*.4,33+k*2.4);
      path(k===1?glow:light,.49,1,36.5+k*2,5-k*.4,33.6+k*2.4);
    }
  });
  if(phase==='fracture'){
    path(ink,1.72,-1,18,-5,22,-4,25,-9,28);
    path('#ffaf58',.72,-1,18,-5,22,-4,25,-9,28);
    path(ink,1.65,7,34,4,35,3,39,0,42);
    path('#ffaf58',.62,7,34,4,35,3,39,0,42);
  }
}

function optic(d,champion,shield,phase){
  const {c,patch,path,dot,beat,sway,t,tension,glow,paint,chrome,light}=d;
  const target=shield?'#78ddff':champion?'#ffcd58':white;
  const offset=phase==='windup'?0:.69*beat;
  patch(ink,[-9,23,-4,21,0,22,4,21,9,23,7,30,0,36,-7,30]);
  dot(0,28,6.52,6.63,chrome,ink,.96);
  dot(0,28,5.32,5.32,paint,ink,.86);
  dot(0,28,4.21,4.21,ink,glow,.59);
  for(let i=0;i<6;i++){
    const a=t/6+i*tau/6;
    path(i%2?steel:light,.83,Math.cos(a)*5.3,28+Math.sin(a)*5.3,Math.cos(a)*6.06,28+Math.sin(a)*6.06);
  }
  dot(0,28,3.55+.24*sway,3.55+.24*sway,target,null);
  dot(offset,28,1.66-tension*.9,2.77,carbon,null);
  dot(-.72,26.67,.88,1.07,white,null);
  dot(.8,29.3,.48,.48,glow,null);
  if(shield){
    path('#8adfff',1.25,-8,25,-6,20,0,18,6,20,8,25);
    path(white,.87,-8,31,0,38,8,31);
  }
  if(phase==='windup'||phase==='fire'||phase==='recover'){
    const completed=phase==='fire'?1:tension;
    const r=phase==='fire'?8.55+(1-tension)*5.5:9.33;
    c.beginPath();c.arc(0,28,r,-Math.PI/2,-Math.PI/2+tau*completed);
    c.strokeStyle=ink;c.lineWidth=2.58;c.stroke();
    c.strokeStyle=phase==='recover'?steel:phase==='fire'?white:complement;c.lineWidth=1.36;c.stroke();
    if(phase==='fire')for(let k=0;k<8;k++){
      const a=k*tau/8,x=Math.cos(a),y=Math.sin(a);
      path(k%2?white:glow,.83,x*(r-1),28+y*(r-1),x*(r+2),28+y*(r+2));
    }
  }
}

export function paintConstruct(ctx,enemy,phase='patrol',k=0,layer='all',night=0){
  const type=constructTypes[enemy.kind]||'pursuer';
  const form=type==='champion'&&['extraction','last_signal','hunt','infestation'].includes(enemy.warden)?enemy.warden:type;
  const shield=!!enemy.shieldActive;
  const visible=id=>layer==='all'||layer===id;
  ctx.save();
  ctx.lineJoin='round';ctx.lineCap='round';
  const kitState=kit(ctx,enemy.color||'#ff846a',phase,k,shield,night);
  if(visible('wake'))drives(kitState,form);
  if(visible('frame'))chassis(kitState,form);
  if(visible('armour')){
    const draw=({pursuer,sight,hammer,hive,drone})[form]||crown;
    draw(kitState,form);
    cuirass(kitState,type,phase);
  }
  if(visible('signal'))optic(kitState,type==='champion',shield,phase);
  ctx.restore();
}

export function paintConstructCell(ctx,enemy,phase,k,layer='all',night=0){
  const {x,y,scale}=constructCell;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  paintConstruct(ctx,enemy,phase,k,layer,night);
  ctx.restore();
}

// One small LRU per game canvas. Entities of the same kind, appearance and
// posture share a frame, even when spawned in different waves or positions.
const views=new WeakMap();
export function drawConstruct(ctx,enemy,frame,tick,options){
  const {phase,pose}=constructPose(enemy,tick,options?.assault,options?.still);
  const night=Math.round((options?.night||0)*3)/3;
  const {x,y,width,height,scale}=constructCell;
  const doc=ctx.canvas?.ownerDocument;
  if(doc?.createElement){
    if(!views.has(ctx.canvas))views.set(ctx.canvas,new Map());
    const cache=views.get(ctx.canvas);
    const key=[enemy.kind,enemy.warden,enemy.color,!!enemy.shieldActive,phase,pose,night].join('/');
    let tile=cache.get(key);
    if(tile)cache.delete(key);
    else{
      tile=doc.createElement('canvas');
      tile.width=width;tile.height=height;
      const brush=tile.getContext('2d');
      if(brush)paintConstructCell(brush,enemy,phase,pose,'all',night);
      else tile=null;
    }
    if(tile){
      if(cache.size>=64)cache.delete(cache.keys().next().value);
      cache.set(key,tile);
      const ratio=frame.scale/scale;
      ctx.drawImage(tile,frame.x-x*ratio,frame.y-y*ratio,width*ratio,height*ratio);
      return;
    }
  }
  ctx.save();ctx.translate(frame.x,frame.y);ctx.scale(frame.scale,frame.scale);
  paintConstruct(ctx,enemy,phase,pose,'all',night);
  ctx.restore();
}
