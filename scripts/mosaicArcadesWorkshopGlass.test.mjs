import test from 'node:test';
import assert from 'node:assert/strict';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';
import { courtGlass } from '../src/game/mosaicCourtGlass.js';
import { watchPlan } from '../src/game/watch/round.js';
import { roomPlan,roomRoute } from '../src/game/watch/roomPlans.js';
import { workbenches } from '../src/game/watch/shopFloor.js';
import { glassPieces,restoredGlass,mismatch } from '../src/game/watch/glassPieces.js';
import {
  glassAction,glassGuide,glassRecord,glassReplay,glassSave,glassStart,glassStep
} from '../src/game/watch/glassTour.js';
import { tourGuide,tourSave,tourLimit } from '../src/game/watch/roomTour.js';
import { glassNotebook,roomNotebook } from '../src/game/watch/roomNotebook.js';

const districts=function*(){
  for(const world of horizonWorlds()){
    const plan=watchPlan(world);
    for(const post of plan.posts)yield roomPlan(plan,post);
  }
};
const blank=Array(9).fill(0);
test('The four artisans cut the actual local drawing once with four readable impressions each',t=>{
  const cuts=new Set(),answers=[0,0,0,0];
  let panes=0,min=81,max=0,distance=81;
  for(const room of districts()){
    const {panels,mark,board}=glassPieces(room);
    const motif=courtGlass(room.world);
    assert.deepEqual(mark,motif);
    assert.equal(panels.length,4);
    assert.ok(new Set(panels.map(s=>s.face)).size>=3);
    const identity=panels.map(s=>s.pattern.join()).sort().join('/');
    assert.ok(!cuts.has(identity));
    cuts.add(identity);
    const seen=Array(9).fill(0);
    for(const [j,{pattern,item,tile,at,sides,face}] of panels.entries()){
      const bench=workbenches(room)[j];
      assert.deepEqual([item,tile,at],[bench.item,bench.tile,bench.at]);
      assert.equal(board.nearby[at],j);
      assert.equal(sides.length,4);
      assert.deepEqual(sides[face],pattern);
      const n=mismatch(blank,pattern).length;
      assert.ok(n>=3);
      min=Math.min(min,n);max=Math.max(max,n);
      panes+=n;answers[face]++;
      for(let y=0;y<9;y++){
        assert.equal(seen[y]&pattern[y],0);
        seen[y]|=pattern[y];
      }
      for(let k=0;k<4;k++){
        assert.equal(sides[k].length,9);
        assert.ok(sides[k].every(bits=>Number.isInteger(bits)&&bits>=0&&bits<=511));
        assert.equal(mismatch(blank,sides[k]).length,n);
        for(let l=k+1;l<4;l++){
          const diff=mismatch(sides[k],sides[l]);
          assert.ok(diff.length>=4);
          distance=Math.min(distance,diff.length);
        }
      }
      assert.deepEqual(restoredGlass(room,1<<j),pattern);
    }
    assert.deepEqual(seen,motif);
    assert.deepEqual(restoredGlass(room,15),motif);
    assert.deepEqual(restoredGlass(room,0),blank);
  }
  assert.equal(cuts.size,1588);
  assert.equal(panes,55354);
  t.diagnostic(JSON.stringify({assemblies:cuts.size,panes,min,max,distance,answers}));
});

// Independent check on the compressed graph of five stations. Enumerate
// all 24 orders rather than searching tile/collected-mask like the guide.
function shortest(room){
  const stops=[...workbenches(room).map(s=>s.at),room.start];
  const distance=stops.map(at=>stops.map(dest=>roomRoute(room,at,dest).length));
  function best(i,rest){
    if(!rest.length)return distance[i][4]+1;
    return Math.min(...rest.map(j=>distance[i][j]+1+best(j,rest.filter(k=>j!==k))));
  }
  return best(4,[0,1,2,3]);
}

