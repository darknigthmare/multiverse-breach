import test from 'node:test';
import assert from 'node:assert/strict';
import { BalconyLap } from '../../src/game/kart/balconyLap.js';
import { balconyEcho,readBalconyLap,exportBalconyLap } from '../../src/game/kart/balconyEcho.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';

const course=Object.values(getKartUniverseTracks());
const id=course.find(t=>t.universe==='Thalassa Mnémique').id;
function record(id,keep){
  const lap=new BalconyLap(id);
  lap.start();
  while(lap.phase==='drive'){
    lap.step({lane:lap.target?.lane??0,gas:lap.frames%180<95,drift:lap.frames%70<50});
    keep?.(lap.engine.player);
  }
  assert.equal(lap.phase,'finish');
  lap.dispose();
  return lap.score;
}

test('sharing carries only steering and pedals, on the selected track, with no imported rewards',()=>{
  const score=record(id),raw=exportBalconyLap(id,score),data=JSON.parse(raw);
  assert.deepEqual(Object.keys(data).sort(),['format','id','keys']);
  assert.ok(raw.length<520);
  assert.deepEqual(readBalconyLap(id,raw),score);
  data.points=-5;data.hits=0;data.frames=5;data.coins=999;
  assert.deepEqual(readBalconyLap(id,JSON.stringify(data)),score);
  const tamper=change=>JSON.stringify({...data,...change});
  for(const bad of [null,raw.slice(0,-2),'null','[]','{',' '.repeat(8300)+raw,
    tamper({id:'other'}),tamper({format:'v2'}),tamper({keys:[data.keys]}),
    tamper({keys:'A9999'}),tamper({keys:data.keys+'G'}),tamper({keys:'B7'})]){
    assert.equal(readBalconyLap(id,bad),null);
  }
  assert.equal(readBalconyLap(course.find(t=>t.id!==id).id,raw),null);
  assert.equal(exportBalconyLap(id,null),'');
});

test('the ghost frame matches live inputs and leaves all simulation state untouched',()=>{
  const path=[];
  const point=({x,y,angle,speed,drift,boost,routeSegment})=>[x,y,angle,speed,drift,boost,routeSegment];
  const sample=record(id,p=>path.push(point(p)));
  const echo=balconyEcho(id,sample);
  assert.equal(echo.tape,sample.tape);
  for(const i of [0,-5,2.4,sample.frames+1])assert.equal(echo.at(i),null);
  const lap=new BalconyLap(id),solo=new BalconyLap(id);
  lap.start();solo.start();
  for(let i=1;i<=path.length;i++){
    const ghost=echo.at(i,lap.engine.player.kartSpec);
    assert.deepEqual(point(ghost),path[i-1]);
    lap.ghost=ghost;
    lap.draw(e=>{
      assert.equal(e.trial.ghost,ghost);
      assert.equal(e.opponents.length,0);
    });
    assert.equal(lap.engine.trial,null);
    lap.step();solo.step();
    assert.deepEqual(point(lap.engine.player),point(solo.engine.player));
  }
  assert.deepEqual(lap.score,solo.score);
  lap.restart();
  assert.equal(lap.ghost,null);
  lap.dispose();solo.dispose();
});
