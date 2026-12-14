import test from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { equipAnchorUnlock } from '../src/game/anchorCustomization.js';

register('./sourceSceneTestLoader.mjs', import.meta.url);
const { buildAnchorWorkshop, stageAnchorStyles, applyAnchorStyles, validAnchorDraft,
  activeAnchorVisual, campaignVisuals } = await import('../src/game/anchorWorkshop.js');
const { resolveActiveHudTheme } = await import('../src/game/cosmeticVisualAssets.js');
const { getUniverseUnlockables } = await import('../src/game/universeUnlockables.js');

const nexus = 'Nexus de Convergence';
const thalassa = 'Thalassa Mnémique';
const data = getUniverseUnlockables(nexus);
const theme = universe => ({ id: 'hud:' + universe, universe });
const collection = {
  hudThemes: [theme(nexus)], profileTitles: [data.profileTitle.id],
  profileBanners: [data.profileBanner.id], portalEffects: [data.portalEffect.id],
  koEffects: [data.koEffect.id], introPoses: [data.introPose.id], victoryPoses: [data.victoryPose.id],
  npcAssists: [data.npcAssist.id], customLoadout: { fieldSuper: 'preserve' }, cards: { previous: 2 }
};

test('all seven active styles respect reserve without erasing any choice or importing combat support', () => {
  const { slots, worlds } = buildAnchorWorkshop(collection);
  const look = applyAnchorStyles(collection, stageAnchorStyles(slots, {}, worlds[0].items));
  const save = equipAnchorUnlock(look, 'npcAssist', data.npcAssist.id);
  const snapshot = structuredClone(save);
  for (const hidden of [[], [nexus], []]) {
    const visible = !hidden.length;
    assert.equal(Boolean(resolveActiveHudTheme(save, hidden)), visible);
    for (const kind of ['portalEffect', 'profileBanner', 'profileTitle']) {
      assert.equal(activeAnchorVisual(save, kind, hidden), visible ? data[kind] : null);
    }
    const visuals = campaignVisuals(save, hidden);
    assert.deepEqual(Object.keys(visuals), ['introPose', 'koEffect', 'victoryPose']);
    for (const kind of Object.keys(visuals)) assert.equal(visuals[kind], visible ? data[kind] : null);
  }
  assert.deepEqual(save, snapshot);
  assert.equal(activeAnchorVisual(save, 'npcAssist'), null);
  assert.equal(campaignVisuals({ ...save, koEffects: [] }).koEffect, null);
  assert.equal(resolveActiveHudTheme({ ...save, hudThemes: [] }), null);
});

test('an empty workshop grants no item and leaves support out of both percentages', () => {
  const panel = buildAnchorWorkshop({ npcAssists: collection.npcAssists });
  assert.equal(panel.support.options.length, 1);
  assert.deepEqual(panel.worlds, []);
  assert.deepEqual(panel.owned, { done: 0, total: 7, percent: 0 });
  assert.deepEqual(panel.equipped, panel.owned);
  assert.equal(panel.rewards, 0);
});

test('each of the seven categories can be tried, reverted, equipped and cleared independently', () => {
  const { slots } = buildAnchorWorkshop(collection);
  assert.equal(slots.length, 7);
  for (const { kind, options } of slots) {
    const id = options[0].id;
    const draft = stageAnchorStyles(slots, {}, { [kind]: id });
    assert.equal(buildAnchorWorkshop(collection).equipped.done, 0);
    assert.deepEqual(stageAnchorStyles(slots, draft, { [kind]: '' }), {});
    const next = applyAnchorStyles(collection, draft);
    const workshop = buildAnchorWorkshop(next);
    assert.deepEqual(workshop.equipped, { done: 1, total: 7, percent: 14.3 });
    assert.equal(workshop.slots.find(slot => slot.kind === kind).active.id, id);
    const clear = stageAnchorStyles(workshop.slots, {}, { [kind]: '' });
    assert.equal(buildAnchorWorkshop(applyAnchorStyles(next, clear)).equipped.done, 0);
  }
});

