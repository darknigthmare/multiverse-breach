import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { referenceFrame, jumpTrace } from './geometry.js';
import { buildData, render } from './build.mjs';
import { getLevels, customStage } from './catalog.mjs';

const { EngineSmash } = await import('../../src/game/engineSmash.js');
const { OriginalArenaFlow } = await import('../../src/game/melee/originalArenaFlow.js');
const { createSmashArena } = await import('../../src/game/smashArenas.js');
const data = buildData(), { W, H, pool, missions, free, templates } = data;
const at = (row, time) => referenceFrame(pool, pool[row.config[0]], pool[row.config[1]] || [], time);
const mission = id => missions.find(m => m.id === id);
const config = id => pool[mission(id).config[0]];
const coords = ({x1,x2,y})=>[x1,x2,y];

test('Atlas is standalone and committed output is byte-for-byte reproducible', () => {
  const html = render(data);
  assert.equal(Buffer.byteLength(html) < 2_500_000, true);
  assert.doesNotMatch(html, /<(?:script|img|link) [^>]*(?:src|href)=|@@(?:css|js|data)@@/);
  const file = readFileSync(new URL('../../docs/bible/plateformes.html', import.meta.url), 'utf8');
  assert.ok(html === file, 'Run node scripts/bibleMelee/build.mjs after changes to stages or presentation');
});

test('Hub and DLC coverage, including trial redirects and free options',()=>{
  const sources = getLevels();
  assert.equal(new Set(missions.map(m=>m.id)).size, 1106);
  assert.equal(missions.filter(m=>pool[m.config[0]].trial!=null).length,536);
  assert.equal(new Set(templates.map(m=>m.id)).size,41);
  assert.equal(free.filter(w=>w.dlc).length,504);
  assert.equal(free.length,525);
  for (const w of free) {
    assert.equal(w.configs.length,42);
    for(const [ci, si] of w.configs) {
      assert.equal(pool[ci].goal,'elimination');
      assert.ok(Array.isArray(pool[si]));
    }
  }
  for(const [index,m] of missions.entries()) {
    const c=pool[m.config[0]], stage=sources[index].stage;
    assert.equal(free[m.world].name,stage.universe);
    assert.equal(m.id,stage.id);
    if (stage.nonCombatTrial) {
      assert.ok(pool[c.trial].type);
      assert.equal(pool[c.anchors].spawns.heroes.length,3);
      assert.deepEqual(pool[c.maps[0]].map(coords),[[0,1040,414]]);
    } else {
      const a=createSmashArena(stage,W,H);
      assert.equal(c.id,a.id);
      assert.deepEqual(pool[c.maps[0]].map(coords),a.platforms.map(coords));
      assert.deepEqual(pool[c.anchors].spawns,a.spawns);
    }
  }
});

test('All shared geometries support finite jump traces and valid event targets',()=>{
  for (const [ci,si] of [...free.flatMap(w=>w.configs),...missions.map(m=>m.config),...templates.map(t=>t.config)]) {
    const c=pool[ci];
    for (const [at,index,,layout] of pool[si]||[]) {
      assert.ok(pool[c.events][index]);
      assert.ok(c.maps[layout]!=null);
      assert.ok(at>0);
    }
  }
  for(const c of pool.filter(p=>p.maps)) {
    for(const decks of c.maps.map(index=>pool[index])) {
      assert.ok(decks.length);
      for(const deck of decks) {
        assert.ok(deck.x1<deck.x2 && deck.x1>=0 && deck.x2<=W && deck.y>0 && deck.y<H);
        const trace=jumpTrace(W,H,c,pool[c.field],decks,deck,0);
        assert.ok(trace.land);
        assert.ok(trace.points.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)));
      }
    }
  }
});

test('The 21 original cycles match actual platforms across warning, withdrawal and rotation',()=>{
  let count=0;
  for(const w of free) {
    const config=w.configs[2], c=pool[config[0]], r=pool[c.realm];
    if(!r) continue;
    const a=createSmashArena(customStage(w.name),W,H);
    const e={arena:a,width:W,height:H,platforms:a.platforms,heroes:[],enemies:[],stageTopologyProfile:a.topologyProfile};
    const flow=new OriginalArenaFlow(e);
    for(let i=0;i<4;i++) for (const phase of [0,17,r.period-2300,r.period-1050,r.period-5]) {
      e.mobilePlatformElapsedMs=i*r.period+phase;
      EngineSmash.prototype.updateDynamicPlatforms.call(e);
      flow.update(e);
      const f=at({config},e.mobilePlatformElapsedMs);
      assert.equal(Boolean(f.active),flow.active);
      assert.equal(Boolean(f.warning),flow.warning);
      assert.deepEqual(Array.from(f.decks.filter(d=>!d.hidden),coords),e.platforms.map(coords),w.name);
    }
    count++;
  }
  assert.equal(count,21);
});

test('Four original fields and both exceptional encounters keep their own rules',()=>{
  for(const [id,n] of [[8803,2],[8806,2],[8810,2],[8812,6]]) {
    assert.equal(pool[config(id).field].count,n);
    assert.equal(at(mission(id),0).decks.flatMap(p=>p.marks||[]).length,n);
  }
  const m=mission(8812), c=config(8812);
  const changes=pool[m.config[1]].filter(([,i])=>pool[c.events][i].effect==='layout');
  assert.equal(changes.length,2);
  for (const [ms,,,layout] of changes) {
    assert.equal(at(m,ms-1).layout,layout-1);
    assert.equal(at(m,ms).layout,layout);
    assert.equal(at(m,ms).decks.flatMap(p=>p.marks||[]).length,6);
  }
  assert.equal(pool[config(3).anchors].special.length,2);
  assert.equal(pool[config(10).anchors].special.length,4);
});

test('Black Forest keeps its eight clues and locked exit in the Hub projection', () => {
  const c = config(18), trial = pool[c.trial], objects = pool[c.anchors].nodes;
  assert.equal(trial.type, 'escape-evidence');
  assert.equal(trial.forbidAttacks, true);
  assert.equal(objects.filter(o => o.kind === 'evidence').length, 8);
  assert.equal(objects.at(-1).kind, 'extraction');
  assert.equal(objects.at(-1).gatedBy, 'all-evidence');
});

test('504 district rules project the same named pads onto the atlas and every playable layout', () => {
  let worlds = 0;
  for (const row of free) {
    const [ci,,di] = row.configs[2];
    if (di == null) continue;
    const c = pool[ci], description = pool[di], a = createSmashArena(customStage(row.name), W, H);
    assert.equal(description.title, a.realm.title.fr);
    assert.deepEqual(description.names, a.realm.marks.map(m => m.label.fr));
    assert.deepEqual(description.plans[0], a.realm.marks.map(m => [m.deck, m.x, m.y, m.half]));
    for (const [k, id] of c.maps.entries()) {
      for (const [index, x, y, half] of description.plans[k]) {
        const p = pool[id][index];
        assert.ok(p.kind === 'main' && Math.abs(p.y - y) < .01 && p.x1 <= x - half && p.x2 >= x + half);
      }
    }
    assert.ok(row.configs[0][2] == null && row.configs[8][2] == null);
    worlds++;
  }
  assert.equal(worlds, 504);
  assert.equal(missions.filter(m => m.config[2] != null).length, 541);
});
