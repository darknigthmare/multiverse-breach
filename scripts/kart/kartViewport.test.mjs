import test from 'node:test';
import assert from 'node:assert/strict';
import { EngineRace,RACE_TRACKS } from '../../src/game/engineRace.js';
import { rearFrame,raceOverlay,drawRearFrame,pauseRearFrame } from '../../src/game/kart/kartViewport.js';
import { raceCards,cardStyle,shotCell,drawPickupCard,paintCell } from '../../src/game/kart/kartItemAtlas.js';
import { cameraDepth } from '../../src/game/kart/kartRetroRoad.js';

globalThis.Image=class {complete=false;naturalWidth=0;};
const frames=[[390,788,143,68],[320,512,143,116],[568,264,80,68],[844,334,81,68],[1208,864,108,68],[1024,712,108,68]];

test('The axle, start and each visible road effect use the same scanline after a rotation',t=>{
  let samples=0,clearance=Infinity,worst=0;
  for(const id of Object.keys(RACE_TRACKS)){
    const e=new EngineRace(960,540,()=>{},id);
    e.time=2;
    const before=[e.player.x,e.player.y,e.player.angle,e.time];
    const view=Object.create(e);
    for(const [width,height,top,bottom] of frames){
      for(const size of [46,70,110]){
        const item={y:height-bottom-size+2};
        const screen={width,height,top,bottom,item};
        const projection=rearFrame(screen);
        Object.assign(view,projection);
        const zoom=width/view.width;
        assert.ok(Math.abs(zoom-height/view.height)<1e-10);
        const p=view.projectRallyRoad(0,0);
        const expected=view.height-view.rearClearance;
        const error=Math.abs(expected-p.y);
        assert.ok(error<1e-8);
        worst=Math.max(worst,error);
        const gap=(height-bottom)-p.y*zoom;
        assert.ok(gap>=6,gap);
        clearance=Math.min(clearance,gap);
        assert.ok(p.y>view.getRaceCameraHorizon()+90);
        const {eye}=cameraDepth(view);
        assert.ok(eye>0&&eye<1);
        for(const z of [-20,0,20,90,160]){
          const a=view.projectRallyRoad(z,-.26),b=view.projectRallyRoad(z,.26);
          assert.equal(a.y,b.y);assert.ok(b.x>a.x);
          samples++;
        }
      }
    }
    assert.deepEqual([e.player.x,e.player.y,e.player.angle,e.time],before);
    assert.deepEqual([e.width,e.height],[960,540]);
    e.dispose();
  }
  t.diagnostic(JSON.stringify({samples,clearance,worst}));
});

test('A DPR change or an automatic resolution change never scales the HUD with the world',()=>{
  const sizes=[];
  const surface=(width,height,ownerDocument)=>{
    const canvas={width,height,ownerDocument};
    const c={canvas,save(){},restore(){},setTransform(x,b,a,y){assert.ok(Math.abs(x/y-1)<.01);},
      drawImage(source,x,y,w,h){assert.deepEqual([x,y,w,h],[0,0,960,540]);assert.notEqual(source,canvas);}};
    canvas.getContext=()=>c;
    return c;
  };
  const doc={documentElement:{dataset:{gameQuality:'auto'}},createElement(){return surface(0,0,doc).canvas;}};
  const e={track:{},width:960,height:540,
    overlayViewport:{width:390,height:788,top:143,bottom:68,item:{y:676}},
    drawRaceCameraBackdrop(ctx){sizes.push([ctx.canvas.width,ctx.canvas.height]);},
    drawRearRoad(c,objects,guide){assert.ok(objects);assert.equal(guide,1);},
    drawRearPlayerKart(){},drawSlipstreamWindLines(){}};
  const screen=surface(390,788,doc);
  for(const now of [0,1700,3400,5100,6800,8500])drawRearFrame(screen,e,1,now);
  assert.deepEqual(sizes[0],[390,788]);
  assert.deepEqual(sizes.at(-1),[156,315]);
  assert.equal(screen.canvas.width,390);
  pauseRearFrame(e);
  doc.documentElement.dataset.gameQuality='quality';
  drawRearFrame(screen,e,1,11900);
  assert.deepEqual(sizes.at(-1),sizes[0]);
});

test('Telemetry, items, branch cards, map and boost reserve independent rectangles',()=>{
  for(const [width,height,top,bottom] of frames)for(const guide of [false,true]){
    for(const size of [46,50,70,height<=300?36:height<450?90:110]){
      const item={y:height-bottom-size+2};
      const {boost,fullMap:map,signWidth}=raceOverlay({width,height,top,bottom,item},guide);
      assert.ok(map.y+map.height<=item.y);
      assert.ok(map.x>12+signWidth);
      assert.ok(boost.y+boost.height<=height-bottom);
      assert.ok(boost.x+boost.width<width/2-12);
      assert.ok(boost.y>=top+35);
    }
  }
});

test('Card and projectile crops match the supplied non-uniform atlas in the HUD and on the track',()=>{
  const cells=Object.entries(raceCards);
  const widths=[[22,175],[204,358],[388,541],[568,720],[748,893],[924,1067],[1092,1237],[1258,1380]];
  assert.equal(cells.length,8);
  const normal={complete:true,naturalWidth:1402,naturalHeight:1122};
  let saved;
  const c={drawImage(...args){saved=args.slice(1);}};
  for(const [idx,[name,cell]] of cells.entries()){
    const [x,y,w,h]=cell;
    assert.ok(x<=widths[idx][0]&&x+w>widths[idx][1]&&y<=30&&y+h>187);
    if(idx)assert.ok(x>widths[idx-1][1]);
    if(idx<7)assert.ok(x+w<widths[idx+1][0]);
    const style=cardStyle('a.png',name);
    const [u,v]=style.backgroundPosition.split(' ').map(parseFloat);
    assert.ok(Math.abs(u*.01*(1402-w)-x)<1e-8);
    assert.ok(Math.abs(v*.01*(1122-h)-y)<1e-8);
    assert.ok(drawPickupCard(c,normal,idx,-24,-24,48));
    assert.deepEqual(saved,[x,y,w,h,-24,-24,48,48]);
  }
  assert.equal(paintCell(c,null,shotCell,0,0,60,22),false);
  assert.ok(paintCell(c,{...normal,naturalWidth:701,naturalHeight:561},shotCell,0,0,60,22));
  assert.deepEqual(saved,[569,118.5,118,43,0,0,60,22]);
});
