import { getMosaicCityLayout, MOSAIC_DISTRICT_SIZE } from './mosaicCityLayout.js';
import { getUniverseHubPlace } from './mosaicUniversePlaces.js';
import { getUniverseHubId } from './mosaicHubId.js';
import { drawMosaicDistrictPlan } from './mosaicCityTerrain.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { districtRoute } from './districtRpgSites.js';
import { watchForecast } from './watchCampaign.js';

export function drawWatchBase(ctx,world){
  const district={id:getUniverseHubId(world),universe:world,place:getUniverseHubPlace(world),...MOSAIC_DISTRICT_SIZE};
  ctx.save();
  ctx.scale(960/district.worldW,600/district.worldH);
  drawMosaicDistrictPlan(ctx,district,getMosaicCityLayout(district),{thumbnail:true});
  ctx.restore();
}

export function paintWatch(ctx,base,plan,s,selected,outfit){
  const {world,site}=plan;
  const gold='#ffd585',mint='#7bffdd',ink='#071525';
  const position=([x,y])=>[x/3,y/3];
  const points=districtRoute(world)[4].map(position);
  if(s?.route)points.reverse();
  const f=s && watchForecast(plan,s);
  const index=!s?0:s.leg===2?4:2*s.leg+Math.min(2,2*s.step/(f?.target||22));
  ctx.save();
  ctx.drawImage(base,0,0);
  ctx.fillStyle='#06101b68';ctx.fillRect(0,0,960,600);
  ctx.lineJoin=ctx.lineCap='round';
  ctx.beginPath();
  points.forEach(([x,y])=>ctx.lineTo(x,y));
  ctx.strokeStyle=ink;ctx.lineWidth=16;ctx.stroke();
  ctx.setLineDash([14,12]);ctx.strokeStyle=mint;ctx.lineWidth=6;ctx.stroke();ctx.setLineDash([]);
  points.forEach(([x,y],j)=>{
    ctx.fillStyle=ink;ctx.strokeStyle=j<=index?mint:'#abbedb';ctx.lineWidth=5;
    ctx.beginPath();ctx.arc(x,y,j%2?10:17,0,2*Math.PI);ctx.fill();ctx.stroke();
    if(j<=index){ctx.fillStyle=mint;ctx.fillRect(x-5,y-5,10,10);}
  });
  const a=Math.min(3,Math.floor(index)),p=points[a],q=points[a+1];
  const x=p[0]+(index-a)*(q[0]-p[0]),y=p[1]+(index-a)*(q[1]-p[1]);
  // The actual relay positions are distinct from the five walking points.
  site.nodes.forEach((node,k)=>{
    const place=plan.places.find(v=>v[0]===node.place[0]);
    const [px,py]=position(place.slice(2));
    const on=selected===k,bound=s?.bound.includes(k);
    ctx.save();ctx.translate(px,py);
    ctx.strokeStyle=ink;ctx.lineWidth=7;
    ctx.fillStyle=bound?mint:on?gold:f?.next===k?gold:'#d5ebff';
    ctx.beginPath();ctx.moveTo(-34,0);ctx.lineTo(0,-34);ctx.lineTo(34,0);ctx.lineTo(0,34);ctx.closePath();
    ctx.fill();ctx.stroke();
    if(on) {ctx.strokeStyle=gold;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,43,0,Math.PI*2);ctx.stroke();}
    ctx.fillStyle=ink;ctx.font='900 30px system-ui';ctx.textAlign='center';
    ctx.fillText(bound?'✓':k+1,0,10);
    ctx.restore();
  });
  ctx.translate(Math.max(48,Math.min(x,912)),Math.max(57,y-48));ctx.scale(1.38,1.38);paintScout(ctx,outfit);ctx.restore();
}
