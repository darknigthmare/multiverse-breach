import { courtGlass } from './mosaicCourtGlass.js';
import { courtDrawing } from './mosaicCourtDrawings.js';
import { checkedPoints,identify } from './horizonSurvey.js';
import { laneCharts } from './districtDispatch/charts.js';
import { laneBrief } from './mosaicLanesStories.js';

import { laneWidth,laneTile,laneX,laneY,laneDelta } from './mosaicLaneGrid.js';
import { serviceScore } from './mosaicLaneTransit.js';
import { checkedTraverse,traverseBest } from './mosaicTraverse.js';
import { checkedRidge,ridgePlan,ridgeSave } from './mosaicRidges.js';

export { laneWidth,laneTile,laneX,laneY,laneDelta };
export const laneLimit = 480;
const steps = Object.entries(laneDelta);
const start = laneTile(11,21), threshold = laneTile(11,16);
const current = new WeakMap(), original = new WeakMap();

// All four floors have the same addressing, so no collision or input depends
// on the zoom, the lamp animation, the projection or the size of the viewport.
function floor(lo,hi) {
  const tiles = Array(laneWidth ** 2).fill(' ');
  for (let y=lo; y<=hi; y++) for (let x=lo; x<=hi; x++) tiles[laneTile(x,y)] = '.';
  return {lo,hi,tiles,props:[],doors:[]};
}

function hall(k, style, stamp, grid) {
  const room = floor(6,16);
  room.style = style;
  room.doors.push(threshold);
  const position = (x,y) => laneTile(11+x,11+y);
  // Shelves follow the edge of this district's nine-panel stained glass.
  for (let y=-4; y<=4; y++) for (let x=-4; x<=4; x++) {
    if ((Math.abs(y) === 4 || Math.abs(x) === 4) && (grid[y+4] & (1 << (x+4)))
        && Math.abs(y)>1 && Math.abs(x)>1) {
      room.props.push(position(x,y));
      room.tiles[position(x,y)] = 's';
    }
  }
  if (k===0) {
    room.chimes = [position(-3,(stamp%3)-1), position(((stamp>>3)%3)-1,-3), position(3,(stamp>>5)%3)];
    for (const [x,y] of [[-2,-2],[2,-2],[-2,2],[2,2]]) {
      room.props.push(position(x,y));
      room.tiles[position(x,y)] = 's';
    }
  } else if (k===1) {
    const sx = stamp & 1 ? -1 : 1, sy = stamp & 2 ? -1 : 1;
    room.crate = position(sx,sy);
    room.socket = position(-sx * (1+(stamp>>2 & 1)), -sy * (1+(stamp>>3 & 1)));
    // Keep a free apron on all sides of both possible turns.
    room.baffle = position(0,0);
    room.tiles[room.baffle] = 's';
    room.props.push(room.baffle);
  } else {
    room.dais = position(0,-2);
    for (const x of [-3,3]) for (const y of [-2,0,2]) {
      room.props.push(position(x,y));
      room.tiles[position(x,y)] = 's';
    }
  }
  return room;
}

function drawPlan(arcade,edition) {
  const cache=edition===1?original:current;
  if (cache.has(arcade)) return cache.get(arcade);
  const {room:{world},stamp,biome,palette,shops} = arcade;
  const [coords,banks,order,title,incident,left,right] = laneBrief(arcade,edition===1);
  const [,styles] = courtDrawing(world), grid = courtGlass(world);
  const street = floor(1,21);
  const bridges = [2+stamp%3,18+(stamp>>5)%3];
  const works = [7+(stamp>>8)%3,13+(stamp>>11)%3];
  for (let x=1; x<=21; x++) {
    const bank = 9+Number(banks[Math.floor((x-1)*banks.length/21)]);
    for (const y of [bank,bank+1]) {
      const index = works.indexOf(x);
      street.tiles[laneTile(x,y)] = bridges.includes(x) ? '=' : index===-1 ? '~' : String(1<<index);
    }
  }
  const buildings = shops.map(({label,k,roof}) => {
    const [x,y] = coords.slice(2*k,2*k+2);
    const at = laneTile(x,y);
    street.doors.push(at);
    for (let dx=-2; dx<=2; dx++) for (let dy=1; dy<= (k===2?2:3); dy++) {
      street.tiles[laneTile(x+dx,y-dy)] = '#';
    }
    return {x,y,at,k,label,roof,style:styles[k]};
  });
  // Keep the banks and the streets in front of every door open. A low row
  // of paving stones in the south picks up a band from the district motif.
  const park = (x,y) => {
    const p = laneTile(x,y);
    if (street.tiles[p]!=='.' || buildings.some(b=>Math.abs(x-b.x)<4 && Math.abs(y-b.y)<2)) return;
    street.props.push(p);
    street.tiles[p]='g';
  };
  for (let j=0;j<9;j++) {
    if (grid[j] & 16) park(3+j*2,2);
    if (grid[stamp%9] & (1<<j)) park(3+j*2,19);
    if (j<6) {
      if (grid[j] & 8) park(2,13+j);
      if (grid[j] & 64) park(20,13+j);
    }
  }
  for (const x of [3,6,16,19]) {
    park(x,17+(stamp >> x)%2);
    park(x,4);
  }
  const rooms = buildings.map(b => hall(b.k,b.style,(stamp >>> 7)%512,grid));
  const plan = {world,stamp,biome,palette,edition,banks,order,title,incident,options:[left,right],buildings,works,
    street,rooms,start,threshold};
  cache.set(arcade,plan);
  return plan;
}

