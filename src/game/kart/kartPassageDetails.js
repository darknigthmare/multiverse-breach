import { mergePlaced } from './kartMeshPrimitives.js';
import { project,distanceFromTrack } from './kartTopography.js';
import { propFrame } from './kartPropSprite.js';
import { mixColor as mix } from '../watch/mesh.js';
import { passageSeal,gleam,gild,plank,face } from './kartWorkEmblem.js';
import { vaultMouth } from './kartVaultDetails.js';
import { vaultPanels,retroPanels } from './kartVaultInlay.js';
import { pierMouth,pierRails } from './kartPierDetails.js';

function passagePaint(plan,colors,accent){
  const pale=mix(colors.trim,'#fff8dd',.43);
  const gold=mix(colors.brass,plan.frame,.163);
  return {
    frame:face(plan.frame),stone:face(plan.stone),masonry:face(mix(colors.stone,colors.trim,.38)),
    ink:mix(colors.ink,'#030915',.43),light:gleam(mix(accent,colors.mint,.27)),
    flame:gleam(mix(colors.amber,'#ffd688',.29)),trim:face(mix(pale,colors.brick,.341)),silk:pale,
    gold:gild(gold),copper:gild(mix(gold,colors.ink,.46)),glass:mix(colors.sky,'#8de6ed',.63),
    wood:plank(mix(plan.frame,'#624134',.63)),leaf:plan.leaf,tip:plan.tip,foliage:mix(plan.leaf,colors.ink,.31)
  };
}

// A saved race may take both directions. The normal of each relief
// points away from the passage. Correct its height for the actual bank,
// but keep the seal rigid at the crown rather than bending it over the road.
export function setPassage(m,object,site,terrain,s){
  const u=site.span*.5*s;
  const [x,z]=project(site,u,0);
  const y=terrain(x,z),w=site.margin;
  const right=terrain(...project(site,u,-s*w))-y;
  const left=terrain(...project(site,u,s*w))-y;
  // At a hairpin the outward face is closer to the previous straight
  // than the pier itself. Fit the low part of each post into a safe
  // disk about its centre. Every point in that disk is at least 3.40
  // world units outside every lane, including the adjoining segments.
  const room=side=>distanceFromTrack(terrain.plan,...project(site,u,-s*w*side))-terrain.plan.half-3.4;
  const roomLeft=room(-1),roomRight=room(1);
  const a=object.positions;
  let maxLeft=0,maxRight=0;
  for(let i=0;i<a.length;i+=3){
    if(a[i+1]>52)continue;
    const r=(Math.abs(a[i])-w)**2+a[i+2]**2;
    if(a[i]>0)maxRight=Math.max(maxRight,r);else maxLeft=Math.max(maxLeft,r);
  }
  const fitLeft=Math.min(1,roomLeft/Math.sqrt(maxLeft)),fitRight=Math.min(1,roomRight/Math.sqrt(maxRight));
  const first=m.positions.length;
  mergePlaced(m,object,x,y,z,Math.atan2(s*site.tx,s*site.tz));
  for(let i=0;i<a.length;i+=3){
    const v=a[i],h=a[i+1];
    const f=Math.max(0,Math.min(1,(Math.abs(v)/w-.52)/.427));
    m.positions[first+i+1]+=f*(v>0?right:left);
    const adjust=(1-(v>0?fitRight:fitLeft))*Math.min(1,Math.max(0,(67-h)/15));
    if(adjust>0){
      const offset=s*adjust*(v-Math.sign(v)*w),inset=s*adjust*a[i+2];
      m.positions[first+i]-=site.tz*offset+site.tx*inset;
      m.positions[first+i+2]+=site.tx*offset-site.tz*inset;
    }
  }
}

// The low-cost camera caches an orthographic sprite of the same model,
// with the road origin retained as its pivot, including the open arch.
function cutout(m,doc){
  if(!doc?.createElement)return null;
  const canvas=doc.createElement('canvas'),ctx=canvas.getContext('2d');
  if(!ctx?.createImageData||!ctx.putImageData)return null;
  const size=512;
  const img=propFrame(m,size,0,null,0);
  if(!img)return null;
  let left=Infinity,right=-Infinity,low=Infinity,top=-Infinity;
  for(let i=0;i<m.positions.length;i+=3){
    left=Math.min(left,m.positions[i]);right=Math.max(right,m.positions[i]);
    low=Math.min(low,m.positions[i+1]);top=Math.max(top,m.positions[i+1]);
  }
  canvas.width=canvas.height=size;
  const pixels=ctx.createImageData(size,size);
  pixels.data.set(img.rgba);ctx.putImageData(pixels,0,0);
  return {canvas,left,top,width:right-left,height:top-low,size};
}

export function quarterPassages(track,plan,paint){
  const seal=passageSeal(track.universe);
  if(!seal)return null;
  const p=passagePaint(plan,paint,track.environment.accent);
  const canvasPaint=new Map();
  const kit={bridge:{site:plan.bridge,make:pierMouth},tunnel:{site:plan.tunnel,make:vaultMouth}};
  return {
    seal,
    model(kind){const item=kit[kind];return item.make(item.site,p,seal);},
    mount(m,kind,terrain){
      const {site}=kit[kind],model=this.model(kind);
      for(const s of [-1,1])setPassage(m,model,site,terrain,s);
      if(kind==='tunnel')vaultPanels(m,site,terrain,p);
      if(kind==='bridge'){
        const at=(u,v,h)=>{
          const [x,z]=project(site,u,v);
          return [x,terrain(x,z)+h,z];
        };
        pierRails(m,site,at,p);
      }
    },
    stamp(ctx,stamp){
      const {span,rib}=stamp;
      retroPanels(ctx,stamp,p,canvasPaint);
      if(rib.clipped||rib.i!==0&&rib.i!==span.steps)return;
      const key=span.tunnel?'tunnel':'bridge',item=kit[key];
      if(item.cut===undefined)item.cut=cutout(this.model(key),ctx.canvas?.ownerDocument);
      if(!item.cut)return;
      const {canvas,left,top,width,height,size}=item.cut;
      const {x,y,w}=rib.p;
      const sx=(span.tunnel?1.124:1.118)*w/item.site.margin;
      const sy=w*(span.tunnel?.0145:.01564);
      ctx.drawImage(canvas,2,2,size-5,size-5,x+sx*left,y-sy*top,sx*width,sy*height);
    }
  };
}
