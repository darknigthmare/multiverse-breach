import test from 'node:test';
import assert from 'node:assert/strict';
import { posts } from '../src/game/swallowLetters.js';
import { deliverLetter,flightRoute,launch } from '../src/game/swallows.js';
import { saveWire,startWire,wireRoute } from '../src/game/copperLine.js';
import { trainBook,trainFight,boarding,trainHint,saveTrain } from '../src/game/nightTrain.js';
import { dawnLedger,timetable,legs,saveDawn } from '../src/game/dawnMissions.js';
import { bouts,keys,inputs,stepSeal,readySeal,readSeal,saveSeal,sealBook,wearSeal,sealAlbum,decks,duration } from '../src/game/sealFight.js';
import { deckSpan,deckTypes,dies } from '../src/game/sealDecks.js';
import { sealPlaces } from '../src/game/sealPlaces.js';
import { insignia } from '../src/game/sealArt.js';
import { NEXUS_PATROL,NEXUS_VISITS } from '../src/game/nexusEditions.js';
import { solution } from './fixtures/dawnRoutes.mjs';
import { solutionSeal } from './fixtures/sealRoutes.mjs';

let game={unrelated:{id:123}};
for(const post of posts)for(const box of ['A','B']){
  const {field,id}=post;
  game=deliverLetter(game,posts,id,flightRoute(field,launch(field),box));
  game=saveWire(game,field,box,wireRoute(field,startWire(field,box)));
  const fight=trainFight(post,box);
  for(const key of ['C','V'])game=saveTrain(game,posts,id,box,trainHint(fight,boarding(fight),key));
}
const first=timetable(posts[0],'A','C');
const clearDawn=(p,old)=>legs.reduce((s,m)=>saveDawn(s,p,m,solution(p,m)),old);

test('The reflection is local to each original world, both endings and insignia are distinct',()=>{
  const text=new Set(),medals=new Set(),layouts=new Set();
  for(const post of posts){
    const place=sealPlaces[post.id];
    const p=timetable(post,'A','C');
    const floors=[...decks(p,'duel',0),...decks(p,'anchor',0)];
    assert.deepEqual(deckTypes.map(k=>deckSpan(post,k)),floors.map(d=>d[2]*2));
    assert.equal(NEXUS_PATROL.find(o=>o.heroId===place.hero).universe,post.world);
    assert.ok(NEXUS_VISITS.find(o=>o.heroId===place.hero)?.patrol);
    layouts.add(JSON.stringify([place.pier,place.lifts]));
    for(const mode of ['anchor','relay']){
      for(const line of place[mode])text.add(line);
      medals.add(insignia(post,mode));
    }
  }
  assert.equal(new Set(Object.values(dies).map(d=>d[2])).size,21);
  assert.deepEqual([text.size,medals.size,layouts.size],[84,42,21]);
});
test('Both endings can be completed in either order on every one of the 84 tickets',t=>{
  let progress=game,rounds=0;
  const times=[];
  for(const post of posts)for(const slot of ['AC','AV','BC','BV']){
    const p=timetable(post,...slot);
    progress=clearDawn(p,progress);
    const order=p.bell?bouts:['duel','relay','anchor'];
    for(const mode of order){
      const {s,path}=solutionSeal(p,mode);
      assert.equal(s.status,'won',post.id+slot+' '+mode);
      const half=Math.floor(path.length/2);
      progress=saveSeal(progress,p,mode,path.slice(0,half));
      const draft=sealBook(progress,p).draft;
      const resume=readSeal(p,mode,draft.path);
      for(const c of path.slice(half))stepSeal(p,mode,resume,inputs.indexOf(c));
      assert.deepEqual(resume,s);
      progress=saveSeal(progress,p,mode,path);
      rounds++;times.push(s.tick);
    }
    const loaded=sealBook(JSON.parse(JSON.stringify(progress)),p);
    assert.equal(loaded.choice,order[2]);
    assert.equal(loaded.medal,order[2]);
    assert.deepEqual(Object.keys(loaded.wins),bouts);
    assert.equal(loaded.draft,null);
  }
  assert.equal(rounds,252);
  for(const visible of [posts,posts.slice(5,7)]){
    const log=dawnLedger(progress,visible,trainBook(progress,visible));
    const album=sealAlbum(progress,log.stops);
    assert.deepEqual(album.pages.map(a=>a.post.id),visible.map(a=>a.id));
    assert.equal(album.medals,visible.length*2);
    assert.equal(album.wins,visible.length*12);
  }
  assert.equal(progress.unrelated,game.unrelated);
  t.diagnostic(rounds+' wins with a mid-round reload, '+Math.min(...times)+' to '+Math.max(...times)+' ticks');
});
test('Forged flags, broken replays and requests before the old quest are rejected',()=>{
  const p=first,mode='duel';
  const {path}=solutionSeal(p,mode);
  assert.equal(saveSeal(game,p,mode,path),game);
  const old=clearDawn(p,game);
  const fake={...old,sealLine:{[p.post.id]:{AC:{duel:true,anchor:true,choice:'anchor',medal:'anchor',draft:{mode:'relay',path:'x'}}}}};
  assert.deepEqual(sealBook(fake,p),{wins:{},choice:null,draft:null,medal:null});
  assert.equal(saveSeal(fake,p,'anchor',solutionSeal(p,'anchor').path),fake);
  assert.equal(wearSeal(fake,p,'anchor'),fake);
  for(const bad of [path+'A',true,{},null,'!','A'.repeat(duration+1)]){
    assert.equal(readSeal(p,mode,bad),null);
    assert.equal(saveSeal(old,p,mode,bad),old);
  }
});
test('Changing the worn reward keeps the selected ending, paused path and best times',()=>{
  const p=first;
  let progress=clearDawn(p,game);
  for(const m of bouts)progress=saveSeal(progress,p,m,solutionSeal(p,m).path);
  progress=saveSeal(progress,p,'duel','BB');
  assert.deepEqual(sealBook(wearSeal(progress,p,'anchor'),p),{...sealBook(progress,p),medal:'anchor'});
  const losses=readySeal(p);
  while(losses.status==='play')stepSeal(p,'duel',losses,0);
  assert.equal(losses.status,'lost');
  const retry=saveSeal(progress,p,'duel','A'.repeat(losses.tick));
  assert.deepEqual(sealBook(retry,p),{...sealBook(progress,p),draft:null});
});
test('Guard timing, moving deck transport, drop, edge recovery and two lost stocks',()=>{
  const p=first,s=readySeal(p);
  s.foe.x=s.you.x+90;s.foe.wind=1;
  stepSeal(p,'duel',s,keys.guard);
  assert.equal(s.parries,1);assert.equal(s.you.charge,3);assert.equal(s.you.hp,s.you.max);
  const m=readySeal(p),[x,y]=decks(p,'anchor',0)[1];
  Object.assign(m.you,{deck:1,x,y});
  stepSeal(p,'anchor',m,0);
  assert.deepEqual([m.you.x,m.you.y],decks(p,'anchor',1)[1].slice(0,2));
  stepSeal(p,'anchor',m,keys.jump|keys.guard);
  assert.equal(m.you.deck,-1);assert.ok(m.you.vy>0);
  stepSeal(p,'anchor',m,0);stepSeal(p,'anchor',m,keys.jump);
  assert.ok(m.you.vy<0);
  for(const stocks of [1,0]){
    Object.assign(m.you,{deck:-1,x:1100,y:500});
    stepSeal(p,'anchor',m,0);
    assert.equal(m.you.stocks,stocks);
  }
  assert.equal(m.status,'lost');
});
