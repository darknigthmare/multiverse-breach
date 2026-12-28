import { surveyArena } from './registerArena.js';
import { surveyRooms } from './registerRooms.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { KART_CURATED_TRACK_DESIGNS as designs } from '../../src/game/kart/kartTrackDesigns.js';
import { kartTopography } from '../../src/game/kart/kartTopography.js';
import { raceWeather } from '../../src/game/sceneDaylight.js';
import { BalconyLap } from '../../src/game/kart/balconyLap.js';
import { deliveryRoutes } from '../../src/game/kart/balconyRoutes.js';
import { interiorFor } from '../../src/game/mosaicInterior.js';
import { arcadePlan } from '../../src/game/mosaicArcades.js';
import { courtFor } from '../../src/game/mosaicArcadesCourt.js';
import { courtDrawing,districtGlazing } from '../../src/game/mosaicCourtDrawings.js';
import { courtGlass } from '../../src/game/mosaicCourtGlass.js';
import { lanesFor,laneWidth } from '../../src/game/mosaicLanes.js';
import { tramLine,serviceRun } from '../../src/game/mosaicLaneTransit.js';
import { transitStory } from '../../src/game/mosaicLaneTransitStories.js';
import { ridgePar } from '../../src/game/mosaicRidges.js';
import { ridgeWorks } from '../../src/game/mosaicRidgeStories.js';
import { watchPlan,watches,watchStart,watchStep,watchRoute,watchSolution,watchReplay } from '../../src/game/watch/round.js';

const count=bits=>{
  let n=0;
  while(bits){bits&=bits-1;n++;}
  return n;
};
const distance=(a,b)=>a.reduce((n,r,i)=>n+count(r^b[i]),0);
const snap=x=>Math.round(x*100)/100;
function stop({x,z,span,kind,name,tx,tz}){return [snap(x),snap(z),span,kind,name,tx,tz];}
const pins=list=>list.map(x=>x.at);
// Each run stores a row slice of terrain or one optional bridge in base 36.
// 1 + height + 7 * (terrain index - 1) fits in a single character.
function relief(s){
  const grid=Array.from(s.floor,(type,i)=>type?(s.gates[i]?'*':(1+s.height[i]+7*(type-1)).toString(36)):'.');
  if(grid.some(n=>n.length!==1))throw Error('Elevation out of range '+s.world);
  return grid.join('').replace(/\.{3,}/g,bits=>'_'+bits.length+';');
}
// Record only successful game inputs and the matching dial positions.
// The register can then scrub a route without carrying another rules engine.
function lightRun(world){
  const plan=watchPlan(world,'lanterns'),street=plan.street;
  let state=watchStart(plan),walk='';
  const calls=[],posts=plan.posts.map(p=>({at:p.at,centre:p.centre,phase:p.phase,needles:[p.start]}));
  function step(key){
    const to=watchStep(plan,state,key);
    if(!to||walk.length>=plan.par)throw Error('Invalid lamp log '+world);
    state=to;walk+=key;
  }
  while(!state.finish){
    const path=watchRoute(plan,state);
    for(const key of path)step(key);
    const lever=plan.switches.indexOf(state.at),i=state.index;
    const mark=lever>=0?'ABC'[lever]:plan.posts[i]?String(i+1):'D';
    calls.push([walk.length,mark]);
    step('E');
    if(state.inside){
      const p=plan.posts[i];
      for(const key of watchSolution(p.code,state.dials,p.goal)){
        step(key);
        posts[i].needles.push(state.dials);
      }
      step('E');
    }
  }
  if(walk.length!==plan.par||!watchReplay(plan,walk)?.finish)throw Error('Lamplighter par '+world);
  return {grid:relief(street),steps:street.tiles.length,switches:plan.switches,
    gates:street.bridges.map(a=>[a,plan.posts.findIndex(p=>p.index===street.gates[a]-1),street.height[a],street.floor[a]]),
    posts,calls,walk};
}

