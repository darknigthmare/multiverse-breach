#!/usr/bin/env python3
"""Exercise the standalone Canvas assembly lab through real keyboard and touch events."""

import argparse
import hashlib
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import time
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def snapshot(page):
    return page.evaluate('() => window.artWorkshop.getState()')


def wait_ready(page):
    page.wait_for_function('() => window.artWorkshop?.getState().running === true')


def native_traversal(page, identity):
    page.locator(f'[data-scene="{identity}"]').click()
    page.locator('#scene-canvas').focus()
    expect(page.locator('#scene-canvas')).to_have_attribute('data-current-scene', identity)
    page.keyboard.down('ArrowRight')
    held = False
    hold_until = 0
    release_until = 0
    frames_seen = set()
    visual_kinds = set()
    visual_sources = set()
    started = time.monotonic()
    while time.monotonic() - started < 45:
        state = snapshot(page)
        if state['complete']:
            break
        assert not state['paused'], state
        assert state['respawns'] == 0, f'Native input route fell in {identity}: {state}'
        assert 0 <= state['cameraX'] <= max(0, state['width'] - state['viewWidth']) + 0.001
        p = state['player']
        visual = state.get('actorVisual') or {}
        if visual.get('imagePresent') and p['grounded'] and abs(p['vx']) > 16:
            frames_seen.add(visual.get('frameIndex'))
            visual_kinds.add(visual.get('classification'))
            visual_sources.add(visual.get('src'))
        tick = state['tick']
        if held and tick >= hold_until:
            page.keyboard.up('Space')
            held = False
            release_until = tick + 3
        elif not held and tick >= release_until and (p['grounded'] or state['coyoteRemaining'] > 0):
            # The body can still overlap the previous floor after its centre
            # crossed the edge. Respect the same measured coyote window as a
            # real player instead of missing a native press under CDP latency.
            floor = next((solid for solid in state['solids'] if solid['role'] == 'floor' and solid['x'] <= p['x'] <= solid['x'] + solid['width'] + p['width'] / 2 + 25), None)
            step = next((solid for solid in state['solids'] if solid['role'] == 'platform' and 0 < solid['x'] - p['x'] < 76 and p['y'] - 110 <= solid['y'] < p['y']), None)
            gap = floor and floor['x'] + floor['width'] < state['width'] and floor['x'] + floor['width'] - p['x'] < 30
            if step or gap:
                page.keyboard.down('Space')
                held = True
                hold_until = tick + 38
        page.wait_for_timeout(10)
    page.keyboard.up('ArrowRight')
    page.keyboard.up('Space')
    state = snapshot(page)
    assert state['complete'], f'Exit not reached through keyboard input: {identity}: {state}'
    assert len(state['visited']) == 3
    assert state['respawns'] == 0
    expect(page.locator('#pause-title')).to_have_text('Assemblage parcouru.')
    return {'scene': identity, 'points': len(state['visited']), 'completed': True,
            'respawns': state['respawns'], 'simulationTicks': state['tick'],
            'secondsObserved': round(time.monotonic() - started, 2), 'input': 'native-keyboard',
            'actorFramesObserved': sorted(frame for frame in frames_seen if frame is not None),
            'actorVisualKinds': sorted(kind for kind in visual_kinds if kind is not None),
            'actorSourcesObserved': sorted(src for src in visual_sources if src is not None)}


