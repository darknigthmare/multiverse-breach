import test from 'node:test';
import assert from 'node:assert/strict';
import report from '../docs/bible/terrasses/visee.json' with {type:'json'};
import { getSceneHudLayout } from '../src/game/immersiveHubState.js';
import { getExtinctionViewLayout } from '../src/game/extinctionViewLayout.js';
import { assignCueBoard,cueFrame } from '../src/game/extinctionCueLayout.js';

const clear=(a,b)=>a.x+a.w<=b.x+.001||b.x+b.w<=a.x+.001||a.y+a.h<=b.y+.001||b.y+b.h<=a.y+.001;

test('On real HUD layouts all combinations of strike, hazard and champion clear the controls, reticle and radar',t=>{
  const unique=new Set();
  let controls=0,plates=0,minimum=Infinity,ratio=1;
  for(const row of report.measurements){
    const {profile,language,mode,size:[width,height],hud,keys,smallest}=row;
    const safeArea=profile==='large'?32:12,hudScale=profile==='large'?1.4:1;
    const {fpsRadar,unitsPerCssPixel:u}=getSceneHudLayout({width,height,logicalHeight:430,hudScale,safeArea});
    const id=[profile,language,mode,width,height].join('-');
    assert.ok(!unique.has(id)&&smallest>=44,id);
    unique.add(id);
    controls+=keys;
    const canvas={width:Math.round(u*width),height:430};
    const screen=getExtinctionViewLayout({width,height,left:0,top:0},canvas.width,canvas.height,
      hud.map(([left,top,width,height])=>({left,top,width,height})),fpsRadar,safeArea);
    assignCueBoard(canvas,screen,fpsRadar);
    const {radius:r,x,y}=fpsRadar;
    for(let i=0;i<4;i++){
      const occupied=[...screen.panels,{x:x-r,y:y-r,w:2*r,h:2*r},
        {x:canvas.width/2-26,y:canvas.height/2-26,w:52,h:52}];
      const row=cueFrame(canvas,i&1,i&2);
      assert.ok(row);
      assert.equal(row.alert,cueFrame(canvas,i&1,false).alert);
      for(const name of ['boss',...(i&2?['strike']:[]),...(i&1?['alert']:[])]){
        const b=row[name],where=id+'/'+i+'/'+name;
        assert.ok(b&&b.x>=0&&b.y>=(56+safeArea)*u-.01,where);
        assert.ok(b.x+b.w<=canvas.width+.01&&b.y+b.h<=canvas.height+.01,where);
        assert.ok(occupied.every(a=>clear(a,b)),where);
        assert.ok(b.scale/u>=.75&&b.sx/b.scale>=.74,where);
        occupied.push(b);
        minimum=Math.min(minimum,b.scale/u);
        ratio=Math.min(ratio,b.sx/b.scale);
        plates++;
      }
    }
    canvas.width++;
    assert.equal(cueFrame(canvas,true,true),null);
    canvas.width--;
    assignCueBoard(canvas,null);
    assert.equal(cueFrame(canvas,true,false),null);
  }
  assert.deepEqual([unique.size,controls,plates],[96,992,768]);
  t.diagnostic(JSON.stringify({layouts:unique.size,controls,plates,minimum,ratio}));
});