function audit(rows){
  const summary={fields:0,perimeter:0,approaches:0,districts:rows.length,glass:0,newGlass:0,levels:0,doors:0,sectors:0,
    doorsOut:0,doorsBack:0,rides:0,stops:0,steps:0,bridges:0,founders:0,handPlaced:0,
    marks:0,replays:0,couriers:0,glassPairs:0,minNewDistance:81,designSources:0,
    lamps:0,lightSteps:0,lightGates:0,changes:0,actions:0,rooms:0,cells:0,displays:0,inspections:0,clicks:0,
    benches:0,impressions:0,reassembly:0};
  const restorations=new Set();
  const fires=new Set(),routes=new Set(),visits=new Set(),plates=new Set();
  const known=new Set(),motifs=new Set(),lower=new Set(),upper=new Set(),paths=new Set();
  for(const [i,r] of rows.entries()){
    if(known.has(r.id)||!r.id||!r.name||!r.title[0]||!r.title[1])throw Error('Missing district '+r.name);
    known.add(r.id);
    summary.perimeter+=r.arena.lots.length;
    summary.fields+=r.arena.missions.length;
    for(const mission of r.arena.missions)summary.approaches+=mission.walks.length;
    if(!r.motif||r.glass.length!==9||r.glass.some(x=>!Number.isInteger(x)||x<0||x>511))throw Error(r.name+' glass');
    motifs.add(r.glass.join(','));
    if(r.newGlass)summary.newGlass++;
    if(r.original)summary.founders++;
    if(r.placed)summary.handPlaced++;
    if(r.sources.length)summary.designSources++;
    for(let j=0;j<i;j++){
      const d=distance(r.glass,rows[j].glass);
      if(!d)throw Error('Repeated glass '+r.name);
      summary.glassPairs++;
      if(r.newGlass||rows[j].newGlass)summary.minNewDistance=Math.min(summary.minNewDistance,d);
    }
    const gridKey=g=>g.replace(/[^.]/g,'#');
    lower.add(gridKey(r.lower.grid));
    upper.add(gridKey(r.upper.grid));
    if(r.lower.grid.length!==187||r.upper.grid.length!==187||r.lanes.grid.length!==laneWidth**2||
       r.lanes.stops.length!==7||r.lanes.trips!==54||r.lanes.path.length!==r.lanes.target+1)throw Error(r.name+' levels');
    if(r.course.sectors.length!==9||!r.course.bridge||!r.course.tunnel||!r.course.courier)throw Error(r.name+' course');
    if(!r.walk.par||r.walk.posts.length<3||r.walk.posts.length>4||!r.walk.steps)throw Error(r.name+' street');
    const lights=r.lanterns;
    fires.add(lights.grid);
    routes.add(lights.walk);
    summary.lightSteps+=lights.steps;
    summary.lightGates+=lights.gates.length;
    summary.changes+=lights.calls.length-lights.posts.length-1;
    summary.actions+=lights.walk.length;
    summary.lamps+=lights.posts.length;
    for(const hall of r.rooms){
      visits.add(hall.walk);plates.add(hall.grid);
      summary.rooms++;
      summary.cells+=hall.cells;
      summary.displays+=hall.stops.length;
      summary.inspections+=hall.walk.length;
      summary.clicks+=hall.dials.length;
      const {benches,walk}=hall.artisans;
      restorations.add(walk);
      summary.reassembly+=walk.length;
      summary.benches+=benches.length;
      for(const bench of benches)summary.impressions+=bench.sides.length;
    }
    paths.add(r.lanes.path.join(','));
    summary.doors+=r.lanes.doors.length;
    summary.sectors+=r.course.sectors.length;
    summary.doorsOut+=r.course.sectors.filter(g=>g.line<0).length;
    summary.doorsBack+=r.course.sectors.filter(g=>g.line>0).length;
    summary.stops+=r.lanes.stops.length-1;
    summary.rides+=r.lanes.trips;
    summary.steps+=r.walk.steps;
    summary.bridges+=r.walk.bridges;
    summary.marks+=r.walk.posts.length;
    summary.couriers+=r.course.courier;
    summary.replays++;
  }
  summary.visits=visits.size;
  if(summary.fields!==2100||summary.approaches!==8400||summary.perimeter!==7350)throw Error('Missing arena survey');
  summary.restorations=restorations.size;
  if(summary.restorations!==1588||summary.benches!==6352||summary.impressions!==25408||
    summary.reassembly!==68032)throw Error('Missing workbench survey');
  summary.workshops=plates.size;
  if(summary.rooms!==1588||summary.visits!==1588||summary.workshops!==1588||summary.inspections!==54886||
     summary.cells!==124786||summary.displays!==4764||summary.clicks!==4943)throw Error('Incomplete workshop register');
  summary.lightRoutes=routes.size;
  summary.lightPlans=fires.size;
  if(fires.size!==525||routes.size!==525||summary.changes!==945||summary.lightGates!==3111||
    summary.lightSteps!==289643||summary.actions!==67349||summary.lamps!==1588)throw Error('Incomplete lamp register');
  summary.glass=motifs.size;
  summary.levels=lower.size+upper.size;
  if(summary.districts!==525||summary.glass!==525||summary.newGlass!==477||summary.minNewDistance<3||
      summary.levels!==1050||paths.size!==525||summary.marks!==1588||summary.sectors!==4725||
      summary.doorsOut!==1575||summary.doorsBack!==1575||summary.steps!==283548)throw Error('Incomplete survey '+JSON.stringify(summary));
  return summary;
}