test('matching a Thread preserves armed support, earlier rewards and any independently changed field', () => {
  const { slots, worlds } = buildAnchorWorkshop(collection);
  const draft = stageAnchorStyles(slots, {}, worlds[0].items);
  const updated = equipAnchorUnlock(collection, 'npcAssist', data.npcAssist.id);
  const next = applyAnchorStyles(updated, draft);
  const model = buildAnchorWorkshop(next);
  assert.deepEqual(model.equipped, { done: 7, total: 7, percent: 100 });
  assert.equal(next.cards, collection.cards);
  const allStandard = Object.fromEntries(model.slots.map(slot => [slot.kind, '']));
  const reverted = applyAnchorStyles(next, stageAnchorStyles(model.slots, {}, allStandard));
  assert.equal(reverted.customLoadout.npcAssist, data.npcAssist.id);
  assert.equal(reverted.customLoadout.fieldSuper, 'preserve');
  assert.equal(buildAnchorWorkshop(reverted).equipped.done, 0);
  assert.deepEqual(collection.customLoadout, { fieldSuper: 'preserve' });
});

test('variants from an update remain selectable but do not inflate coverage or replace the active variant', () => {
  const variant = 'profile-title:oc_keeper_of_names';
  const workshop = buildAnchorWorkshop({
    ...collection,
    hudThemes: [theme(thalassa), theme(nexus), theme(nexus), null],
    profileTitles: [data.profileTitle.id, variant, 'unknown', variant],
    customLoadout: { profileTitle: variant }
  });
  assert.equal(workshop.rewards, 9);
  assert.equal(workshop.worlds.length, 2);
  assert.equal(workshop.worlds[0].universe, nexus);
  assert.equal(workshop.worlds[0].items.profileTitle, variant);
  assert.equal(workshop.worlds[0].progress.percent, 100);
  assert.equal(workshop.worlds[1].progress.percent, 14.3);
  assert.equal(workshop.slots.find(slot => slot.kind === 'profileTitle').options.length, 2);
  const original = stageAnchorStyles(workshop.slots, {}, { koEffect: data.koEffect.id });
  const changed = stageAnchorStyles(workshop.slots, original, workshop.worlds[1].items);
  assert.equal(changed.koEffect.after, data.koEffect.id);
  assert.equal(changed.hud.after, theme(thalassa).id);
});

test('hidden and dormant entries are neither displayed nor reset or overwritten by a preset', () => {
  const hidden = {
    ...collection, hudThemes: [theme(nexus), theme(thalassa)], activeHudTheme: theme(thalassa).id,
    customLoadout: { profileBanner: 'profile-banner:unavailable' }
  };
  const { slots, worlds } = buildAnchorWorkshop(hidden, [thalassa]);
  assert.equal(worlds.length, 1);
  assert.equal(slots[0].dormant, true);
  assert.equal(slots[0].options.length, 1);
  const draft = stageAnchorStyles(slots, {}, worlds[0].items);
  assert.equal(draft.hud, undefined);
  assert.equal(draft.profileBanner, undefined);
  const next = applyAnchorStyles(hidden, draft, [thalassa]);
  assert.equal(next.activeHudTheme, theme(thalassa).id);
  assert.equal(next.customLoadout.profileBanner, hidden.customLoadout.profileBanner);
  assert.equal(buildAnchorWorkshop(next).slots[0].active.id, next.activeHudTheme);
});

test('the entire transaction is rejected on stale selection, missing ownership or a nonvisual slot', () => {
  const { slots, worlds } = buildAnchorWorkshop(collection);
  const draft = stageAnchorStyles(slots, {}, worlds[0].items);
  const stale = { ...collection, activeHudTheme: theme(nexus).id };
  const revoked = { ...collection, victoryPoses: [] };
  assert.equal(applyAnchorStyles(stale, draft), stale);
  assert.equal(applyAnchorStyles(revoked, draft), revoked);
  assert.equal(applyAnchorStyles(collection, draft, [nexus]), collection);
  assert.equal(validAnchorDraft(slots, { ...draft, hud: { before: '', after: 'forged' } }), false);
  assert.equal(validAnchorDraft(slots, { ...draft, npcAssist: { before: '', after: data.npcAssist.id } }), false);
});
