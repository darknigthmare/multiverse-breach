"""Play the local kart fixture with keyboard input and fixed-step fast-forward.

No forced checkpoints, synthetic finishes, cloud profiles or saved records.
"""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def check_trial(page, base, out):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', lambda route: route.continue_() if urlparse(route.request.url).hostname
               in ('localhost', '127.0.0.1') else route.abort())
    page.set_default_timeout(60000)
    page.goto(base + '/scripts/fixtures/race-lifecycle.html?lang=fr', wait_until='domcontentloaded')
    page.get_by_role('radio', name='Contre-la-montre', exact=True).check()
    page.locator('[data-pilot-id="arca_mirelle"]').click()
    page.get_by_role('combobox', name='Univers des circuits').select_option('Nexus de Convergence')
    page.locator('.race-track-option[data-track-id^="kart-"]').first.click()
    collection = page.evaluate('window.__raceLifecycle.collection')
    launch = page.get_by_role('button', name='VALIDER LA GRILLE', exact=True)
    garage = page.get_by_role('button', name='GARAGE / COMMANDES', exact=True)
    results = page.locator('.race-result-banner > .kart-trial-times')
    launch.click()
    page.wait_for_function('window.__raceLifecycle?.engine?.renderer3D?.getTelemetry().frames > 2')
    page.evaluate('() => {window.audit = window.__raceLifecycle; window.e = audit.engine;}')
    page.wait_for_function('e.renderer3D.getTelemetry().drivers[0]?.status === "ready"')
    assert page.evaluate('!e.opponents.length && !e.track.itemBoxes.length && e.trial.best === null')
    page.locator('canvas.race-mode-canvas').focus()
    page.keyboard.down('ArrowLeft')
    page.wait_for_function('e.keys.left')
    page.evaluate('() => { for (let i = 0; i < 300 && !e.player.routeTotals.boost; i++) e.update(1/60); }')
    assert page.evaluate('e.player.routeTotals.boost') == 1
    page.keyboard.up('ArrowLeft')
    page.wait_for_function('!e.keys.left')
    page.evaluate('() => { for (let i = 0; i < 1200 && !e.player.lap; i++) e.update(1/60); }')
    assert page.evaluate('e.trial.best.poses.length > 10')

    # Vary the second lap deliberately so both karts are visible together.
    page.keyboard.down('ArrowDown')
    page.wait_for_function('e.keys.down')
    page.evaluate('() => { for (let i = 0; i < 15; i++) e.update(1/60); }')
    page.keyboard.up('ArrowDown')
    page.wait_for_function('!e.keys.down && e.renderer3D.getTelemetry().ghostDrawn && e.trial.elapsed > 0.7')
    page.locator('.race-canvas-panel').screenshot(path=out / 'ghost.png')
    page.wait_for_function('e.trial.split?.delta != null')
    page.locator('.race-canvas-panel').screenshot(path=out / 'gap.png')
    assert page.evaluate('e.renderer3D.gl.getError()') == 0
    garage.click()
    page.get_by_text('Chrono en pause.', exact=True).wait_for()
    snapshot = '[e.trial.elapsed, e.trial.poses.length, e.time, e.trial.ghost?.x]'
    frozen = page.evaluate(snapshot)
    page.wait_for_timeout(350)
    assert page.evaluate(snapshot) == frozen
    page.keyboard.press('Escape')
    page.wait_for_function('e.keys.autoAccel')
    finish = '() => { for (let i = 0; i < 5000 && !e.finished; i++) e.update(1/60); }'
    page.evaluate(finish)
    results.wait_for()
    report = page.evaluate('audit.exits[0].report')
    assert page.evaluate('audit.exits.length') == 1
    assert report['mode'] == 'TimeTrial' and 'rewards' not in report
    assert report['trial']['best'] == min(report['lapTimes'])
    page.locator('.kart-sector-table summary').click()
    assert page.locator('.kart-sector-table td[data-fastest=true]').count() >= len(report['trial']['fastest'])
    page.locator('.race-canvas-panel').screenshot(path=out / 'sectors.png')
    page.evaluate('() => { window.referenceLap = e.trial.best; }')
    page.locator('.race-result-banner').get_by_role('button', name='RELANCER', exact=True).click()
    page.wait_for_function('audit.engine !== e && audit.engine.renderer3D?.getTelemetry().frames > 2')
    assert page.evaluate('audit.engine.trial.best === window.referenceLap')
    page.evaluate('() => { window.e = audit.engine; }')
    page.evaluate(finish)
    results.wait_for()
    page.get_by_role('button', name='CHANGER DE CIRCUIT', exact=True).click()

    page.get_by_role('radio', name='2D · sprites', exact=True).check()
    launch.click()
    page.wait_for_function('audit.engine !== e && audit.engine.keys?.laneAssist')
    page.evaluate('() => { window.e = audit.engine; }')
    page.evaluate('() => { for (let i = 0; i < 275; i++) e.update(1/60); }')
    page.wait_for_function('e.trial.ghost && e.trial.split?.delta != null')
    page.locator('.race-canvas-panel').screenshot(path=out / 'sprites.png')
    page.evaluate('''() => {
      for (let i = 0; i < 1800 && !e.player.lap; i++) e.update(1/60);
      window.saved = e.trial.best; window.reports = audit.exits.length;
    }''')
    garage.click()
    page.get_by_role('button', name='REPARTIR DU DÉPART', exact=True).click()
    page.wait_for_function('audit.engine !== e && audit.engine.keys?.autoAccel')
    assert page.evaluate('audit.engine.trial.best === window.saved && !audit.engine.trial.laps.length')
    assert page.evaluate('audit.exits.length === window.reports')
    assert page.evaluate('audit.collection') == collection
    assert not errors, errors
    return report


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--base', default='http://127.0.0.1:4173')
    parser.add_argument('--evidence', required=True, type=Path)
    parser.add_argument('--browser-executable')
    args = parser.parse_args()
    assert urlparse(args.base).hostname in ('127.0.0.1', 'localhost')
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.browser_executable, headless=True,
            args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        try:
            page = browser.new_page(viewport={'width': 1140, 'height': 720})
            report = check_trial(page, args.base, args.evidence)
            (args.evidence / 'report.json').write_text(json.dumps(report, indent=2), encoding='utf-8')
            print('PASS WebGL time trial, pause, ghost replay, sector timing, 2D retry and unchanged career')
        finally:
            browser.close()


if __name__ == '__main__':
    main()
