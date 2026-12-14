"""Verify equipped visuals at three prepared event boundaries in the real campaign engines."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def run(browser, options, mode, width, height, motion):
    page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion=motion)
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    url = options.url.rstrip('/') + '/scripts/fixtures/anchor-campaign.html?mode=' + mode
    page.goto(url, wait_until='domcontentloaded')

    def check(kind):
        try:
            page.wait_for_function("""kind => {
              const canvas = document.querySelector('[data-cosmetic-atlas-type="' + kind + '"]');
              if (!canvas || !canvas.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
              const rect = canvas.getBoundingClientRect();
              if (rect.left < 0 || rect.top < 0 || rect.right > innerWidth || rect.bottom > innerHeight ||
                  rect.width < 48 || Math.abs(rect.width - rect.height) > 1) return false;
              for (let node = canvas; node; node = node.parentElement) {
                if (Number(getComputedStyle(node).opacity) < 0.8) return false;
              }
              const pixels = canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
              return pixels.some((channel,i) => i % 4 === 3 && channel > 40);
            }""", arg=kind)
        except Exception:
            print(mode, kind, errors, page.locator('body').inner_text()[:250], flush=True)
            page.screenshot(path=options.output / f'{mode}-{kind}-error.png')
            raise
        assert not errors, errors
        suffix = '-animated' if motion == 'no-preference' else ''
        page.screenshot(path=options.output / f'{mode}-{kind}{suffix}.png')
        print(mode, kind, motion, 'visible', flush=True)

    check('intro')
    expect(page.locator('[data-game-hud-mode="' + mode + '"]')).to_have_count(1)
    page.wait_for_function('window.__anchorCheck.engine?.enemies?.length > 0')
    page.evaluate('window.__anchorCheck.knockOut = true')
    check('ko')
    page.evaluate("window.__anchorCheck.engine.onComplete('victory')")
    check('victory')
    assert page.evaluate('window.__anchorCheck.results') == ['victory']
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4348')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/anchor-campaign'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for motion in ['reduce', 'no-preference']:
            for profile in [('RPG', 390, 844), ('Tactics', 1440, 900), ('Smash', 844, 390)]:
                run(chromium, args, *profile, motion)
        chromium.close()
