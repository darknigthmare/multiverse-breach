import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { createKartTerrain } from '../../src/game/kart/kart3DMath.js';
import { groundGrid } from '../../src/game/kart/kartGround.js';
import { lotFloor,quarterModel,raceQuarter } from '../../src/game/kart/kartQuarter.js';
import { raceFinish,woodGrain } from '../../src/game/kart/kartFinishes.js';
import { quayLevel } from '../../src/game/kart/kartQuayMesh.js';
import { districtHorizon } from '../../src/game/architecturalHorizons.js';
import { watchPaint } from '../../src/game/watch/mesh.js';

function triangles(grid){
  const points=[];
  for(let j=1;j<grid.rows.length;j++){
    const a=grid.rows[j-1],b=grid.rows[j];
    for(let i=1;i<a.length;i++)points.push(...a[i-1],...b[i-1],...b[i],...a[i-1],...b[i],...a[i]);
  }
  return points;
}

test('Each quay stays inside the surveyed circle and reaches the rendered bank below its deck',t=>{
  let count=0,maxRadius=0,trianglesTotal=0,peak=0,deepest=0,lamps=0,tidal=0;
  const styles=new Set(),addresses=new Set();
  for(const track of Object.values(getKartUniverseTracks())){
    const {sites}=raceQuarter(track);
    const terrain=createKartTerrain(track),{plan}=terrain;
    const grid=groundGrid(terrain),ground=triangles(grid);
    const paint=watchPaint(districtHorizon(track.universe).palette,track,plan);
    styles.add(plan.theme);
    for(const site of sites){
      const {scale,yaw,block}=site;
      addresses.add(block.kind);
      const floor=lotFloor(ground,ground.length/3,site);
      const level=quayLevel(floor,plan);
      assert.ok(level>floor.high);
      const bed=(Math.min(floor.low-1,plan.coastal?-3:Infinity)-level)/scale;
      const model=quarterModel(block,paint,plan,bed,yaw);
      const {positions:p,normals:n,colors:c}=model;
      const countTriangles=p.length/9;
      assert.equal(p.length,n.length);
      assert.equal(p.length*4,c.length*3);
      let r2=0,low=0,wet=0,bulbs=0;
      const finish=new Set();
      const co=Math.cos(yaw)*scale,si=Math.sin(yaw)*scale;
      for(let i=0,k=0;i<p.length;i+=3,k+=4){
        const x=p[i],y=p[i+1],z=p[i+2];
        r2=Math.max(r2,x*x+z*z);
        low=Math.min(low,y);
        if(k<model.faceColorStart){
          const tag=c[k+3];
          if(tag===1.25)bulbs++;
          if(k%12===0)finish.add(tag);
          else if(tag!==c[k-(k%12)+3])assert.fail('Mismatched surface tags');
        }
        if(y<=bed+1e-5){
          const soil=grid.height(site.x+x*co+z*si,site.z+z*co-x*si);
          assert.ok(level+y*scale<=soil-.999);
          wet++;
        }
        const total=x+y+z+n[i]+n[i+1]+n[i+2]+c[k]+c[k+1]+c[k+2]+c[k+3];
        if(!Number.isFinite(total))assert.fail(track.universe+' · '+block.title[0]+' '+i);
      }
      const radius=Math.sqrt(r2);
      assert.ok(radius*scale<=site.radius,block.title[0]+' · '+radius);
      assert.ok(wet>=8&&low<=bed+1e-5,block.title[0]+' · '+low+' / '+bed);
      assert.ok(bulbs>=6,block.title[0]+' lamps');
      const timber=woodGrain(yaw);
      for(const tag of [raceFinish.metal,raceFinish.stone,timber,1.25]){
        assert.ok(finish.has(tag),block.title[0]+' finish '+tag);
      }
      assert.ok(finish.size<=5&&timber>=1.0468&&timber<1.0626);
      const angle=Math.PI*(Math.fround(timber)-raceFinish.wood)/raceFinish.turn;
      assert.ok(Math.abs(Math.sin(angle-yaw))<.000013);
      if(plan.coastal){assert.ok(level>=5.48);tidal++;}
      maxRadius=Math.max(maxRadius,radius);
      deepest=Math.max(deepest,-bed);
      lamps+=bulbs/3;
      trianglesTotal+=countTriangles;
      peak=Math.max(peak,countTriangles);count++;
    }
  }
  assert.equal(styles.size,16);
  assert.equal(addresses.size,26);
  assert.equal(count,4725);
  assert.equal(tidal,324);
  t.diagnostic(JSON.stringify({count,tidal,trianglesTotal,peak,lamps,maxRadius,deepest}));
});
