import { getRouteGuidance } from '../src/game/missionRouteGuidance.js';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { CG_CATALOG } from '../src/game/cg/cgCatalog.js';
import { CG_REVISION_REGISTRY } from '../src/game/cg/cgRevisions.js';

let vite, CgGallery, CollectionHome, UniverseArchiveDialog, IntroSequence;
let GameSystemMenu, SaveRecovery, MissionIndex;
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ default: CgGallery } = await vite.ssrLoadModule('/src/components/cg/CgGallery.jsx'));
  ({ default: CollectionHome } = await vite.ssrLoadModule('/src/components/collection/CollectionHome.jsx'));
  ({ default: UniverseArchiveDialog } = await vite.ssrLoadModule('/src/components/UniverseArchiveDialog.jsx'));
  ({ default: IntroSequence } = await vite.ssrLoadModule('/src/components/IntroSequence.jsx'));
  ({ default: GameSystemMenu, SaveRecovery } = await vite.ssrLoadModule('/src/components/GameSystemMenu.jsx'));
  ({ default: MissionIndex } = await vite.ssrLoadModule('/src/components/MissionIndex.jsx'));
});
after(async () => { await vite?.close(); });
const render = (Component, props, ...children) => renderToStaticMarkup(React.createElement(Component, props, ...children));

test('the gallery main stage uses an unlocked illustration without exposing locked full-size media', () => {
  const entry = CG_CATALOG.find(item => item.family === 'Canon');
  assert.ok(entry?.imagePath);
  const available = render(CgGallery, { entries: [entry], revisionRegistry: {}, unlockedHeroes: [entry.unlock.heroId], lang: 'fr' });
  assert.ok(available.includes(entry.imagePath));
  assert.match(available, /cg-gallery__stage-open/);
  assert.match(available, /aria-pressed="true"/);
  assert.match(available, /cg-gallery__filter-drawer/);
  const locked = render(CgGallery, { entries: [entry], revisionRegistry: {}, unlockedHeroes: [], lang: 'fr' });
  assert.ok(!locked.includes(entry.imagePath));
  assert.match(locked, /data-cg-unlocked="false"/);
});

test('the main stage displays the latest published correction and keeps every version locked with its hero', () => {
  const entry = CG_CATALOG.find(item => item.family === 'Canon' && CG_REVISION_REGISTRY[item.id]?.length);
  assert.ok(entry);
  const revisions = CG_REVISION_REGISTRY[entry.id];
  const current = revisions.at(-1);
  const available = render(CgGallery, { entries: [entry], unlockedHeroes: [entry.unlock.heroId], lang: 'fr' });
  assert.ok(available.includes(`<img src="${current.imagePath}"`));
  assert.ok(!available.includes(`<img src="${entry.imagePath}"`));
  const locked = render(CgGallery, { entries: [entry], unlockedHeroes: [], lang: 'fr' });
  for (const media of [entry, ...revisions]) {
    assert.ok(!locked.includes(media.imagePath));
    assert.ok(!locked.includes(media.thumbnailPath));
  }
});

test('the album remains one labelled dialog with all three views and explicitly scoped filters', () => {
  const html = render(CollectionHome, { lang: 'fr', definitions: [{ id: 'one', name: 'Une carte', universe: 'Nexus', kind: 'hero', rarityId: 'rare' }], cards: { one: { copies: 1 } } });
  assert.equal((html.match(/role="dialog"/g) || []).length, 1);
  assert.match(html, /aria-labelledby="tcg-album-title"/);
  for (const label of ['BIBLIOTHEQUE', 'CLASSEUR', 'HISTORIQUE', 'OBTENUES', 'FAVORIS']) assert.ok(html.includes(label));
  assert.ok(html.includes('La progression reste calculée sur le set complet'));
});

test('the universe reader preserves every supplied section inside one modal', () => {
  const html = render(UniverseArchiveDialog, { universe: 'Nexus', onClose() {} },
    React.createElement('h2', { id: 'universe-archive-title' }, 'Nexus'),
    React.createElement('p', {}, 'Texte source intégral'),
    React.createElement('button', { 'data-archive-close': true }, 'Fermer'));
  assert.equal((html.match(/role="dialog"/g) || []).length, 1);
  assert.match(html, /aria-modal="true"/);
  assert.ok(html.includes('Texte source intégral'));
  assert.match(html, /universe-archive-reader/);
});

