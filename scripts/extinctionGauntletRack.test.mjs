import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { crossingSuits } from '../src/game/crossingSuits.js';
import { bracerMotions } from '../src/game/crossingBracerArt.js';
import { gauntletRack } from '../src/game/gauntlet/rack.js';
import { gauntletCell,gauntletDay,gauntletRequest } from '../src/game/gauntlet/schedule.js';
import { getExtinctionViewLayout } from '../src/game/extinctionViewLayout.js';
import { getExtinctionSchematicPlacement } from '../src/game/extinctionSchematicView.js';
import { gauntletPlacement,frameWrist,wristSeat } from '../src/game/gauntlet/dock.js';
import { gauntletJob } from '../src/game/gauntlet/job.js';

const [home,cross]=crossingSuits(HEROES_DB.find(hero=>hero.id==='neris_vale'));
const view={style:'beam',resource:'ammo',color:'#67bfff'};
const visual={phase:'idle',frame:0,item:home,view};
const preferences={gameGauntlets:'1',gameEffects:'15',gameSky:'cycle',gameEdges:'1',gameQuality:'quality'};

test('reduced motion, non-ammo actions and pickups request only their valid poses',()=>{
  const root={dataset:preferences};
  const day=gauntletRequest(visual,null,0,false,root);
  assert.equal(day.amount,40);
  assert.equal(day.smooth,true);
  for(const still of [false,true])for(const ammo of [false,true]){
    const amount=still?(ammo?2:1):ammo?40:24;
    for(let i=0;i<amount;i++) {
      const [phase,frame]=gauntletCell(amount,i);
      if(still)assert.deepEqual([phase,frame],[i?'empty':'idle',0]);
      else assert.deepEqual([phase,frame],[bracerMotions[Math.floor(i/8)],i%8]);
      const input={...visual,phase,frame,view:{...view,resource:ammo?'ammo':'cooldown'}};
      const next=gauntletRequest(input,null,43,still,root);
      assert.equal(next.index,i);
      assert.equal(next.amount,amount);
    }
    assert.equal(gauntletCell(amount,amount),null);
  }
  for(const invalid of [{...home,id:'other'},null,{...home,sourceLocked:true},{...home,universe:'wrong'}]){
    assert.equal(gauntletRequest({...visual,item:invalid},null,0,false,root),null);
  }
  assert.equal(gauntletRequest(visual,null,0,false,{}),null);
  const preset=gauntletRequest(visual,null,0,false,{dataset:{...preferences,gameQuality:'performance'}});
  assert.equal(preset.smooth,false);
  const noEffects=gauntletRequest(visual,null,0,false,{dataset:{...preferences,gameEffects:'0'}});
  assert.equal(noEffects.next,null);
  assert.equal(noEffects.mask,0);
  assert.equal(noEffects.now,'day');
});

test('the 144-second lighting cycle crossfades at the four boundaries and freezes in reduced motion',()=>{
  let last=gauntletDay(0,false),changes=0;
  for(let t=1;t<=8640;t++){
    const current=gauntletDay(t,false,'cycle');
    assert.ok(current[2]>=0&&current[2]<=1);
    if(last[0]!==current[0]){
      assert.equal(last[1],current[0]);
      assert.ok(last[2]>.9999&&current[2]===0);
      changes++;
    }
    last=current;
  }
  assert.equal(changes,4);
  assert.deepEqual(last,gauntletDay(0,false));
  assert.deepEqual(gauntletDay(5555,true),gauntletDay(0,true));
  assert.deepEqual(gauntletDay(715,false,'night'),['night',null,0]);
});

