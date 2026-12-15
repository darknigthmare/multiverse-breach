import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { EQUIP_ITEMS_DB as gear, EVENT_ITEMS_DB as events, HEROES_DB as heroes } from '../src/game/heroes.js';
import { createPortalArmory, filterPortalEquipment, inspectPortalEquipment, isPortalEquipment } from '../src/game/portalEquipment.js';
import { openingChance, openingChanceLabel } from '../src/game/boosterCardOdds.js';
import { ORIGINAL_WORLD_BOOSTERS } from '../src/game/portalBoosterCatalog.js';
import { SPECIAL_EVENT_REWARD_ITEMS } from '../src/game/specialEvents.js';
import { PLAYER_HERO_ID } from '../src/game/playerHero.js';

const nexus = 'Nexus de Convergence';
const gearCard = (item, kind = 'equipment', universe = item.universe) => ({
  kind, id: kind + ':' + item.id, rewardId: item.id, data: { item }, name: item.name, universe,
  rarity: { id: kind === 'event' ? 'epic' : 'rare', weight: kind === 'event' ? 11 : 28 }
});
const lens = gearCard(gear.find(x => x.id === 'arca_signal_lens'));
const pulse = gearCard(events[nexus], 'event', nexus);
const selection = {
  playerProfile: { name: 'Lumen' }, unlockedHeroes: [PLAYER_HERO_ID, 'arca_tessera', 'arca_mirelle', 'neris_vale'],
  activeTeam: ['neris_vale', PLAYER_HERO_ID], inventory: ['nexus_anchor_coil_plus', lens.rewardId],
  equippedGear: { [PLAYER_HERO_ID]: 'nexus_anchor_coil_plus', arca_mirelle: lens.rewardId },
  equippedEventItems: { neris_vale: events['Thalassa Mnémique'].id }
};
const prepare = patch => createPortalArmory({ heroes, gear, events, ...selection, ...patch });
const inspect = (armory, card, character = PLAYER_HERO_ID) => inspectPortalEquipment(armory, card, character);

test('the comparison uses the assigned slot, doubled upgrades and full tradeoffs without changing inventory', () => {
  const snapshot = structuredClone(selection);
  const a = prepare();
  assert.deepEqual(a.roster.slice(0, 2).map(h => h.id), selection.activeTeam);
  assert.equal(a.roster.find(h => h.id === PLAYER_HERO_ID).name, 'Lumen');
  const view = inspect(a, lens);
  assert.equal(view.before.upgraded, true);
  assert.equal(view.assigned, true);
  assert.equal(view.inInventory, true);
  assert.equal(view.owner.id, 'arca_mirelle');
  assert.deepEqual(view.rows.map(r => [r.stat, r.before, r.after, r.delta]), [
    ['hp', 90, 0, -90], ['atk', 0, 7, 7], ['def', 8, 0, -8], ['spd', 0, 1, 1]
  ]);
  assert.ok(inspect(a, lens, 'arca_mirelle').worn);
  assert.ok(inspect(a, lens, 'arca_mirelle').rows.every(row => row.delta === 0));
  assert.equal(inspect(a, lens, 'arca_tessera').before, null, 'campaign-only ally is still a wearer');
  assert.equal(inspect(a, lens, 'masterchief'), null, 'a locked character is not an owner');
  assert.deepEqual(selection, snapshot);
  assert.equal(gear.find(item => item.id === 'nexus_anchor_coil').boost.hp, 45);
});

test('targeting a stat compares to the actual upgrade and never filters the draw pool', () => {
  const full = [lens, pulse, gearCard(gear.find(x => x.id === 'origin_shard_guard'))];
  const a = prepare();
  const hero = a.roster.find(h => h.id === PLAYER_HERO_ID);
  assert.deepEqual(filterPortalEquipment(a, full, hero, 'hp'), []);
  assert.deepEqual(filterPortalEquipment(a, full, hero, 'atk'), [lens]);
  assert.deepEqual(filterPortalEquipment(a, full, hero, 'compatible'), full);
  const neris = a.roster.find(h => h.id === 'neris_vale');
  assert.deepEqual(filterPortalEquipment(a, full, neris, 'compatible'), [lens, full[2]]);
  assert.deepEqual(filterPortalEquipment(a, full, neris, 'hp'), [full[2]]);
  assert.deepEqual(filterPortalEquipment(prepare({ equippedGear: { [hero.id]: 'missing' } }), full, hero, 'atk'), []);
  assert.deepEqual(full.map(x => x.kind), ['equipment', 'event', 'equipment']);
});

