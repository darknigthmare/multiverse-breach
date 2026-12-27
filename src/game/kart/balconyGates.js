// Every stop belongs to a frontage on this course. Moving a marker away
// from a bend can make two changes of lane too close together. Minimise
// over the nine stops together, keeping a clear approach to the line.
function placeTargets(sites,metrics){
  const {cumulative,segmentLengths,totalLength}=metrics;
  let previous=null;
  for(const site of sites){
    const choices=[];
    for(const [index,start] of cumulative.entries()){
      const end=start+segmentLengths[index],padding=18;
      const left=Math.max(start+padding,site.d-60,42);
      const right=Math.min(end-padding,site.d+60,totalLength-28);
      if(right<left)continue;
      const ideal=Math.min(right,Math.max(left,site.d));
      for(const d of [left,ideal,right]){
        const price=(site.d-d)**2;
        if(!previous)choices.push({price,path:[{d,index}]});
        else{
          let best=Infinity,from;
          for(const row of previous){
            const gap=d-row.path.at(-1).d;
            if(gap<86)continue;
            const score=row.price+price+Math.max(0,116-gap)**2*6;
            if(score<best){best=score;from=row;}
          }
          if(from)choices.push({price:best,path:[...from.path,{d,index}]});
        }
      }
    }
    if(!choices.length)return null;
    previous=choices;
  }
  return previous.sort((a,b)=>a.price-b.price)[0]?.path;
}

export function balconyGates(track,sites){
  if(sites?.length!==9)return [];
  const {roadWidth,waypoints,pathMetrics}=track;
  const {cumulative,segmentLengths}=pathMetrics;
  const path=placeTargets(sites,pathMetrics);
  if(!path)return [];
  return path.map(({d,index},id)=>{
    const a=waypoints[index],b=waypoints[(index+1)%waypoints.length];
    const tx=(b.x-a.x)/segmentLengths[index],tz=(b.y-a.y)/segmentLengths[index];
    const delta=d-cumulative[index],block=sites[id].block;
    const lane=block.outbound?-1:block.returning?1:0;
    const offset=roadWidth*.233*lane;
    return {id,index,d,lane,block,tx,tz,angle:Math.atan2(tz,tx),
      x:a.x+delta*tx-offset*tz,y:a.y+delta*tz+offset*tx,radius:roadWidth*.162};
  });
}

// Interpolate the actual axle crossing between physics ticks. Projection
// on the connected path disambiguates intersections. Never count a jump
// due to recovery, a backwards crossing or a nearby parallel section.
export function balconyCrossing(gate,from,to,progress){
  if(Math.abs(gate.d-progress)>=80)return null;
  const dx=to.x-from.x,dy=to.y-from.y;
  if(dx*dx+dy*dy>32**2)return null;
  const forward=dx*gate.tx+dy*gate.tz;
  const gap=(gate.x-from.x)*gate.tx+(gate.y-from.y)*gate.tz;
  if(!(gap>0&&forward>=gap))return null;
  const deviation=(from.y-gate.y+dy*gap/forward)*gate.tx-(from.x-gate.x+dx*gap/forward)*gate.tz;
  const fraction=Math.abs(deviation)/gate.radius;
  return {deviation,points:fraction>1?0:Math.max(1,Math.round(100*(1-fraction)))};
}

// Steering is blind to the contract. The player chooses the line. Measure
// a tangent across the bend to avoid a sudden reversal at a waypoint.
export function balconySteering(kart,road,turn){
  const a=this.getTrackPointAhead(road,21);
  const target=this.getTrackPointAhead(road,46);
  const b=this.getTrackPointAhead(road,71);
  const dx=b.x-a.x,dy=b.y-a.y;
  const offset=this.track.roadWidth*.24*turn/(Math.hypot(dx,dy)||1);
  const desired=Math.atan2(target.y+offset*dx-kart.y,target.x-offset*dy-kart.x);
  const delta=desired-kart.angle;
  return Math.max(-1,Math.min(1,Math.atan2(Math.sin(delta),Math.cos(delta))*2.4));
}