function rig(){
  const sent=[],mixed=[],timers=new Map();
  let stops=0,serial=0;
  const worker={postMessage:m=>sent.push(m),terminate:()=>{stops++;}};
  const doc={
    documentElement:{dataset:{...preferences}},
    createElement(){
      const canvas={};
      const ctx={canvas,createImageData:()=>({data:new Uint8ClampedArray(320*280*4)}),
        putImageData:im=>{canvas.slot=im.data[0];},
        save(){},restore(){},clearRect(){},
        drawImage(c){mixed.push([c.slot,this.globalAlpha,this.globalCompositeOperation]);}};
      canvas.getContext=()=>ctx;
      return canvas;
    }
  };
  const time={delay(fn){timers.set(++serial,fn);return serial;},cancel:id=>timers.delete(id)};
  const rack=gauntletRack(()=>worker,time);
  function paint(value=visual,t=0,still=false,skin=null){return rack.image(doc,value,skin,t,still);}
  const row=new Uint8ClampedArray(320*280*4);
  function answer(id=sent.at(-1).serial,colour=sent.at(-1).index){
    row[0]=colour;
    worker.onmessage({data:{pixels:row,serial:id}});
  }
  function expire(){
    const [key,fn]=timers.entries().next().value;
    timers.delete(key);fn();
  }
  return {doc,sent,worker,answer,mixed,paint,rack,timers,expire,stops:()=>stops};
}

test('one pose in flight and no mismatched dye, gear or ticket on a live change',()=>{
  const {paint,sent,answer,rack,timers,expire,doc,stops}=rig();
  doc.documentElement.dataset.gameSky='day';
  assert.equal(paint(),null);
  const old=sent[0].serial;
  const item={...cross,rig:[11,3,2,2]};
  const input={...visual,item};
  assert.equal(paint({...visual,item:cross}),null);
  assert.equal(paint(input),null);
  assert.equal(sent.length,1);
  answer();
  assert.equal(sent.length,2);
  assert.deepEqual(sent[1].spec.item.rig,item.rig);
  answer(old,225);
  assert.equal(sent.length,2);
  for(let i=0;i<40;i++){assert.equal(paint(input),null);answer();}
  assert.equal(paint(input).slot,0);
  assert.equal(paint({...input,phase:'reload',frame:4}).slot,28);
  assert.equal(paint({...input,phase:'empty',frame:7}).slot,39);
  assert.equal(paint(input,0,false,{colors:{primaryColor:'#FF0000'}}),null);
  assert.equal(sent.length,42);
  assert.equal(paint({...input,view:{...view,style:'plasma'}}),null);
  answer();
  assert.equal(sent.at(-1).spec.style,'plasma');
  expire();assert.equal(stops(),0);
  expire();assert.equal(stops(),1);
  assert.equal(timers.size,0);
  assert.equal(paint(),null);
  doc.documentElement.dataset.gameGauntlets='0';
  assert.equal(paint(),null);
  assert.equal(stops(),2);
  rack.close();
  assert.equal(timers.size,0);
});

test('both banks share progress on a daylight transition, stale workers and disabled workers are safe',()=>{
  const {paint,sent,answer,worker,mixed}=rig();
  assert.equal(paint(),null);
  for(let i=0;i<80;i++)answer(undefined,i);
  assert.equal(sent.length,80);
  assert.equal(sent[0].spec.sky,'dawn');
  assert.equal(sent[40].spec.sky,'day');
  paint();
  assert.equal(mixed[0][0],0);
  assert.equal(mixed[1][0],40);
  assert.equal(mixed[0][1]+mixed[1][1],1);
  assert.equal(mixed[1][2],'lighter');
  assert.equal(paint(visual,720).slot,40);
  assert.equal(sent[80].spec.sky,'dusk');
  const stale=worker.onmessage;
  worker.onerror();
  assert.equal(paint(),null);
  stale({data:{serial:sent.at(-1).serial}});
  const denied=gauntletRack(()=>{throw Error('Unavailable');});
  assert.equal(denied.image({documentElement:{dataset:preferences}},visual,null,0,false),null);
  denied.close();
});

test('the actual module job returns one transferable image per request',()=>{
  const req=gauntletRequest(visual,null,0,true,{dataset:preferences});
  const bake=gauntletJob({...req,sky:'day'});
  const a=bake(0),b=bake(1);
  assert.equal(a.length,320*280*4);
  assert.ok(a.some((v,i)=>v!==b[i]));
  assert.equal(bake(2),null);
});

