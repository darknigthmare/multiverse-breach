import test from 'node:test';
import assert from 'node:assert/strict';
import { kartChunks,selectChunks,clipPlanes,sceneryBatches } from '../../src/game/kart/kartBatches.js';
import { lookAt4,perspective4,multiply4,identity4 } from '../../src/game/kart/kart3DMath.js';
import { lightMatrix } from '../../src/game/kart/kartLighting.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { buildKartEnvironmentMesh } from '../../src/game/kart/kartEnvironment3D.js';
import { raceQuarter } from '../../src/game/kart/kartQuarter.js';

function inClip(m,mirror,x,y,z){
  const v=mirror?-y:y;
  const w=x*m[3]+v*m[7]+z*m[11]+m[15];
  return Math.abs(x*m[0]+v*m[4]+z*m[8]+m[12])<=w
    &&Math.abs(x*m[1]+v*m[5]+z*m[9]+m[13])<=w
    &&Math.abs(x*m[2]+v*m[6]+z*m[10]+m[14])<=w;
}

test('Clip rejects only complete outer boxes in the eye, the reflected eye and the light volume',t=>{
  const worlds=new Set(),clip=clipPlanes();
  let projected=0,outside=0,cameras=0,groups=0,kept=0;
  for(const track of Object.values(getKartUniverseTracks())){
    if(worlds.has(track.environment.theme))continue;
    worlds.add(track.environment.theme);
    const quarter=raceQuarter(track);
    const scene=buildKartEnvironmentMesh({...track,environment:{...track.environment,quarter}});
    const eye=track.start,world=[eye.x,66,eye.y],to=[480,35,270];
    const wide=multiply4(perspective4(1.11,16/9),lookAt4(world,to));
    const narrow=multiply4(perspective4(.718,9/16),lookAt4(to,world));
    const sun=lightMatrix({...eye,angle:1.946},scene.terrain);
    for(const layer of scene.layers){
      const bag=kartChunks(scene,layer);
      const offsets=new Int32Array(bag.n),counts=new Int32Array(bag.n);
      for(const [m,mirror] of [[wide,false],[wide,true],[narrow,false],[narrow,true],[sun,false]]){
        cameras++;
        const {runs,vertices}=selectChunks(bag,clip.load(m,mirror),offsets,counts);
        const accepted=new Uint8Array(layer.count);
        let end=layer.start,n=0;
        for(let i=0;i<runs;i++){
          const a=offsets[i],b=a+counts[i];
          assert.ok(a>=end&&a<b&&b<=layer.start+layer.count&&a%3===0&&b%3===0);
          end=b+1;
          accepted.fill(1,a-layer.start,b-layer.start);
          n+=counts[i];
        }
        assert.equal(n,vertices);groups+=runs;
        const {positions:p,colors:c}=scene;
        for(let i=0;i<layer.count;i++){
          projected++;
          if(accepted[i]){kept++;continue;}
          outside++;
          const j=i+layer.start,d=j*3;
          const x=p[d],y=p[d+1],z=p[d+2];
          if(inClip(m,mirror,x,y,z))assert.fail('Visible vertex '+track.universe+' · '+j);
          if(c[j*4+3]< -1){
            const w=-c[j*4+3]-1;
            for(const a of [-1,1])for(const b of [-1,1]){
              if(inClip(m,mirror,x+w*2.15*a,y,z+w*1.764*b))assert.fail('Visible leaf');
            }
          }
        }
      }
    }
  }
  assert.equal(worlds.size,16);
  assert.ok(outside>projected*.22&&kept>projected*.22);
  t.diagnostic(JSON.stringify({cameras,groups,projected,kept,outside}));
});

test('Contiguous geometry in the frustum can use a single WebGL 1 call and the ordinary path works without the extension',()=>{
  const count=288*7+6,layer={material:'scenery',start:0,count};
  const scene={positions:new Float32Array(count*3),colors:new Float32Array(count*4),layers:[layer]};
  assert.equal(sceneryBatches({},scene),null);
  const buffer=[],gl={TRIANGLES:4,drawArrays:(mode,start,n)=>buffer.push([[start],[n]]),
    getExtension:id=>id==='WEBGL_multi_draw'?{multiDrawArraysWEBGL(mode,starts,j,lengths,k,n){
      assert.equal(mode,4);buffer.push([[...starts.slice(j,j+n)],[...lengths.slice(k,k+n)]]);
    }}:null};
  const draw=()=>sceneryBatches(gl,scene).draw(layer,identity4(),false);
  assert.equal(draw(),null);
  scene.positions.fill(20);
  assert.deepEqual(draw(),{runs:0,vertices:0});
  assert.equal(buffer.length,0);
  // A segment crosses the whole screen. None of its three vertices
  // are inside, and a single vertex test would lose the triangle.
  scene.positions.set([-4,-4,0,4,-4,0,0,4,0],288*6);
  assert.deepEqual(draw(),{runs:1,vertices:288});
  scene.positions.fill(0,288*15);
  scene.positions[0]=2;scene.positions[1]=0;scene.positions[2]=0;
  scene.colors[3]=-1.88;
  assert.deepEqual(draw(),{runs:3,vertices:1158});
  assert.deepEqual(buffer,[[[576],[288]],[[0,576,1440],[288,288,582]]]);
});