// A saved delivery is a sequence of actual player inputs. Never apply the
// sequence to a street where another doorway or bell order could change its
// meaning. The 24 founding streets use one unchanged edition.
export function lanesFor(arcade,entry) {
  const world=arcade.room.world;
  if(!Object.hasOwn(laneCharts,world))return drawPlan(arcade,1);
  if(entry?.world===world && entry.edition!==2 && Array.isArray(entry.runs)&&entry.runs.length<=2){
    const first=drawPlan(arcade,1);
    // Initial releases had no edition number. Test the first proof, or a
    // parked visit if no vote was cast, using the exact original grid.
    if(entry.runs.length?replayLane(first,entry.runs[0])?.finish:
      entry.parked && replayLane(first,entry.parked))return first;
  }
  return drawPlan(arcade,2);
}

export const enterLanes = (plan,done=0) => ({
  at:plan.start,room:-1,done,chimes:done===3?3:0,
  crate:done===3 ? plan.rooms[1].socket : plan.rooms[1].crate,turn:0,finish:0
});
export const laneFloor = (plan,s) => s.room===-1 ? plan.street : plan.rooms[s.room];
export const laneReady = (plan,s) => s.crate === plan.rooms[1].socket && s.chimes===3;
export const laneVote = (plan,s) => s.room===2 && s.at===plan.rooms[2].dais && laneReady(plan,s);
export function laneWalkable(tile,done) {
  return tile==='.' || tile==='=' || (tile==='1' || tile==='2') && !!(done & Number(tile));
}
const free = (plan,s,p) => laneWalkable(laneFloor(plan,s).tiles[p],s.done);
const canPush = (plan,s,step) => s.room===1 && s.crate!==plan.rooms[1].socket && free(plan,s,s.crate+step);

export function laneStep(plan,s,key) {
  if (s.finish || s.turn>=laneLimit) return null;
  const next = {...s,turn:s.turn+1};
  if (Object.hasOwn(laneDelta,key)) {
    const step = laneDelta[key], to = s.at+step;
    if (!free(plan,s,to)) return null;
    if (s.room===1 && to===s.crate) {
      if (!canPush(plan,s,step)) return null;
      next.crate += step;
    }
    next.at = to;
    return next;
  }
  if (key==='B' && s.room>=0) return {...next,room:-1,at:plan.street.doors[s.room]};
  if (key==='X' && s.room===1 && s.crate!==plan.rooms[1].socket) {
    return {...next,at:plan.threshold,crate:plan.rooms[1].crate};
  }
  if ((key==='1' || key==='2') && laneVote(plan,s) && !(s.done & Number(key))) {
    return {...next,finish:Number(key)};
  }
  if (key!=='E') return null;
  if (s.room===-1) {
    const room=plan.street.doors.indexOf(s.at);
    return room<0 ? null : {...next,room,at:plan.threshold};
  }
  if (s.at===plan.threshold) return {...next,room:-1,at:plan.street.doors[s.room]};
  if (s.room===0 && s.chimes<3) {
    const hit = plan.rooms[0].chimes.indexOf(s.at)+1;
    if (hit) {
      // A repeated first note also begins the next attempt.
      next.chimes = hit===Number(plan.order[s.chimes]) ? s.chimes+1 : Number(hit===Number(plan.order[0]));
      return next;
    }
  }
  return null;
}

// A tap can walk around the crate but must never nudge it by accident.
export function lanePath(plan,s,target) {
  if (!Number.isInteger(target) || !free(plan,s,target)) return null;
  const q = [[s.at,'']],seen = new Set([s.at]);
  for (let j=0;j<q.length;j++) {
    const [at,path] = q[j];
    if (at===target) return path;
    for (const [key,step] of steps) {
      const to = at+step;
      if (seen.has(to) || !free(plan,s,to) || (s.room===1 && to===s.crate)) continue;
      seen.add(to);
      q.push([to,path+key]);
    }
  }
  return null;
}

// Search on pushes, not on all pairs of positions. The guide aligns the
// player behind the next push and leaves the push itself to the player.
export function lanePush(plan,s) {
  if (s.room!==1 || s.crate===plan.rooms[1].socket) return null;
  const queue = [{s}], seen = new Set();
  for (let j=0;j<queue.length;j++) {
    const current=queue[j], box=current.s.crate;
    for (const [key,step] of steps) {
      if (!canPush(plan,current.s,step)) continue;
      const to = box+step, id = box*laneWidth**2+to;
      if (seen.has(id)) continue;
      const from = box-step;
      const path = lanePath(plan,current.s,from);
      if (path===null) continue;
      seen.add(id);
      const first = current.first || {from,key,path};
      if (to===plan.rooms[1].socket) return first;
      queue.push({s:{...s,crate:to,at:box},first});
    }
  }
  return null;
}

