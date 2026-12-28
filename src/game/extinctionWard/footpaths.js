import { getExtinctionWalkingRoute } from '../extinctionArena.js';

// The walking controller slides first along X, then along Y. A segment
// that only grazes a corner can therefore be clipped in mid-stride.
// Allow one full manual step at every corner, and reserve the launch pads
// as no-walk areas. Nothing here changes the playfield or its physics.
export const briefingStride=.1;
const margin=briefingStride+.005;
const padded=b=>({...b,x:b.x-margin,y:b.y-margin,w:b.w+2*margin,h:b.h+2*margin});

export function departureWalks(arena){
  if(!arena?.circles?.length)return [];
  const obstacles=arena.obstacles.map(padded);
  for(const pad of arena.boostPads)obstacles.push({...pad,height:.5});
  const walker={arena:{...arena,obstacles},px:0,py:0};
  return [...arena.circles,...arena.gates].map((goal,i)=>{
    const route=getExtinctionWalkingRoute(walker,goal);
    if(!route.length)return null;
    const steps=[[0,0]];
    let distance=0;
    for(const {wx,wy} of route){
      const [x,y]=steps.at(-1),length=Math.hypot(wx-x,wy-y);
      if(!length)continue;
      distance+=length;
      steps.push([wx,wy]);
    }
    return {id:String(goal.number??goal.id??i+1),steps,distance};
  });
}
