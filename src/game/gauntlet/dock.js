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
