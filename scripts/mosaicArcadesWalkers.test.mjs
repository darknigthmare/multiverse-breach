import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../src/game/kart/kartRoster.js';
import { lookupWalker,walkerFromRoute,walkerWardrobe,walkingCrew } from '../src/game/walkingCrew.js';
import { cityWalkPose,walkerPose,walkingRig,walkCell,walkRows,walkPin } from '../src/game/crossingWalker.js';
import { ridgeCamera,windowSize } from '../src/game/mosaicRidgeArt.js';
import { ridgePoint,ridgePick } from '../src/game/mosaicRidgeStone.js';
import { ridgePlan } from '../src/game/mosaicRidges.js';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';

const crew=walkingCrew(KART_ROSTER);
const home=crew.find(s=>s.id==='neris_vale').pair[0];
test('All 81 fittings have two valid walking shells, and no unknown or uninstalled id can be equipped',()=>{
  assert.equal(crew.length,81);
  const keys=new Set();
  for(const pilot of crew)for(const item of pilot.pair){
    assert.equal(item.heroId,pilot.id);
    assert.equal(pilot.universe,item.universe);
    assert.equal(item,lookupWalker(crew,item.id));
    const query=new URLSearchParams({driver:pilot.id,suit:item.guest?'cross':'home'});
    assert.equal(walkerFromRoute(crew,query),item.id);
    keys.add(item.id);
  }
  assert.equal(keys.size,162);
  assert.equal(lookupWalker(crew.filter(p=>p.id!==home.heroId),home.id),null);
  for(const bad of [{},null,[],home.heroId,'constructor','__proto__',home.id+'?']){
    assert.equal(lookupWalker(crew,bad),null);
  }
  assert.deepEqual(walkingCrew([{heroId:home.heroId,universe:'Nexus de Convergence'}]),[]);
});

test('City settings tolerate disabled storage, and a book can only change its own link',()=>{
  let called=0;
  const win={
    get localStorage(){called++;throw Error('disabled');},
    location:{href:'https://guide.invalid/interieurs.html?world=Arcades&lang=en&driver=neris_vale#entry'},
    history:{state:{id:'test'},replaceState(state,_,url){assert.equal(state.id,'test');win.location.href=url.href;}}
  };
  const book=walkerWardrobe(crew,{win,book:true});
  assert.equal(book.snapshot(),home);
  const other=crew[2].pair[1];
  assert.ok(book.fit(other.id));
  const next=new URL(win.location.href);
  assert.equal(next.searchParams.get('lang'),'en');
  assert.equal(next.searchParams.get('world'),'Arcades');
  assert.equal(next.hash,'#entry');
  assert.equal(next.searchParams.get('driver'),other.heroId);
  assert.equal(next.searchParams.get('suit'),'cross');
  assert.equal(walkerWardrobe(crew,{win,book:true}).snapshot(),other);
  assert.ok(book.fit(''));
  assert.equal(walkerWardrobe(crew,{win,book:true}).snapshot(),null);
  assert.equal(called,0);
  const game=walkerWardrobe(crew,{win});
  let changes=0;
  const cancel=game.subscribe(()=>changes++);
  assert.equal(game.snapshot(),null);
  assert.ok(game.fit(other.id));
  assert.equal(changes,1);
  assert.equal(game.fit('bad'),false);
  assert.equal(game.snapshot(),other);
  cancel();game.fit('');
  assert.equal(changes,1);
  assert.equal(game.snapshot(),null);
  assert.equal(called,3);
});

