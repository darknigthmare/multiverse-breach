import test from 'node:test';
import assert from 'node:assert/strict';
import { posts } from '../src/game/swallowLetters.js';
import { deliverLetter, flightRoute, launch } from '../src/game/swallows.js';
import { saveWire, startWire, wireRoute } from '../src/game/copperLine.js';
import { trainFight, boarding, trainHint, trainBook, saveTrain } from '../src/game/nightTrain.js';
import { dawnLetters } from '../src/game/dawnLetters.js';
import {
  timetable,legs,embark,play,playback,recordTick,contacts,shot,aim,dawnBook,dawnLedger,saveDawn,quota
} from '../src/game/dawnMissions.js';
import { pilot,solution } from './fixtures/dawnRoutes.mjs';

let game={unrelated:{id:123}};
for(const post of posts)for(const box of ['A','B']){
  const {field,id}=post;
  game=deliverLetter(game,posts,id,flightRoute(field,launch(field),box));
  game=saveWire(game,field,box,wireRoute(field,startWire(field,box)));
  const fight=trainFight(post,box);
  for(const key of ['C','V'])game=saveTrain(game,posts,id,box,trainHint(fight,boarding(fight),key));
}
const first=timetable(posts[0],'A','C');
const last=timetable(posts.at(-1),'B','V');

test('All 336 missions have a complete route that survives saving, replay and world order changes',()=>{
  let progress=game;
  const scripts=new Set(),places=new Set(),tracks=new Set();
  for(const post of posts){
    for(const pair of dawnLetters[post.id]){
      assert.equal(pair.length,2);
      for(const line of pair)scripts.add(line);
    }
    for(const box of ['A','B'])for(const choice of ['C','V']){
      const p=timetable(post,box,choice);
      const n=post.id+' '+p.slot;
      assert.deepEqual(dawnBook(progress,p),{draft:null,wins:[]},n);
      for(const [j,leg] of legs.entries()){
        const receipt=solution(p,leg);
        assert.ok(receipt.path,n+' '+leg);
        const finished=playback(p,leg,receipt);
        assert.equal(finished.status,'won',n+' '+leg);
        progress=saveDawn(progress,p,leg,receipt);
        const book=dawnBook(progress,p);
        assert.equal(book.wins.length,j+1);
        assert.deepEqual(book.wins[j],finished);
        assert.equal(book.draft,null);
        assert.equal(saveDawn(progress,p,leg,receipt),progress);
      }
      places.add(n);
      tracks.add(JSON.stringify(p.gates));
    }
  }
  const log=dawnLedger(progress,posts,trainBook(progress,posts));
  assert.deepEqual([log.wins,log.places,log.journeys],[336,21,84]);
  const one=posts.slice(0,1);
  assert.equal(dawnLedger(progress,one,trainBook(progress,one)).journeys,4);
  assert.equal(places.size,84);
  assert.equal(scripts.size,84);
  assert.ok(tracks.size>=21);
  const loaded=JSON.parse(JSON.stringify(progress));
  for(const post of posts.toReversed())for(const box of ['A','B'])for(const choice of ['C','V']){
    assert.equal(dawnBook(loaded,timetable(post,box,choice)).wins.length,4);
  }
  assert.equal(progress.unrelated,game.unrelated);
  assert.equal(progress.nightTrain,game.nightTrain);
  assert.equal(game.dawnLine,undefined);
});

test('Local prerequisites, order, malformed inputs and forged timers cannot complete a mission',()=>{
  for(const data of [{}, {...game,postOffice:{}},{...game,copperLine:{}},{...game,nightTrain:{}}]){
    assert.equal(dawnBook(data,first),null);
    assert.equal(saveDawn(data,first,'rpg',solution(first,'rpg')),data);
  }
  for(const leg of legs.slice(1))assert.equal(saveDawn(game,first,leg,solution(first,leg)),game);
  for(const path of [null,4,{},[],true,'FFF?','GG','X','H','F'.repeat(41)]){
    assert.equal(saveDawn(game,first,'rpg',{path}),game);
  }
  for(const mode of ['kart','fps']){
    for(const r of [{tick:-1,path:''},{tick:2.5,path:''},{tick:9000,path:''},{tick:1,path:'1.X,'},
      {tick:2,path:'1.G,1.G,'},{tick:3,path:'0.,'},{tick:3,path:'0.!!!!!!,'},{tick:3,path:'R'.repeat(20000)}]){
      assert.equal(playback(first,mode,r),null);
    }
  }
  const fake={...game,dawnLine:{[first.post.id]:{AC:{rpg:{path:'F',status:'won'},fps:solution(first,'fps')}}}};
  assert.equal(dawnBook(fake,first).wins.length,0);
});

test('Pausing at mid-race or during a live wave, reloading and executing the remaining inputs is exact',()=>{
  let progress=game;
  for(const mode of legs){
    const receipt=solution(last,mode);
    if(receipt.tick){
      let s=embark(last,mode),path='';
      while(s.status==='play'){
        if(s.turn===90){
          progress=saveDawn(progress,last,mode,{path,tick:s.turn});
          const {draft}=dawnBook(JSON.parse(JSON.stringify(progress)),last);
          const fresh=playback(last,mode,draft);
          assert.deepEqual(fresh,s);
          s=fresh;
        }
        const key=pilot(last,mode,s);
        path=recordTick(path,s.turn,key);
        s=play[mode](last,s,key);
      }
      assert.equal(s.status,'won');
      assert.equal(path,receipt.path);
    }else{
      const partial=receipt.path.slice(0,2);
      progress=saveDawn(progress,last,mode,{path:partial});
      assert.equal(dawnBook(progress,last).draft.path,partial);
    }
    progress=saveDawn(progress,last,mode,receipt);
    assert.equal(dawnBook(progress,last).draft,null);
  }
});

test('Address and fork both affect combat, rendezvous, slalom and turret. Inaction loses both timed legs',()=>{
  const b=timetable(first.post,'B','V');
  assert.equal(embark(b,'rpg').salve,true);
  assert.equal(embark(first,'rpg').salve,false);
  assert.notDeepEqual(first.targets,b.targets);
  assert.ok(quota(first)>quota(b));
  assert.ok(first.ammo>b.ammo);
  assert.ok(first.shield<b.shield);
  for(const p of [first,b,last])for(const mode of ['kart','fps']){
    let s=embark(p,mode);
    while(s.status==='play')s=play[mode](p,s,'');
    assert.equal(s.status,'lost');
    assert.equal(play[mode](p,s,''),null);
  }
});

test('Aimed fire uses visible centres, cooldown and reserve. A crowned drone cannot escape behind a shield',()=>{
  const s=embark(last,'fps');
  const {x,y}=contacts(last,s)[0];
  const a=play.fps(last,s,shot(x,y));
  assert.deepEqual(aim(shot(x,y)),[Math.round(x),Math.round(y)]);
  assert.equal(a.drones[0],s.drones[0]-1);
  assert.equal(a.rounds,s.rounds-1);
  assert.equal(play.fps(last,a,shot(x,y)),null);
  assert.ok(play.fps(last,a,'R').reload>0);
  assert.equal(play.fps(last,s,shot(0,0)).hit,0);
  let hold=s;
  while(hold.status==='play'){
    const command=hold.turn<last.waves.at(-1).spawn?pilot(last,'fps',hold):hold.turn===last.waves.at(-1).deadline-2?'G':'';
    hold=play.fps(last,hold,command);
  }
  assert.equal(hold.hp,last.shield);
  assert.equal(hold.status,'lost');
});
