import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { balconyCrossing,balconyGates } from '../../src/game/kart/balconyGates.js';
import { BalconyLap,balconyLimit } from '../../src/game/kart/balconyLap.js';
import { balconyBook,checkLap,fasterLap,packLap } from '../../src/game/kart/balconyBook.js';

const tracks=Object.values(getKartUniverseTracks());
const id=tracks[0].id;

function drive(lap,delay,fixture){
  lap.start();
  let time=0,lane=0;
  while(lap.phase==='drive'){
    const n=lap.marks.length;
    const goal=lap.target?.lane??0;
    lap.step(fixture?fixture(lap):{lane:n&&lap.frames-time<delay?lane:goal});
    if(lap.marks.length>n){
      time=lap.frames;
      lane=goal;
    }
  }
  assert.equal(lap.phase,'finish',lap.engine.track.universe);
  return lap.score;
}

test('every balcony is reachable at cruise speed, including with a third of a second of reaction time',t=>{
  let count=0,minGap=Infinity,longest=0;
  for(const track of tracks){
    const original=JSON.stringify(track);
    const lap=new BalconyLap(track.id);
    const {engine:e,gates}=lap;
    const positions=e.track.environment.quarter.sites;
    assert.equal(gates.length,9);
    assert.deepEqual(gates.map(g=>g.lane).sort(),[-1,-1,-1,0,0,0,1,1,1]);
    for(const [i,g] of gates.entries()){
      assert.equal(g.block,positions[i].block);
      assert.equal(g.block.sector,i+1);
      assert.ok(Math.abs(g.d-positions[i].d)<=60.001);
      assert.ok(Math.abs(Math.hypot(g.tx,g.tz)-1)<1e-8);
      if(i)minGap=Math.min(minGap,g.d-gates[i-1].d);
    }
    assert.equal(e.practice,true);
    assert.equal(e.passages,null);
    assert.equal(e.track.hazards.length,0);
    assert.equal(e.opponents.length,0);
    for(const delay of [0,20]){
      lap.restart();
      const score=drive(lap,delay);
      assert.equal(score.hits,9,track.universe);
      assert.equal(e.player.lap,1);
      assert.ok(score.points>=9&&score.points<=900);
      assert.ok(score.splits.every((frame,i)=>frame-(score.splits[i-1]||0)>=55));
      longest=Math.max(longest,score.frames);
      count+=score.hits;
    }
    lap.restart();
    const idle=drive(lap,0,()=>({}));
    assert.equal(idle.hits,3);
    assert.deepEqual(lap.marks.map(m=>!!m.points),gates.map(g=>!g.lane));
    assert.equal(JSON.stringify(track),original);
    lap.dispose();
  }
  assert.ok(tracks.length>=525);
  assert.ok(minGap>100);
  assert.ok(longest<26*60);
  t.diagnostic(JSON.stringify({tracks:tracks.length,count,minGap,longest}));
});

test('the axle crosses the intended segment once, forward, inside its pitch',()=>{
  const g={d:120,x:10,y:15,tx:1,tz:0,radius:10};
  const u={x:9,y:16},v={x:11,y:14};
  assert.deepEqual(balconyCrossing(g,u,v,118),{deviation:0,points:100});
  assert.equal(balconyCrossing(g,v,u,118),null);
  assert.equal(balconyCrossing(g,u,v,8),null);
  assert.equal(balconyCrossing(g,u,{x:83,y:15},118),null);
  assert.equal(balconyCrossing(g,{x:9,y:25},{x:11,y:25},118).points,1);
  assert.equal(balconyCrossing(g,{x:9,y:26},{x:11,y:26},118).points,0);
  assert.deepEqual(balconyGates(null,[]),[]);
  assert.throws(()=>new BalconyLap('nexus_archive_loop'),/nine-sector/);
});

test('pause, timeout, failure during rendering and fast drift all preserve the replay rules',()=>{
  const lap=new BalconyLap(id,null,{buildings:false});
  assert.equal(lap.engine.track.environment.quarter,undefined);
  lap.step({lane:1});
  assert.equal(lap.frames,0);
  lap.start();
  for(let i=0;i<30;i++)lap.step({brake:true});
  assert.equal(lap.engine.player.speed,0);
  lap.pause();
  lap.step({gas:true});
  assert.equal(lap.frames,30);
  assert.throws(()=>lap.draw(e=>{
    assert.equal(e.passages.gates[0],lap.target);
    throw Error('painting');
  }),/painting/);
  assert.equal(lap.engine.passages,null);
  lap.start();
  while(lap.phase==='drive')lap.step({brake:true});
  assert.equal(lap.frames,balconyLimit);
  assert.equal(lap.phase,'timeout');
  assert.equal(checkLap(id,packLap(lap.tape)),null);
  lap.restart();
  let turbo=false;
  const fast=drive(lap,0,run=>{
    turbo||=run.engine.player.boost>0;
    return {lane:run.target?.lane,gas:true,drift:run.frames%100<70};
  });
  assert.equal(turbo,true);
  assert.ok(fast.frames<20*60);
  const bytes=packLap(fast.tape);
  assert.ok(bytes.length<fast.frames/4);
  assert.deepEqual(checkLap(id,bytes),fast);
  for(const bad of ['',null,false,'B1','R0','ABC\n','X3000','XX','A.0','Z4','B0001','B4B5',bytes+'B',packLap(fast.tape.slice(1))]){
    assert.equal(checkLap(id,bad),null);
  }
  lap.dispose();
});

test('the book ranks deliveries, accuracy, then time, and keeps better results from another run',()=>{
  const store=new Map();
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  const book=balconyBook(id,storage),other=balconyBook(id,storage);
  const lap=new BalconyLap(id);
  assert.equal(book.record(lap).saved,false);
  const clean=drive(lap,0);
  assert.deepEqual(book.record(lap),{improved:true,saved:true});
  assert.equal(store.size,1);
  for(const v of store.values())assert.equal(v,packLap(clean.tape));
  lap.restart();
  const idle=drive(lap,0,()=>({}));
  assert.deepEqual(other.record(lap),{improved:false,saved:true});
  assert.deepEqual(other.best,clean);
  assert.deepEqual(balconyBook(id,storage).best,clean);
  assert.equal(balconyBook(tracks[1].id,storage).best,null);
  assert.equal(fasterLap({...idle,points:900,frames:1},clean),false);
  assert.equal(fasterLap({...clean,points:clean.points-1,frames:1},clean),false);
  assert.equal(fasterLap({...clean,frames:clean.frames-1},clean),true);
  const memory=balconyBook(id,null);
  assert.deepEqual(memory.record(lap),{improved:true,saved:false});
  assert.deepEqual(memory.best,idle);
  lap.dispose();
});
