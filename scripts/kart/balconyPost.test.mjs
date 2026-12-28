import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { BalconyLap } from '../../src/game/kart/balconyLap.js';
import { deliveryRoutes } from '../../src/game/kart/balconyRoutes.js';
import { postLap,postStamps,postTime } from '../../src/game/kart/balconyPost.js';
import { checkLap,balconyBook,packLap } from '../../src/game/kart/balconyBook.js';
import proofs from './balconyGold.json' with {type:'json'};

const tracks=Object.values(getKartUniverseTracks());

test('each courier and each faster three-stamp proof drives nine gates on its own actual course',t=>{
  const courses=new Set(),routes=new Set();
  let shortest=Infinity,margin=Infinity,points=900;
  const {length}=tracks;
  assert.equal(length,525);
  for(const {id,universe} of tracks){
    const key=id.slice(-8);
    courses.add(key);
    const courier=postLap(id);
    assert.equal(courier?.hits,9,universe);
    assert.equal(courier.frames,postTime(id));
    routes.add(courier.tape);
    assert.equal(postStamps(id,{best:courier,quick:courier})[2],false);
    const proof=checkLap(id,proofs[key]);
    assert.equal(proof?.hits,9,universe);
    assert.deepEqual(postStamps(id,{best:proof,quick:proof}),[true,true,true],universe);
    margin=Math.min(margin,courier.frames-proof.frames);
    shortest=Math.min(shortest,proof.frames);
    points=Math.min(points,proof.points);
  }
  for(const rows of [deliveryRoutes,proofs])assert.equal(Object.keys(rows).length,length);
  assert.equal(courses.size,length);
  assert.equal(routes.size,length);
  assert.ok(margin>=50);
  t.diagnostic(JSON.stringify({length,shortest,margin,points}));
});

test('best accuracy and quickest delivery survive each other and reload in either order',()=>{
  const {id}=tracks.find(t=>t.universe==='Thalassa Mnémique');
  const accurate=postLap(id),fast=checkLap(id,proofs[id.slice(-8)]);
  assert.ok(accurate.frames>fast.frames);
  assert.ok(accurate.points>fast.points);
  const lap=new BalconyLap(id);
  for(const order of [[fast,accurate],[accurate,fast]]){
    let value=null;
    const storage={getItem:()=>value,setItem:(key,next)=>{value=next;}};
    const book=balconyBook(id,storage);
    assert.deepEqual(postStamps(id,book),[false,false,false]);
    for(const run of order){
      lap.restart();lap.start();
      for(const key of run.tape)lap.step(key);
      book.record(lap);
    }
    const restored=balconyBook(id,storage);
    assert.deepEqual(restored.best,accurate);
    assert.deepEqual(restored.quick,fast);
    assert.deepEqual(postStamps(id,restored),[true,true,true]);
    value=packLap(accurate.tape)+'|invalid';
    const old=balconyBook(id,storage);
    assert.deepEqual(old.best,accurate);
    assert.equal(postStamps(id,old)[2],false);
    value=packLap(fast.tape);
    assert.equal(balconyBook(id,storage).quick.frames,fast.frames);
  }
  lap.dispose();
});
