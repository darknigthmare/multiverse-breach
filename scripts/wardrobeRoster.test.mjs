import test from 'node:test';
import assert from 'node:assert/strict';
import {HEROES_DB} from '../src/game/heroes.js';
import {ENEMIES_DB} from '../src/game/enemies.js';
import {createPlayerHero} from '../src/game/playerHero.js';
import {register} from 'node:module';
register('./sourceSceneTestLoader.mjs',import.meta.url);
const {SKIN_CATALOG}=await import('../src/game/narrativeSystems.js');
import {sanitizeSaveCore} from '../src/game/saveValidation.js';
import {OFFICIAL_WARDROBE} from '../src/game/wardrobeOfficial.js';
import {SIGNATURE_DESIGNS} from '../src/game/wardrobeOriginals.js';
import {getOfficialCostumes,getOriginalCostumes,getWardrobeEffects,wardrobeActorKey,applyActorAppearance} from '../src/game/wardrobe.js';
const heroes=[createPlayerHero(),...HEROES_DB];
const actors=[...heroes];
for(const [universe,r] of Object.entries(ENEMIES_DB))for(const a of [...(r.monsters||[]),...(r.bosses||[]),...(r.worldBoss?[r.worldBoss]:[])])actors.push({...a,universe:a.universe||universe});
const byKey=new Map(actors.map(a=>[wardrobeActorKey(a),a]));
test('every documented costume binds to an actual exact actor',()=>{for(const c of OFFICIAL_WARDROBE)for(const id of c.actorIds)assert.ok(byKey.has(wardrobeActorKey({id,universe:c.universe})),`${id} / ${c.universe}`);});
test('every bespoke concept belongs to an actual exact actor',()=>{for(const c of SIGNATURE_DESIGNS)assert.ok(byKey.has(wardrobeActorKey(c)),`${c.id} / ${c.universe}`);});
test('the 4936 existing actors and the W17 kitten get distinct identity-safe design records', () => {
  const kitten = actors.filter(a => a.id === 'tail_concerto_red_vest_kitten' && a.universe === 'Tail Concerto');
  assert.equal(kitten.length, 1);
  assert.equal(actors.length - kitten.length, 4936);
  assert.equal(byKey.size, actors.length);
  const ids = new Set();
  for (const actor of actors) {
    const originals = getOriginalCostumes(actor);
    assert.ok(originals.length >= 3);
    for (const row of [...getOfficialCostumes(actor), ...originals, ...getWardrobeEffects(actor)]) {
      assert.ok(!ids.has(row.id), row.id);
      ids.add(row.id);
      assert.equal(row.actorKey, wardrobeActorKey(actor));
    }
  }
});
test('all playable heroes retain all nonvisual fields when effects are applied',()=>{for(const actor of heroes){const before=JSON.stringify(actor);for(const e of getWardrobeEffects(actor)){const result=applyActorAppearance(actor,e.id,SKIN_CATALOG);const {activeSkin,wardrobeEffect,...base}=result;assert.equal(JSON.stringify(base),before,actor.id);assert.ok(activeSkin);assert.equal(wardrobeEffect,e.id);}assert.equal(JSON.stringify(actor),before);}});
test('save normalization preserves per-actor effect selection without inventory grants',()=>{const hero=heroes.find(h=>h.id==='leon');const id=getWardrobeEffects(hero)[0].id;const input={unlockedHeroes:['leon'],activeTeam:['leon'],inventory:['owned_old'],heroSkins:{leon:id}};const out=sanitizeSaveCore(input,{knownHeroIds:heroes.map(h=>h.id)});assert.equal(out.heroSkins.leon,id);assert.deepEqual(out.inventory,['owned_old']);assert.equal(out.gold,0);});
test('all original and official outfit plans refuse equip on actual roster',()=>{for(const a of actors)for(const c of [...getOfficialCostumes(a),...getOriginalCostumes(a)])assert.equal(applyActorAppearance(a,c.id,SKIN_CATALOG),a);});
test('legacy catalogue remains untouched and owned palette scopes still resolve',()=>{const before=JSON.stringify(SKIN_CATALOG);for(const h of heroes){for(const [id] of Object.entries(SKIN_CATALOG).filter(([,s])=>s.heroId===h.id))assert.equal(applyActorAppearance(h,id,SKIN_CATALOG).id,h.id);}assert.equal(JSON.stringify(SKIN_CATALOG),before);});
