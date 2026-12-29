#!/usr/bin/env python3
"""Exercise the large-batch review against its actual local images."""

import argparse
import hashlib
import json
import math
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def run(args):
    root = args.root.resolve()
    gallery = root / 'docs/dev/art-review'
    snapshot = (gallery / 'bulk-production.json').read_bytes()
    data = json.loads(snapshot)
    all_entries = data['entries']
    entries = [row for row in all_entries if row['batch'] == data['defaultBatch']]
    generated = [row for row in entries if row['generation']['status'] == 'generated']
    blocked = [row for row in entries if row['generation']['status'] == 'blocked']
    for batch in data['batches']:
        value = batch['totals']
        assert value['toolCalls'] == value['rawOutputs'] + value['blockedEvents'], batch['id']
        assert value['generated'] + value['blocked'] + value['notStarted'] == value['planned'], batch['id']
    args.output.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(gallery)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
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
                errors, bad, external = [], [], []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.on('response', lambda response: bad.append(response.url) if response.status >= 400 else None)
                page.on('request', lambda request: external.append(request.url) if urlparse(request.url).hostname not in ['127.0.0.1', 'localhost'] else None)
                page.goto(base + 'bulk-review.html', wait_until='networkidle')
                expect(page.locator('#batch')).to_have_value(data['defaultBatch'])
                expect(page.locator('.card')).to_have_count(min(12, len(entries)))
                current = next(batch for batch in data['batches'] if batch['id'] == data['defaultBatch'])
                for key, expected in [('generated', len(generated)), ('approved', 0), ('integrated', 0), ('blocked', len(blocked)), ('visualFailures', current['totals']['visualFailures'])]:
                    expect(page.locator(f'[data-metric="{key}"] strong')).to_have_text(str(expected))
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, 'page overflow')
                for resource in [*[batch[key] for batch in data['batches'] for key in ['report', 'bible']], 'bulk-backlog.json', 'index.html', 'workshop.html']:
                    assert context.request.get(base + resource).ok, resource
                page.screenshot(path=str(args.output / f'bulk-{width}.png'), full_page=False)
                # The complete actor backlog is loaded only when its panel opens.
                page.locator('#roster-panel > summary').click()
                expect(page.locator('#roster-rows tr')).to_have_count(25)
                expect(page.locator('#roster-results')).to_contain_text(f"{data['actorBacklog']['totals']['missingResolvedRaster']} acteurs")
                page.locator('#roster-next').click()
                expect(page.locator('#roster-page')).to_have_text(f"Page 2 / {(data['actorBacklog']['totals']['missingResolvedRaster'] + 24) // 25}")
                for issue, key in [('quarantined', 'quarantinedRaster'), ('selected', 'selectedThisBatch')]:
                    page.locator('#roster-issue').select_option(issue)
                    expect(page.locator('#roster-rows tr')).to_have_count(min(25, data['actorBacklog']['totals'][key]))
                    expect(page.locator('#roster-results')).to_contain_text(f"{data['actorBacklog']['totals'][key]} acteurs")
                page.locator('#roster-search').fill('identité certainement inexistante 987654')
                expect(page.locator('#roster-rows tr')).to_have_count(0)
                page.locator('#roster-search').fill('')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, 'roster overflow')
                page.locator('#roster-panel > summary').click()
                # Setbacks remain traceable across waves, including a refused correction.
                retry = json.loads((gallery / data['retryAudit']['src']).read_text())
                page.locator('#batch').select_option('')
                page.locator('#retry-panel > summary').click()
                for category in ['quality-failed', 'provider-refused', 'technical-rendering-issue', 'all']:
                    page.locator('#retry-category').select_option(category)
                    expected = [row for row in retry['entries'] if category == 'all' or row['category'] == category]
                    expect(page.locator('#retry-rows tr')).to_have_count(min(25, len(expected)))
                    expect(page.locator('#retry-summary')).to_contain_text(f'{len(expected)} dossiers')
                    if category == 'provider-refused' and expected:
                        expect(page.locator('#retry-rows tr').first.locator('td').first.locator('small')).to_have_text(expected[0]['reason'])
                    linked = [item for row in expected for item in row['retries']]
                    if not linked:
                        expect(page.locator('#retry-summary')).to_contain_text('Aucune nouvelle proposition liée à ces dossiers.')
                    if len(expected) > 25:
                        page.locator('#retry-next').click()
                        expect(page.locator('#retry-page')).to_have_text(f'Page 2 / {(len(expected) + 24) // 25}')
                        page.locator('#retry-previous').click()
                assert context.request.get(page.locator('#retry-download').get_attribute('href')).ok
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, 'retry table overflow')
                page.locator('#retry-panel > summary').click()
                page.locator('#batch').select_option(data['defaultBatch'])
                # Each wave restores its own counts, reports, cards and URL state.
                for batch in data['batches']:
                    page.locator('#batch').select_option(batch['id'])
                    expect(page.locator('[data-metric="generated"] strong')).to_have_text(str(batch['totals']['generated']))
                    expect(page.locator('.card')).to_have_count(min(12, batch['totals']['planned']))
                    assert page.locator('.card').evaluate_all('(rows) => rows.every(row => row.dataset.batch === document.querySelector("#batch").value)')
                    page.reload(wait_until='networkidle')
                    expect(page.locator('#batch')).to_have_value(batch['id'])
                    assert page.locator('#batch-report').get_attribute('href').endswith(batch['report'])
                    assert page.locator('#batch-bible').get_attribute('href').endswith(batch['bible'])
                page.locator('#batch').select_option('')
                expect(page.locator('[data-metric="generated"] strong')).to_have_text(str(data['totals']['generated']))
                expect(page.locator('.lane')).to_have_count(3)
                page.reload(wait_until='networkidle')
                expect(page.locator('#batch')).to_have_value('')
                assert 'batch=all' in page.url
                page.locator('#reset').click()
                expect(page.locator('#batch')).to_have_value(data['defaultBatch'])
                for lane in current['lanes']:
                    rows = [row for row in entries if row['lane'] == lane['id']]
                    page.locator('#lane').select_option(lane['id'])
                    expect(page.locator('.card')).to_have_count(min(12, len(rows)))
                    assert page.locator('.card').evaluate_all('(rows) => rows.every(row => row.dataset.lane === document.querySelector("#lane").value)')
                    assert f'lane={lane["id"]}' in page.url
                    page.reload(wait_until='networkidle')
                    expect(page.locator('#lane')).to_have_value(lane['id'])
                page.locator('#reset').click()
                pages = max(1, (len(entries) + 11) // 12)
                for number in range(2, pages + 1):
                    page.locator('#next').click()
                    expect(page.locator('.card')).to_have_count(min(12, len(entries) - (number - 1) * 12))
                expect(page.locator('#next')).to_be_disabled()
                if pages > 1:
                    page.reload(wait_until='networkidle')
                    expect(page.locator('#page-number')).to_have_text(f'Page {pages} / {pages}')
                page.locator('#reset').click()
                page.locator('#search').fill('identité certainement inexistante 987654')
                expect(page.locator('#empty')).to_be_visible()
                page.locator('#reset').click()
                first_universe = entries[0]['universe']
                page.locator('#universe').select_option(first_universe)
                expect(page.locator('.card')).to_have_count(min(12, sum(row['universe'] == first_universe for row in entries)))
                page.locator('#reset').click()
                for status in ['generated', 'blocked', 'not-started', 'comparison', 'approved']:
                    page.locator('#status').select_option(status)
                    rows = [row for row in entries if (bool(row.get('old')) if status == 'comparison' else row.get('canonicalFidelityApproved') is True if status == 'approved' else row['generation']['status'] == status)]
                    expect(page.locator('.card')).to_have_count(min(12, len(rows)))
                page.locator('#reset').click()
                # Closing a card returns keyboard focus to its opener.
                page.locator('.card-open').first.click()
                expect(page.locator('#close')).to_be_focused()
                page.keyboard.press('Escape')
                expect(page.locator('.card-open').first).to_be_focused()
                page.wait_for_function('!new URL(location.href).searchParams.has("item")')

                chosen = []
                for predicate in [
                    lambda row: row['category'] == 'sprite' and row.get('old') and row.get('candidate'),
                    lambda row: row['category'] == 'sprite' and row.get('old'),
                    lambda row: row['category'] == 'sprite' and not row.get('old') and row.get('candidate'),
                    lambda row: row['category'] != 'sprite' and row.get('candidate'),
                    lambda row: row['generation']['status'] == 'blocked',
                ]:
                    for batch in data['batches']:
                        row = next((row for row in all_entries if row['batch'] == batch['id'] and predicate(row)), None)
                        if row and row not in chosen:
                            chosen.append(row)
                for index, row in enumerate(chosen):
                    page.goto(base + 'bulk-review.html?item=' + row['id'], wait_until='networkidle')
                    expect(page.locator('#review')).to_be_visible()
                    expect(page.locator('#review-title')).to_have_text(row['title'])
                    expect(page.locator('#batch')).to_have_value(row['batch'])
                    expected_canvases = int(bool(row.get('old'))) + int(bool(row.get('candidate')))
                    expect(page.locator('#comparison canvas')).to_have_count(expected_canvases)
                    assert not page.locator('#review').evaluate('(element) => element.scrollWidth > element.clientWidth'), (width, row['id'], 'dialog overflow')
                    for background in ['white', 'dark', 'checker']:
                        page.locator(f'button[data-background="{background}"]').click()
                        expect(page.locator('#comparison')).to_have_attribute('data-background', background)
                    if row['category'] == 'sprite':
                        expect(page.locator('.scale-preview')).to_have_count(expected_canvases)
                        # Every game-scale canvas contains visible pixels, with an actual 72px silhouette.
                        for canvas in page.locator('.scale-preview canvas').all():
                            pixels = canvas.evaluate('''element => { const {data} = element.getContext('2d').getImageData(0,0,element.width,element.height); let min=element.height,max=-1; for(let y=0;y<element.height;y++)for(let x=0;x<element.width;x++)if(data[(y*element.width+x)*4+3]>16){min=Math.min(min,y);max=Math.max(max,y)}return {min,max,height:max-min+1} }''')
                            assert 70 <= pixels['height'] <= 74, (row['id'], pixels)
                    layout = (row.get('old') or {}).get('layout', {})
                    frame_count = layout.get('frames', layout.get('columns', 1) * layout.get('rows', 1))
                    if frame_count > 1:
                        page.locator('#frame').select_option(str(frame_count - 1))
                        expect(page.locator('#comparison canvas')).to_have_count(expected_canvases)
                        assert page.locator('#comparison canvas').first.evaluate('(element) => element.width') == math.floor(row['old']['width'] / layout.get('columns', 1) + 0.5)
                        page.locator('#full-atlas').check()
                        page.wait_for_function('(width) => document.querySelector("#comparison canvas")?.width === width', arg=row['old']['width'])
                        page.locator('#full-atlas').uncheck()
                    assert page.locator('#prompt').text_content() == row['generation']['prompt'], row['id']
                    for link in page.locator('#downloads a').all():
                        assert context.request.get(link.get_attribute('href')).ok
                    if index < 3:
                        page.screenshot(path=str(args.output / f'comparison-{index}-{width}.png'))
                    page.keyboard.press('Escape')
                # Corrections keep their old image and refusals without becoming extra targets.
                corrections = [row for row in all_entries if row.get('generationEvents') and row['generation'].get('attempts', 0) > 1]
                for row in corrections:
                    page.goto(base + 'bulk-review.html?item=' + row['id'], wait_until='networkidle')
                    expect(page.locator('#review')).to_be_visible()
                    expect(page.locator('#attempts img')).to_have_count(len(row.get('attempts', [])))
                    for index, attempt in enumerate(row.get('attempts', [])):
                        assert page.locator('#attempts img').nth(index).get_attribute('src').endswith(attempt['src'])
                        assert context.request.get(page.locator('#attempts a').nth(index).get_attribute('href')).ok
                    log = page.locator('#generation').text_content()
                    for event in row['generationEvents']:
                        record = event.get('generation') or event
                        if record.get('status') == 'blocked':
                            assert record.get('requestId') in log, row['id']
                    page.keyboard.press('Escape')
                # Decode the actual candidates and reference images without consulting remote sites.
                retries = [row for row in entries if row.get('retryOf')]
                page.goto(base + 'bulk-review.html?status=retry', wait_until='networkidle')
                expect(page.locator('.card')).to_have_count(min(12, len(retries)))
                for row in retries:
                    page.goto(base + 'bulk-review.html?item=' + row['id'], wait_until='networkidle')
                    expect(page.locator('#review')).to_be_visible()
                    old_id = row['retryOf']['entryId']
                    link = page.locator('#retry-links a').first
                    assert link.get_attribute('href').endswith(old_id)
                    link.click()
                    expect(page.locator('#review')).to_be_visible()
                    old = next(item for item in all_entries if item['id'] == old_id)
                    expect(page.locator('#batch')).to_have_value(old['batch'])
                    expect(page.locator('#review-title')).to_have_text(old['title'])
                    assert page.locator('#retry-links a').first.get_attribute('href').endswith(row['id'])
                    page.keyboard.press('Escape')
                assets = {}
                for row in all_entries:
                    for asset in [row.get('old'), row.get('candidate'), *row.get('references', []), *row.get('attempts', [])]:
                        if asset and asset.get('src') and asset.get('width'):
                            assets[asset['src']] = {key: asset[key] for key in ['src', 'width', 'height']}
                decoded = page.evaluate('''async rows => await Promise.all(rows.map(row => new Promise((resolve,reject) => {const image=new Image();image.onload=()=>resolve({src:row.src,width:image.naturalWidth,height:image.naturalHeight});image.onerror=()=>reject(Error(row.src));image.src=row.src})))''', list(assets.values()))
                for actual in decoded:
                    assert actual == assets[actual['src']], actual
                assert not errors, errors
                assert not bad, bad
                assert not external, external
                results.append({'viewport': [width, height], 'decodedImages': len(decoded), 'comparisons': len(chosen), 'correctionHistories': len(corrections), 'linkedQualityRetries': len(retries), 'retryCategoriesChecked': 4, 'javascriptErrors': errors, 'httpErrors': bad, 'externalRequests': external, 'passed': True})
                context.close()
            browser.close()
        assert (gallery / 'bulk-production.json').read_bytes() == snapshot, 'Manifest mutated during browser verification'
        report = {'manifestSha256': hashlib.sha256(snapshot).hexdigest(), 'totals': data['totals'], 'sourceUnchanged': True, 'viewports': results, 'complete': True}
        (args.output / 'bulk-browser.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
        print(json.dumps(report, ensure_ascii=False))
    finally:
        server.shutdown()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--chromium')
    run(parser.parse_args())
