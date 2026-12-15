"""Verify the duel from the Hub, including the hand-off to its session menu."""
import argparse
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def verify(browser, url, width, height):
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=width < 600, reduced_motion='reduce')
    page.set_default_timeout(25000)
    page.route('**/*', lambda r: r.continue_() if urlparse(r.request.url).hostname
               in ('localhost', '127.0.0.1') else r.abort())
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    try:
        page.goto(url.rstrip('/') + '/scripts/fixtures/hub-workspaces.html?tab=fighter',
                  wait_until='domcontentloaded')
        page.locator('.fighter-launch-button').click()
        page.locator('.fighter-mode-active').wait_for()
        expect(page.locator('.dedicated-game-toolbar')).to_be_hidden()
        page.wait_for_function("""() => {
            const rect = document.querySelector('.fighter-mode-canvas')?.getBoundingClientRect();
            return rect?.x === 0 && rect.y === 0 && rect.width === innerWidth && rect.height === innerHeight;
        }""")
        pause = page.locator('.fighter-pause')
        session = page.locator('.dedicated-game-pause-dialog')
        page.keyboard.press('Escape')
        expect(pause).to_be_visible()
        expect(pause).to_contain_text('Clavier')
        expect(pause).to_contain_text('Manette')
        expect(session).to_be_hidden()
        pause.get_by_role('button', name='Menu de session').click()
        expect(session).to_be_visible()
        expect(pause).to_be_hidden()
        page.keyboard.press('Escape')
        expect(session).to_be_hidden()
        expect(pause).to_be_hidden()
        page.locator('.duel-pause-button').click()
        expect(pause).to_be_visible()
        page.keyboard.press('Escape')
        expect(pause).to_be_hidden()
        expect(session).to_be_hidden()
        assert not errors, errors
        print(width, height, 'Full viewport and exclusive pauses OK')
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:5173')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for size in [(1440, 900), (390, 844)]:
            verify(browser, args.url, *size)
        browser.close()