def input_lifecycle(page, context):
    page.locator('[data-scene="portal"]').click()
    page.locator('#scene-canvas').focus()
    start = snapshot(page)['player']['x']
    page.keyboard.down('ArrowRight')
    page.wait_for_timeout(180)
    page.keyboard.down('d')
    page.keyboard.up('ArrowRight')
    intermediate = snapshot(page)['player']['x']
    page.wait_for_timeout(180)
    assert snapshot(page)['player']['x'] > intermediate + 12
    assert snapshot(page)['player']['x'] > start + 35
    page.keyboard.up('d')
    page.wait_for_timeout(120)
    page.keyboard.down('Space')
    page.wait_for_timeout(130)
    assert snapshot(page)['player']['y'] < 370
    page.keyboard.down('ArrowRight')
    page.locator('#pause-button').click()
    before = snapshot(page)
    assert before['paused'] and before['controls'] == {}
    page.wait_for_timeout(220)
    frozen = snapshot(page)
    assert frozen['tick'] == before['tick'] and frozen['player'] == before['player']
    page.locator('#resume-button').click()
    page.keyboard.down('ArrowRight')  # The same physical key is still held; this is a repeat.
    page.wait_for_timeout(150)
    assert snapshot(page)['controls'] == {}
    assert snapshot(page)['player']['x'] == before['player']['x']
    page.keyboard.up('ArrowRight')
    page.keyboard.up('Space')
    page.keyboard.down('ArrowRight')
    page.wait_for_timeout(150)
    assert snapshot(page)['player']['x'] > before['player']['x'] + 10
    page.evaluate('window.dispatchEvent(new Event("blur"))')
    assert snapshot(page)['paused'] and snapshot(page)['controls'] == {}
    page.keyboard.up('ArrowRight')
    page.keyboard.press('p')
    assert not snapshot(page)['paused']
    page.locator('#reset-button').click()

    # Native keyboard activation of a held button retains each activation source.
    right = page.locator('[data-action="right"]')
    right.focus()
    page.keyboard.down('Enter')
    page.keyboard.down('Space')
    assert snapshot(page)['controls'].get('right')
    page.keyboard.up('Enter')
    assert snapshot(page)['controls'].get('right')
    page.keyboard.up('Space')
    assert not snapshot(page)['controls'].get('right')

    # Real Chromium touch dispatch creates two independently owned PointerEvents.
    page.locator('#reset-button').click()
    right.scroll_into_view_if_needed()
    jump = page.locator('[data-action="jump"]')
    a, b = right.bounding_box(), jump.bounding_box()
    points = [dict(x=a['x'] + a['width'] / 2, y=a['y'] + a['height'] / 2, id=1),
              dict(x=b['x'] + b['width'] / 2, y=b['y'] + b['height'] / 2, id=2)]
    session = context.new_cdp_session(page)
    session.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': points[:1]})
    session.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': points})
    page.wait_for_timeout(70)
    assert snapshot(page)['controls'].get('right') and snapshot(page)['controls'].get('jump')
    session.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': points[:1]})
    page.wait_for_timeout(40)
    assert not snapshot(page)['controls'].get('right') and snapshot(page)['controls'].get('jump'), snapshot(page)
    session.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    assert snapshot(page)['controls'] == {}
    session.detach()
    page.locator('#reset-button').click()
    return {'keyboardAliases': 'passed', 'buttonActivationSources': 'passed',
            'twoNativeTouchContacts': 'passed', 'pauseResumeHeldRepeat': 'passed',
            'blurLifecycle': 'passed'}


