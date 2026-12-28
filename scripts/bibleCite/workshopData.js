import { craftName,workbenches } from '../../src/game/watch/shopFloor.js';
import { monumentSize } from '../../src/game/watch/monumentSize.js';
import { roomWidth,roomStep,roomX,roomY,roomZ } from '../../src/game/watch/roomPlans.js';
import { tourGuide,tourStart } from '../../src/game/watch/roomTour.js';
import { glassPieces,restoredGlass } from '../../src/game/watch/glassPieces.js';
import { glassGuide,glassStart } from '../../src/game/watch/glassTour.js';
import { watchNeedles,watchSolution,watches } from '../../src/game/watch/round.js';
import { exhibitNames } from '../../src/game/watch/roomExhibit.js';
import { displayLabels } from '../../src/game/watch/roomLabels.js';
import { courtGlass } from '../../src/game/mosaicCourtGlass.js';

const legend={'#':'mechanism','~':'water',o:'column',c:'cabinet',p:'planter',k:'shelf',
  S:'maquette',L:'glass',R:'gears','.':'aisle','+':'landing','@':'desk'};

// Tiles and the walk in this record belong to the room, never the outer
// round. The hall stored on disk can be used without a copy of the game.
export function workshopSurvey(scene,snap){
  const {plan,room,exhibit=-1}=scene,{post,world,code}=room;
  const {station,s,selected}=snap;
  const {visit,turns,solved,best,seen,log}=station;
  const survey=visit?.craft?null:visit;
  const {state,walk}=survey||log||{state:tourStart(room),walk:''};
  const pieces=glassPieces(room),active=Boolean(visit?.craft);
  const local=(active?visit:station.glass?.log)||{state:glassStart(room),walk:''};
  const optimum=glassGuide(room);
  const {at}=state,position=tile=>[roomX(tile),roomY(room,tile),roomZ(tile)];
  const grid={
    width:roomWidth,height:roomWidth,origin:position(0),spacing:roomStep,rise:.34,axes:'X east, Y up, Z south',
    unit:'metre',entry:room.start,stops:room.stops,
    diagram:room.map.match(/.{11}/g),legend,order:'URDL',firstTile:0,
    tiles:Array.from(room.tiles,tile=>({tile,position:position(tile),
      neighbours:Array.from(room.steps.subarray(4*tile,4*tile+4)),display:room.nearby[tile]}))
  };
  const labels=[displayLabels(plan,room,0),displayLabels(plan,room,1)];
  const guide=tourGuide(room);
  const displays=exhibitNames.map((name,i)=>({name,tile:room.stops[i],position:position(room.stops[i]),
    examined:Boolean(seen>>i&1),label:labels.map(x=>x.names[i]),title:labels.map(x=>x.titles[i]),note:labels.map(x=>x.notes[i])}));
  return {
    version:1,world,district:plan.id,route:plan.slot,mode:plan.mode,course:scene.track.id,lot:post.index,
    entry:{name:post.name,level:post.h,monument:monumentSize(post.prop),landing:post.at,centre:post.centre,phase:post.phase,index:s.index},
    card:{...room.card,benches:workbenches(room).map(b=>({...b,name:craftName[b.item],position:position(b.tile)})),
      cabinets:Array.from(room.map).flatMap((c,i)=>c==='c'||c==='k'?[i]:[])},
    grid,displays,glass:Array.from(courtGlass(world)),exhibit,orbit:visit?.orbit||null,
    machine:{code,...watches[code],start:watchNeedles(post.start),current:watchNeedles(s.dials),turns,
      goal:watchNeedles(post.goal),selected,solution:watchSolution(code,s.dials,post.goal),par:post.length},
    tour:{par:guide.length,guide,active:Boolean(survey),walk,at,position:position(at),seen,solved,best,finished:state.finish,
      next:tourGuide(room,state),yaw:survey?.yaw??0},
    artisans:{active,guide:optimum,par:optimum.length,walk:local.walk,
      state:local.state,position:position(local.state.at),yaw:active?visit.yaw:0,
      next:glassGuide(room,local.state),best:station.glass?.best||0,
      panes:restoredGlass(room,local.state.lit),panels:pieces.panels,
      board:{stops:pieces.board.stops},face:active?visit.face:-1,
      bench:scene.stand?.model.craft.index??-1,phase:scene.stand?.model.phase??0,
      measure:scene.stand?{height:scene.stand.height,scale:scene.stand.scale,
        action:scene.stand.source.craft.action,display:scene.stand.model.craft.action}:null},
    models:scene.models.map(({name,count,poses,motion})=>({name,poses,motion,triangles:count/3}))
  };
}

export function workshopVisit(data){
  if(data.artisans?.active){
    const {state,yaw,next,board,panels}=data.artisans;
    return {state,yaw,route:next.split(/[Eabcd]/,1)[0],pieces:{board,panels}};
  }
  const {at,seen,finished,yaw,next}=data.tour;
  return {state:{at,lit:seen,finish:finished},yaw,route:next.split('E')[0]};
}
