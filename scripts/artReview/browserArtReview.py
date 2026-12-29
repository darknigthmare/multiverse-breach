#!/usr/bin/env python3
"""Exercise the local art gallery with its real catalogues and image files."""

import argparse
import hashlib
import json
import pathlib
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def run(args):
    root = args.root.resolve()
    gallery = root / 'docs/dev/art-review'
    catalogue_bytes = (gallery / 'catalogue.json').read_bytes()
    catalogue = json.loads(catalogue_bytes)
    inventory = json.loads((gallery / 'inventory.json').read_text())
    entries = catalogue['entries']
    generated = [entry for entry in entries if entry['status'] == 'generated']
    blocked = [entry for entry in entries if entry['status'] == 'blocked' or entry.get('generation', {}).get('status') == 'blocked']
    batch_entries = {}
    for entry in entries:
        value = entry.get('batch', entry.get('batchId', 1))
        identity = str(value['id'] if isinstance(value, dict) else value)
        batch_entries.setdefault(identity, []).append(entry)
    attempts_entries = [entry for entry in entries if entry.get('attempts')]
    sprite_entries = [entry['id'] for entry in generated if entry.get('category') == 'sprite' and entry.get('oldLayout')]
    args.output.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(root)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f'http://127.0.0.1:{server.server_port}/docs/dev/art-review/'
    results = []
    try:
        with sync_playwright() as playwright:
            launch = {'headless': True, 'args': ['--no-sandbox']}
            if args.chromium:
                launch['executable_path'] = args.chromium
            browser = playwright.chromium.launch(**launch)
            for width, height in [(1280, 920), (390, 844), (320, 568), (568, 320)]:
                context = browser.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1, reduced_motion='reduce')
                page = context.new_page()
                errors, bad, external, requested = [], [], [], []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.on('response', lambda response: bad.append(response.url) if response.status >= 400 else None)
                page.on('request', lambda request: external.append(request.url) if urlparse(request.url).hostname not in ['127.0.0.1', 'localhost'] else None)
                page.on('request', lambda request: requested.append(request.url))
                page.goto(base, wait_until='networkidle')
                expect(page.locator('.asset-card')).to_have_count(min(12, len(entries)))
                expect(page.locator('#generated-total')).to_have_text(str(len(generated)))
                expect(page.locator('#approved-total')).to_have_text('0')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                pages = max(1, (len(entries) + 11) // 12)
                for page_number in range(2, pages + 1):
                    page.locator('#next-page').click()
                    expect(page.locator('.asset-card')).to_have_count(min(12, len(entries) - (page_number - 1) * 12))
                expect(page.locator('#next-page')).to_be_disabled()
                if pages > 1:
                    page.locator('#previous-page').click()
                    expect(page.locator('#page-number')).to_have_text(f'Page {pages - 1} / {pages}')
                page.locator('#reset').click()
                for identity, rows in batch_entries.items():
                    page.locator('#batch').select_option(identity)
                    expect(page.locator('.asset-card')).to_have_count(min(12, len(rows)))
                    assert page.locator('.asset-card').evaluate_all('(elements) => elements.every(element => element.dataset.batch === document.querySelector("#batch").value)')
                    produced = sum(row['status'] == 'generated' for row in rows)
                    expect(page.locator('#batch-generated')).to_contain_text(f'{produced} / {len(rows)}')
                    declared = next((batch for batch in catalogue.get('batches', []) if str(batch['id']) == identity), None)
                    if declared and declared.get('review'):
                        for selector, key in [('#visual-report-markdown', 'markdown'), ('#visual-report-json', 'json'), ('#visual-report-capture-link', 'capture')]:
                            assert page.locator(selector).get_attribute('href').endswith(declared['review'][key])
                            response = context.request.get(page.locator(selector).get_attribute('href'))
                            assert response.ok, declared['review'][key]
                    expect(page.locator('#generated-total')).to_have_text(str(len(generated)))
                    assert f'batch={identity}' in page.url
                    page.reload(wait_until='networkidle')
                    expect(page.locator('#batch')).to_have_value(identity)
                    expect(page.locator('#batch-generated')).to_contain_text(f'{produced} / {len(rows)}')
                page.locator('#reset').click()
                expect(page.locator('#batch')).to_have_value('')
                page.goto(f'{base}?asset=naruto-sprite', wait_until='networkidle')
                expect(page.locator('#review-dialog')).to_be_visible()
                expect(page.locator('#review-kicker')).to_contain_text('Vague 1')
                expect(page.locator('#old-frame')).to_have_value('0')
                assert 'batch=' not in page.url, 'Historical links must retain their original scope'
                page.keyboard.press('Escape')
                # Decode every candidate and every archived image without fetching remote sources.
                source_rows = []
                for entry in entries:
                    for field in ['old', 'reference'] + (['candidate'] if entry in generated else []):
                        source = entry.get(field)
                        if source and source.get('src'):
                            source_rows.append({'src': source['src'], 'width': source.get('width'), 'height': source.get('height')})
                decoded = page.evaluate('''async (rows) => await Promise.all(rows.map(row => new Promise((resolve, reject) => {
                  const image = new Image(); image.onload = () => resolve({src: row.src, width: image.naturalWidth, height: image.naturalHeight});
                  image.onerror = () => reject(new Error(row.src)); image.src = row.src;
                })))''', source_rows)
                for source, actual in zip(source_rows, decoded):
                    if source.get('width'):
                        assert actual['width'] == source['width'], source['src']
                    if source.get('height'):
                        assert actual['height'] == source['height'], source['src']
                page.evaluate('scrollTo(0,200)')
                page.screenshot(path=str(args.output / f'gallery-{width}.png'))
                page.locator('#universe').select_option('Naruto')
                expect(page.locator('.asset-card')).to_have_count(4)
                page.locator('#search').fill('identité inexistante pour la recherche')
                expect(page.locator('#empty')).to_be_visible()
                page.locator('#reset').click()
                page.locator('.asset-open').first.click()
                expect(page.locator('#close-review')).to_be_focused()
                page.locator('#mode-wipe').click()
                page.locator('#wipe-range').focus()
                page.keyboard.press('End')
                expect(page.locator('#wipe-range')).to_have_value('100')
                assert page.locator('#wipe-value').evaluate('(element) => element.value') == '100 %'
                page.keyboard.press('Escape')
                expect(page.locator('.asset-open').first).to_be_focused()
                assert 'asset=' not in page.url
                # Compare actual historical atlas cells against the new static figures.
                for identity in sprite_entries:
                    profile_batch = '&batch=1' if identity == 'naruto-sprite' else ''
                    page.goto(f'{base}?asset={identity}{profile_batch}', wait_until='networkidle')
                    expect(page.locator('#review-dialog')).to_be_visible()
                    expect(page.locator('#old-frame')).to_have_value('0')
                    expect(page.locator('.atlas-cell')).to_have_count(1)
                    expect(page.locator('.sprite-scale-stage')).to_have_count(2)
                    cell = page.locator('.atlas-cell')
                    if identity == 'naruto-sprite':
                        first = cell.screenshot()
                        page.locator('#old-frame').focus()
                        page.keyboard.press('Home')
                        for _ in range(4):
                            page.keyboard.press('ArrowDown')
                        expect(page.locator('#old-frame')).to_have_value('4')
                        assert cell.locator('img').evaluate('(element) => element.style.top') == '-100%'
                        assert first != cell.screenshot(), 'Idle and run cells must differ'
                    page.locator('button[data-background="white"]').click()
                    assert page.locator('.image-viewport').first.evaluate('(element) => getComputedStyle(element).backgroundColor') == 'rgb(255, 255, 255)'
                    if identity == 'naruto-sprite':
                        page.locator('#mode-wipe').click()
                        page.locator('#wipe-range').evaluate('(element) => {element.value="35";element.dispatchEvent(new Event("input",{bubbles:true}))}')
                        shared = page.url
                        assert 'batch=1' in shared and 'pose=4' in shared and 'bg=white' in shared and 'mode=wipe' in shared and 'wipe=35' in shared
                        page.goto(shared, wait_until='networkidle')
                        expect(page.locator('#old-frame')).to_have_value('4')
                        expect(page.locator('button[data-background="white"]')).to_have_attribute('aria-pressed', 'true')
                        expect(page.locator('#mode-wipe')).to_have_attribute('aria-pressed', 'true')
                        expect(page.locator('#wipe-range')).to_have_value('35')
                        page.locator('#wipe-range').focus()
                        page.keyboard.press('Home')
                        assert 'wipe=0' in page.url
                        page.reload(wait_until='networkidle')
                        expect(page.locator('#wipe-range')).to_have_value('0')
                        page.locator('#mode-side').click()
                    page.locator('#native-size').check()
                    source = next(entry for entry in entries if entry['id'] == identity)
                    assert abs(cell.bounding_box()['width'] - source['old']['width'] / source['oldLayout']['columns']) < .1
                    page.locator('#native-size').uncheck()
                    page.locator('#mode-wipe').click()
                    expect(page.locator('.wipe-old-layer .atlas-cell')).to_have_count(1)
                    page.locator('#mode-side').click()
                    page.locator('#old-full-atlas').check()
                    expect(page.locator('.atlas-cell')).to_have_count(0)
                    expect(page.locator('#old-frame')).to_be_disabled()
                    if identity == 'naruto-sprite':
                        page.locator('#native-size').check()
                        assert 'native=1' in page.url and 'atlas=full' in page.url
                        page.reload(wait_until='networkidle')
                        expect(page.locator('#native-size')).to_be_checked()
                        expect(page.locator('#old-full-atlas')).to_be_checked()
                        expect(page.locator('.atlas-cell')).to_have_count(0)
                        page.locator('#native-size').uncheck()
                    page.locator('#old-full-atlas').uncheck()
                    expect(page.locator('.atlas-cell')).to_have_count(1)
                    page.locator('button[data-background="dark"]').click()
                    assert page.locator('.image-viewport').first.evaluate('(element) => getComputedStyle(element).backgroundColor') == 'rgb(17, 19, 16)'
                    page.locator('#review-dialog').evaluate('(element) => element.scrollTop=0')
                    if identity == 'naruto-sprite':
                        page.screenshot(path=str(args.output / f'sprite-comparison-{width}.png'))
                    page.keyboard.press('Escape')
                    assert 'asset=' not in page.url
                # Inspect the transparent architectural and botanical assets against white.
                for identity in ['nexus-decor', 'resident-evil-prop']:
                    page.goto(f'{base}?asset={identity}', wait_until='networkidle')
                    page.locator('button[data-background="white"]').click()
                    page.locator('.side-pair .image-pane').last.screenshot(path=str(args.output / f'{identity}-white-{width}.png'))
                    page.keyboard.press('Escape')
                for entry in attempts_entries:
                    saved_attempts = [attempt for attempt in entry['attempts'] if attempt.get('src')]
                    before = len(requested)
                    page.goto(f"{base}?asset={entry['id']}", wait_until='networkidle')
                    for attempt in saved_attempts:
                        if attempt['src'] != entry.get('candidate', {}).get('src'):
                            assert not any(url.endswith(attempt['src']) for url in requested[before:]), 'Archived attempts must not load automatically'
                    page.locator('.review-details summary').click()
                    if saved_attempts:
                        expect(page.locator('#attempts-section')).to_be_visible()
                    expect(page.locator('[data-attempt]')).to_have_count(len(saved_attempts))
                    for index, attempt in enumerate(saved_attempts):
                        saved = page.locator(f'[data-attempt="{index}"]')
                        target = saved.get_attribute('href')
                        assert target.startswith(base) and target.endswith(attempt['src'])
                        assert saved.get_attribute('target') == '_blank' and 'noopener' in saved.get_attribute('rel')
                        response = context.request.get(target)
                        assert response.ok, attempt['src']
                        assert hashlib.sha256(response.body()).hexdigest() == attempt['sha256']
                    if entry.get('attemptLog'):
                        log = page.locator('#attempt-log a')
                        expect(log).to_be_visible()
                        response = context.request.get(log.get_attribute('href'))
                        assert response.ok
                    page.keyboard.press('Escape')
                if blocked:
                    page.goto(base, wait_until='networkidle')
                    page.locator('#status').select_option('blocked')
                    expect(page.locator('.asset-card')).to_have_count(min(12, len(blocked)))
                    page.locator('.asset-open').first.click()
                    expect(page.locator('#generation-blocked')).to_be_visible()
                    expect(page.locator('#mode-wipe')).to_be_disabled()
                    assert blocked[0]['generation']['reason'] in page.locator('#generation-blocked').inner_text()
                    page.keyboard.press('Escape')
                    page.reload(wait_until='networkidle')
                    expect(page.locator('#status')).to_have_value('blocked')
                    expect(page.locator('#review-dialog')).not_to_be_visible()
                    for entry in blocked[1:]:
                        page.goto(f"{base}?status=blocked&asset={entry['id']}", wait_until='networkidle')
                        expect(page.locator('#generation-blocked')).to_be_visible()
                        expect(page.locator('#mode-wipe')).to_be_disabled()
                        assert entry['generation']['reason'] in page.locator('#generation-blocked').inner_text()
                        page.keyboard.press('Escape')
                        assert 'asset=' not in page.url
                page.locator('#reset').click()
                page.locator('#backlog-panel summary').click()
                expect(page.locator('#backlog-body tr')).to_have_count(25)
                assert '525' in page.locator('#backlog-results').inner_text()
                page.locator('#backlog-search').fill('Naruto')
                expect(page.locator('#backlog-body tr')).to_have_count(3)
                page.locator('#backlog-body button').click()
                expect(page.locator('#universe')).to_have_value('Naruto')
                page.locator('#inventory-panel summary').click()
                expect(page.locator('#inventory-body tr')).to_have_count(25, timeout=30000)
                assert str(inventory['counts']['manifests']) in page.locator('#inventory-results').inner_text()
                first_link = page.locator('#inventory-body a').first
                assert first_link.get_attribute('target') == '_blank'
                assert 'noopener' in first_link.get_attribute('rel')
                assert first_link.get_attribute('href').startswith('https://github.com/')
                page.locator('#inventory-universe').select_option('Naruto')
                assert 1 <= page.locator('#inventory-body tr').count() <= 25
                assert all('Naruto' in text for text in page.locator('#inventory-body tr td:nth-child(2)').all_inner_texts())
                page.locator('#inventory-category').select_option('sprite')
                assert all('Sprite' in text for text in page.locator('#inventory-body tr td:nth-child(2)').all_inner_texts())
                page.locator('#inventory-search').fill('fichier-inexistant-zzzz')
                expect(page.locator('#inventory-body tr')).to_have_count(0)
                page.locator('#inventory-search').fill('')
                page.locator('#inventory-universe').select_option('')
                page.locator('#inventory-category').select_option('')
                page.locator('#inventory-next').click()
                expect(page.locator('#inventory-page')).to_have_text(f"Page 2 / {((len(inventory['entries'])+24)//25)}")
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert not errors, errors
                assert not bad, bad
                assert not external, external
                results.append({'width': width, 'height': height, 'decodedImages': len(decoded), 'generated': len(generated), 'blocked': len(blocked), 'batches': {identity: len(rows) for identity, rows in batch_entries.items()}, 'archivedAttempts': sum(sum(bool(attempt.get('src')) for attempt in entry['attempts']) for entry in attempts_entries), 'spriteComparisons': len(sprite_entries), 'comparisonProfileURL': 'passed', 'pageErrors': errors, 'httpErrors': bad, 'remoteRequests': external, 'result': 'passed'})
                print(json.dumps(results[-1]), flush=True)
                context.close()
            # Recover from unavailable local images and an unavailable catalogue.
            page = browser.new_page(viewport={'width': 390, 'height': 844})
            unavailable = generated[0]['candidate']['src']
            image_pattern = f'**/{unavailable}'
            page.route(image_pattern, lambda route: route.abort())
            page.goto(base, wait_until='networkidle')
            expect(page.locator('.asset-card').first.locator('.placeholder')).to_be_visible()
            page.unroute(image_pattern)
            page.route('**/catalogue.json', lambda route: route.fulfill(status=503, body='Catalogue temporarily unavailable'))
            page.goto(base, wait_until='networkidle')
            expect(page.locator('#load-error')).to_be_visible()
            page.unroute('**/catalogue.json')
            page.locator('#reload').click()
            expect(page.locator('.asset-card')).to_have_count(min(12, len(entries)))
            expect(page.locator('#load-error')).not_to_be_visible()
            results.append({'recovery': 'unavailable-image-and-catalogue', 'result': 'passed'})
            browser.close()
        (args.output / 'report.json').write_text(json.dumps({'scope': 'Development gallery browser verification, no artistic fidelity approval', 'catalogue': {'sha256': hashlib.sha256(catalogue_bytes).hexdigest(), 'entries': len(entries), 'generated': len(generated), 'blocked': len(blocked), 'batches': {identity: len(rows) for identity, rows in batch_entries.items()}}, 'results': results}, ensure_ascii=False, indent=2) + '\n')
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=pathlib.Path, default=pathlib.Path(__file__).resolve().parents[2])
    parser.add_argument('--output', type=pathlib.Path, default=pathlib.Path('/tmp/art-review-check'))
    parser.add_argument('--chromium', help='Optional installed Chromium executable')
    run(parser.parse_args())
