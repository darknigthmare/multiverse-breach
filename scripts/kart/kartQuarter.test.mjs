import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { getKartEnvironment,buildKartEnvironmentMesh } from '../../src/game/kart/kartEnvironment3D.js';
import { distanceFromTrack,kartTopography } from '../../src/game/kart/kartTopography.js';
import { KART_MODEL_SCALE } from '../../src/game/kart/kartModel.js';
import { EngineRace } from '../../src/game/engineRace.js';
import { lotFloor,quarterProjection,raceQuarter,equipCircuit } from '../../src/game/kart/kartQuarter.js';
import { traversePlan } from '../../src/game/mosaicTraverse.js';
import { applyDisplayPreferences,normalizeDisplayPreferences } from '../../src/game/displayPreferences.js';

const tracks=Object.values(getKartUniverseTracks());

test('The row of nine uses the actual metre of the chassis, on the outside of every circuit',t=>{
  let count=0,minGap=Infinity,minClear=Infinity,maxClear=0;
  const variants=new Set();
  for(const track of tracks){
    const quarter=raceQuarter(track),plan=kartTopography(track),world=track.universe;
    assert.ok(quarter,world);
    const {sites}=quarter;
    const distance=plan.segments.reduce((n,s)=>n+s.length,0);
    const a=traversePlan(world),b=traversePlan(world,true);
    assert.equal(sites.length,9,world);
    variants.add(JSON.stringify(sites.map(s=>[s.block.kind,s.block.level,s.block.returning,s.x,s.z])));
    for(const [i,s] of sites.entries()){
      const {block,scale,x,z,d,radius,clear}=s;
      assert.equal(block.kind,a.blocks[i].kind,world);
      assert.equal(block.level,a.blocks[i].level,world);
      assert.equal(block.outbound,!!a.blocks[i].bit);
      assert.equal(block.returning,!!b.blocks[i].bit);
      assert.equal(block.sector,i+1);
      assert.equal(scale,KART_MODEL_SCALE);
      assert.ok(d>=0&&d<distance);
      const gap=i?d-sites[i-1].d:d+distance-sites.at(-1).d;
      assert.ok(gap>=110,world);
      assert.ok(clear>=32&&Math.abs(clear-(distanceFromTrack(plan,x,z)-plan.half-radius))<1e-5,world);
      assert.ok(Math.hypot(x-480,z-270)+radius<=635,world);
      assert.equal(s.sign,-1);
      for(const site of [plan.bridge,plan.tunnel]){
        const u=(x-site.x)*site.tx+(z-site.z)*site.tz;
        const v=(z-site.z)*site.tx-(x-site.x)*site.tz;
        assert.ok(Math.abs(u)>=site.span*.5+radius+26||Math.abs(v)>=site.margin+radius+26,world);
      }
      for(const neighbor of sites.slice(0,i)){
        assert.ok(Math.hypot(x-neighbor.x,z-neighbor.z)>=radius+neighbor.radius+7.999,world);
      }
      for(const lot of track.environment.landmarks){
        const c=Math.cos(lot.rotation||0),v=Math.sin(lot.rotation||0);
        const dx=x-lot.x,dz=z-lot.z,m=(lot.scale||1)/2;
        const width=Math.abs(dx*c-dz*v),depth=Math.abs(dx*v+dz*c);
        const spare=Math.hypot(Math.max(0,width-lot.width*m),Math.max(0,depth-lot.depth*m));
        assert.ok(spare>=radius+7.999,world+' / '+lot.label);
      }
      minGap=Math.min(gap,minGap);minClear=Math.min(clear,minClear);maxClear=Math.max(clear,maxClear);
      count++;
    }
    assert.equal(track.environment.quarter,undefined);
  }
  assert.equal(variants.size,525);
  assert.equal(count,4725);
  assert.equal(raceQuarter({}),null);
  assert.equal(raceQuarter({...tracks[0],universe:'Outside the district catalogue'}),null);
  t.diagnostic(JSON.stringify({count,minGap,minClear,maxClear}));
});

test('Retro portraits approach on the same road, never on a neighbouring loop',t=>{
  let total=0,projections=0,peak=0;
  for(const track of tracks){
    const engine=new EngineRace(960,540,()=>{},track.id,{},null,null,{practice:true});
    const {sites}=raceQuarter(engine.track);
    const {totalLength,segmentLengths,cumulative}=engine.track.pathMetrics;
    const seen=new Set();
    for(let i=0;i<120;i++){
      const n=totalLength*i/120,k=cumulative.findLastIndex(d=>d<=n);
      const a=track.waypoints[k],b=track.waypoints[(k+1)%cumulative.length],u=(n-cumulative[k])/segmentLengths[k];
      Object.assign(engine.player,{x:a.x+u*(b.x-a.x),y:a.y+u*(b.y-a.y),angle:Math.atan2(b.y-a.y,b.x-a.x),_roadAnchor:null});
      const visible=quarterProjection(engine,sites);
      let last=Infinity;
      for(const {site,inner,y,size,alpha,gap} of visible){
        assert.ok(0<alpha&&alpha<=1&&size>0&&Number.isFinite(y+inner));
        assert.ok(gap<last&&gap> -150&&gap<510,track.universe);
        const p=engine.projectRallyRoad(gap,0);
        assert.ok((inner-p.x)*site.sign>engine.getRearRoadHalfWidth(p.t)+7.999);
        assert.equal(y,p.y);
        last=gap;
        seen.add(site.block.sector);
        projections++;
      }
      peak=Math.max(peak,visible.length);
    }
    assert.equal(seen.size,9,track.universe);
    total+=seen.size;
  }
  assert.equal(total,4725);
  t.diagnostic(JSON.stringify({total,projections,peak}));
});