test('Sign at the desk only after four valid faces, including interruptions, mistakes and replays',t=>{
  const moves=new Set(),walks=new Set();
  let total=0,min=999,max=0,misses=0,correct=0;
  for(const room of districts()){
    const guide=glassGuide(room);
    assert.equal(guide.length,shortest(room));
    min=Math.min(min,guide.length);max=Math.max(max,guide.length);total+=guide.length;
    moves.add(guide);walks.add(guide.replace(/[abcd]/g,'!'));
    let state=glassStart(room),walk='';
    assert.equal(glassAction(room,state),-1);
    assert.equal(glassStep(room,state,'a'),null);
    assert.equal(glassStep(room,state,'E'),null);
    for(const key of guide){
      assert.equal(walk+glassGuide(room,state),guide);
      const i=glassAction(room,state);
      if('abcd'.includes(key)){
        assert.ok(i>=0&&i<4);
        assert.equal(glassStep(room,state,'E'),null);
        for(const letter of 'abcd'){
          if(letter===key)continue;
          const bad=glassStep(room,state,letter);
          assert.deepEqual(bad,{...state,misses:1});
          const half=glassSave(room,null,walk+letter);
          const resumed=glassRecord(room,half);
          assert.deepEqual(glassReplay(room,resumed.walk),bad);
          assert.equal(glassGuide(room,bad),guide.slice(walk.length));
          misses++;
        }
        correct++;
      }
      if(key==='E')assert.equal(i,4);
      state=glassStep(room,state,key);
      assert.ok(state);
      if('abcd'.includes(key)){
        assert.equal(glassAction(room,state),-1);
        assert.equal(glassStep(room,state,key),null);
        assert.ok(state.lit&(1<<i));
      }
      walk+=key;
    }
    assert.deepEqual(state,{at:room.start,lit:15,misses:0,finish:true});
    const record=glassSave(room,null,walk);
    assert.equal(record.walk,'');
    assert.equal(record.best,walk);
    assert.deepEqual(glassRecord(room,record),record);
    assert.equal(glassReplay(room,walk+'E'),null);
    assert.equal(glassRecord(room,{...record,best:walk.slice(1)}),null);
    assert.equal(glassRecord(room,{...record,walk}),null);
    assert.equal(glassRecord(room,{...record,glass:'x'}),null);
    assert.equal(glassGuide(room,state),'');
  }
  assert.equal(moves.size,1588);
  assert.equal(correct,6352);
  assert.equal(misses,19056);
  t.diagnostic(JSON.stringify({guides:moves.size,paths:walks.size,total,min,max,correct,misses}));
});

test('Two buildings, visit and glass books, stale tabs, protected storage and maximum length',()=>{
  const plan=watchPlan('Thalassa Mnémique');
  const [room,other]=plan.posts.map(post=>roomPlan(plan,post));
  const memory=new Map(),win={localStorage:memory};
  memory.getItem=k=>memory.get(k);
  memory.setItem=(k,v)=>memory.set(k,v);
  const local=glassNotebook(win),bible=glassNotebook(win,true),gallery=roomNotebook(win);
  const guide=glassGuide(room),first=guide.search(/[abcd]/);
  const missed='abcd'[('abcd'.indexOf(guide[first])+1)%4];
  const wrong=guide.slice(0,first)+missed+guide.slice(first);
  const draft=glassSave(room,null,wrong.slice(0,first+1)),slow=glassSave(room,null,wrong);
  const full=glassSave(room,null,guide);
  assert.ok(local.save(room,null,draft));
  assert.equal(local.save(room,null,glassSave(room,null,'')),false);
  assert.equal(local.save(other,null,draft),false);
  assert.equal(local.save(room,draft,slow).best,wrong);
  const next=local.save(room,slow,draft);
  assert.equal(next.best,wrong);
  const merged=local.save(room,slow,full);
  assert.equal(merged.walk,draft.walk);
  assert.equal(merged.best,guide);
  assert.deepEqual(local.read(room),merged);
  assert.equal(local.read(other),null);
  assert.equal(bible.read(room),null);
  assert.equal(gallery.read(room),null);
  assert.equal(gallery.save(room,null,full),false);
  assert.equal(local.save(room,merged,tourSave(room,null,tourGuide(room))),false);
  assert.ok(gallery.save(room,null,tourSave(room,null,tourGuide(room))));
  assert.ok(bible.save(room,null,slow));
  assert.equal(memory.size,3);
  assert.deepEqual(local.read(room),merged);
  assert.equal(bible.read(room).best,wrong);
  const prefix=guide.slice(0,first),suffix=guide.slice(first);
  const final=prefix+missed.repeat(tourLimit-guide.length)+suffix;
  assert.equal(glassReplay(room,final).finish,true);
  assert.equal(glassReplay(room,prefix+missed.repeat(tourLimit-first)),null);
  assert.equal(glassReplay(room,final+'!'),null);
  const locked=glassNotebook({get localStorage(){throw Error('locked');}});
  assert.equal(locked.read(room),null);
  assert.equal(locked.save(room,null,full),false);
});
