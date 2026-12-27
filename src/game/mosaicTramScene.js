import { laneDelta,laneTile } from './mosaicLaneGrid.js';
import { lanePoint } from './mosaicLaneProjection.js';
import { ink,cream,honey,mint,line,poly,oval,halo } from './mosaicLaneStructure.js';
import { paintTram } from './mosaicTramArt.js';

export const streetPoint=at=>lanePoint({room:-1},at);
const travel=84,dwell=600;
const steps=Object.entries(laneDelta);
export function rideFrame(run,ms) {
  const {path,visits}=run;
  let passed=0,dist=0,onboard=[],next=null,atStop=false;
  for(const visit of visits){
    const time=(visit.distance-dist)*travel;
    if(ms<time){
      dist+=ms/travel;
      next=visit.stop;
      break;
    }
    ms-=time;
    dist=visit.distance;
    passed++;
    onboard=visit.onboard;
    if(ms<dwell && visit.stop.id){
      atStop=true;
      next=visit.stop;
      break;
    }
    ms-=dwell;
  }
  const i=Math.max(0,Math.min(path.length-2,Math.floor(dist)));
  const at=path[i],to=path[i+1]??at;
  const heading=steps.find(([,d])=>at+d===to)?.[0]||'U';
  const [x,y]=streetPoint(at),[tx,ty]=streetPoint(to);
  return {x:x+(tx-x)*(dist-i),y:y+(ty-y)*(dist-i),heading,onboard,passed,atStop,next,
    distance:Math.floor(dist),done:passed===visits.length};
}
export function paintVehicle(c,plan,frame,size=1) {
  c.save();
  c.translate(frame.x,frame.y);
  c.scale(size,size);
  oval(c,0,3,44,14,ink+'91');
  halo(c,0,-13,50,honey,'75');
  paintTram(c,plan,frame.heading,frame.onboard);
  c.restore();
}
export function paintService(c,plan,lineData,run,preview=0){
  c.save();
  c.lineCap=c.lineJoin='round';
  // Route ink is a cartographic overlay, always visible over the rooftops.
  if(run.path.length>1){
    const points=run.path.map(streetPoint);
    line(c,ink+'e3',12,...points);
    line(c,mint,6,...points);
    c.setLineDash([2,14]);line(c,cream,2,...points);c.setLineDash([]);
  }
  if(preview && run.next.includes(preview)){
    const proposed=[lineData.stops[run.last].at,...lineData.legs[run.last][preview]].map(streetPoint);
    line(c,ink+'d4',9,...proposed);
    c.setLineDash([8,10]);line(c,honey,5,...proposed);c.setLineDash([]);
  }
  for(const [j,lane] of plan.works.entries()){
    const dy=lineData.direction[j+1];
    const y=[9,10,11].find(v=>lineData.tiles[laneTile(lane,v)]===String(j+1));
    const [x0,y0]=streetPoint(laneTile(lane,y));
    c.save();c.translate(x0-13,y0+6.5);c.rotate(Math.atan2(.5*dy,-dy));
    for(const i of [-8,5]){
      const points=[[i-3,-8],[i+5,0],[i-3,8]];
      line(c,ink,8,...points);line(c,cream,4,...points);
    }
    c.restore();
  }
  const [sx,sy]=streetPoint(plan.start);
  poly(c,ink,[sx-28,sy],[sx,sy-15],[sx+28,sy],[sx,sy+15]);
  line(c,honey,3,[sx-28,sy],[sx,sy-15],[sx+28,sy],[sx,sy+15],[sx-28,sy]);
  c.restore();
}
