import test from 'node:test';
import assert from 'node:assert/strict';
import { suitPlates,suitLight,finishSuit } from '../src/game/crossingEnamel.js';
import { finishQueue } from '../src/game/crossingFinishQueue.js';
import { applyDisplayPreferences,readDisplayPreferences,saveDisplayPreferences } from '../src/game/displayPreferences.js';

const palette={wire:'#8de6ed',light:'#feffe0'};
function swatch(){
  const width=42,height=29,data=new Uint8ClampedArray(width*height*4);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    if(x+y<6||x>16&&x<20&&y>8)continue;
    const colour=x===27||y===9?[6,15,35]:x>32&&y>14?[141,230,237]:[170,114,64];
    data.set([...colour,y===26?83:255],(y*width+x)*4);
  }
  return {data,width,height};
}
test('surface maps retain ink coverage, have +Y-up unit normals, and respect material response',()=>{
  const base=swatch().data;
  for(let finish=0;finish<6;finish++){
    for(const plate of suitPlates){
      const {data}=finishSuit(swatch(),finish,palette,{plate});
      if(plate==='base')assert.deepEqual(data,base);
      for(let i=0;i<data.length;i+=4){
        assert.equal(data[i+3],base[i+3]);
        if(!data[i+3])continue;
        if(plate==='normal'){
          const n=[0,1,2].map(j=>data[i+j]/127.5-1);
          assert.ok(Math.abs(Math.hypot(...n)-1)<.008&&n[2]>=0);
        }else if(!['lit','emission','base'].includes(plate)){
          assert.equal(data[i],data[i+1]);
          assert.equal(data[i],data[i+2]);
        }
      }
      if(plate==='normal'){
        assert.ok(data[(10*42+6)*4+1]>128);
        assert.ok(data[(8*42+6)*4+1]<128);
      }
    }
  }
  const render=(finish,plate='lit',sky='day',facing=1)=>finishSuit(swatch(),finish,palette,{plate,sky,facing}).data;
  assert.notDeepEqual(render(0),render(0,'lit','day',-1));
  assert.notDeepEqual(render(0),render(0,'lit','night'));
  assert.notDeepEqual(render(2),render(5));
  assert.ok(render(2,'metal')[35*4]>render(5,'metal')[35*4]);
  assert.ok(render(2,'roughness')[35*4]<render(5,'roughness')[35*4]);
  assert.equal(render(1,'emission')[(20*42+36)*4],141);
  assert.throws(()=>render(6),RangeError);
  assert.throws(()=>render(1,'other'),RangeError);
});

test('outfit lighting follows advanced relief, personal opt-out and bounded light directions',()=>{
  const root={dataset:{},style:{setProperty(){}}};
  let saved=null;
  const storage={getItem:()=>saved,setItem:(key,v)=>{saved=v;}};
  for(const enhanced of [false,true])for(const mask of [1,2,7,8,15])for(const suitMaterials of [true,false]){
    saveDisplayPreferences({enhanced,effects:mask,suitMaterials,sky:'dusk'},storage);
    applyDisplayPreferences(readDisplayPreferences(storage),root);
    assert.equal(suitLight(root.dataset),enhanced&&suitMaterials&&(mask&1)?'dusk':null);
  }
  assert.equal(suitLight({gameEffects:17,gameSuits:'1'}),null);
  assert.equal(suitLight({gameEffects:1,gameSky:'__proto__',gameSuits:'1'}),'day');
  assert.equal(suitLight({gameEffects:1,gameSky:'night',gameSuits:'1'}),'night');
});

test('deferred enamel never paints stale, cancelled, or evicted cells',()=>{
  const jobs=[],sent=[],seen=[];
  const worker={postMessage:m=>sent.push(m),terminate(){}};
  const queue=finishQueue(()=>worker,fn=>jobs.push(fn));
  const cell=id=>({canvas:{width:42,height:29},getImageData:swatch,putImageData:()=>seen.push(id)});
  const a=cell('a'),b=cell('b'),c=cell('c');
  const paint=ctx=>queue.submit(ctx,1,palette,{sky:'day'});
  paint(a);
  assert.equal(sent.length,0);
  jobs.shift()();
  const stale=sent.shift();
  const cancel=paint(b);
  paint(a);
  paint(c);
  cancel();
  c.canvas.width=0;
  worker.onmessage({data:stale});
  assert.equal(seen.length,0);
  jobs.shift()();
  worker.onmessage({data:stale});
  worker.onmessage({data:sent.shift()});
  assert.deepEqual(seen,['a']);
  jobs.shift()();
  assert.equal(sent.length,0);
  paint(b);
  jobs.shift()();
  b.canvas.height=0;
  worker.onmessage({data:sent.shift()});
  assert.deepEqual(seen,['a']);
  const cancelActive=paint(a);
  jobs.shift()();
  cancelActive();
  worker.onmessage({data:sent.shift()});
  assert.deepEqual(seen,['a']);
  queue.close();
  const blocked=finishQueue(()=>{throw Error('worker disabled');},fn=>fn());
  blocked.submit(a,2,palette,{sky:'day'});
  assert.deepEqual(seen,['a']);
  blocked.close();
});
