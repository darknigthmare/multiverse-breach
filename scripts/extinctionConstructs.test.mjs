import test from 'node:test';
import assert from 'node:assert/strict';
import {constructCell,constructLayers,constructPhases,constructPose,drawConstruct,paintConstructCell} from '../src/game/extinctionConstructs.js';
import {extinctionProtector,extinctionVanguard} from '../src/game/extinctionRoster.js';
import {EXTINCTION_WARDENS} from '../src/game/extinctionWardens.js';
import {getExtinctionEnemyFrame} from '../src/game/extinctionEnemies.js';

const forms=[...extinctionVanguard,extinctionProtector,
  ...[null,...Object.keys(EXTINCTION_WARDENS)].map(warden=>({kind:'Champion de Trame',warden,
    color:EXTINCTION_WARDENS[warden]?.color||'#ffc65c'}))];

test('The live lock and the actual impact control the glow on one shooter only',()=>{
  const enemy={id:'a',hp:30,maxHp:100};
  const attack={source:'a',started:81,impact:153};
  const forecast={pending:attack};
  const sample=(n,active=forecast,still=false)=>constructPose(enemy,n,active,still);
  assert.equal(sample(80).phase,'fracture');
  assert.equal(sample(81).phase,'windup');
  assert.equal(sample(81).pose,0);
  assert.equal(sample(152).pose,7);
  assert.equal(sample(153).phase,'fracture');
  assert.equal(constructPose({id:'b'},90,forecast).phase,'patrol');
  assert.equal(sample(152,{}).phase,'fracture');
  const fired={pending:null,after:attack};
  assert.equal(sample(153,fired).phase,'fire');
  assert.equal(sample(161,fired).phase,'recover');
  assert.equal(sample(174,fired).pose,7);
  assert.equal(sample(175,fired).phase,'fracture');
  assert.deepEqual(sample(81,forecast,true),sample(152,forecast,true));
  assert.deepEqual(sample(153,fired,true),sample(160,fired,true));
  assert.equal(sample(164,fired,true).phase,'recover');
});

test('All ten forms render all four layers at every pose without moving the reticle',()=>{
  const cell=constructCell;
  assert.equal(forms.length,10);
  assert.deepEqual(cell.core,[cell.x,cell.y+28*cell.scale]);
  for(const enemy of forms){
    const frame=getExtinctionEnemyFrame({camZ:4,aim:0},enemy,720,405);
    assert.ok(Math.abs(frame.y+28*frame.scale-202.5)<1e-6);
    for(const phase of constructPhases)for(let k=0;k<8;k++)for(const layer of constructLayers){
      const target={fill:0,saves:0,core:false};
      const ctx=new Proxy({
        save(){target.saves++;},restore(){target.saves--;},fill(){target.fill++;},
        createLinearGradient:()=>({addColorStop(){}}),
        ellipse(x,y,w,h){
          assert.ok([x,y,w,h].every(Number.isFinite));
          assert.ok(w>0&&h>0);
          if(x===0&&y===28&&w>3)target.core=true;
        }
      },{get(t,key){
        return t[key]||((...numbers)=>{assert.ok(numbers.every(Number.isFinite),String(key));});
      }});
      paintConstructCell(ctx,enemy,phase,k,layer,k%2);
      assert.equal(target.saves,0);
      assert.ok(target.fill>0,enemy.kind+' '+layer);
      if(layer==='signal')assert.ok(target.core);
    }
  }
});

test('The sprite cache is bounded per canvas and shared by unrelated opponents of the same type',()=>{
  let renders=0;
  const tile={getContext:()=>new Proxy({},{get:()=>()=>{}})};
  const ctx={canvas:{ownerDocument:{createElement(){renders++;return tile;}}},drawImage(){}};
  const [a]=forms;
  const frame={x:22,y:15,scale:3};
  drawConstruct(ctx,{...a,id:1},frame,0);
  drawConstruct(ctx,{...a,id:2},frame,1);
  assert.equal(renders,1);
  for(const item of forms)for(let k=0;k<8;k++)drawConstruct(ctx,item,frame,k*6);
  assert.equal(renders,80);
  drawConstruct(ctx,a,frame,0);
  assert.equal(renders,81);
});