test('protocols check the actual event id for the wearer world and never replace the relic slot', () => {
  const a = prepare();
  const view = inspect(a, pulse, 'neris_vale');
  assert.equal(view.compatible, false);
  assert.equal(view.before.id, selection.equippedEventItems.neris_vale);
  assert.equal(view.before.universe, 'Thalassa Mnémique');
  assert.deepEqual(view.rows, []);
  assert.equal(inspect(a, pulse).before, null);
  assert.ok(inspect(a, pulse).compatible);
  assert.ok(inspect(a, lens, 'neris_vale').compatible, 'relic worlds do not restrict wearers');
  assert.equal(inspect(a, { ...pulse, universe: 'Thalassa Mnémique' }), null);
  assert.equal(inspect(a, { ...pulse, rewardId: 'missing' }), null);
  assert.equal(isPortalEquipment(undefined), false);
});

test('current seasonal gear resolves but hidden owners, disabled equipment and unknown comparisons never leak or fabricate bonuses', () => {
  const seasonal = SPECIAL_EVENT_REWARD_ITEMS[0];
  const loaded = prepare({ equippedGear: { [PLAYER_HERO_ID]: seasonal.id } });
  assert.equal(inspect(loaded, lens).before.id, seasonal.id);
  const hidden = prepare({ hiddenUniverses: ['Thalassa Mnémique'],
    disabledAssets: { heroes: ['arca_mirelle'], gear: ['nexus_anchor_coil'] } });
  assert.equal(inspect(hidden, lens).owner, undefined);
  assert.ok(inspect(hidden, lens).assigned && inspect(hidden, lens).inactive);
  assert.deepEqual(inspect(hidden, lens).rows, []);
  assert.equal(inspect(hidden, lens, 'neris_vale'), null);
  assert.equal(inspect(hidden, gearCard(gear.find(x => x.universe === 'Thalassa Mnémique'))), null);
  assert.equal(inspect(prepare({ disabledAssets: { gear: [lens.rewardId] } }), lens), null);
  const unknown = prepare({ equippedGear: { [PLAYER_HERO_ID]: 'unresolved' } });
  assert.deepEqual(inspect(unknown, lens).rows, []);
});

test('every equipment identity, including local authored booster ids, resolves against the actual armory', t => {
  const a = prepare();
  for (const item of gear) {
    const view = inspect(a, gearCard(item));
    assert.equal(view?.after.id, item.id);
    assert.equal(view.rows.length, 4);
  }
  for (const [universe, item] of Object.entries(events)) {
    assert.equal(inspect(a, gearCard(item, 'event', universe))?.after.id, item.id);
  }
  let authored = 0;
  for (const pack of ORIGINAL_WORLD_BOOSTERS) {
    for (const entry of pack.candidatePool || []) {
      if (!['equipment', 'event'].includes(entry.kind)) continue;
      const card = { ...gearCard(entry.data, entry.kind, pack.universe), id: entry.id, rewardId: entry.id };
      assert.equal(inspect(a, card)?.after.id, entry.id);
      authored++;
    }
  }
  assert.ok(authored > 0);
  t.diagnostic(gear.length + ' relics, ' + Object.keys(events).length + ' protocols, ' + authored + ' authored booster cards');
});

test('bilingual preview shows actual five-card chance, restricts tracking to available missing items and never initiates a draw', async t => {
  const vite = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), appType: 'custom',
    logLevel: 'silent', server: { middlewareMode: true } });
  t.after(() => vite.close());
  const { default: Preview } = await vite.ssrLoadModule('/src/components/PortalEquipmentPreview.jsx');
  const banner = { id: 'oc:test', label: { fr: 'Gardiens', en: 'Keepers' }, universe: nexus };
  const candidates = [lens, pulse, ...Array.from({ length: 7 }, (_, index) => ({
    id: 'slot-' + index, kind: index < 2 ? 'hero' : 'skin', universe: nexus, rarity: { id: 'common', weight: 58 }
  }))];
  for (const lang of ['fr', 'en']) {
    const props = { armory: prepare({ activeTeam: [PLAYER_HERO_ID], inventory: [] }), banner, candidates, items: [lens, pulse],
      owned: new Set(['slot-0']), initialId: lens.id, available: true, pityReady: true, lang,
      onTrackCard: () => assert.fail('tracking needs a player gesture') };
    const render = patch => renderToStaticMarkup(React.createElement(Preview, { ...props, ...patch }));
    const chance = openingChance(props, card => card.id === lens.id);
    assert.ok(chance > 0 && chance < 1);
    const html = render();
    assert.ok(html.includes(openingChanceLabel(chance, lang)));
    assert.ok(html.includes(lang === 'fr' ? 'Suivre sans acheter' : 'Track without buying'));
    assert.match(html, /data-gear-track="equipment:arca_signal_lens"/);
    assert.match(html, /data-delta="loss">-90/);
    assert.doesNotMatch(render({ available: false }), /data-gear-track=/);
    assert.doesNotMatch(render({ owned: new Set([lens.id]) }), /data-gear-track=/);
    assert.doesNotMatch(render({ candidates: [lens] }), /data-gear-track=/);
    const event = render({ initialId: pulse.id, armory: prepare() });
    assert.match(event, /data-gear-status="incompatible"/);
    assert.match(event, /data-match-wearer="player_anchor"/);
    assert.doesNotMatch(event, /data-relic-stat=/);
  }
});
