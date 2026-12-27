import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HEROES_DB } from '../../src/game/heroes.js';
import { PLAYER_HERO_ID } from '../../src/game/playerHero.js';
import { output, render } from './build.mjs';
import { dossiers } from './dossiers.mjs';
import { motifs } from './motifs.mjs';

const rows = dossiers();
const byId = new Map(rows.map(r => [r.id, r]));

test('exact roster with the Anchor, unique personal motifs and two distinct design texts per character', () => {
  const ids = new Set([PLAYER_HERO_ID, ...HEROES_DB.map(h => h.id)]);
  assert.equal(ids.size, 1912);
  assert.equal(rows.length, ids.size);
  assert.deepEqual(new Set(Object.keys(motifs)), ids);
  assert.deepEqual(new Set(byId.keys()), ids);
  for (const key of ['motif', 'field', 'guest']) {
    assert.equal(new Set(rows.map(r => r[key])).size, rows.length, key);
  }
  assert.equal(new Set(rows.map(r => r.host)).size, 23);
  const worlds = new Set(HEROES_DB.map(h => h.universe));
  for (const r of rows) {
    assert.match(r.id, /^[A-Za-z0-9_]+$/);
    assert.ok(worlds.has(r.host) && r.host !== r.universe, r.id);
    assert.ok(r.keep.length > 50 && r.field.length > 90 && r.guest.length > 90, r.id);
    assert.match(r.field, /A\.R\.C\.A\./, r.id);
    assert.ok(r.material && r.title && r.job, r.id);
    for (const color of [r.origin, r.accent, r.base, r.trim]) assert.match(color, /^#[A-F0-9]{6}$/, r.id);
  }
});

test('the current Halo 3 suit wins over the previous GEN3 art target and the Anchor keeps its left gauntlet', () => {
  const chief = byId.get('masterchief');
  assert.match(chief.keep, /Halo 3.*MJOLNIR Mark VI olive.*casque fermé.*visière dorée/);
  assert.match(chief.model, /Sentinelle de Convergence/);
  assert.match(chief.field, /ivoire.*cyan.*117/);
  assert.equal(chief.host, 'Thalassa Mnémique');
  assert.match(chief.guest, /courbes bathymétriques.*nacre bleue.*117/);
  for (const id of ['noble_six', 'kelly_087', 'linda_058']) assert.match(byId.get(id).keep, /Spartan.*visière/);
  assert.match(byId.get(PLAYER_HERO_ID).keep, /visière jaune.*gantelet cyan.*gauche/);
});

test('pacific modes are independent from the method of fitting', () => {
  const expected = HEROES_DB.filter(h => h.nonCombat);
  assert.equal(expected.length, 101);
  assert.deepEqual(rows.filter(r => r.trial).map(r => r.id), expected.map(h => h.id));
  for (const [id,kind] of Object.entries({
    nyan_cat_classic: 'créature', glados_core: 'objet', glados: 'machine', cortana: 'écho',
    putt_putt_putt_putt_purple_car: 'machine', freddi_fish_freddi: 'créature', miku: 'scène'
  })) assert.equal(byId.get(id).kind, kind, id);
});

test('the published standalone guide is reproducible and has a safe, self-contained payload', () => {
  const html = readFileSync(output, 'utf8');
  assert.equal(html === render(rows), true, 'run node scripts/bibleCostumes/build.mjs');
  assert.ok(Buffer.byteLength(html) < 4_000_000);
  assert.doesNotMatch(html, /<script[^>]+src=|<link\b|\bfetch\s*\(/i);
  const parse = html => JSON.parse(html.match(/id="data">(.+?)<\/script>/s)[1]);
  assert.deepEqual(parse(html), rows.map(r => JSON.parse(JSON.stringify(r))));
  const injected = [{ name: '</script><img src=x>' }];
  assert.deepEqual(parse(render(injected)), injected);
});

test('two included finishes, four regional collections and 405 supplementary badges on portrait-free textile samples',()=>{
  const text=render(rows);
  const {maps,fabric}=JSON.parse(text.match(/id="samples">(.+?)<\/script>/s)[1]);
  assert.equal(Object.keys(maps).length,1912);
  assert.equal(Object.values(maps).flat().length,11877);
  for(const row of rows){
    const choices=maps[row.id];
    assert.equal(new Set(choices).size,choices.length);
    assert.ok(choices.length>=6);
    assert.equal(fabric[choices[1]][0],'Crossover · '+row.host);
    for(const key of choices){
      const [name,base,trim,tile]=fabric[key];
      assert.ok(name);
      for(const color of [base,trim])assert.match(color,/^#[a-f0-9]{6}$/i);
      assert.match(tile,/^[0-3]{672}$/);
      assert.ok(tile.includes('2'));
    }
  }
});

test('the offline cutting table exports only independent, original expedition layers',()=>{
  const text=readFileSync(output,'utf8');
  const {mantles}=JSON.parse(text.match(/id="samples">(.+?)<\/script>/s)[1]);
  assert.equal(Object.keys(mantles).length,1912);
  assert.equal(Object.values(mantles).flat().length,3824);
  for(const [id,pair] of Object.entries(mantles)){
    assert.equal(pair.length,2);
    assert.equal(pair[1].host,byId.get(id).host);
    assert.ok(pair.every(item=>item.heroId===id && item.universe===byId.get(id).universe && !item.src));
  }
  assert.doesNotMatch(JSON.stringify(mantles),/data:image|\.png|\.webp/);
});

test('the 19 original stand-ins have two complete offline hulls with eight joint poses each',()=>{
  const text=readFileSync(output,'utf8');
  const {hulls}=JSON.parse(text.match(/id="samples">(.+?)<\/script>/s)[1]);
  assert.equal(Object.keys(hulls).length,19);
  assert.equal(new Set(Object.values(hulls).flat().map(item=>item.id)).size,38);
  for(const [id,pair] of Object.entries(hulls)){
    assert.ok(byId.has(id));
    assert.deepEqual(pair.map(item=>item.series),[0,1]);
    assert.equal(pair[0].agent,pair[1].agent);
    for(const item of pair){
      assert.equal(item.motion.length,8);
      assert.ok(item.name.fr&&item.story.fr&&!item.src);
    }
  }
  assert.match(text,/function hullSheet\(/);
  assert.match(text,/function paintHull\(/);
});

test('the offline guide preserves all four collections, including 81 eight-frame midnight couriers',()=>{
  const text=readFileSync(output,'utf8');
  const {firsts,patrols,visitors,midnight}=JSON.parse(text.match(/id="samples">(.+?)<\/script>/s)[1]);
  assert.equal(Object.keys(midnight).length,81);
  for(const collection of [firsts,patrols,visitors]){
    assert.deepEqual(Object.keys(collection).sort(),Object.keys(midnight).sort());
  }
  assert.equal(new Set(Object.values(midnight).map(row=>row[6])).size,24);
  assert.match(text,/function midnightPaths\(/);
  assert.match(text,/id="midnight-layer"/);
});