test('The horizontal and isometric views share planted soles and eight alternating weight transfers',()=>{
  assert.deepEqual(walkCell,[176,192]);assert.equal(walkRows,12);
  for(let d=0;d<8;d++)for(let row=0;row<walkRows;row++){
    const pose=walkingRig(d,row);
    const weighted=pose.legs.filter(l=>l.high<1e-8);
    assert.ok(weighted.length);
    for(const limb of pose.legs){
      assert.ok(Math.abs(limb.foot[1]+13*limb.high-limb.depth)<1e-7);
      assert.ok(limb.knee[1]>limb.hip[1]);
      assert.ok(limb.foot[1]>limb.knee[1]-1);
    }
    const mid=(pose.legs[0].depth+pose.legs[1].depth)*.5;
    assert.ok(Math.abs(mid-walkPin[1])<1e-6);
  }
  for(const columns of [13,17,23,43,45])for(const iso of [false,true]){
    const a=columns*3+5;
    for(const [d,shift] of [-columns,1,columns,-1].entries()){
      const cycle=new Set();
      for(let j=0;j<2;j++)for(let k=0;k<4;k++){
        const at=a+shift*j,p=walkerPose(at,at+shift,columns,k/4,9,iso);
        assert.equal(p.direction,d*2+Number(iso));
        cycle.add(p.row);
      }
      assert.equal(cycle.size,8);
      assert.equal(walkerPose(a,a+shift,columns,1,9,iso).row,9);
    }
    assert.deepEqual(walkerPose(null,a,columns,0,10,iso),{direction:4,row:10});
  }
});

test('The phone camera preserves the map and its tile picks. Hidden pins no longer steal an input',()=>{
  const [w,h]=windowSize;
  let tested=0;
  for(const world of horizonWorlds()){
    const plan=ridgePlan(world),at=ridgePoint(plan,plan.initial);
    assert.equal(ridgeCamera(plan,at,false,320).scale,ridgeCamera(plan,at,false,w).scale);
    const wide=ridgeCamera(plan,at,true,w),phone=ridgeCamera(plan,at,true,320);
    assert.ok(phone.scale>wide.scale*1.6);
    assert.ok(phone.symbol>wide.symbol*1.6);
    const [x,y]=phone.project(plan.initial);
    assert.ok(x>0&&x<w&&y>0&&y<h);
    for(const pin of phone.pins)pin.visible=false;
    assert.equal(phone.pick(x,y),plan.initial);
    const pin=phone.pins[0];
    const sample=pin.point;
    const floor=ridgePick(plan,sample[0]/phone.scale+phone.left,sample[1]/phone.scale+phone.top);
    assert.equal(phone.pick(...sample),floor);
    pin.visible=true;
    assert.equal(phone.pick(...sample),pin.a);
    tested++;
  }
  assert.equal(tested,525);
});

test('The guide lists all fitting patterns. The game adds the exact recruited and installed worlds only',()=>{
  const roster=KART_ROSTER;
  const residents=roster.map(car=>({id:car.heroId,universe:car.universe}));
  const full=walkingCrew(roster,residents);
  assert.equal(full.length,1912);
  assert.equal(full.filter(p=>p.original).length,81);
  assert.equal(new Set(full.flatMap(p=>p.pair.map(item=>item.id))).size,3824);
  const added=full.find(p=>!p.original);
  const actors=walkingCrew(roster,[added]);
  assert.equal(actors.length,82);
  assert.equal(lookupWalker(actors,added.pair[1].id),added.pair[1]);
  for(const override of [{universe:'wrong'},{sourceLocked:true},{sourceSceneId:'dialogue'}]){
    assert.equal(walkingCrew(roster,[{...added,...override}]).length,81);
  }
  assert.equal(walkingCrew(roster.filter(p=>p.heroId!==added.id),[added]).length,81);
});

test('City gait uses actual movement through an eight-way street, stops at walls and respects reduced motion',()=>{
  for(const [direction,[x,y]] of [[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]].entries()){
    const origin={x:0,y:0};
    let prior;
    for(let k=0;k<8;k++){
      const delta=k===0?2:7;
      const after=cityWalkPose(prior,origin,{x,y},delta,false);
      assert.equal(after.direction,direction);
      assert.equal(after.row,k+1);
      prior=after;
    }
    const before=cityWalkPose(prior,origin,{x,y},5,false);
    assert.deepEqual(before,{direction,phase:0,row:1});
    for(const fixed of [
      cityWalkPose(prior,origin,origin,9,false),cityWalkPose(prior,origin,{x,y},8,true),
      cityWalkPose(prior,origin,{x,y},0,false)]){
      assert.deepEqual(fixed,{direction,phase:0,row:0});
    }
  }
  const pos={x:1,y:0},old={x:0,y:0};
  assert.deepEqual(cityWalkPose(null,old,pos,13,false),cityWalkPose(cityWalkPose(null,old,pos,7,false),old,pos,6,false));
});
