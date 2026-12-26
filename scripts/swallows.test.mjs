import test from 'node:test';
import assert from 'node:assert/strict';
import { posts, lastPost } from '../src/game/swallowLetters.js';
import { flightMaps } from '../src/game/swallowMaps.js';
import { span,rows,keys,redRow,glide,launch,makeFlight,replayFlight,flightRoute,postalLedger,deliverLetter,resumeLetter } from '../src/game/swallows.js';

const routes=new Map(posts.map(({field})=>[field.id,['A','B'].map(b=>flightRoute(field,launch(field),b))]));
test('21 letters, original cities, two replies in both languages and a unique seal per destination',()=>{
  assert.equal(posts.length,21);
  assert.equal(new Set(posts.map(p=>p.world)).size,21);
  assert.equal(new Set(posts.map(p=>p.note.mark)).size,21);
  assert.equal(new Set(posts.map(p=>p.field.cells)).size,21);
  assert.deepEqual(posts.map(p=>p.id),Object.keys(flightMaps));
  for(const p of posts){
    assert.ok(p.place.every(Boolean));
    for(const text of [p.note.message,p.note.A,p.note.B])assert.ok(text.length===2 && text.every(s=>s.length>=35));
    if(p.id!==lastPost)assert.ok(p.image.includes('/'+p.id+'/stages/'));
    const {cells,sparks}=p.field;
    assert.equal(cells.length,span*rows);
    assert.equal(sparks.length,3);
    for(const c of 'SAB')assert.equal(cells.split(c).length,2);
  }
});
test('all 42 branches are reachable, the last three sectors require the key, all press lanes observe red',()=>{
  for(const {field,id,sector} of posts){
    for(const [j,path] of routes.get(id).entries()){
      const box=j?'B':'A';
      assert.ok(path && path.length<=24,id);
      let s=launch(field);
      for(const key of path){
        const blocked=redRow(field,s);
        s=glide(field,s,key);
        assert.notEqual(Math.floor(s.at/span),blocked);
      }
      assert.equal(s.mask,7);
      assert.equal(s.delivered,box);
      assert.equal(s.opened,sector>0);
      assert.equal(glide(field,s,'L'),null);
      assert.equal(replayFlight(field,path+'U'),null);
      if(sector>0){
        const sealed=makeFlight(id,field.cells.replace('K','.'),field.press);
        assert.equal(flightRoute(sealed,launch(sealed),box),null);
      }
    }
  }
});
test('progression, alternate recipient, last reply, interrupted mail, hidden worlds and old profile',()=>{
  const base={completedStages:[42],gold:115,districtGlass:{somewhere:{mask:2}}};
  let progress=base;
  const [first,second]=posts;
  const end=posts.at(-1);
  const known=[...postalLedger(progress,posts).opened];
  assert.equal(known.length,5);
  assert.equal(deliverLetter(progress,posts,end.id,routes.get(end.id)[0]),base);
  const draft={id:second.id,path:routes.get(second.id)[0].slice(0,3)};
  progress={...progress,mailDraft:draft};
  assert.deepEqual(resumeLetter(progress,posts),draft);
  assert.equal(resumeLetter(progress,[first]),null);
  for(const p of posts){
    for(const [j,path] of routes.get(p.id).entries()){
      const bad=path.slice(0,-1);
      assert.equal(deliverLetter(progress,posts,p.id,bad),progress);
      progress=JSON.parse(JSON.stringify(deliverLetter(progress,posts,p.id,path)));
      const ledger=postalLedger(progress,posts),row=ledger.records.get(p.id);
      if(p===first)assert.deepEqual(resumeLetter(progress,posts),draft);
      else assert.equal(resumeLetter(progress,posts),null);
      assert.equal(row.last,j?'B':'A');
      assert.ok(row.A);
      assert.equal(ledger.publicCount,j||p===end?0:1);
    }
  }
  assert.equal(postalLedger(progress,posts).stamps,42);
  assert.equal(postalLedger(progress,posts).cleared,21);
  assert.deepEqual(progress.completedStages,base.completedStages);
  assert.equal(progress.gold,115);
  assert.deepEqual(progress.districtGlass,base.districtGlass);
  assert.equal(deliverLetter(progress,posts.slice(1),first.id,routes.get(first.id)[0]),progress);
});
test('reject invalid directions, damaged records, oversize replays, wind loops and row wrap',()=>{
  const {field,id}=posts[0];
  const forged={postOffice:{[id]:{A:routes.get(id)[1],B:'wait',last:'A'}}};
  assert.equal(postalLedger(forged,posts).cleared,0);
  for(const path of [false,null,{},2,'X','U'.repeat(129)])assert.equal(replayFlight(field,path),null);
  const loop=makeFlight('test','S><....' + '.'.repeat(35));
  assert.equal(glide(loop,launch(loop),'R'),null);
  assert.equal(glide(loop,launch(loop),'L'),null);
  assert.equal(glide(loop,launch(loop),'U'),null);
  assert.equal(keys.length,4);
});
