// Orthographic cut-out puppets. Feet always sit at (0,0), including on
// transparent field sheets. The tiny scout uses the same articulated model.
export function drawHuntBeast(c,site,x,y,size,phase,time,windup=0,hit=false,tier=0,armor=0){
  const {mode,color,material}=site;
  const {metal,base,shade,light}=material;
  const ink='#060d1b',glow=hit?'#fff':windup>.73?'#ff8b69':color;
  const t=time*.057,flap=Math.sin(t*1.72),sway=Math.sin(t);
  const gold=phase===3?'#ffc271':metal;
  const shell=hit?'#fdf6cf':light;
  c.save();
  c.translate(x,y);
  c.scale(size/100,size/100);
  c.lineJoin='round';c.lineCap='round';
  function poly(points,fill,edge=ink,weight=1.6){
    c.beginPath();
    for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    if(fill){c.closePath();c.fillStyle=fill;c.fill();}
    if(edge){c.strokeStyle=edge;c.lineWidth=weight;c.stroke();}
  }
  function orb(a,b,r,fill,edge=ink){
    c.beginPath();c.arc(a,b,r,0,Math.PI*2);
    c.fillStyle=fill;c.fill();
    if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.stroke();}
  }
  function joint(path,w){
    poly(path,null,ink,w+3);poly(path,null,base,w);poly(path,null,metal,1);
    for(let i=0;i<path.length-2;i+=2){orb(path[i],path[i+1],w*.68,gold);orb(path[i],path[i+1],w*.3,ink,null);}
  }
  function mirror(action){
    for(const dir of [-1,1]){c.save();c.scale(dir,1);action(dir);c.restore();}
  }
  const grounded=['duel','defense','freight'].includes(mode);
  const height=grounded?40+sway:52+3*sway;
  c.translate(0,-height+windup*4);
  if(tier){
    // A rotating set of ribs stays attached to the torso. It folds open
    // as the seals shatter, leaving the central silhouette exposed.
    const edge=tier===2?'#ff8fa9':'#8de6ff';
    mirror(dir=>{
      const angle=Math.sin(t+dir)*.045;
      c.rotate(angle-(tier-armor)*.25);
      for(let i=0;i<phase;i++){
        c.rotate(.31);
        poly([10,-21,18,-39,23,-42-tier*3,26,-32,23,-20],shade,edge,1.3);
        poly([19,-34,22,-39,23,-25],edge,null);
      }
    });
    if(armor){
      c.save();
      c.rotate(t*.14);
      for(let n=0;n<6;n++){
        c.rotate(Math.PI/3);
        poly([-14,-39,0,-43,14,-39],null,edge,1.2);
      }
      c.restore();
    }
  }
  if(phase===3){
    c.save();c.rotate(-t*.21);
    for(let k=0;k<8;k++){
      c.rotate(Math.PI/4);
      poly([-6,-32,0,-38,6,-32,0,-34],gold,shade,1);
    }
    c.restore();
  }
  if(mode==='outage'){
    joint([0,-14,0,-33,-17,-39,-26,-29],3);
    orb(-26,-28,7,gold);orb(-27,-29,4,'#fff6b8',null);
    poly([-9,16,-14,33,0,28,14,33,9,16],base,gold);
  }
  if(mode==='glide'){
    joint([0,5,7*sway,24,-10*sway,40],3);
    poly([-10*sway,45,-10*sway-5,33,-10*sway+5,33],glow);
  }
  mirror(dir=>{
    const f=Math.sin(t+dir*.4);
    if(grounded){
      for(let j=0;j<2;j++){
        const toe=24+j*12;
        joint([10,9,21+j*9,8+j*4+f*2,toe,height-3],4);
        poly([toe-3,height-6,toe+6,height,toe-4,height],gold);
      }
    }
    if(mode==='duel'||mode==='freight'){
      const dx=mode==='duel'?31:39,dy=-14+f*5-12*windup;
      joint([12,2,24,7,dx,dy],5);
      c.translate(dx,dy);c.rotate(.14*f-.3*windup);
      if(mode==='duel'){
        poly([0,11,-4,4,0,-17,13,-30,6,-7],shell,gold);
        poly([1,1,6,-10,0,-6],glow,null);
      }else{
        poly([-9,-15,-9,4,1,10,12,4,13,-19,4,-10,1,0,-2,-10],shell,gold);
        poly([-6,1,9,1,3,6],glow);
      }
      orb(0,5,4,glow);
    }else if(mode==='defense'){
      c.rotate(.08*sway+.12*windup);
      poly([4,-19,22,-31,34,-23,41,4,31,24,7,18],base,gold,2.4);
      poly([12,-16,23,-25,30,-21,36,3,27,19,17,13],shell);
      poly([23,-13,32,1,25,11,26,0],glow);
    }else if(mode==='surge'){
      for(let i=0;i<3;i++){
        const u=6+i*7,a=Math.sin(t+i+dir);
        const b=39-i*4;
        joint([u,2,u+6*a,21,u-7*a,b],2);
        orb(u-7*a,b,3,glow);
      }
      poly([0,-37,17,-32,29,-18,36,5,19,1,12,7,0,1],shell,gold);
      poly([10,-28,19,-24,31,1,23,-3],glow);
    }else if(mode==='stealth'){
      c.rotate(.38*flap-.22*windup);
      poly([8,-9,31,-29,56,-20,47,-9,42,12,30,4,21,17,13,9],base,gold);
      for(let k=0;k<3;k++)poly([13,-6,32,-25,42-k*10,8],null,k?glow:metal,1.3);
    }else if(mode==='glide'){
      c.rotate(.27*flap);
      poly([4,-26,19,-8,57,-12,34,11,10,19],shell,gold);
      poly([12,-9,45,-8,21,0],glow);
      poly([15,6,36,1,11,14],base);
    }else if(mode==='ascent'){
      c.rotate(.26*flap-.26*windup);
      for(let i=0;i<4;i++){
        const end=46-i*6;
        poly([11,-7,end-6,-20,end+6,3+i*8,18,3],i%2?base:shell,metal);
        poly([18,-6,end-3,-9,end+3,i*7],glow,ink,1);
      }
    }else if(mode==='outage'){
      c.rotate(.17*flap);
      poly([15,-16,36,-8,46,-19,41,7,26,18,12,13],shell,gold);
      for(let i=0;i<3;i++)poly([19,i*6-7,38,2*i-6],null,glow);
    }else if(mode==='signal'){
      c.rotate(.15*flap);
      for(const sign of [-1,1]){
        c.save();c.scale(1,sign);
        poly([9,0,25,-21,51,-29,48,-12,32,-5],glow+'aa',gold);
        poly([10,0,29,-14,48,-25,34,-7],null,ink);
        orb(39,-18,4,glow);c.restore();
      }
    }
  });
  const w=mode==='duel'||mode==='signal'?13:19;
  mirror(()=>{
    poly([0,-22,w,-12,w-1,12,0,25],shell,gold,2);
    poly([0,-14,w-1,-9,w-4,9,0,21],shade);
    poly([1,9,w-5,6,2,17],base);
    if(mode==='ascent'||mode==='stealth'||mode==='duel')
      poly([3,-12,w+3,-33,w,-7],shell,gold);
    if(mode==='signal')poly([6,-14,14,-28,23,-32],null,gold,2);
    if(phase>=2)poly([5,-18,9,-35,16,-22,13,-11],gold);
    if(mode==='outage'){
      for(let i=0;i<3;i++)poly([2+i*4,3,4+i*4,12-i,7+i*4,3],metal);
    }
  });
  if(mode==='ascent'){
    mirror(()=>{orb(8,-5,9,gold);orb(8,-5,7,ink);orb(7,-5,4,glow,null);});
    poly([-4,1,4,1,0,11],gold);
  }else{
    poly([-w+2,-8,0,-4,w-2,-8,12,2,0,6,-12,2],glow);
    orb(0,-3,8+windup*2,ink,gold);orb(0,-3,4+windup*2,glow,null);
    orb(-1,-5,1.7,'#fff',null);
  }
  if(armor){
    // One diamond for each remaining quarter of protected health.
    for(let i=0;i<armor;i++){
      const ax=(i-(armor-1)/2)*17,ay=19+sway*1.6;
      const edge=armor===2?'#ff8fa9':'#8de6ff';
      c.save();c.translate(ax,ay);
      poly([-8,0,0,-10,8,0,0,10],ink,edge,1.6);
      poly([-4,0,0,-6,4,0,0,6],edge,null);c.restore();
    }
  }
  c.restore();
}