test('creating an Anchor keeps local play primary and account controls in an optional section', () => {
  const html = render(IntroSequence, { phase: 'profile', lang: 'fr', playerProfile: { name: 'Test' }, account: null, cloudStatus: '', authProps: {} });
  assert.match(html, /<form class="intro-identity-panel"/);
  assert.match(html, /type="submit"/);
  assert.ok(html.includes('CONTINUER EN LOCAL'));
  assert.match(html, /<details class="intro-optional-account">/);
  assert.ok(html.includes('facultatif'));
  assert.ok(html.includes('Mirelle'));
  assert.ok(html.includes('Bastion'));
});

test('the first title action always works with the current Trace and honors hidden editions', () => {
  const props = { phase: 'title', lang: 'fr', progressSummary: { completedStages: 2, seasonLevel: 1, unlockedHeroes: 3 } };
  const fresh = render(IntroSequence, props);
  assert.ok(fresh.includes('mirelle-nocturne.webp'));
  assert.ok(fresh.includes('data-action="start"'));
  assert.ok(!fresh.includes('data-action="resume"'));
  assert.ok(!fresh.includes('data-action="collection"'));
  const returning = render(IntroSequence, { ...props, onboarding: { profileCreated: true, prologueCompleted: true }, editions: [] });
  assert.ok(returning.includes('data-action="resume"'));
  assert.ok(returning.indexOf('data-action="resume"') < returning.indexOf('data-action="start"'));
  assert.ok(returning.includes('data-action="replay"'));
  assert.ok(!returning.includes('mirelle-nocturne.webp'));
  assert.ok(!returning.includes('data-action="gallery"'));
});

test('storage failures stay visible in both languages without covering the start or profile commands', () => {
  for (const lang of ['fr', 'en']) {
    const props = { lang, saveIssue: 'persistence-failed', playerProfile: { name: 'Céleste' }, authProps: {} };
    const warning = lang === 'fr' ? 'Sauvegarde suspendue' : 'Saving paused';
    const title = render(IntroSequence, { ...props, phase: 'title' });
    assert.ok(title.includes(warning) && title.includes('data-action="start"'));
    const profile = render(IntroSequence, { ...props, phase: 'profile' });
    assert.ok(profile.includes(warning) && profile.includes('intro-local-action'));
    assert.doesNotMatch(profile, /progression est enregistrée|Progress is saved/);
    const closed = render(GameSystemMenu, props);
    assert.ok(closed.includes(warning) && closed.includes('role="alert"'));
    assert.doesNotMatch(closed, /game-save-recovery/);
    assert.doesNotMatch(render(GameSystemMenu, { lang }), /game-save-badge|role="alert"/);
    for (const saveIssue of ['invalid-save', 'backup-failed', 'save-conflict', 'persistence-failed']) {
      const panel = render(SaveRecovery, { ...props, saveIssue });
      assert.equal(panel.match(/<button/g)?.length, 3);
      assert.match(panel, saveIssue === 'save-conflict' ? /fenêtre|window/
        : saveIssue === 'persistence-failed' ? /rotation/i : /original/i);
    }
  }
});

test('the mission index promotes the campaign and distinguishes dormant Threads from filtered and roster-gated routes', () => {
  const actions = [];
  const args = { lang: 'fr', onReset: () => actions.push('reset'), onRoster: () => actions.push('roster'), onRegulation: () => actions.push('admin') };
  const getGuidance = () => getRouteGuidance(args);
  const route = (fr, count) => ({ label: { fr }, desc: { fr: 'Dossier' }, count, image: '/image.webp' });
  const props = { lang: 'fr', getGuidance, entries: {
    universeMissions: route('Univers', 0), trials: route('Épreuves', 1), story: route('Campagne', 2)
  } };
  const index = render(MissionIndex, { ...props, nextMission: { mode: 'RPG', displayName: { fr: 'Le Verrou des noms' } } });
  assert.ok(index.includes('Le Verrou des noms') && index.includes('Ouvrir le briefing'));
  assert.deepEqual([...index.matchAll(/data-route="(.*?)"/g)].map(match => match[1]), ['story', 'trials', 'universeMissions']);
  assert.match(index, /Régulation A.R.C.A./);
  assert.doesNotMatch(index, /0 missions/);
  assert.doesNotMatch(render(MissionIndex, props), /Ouvrir le briefing/);
  assert.deepEqual(actions, []);
  getGuidance().onClick();
  getRouteGuidance({ ...args, requirement: 'Trio' }).onClick();
  getRouteGuidance({ ...args, requirement: 'Trio', filtered: true }).onClick();
  assert.deepEqual(actions, ['admin', 'roster', 'reset']);
  assert.equal(getRouteGuidance({ ...args, lang: 'en', filtered: true }).action, 'Clear filters');
});