def run(args):
    root = args.root.resolve()
    manifest = json.loads((root / 'docs/dev/art-review/workshop-assets.json').read_text())
    portal = next(family for family in manifest['families'] if family['id'] == 'portal')
    portal_walk_ready = (portal.get('animation') or {}).get('runtimePreviewAllowed') is True
    args.output.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(root)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f'http://127.0.0.1:{server.server_port}/docs/dev/art-review/workshop.html'
    gallery_url = f'http://127.0.0.1:{server.server_port}/docs/dev/art-review/index.html'
    results = []
    files = ['workshop.html', 'workshop.js', 'workshop.css', 'workshop-assets.json', 'workshopPalette.js', 'palette-presets.json', 'runtime/sceneRuntime.js', 'runtime/sceneRenderer.js', 'index.html', 'gallery.js', 'gallery.css']
    def source_hashes():
        return {name: hashlib.sha256((root / 'docs/dev/art-review' / name).read_bytes()).hexdigest() for name in files}
    initial_hashes = source_hashes()
    def write_report(complete=False, error=None):
        current_hashes = source_hashes()
        report = {'scope': 'Standalone development courses, actual native keyboard/touch traversal; no production game or canonical fidelity approval',
                  'smokeOnly': args.smoke, 'complete': complete, 'sourceSha256': initial_hashes,
                  'sourceFilesUnchangedDuringSuite': current_hashes == initial_hashes, 'results': results}
        if error is not None:
            report['failure'] = error
        (args.output / 'report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    try:
        with sync_playwright() as playwright:
            launch = {'headless': True, 'args': ['--no-sandbox', '--disable-dev-shm-usage']}
            if args.chromium:
                launch['executable_path'] = args.chromium
            browser = playwright.chromium.launch(**launch)
            viewports = [(1280, 920)] if args.smoke else [(1280, 920), (390, 844), (320, 568), (568, 320)]
            for width, height in viewports:
                context = browser.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1, reduced_motion='reduce', has_touch=True)
                page = context.new_page()
                errors, bad, external = [], [], []
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.on('response', lambda response: bad.append(response.url) if response.status >= 400 else None)
                page.on('request', lambda request: external.append(request.url) if urlparse(request.url).hostname not in ['127.0.0.1', 'localhost'] else None)
                page.goto(gallery_url, wait_until='networkidle')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                entry_link = page.locator('a[href="./workshop.html"]')
                expect(entry_link).to_be_visible()
                entry_link.click()
                wait_ready(page)
                expect(page.locator('meta[name=robots]')).to_have_attribute('content', 'noindex,nofollow')
                page.locator('.back-link').click()
                expect(page.locator('#collection')).to_be_visible()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                page.locator('a[href="./workshop.html"]').click()
                wait_ready(page)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                expect(page.locator('[data-scene]')).to_have_count(4)
                assert page.locator('#scene-canvas').bounding_box()['height'] >= 250
                assert not page.locator('#load-error').is_visible()
                page.locator('#fullscreen-button').click()
                page.wait_for_function('() => Boolean(document.fullscreenElement) || document.body.classList.contains("focused-mode")')
                page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
                assert page.locator('#stage').bounding_box()['height'] >= height * 0.6
                page.screenshot(path=str(args.output / f'fullscreen-{width}.png'))
                page.locator('#fullscreen-button').click()
                page.wait_for_function('() => !document.fullscreenElement && !document.body.classList.contains("focused-mode")')
                lifecycle = input_lifecycle(page, context)
                scene_results = []
                identities = ['portal'] if args.smoke else ['final-fantasy-vii', 'crash-bandicoot', 'spyro', 'portal']
                for identity in identities:
                    result = native_traversal(page, identity)
                    if identity == 'portal' and not portal_walk_ready:
                        assert result['actorVisualKinds'] == ['single-pose-study']
                        assert result['actorFramesObserved'] == [0]
                        assert result['actorSourcesObserved'] == [portal['existing']['singlePose']['src']]
                    scene_results.append(result)
                    print(json.dumps({'viewport': [width, height], **result}), flush=True)
                    page.locator('#stage').screenshot(path=str(args.output / f'{identity}-{width}-complete.png'))
                    page.locator('#resume-button').click()
                    page.locator('#collision-option').check()
                    page.locator('#stage').screenshot(path=str(args.output / f'{identity}-{width}-geometry.png'))
                    page.locator('#collision-option').uncheck()
                page.locator('[data-scene="portal"]').click()
                page.locator('#palette-panel summary').click()
                expect(page.locator('#palette-editor')).not_to_be_empty()
                page.wait_for_function('() => document.querySelector("#palette-editor [data-palette-state=ready]")')
                page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
                assert snapshot(page)['paused']
                page.locator('[data-palette-asset]').select_option('portal-chell')
                page.wait_for_function('() => document.querySelector("[data-palette-selected=portal-chell][data-palette-state=ready]")')
                page.locator('[data-palette-preset]').select_option('nexus-blue')
                page.wait_for_function('() => document.querySelector("[data-palette-variant=nexus-blue]")')
                page.locator('#palette-panel').screenshot(path=str(args.output / f'palettes-{width}.png'))
                page.locator('#palette-panel summary').click()
                page.locator('#resume-button').click()
                page.keyboard.down('ArrowRight')
                page.wait_for_timeout(240)
                tinted = snapshot(page)
                assert tinted['palette']['pieces']['portal-chell']['presetId'] == 'nexus-blue'
                assert tinted['actorVisual']['paletteApplied']
                if 'reviewed-walk-preview' in scene_results[-1]['actorVisualKinds']:
                    assert scene_results[-1]['actorFramesObserved'] == [0, 1, 2, 3]
                    assert tinted['actorVisual']['classification'] == ('single-pose-study' if tinted['paletteRequiresStatic'] else 'reviewed-walk-preview')
                page.keyboard.up('ArrowRight')
                page.locator('#stage').screenshot(path=str(args.output / f'workshop-{width}.png'))
                assert not errors, errors
                assert not bad, bad
                assert not external, external
                results.append({'width': width, 'height': height, 'lifecycle': lifecycle,
                                'traversals': scene_results, 'galleryNavigation': 'passed', 'fullscreenLayout': 'passed', 'palettePause': 'passed', 'paletteOnActor': 'passed',
                                'walkPaletteCombined': 'not-enabled-unreviewed-cycle' if not portal_walk_ready else 'static-pose-fallback-unreviewed-atlas-mask' if tinted['paletteRequiresStatic'] else 'passed',
                                'chellWalkingVisual': 'reviewed-animation' if portal_walk_ready else 'verified-static-pose-fallback',
                                'pageErrors': errors, 'httpErrors': bad, 'remoteRequests': external, 'result': 'passed'})
                write_report()
                context.close()
            browser.close()
        assert source_hashes() == initial_hashes, 'Sources changed while the suite was running'
        write_report(complete=True)
    except Exception as error:
        write_report(error=str(error))
        raise
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--chromium')
    parser.add_argument('--smoke', action='store_true', help='Only one viewport and Portal traversal during development.')
    run(parser.parse_args())
