import test from 'node:test';
import assert from 'node:assert/strict';
import { monumentSize } from '../src/game/watch/monumentSize.js';
import { watchPlan } from '../src/game/watch/round.js';
import { roomPlan } from '../src/game/watch/roomPlans.js';
import { tourGuide,tourRecord,tourReplay,tourSave } from '../src/game/watch/roomTour.js';
import { roomNotebook } from '../src/game/watch/roomNotebook.js';
import { displayLabels } from '../src/game/watch/roomLabels.js';
import { workshopExhibits } from '../src/game/watch/roomExhibits.js';
import { artisanNotes } from '../src/game/watch/roomStories.js';
import { places } from '../src/game/watch/roomOrders.js';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';

const marked=(r,s)=>r.stops.filter((_,i)=>s.lit&(1<<i)).sort((a,b)=>a-b);
const sorted=slots=>slots.slice().sort((a,b)=>a-b);
const stand=cell=>'SLR'.includes(cell)?'@':cell;

test('Curated cases keep the original walking floor, stops, optimal actions and each saved prefix',t=>{
  const table=new Map(),storage={
    getItem:key=>table.get(key)??null,setItem:(key,value)=>table.set(key,value)
  };
  const books=[roomNotebook({localStorage:storage}),roomNotebook({localStorage:storage},true)];
  let rooms=0,changed=0,saved=0,prefixes=0,notes=0;
  const lines=[new Set(),new Set()],checked=new Set(),pairs=new Set();
  for(const world of horizonWorlds()){
    const plan=watchPlan(world),key=plan.street.view.key;
    const cases=workshopExhibits[key];
    if(cases){
      assert.ok(!artisanNotes[key]);
      assert.equal(cases.length,plan.posts.length);
      checked.add(key);
    }
    for(const post of plan.posts){
      const room=roomPlan(plan,post),old=roomPlan(plan,post,places[key][post.index]);
      pairs.add(room.card.stock+'/'+room.card.opening);
      const {width,depth,height}=monumentSize(post.prop);
      assert.ok(Math.max(width,depth)<=10.360001&&height<=22.000001);
      assert.ok(Math.abs(Math.max(width,depth)-10.36)<1e-6||Math.abs(height-22)<1e-6);
      assert.ok(cases||artisanNotes[key]);
      for(const k of [0,1]){
        const note=displayLabels(plan,room,k).notes[0];
        assert.equal(note,cases?cases[post.index][3+k]:artisanNotes[key][post.index][k]);
        assert.ok(!lines[k].has(note),note);lines[k].add(note);
      }
      notes++;
      if(!cases)assert.equal(room.map,old.map);
      if(room.map!==old.map){assert.equal(room.legacyMap,old.map);changed++;}
      else assert.equal(room.legacyMap,null);
      assert.deepEqual(sorted(room.stops),sorted(old.stops));
      assert.deepEqual(room.steps,old.steps);
      assert.equal(Array.from(room.map,stand).join(''),Array.from(old.map,stand).join(''));
      const best=tourGuide(old);
      assert.equal(tourGuide(room),best);
      for(let n=0;n<best.length;n++){
        const walk=best.slice(0,n),v1=tourReplay(old,walk);
        const entry=tourSave(old,tourSave(old,null,best),walk);
        const updated=tourRecord(room,entry);
        assert.equal(updated.walk,walk);
        assert.equal(updated.map,room.map);
        assert.equal(updated.best,best);
        const now=tourReplay(room,updated.walk);
        assert.equal(now.at,v1.at);
        assert.deepEqual(marked(room,now),marked(old,v1));
        prefixes++;
      }
      const unfinished=best.slice(0,best.indexOf('E')+1);
      const entry=tourSave(old,tourSave(old,null,best),unfinished);
      for(const book of books){
        assert.ok(book.save(old,null,entry));
        const reloaded=book.read(room);
        assert.deepEqual(reloaded,{...entry,map:room.map});
        const advanced=tourSave(room,reloaded,best);
        assert.ok(book.save(room,reloaded,advanced));
        assert.deepEqual(book.read(room),advanced);
        saved++;
      }
      assert.equal(tourRecord(room,{...entry,map:null}),null);
      assert.equal(tourRecord(room,{...entry,map:undefined}),null);
      assert.equal(tourRecord(room,{...entry,map:old.map.replace('S','k')}),null);
      rooms++;
    }
  }
  assert.equal(checked.size,Object.keys(workshopExhibits).length);
  assert.deepEqual([rooms,saved,prefixes],[1588,3176,54886]);
  assert.deepEqual([checked.size,notes,pairs.size],[501,1588,256]);
  assert.ok(changed>1100);
  t.diagnostic(JSON.stringify({rooms,changed,saved,prefixes,notes,pairs:pairs.size,languages:lines.map(v=>v.size)}));
});
