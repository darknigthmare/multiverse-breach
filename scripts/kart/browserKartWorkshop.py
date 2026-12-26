"""Inspect eight directions with real controls and launch both renderers."""
import argparse
from pathlib import Path
from shutil import which
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def inspect(browser, opts, world, pilot, width, height, lang, mode):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 700, reduced_motion='reduce')
    page.set_default_timeout(20000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*',lambda route: route.continue_() if urlparse(route.request.url).hostname in
               ['localhost', '127.0.0.1'] else route.abort())
    stem = str(opts.evidence / f'{pilot}-{width}-{mode}')
    try:
        page.goto(opts.base+'/scripts/fixtures/race-lifecycle.html?lang='+lang,wait_until='domcontentloaded')
        page.locator('.kart-catalog-filters input[type=search]').first.fill(world)
        button = page.locator(f'[data-pilot-id="{pilot}"]')
        click = lambda item: item.tap() if width < 700 else item.click()
        click(button)
        panel = page.locator(f'[data-kart-inspector="{pilot}"]')
        expect(panel).to_be_visible()
        expect(panel).to_have_attribute('data-view','1')
        expect(panel).to_contain_text('Atelier Nexus' if lang == 'fr' else 'Nexus workshop')
        panel.scroll_into_view_if_needed()
        assert panel.evaluate('p=>p.scrollWidth<=p.clientWidth+1')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        views = set()
        for i in range(8):
            views.add(panel.locator('canvas').evaluate('c=>c.toDataURL()'))
            click(panel.locator('[data-rotate=next]'))
            expect(panel).to_have_attribute('data-view',str((i+2)%8))
        assert len(views)==8
        if width >= 700:
            page.keyboard.press('ArrowLeft')
            expect(panel).to_have_attribute('data-view','0')
            page.keyboard.press('ArrowRight')
            expect(panel).to_have_attribute('data-view','1')
        click(panel.locator('[data-kart-zoom]'))
        expect(panel).to_have_attribute('data-zoom','true')
        panel.screenshot(path=stem+'-inspector.png')
        page.evaluate('''() => document.querySelector('[data-kart-inspector]').scrollIntoView({block:'center',behavior:'instant'})''')
        page.screenshot(path=stem+'-garage.png')
        page.locator(f'input[name=kart-render-mode][value="{mode}"]').check()
        page.locator('.race-track-option').first.click()
        page.locator('.race-preflight-launch button').click()
        page.wait_for_function('window.__raceLifecycle?.engine?.player?.kartSpec?.vehicleIdentity?.fit')
        assert page.evaluate('window.__raceLifecycle.engine.player.kartSpec.heroId')==pilot
        if mode=='2d':
            page.wait_for_function('''() => [...window.__raceLifecycle.engine.kartImages.values()].some(entry=>entry.views?.some(Boolean))''')
        else:
            page.wait_for_function('window.__raceLifecycle.engine.renderer3D?.kartMeshes?.size>=4')
            assert page.evaluate('window.__raceLifecycle.engine.renderer3D.gl.getError()')==0
        page.screenshot(path=stem+'-race.png')
        assert not errors,errors[:5]
        print(pilot,mode,width,lang,len(views),'angles and race OK',flush=True)
    finally:
        if errors:
            print(errors[:5],flush=True)
        page.close()


if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--base', default='http://127.0.0.1:4825')
    parser.add_argument('--evidence',type=Path,default=Path('/tmp/MB1000-karts'))
    args=parser.parse_args()
    args.evidence.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=which('chromium'),args=['--enable-unsafe-swiftshader'])
        inspect(browser,args,'Regina','regina',390,844,'fr','2d')
        inspect(browser,args,'Marcus','marcus',1300,900,'en','3d')
        browser.close()
