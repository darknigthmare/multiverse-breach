import { freeRegions } from './extinctionViewLayout.js';

const screens=new WeakMap();
const contain=(v,a,b)=>Math.max(a,Math.min(v,b));

// Keep an arrow's original point of reference at the reticle. The plates
// themselves can move around the directive, radar and touch controls.
export function cueBoard(layout,radar){
  const {width:w,height:h,safeArea,panels,unitsPerCssPixel:u}=layout;
  const pad=2*u,side=safeArea*u,top=(safeArea+56)*u;
  const occupied=panels.map(b=>({x:b.x-pad,y:b.y-pad,w:b.w+2*pad,h:b.h+2*pad}));
  if(radar?.radius>0){
    const r=radar.radius+pad;
    occupied.push({x:radar.x-r,y:radar.y-r,w:2*r,h:2*r});
  }
  occupied.push({x:w/2-26,y:h/2-26,w:52,h:52});
  const base={x:side,y:top,w:w-2*side,h:h-top-side};
  const scale=Math.min(w/234,Math.max(.74,Math.min(1.4,u)));
  const warn=Math.min(w/150,Math.max(.8,Math.min(1.35,u)));
  const first=freeRegions(base,occupied);
  const variants=[];
  function place(areas,width,height,k,target,along=0){
    let best=null,score=Infinity;
    for(const r of areas){
      const size=Math.min(k,r.w*1.35/width,r.h/height);
      if(size<k*.55)continue;
      const sx=Math.min(size,r.w/width);
      const a=width*sx,b=height*size;
      const x=contain((w-a)/2,r.x,r.x+r.w-a);
      const y=along<0?r.y:along>0?r.y+r.h-b:contain(target-b/2,r.y,r.y+r.h-b);
      const distance=Math.hypot((x+a/2-w/2)*.7,y+b/2-target);
      const cost=distance+(1-size/k)*410*u+(1-sx/size)*130*u+(y>=h/2?51*u:0);
      if(cost<score){score=cost;best={x,y,w:a,h:b,scale:size,sx};}
    }
    return best;
  }
  function reserve(areas,box){
    if(!box)return areas;
    const rect={x:box.x-pad,y:box.y-pad,w:box.w+2*pad,h:box.h+2*pad};
    return areas.flatMap(area=>freeRegions(area,[rect]));
  }
  // The warning is painted separately, after the strike. Give it the same
  // position in all variants. Reuse these four solutions across frames.
  // A portrait HUD can leave just enough height for the strike and the
  // champion. Share the reticle row laterally with the smaller warning.
  const band=first.find(r=>r.x<=w/2&&r.x+r.w>=w/2&&r.y+r.h<=h/2-26+.01);
  const sideWarning=w<h&&(!band||band.h<83*u)&&
    place(first.filter(r=>r.y<=h/2&&r.y+r.h>=h/2),130,24,warn,h/2);
  const alert=sideWarning||place(first,130,24,warn,h/2-22-14*warn);
  const afterAlert=reserve(first,alert);
  for(let i=0;i<4;i++){
    const areas=i&1?afterAlert:first;
    const target=h/2-24-(i&1?52:20)*scale;
    let strike=i&2?place(areas,208,27,scale,target-.5*scale):null;
    let boss=place(reserve(areas,strike),208,25,scale,(strike?.y??target+13*scale)-16*scale);
    if((i&2)&&(!boss||!strike)){
      // Preserve room for both plates when the central band is very short.
      for(const k of [.9,.8,.7]){
        const lower=place(areas,208,27,scale*k,target,1);
        if(!lower)continue;
        const upper=place(reserve(areas,lower),208,25,scale,target-28*scale);
        if(upper){strike=lower;boss=upper;break;}
      }
    }
    variants.push({strike,boss,alert:i&1?alert:null});
  }
  return variants;
}

export function assignCueBoard(canvas,layout,radar){
  if(layout)screens.set(canvas,{width:layout.width,height:layout.height,rows:cueBoard(layout,radar)});
  else screens.delete(canvas);
}

export function cueFrame(canvas,alert,pending){
  const scene=screens.get(canvas);
  if(!scene||scene.width!==canvas.width||scene.height!==canvas.height)return null;
  return scene.rows[(alert?1:0)+(pending?2:0)];
}
