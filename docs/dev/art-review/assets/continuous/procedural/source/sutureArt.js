// The same faceted silhouette is used in the briefing and on the RPG floor.
// Draw from the ground anchor. All motion is a projection of the two rims.
export function drawSuture(ctx, plan, shard, x, y, height, time, hit=false, fractured=false) {
  const boss=shard===3;
  const {color,material}=plan.site;
  const sides=3+(plan.seed+shard)%5;
  const t=time*.019+shard*1.6;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(height/100,height/100);
  ctx.lineJoin='round';
  ctx.lineCap='round';
  ctx.lineWidth=1.6;
  function polygon(points,fill,stroke){
    ctx.beginPath();
    for(const [a,b] of points)ctx.lineTo(a,b);
    ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}
  }
  ctx.strokeStyle=color;
  ctx.beginPath();ctx.ellipse(0,-3,26,6,0,0,Math.PI*2);ctx.stroke();
  ctx.translate(0,-49+3*Math.sin(t));
  const ring=(front)=>{
    for(let i=0;i<sides;i++){
      const a=i*2*Math.PI/sides+t;
      if((Math.sin(a)>0)!==front)continue;
      const u=41*Math.cos(a),v=(boss?19:11)*Math.sin(a)+u*.28;
      const tip=front?7:4;
      polygon([[u,v-tip],[u+tip,v],[u,v+tip],[u-tip,v]],front?material.metal:material.base,color);
    }
  };
  ring(false);
  if(boss){
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      const gap=fractured?9:0;
      polygon([[16+gap,-19],[37+gap,-42],[30+gap,-8],[20+gap,12]],material.shade,material.metal);
      polygon([[21+gap,-16],[33+gap,-34],[26+gap,-11]],color);
      ctx.restore();
    }
  }
  const points=Array.from({length:sides},(_,i)=>{
    const a=i*2*Math.PI/sides+t*.54;
    return [26*Math.cos(a),11*Math.sin(a)];
  });
  const facets=points.map(([u,v],i)=>[[u,v],points[(i+1)%sides]]).sort((a,b)=>a[0][1]+a[1][1]-b[0][1]-b[1][1]);
  for(const [a,b] of facets){
    polygon([a,b,[0,37]],a[0]>0?material.base:material.shade,color);
    polygon([a,b,[0,-40]],hit?'#ffffff':a[0]>0?material.light:material.base,color);
  }
  ctx.save();ctx.rotate(-t);
  polygon([[0,-15],[12,0],[0,15],[-12,0]],'#08111f',material.metal);
  polygon([[0,-9],[6,0],[0,9],[-6,0]],fractured?'#ffbf6a':'#d6ffff');
  ctx.restore();
  ring(true);
  ctx.restore();
}
