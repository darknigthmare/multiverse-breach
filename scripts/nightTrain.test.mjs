import test from 'node:test';
import assert from 'node:assert/strict';
import { posts,lastPost } from '../src/game/swallowLetters.js';
import { launch,flightRoute,deliverLetter } from '../src/game/swallows.js';
import { startWire,wireRoute,saveWire } from '../src/game/copperLine.js';
import { nightDispatches } from '../src/game/nightDispatches.js';
import { trainFight,boarding,playTurn,trainHint,replayTrain,saveTrain,trainBook,nightRecord,forecast } from '../src/game/nightTrain.js';

const first=posts[0],end=posts.find(p=>p.id===lastPost);
const fight=trainFight(first,'A');
const route=(f,key='C')=>trainHint(f,boarding(f),key);
let seed={oldFlag:true};
for(const {id,field} of posts){
  for(const box of ['A','B']){
    seed=deliverLetter(seed,posts,id,flightRoute(field,launch(field),box));
    seed=saveWire(seed,field,box,wireRoute(field,startWire(field,box)));
  }
}

test('21 scores, 42 encounters, 84 decisions can be cleared through the previous two activities',()=>{
  let book=seed;
  assert.equal(new Set(Object.values(nightDispatches).map(s=>s.score)).size,21);
  const scripts=new Set();
  for(const post of posts){
    const script=nightDispatches[post.id];
    assert.match(script.score,/^[1-7]+$/);
    for(const text of [script.name,script.approach,script.open,script.shelter]){
      assert.equal(text.length,2);
      for(const sentence of text){
        assert.ok(sentence.trim());
        assert.ok(!scripts.has(sentence),sentence);
        scripts.add(sentence);
      }
    }
    for(const box of ['A','B']){
      const f=trainFight(post,box);
      assert.equal(f.stages.length,post===end?3:2);
      for(const choice of ['C','V']){
        const path=route(f,choice);
        const fork=replayTrain(f,path.slice(0,path.indexOf(choice)));
        assert.equal(fork.status,'fork');
        assert.equal(playTurn(f,fork,'F'),null);
        const decision=playTurn(f,fork,choice);
        assert.equal(decision.turn,fork.turn);
        if(choice==='C')assert.equal(decision.energy,3);
        else assert.equal(decision.hp,Math.min(fork.hp+3,6));
        const result=replayTrain(f,path);
        assert.equal(result.status,'won');
        assert.equal(result.fork,choice);
        assert.equal(result.turn,path.length-1);
        assert.ok(result.turn<=f.limit);
        assert.equal(trainHint(f,result),null);
        book=saveTrain(book,posts,post.id,box,path);
        assert.deepEqual(nightRecord(book,post,box).latest,result);
      }
    }
  }
  const tally=trainBook(JSON.parse(JSON.stringify(book)),posts);
  assert.deepEqual([tally.wins,tally.branches,tally.places,tally.missing.length],[42,84,21,0]);
  assert.equal(book.copperLine,seed.copperLine);
  assert.equal(book.postOffice,seed.postOffice);
  assert.ok(book.oldFlag);
  assert.equal(seed.nightTrain,undefined);
});

test('Local wire, stamp and visible guardians gate access, a hidden chapter keeps its save',()=>{
  const finale=route(trainFight(end,'A'));
  assert.equal(saveTrain(seed,posts,lastPost,'A',finale),seed);
  const gates=trainBook(seed,posts).missing;
  assert.equal(gates.length,4);
  const filtered=posts.filter(p=>!gates.includes(p));
  assert.equal(saveTrain(seed,filtered,gates[0].id,'A',''),seed);
  const won=saveTrain(seed,filtered,lastPost,'A',finale);
  assert.equal(trainBook(won,filtered).wins,1);
  assert.equal(saveTrain(won,posts,lastPost,'B',''),won);
  assert.equal(trainBook(won,posts).missing.length,4);
  for(const p of [{...seed,postOffice:{}},{...seed,copperLine:{}},{}]){
    assert.equal(nightRecord(p,first,'A'),null);
    assert.equal(saveTrain(p,posts,first.id,'A',route(fight)),p);
  }
});

test('Interrupted, lost and repeat attempts preserve proofs and survive a reload',()=>{
  const win=route(fight);
  let progress=saveTrain(seed,posts,first.id,'A',win);
  const path=route(fight,'V');
  for(let n=0;n<path.length;n++){
    const draft=path.slice(0,n);
    progress=JSON.parse(JSON.stringify(saveTrain(progress,posts,first.id,'A',draft)));
    const r=nightRecord(progress,first,'A');
    assert.equal(r.latest.path,win);
    assert.deepEqual(r.draft,replayTrain(fight,draft));
    assert.equal(replayTrain(fight,draft+trainHint(fight,r.draft,'V')).status,'won');
  }
  let loss=boarding(fight);
  while(['fight','fork'].includes(loss.status))loss=playTurn(fight,loss,loss.status==='fork'?'C':'F');
  assert.equal(loss.status,'lost');
  progress=saveTrain(progress,posts,first.id,'A',loss.path);
  assert.deepEqual(nightRecord(progress,first,'A').draft,loss);
  progress=saveTrain(progress,posts,first.id,'A',path);
  assert.deepEqual(saveTrain(progress,posts,first.id,'A',path),progress);
  const tally=trainBook(progress,posts);
  assert.equal(tally.rows.get(first.id).A.draft,null);
  assert.equal(tally.wins,1);
  assert.equal(tally.branches,2);
});

test('Replayed inputs reject impossible turns, forged victories and mismatched branches',()=>{
  const win=route(fight);
  for(const input of [null,42,[],{},'LL','RR','X','CV','GG','💥',win+'F','G'.repeat(999)]){
    assert.equal(replayTrain(fight,input),null);
    assert.equal(saveTrain(seed,posts,first.id,'A',input),seed);
  }
  for(const entry of [{C:'GG',draft:'XX'},{V:win,latest:'V',draft:win}]){
    const fake={...seed,nightTrain:{[first.id]:{A:entry}}};
    assert.equal(trainBook(fake,posts).wins,0);
    assert.equal(nightRecord(fake,first,'A').draft,null);
  }
  assert.equal(saveTrain(seed,posts,first.id,'Q',win),seed);
});

test('Tracking, piercing, drain and both charged powers change the actual turn result',()=>{
  const f=n=>trainFight(posts.find(p=>p.sector===n),'A');
  const prepared={...boarding(fight),turn:2,hp:3,energy:3};
  const aim=forecast(f(2),prepared).target;
  const pierce=playTurn(f(2),{...prepared,lane:aim},'G');
  assert.equal(pierce.hp,1);
  assert.equal(pierce.parries,0);
  assert.equal(playTurn(f(1),prepared,'G').parries,1);
  const lane=[0,1,2].find(i=>forecast(f(3),prepared).mask&(1<<i));
  assert.equal(playTurn(f(3),{...prepared,lane},'F').energy,0);
  const a=playTurn(fight,prepared,'X'),b=playTurn(trainFight(first,'B'),prepared,'X');
  assert.deepEqual([a.hp,a.energy,a.event.dealt,b.hp,b.energy,b.event.dealt],[3,0,6,5,0,4]);
});
