import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';
import { parseSync, transformSync } from 'rolldown/utils';
import { developerToolsEnabled } from '../src/game/developerWorkspace.js';

const portalPath = path.resolve('src/components/PortalScreen.jsx');
const helperPath = path.resolve('src/game/developerWorkspace.js');
const portalSource = await readFile(portalPath, 'utf8');
const gallerySource = await readFile('src/components/cg/CgGallery.jsx', 'utf8');

test('the actual lazy declaration requires both development and the URL flag', () => {
  const start = portalSource.indexOf('const PortalLab = ');
  const end = portalSource.indexOf(';', start);
  assert.ok(start >= 0 && end > start);
  const declaration = portalSource.slice(start, end).replace('const PortalLab = ', 'return ').replaceAll('import.meta.env.DEV', 'development');
  const evaluate = new Function('development', 'React', 'developerToolsEnabled', 'globalThis', declaration);
  for (const development of [false, true]) for (const search of ['', '?devTools=0', '?devTools=1']) {
    let registrations = 0;
    const result = evaluate(development, { lazy: callback => { registrations++; return { callback }; } }, developerToolsEnabled, { location: { search } });
    const expected = development && search === '?devTools=1';
    assert.equal(registrations, Number(expected));
    assert.equal(Boolean(result), expected);
  }
});

test('a production compilation removes the real PortalLab import while the development compilation retains it', async () => {
  for (const development of [false, true]) {
    const result = await build({
      configFile: false, publicDir: false, logLevel: 'error',
      define: { 'import.meta.env.DEV': String(development) },
      build: { write: false, minify: false, rollupOptions: {
        input: portalPath, preserveEntrySignatures: 'strict',
        // Compile the actual component and guard. Other game modules remain
        // external so this targeted check needs no installed DLC image corpus.
        external: (id, importer) => id !== portalPath && id !== helperPath
          && !(importer && path.resolve(path.dirname(importer), id) === helperPath)
      } }
    });
    const imports = [];
    function visit(node) {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'ImportExpression') imports.push(node.source.value);
      for (const value of Object.values(node)) {
        if (Array.isArray(value)) value.forEach(visit);
        else if (value && typeof value === 'object') visit(value);
      }
    }
    for (const chunk of result.output.filter(item => item.type === 'chunk')) {
      assert.ok(chunk.exports.includes('default'));
      visit(parseSync(chunk.fileName, chunk.code).program);
    }
    assert.equal(imports.some(id => id.includes('/admin/PortalLab')), development);
  }
});

test('the actual CG details retain player credits and web sources while gating authoring metadata', () => {
  const start = gallerySource.indexOf('<details className="cg-lightbox__details">');
  const end = gallerySource.indexOf('</details>', start);
  assert.ok(start >= 0 && end > start);
  const block = gallerySource.slice(start, end + '</details>'.length);
  const fixture = `function Render({developerWorkspace, selectedCg, selectedVersion, selectedVersions, locale, favoriteIds}) {
    const TYPE_LABELS = {characterSolo: 'Personnage'}, RARITY_LABELS = {rare: 'Rare'};
    const versionLabel = () => 'Version actuelle', toggleFavorite = () => {};
    return (${block});
  }`;
  const transformed = transformSync('cg-details.jsx', fixture, { jsx: { runtime: 'classic' } });
  assert.equal(transformed.errors?.length || 0, 0);
  const getText = (value, locale) => typeof value === 'string' ? value : value?.[locale] || '';
  const isExternalReference = reference => /^https?:\/\//i.test(reference);
  const Render = new Function('React', 'getText', 'isExternalReference', `${transformed.code}\nreturn Render;`)(React, getText, isExternalReference);
  const props = {
    selectedCg: { id: 'hero', family: 'Canon', type: 'characterSolo', rarity: 'rare', contentRating: 'family', rightsClass: 'fan-art', continuityId: 'private-continuity', canonStatus: 'private-status', ageStatus: 'private-age', consentStatus: 'private-consent', credits: { fr: 'Crédit public', en: 'Public credit' } },
    selectedVersion: { promptSummary: 'private-prompt', promptId: 'private-prompt-id', publishedAt: '2026-12-29', sourceRefs: ['https://example.com/reference', '/internal/source.png'] },
    selectedVersions: [], favoriteIds: new Set()
  };
  for (const locale of ['fr', 'en']) for (const development of [false, true]) for (const search of ['', '?devTools=1']) {
    const developerWorkspace = developerToolsEnabled(development, search);
    const html = renderToStaticMarkup(React.createElement(Render, { ...props, locale, developerWorkspace }));
    for (const retained of ['2026-12-29', 'https://example.com/reference', locale === 'fr' ? 'Crédit public' : 'Public credit']) assert.ok(html.includes(retained));
    for (const hidden of ['private-prompt', 'private-prompt-id', 'private-continuity', 'private-status', 'private-age', 'private-consent', '/internal/source.png']) assert.equal(html.includes(hidden), developerWorkspace);
    assert.ok(html.includes(locale === 'fr' ? 'Fan-art original non officiel' : 'Original unofficial fan art'));
  }
});