export function laneGoal(plan,s) {
  const chimes = s.chimes<3, weight = s.crate!==plan.rooms[1].socket;
  if (s.done===3) return {at:s.room===-1?s.at:plan.threshold,action:'B'};
  if (s.room===-1) return {at:plan.street.doors[chimes?0:weight?1:2],action:'E'};
  if (s.room===0 && chimes) return {at:plan.rooms[0].chimes[Number(plan.order[s.chimes])-1],action:'E'};
  if (s.room===1 && weight) {
    const push=lanePush(plan,s);
    return push ? {at:push.from,action:push.key} : {at:s.at,action:'X'};
  }
  if (s.room===2 && !chimes && !weight) return {at:plan.rooms[2].dais,action:'vote'};
  return {at:plan.threshold,action:'B'};
}

export function replayLane(plan,moves,done=0) {
  if (typeof moves!=='string' || moves.length>laneLimit) return null;
  let s=enterLanes(plan,done);
  for (const key of moves) {
    s=laneStep(plan,s,key);
    if (!s) return null;
  }
  return s;
}

// A saved shortcut is part of the next floor. Keep the two input streams
// in order so that neither visit can claim a bridge that did not yet exist.
export function laneRecord(plan,entry) {
  const result={world:plan.world,runs:[],done:0,parked:''};
  if (entry?.world!==plan.world || (entry.edition!=null && entry.edition!==plan.edition) || !Array.isArray(entry.runs) || entry.runs.length>2) return result;
  for (const moves of entry.runs) {
    const end=replayLane(plan,moves,result.done);
    if (!end?.finish) return result;
    result.done |= end.finish;
    result.runs.push(moves);
  }
  if(result.done===3 && entry.observations)result.observations=checkedPoints(plan.world,entry.observations);
  if(result.done===3 && serviceScore(plan,entry.service))result.service=entry.service;
  const hike=result.done===3&&checkedRidge(plan.world,entry.hike);
  if(hike)result.hike=hike;
  const traverse=result.done===3&&checkedTraverse(plan.world,entry.traverse);
  if(traverse)result.traverse=traverse;
  const back=result.done===3&&checkedTraverse(plan.world,entry.back,true);
  if(back)result.back=back;
  const parked = replayLane(plan,entry.parked,result.done);
  if (parked && !parked.finish && parked.turn<laneLimit) result.parked=entry.parked;
  return result;
}

// Called inside the same world, entrance and mission checks as the arcades.
export function transactLane(progress,id,arcade,command) {
  const history=progress.cityLanes?.[id];
  const plan=lanesFor(arcade,history);
  const old=laneRecord(plan,history);
  if (command.done!==old.done || command.world!==plan.world ||
    (command.edition!=null && command.edition!==plan.edition)) return null;
  // Side trips share one completed street. Only preserve fields that have
  // just passed replay validation, even when the oldest visits lacked them.
  const updated=patch=>{
    const entry={world:plan.world,edition:plan.edition,runs:old.runs};
    for(const field of ['observations','service','hike','traverse','back']){
      const value=Object.hasOwn(patch,field)?patch[field]:old[field];
      if(value)entry[field]=value;
    }
    return {...progress,cityLanes:{...progress.cityLanes,[id]:entry}};
  };
  if(command.type==='traverseLane'){
    if(old.done!==3)return null;
    if(command.west!==undefined&&typeof command.west!=='boolean')return null;
    const west=command.west===true,field=west?'back':'traverse';
    const value=traverseBest(plan.world,old[field],command.code,west);
    return value?updated({[field]:value}):null;
  }
  if(command.type==='hikeLane'){
    if(old.done!==3||command.resume!==(old.hike?.walk||''))return null;
    const hike=ridgeSave(ridgePlan(plan.world),old.hike,command.moves);
    if(!hike)return null;
    return updated({hike:hike.best||hike.walk?hike:null});
  }
  if(command.type==='operateLane'){
    if(old.done!==3)return null;
    const cost=serviceScore(plan,command.service);
    if(!cost)return null;
    const best=old.service && serviceScore(plan,old.service);
    return updated({service:best && best<=cost?old.service:command.service});
  }
  if(command.type==='observeLane'){
    const points=old.observations||[];
    if(old.done!==3 || command.index!==points.length || !identify(plan.world,points.length,command.point))return null;
    return updated({observations:[...points,[...command.point]]});
  }
  const s=replayLane(plan,command.moves,old.done);
  if (!s) return null;
  const entry={world:plan.world,edition:plan.edition,runs:old.runs};
  if (command.type==='restoreLane' && s.finish) entry.runs=[...old.runs,command.moves];
  else if (command.type==='parkLane' && old.done!==3 && !s.finish && s.turn<laneLimit) entry.parked=command.moves;
  else return null;
  return {...progress, cityLanes:{...progress.cityLanes,[id]:entry}};
}
