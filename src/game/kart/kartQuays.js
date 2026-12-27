import { cameraDepth,retroAir } from './kartRetroRoad.js';
import { groveTile } from './kartGroveSprite.js';
import { REFLECTION,sceneEffects } from '../sceneOptics.js';

// Surface bands are attached to the same scanlines as the track. Only the
// ripples move in world time. The sky and its lighting are drawn by the game.
function band(ctx,rows,from,to,color,keep){
  ctx.fillStyle=color;
  ctx.beginPath();
  for(const entry of rows){
    if(keep&&!keep(entry))continue;
    const {a,b}=entry;
    for(const side of [-1,1]){
      ctx.moveTo(a.x+side*from*a.w,a.y-.31);
      ctx.lineTo(a.x+side*to*a.w,a.y-.31);
      ctx.lineTo(b.x+side*to*b.w,b.y+.31);
      ctx.lineTo(b.x+side*from*b.w,b.y+.31);
      ctx.closePath();
    }
  }
  ctx.fill();
}

const hills=new Set(['forest','castle','snow','ruins','voxel']);
const made=new Set(['industrial','clockwork','orbital','laboratory','nexus','city','stage']);
const even=s=>!(s.n&1);
const onLand=s=>!s.span||s.span.tunnel;

function verge(ctx,engine,scene,view){
  const {plan:p,strips}=scene;
  const {coastal,theme}=p;
  const grass=hills.has(theme),city=made.has(theme),snow=theme==='snow';
  const w=engine.width,h=engine.height,y=engine.getRaceCameraHorizon();
  const wash=ctx.createLinearGradient(0,y,0,h);
  wash.addColorStop(0,coastal?'#5ea7b8':grass?(snow?'#bacbd6':p.leaf):p.frame);
  wash.addColorStop(.46,coastal?'#207b94':city?p.stone:snow?'#87aec1':grass?'#345840':p.stone);
  wash.addColorStop(1,coastal?'#133e5a':city?'#121832':snow?'#3b627b':grass?'#1a3e39':p.frame);
  ctx.save();
  ctx.fillStyle=wash;
  ctx.fillRect(0,y,w,h-y+1);
  // Longitudinal courses run under the piers. Don't paint dry ground
  // across a bridge, or replace its rails with a pavement.
  if(coastal){
    band(ctx,strips,1,1.58,'#123f5b88');
    band(ctx,strips,1.58,2.14,'#287e9270');
    band(ctx,strips,1.24,6.8,'#a2f6fd11',even);
  }else if(city){
    band(ctx,strips,1,7,'#849dc01f',s=>even(s)&&onLand(s));
    for(const k of [1.32,1.77,2.23,2.8,3.55,4.42]){
      band(ctx,strips,k,k+.012,'#000f22a0',onLand);
      band(ctx,strips,k+.012,k+.022,'#daf5ff47',onLand);
    }
    band(ctx,strips,1.26,1.36,p.stone,onLand);
    band(ctx,strips,1.26,1.285,'#b4d7f161',onLand);
  }else{
    band(ctx,strips,1.3,6.8,'#090c2b19',s=>even(s)&&onLand(s));
    band(ctx,strips,1,1.46,grass?'#14263652':'#46192b4b',onLand);
    band(ctx,strips,1.45,1.52,'#d7c59357',onLand);
  }
  for(const {a,b,n,span} of strips){
    if(!coastal&&span&&!span.tunnel)continue;
    if(city){
      ctx.fillStyle='#06132696';
      ctx.fillRect(0,a.y,w,.5+2*a.t);
      ctx.fillStyle='#f0fbff26';
      ctx.fillRect(0,a.y+.6+2*a.t,w,.5+a.t);
    }
    // A row's highlights have fixed addresses. Extra subdivisions at
    // bridge ribs cannot alter the colour of the neighbouring row.
    const spacing=coastal?14:7;
    for(const side of [-1,1]){
      for(let j=0;j<spacing;j++){
        const key=(Math.imul(n*131+j*937+side*1217+p.seed,1597334677)>>>0);
        const t=(key%89)/89;
        const x=a.x+(b.x-a.x)*t,v=a.y+(b.y-a.y)*t,r=a.w+(b.w-a.w)*t;
        const d=1.28+((key>>>16)%269)/75;
        const u=x+side*d*r;
        if(u< -90||u>w+90)continue;
        if(coastal){
          const q=Math.sin(view.time*1.74+key%71);
          ctx.fillStyle=j%3?'#aaf4fe5d':'#d0fffec4';
          ctx.fillRect(u+q*r*.047,v,2+(j%8+3)*r*.025,.65+r*.006);
          if(!(j%4)){
            ctx.fillStyle='#08334335';ctx.fillRect(u-r*.04,v-r*.02,r*.23,1+r*.01);
          }
        }else if(city){
          ctx.fillStyle=j%2?'#00051c39':'#e5e2ff23';
          ctx.fillRect(u,v,.5+r*.034,.45+r*.007);
        }else{
          ctx.fillStyle=(j%3?'#081a324e':'#f6ffcc3b');
          const q=r*(.015+.009*(j%4));
          ctx.fillRect(u,v,q*(grass?.67:1.75),q*(grass?.94:.43));
          if(grass)ctx.fillRect(u+q*.5,v-q*.56,q*.34,q*1.31);
        }
      }
    }
  }
  const bank=s=>coastal||onLand(s);
  band(ctx,strips,1.07,1.228,'#071c3079',bank);
  band(ctx,strips,1.08,1.174,p.stone,bank);
  band(ctx,strips,1.08,1.164,p.frame,s=>bank(s)&&even(s));
  band(ctx,strips,1.062,1.095,'#101e31',bank);
  band(ctx,strips,1.085,1.092,'#f3ffffbb',bank);
  band(ctx,strips,1.156,1.161,'#acddff6a',bank);
  ctx.restore();
}

