import test from 'node:test';
import assert from 'node:assert/strict';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';
import { extinctionWardBrief } from '../src/game/extinctionWardens.js';
import { getExtinctionArena } from '../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import {
  approachLesson,paceStep,releaseApproach,approachGuide,walkLimit
} from '../src/game/extinctionWard/pace.js';
import {
  approachProof,finishApproach,aheadApproach,approachBook
} from '../src/game/extinctionWard/paceBook.js';

const local=(world='Thalassa Mnémique',id='extraction')=>createExtinctionResonance(getExtinctionArena(id),world);

function follow(l){
  const cue=approachGuide(l),a=Math.abs(cue.delta);
  const input={up:a<.137?1:0,turn:a<.022?0:Math.sign(cue.delta)};
  paceStep(l,input);
  return cue;
}

test('Four targets in every local mission work on foot at normal speed and with digital turning',t=>{
  let lessons=0,steps=0,film=0,peak=0,records=0,stars=0;
  for(const name of horizonWorlds())for(const id of ['extraction','last_signal','infestation','hunt']){
    const a=local(name,id),before=JSON.stringify(a);
    for(let i=0;i<4;i++){
      const demo=approachLesson(a,i,'demo'),l=approachLesson(a,i,'run','en');
      const reference=name+' / '+id+' / '+l.route.id;
      const s=l.state;
      for(let f=0;f<500&&!demo.result;f++)paceStep(demo);
      assert.equal(demo.result,'shown',reference);
      assert.equal(finishApproach(demo),null);
      assert.ok(Math.abs(demo.walked-l.route.distance)<1e-6);
      film+=demo.state.t;
      let leg=l.leg;
      for(let f=0;f<320&&!l.result;f++){
        const cue=follow(l);
        if(!Number.isFinite(cue.delta)||l.leg<leg||s.jumpVelocity||s.jumpHeight)assert.fail(reference);
        leg=l.leg;
      }
      assert.equal(l.result,'finish',reference);
      const old=l.frames;
      assert.equal(paceStep(l,{up:1}),false);
      assert.equal(l.frames,old);
      assert.equal(l.frames.length,4*s.t);
      steps+=s.t;
      peak=Math.max(peak,s.t);
      stars+=l.grade;
      const v=finishApproach(l);
      assert.equal(v.result.grade,l.grade);
      assert.equal(v.result.metres,l.walked);
      assert.equal(v.result.ticks,l.state.t);
      assert.equal(v.result.frames,l.frames);
      records++;
      lessons++;
    }
    assert.equal(JSON.stringify(a),before);
  }
  t.diagnostic(JSON.stringify({lessons,steps,film,peak,records,stars}));
  assert.equal(lessons,8400);
  assert.equal(records,lessons);
  assert.equal(stars,lessons*3);
});

test('The guide never scores, a takeover is unranked and an interrupted replay carries no medal',()=>{
  const a=local();
  assert.equal(approachLesson(getExtinctionArena('extraction')),null);
  for(const n of [-1,1.3,4,NaN,null])assert.equal(approachLesson(a,n),null);
  const ready=approachLesson(a);
  assert.equal(paceStep(ready),false);
  const lesson=approachLesson(a,3,'demo');
  for(let n=0;n<27;n++)paceStep(lesson);
  lesson.state.paused=true;
  const before=JSON.stringify(lesson);
  assert.equal(paceStep(lesson,{up:1}),false);
  assert.equal(releaseApproach(lesson),false);
  assert.equal(JSON.stringify(lesson),before);
  lesson.state.paused=false;
  assert.equal(releaseApproach(lesson),true);
  assert.equal(lesson.mode,'run');
  for(let i=0;i<320&&!lesson.result;i++)follow(lesson);
  assert.equal(lesson.result,'finish');
  assert.equal(finishApproach(lesson),null);
  const replay=approachLesson(a,1,'review');
  for(const frame of ['zzzz','-123','01#2','','123',1,null]){
    assert.equal(paceStep(replay,{frame}),false);
    assert.equal(replay.state.t,0);
  }
  assert.equal(finishApproach(replay),null);
});

test('Walking onto a springboard or exceeding 45 seconds ends the attempt without a record',()=>{
  const a=local(),lesson=approachLesson(a,1,'run');
  for(let i=0;i<32;i++)paceStep(lesson,{side:-1});
  for(let i=0;i<12;i++)paceStep(lesson,{up:1});
  assert.equal(lesson.result,'pad');
  assert.equal(finishApproach(lesson),null);
  const slow=approachLesson(a,0,'run');
  for(let i=0;i<walkLimit;i++)paceStep(slow);
  assert.equal(slow.result,'time');
  assert.equal(finishApproach(slow),null);
});

test('Only re-simulated personal records survive local edits, another tab and wrong venue or gate',()=>{
  const store=new Map();
  const window={localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};
  const book=approachBook(window),other=approachBook(window),guide=approachBook(window,true);
  const a=local();
  const run=delay=>{
    const l=approachLesson(a,1,'run');
    for(let i=0;i<delay;i++)paceStep(l);
    while(!l.result)follow(l);
    return l;
  };
  const full=run(0),later=run(60),wait=run(600);
  assert.equal(full.grade,3);assert.equal(wait.grade,2);
  assert.ok(book.save(later).improved);
  assert.ok(other.save(full).improved);
  assert.ok(!book.save(wait).improved);
  assert.equal(book.read(a,1).ticks,full.state.t);
  assert.equal(guide.read(a,1),null);
  assert.equal(book.read(a,2),null);
  assert.equal(book.read(local('Nexus de Convergence'),1),null);
  const {data,result}=finishApproach(full);
  assert.deepEqual(approachProof(a,1,{...data,grade:2,ticks:9}),result);
  for(const edit of [{world:''},{mission:'hunt'},{index:2},{version:2},{tape:'zz0000zz0000zz0000'},
    {tape:data.tape.slice(0,-6)},{tape:data.tape+'010004'},{tape:'01zzzz'},{tape:'00zzzx'},
    {tape:'.'},{tape:[]},{tape:'010004'.repeat(walkLimit+1)}]){
    assert.equal(approachProof(a,1,{...data,...edit}),null);
  }
  assert.equal(aheadApproach(result,result),false);
  assert.ok(aheadApproach({...result,metres:result.metres-.04},result));
  const broken=approachBook({get localStorage(){throw Error('denied');}});
  assert.equal(broken.read(a,1),null);
  assert.equal(broken.save(full).stored,false);
  assert.equal(book.save(approachLesson(a,1,'ready')),null);
});

test('The 1,050 circles have both local names and readable passive effects in both briefings',t=>{
  let signs=0,classic=0;
  for(const world of horizonWorlds()){
    const a=local(world);
    if(!a.link)classic++;
    for(const lang of ['fr','en']){
      const brief=extinctionWardBrief(a,lang);
      assert.equal(brief.length,2);
      for(const [i,c] of a.circles.entries()){
        assert.ok(c.call[lang].trim());
        assert.ok(brief[i].label.includes(c.call[lang]));
        assert.ok(brief[i].label.includes(c.label[lang]));
        assert.ok(brief[i].effect.trim());
        assert.equal(brief[i].number,i+1);
        signs++;
      }
    }
  }
  assert.equal(classic,21);
  assert.equal(signs,2100);
  t.diagnostic(JSON.stringify({signs,classic}));
});
