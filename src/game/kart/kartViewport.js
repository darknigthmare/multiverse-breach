// The race simulation is always 960 by 540. The HUD is measured in CSS
// pixels and has a separate canvas, even when WebGL lowers its resolution.
export function raceHudSize(width,height,ratio=1){
  const density=Math.min(Math.max(1,ratio||1),2,2560/width,1920/height,
    Math.sqrt(3200000/(width*height)));
  return {width:Math.max(1,Math.round(width*density)),height:Math.max(1,Math.round(height*density))};
}

export function fitRaceHud(canvas,ctx,engine,viewport,ratio){
  const w=viewport.width||engine.width,h=viewport.height||engine.height;
  const {width,height}=raceHudSize(w,h,ratio);
  if(canvas.width!==width)canvas.width=width;
  if(canvas.height!==height)canvas.height=height;
  ctx.setTransform(width/engine.width,0,0,height/engine.height,0,0);
}