function oval(c,x,y,rx,ry,color){
  c.fillStyle=color;
  c.beginPath();
  c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
  c.fill();
}
function footing(c,x,y,w,view,pier){
  const p=view.plan;
  const r=w*.52;
  if(p.coastal){
    oval(c,x,y+r*.09,r*1.26,r*.181,'#c4fff772');
    oval(c,x,y+r*.075,r*1.19,r*.168,'#154564ba');
    oval(c,x,y+r*.06,r*.96,r*.118,'#88f8ea66');
  }else{
    oval(c,x-r*.21,y+r*.048,r*1.27,r*.222,'#03152c30');
    oval(c,x-r*.1,y+r*.026,r*1.09,r*.175,'#07112a55');
  }
  if(pier){
    if(p.coastal){
      for(const d of [-.79,-.49,.49,.79]){
        c.fillStyle='#1f2c44';c.fillRect(x+(d-.06)*r,y,r*.12,r*.17);
        c.fillStyle=p.frame;c.fillRect(x+(d-.016)*r,y,r*.064,r*.138);
      }
    }
    c.fillStyle=p.stone;c.fillRect(x-r,y-r*.072,2*r,r*.18);
    c.fillStyle=p.frame;c.fillRect(x-r,y-r*.064,2*r,r*.052);
    c.fillStyle='#dfd39d';c.fillRect(x-r,y-r*.064,2*r,Math.max(1,r*.019));
    for(const k of [-.94,-.63,.66,.91]){
      c.fillStyle='#101826bf';
      c.fillRect(x+r*k,y-r*.035,r*.051,r*.143);
    }
  }
  oval(c,x,y,r*(pier?.85:.57),r*.087,'#0713269c');
}

// Subdivide only the reflection. The sprite, the waterline and its pivot
// remain fixed even when motion is enabled or the wake crosses a bend.
function reflection(c,image,source,x,y,w,h,view,sign=1){
  if(!view.mirror||!image||w<10)return;
  const [sx,sy,sw,sh]=source;
  const fade=c.globalAlpha;
  c.save();
  c.translate(x,y);
  c.scale(sign,-.58);
  const steps=h>115?9:5;
  for(let i=0;i<steps;i++){
    const t=i/steps,u=(i+.94)/steps;
    c.globalAlpha=fade*(1-t)*.35;
    const wave=Math.sin(view.time*2.35+11*t+x*.013)*w*(.012+t*.058);
    c.drawImage(image,sx,sy+sh*(1-u),sw,sh*(u-t),-w*.5+wave,-h*u,w,h*(u-t));
  }
  c.restore();
}

