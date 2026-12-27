import {originalHorizons,paintOriginalHorizon,horizonLayers} from '../../src/game/originalHorizons.js';
import {lanesFor} from '../../src/game/mosaicLanes.js';
import {arcadePlan} from '../../src/game/mosaicArcades.js';
import {interiorFor} from '../../src/game/mosaicInterior.js';
import {paintLaneFloor,paintLaneArchitecture} from '../../src/game/mosaicLanesArt.js';
import {originalWalk} from '../../src/game/mosaicOriginalWalks.js';

export const catalogue=Object.entries(originalHorizons).map(([world,spec])=>({
  world,...spec,notes:originalWalk(world)
}));
function make(w,h,scale=1){
  const element=document.createElement('canvas');
  element.width=w*scale;element.height=h*scale;
  const c=element.getContext('2d',{willReadFrequently:true});
  c.scale(scale,scale);
  return c;
}
const encode=ctx=>ctx.canvas.toDataURL().split(',')[1];

export function inspect(world,hd=false){
  const plan=lanesFor(arcadePlan(interiorFor(world)));
  const scale=hd?2:1,assets={},state={room:-1,done:0};
  const sheet=make(864,288,scale),street=make(1200,792);
  paintOriginalHorizon(sheet,world);
  paintLaneFloor(street,plan,state);
  paintLaneArchitecture(street,plan,state);
  const stack=make(864,288,scale);
  const {width:w,height:h}=sheet.canvas;
  let hash=0,box,ink;
  const all=encode(sheet);
  if(hd)assets['00-vue']=all;
  for(const [i,layer] of horizonLayers.entries()) {
    const view=make(864,288,scale);
    paintOriginalHorizon(view,world,layer);
    const data=view.getImageData(0,0,w,h).data;
    let x0=w,y0=h,x1=0,y1=0,count=0;
    for(let n=0;n<data.length;n+=4)if(data[n+3]){
      const x=(n>>2)%w,y=Math.floor((n>>2)/w);
      x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);count++;
      if(layer==='monument')hash=Math.imul(hash^n,37)+data[n]>>>0;
    }
    if(!count || (layer==='sky')!==(count===w*h))throw Error('Incorrect extent '+layer+' / '+world);
    if(layer==='monument'){
      box=[x0,y0,x1,y1];ink=count;
      if(x0===0||x1===w-1||y0===0||y1===h-1||count<3000*scale*scale)throw Error('Clipped or empty '+world+' '+box);
    }
    stack.drawImage(view.canvas,0,0,864,288);
    if(hd)assets['0'+(i+1)+'-'+layer]=encode(view);
  }
  const a=stack.getImageData(0,0,w,h).data,b=sheet.getImageData(0,0,w,h).data;
  let sum=0;
  for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i]);
  if(sum/a.length>1)throw Error('Non-composable planes '+world);
  return {sheet:all,street:encode(street),assets,hash,box,ink};
}
export function contact(first) {
  const c=make(1260,720);
  c.fillStyle='#0c1525';c.fillRect(0,0,1260,720);
  for(let i=0;i<6 && i+first<catalogue.length;i++){
    const item=catalogue[i+first];
    const x=12+624*(i%2),y=8+238*Math.floor(i/2);
    c.setTransform(.7,0,0,.7,x,y);
    paintOriginalHorizon(c,item.world);
    c.resetTransform();c.fillStyle='#ffdc9e';c.font='15px system-ui';c.fillText(item.world+'    ·    '+item.fr,x,y+223);
  }
  return encode(c);
}
