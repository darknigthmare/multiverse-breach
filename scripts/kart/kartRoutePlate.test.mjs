import test from 'node:test';
import assert from 'node:assert/strict';
import { routePlate,routePlateSize } from '../../src/game/kart/kartRoutePlate.js';
import { raceHudSize,fitRaceHud } from '../../src/game/kart/kartViewport.js';
import { meshBuilder } from '../../src/game/kart/kartMeshPrimitives.js';
import { addRouteSignal } from '../../src/game/kart/kartSignals3D.js';
import { EngineRace,RACE_TRACKS } from '../../src/game/engineRace.js';
import { multiply4,perspective4,lookAt4 } from '../../src/game/kart/kart3DMath.js';

globalThis.Image=class {complete=false;naturalWidth=0;};
const screens=[[1208,864],[1920,1080],[390,788],[320,568],[844,390],[568,320]];

test('At every route choice, both glyphs stay aligned with the pad and clear the camera after the pass',t=>{
  const shapes={};
  for(const name of ['boost','shield']){
    const mesh=meshBuilder();
    addRouteSignal(mesh,name,false);
    shapes[name]=mesh.positions;
  }
  let pads=0,projections=0,points=0,largest=0,closest=Infinity;
  for(const id of Object.keys(RACE_TRACKS)){
    const engine=new EngineRace(960,540,()=>{},id);
    for(const pad of engine.track.routeChoices){
      pads++;
      const a=pad.angle,dx=Math.cos(a),dy=Math.sin(a);
      for(const [width,height] of screens){
        const limit=routePlateSize(width,height);
        const perspective=perspective4(width>=height?1:1.16,width/height,1,6500);
        let opacity=1;
        for(const ahead of [170,65,21,6,0,-5,-15]){
          const player={x:pad.x-ahead*dx+dy*20,y:pad.y-ahead*dy-dx*20};
          const eye=[player.x-dx*142,84,player.y-dy*142];
          const target=[player.x+dx*95,20,player.y+dy*95];
          const vp=multiply4(perspective,lookAt4(eye,target));
          const badge=routePlate(vp,{width,height},pad,player,a,0,Math.cos(ahead));
          if(ahead<-8){
            assert.equal(badge,null);
            continue;
          }
          assert.ok(badge.opacity<=opacity&&badge.opacity>0);
          if(ahead>=20)assert.equal(badge.opacity,1);
          opacity=badge.opacity;
          assert.equal(badge.transform[12],Math.fround(pad.x));
          assert.equal(badge.transform[14],Math.fround(pad.y));
          const clip=multiply4(vp,badge.transform),p=shapes[pad.kind];
          let l=Infinity,r=-Infinity,b=Infinity,u=-Infinity;
          for(let i=0;i<p.length;i+=3){
            const x=p[i],y=p[i+1],z=p[i+2];
            const w=clip[3]*x+clip[7]*y+clip[11]*z+clip[15];
            const sx=width*.5*(clip[0]*x+clip[4]*y+clip[8]*z+clip[12])/w;
            const sy=height*.5*(clip[1]*x+clip[5]*y+clip[9]*z+clip[13])/w;
            l=Math.min(l,sx);r=Math.max(r,sx);b=Math.min(b,sy);u=Math.max(u,sy);points++;
          }
          assert.ok(Math.max(r-l,u-b)<=limit+.001);
          assert.ok(Math.abs((r-l)/(u-b)-1.84/2.1)<.001);
          largest=Math.max(largest,u-b);
          if(ahead===21)closest=Math.min(closest,u-b);
          projections++;
        }
      }
    }
    engine.dispose();
  }
  assert.ok(pads>=2100&&closest>20);
  t.diagnostic(JSON.stringify({pads,projections,points,largest,closest}));
});

test('The race HUD keeps a CSS pixel grid at different DPRs with bounded backing storage',()=>{
  let edits=0;
  const canvas={set width(x){this.w=x;edits++;},get width(){return this.w;},
    set height(x){this.h=x;edits++;},get height(){return this.h;}};
  let matrix;
  const ctx={setTransform(...m){matrix=m;}};
  const engine=Object.freeze({width:960,height:540});
  for(const [width,height] of [...screens,[3840,2160],[2048,2732]])for(const ratio of [1,1.25,1.5,2,3]){
    fitRaceHud(canvas,ctx,engine,{width,height},ratio);
    const before=edits;
    fitRaceHud(canvas,ctx,engine,{width,height},ratio);
    assert.equal(edits,before);
    const bitmap=raceHudSize(width,height,ratio);
    assert.ok(bitmap.width<=2560&&bitmap.height<=1920&&bitmap.width*bitmap.height<3202400);
    assert.deepEqual(matrix,[bitmap.width/engine.width,0,0,bitmap.height/engine.height,0,0]);
    if(ratio===1&&width<=1920&&height<=1080)assert.deepEqual(bitmap,{width,height});
  }
});
