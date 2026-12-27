import { laneX,laneY,laneTile } from './mosaicLaneGrid.js';

export const laneSize = [1200,792];
export const wide = s => s.room<0?26:46;
export function lanePoint(s,p) {
  const size=wide(s);
  return [600+(laneX(p)-laneY(p))*size,448+(laneX(p)+laneY(p)-22)*size/2];
}
export function lanePick(s,x,y) {
  const size=wide(s);
  const a=Math.round(11+(x-600)*.5/size+(y-448)/size);
  const b=Math.round(11-(x-600)*.5/size+(y-448)/size);
  if(a<1 || b<1 || a>21 || b>21) return null;
  return laneTile(a,b);
}
