import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { coachCamera, projectCoach } from '../../src/game/kart/kartCoachCamera.js';
import { coachLight, paintCoach } from '../../src/game/kart/kartCoachLight.js';
import { driverRect } from '../../src/game/kart/kartCoachLayers.js';
import { chaseBearing, retroCoach } from '../../src/game/kart/kartCoachArt.js';
import { coachTrails } from '../../src/game/kart/kartCoachRoad.js';

const originals = KART_ROSTER.filter(coachPlan);
const bearings = [0,1,2,3,4,5,6,7,-.8,-.6,-.4,-.2,.2,.4,.6,.8];

test('the 648 views and 648 turning views share a pin, a clear visor, and disjoint body layers', t => {
  const size = 192;
  let views = 0, least = Infinity, signals = 0, minSide = Infinity;
  for (const spec of originals) {
    const mesh = buildCoachMesh(spec);
    const pin = coachCamera(mesh,0,size).pin;
    for (const d of bearings) {
      const view = projectCoach(mesh,d,size);
      const { back, front, camera, plates, signals:lit } = paintCoach(view,{maps:true});
      const rect = driverRect(camera,{helmet:true});
      let area = 0, margin = size, clear = true, overlap = false, missing = false;
      let visor = 0;
      for (let k=0; k<size*size; k++) {
        const i = k*4+3, x = k % size, y = Math.floor(k/size);
        const u = (x-rect.x)*176/rect.w, v = (y-rect.y)*164/rect.h;
        if ((u-88)**2+(v-65)**2 < 400) {
          if (front[i]) clear = false;
          visor++;
        }
        if (front[i] && back[i]) overlap = true;
        const alpha = front[i] || back[i];
        if (plates.albedo[i] !== alpha || plates.normal[i] !== alpha ||
          plates.depth[i] !== alpha || plates.orm[i] !== alpha) missing = true;
        if (!alpha) continue;
        area++;
        if (plates.emission[i]) signals++;
        margin = Math.min(margin,x,y,size-1-x,size-1-y);
      }
      assert.equal(overlap, false);
      assert.equal(missing, false);
      assert.ok(visor > 200 && clear, spec.heroId);
      assert.ok(rect.y > 1 && rect.x > 0 && rect.x+rect.w < size);
      assert.deepEqual(camera.pin, pin);
      assert.ok(margin > 5 && area > 3600, spec.heroId);
      if (d === 0 || d === 4) {
        let left = 0, right = 0;
        for (const p of lit) {
          if (!p.brake) continue;
          if (p.x < size/2) left++; else right++;
        }
        if (d === 0) minSide = Math.min(minSide,left,right);
        else assert.equal(left+right, 0);
      }
      least = Math.min(least,margin);
      views++;
    }
  }
  t.diagnostic(JSON.stringify({views,least,minSide,signals}));
  assert.equal(views, 1296);
  assert.ok(minSide >= 30);
});

test('the mirror sees the underside, the light patch follows the controls and a spin keeps eight views', () => {
  const mesh = buildCoachMesh(originals.find(s => s.heroId==='neris_vale'));
  const above = projectCoach(mesh,0,192), below = projectCoach(mesh,0,192,true);
  const a = above.camera, b = below.camera;
  assert.equal(a.se, -b.se);
  for (let d=-1; d<=1; d+=.25) {
    const p = a.project(d,.48,1.3), r = b.project(d,-.48,1.3);
    assert.ok(Math.abs((p[1]+r[1])/2 - a.base) < .000001);
    assert.equal(p[0],r[0]);
  }
  const plate = paintCoach(above);
  const [idle,brake,boost] = [0,-1,1].map(s => coachLight(plate,s,true));
  assert.ok(idle.w < brake.w);
  assert.notDeepEqual(brake.bytes, boost.bytes);
  assert.equal(coachLight(plate,0,false), null);
  const plain = coachLight(paintCoach(above,{mask:0}),-1,true);
  assert.ok(plain.w < idle.w);
  for (let i=0; i<8; i++) assert.equal(chaseBearing({spin:1},i),i);
  assert.equal(chaseBearing({steerInput:-1},7),-.2);
  assert.equal(chaseBearing({steerInput:1,drift:1},1),.8);
});

test('frame and material caches are local to the race, reduced motion removes spray particles', () => {
  let buffers = 0, strips = 0, strokes = 0, saves = 0;
  const c = {
    createImageData(w,h) { return { data:new Uint8ClampedArray(w*h*4) }; },
    putImageData() { buffers++; },
    save() { saves++; }, restore() { saves--; },
    drawImage(...args) { if (args.length === 9) strips++; },
    translate(){}, scale(){}, transform(){}, clearRect(){}, fillRect(){},
    beginPath(){}, moveTo(){}, lineTo(){}, stroke() { strokes++; },
    createRadialGradient: () => ({addColorStop(){}})
  };
  const dataset = {gameEffects:'15', gameMotion:'full', gameSky:'night', gameWeather:'1'};
  const doc = { documentElement:{dataset}, createElement:() => ({getContext:()=>c}) };
  c.canvas = { ownerDocument:doc };
  const spec = originals.find(s=>s.heroId==='nyra_vale');
  const kart = {kartSpec:{...spec,driverSprite:null},speed:124,boost:0,brakeInput:false};
  const engine = {height:540,player:kart,time:3,track:{universe:spec.universe,environment:{theme:'city'}}};
  const cache = retroCoach(engine), draw = () => cache.paint(c,kart,480,484,218,166,0);
  assert.equal(draw(),true);
  assert.equal(strips,19);
  assert.ok(buffers >= 4);
  const old = buffers;
  for (let j=0; j<15; j++) assert.equal(draw(),true);
  assert.equal(buffers,old);
  kart.boost = .12;
  assert.equal(draw(),true);
  assert.equal(strokes,28);
  assert.ok(buffers > old);
  const historical={...engine,player:{...kart},time:.385};
  const replayStrokes=strokes;
  cache.paint(c,historical.player,480,484,218,166,0,historical);
  assert.equal(strokes-replayStrokes,28);
  assert.equal(engine.time,3);
  assert.notEqual(engine.player,historical.player);
  strokes=replayStrokes;
  const before = strips;
  dataset.gameMotion = 'reduced';
  assert.equal(draw(),true);
  assert.equal(strokes,28);
  assert.equal(strips,before);
  const snapshot = buffers;
  cache.clear();
  assert.equal(draw(),true);
  assert.ok(buffers > snapshot);
  const mesh = buildCoachMesh(spec);
  coachTrails(c,{camera:coachCamera(mesh,0,192)},1,0,0,false);
  assert.equal(strokes,28);
  assert.equal(saves,0);
  kart.kartSpec = {...spec,sourceLocked:true};
  assert.equal(draw(),false);
});
