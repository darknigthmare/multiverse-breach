import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan,watchNeedles } from '../src/game/watch/round.js';
import { roomPlan,roomX,roomZ } from '../src/game/watch/roomPlans.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { buildWatchRoom } from '../src/game/watch/roomHall.js';
import { roomArticulate } from '../src/game/watch/roomMotion.js';
import { exhibitNames,exhibitBounds } from '../src/game/watch/roomExhibit.js';
import { watchInstances } from '../src/game/watch/software.js';

function finite(m){
  const v=m.vertices;
  let length=0,far=0;
  for(let i=0;i<v.length;i+=10){
    const norm=v[i+3]**2+v[i+4]**2+v[i+5]**2;
    length=Math.max(length,Math.abs(norm-1));
    if(!Number.isFinite(v[i+6]+v[i+7]+v[i+8]+v[i+9]))return assert.fail(m.name+' vertex colour');
    const d=(v[i]-m.centre[0])**2+(v[i+1]-m.centre[1])**2+(v[i+2]-m.centre[2])**2;
    far=Math.max(far,d);
  }
  assert.ok(length<.00001,m.name+' normal');
  assert.ok(far<=(m.radius+.0001)**2,m.name+' bounds');
}

// The models are independent of the path taken to the desk, including
// the alternate layout of the lamplighter round.
test('A complete workshop at each post with its actual street model, floor and live pivots',t=>{
  const checked=new Set(),machines=new Set(),stock=new Set(),openings=new Set();
  let rooms=0,floor=0,total=0,copies=0,peak=0,high=0,ponds=0,exhibits=0;
  for(const world of Object.keys(routes)){
    const plan=watchPlan(world);
    const street=buildWatchStreet(plan);
    for(const [i,post] of plan.posts.entries()){
      const room=roomPlan(plan,post),hall=buildWatchRoom(street,room);
      const instances=watchInstances(hall);
      const origin=street.models.find(m=>m.name==='landmark-'+i);
      const figure=instances.find(i=>i.model.name==='maquette');
      assert.equal(figure.model.vertices,origin.vertices);
      assert.equal(figure.x,roomX(room.stops[0]));
      assert.equal(figure.z,roomZ(room.stops[0]));
      assert.ok(figure.k>0);
      for(const name of exhibitNames){
        const model=hall.models.find(m=>m.name===name);
        const {low,high,radius,reach}=exhibitBounds(model);
        assert.ok(radius>.036&&radius<1.234,[world,name,radius]);
        assert.ok(low>.949&&high<2.66,[world,name,low,high]);
        assert.ok(reach<.84,[world,name,reach]);
        exhibits++;
      }
      assert.equal(hall.water,room.map.includes('~'));
      const benches=hall.models.filter(m=>m.craft);
      assert.equal(benches.length,4);
      assert.equal(new Set(benches.map(m=>m.craft.index)).size,4);
      for(const model of benches)assert.equal(model.poses.length,1);
      if(hall.water)ponds++;
      const covers=new Set(instances.filter(item=>['spine','slab','ramp'].includes(item.model.name))
        .map(item=>item.x+' '+item.y+' '+item.z));
      assert.equal(covers.size,room.map.replaceAll('~','').length);
      for(const tile of room.tiles){
        const y=room.map[tile]==='+'?.34:0;
        assert.ok(covers.has(roomX(tile)+' '+y+' '+roomZ(tile)));
        floor++;
      }
      const top=hall.models.reduce((s,m)=>s+m.vertices.byteLength+(m.rest?.byteLength||0),0);
      high=Math.max(top,high);
      const n=instances.reduce((s,i)=>s+i.model.count/3,0);
      assert.ok(n>12000&&n<88000,n);
      total+=n;peak=Math.max(peak,n);copies+=instances.length;rooms++;
      assert.equal(hall.joints.length,13+(room.code==='r'?1:0));
      for(const m of hall.models){
        const key=m.name+room.code+room.card.stock+room.card.opening;
        if(!checked.has(key)||m.name==='maquette'){
          checked.add(key);finite(m);
        }
      }
      const start=watchNeedles(post.start);
      assert.equal(roomArticulate(hall,start),false);
      if(!machines.has(post.code)){
        const original=hall.joints.map(m=>m.vertices.slice());
        for(let q=0;q<32;q++){
          const turns=[q/8,(q+8)/8,-q/8];
          assert.equal(roomArticulate(hall,turns,q%3,q%8,q%2===0),true);
          for(const [k,m] of hall.joints.entries()){
            finite(m);
            if(!q)assert.deepEqual(m.poses,[[0,0,0,0,1]]);
            if(m.motion.kind==='hand')assert.ok(Math.abs(m.last.roll-turns[m.motion.shaft]*Math.PI/2)<1e-10);
            assert.equal(m.vertices.length,original[k].length);
          }
        }
        roomArticulate(hall,start);
        for(const [k,m] of hall.joints.entries())assert.deepEqual(m.vertices,original[k]);
      }
      machines.add(post.code);stock.add(room.card.stock);openings.add(room.card.opening);
    }
  }
  t.diagnostic(JSON.stringify({rooms,floor,total,peak,high,copies,ponds,exhibits}));
  assert.equal(exhibits,4764);
  assert.deepEqual([rooms,floor,machines.size,stock.size,openings.size],[1588,124786,10,16,16]);
});