export function paintHuntSignal(ctx,engine){
  const {hunt,width,height,enemies}=engine;
  const actor=enemies[0],k=hunt.order[hunt.cursor];
  if(actor?.currentHp>0 && hunt.plan.tier && !hunt.rest && hunt.step==='choice'){
    ctx.save();
    const cx=actor.x,cy=actor.y-height*.15;
    for(const [i,tint] of ['#ffda82','#86f4bf','#ffa4c3'].entries()){
      const node=hunt.plan.site.nodes[i];
      ctx.strokeStyle=tint;ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(cx,cy);
      ctx.quadraticCurveTo(node.x*width,cy-height*.19,node.x*width,node.y*height-13);ctx.stroke();
    }
    ctx.restore();
    return;
  }
  if(!actor?.currentHp || hunt.rest || k==null)return;
  const node=hunt.plan.site.nodes[k];
  const x=node.x*width,y=node.y*height;
  const ready=1-hunt.ticks/hunt.duration;
  ctx.save();
  ctx.strokeStyle=ready>.72?'#ff866d':hunt.step==='risk'?'#ff9bbd':'#ffce70';ctx.lineWidth=2;
  ctx.beginPath();
  ctx.ellipse(x,y,width*.041,width*.017,0,-Math.PI/2,Math.PI*2*ready-Math.PI/2);ctx.stroke();
  ctx.setLineDash([6,5]);
  ctx.beginPath();ctx.moveTo(actor.x,actor.y-height*.13);
  ctx.quadraticCurveTo((actor.x+x)/2,Math.min(actor.y,y)-height*.31,x,y-14);
  ctx.stroke();
  ctx.restore();
}

// A small world-space direction cue points to the nearest unseen lookout.
// This never writes the player's destination or awards a survey stamp.
export function companionBearing(player,atlas){
  let nearest=null,distance=Infinity;
  for(const view of atlas.views){
    if(view.seen)continue;
    const d=Math.hypot(view.x-player.x,view.y-player.y);
    if(d<distance){nearest=view;distance=d;}
  }
  return nearest;
}
export function drawScoutCompanion(ctx,site,npc,target,lantern,tick){
  const x=npc.x-(lantern?.record?.collected?.length ? 68 : 43)*(npc.facing||1);
  const y=npc.y-4;
  drawHuntBeast(ctx,site,x,y,38,1,tick);
  if(!target)return;
  ctx.save();
  ctx.translate(x,y-20);
  ctx.rotate(Math.atan2(target.y-npc.y,target.x-npc.x));
  ctx.beginPath();
  ctx.moveTo(32,0);ctx.lineTo(21,-6);ctx.lineTo(24,0);ctx.lineTo(21,6);
  ctx.closePath();ctx.fillStyle='#ffde88';ctx.strokeStyle='#211517';ctx.lineWidth=2;ctx.stroke();ctx.fill();
  ctx.restore();
}
