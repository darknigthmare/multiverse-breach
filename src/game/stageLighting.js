import { AIR, BLOOM, REFLECTION, RELIEF, materialTile, sceneEffects } from './sceneOptics.js';

// Only canvases that paint a world register a light. The inventory, cutouts,
// portraits, selection screens and exported sprite layers stay transparent.
const stages=new WeakMap();
const atmospheres=new Map();
let pavement;
const paint=(c,x,y,w,h,tone,opacity)=>{
  c.save();
  c.translate(x,y);
  c.scale(w,h);
  c.globalAlpha*=opacity;
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,tone);g.addColorStop(1,'transparent');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);
  c.restore();
};

export function surfacePattern(c){
  if(!pavement){
    const {size,tile}=materialTile();
    pavement=document.createElement('canvas');
    pavement.width=pavement.height=size;
    const brush=pavement.getContext('2d');
    const data=brush.createImageData(size,size);
    for(let i=0;i<tile.length;i+=4){
      const lux=(tile[i]-128)*.82-(tile[i+1]-128)*.43+(tile[i+2]-255)*.8;
      data.data.set(lux>0?[231,248,255,lux*.36]:[6,11,28,-lux*.39],i);
    }
    brush.putImageData(data,0,0);
  }
  return c.createPattern(pavement,'repeat');
}
function beams(c,w,h,t,color){
  const sun=w*(.73+.025*Math.sin(t*.32));
  const key=color+'|'+Math.round(w)+'|'+Math.round(h);
  if(!atmospheres.has(key)){
    const layer=document.createElement('canvas');
    layer.width=512;layer.height=256;
    const g=layer.getContext('2d');
    const sky=g.createLinearGradient(0,0,0,240);
    sky.addColorStop(0,'#ffdea6');sky.addColorStop(.71,color);sky.addColorStop(1,'transparent');
    g.fillStyle=sky;
    for(let i=0;i<25;i++){
      const beam=(i*67%230)-68,spread=3+i%7;
      g.beginPath();g.moveTo(beam*.3,0);g.lineTo(beam*.3+spread,0);
      g.lineTo(beam*1.6-132+spread*3,256);g.lineTo(beam*1.6-132,256);
      g.closePath();g.globalAlpha=.024+.016*(i%4);g.fill();
    }
    if(atmospheres.size>=8)atmospheres.delete(atmospheres.keys().next().value);
    atmospheres.set(key,layer);
  }
  c.save();
  c.globalCompositeOperation='screen';
  paint(c,sun,0,w*.53,h*.8,'#ffdfaf',.19);
  c.drawImage(atmospheres.get(key),sun-w*.04,0,w,h);
  paint(c,w*.35,h*.63,w,h*.23,color,.105);
  c.restore();
}

// Render the lighting before the first interactive prop. Shadow projections
// are tied to the same frame and baseline as the visible sprite.
export function lightStage(ctx,width,height,color,seconds,still,city=null){
  const mask=sceneEffects();
  if(!mask){stages.delete(ctx);return;}
  const t=still?0:seconds||0;
  const accent=/^#[0-9a-f]{6}$/i.test(color)?color:'#8ed8eb';
  const puddles=city&&(!city.universe||['harbor','island','neon','noir','ice','orbital','lab','metro','arena','canal'].includes(city.place?.biome));
  let light=stages.get(ctx);
  if(!light){light={};stages.set(ctx,light);}
  light.mask=mask;
  light.reflect=Boolean(mask&REFLECTION)&&(!city||puddles);
  light.accent=accent;
  ctx.save();
  if(mask&RELIEF){
    light.pattern??=surfacePattern(ctx);
    ctx.fillStyle=light.pattern;
    ctx.fillRect(0,city?0:height*.64,width,city?height:height*.36);
    if(!city){
      const ramp=ctx.createLinearGradient(0,height*.68,0,height);
      ramp.addColorStop(0,'transparent');ramp.addColorStop(1,'#0308154d');
      ctx.fillStyle=ramp;ctx.fillRect(0,height*.68,width,height*.32);
    }
  }
  if(mask&AIR)beams(ctx,width,height,t,accent);
  if(city){
    const {x,y}=city.spawn;
    if(light.reflect){
      ctx.globalCompositeOperation='screen';
      for(const side of [-1,1]){
        paint(ctx,x+side*104,y+74,76,108,accent,.19);
        for(let i=0;i<21;i++){
          const phase=Math.sin(t*.68+i*4.09);
          ctx.fillStyle=accent;
          ctx.globalAlpha=.022+.076*(1-i/21);
          ctx.fillRect(x+side*104+phase*6-15,y+41+i*5,26+13*phase,1.3);
        }
      }
      ctx.globalAlpha=1;
    }
    if(mask&BLOOM){
      ctx.globalCompositeOperation='screen';
      for(const gate of city.portals||[]){
        paint(ctx,gate.x,gate.y-10,81,69,gate.color||accent,.35);
        paint(ctx,gate.x,gate.y+15,113,13,'#6acff7',.23);
      }
    }
  }else if(mask&BLOOM){
    ctx.globalCompositeOperation='screen';
    for(const side of [.08,.92])paint(ctx,width*side,height*.68,width*.21,height*.18,accent,.22);
  }
  ctx.restore();
}

export function projectActor(ctx,x,y,h,mode,render){
  const lighting=stages.get(ctx);
  if(!lighting||!(h>=24&&h<=225)||!['nexus','tactics','melee','fighter','rpg'].includes(mode))return;
  const {mask,reflect,accent}=lighting;
  const cast=Boolean(mask&RELIEF);
  if(mask&BLOOM){
    ctx.save();ctx.globalCompositeOperation='screen';
    paint(ctx,x,y-h*.51,h*.61,h*.8,accent,.135);ctx.restore();
  }
  if(!cast&&!reflect)return;
  // Side-view fighters have their own projected jump shadows on platforms.
  if(mode==='melee'||mode==='fighter')return;
  const b=lighting.brush??=document.createElement('canvas').getContext('2d');
  if(b.canvas.width!==256){b.canvas.width=256;b.canvas.height=168;}
  b.clearRect(0,0,256,168);
  b.save();b.translate(128,142);b.scale(96/h,96/h);
  render(b);
  b.restore();
  ctx.save();ctx.translate(x,y);ctx.scale(h/96,h/96);
  if(reflect){
    b.save();b.globalCompositeOperation='destination-in';
    const fade=b.createLinearGradient(0,140,0,44);
    fade.addColorStop(0,'#fff');fade.addColorStop(1,'transparent');
    b.fillStyle=fade;b.fillRect(0,0,256,168);
    b.restore();
    ctx.save();ctx.scale(1,-.52);ctx.globalAlpha*=mode==='nexus'?.35:.17;
    ctx.drawImage(b.canvas,-128,-142);ctx.restore();
  }
  if(cast){
    b.save();b.globalCompositeOperation='source-in';b.fillStyle='#02061b';b.fillRect(0,0,256,168);b.restore();
    ctx.save();ctx.transform(1,0,.62,-.25,0,0);ctx.globalAlpha*=.33;
    ctx.drawImage(b.canvas,-128,-142);
    ctx.globalAlpha*=.46;ctx.drawImage(b.canvas,-130,-140);ctx.restore();
    paint(ctx,0,0,38,10,'#04051a',.67);
  }
  ctx.restore();
}