test('the cuff ends at the viewport edge or the measured dock while preserving safe space',()=>{
  let enlarged=0;
  for(const [w,h] of [[320,220],[390,844],[844,390],[1024,768],[1280,920],[1920,1080],[2560,1440]]){
    for(const ratio of [.75,1,1.5,2])for(const safe of [12,22,32]){
      const width=ratio*w,height=ratio*h;
      for(const dock of [.67,.76,.9,1]){
        const view={width:w,height:h,left:0,top:0};
        const hud=dock<1?[{left:0,top:dock*h,width:w,height:h*(1-dock)}]:[];
        const layout=getExtinctionViewLayout(view,width,height,hud,null,safe);
        for(const vx of [-90,0,90]){
          const base=getExtinctionSchematicPlacement(width,height,{vx},layout);
          const box=gauntletPlacement(width,height,base,layout);
          if(!base){assert.equal(box,null);continue;}
          assert.ok(Math.abs((base.y+base.h)-(box.y+box.h))<.001);
          assert.ok(box.w>=base.w-.001);
          assert.ok(box.y>=height*.54||box.x+box.w<=width/2-17.99||box.x>=width/2+17.99);
          assert.ok([...layout.lower,...layout.side].some(r=>box.x>=r.x-.01&&box.y>=r.y-.01
            &&box.x+box.w<=r.x+r.w+.01&&box.y+box.h<=r.y+r.h+.01));
          if(box.w>base.w+.01)enlarged++;
        }
      }
      const simple=getExtinctionSchematicPlacement(width,height);
      const full=gauntletPlacement(width,height,simple,null);
      assert.ok(Math.abs(full.y+full.h-height)<.001);
    }
  }
  assert.ok(enlarged>120);
});

test('The two-hand cockpit leaves a real edge for the sleeve, with the charge bar inside safe margins',()=>{
  let opened=0,docked=0;
  for(const [w,h] of [[320,568],[390,844],[568,320],[844,390],[1024,680],[1280,920],[1920,1080]]){
    const viewport={width:w,height:h,left:76,top:51};
    for(const scale of [.5,1,1.25,2]){
      const width=w*scale,height=h*scale;
      for(const inset of [0,12,32]){
        for(const gap of [0,.16,.28,.48,.6]){
          const panels=[
            {left:76,top:51+h-103,width:w*(.5-gap/2),height:103},
            {left:76+w*(.5+gap/2),top:51+h-92,width:w*(.5-gap/2),height:92},
          ];
          const layout=getExtinctionViewLayout(viewport,width,height,panels,null,inset);
          for(const vx of [-90,0,90]){
            const base=getExtinctionSchematicPlacement(width,height,{vx},layout);
            if(!base)continue;
            const seat=wristSeat(width,height,base,layout);
            for(const bench of [seat,gauntletPlacement(width,height,seat,layout)]){
              const {image:box,docked:atPanel}=frameWrist(height,bench,layout);
              assert.ok(box.y>=bench.y-.01);
              assert.ok(Math.abs(bench.scale-box.scale)<.001);
              assert.ok(box.y+box.h<=height+.01);
              assert.ok(bench.y+bench.h<=height-Math.max(12,inset)*scale+.01);
              assert.ok(box.y<=bench.y+bench.h*.27+.01);
              assert.ok(box.x>=0&&box.x+box.w<=width+.01);
              for(const p of layout.panels)assert.ok(box.x+box.w<=p.x+.01||box.x>=p.x+p.w-.01||
                box.y+box.h<=p.y+.01||box.y>=p.y+p.h-.01);
              if(gap===.6&&w>=1024){
                assert.ok(!atPanel&&Math.abs(box.y+box.h-height)<.01);
                opened++;
              }
              if(gap===0&&w>=1024){
                assert.ok(atPanel&&Math.abs(box.y+box.h-(h-103)*scale)<.01);
                docked++;
              }
            }
          }
        }
      }
    }
  }
  assert.ok(opened>=200&&docked>=200);
});
