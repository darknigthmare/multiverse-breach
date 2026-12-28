// The volume is drawn into the same free region as the ordinary sprite.
// Grow around its existing sway point only when there is space in the
// measured dock. Leave the reticle, side clearances and simulation alone.
export function gauntletPlacement(width,height,box,layout) {
  if(!box||box.region==='lateral')return box;
  const bottom=box.y+box.h, center=box.x+box.w/2;
  const area=layout?.lower?.find(r=>box.x>=r.x-.01&&box.x+box.w<=r.x+r.w+.01
    &&box.y>=r.y-.01&&Math.abs(bottom-r.y-r.h)<.01);
  if(layout&&!area)return box;
  const units=layout?.unitsPerCssPixel||1;
  const edge=area?bottom:height;
  const space=area?area.h:height*.39;
  const span=area?area.w:width;
  const h=Math.max(box.h,Math.min(266*units,height*.39,space,width*.46,span*7/8));
  const w=h*8/7;
  const left=area?.x??0;
  const x=Math.max(left,Math.min(center-w/2,left+span-w));
  return {...box,x,y:edge-h,w,h,scale:h/140};
}

// A sleeve should come out of the lower edge when the player opens space
// between the two HUD panels. Prefer this opening if the hand remains large
// and close to the reticle, even if a panel would support a larger image.
export function wristSeat(width,height,box,layout){
  if(!box||!layout?.lower?.length||box.region!=='lower')return box;
  const edge=height-layout.safeArea*layout.unitsPerCssPixel;
  const desired=Math.max(box.h,(height-edge)*4);
  if(Math.abs(box.y+box.h-edge)<.01&&box.h>=desired)return box;
  const aim=width/2;
  let best=box;
  for(const area of layout.lower){
    if(Math.abs(area.y+area.h-edge)>.01||area.x>aim||area.x+area.w<aim)continue;
    const h=Math.min(desired,area.h,area.w*7/8);
    if(h<box.h*.74)continue;
    const w=h*8/7;
    const center=box.x+box.w/2;
    const x=Math.max(area.x,Math.min(center-w/2,area.x+area.w-w));
    if(Math.abs(x+w/2-aim)>Math.max(w*.36,width*.045))continue;
    if(best===box||h>best.h)best={...box,x,y:edge-h,w,h,scale:h/140};
  }
  return best;
}

// Only the unmarked cuff may enter the safety margin. Keep the status bar
// on its old baseline and leave reticle and projected world coordinates alone.
// A panel-backed hand seats against the panel, including on narrow screens.
export function frameWrist(height,box,layout){
  const limit=box.y+box.h;
  let lip=height;
  if(layout){
    if(!layout.panels)return {image:box,docked:height-limit>1};
    for(const panel of layout.panels){
      if(panel.x>=box.x+box.w||panel.x+panel.w<=box.x||panel.y<limit-.01)continue;
      lip=Math.min(lip,panel.y);
    }
  }
  const extension=lip-limit;
  if(extension<.01||extension>box.h*.27)return {image:box,docked:height-limit>1};
  return {image:{...box,y:lip-box.h},docked:height-lip>1};
}

export function paintGauntletMeter(ctx,view,docked) {
  const dry=view.phase==='empty',light=dry?'#ff8b67':view.color;
  const y=docked?130:129;
  // A low enamel sill closes the cut at the HUD. With no dock, the
  // gauntlet continues through the viewport edge behind the smaller meter.
  if(docked) {
    ctx.fillStyle='#061320';
    ctx.fillRect(6,y+5,148,5);
    ctx.fillRect(14,y+3,132,2);
    ctx.fillStyle='#37647c';
    ctx.fillRect(14,y+3,132,1);
    ctx.fillStyle='#9fb6bf';
    ctx.fillRect(7,y+6,21,1);ctx.fillRect(132,y+6,21,1);
    ctx.fillStyle=light;
    ctx.fillRect(12,y+7,11,1);ctx.fillRect(137,y+7,11,1);
  }
  ctx.fillStyle='#07101c';
  ctx.fillRect(34,y,92,9);
  ctx.fillRect(30,y+2,100,5);
  ctx.fillStyle='#b89a6f';
  ctx.fillRect(34,y+1,2,7);ctx.fillRect(124,y+1,2,7);
  ctx.fillStyle='#2e475b';
  ctx.fillRect(39,y+2,82,5);
  ctx.fillStyle=light;
  if(dry){
    for(let i=0;i<5;i++)ctx.fillRect(41+i*18,y+3,6,3);
  } else {
    ctx.fillRect(40,y+3,80*view.readyFraction,3);
    ctx.fillStyle='#08192b';
    for(let i=56;i<=104;i+=16)ctx.fillRect(i,y+2,1,5);
  }
}
