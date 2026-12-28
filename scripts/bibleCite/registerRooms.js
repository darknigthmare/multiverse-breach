import { glassGuide,glassStart,glassStep,glassAction } from '../../src/game/watch/glassTour.js';
import { glassPieces,restoredGlass } from '../../src/game/watch/glassPieces.js';
import { craftName } from '../../src/game/watch/shopFloor.js';
import { monumentSize } from '../../src/game/watch/monumentSize.js';
import { roomPlan } from '../../src/game/watch/roomPlans.js';
import { tourGuide,tourStart,tourAction,tourStep } from '../../src/game/watch/roomTour.js';
import { watchStep,watchSolution,watches } from '../../src/game/watch/round.js';
import { displayLabels } from '../../src/game/watch/roomLabels.js';

function surveyArtisans(room){
  const walk=glassGuide(room),calls=[];
  let state=glassStart(room);
  for(let n=0;n<walk.length;n++){
    if('abcdE'.includes(walk[n]))calls.push([n,glassAction(room,state)]);
    state=glassStep(room,state,walk[n]);
  }
  const {mark,panels}=glassPieces(room);
  const benches=panels.map(({item,tile,at,face,sides})=>({item,name:craftName[item],tile,at,face,sides}));
  const restored=restoredGlass(room,state.lit);
  if(!state.finish||state.misses||calls.length!==5||mark.some((row,j)=>row!==restored[j])){
    throw Error('Unfinished window in '+room.world);
  }
  return {walk,calls,benches};
}

// Keep the input log, rather than a second copy of the simulation. The
// register interpolates nothing. A frame ends on a real game action.
export function surveyRooms(plan){
  return plan.posts.map((post,index)=>{
    const room=roomPlan(plan,post),walk=tourGuide(room),calls=[];
    const dials=watchSolution(post.code,post.start,post.goal),poses=[post.start];
    const {parts,gears,note}=watches[post.code];
    let state=tourStart(room);
    for(const [i,key] of Array.from(walk).entries()){
      if(key==='E')calls.push([i,tourAction(room,state)]);
      state=tourStep(room,state,key);
    }
    let s={at:post.at,index,inside:true,dials:post.start};
    for(const key of dials){
      s=watchStep(plan,s,key);
      poses.push(s.dials);
    }
    if(!state.finish||calls.length!==4||s.dials!==post.goal)throw Error('Incomplete workshop survey');
    const words=[0,1].map(lang=>displayLabels(plan,room,lang));
    return {
      lot:post.index+1,post:index,code:post.code,grid:room.map,cells:room.tiles.length,
      monument:monumentSize(post.prop),start:room.start,stops:room.stops,stock:room.card.stock,window:room.card.opening,
      artisans:surveyArtisans(room),walk,calls,dials,poses,gears,parts,note,notes:room.stops.map((_,i)=>words.map(w=>w.notes[i]))
    };
  }).sort((a,b)=>a.lot-b.lot);
}
