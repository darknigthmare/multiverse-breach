import test from 'node:test';
import assert from 'node:assert/strict';
import { posts } from '../src/game/swallowLetters.js';
import { launch,flightRoute,deliverLetter,postalLedger } from '../src/game/swallows.js';
import { copperVoices } from '../src/game/copperVoices.js';
import {
  startWire,wireTarget,wireLimit,wireRoute,wireRecord,wireLedger,retraceWire,saveWire
} from '../src/game/copperLine.js';

test('All 42 foot routes connect three relays in order and coexist with both validated flight receipts',()=>{
  let progress={mailDraft:{id:'another'}};
  const dialogue=new Set();
  for(const {id,field} of posts){
    assert.equal(copperVoices[id].length,3);
    for(const line of copperVoices[id]){
      assert.equal(line.length,2);
      for(const voice of line) {
        assert.ok(voice.length>15);
        dialogue.add(voice);
      }
    }
    const a=wireTarget(field,startWire(field,'A')),b=wireTarget(field,startWire(field,'B'));
    assert.notEqual(a,b);
    for(const box of ['A','B']){
      const path=wireRoute(field,startWire(field,box));
      assert.ok(path.length>=6&&path.length<=wireLimit(field,box));
      if(field.press)assert.equal(path.length,wireLimit(field,box));
      assert.equal(saveWire(progress,field,box,path),progress);
      progress=deliverLetter(progress,posts,id,flightRoute(field,launch(field),box));
      const draft=path.slice(0,4);
      progress=saveWire(progress,field,box,draft);
      const pending=wireRecord(JSON.parse(JSON.stringify(progress)),field,box);
      assert.equal(pending.path,draft);
      const suffix=wireRoute(field,pending);
      assert.equal(suffix.length,path.length-draft.length);
      const complete=retraceWire(field,box,draft+suffix);
      assert.equal(complete.done,true);
      assert.equal(complete.linked,3);
      assert.equal(complete.at,field.start);
      assert.equal(complete.trail.length,path.length+1);
      progress=saveWire(progress,field,box,path);
      assert.equal(saveWire(progress,field,box,''),progress);
      assert.equal(saveWire(progress,field,box,draft),progress);
      assert.ok(wireRecord(progress,field,box).done);
    }
  }
  assert.equal(dialogue.size,126);
  assert.deepEqual(progress.mailDraft,{id:'another'});
  const book=postalLedger(progress,posts);
  assert.equal(book.stamps,42);
  assert.deepEqual(wireLedger(progress,posts,book.records),{worlds:21,lines:42});
  assert.deepEqual(wireLedger(progress,posts.slice(3),book.records),{worlds:18,lines:36});
});

test('Corrupt saves, invalid steps, overrun and missed stamps cannot light a line',()=>{
  const {id,field}=posts[0];
  const path=wireRoute(field,startWire(field,'A'));
  const forged={postOffice:{[id]:{A:'invalid'}},copperLine:{[id]:{A:path}}};
  assert.equal(wireRecord(forged,field,'A'),null);
  const proof=deliverLetter({},posts,id,flightRoute(field,launch(field),'A'));
  assert.equal(saveWire(proof,field,'B',path),proof);
  for(const bad of [false,null,{},'L'.repeat(160),'?','RR',path+'D']){
    assert.equal(retraceWire(field,'A',bad),null);
    assert.equal(saveWire(proof,field,'A',bad),proof);
    assert.equal(wireRecord({...proof,copperLine:{[id]:{A:bad}}},field,'A').path,'');
  }
  assert.equal(saveWire(proof,field,'last',path),proof);
});
