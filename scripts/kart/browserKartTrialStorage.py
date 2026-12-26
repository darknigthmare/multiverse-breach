"""Local-only IndexedDB trial persistence, reload, erase and failure scenarios."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def verify(page, base, out):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(45000)
    page.route('**/*', lambda route: route.continue_() if urlparse(route.request.url).hostname
               in ('localhost', '127.0.0.1') else route.abort())
    page.goto(base + '/scripts/fixtures/race-lifecycle.html?lang=fr', wait_until='domcontentloaded')
    launch = page.get_by_role('button', name='VALIDER LA GRILLE', exact=True)
    trial_panel = page.locator('.race-preflight-shell > .kart-records')
    results = page.locator('.race-result-banner')
    passed = []

    def check(name, value):
        assert value, name
        passed.append(name)
        print('PASS', name, flush=True)

    def choose(status, other=False, sprites=False, universe='Nexus de Convergence'):
        page.get_by_role('radio', name='Contre-la-montre', exact=True).check()
        page.locator('[data-pilot-id="arca_mirelle"]').click()
        if sprites:
            page.get_by_role('radio', name='2D · sprites', exact=True).check()
        page.get_by_role('combobox', name='Univers des circuits').select_option(universe)
        if other:
            page.locator('.race-track-option[data-track-id="nexus_archive_loop"]').click()
        else:
            page.locator('.race-track-option[data-track-id^="kart-"]').first.click()
        trial_panel.locator(f'[data-trial-storage="{status}"]').wait_for()

    def start():
        launch.click()
        page.wait_for_function('window.__raceLifecycle?.engine?.keys.laneAssist')
        page.evaluate('() => {window.e = window.__raceLifecycle.engine;}')

    def finish(expected_status):
        page.evaluate('() => {for(let i = 0; i < 9000 && !e.finished; i++) e.update(1/60);}')
        results.locator(f'[data-trial-storage="{expected_status}"]').wait_for()
        return page.evaluate('''() => {
          const {time, fastest, gates, poses, kartSpec} = e.trial.best;
          return {time, fastest, gates, length:poses.length, hero:kartSpec.heroId};
        }''')

    choose('empty', sprites=True)
    start()
    first = finish('saved')
    check('device write', first['length'] > 10)
    page.reload(wait_until='domcontentloaded')
    choose('saved')
    trial_panel.screenshot(path=out / 'device-record.png')
    start()
    page.wait_for_function('e.renderer3D?.getTelemetry().frames > 1')
    restored = page.evaluate('''() => {
      const {time, fastest, gates, poses, kartSpec} = e.trial.best;
      return {time, fastest, gates, length:poses.length, hero:kartSpec.heroId};
    }''')
    check('reload keeps exact gates, best sectors, lap, pilot and sample count', first == restored)
    page.locator('canvas.race-mode-canvas').focus()
    page.keyboard.down('ArrowLeft')
    page.wait_for_function('e.keys.left')
    page.evaluate('() => {for(let i = 0; i < 210 && e.time < 0.85; i++) e.update(1/60);}')
    page.wait_for_function('e.renderer3D.getTelemetry().ghostDrawn && Number.isFinite(e.trial.liveDelta)')
    page.locator('.race-canvas-panel').screenshot(path=out / 'replay.png')
    check('WebGL replays restored ghost with live delta', page.evaluate('e.renderer3D.gl.getError()') == 0)
    page.keyboard.up('ArrowLeft')
    page.set_viewport_size({'width': 390, 'height': 844})
    page.wait_for_function('e.renderer3D.canvas.clientWidth <= 390')
    page.wait_for_timeout(350)
    page.locator('.race-canvas-panel').screenshot(path=out / 'phone.png')
    check('portrait controls fit', page.evaluate('''() => [...document.querySelectorAll(
      '.race-stat-grid>div,.race-touch-controls button,.kart-trial-clock'
    )].every(el=>{const b=el.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth&&b.bottom<=innerHeight;})'''))
    page.set_viewport_size({'width': 1080, 'height': 700})
    page.reload(wait_until='domcontentloaded')
    choose('empty', other=True, sprites=True)
    start()
    second = finish('saved')
    check('another circuit is independent', second['time'] != first['time'])
    page.reload(wait_until='domcontentloaded')
    choose('saved')
    erase = trial_panel.get_by_role('button', name='Effacer ce record', exact=True)
    erase.click()
    trial_panel.get_by_role('button', name='Annuler', exact=True).click()
    check('cancel keeps record', erase.is_visible())
    erase.click()
    trial_panel.get_by_role('button', name='Confirmer l’effacement', exact=True).click()
    trial_panel.locator('[data-trial-storage="empty"]').wait_for()
    page.reload(wait_until='domcontentloaded')
    choose('empty', sprites=True)
    check('deletion persists', not erase.is_visible())
    # A previous layout must be kept intact, even on a successful new lap,
    # and explicitly clearing the current ghost must leave the old slot alone.
    key = 'kart-28-days-later-cdc13260'
    def slots(seed=False):
        return page.evaluate('''([key, seed]) => new Promise((resolve, reject) => {
          const open = indexedDB.open('multiverse-breach-kart-trials');
          open.onerror = () => reject(open.error);
          open.onsuccess = () => {
            const db = open.result;
            const tx = db.transaction('circuits', seed ? 'readwrite' : 'readonly');
            const records = tx.objectStore('circuits');
            if (seed) records.put({marker: 'old-layout'}, key);
            const old = records.get(key), current = records.get(key + '/road-2');
            tx.onabort = () => { db.close(); reject(tx.error); };
            tx.oncomplete = () => {
              db.close();
              resolve([old.result?.marker, current.result?.time ?? null]);
            };
          };
        })''', [key, seed])

    check('old layout seeded', slots(True) == ['old-layout', None])
    page.reload(wait_until='domcontentloaded')
    choose('empty', sprites=True, universe='28 Days Later')
    start()
    city = finish('saved')
    check('new layout keeps old slot intact', slots() == ['old-layout', city['time']])
    page.reload(wait_until='domcontentloaded')
    choose('saved', sprites=True, universe='28 Days Later')
    erase.click()
    trial_panel.get_by_role('button', name='Confirmer l’effacement', exact=True).click()
    trial_panel.locator('[data-trial-storage="empty"]').wait_for()
    check('city erase targets only current road', slots() == ['old-layout', None])
    page.reload(wait_until='domcontentloaded')
    choose('empty', sprites=True)
    # Simulate the browser denying only the time-trial database write.
    page.evaluate('''() => {
      const put=IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put=function(...args){
        if(this.name==='circuits')throw new DOMException('fixture','QuotaExceededError');
        return put.apply(this,args);
      };
    }''')
    start()
    check('quota failure keeps the lap in memory', finish('quota')['length'] > 10)
    page.reload(wait_until='domcontentloaded')
    choose('saved', other=True, sprites=True)
    start()
    check('other circuit survives deletion and quota failure', page.evaluate('e.trial.best.time') == second['time'])
    page.reload(wait_until='domcontentloaded')
    page.evaluate('''() => {IDBFactory.prototype.open = () => { throw new DOMException("fixture", "SecurityError"); };}''')
    choose('unavailable', sprites=True)
    start()
    check('denied storage still allows a complete trial', finish('unavailable')['length'] > 10)
    page.reload(wait_until='domcontentloaded')
    page.locator('[data-pilot-id="arca_mirelle"]').click()
    page.get_by_role('combobox', name='Univers des circuits').select_option('Nexus de Convergence')
    page.locator('.race-track-option[data-track-id^="kart-"]').first.click()
    start()
    page.wait_for_function('''() => {
      const drivers = e.renderer3D?.getTelemetry().drivers;
      return drivers?.length === 4 && drivers.every(d => d.status === "ready");
    }''')
    page.evaluate('() => { for (let i=0; i<210 && e.time<0.85; i++) e.update(1/60); }')
    gap = page.locator('.kart-lap-bar span[title]').filter(has_text=' m ')
    gap.wait_for()
    page.locator('.race-canvas-panel').screenshot(path=out / 'race.png')
    check('four-driver race displays distance to adjacent rival', ' m ' in gap.inner_text()
          and page.evaluate('e.getTelemetry().rival.rank === (e.player.rank===1 ? 2 : e.player.rank-1)'))
    check('no uncaught page errors', not errors)
    return passed


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--base', default='http://127.0.0.1:4173')
    parser.add_argument('--evidence', type=Path, required=True)
    parser.add_argument('--browser-executable')
    args = parser.parse_args()
    assert urlparse(args.base).hostname in ('localhost', '127.0.0.1')
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.browser_executable, headless=True,
            args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        try:
            page = browser.new_page(viewport={'width': 1080, 'height': 700})
            checks = verify(page, args.base, args.evidence)
            (args.evidence / 'report.json').write_text(json.dumps(checks, indent=2), encoding='utf-8')
        finally:
            browser.close()


if __name__ == '__main__':
    main()
