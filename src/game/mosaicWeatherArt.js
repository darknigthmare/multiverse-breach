import { localConditions } from './mosaicCityClimate.js';

// Coordinates are world-relative. An entire field repeats only outside the
// view, so moving the camera never re-rolls precipitation or lamplight.
const wrap=(v,m)=>v-Math.floor(v/m)*m;
const fields={
  rain:[-74,355,128], snow:[14,30,87], ice:[-83,47,105], salt:[-28,-19,52],
  sand:[105,7,80], ash:[-12,16,63], dust:[14,4,36], ember:[-8,-32,45],
  breeze:[46,4,23], blossom:[18,17,45], leaves:[29,18,42], spore:[8,-8,34],
  bubbles:[4,-18,28], tide:[32,-3,37], plankton:[7,-6,39],
  orbit:[-9,1,39], static:[0,-21,25], glow:[4,-7,26]
};
function wash(ctx,x,y,r,tint,alpha){
  ctx.globalAlpha=alpha;
  const light=ctx.createRadialGradient(x,y,0,x,y,r);
  light.addColorStop(0,tint);
  light.addColorStop(1,tint+'00');
  ctx.fillStyle=light;
  ctx.fillRect(x-r,y-r,2*r,2*r);
}
function particles(ctx,weather,time,seed,view,weight){
  const [dx,dy,density]=fields[weather];
  const {x,y,w,h}=view;
  const wide=w+62,high=h+62;
  const count=Math.ceil(Math.min(1.7,w*h/650000)*density);
  const color=localConditions[weather][2];
  ctx.fillStyle=color;
  ctx.strokeStyle=color;
  ctx.lineWidth=1.2;
  for(let i=0;i<count;i++){
    const offset=i*7+(seed%83);
    const drift=time*(.7+(offset%9)*.08);
    const s=Math.sin(drift*1.6+i);
    const sway=weather==='rain'||weather==='static'?0:7*s;
    const a=Math.floor(x-31+wrap(offset*177.34+dx*drift+sway-x,wide));
    const b=Math.floor(y-31+wrap(offset*101.93+dy*drift-y,high));
    ctx.globalAlpha=weight*(.27+.11*(i%4));
    if(weather==='rain'||weather==='ice'){
      const length=8+(i%7);
      ctx.beginPath();
      ctx.moveTo(a,b);
      ctx.lineTo(a-(weather==='ice'?length:3),b+(weather==='ice'?5:length));
      ctx.stroke();
      if(weather==='rain' && i%4===0){
        const beat=time*1.25+i*.13;
        const cycle=Math.floor(beat);
        const r=1+(beat-cycle)*7;
        const rx=x-31+wrap(cycle*109+offset*87-x,wide);
        const ry=y-31+wrap(cycle*53+offset*149-y,high);
        ctx.globalAlpha=weight*(8-r)*.05;
        ctx.beginPath();ctx.ellipse(rx,ry,r,r*.4,0,0,Math.PI*2);ctx.stroke();
      }
    }else if(weather==='bubbles'){
      ctx.beginPath();ctx.arc(a,b,1.5+i%4,0,Math.PI*2);ctx.stroke();
      ctx.fillRect(a-1,b-2,1,1);
    }else if(weather==='blossom'||weather==='leaves'){
      ctx.fillRect(a,b,4,2);ctx.fillRect(a+(s<0?3:-2),b-2,3,2);
    }else if(['breeze','tide','sand','static'].includes(weather)){
      ctx.fillRect(a,b,3+(offset%13),1);
      if(i%3===0)ctx.fillRect(a+2,b+3,4,1);
    }else{
      const dim=1+(i%3);
      ctx.fillRect(a,b,dim,dim);
      if(['orbit','plankton','ember','spore','glow'].includes(weather)){
        ctx.globalAlpha=weight*(.11+.06*s);
        ctx.fillRect(a-2,b-2,dim+4,dim+4);
        if(i%4===0){
          ctx.fillRect(a-5,b,dim+10,1);
          ctx.fillRect(a,b-5,1,dim+10);
        }
      }
    }
  }
}

function atmosphere(ctx,weather,time,seed,view,weight,still){
  if(weight<=0)return;
  const {x,y,w,h}=view;
  const color=localConditions[weather][2];
  if(weather==='eclipse'){
    ctx.globalAlpha=.22*weight;
    ctx.fillStyle='#0c082b';
    ctx.fillRect(x,y,w,h);
    wash(ctx,x+w*.82,y,360,color,.13*weight);
  }else if(['mist','steam','dust','heat','sand','ash'].includes(weather)){
    const d=(weather==='mist'||weather==='steam') ? .22 : .12;
    for(let i=0;i<4;i++){
      const left=x+w*(i*.33+.14*Math.sin(i+time*.12));
      const top=y+h*(.25+.22*(i%3)+.15*Math.sin(i*.4+time*.2));
      wash(ctx,left,top,w*.46,color,d*weight);
    }
  }else if(weather==='beam'||weather==='aurora'){
    for(let i=0;i<5;i++){
      const left=x+w*(.23*i+.05*Math.sin(i+time*.27));
      const tilt=(weather==='beam' ? .22 : -.14)*h;
      const tint=i%2?'#92edff':color;
      const g=ctx.createLinearGradient(0,y,0,y+h);
      g.addColorStop(0,tint);g.addColorStop(1,tint+'00');
      ctx.globalAlpha=weight*.16;ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(left+36,y);
      ctx.lineTo(left+tilt+124,y+h);ctx.lineTo(left+tilt,y+h);ctx.fill();
    }
  }
  if(fields[weather]&&!still)particles(ctx,weather,time,seed,view,weight);
}

// Apply to ground and distant scenery. The active trial, bearings, sprites,
// labels and map are rendered above this layer at their original contrast.
export function drawCitySky(ctx,climate,camera,layout,seconds,still,weatherEnabled=true){
  if(!climate)return;
  const {night,twilight,phase,absolute,profile,weather,previous}=climate;
  const {x,y}=camera,w=ctx.canvas.width,h=ctx.canvas.height;
  const view={x,y,w,h};
  const time=still?0:seconds;
  ctx.save();
  if(night>0){
    ctx.globalAlpha=night*.42;
    ctx.fillStyle='#0d1246';
    ctx.fillRect(x,y,w,h);
    const light=phase===0?'#ffcd89':'#ff815e';
    if(twilight>.001){
      const dusk=ctx.createLinearGradient(x,y,x+w,y+h);
      dusk.addColorStop(phase===0?0:1,light);
      dusk.addColorStop(phase===0?1:0,'#67367400');
      ctx.globalAlpha=twilight*.28;
      ctx.fillStyle=dusk;ctx.fillRect(x,y,w,h);
    }
    for(const prop of layout.landmarks){
      if(prop.x<x-115 || prop.x>x+w+115 || prop.y<y-115 || prop.y>y+h+115)continue;
      wash(ctx,prop.x,prop.y+prop.h/2+14,100,profile.family==='orbital'?'#65cbff':'#ffbe64',.29*night);
    }
    for(const p of layout.sites)wash(ctx,p.x,p.y,110,'#72ffde',.32*night);
  }
  if(!weatherEnabled){ctx.restore();return;}
  const fade=Math.min(1,(absolute%120)/12);
  atmosphere(ctx,previous,time,profile.seed,view,1-fade,still);
  atmosphere(ctx,weather,time,profile.seed,view,fade,still);
  ctx.restore();
}