function stampBuilding(c,{site,pic,inner,y,size,alpha,view}){
  const h=pic.height*size,w=h*pic.aspect,x=inner+site.sign*w*.5;
  const source=[2,2,188,188];
  c.save();
  c.globalAlpha*=alpha;
  footing(c,x,y,w,view,true);
  c.drawImage(pic.canvas,...source,x-w*.5,y-h,w,h);
  if(view.night>.005){
    c.globalAlpha*=view.night;
    c.drawImage(pic.night,...source,x-w*.5,y-h,w,h);
  }
  c.restore();
}
function stampLandmark(c,{view,entry,engine}){
  const {landmark,projection}=entry;
  const {x,y,width}=projection;
  footing(c,x,y,width,view,false);
  engine.drawUniverseLandmark2D(c,landmark,projection);
}
function stampGrove(c,{view,x,y,h}){
  footing(c,x,y,h*.511,view,false);
}

// Paint the water pass before the road or any actors. The actual outline
// of the curved bridge deck then masks the water right up to both verges.
function waterPass(c,stamps,view){
  for(const stamp of stamps){
    if(stamp.pic){
      const {inner,site,size,pic,y}=stamp;
      const h=pic.height*size,w=h*pic.aspect;
      const image=view.night>.5?pic.night:pic.canvas;
      c.save();
      c.globalAlpha*=stamp.alpha;
      reflection(c,image,[2,2,188,188],inner+site.sign*w*.5,y,w,h,view);
      c.restore();
    }else if(stamp.paint===stampGrove){
      const {n,x,y,h,sign}=stamp;
      const pic=groveTile(view.plan,n%6,c.canvas?.ownerDocument);
      reflection(c,pic,[0,0,256,244],x,y,h*256/222,h*244/222,view,sign);
    }
  }
}

export function paintQuays(ctx,engine,scene,fronts,portrait){
  const {plan,ornaments}=scene;
  const motion=globalThis.document?.documentElement?.dataset?.gameMotion;
  const still=motion==='reduced'||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const view={plan,night:retroAir(engine)?.night||0,time:still?0:engine.time,mirror:plan.coastal&&Boolean(sceneEffects()&REFLECTION)};
  verge(ctx,engine,scene,view);
  const {horizon,eye,range}=cameraDepth(engine);
  const tail=[];
  // Use exactly the grove station, size and species on that piece of road.
  // Place its contact shadow immediately below its existing sprite.
  for(const stamp of ornaments){
    const {slot,p,gap}=stamp;
    if(slot==null||p.t<=.07)continue;
    const sign=slot%2?1:-1;
    const n=slot*41+plan.seed+(sign>0?13:0);
    const x=p.x+sign*p.w*(1.46+(n%13)*.045);
    const h=p.w*(.61+(n%17)*.034);
    if(x+h*.91<0||x-h*.91>engine.width)continue;
    tail.push({gap:gap+.0001,paint:stampGrove,view,x,y:p.y,h,n,sign});
  }
  for(const entry of engine.getUniverseLandmarkProjections()){
    const depth=((entry.projection.y-horizon)/range)**(1/1.65);
    const gap=510*(eye-depth);
    const p=engine.projectRallyRoad(gap,0);
    if(!p)continue;
    const proj=entry.projection;
    const side=proj.lateral>=0?1:-1;
    const limit=engine.getRearRoadHalfWidth(p.t)+proj.width*.55+5;
    proj.x=p.x+side*Math.max(limit,side*(proj.x-p.x));
    tail.push({gap,paint:stampLandmark,engine,view,entry});
  }
  for(const item of fronts){
    const pic=portrait(item.site);
    if(pic)tail.push({...item,paint:stampBuilding,pic,view});
  }
  if(tail.length){
    if(view.mirror)waterPass(ctx,tail,view);
    ornaments.push(...tail);
    ornaments.sort((a,b)=>b.gap-a.gap);
  }
}