// Reuse the live grids, door labels, route, sector anchors and input times.
// No entries depend on player saves. No reference is marked visually approved.
export function registerData(){
  const rows=[];
  const tracks=Object.values(getKartUniverseTracks()).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  for(const t of tracks){
    const world=t.universe,arcade=arcadePlan(interiorFor(world)),court=courtFor(arcade);
    const lane=lanesFor(arcade),tram=tramLine(lane),service=transitStory(lane);
    const {path,visits}=serviceRun(tram,tram.trips[0].code);
    const {gallery}=court;
    const plan=watchPlan(world),s=plan.street;
    const [motif,styles]=courtDrawing(world);
    const lap=new BalconyLap(t.id,null,{buildings:false});
    try{
      const course=lap.engine.track,env=course.environment,terrain=kartTopography(course);
      const chart=ridgeWorks[s.view.key];
      const posts=plan.posts.map(p=>({name:p.name,at:p.at,centre:p.centre,level:p.h,phase:p.phase,
        tool:watches[p.code].name,code:p.code,turns:p.length}));
      rows.push({
        id:plan.id,name:world,original:env.fidelityStatus==='original-unverified',
        sources:(designs[world].references||[]).filter(s=>/^https:\/\//.test(s)),
        glass:courtGlass(world),newGlass:Object.hasOwn(districtGlazing,world),motif,styles,
        palette:s.view.palette,title:arcade.name,placed:!!chart[1],
        lower:{title:court.title,kind:court.kind,grid:court.cells.join(''),stage:court.stage,sites:pins(court.sites),
          labels:court.sites.map(s=>s.name),pivots:[...court.bridges]},
        upper:{title:gallery.trade[0],grid:gallery.cells.map(c=>c==='desk'?'@':c).join(''),
          sites:pins(gallery.stalls),labels:gallery.stalls.map(s=>s.job)},
        lanes:{title:lane.title,grid:lane.street.tiles.join(''),doors:lane.street.doors,
          incident:lane.incident,works:lane.options,stops:tram.stops.map(t=>[t.at,t.label]),line:service.name,
          path,order:visits.map(v=>v.stop.id),target:tram.target,trips:tram.trips.length},
        walk:{title:s.title,start:s.initial,switches:s.levers,grid:relief(s),steps:s.tiles.length,bridges:s.bridges.length,par:ridgePar(s),round:plan.par,posts},
        arena:surveyArena(world,plan.posts),lanterns:lightRun(world),rooms:surveyRooms(plan),
        course:{id:t.id,title:[t.name.fr,t.name.en],place:env.sourceLocation,theme:env.theme,weather:raceWeather[env.theme],width:course.roadWidth,
          points:course.waypoints.map(p=>[p.x,p.y]),bridge:stop(terrain.bridge),tunnel:stop(terrain.tunnel),
          sectors:lap.gates.map(g=>({title:g.block.title,x:snap(g.x),y:snap(g.y),line:g.lane})),
          courier:deliveryRoutes[t.id.slice(-8)][1]}
      });
    }finally{lap.dispose();}
  }
  return {summary:audit(rows),rows};
}