test('The clipped bed reaches both sides of an inclined lot, even on a coarse triangle',()=>{
  const ground=[-100,-100,-100,100,100,-100,-100,-100,100, 100,100,100,-100,-100,100,100,100,-100];
  const sample=lotFloor(ground,6,{x:-5,z:0,radius:14});
  assert.ok(Math.abs(sample.low+19)<1e-6&&Math.abs(sample.high-9)<1e-6);
  assert.equal(lotFloor(ground,6,{x:160,z:160,radius:14}),null);
});

test('The banks, ports and forest use the racing mesh, including lamps, packed UVs and tree reservations',()=>{
  const themes=new Set();
  for(const t of tracks){
    const base=getKartEnvironment(t),key=base.theme;
    if(themes.has(key))continue;
    themes.add(key);
    const quarter=raceQuarter(t);
    const scene=buildKartEnvironmentMesh({...t,environment:{...t.environment,quarter}});
    assert.equal(scene.environment.quarter,quarter);
    const layer=name=>scene.layers.find(l=>l.material===name);
    const solid=layer('scenery'),panels=layer('frontage');
    assert.equal(solid.start+solid.count,panels.start);
    assert.ok(scene.plants.length>=40);
    for(const tree of scene.plants)assert.equal(quarter.blocked(tree.x,tree.z,tree.radius*1.35),false);
    for(const lot of quarter.sites){
      const floor=lotFloor(scene.positions,layer('ground').count,lot);
      assert.ok(floor&&Number.isFinite(floor.low+floor.high)&&floor.low<=floor.high);
    }
    let lights=0;
    for(let i=solid.start;i<panels.start;i++){
      if(scene.colors[i*4+3]===1.25)lights++;
    }
    assert.ok(lights>=108);
    for(let i=panels.start;i<panels.start+panels.count;i++){
      const u=scene.colors[i*4],v=scene.colors[i*4+1];
      assert.ok(u>0&&u<1&&v>0&&v<.5);
    }
  }
  assert.equal(themes.size,16);
});

test('Turning the bank scenery off leaves race inputs, weather and light preferences alone',()=>{
  const root={style:{setProperty(){}},dataset:{}};
  const source={weather:false,enhanced:true,effects:2,sky:'dusk',quality:'balanced'};
  const before=normalizeDisplayPreferences(source);
  assert.equal(before.circuitQuarters,true);
  applyDisplayPreferences(source,root);
  assert.equal(root.dataset.gameQuarters,'1');
  const after=applyDisplayPreferences({...source,circuitQuarters:false},root);
  assert.equal(root.dataset.gameQuarters,'0');
  assert.deepEqual(after,{...before,circuitQuarters:false});
  assert.equal(root.dataset.gameEffects,'2');
  const track=tracks.find(t=>t.universe==='Thalassa Mnémique');
  const race=active=>{
    const e=new EngineRace(960,540,()=>{},track.id,{},null,null,{practice:true});
    if(active){
      equipCircuit(e);
      const old=e.track.environment.quarter;
      e.reset();
      assert.equal(e.track.environment.quarter.sites.length,9);
      assert.notEqual(old,e.track.environment.quarter);
    }
    e.countdown=0;e.raceState='running';
    for(let i=0;i<690;i++){
      e.setInput({autoAccel:true,laneAssist:true,left:i%113<7,right:i%97>90});
      e.update(1/60);
    }
    return [e.player.x,e.player.y,e.player.angle,e.time,e.player.speed,e.player.lap,e.player.routeSegment];
  };
  const without=race(false);
  assert.deepEqual(race(true),without);
  assert.ok(Math.hypot(without[0]-track.start.x,without[1]-track.start.y)>30);
});

test('The combined 2D queue paints distant landmarks first and keeps every motionless frame stable',()=>{
  const counts=[];
  const canvas={width:960,height:540};
  const context=new Proxy({canvas,globalAlpha:1},{
    get(target,key){
      if(key in target)return target[key];
      if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>({addColorStop(){}});
      return target[key]=(...args)=>{
        for(const value of args)if(typeof value==='number')assert.ok(Number.isFinite(value));
        counts.push(key);
      };
    }
  });
  const track=tracks.find(t=>t.universe==='Thalassa Mnémique');
  const e=new EngineRace(960,540,()=>{},track.id,{},null,null,{practice:true});
  equipCircuit(e);
  const scene=e.getProjectedTrackSegments();
  const base=scene.ornaments.length;
  e.track.environment.quarter.prepare(context,e,scene);
  assert.ok(scene.ornaments.length>base);
  for(let i=1;i<scene.ornaments.length;i++)assert.ok(scene.ornaments[i].gap<=scene.ornaments[i-1].gap);
  const initial=JSON.stringify(e.player);
  counts.length=0;
  e.drawRearRoad(context);
  const once=counts.join(',');
  assert.ok(counts.length>100);
  counts.length=0;
  e.drawRearRoad(context);
  assert.equal(once,counts.join(','));
  assert.equal(JSON.stringify(e.player),initial);
});
