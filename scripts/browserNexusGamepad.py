"""Exercise the title with an isolated save and a simulated standard controller."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def exercise(browser, args, width, height, lang):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 850,
                            reduced_motion='reduce')
    page.set_default_timeout(25000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    save = dict(saveVersion=9, lang=lang, hiddenUniverses=[], completedStages=[8801, 8802],
                onboarding=dict(profileCreated=True, prologueCompleted=True, prologueStep=5, introSeen=True),
                unlockedHeroes=['player_anchor', 'arca_mirelle', 'arca_bastion'],
                activeTeam=['player_anchor', 'arca_mirelle'])
    page.add_init_script('localStorage.setItem("multiverse_breach_save_v2",' + json.dumps(json.dumps(save)) + ');' + """
        window.pad = { id:'test', index:1, mapping:'standard', axes:[0,0,0,0], buttons:[{pressed:true}] };
        Object.defineProperty(navigator, 'getGamepads', { value:() => [null, pad] });
        window.framesPassed = async () => {
            for (let n=0; n<3; n++) await new Promise(resolve => requestAnimationFrame(resolve));
        };
    """)

    def press(key):
        page.evaluate("""async key => {
            pad.buttons[key] = {pressed:true};
            // Hold for a single sample even on a software renderer with slow frames.
            await new Promise(resolve => requestAnimationFrame(resolve));
            pad.buttons = [];
            await framesPassed();
        }""", key)

    def capture(name):
        page.evaluate("document.fonts.ready")
        assert page.evaluate("""() => {
            const bar = document.querySelector('.nexus-pad-hints');
            const root = bar.closest('.nexus-title') || bar.previousElementSibling;
            const version = root.matches('.nexus-title') && document.querySelector('[data-build-identity]');
            const selected = document.activeElement.getBoundingClientRect();
            const box = bar.getBoundingClientRect();
            if (version) {
                const badge = version.getBoundingClientRect();
                const key = bar.firstElementChild.getBoundingClientRect();
                if (key.left < badge.right && key.bottom > badge.top && key.top < badge.bottom) return false;
            }
            return root.scrollWidth <= root.clientWidth + 1 && box.right <= innerWidth + 1
                && selected.bottom <= box.top + 1 && selected.top >= root.getBoundingClientRect().top - 1;
        }"""), (name, width)
        page.screenshot(path=args.output / f'{name}-{width}.png')

    def action(name):
        return page.locator(f'[data-action="{name}"]')

    try:
        page.goto(args.url, wait_until='domcontentloaded')
        action('resume').wait_for()
        page.evaluate("async () => { await framesPassed(); pad.buttons=[]; await framesPassed(); }")
        expect(page.locator('.nexus-pad-hints')).to_have_count(0)
        press(13)
        expect(action('resume')).to_be_focused()
        press(13)
        expect(action('modes')).to_be_focused()
        capture('title')
        press(0)
        page.locator('.nexus-mode-grid').wait_for()
        cards = page.locator('.nexus-mode-grid button')
        expect(cards).to_have_count(8)
        for i in range(8):
            press(15)
            expect(cards.nth(i)).to_be_focused()
        capture('modes')
        press(12)
        expect(cards.nth(7 - (2 if width <= 770 else 4))).to_be_focused()
        press(1)
        expect(action('modes')).to_be_focused()
        press(13)
        press(13)
        expect(action('gallery')).to_be_focused()
        press(0)
        page.locator('.nexus-edition-scene').wait_for()
        for hero in ['seraphine-expedition', 'bastion-convergence', 'mirelle-nocturne']:
            press(5)
            expect(page.locator('.nexus-edition-scene')).to_have_attribute('src', f'/visuals/nexus/{hero}.webp')
        press(1)
        press(13)
        expect(action('options')).to_be_focused()
        press(0)
        ranges = page.locator('.intro-title-dialog input[type=range]')
        expect(ranges).to_have_count(5)
        for i in range(20):
            if page.evaluate('document.activeElement?.type === "range"'):
                break
            press(13)
        for i, field in enumerate(['textScale', 'hudScale', 'safeArea']):
            slider = ranges.nth(i)
            expect(slider).to_be_focused()
            previous = float(slider.input_value())
            press(15)
            value = page.evaluate('key => JSON.parse(localStorage.multiverse_breach_display_v1)[key]', field)
            assert value == float(slider.input_value()) > previous
            press(14)
            assert float(slider.input_value()) == previous
            press(13)
        capture('options')
        press(1)
        expect(action('options')).to_be_focused()
        press(13)
        press(13)
        expect(action('start')).to_be_focused()
        page.evaluate('async () => { pad.buttons[0]={pressed:true}; await framesPassed(); }')
        expect(page.locator('.intro-dialog-dismiss')).to_be_focused()
        page.evaluate('async () => { pad.buttons=[]; await framesPassed(); }')
        press(1)
        expect(action('start')).to_be_focused()
        press(13)
        expect(action('credits')).to_be_focused()
        press(0)
        expect(page.locator('.intro-credits-copy')).to_be_visible()
        press(1)
        press(2)
        tabs = page.locator('.trace-view button')
        expect(tabs).to_have_count(4, timeout=20000)
        for i in range(4):
            if i:
                press(5)
            expect(tabs.nth(i)).to_have_attribute('aria-pressed', 'true')
            if i == 2:
                expect(page.locator('.trace-mode')).to_have_count(8, timeout=20000)
                capture('journal')
        press(4)
        expect(tabs.nth(2)).to_have_attribute('aria-pressed', 'true')
        press(1)
        expect(action('progress')).to_be_focused()
        page.evaluate("""async () => {
            dispatchEvent(new Event('blur')); pad.buttons[0]={pressed:true};
            await framesPassed(); dispatchEvent(new Event('focus')); await framesPassed();
            pad.buttons=[]; await framesPassed();
        }""")
        expect(page.locator('.nexus-panel')).to_have_count(0)
        page.keyboard.press('Tab')
        expect(page.locator('.nexus-pad-hints')).to_have_count(0)
        page.evaluate("framesPassed()")  # Sample neutral after changing input devices.
        press(2)
        page.locator('.trace-view').wait_for()
        page.evaluate("async () => { pad.connected=false; await framesPassed(); }")
        expect(page.locator('.nexus-pad-hints')).to_have_count(0)
        page.keyboard.press('Escape')
        expect(action('progress')).to_be_focused()
        if width == 1440:
            page.clock.install()
            page.emulate_media(reduced_motion='no-preference')
            page.evaluate("""async () => {
                pad.connected=true;
                dispatchEvent(new Event('gamepadconnected'));
                await framesPassed();
            }""")
            demo = page.locator('.intro-title-attract')
            page.clock.fast_forward(15000)
            press(5)
            page.clock.fast_forward(15000)
            expect(demo).to_have_count(0)
            page.clock.fast_forward(12000)
            expect(demo).to_be_visible()
            page.evaluate("framesPassed()")
            press(0)
            expect(demo).to_have_count(0)
            expect(page.locator('.nexus-panel')).to_have_count(0)
            expect(action('progress')).to_be_focused()
            action('options').click()
            page.locator('.game-toggle-setting input').last.check()
            expect(page.locator('html')).to_have_attribute('data-game-motion', 'reduced')
            page.keyboard.press('Escape')
            page.clock.fast_forward(30000)
            expect(demo).to_have_count(0)
            action('options').click()
            page.locator('.game-toggle-setting input').last.uncheck()
            page.keyboard.press('Escape')
            page.clock.fast_forward(27500)
            expect(demo).to_be_visible()
            page.emulate_media(reduced_motion='reduce')
            expect(demo).to_have_count(0)
            print('Demo activity, isolated wake, in-game and system reduced motion OK', flush=True)
        assert not errors, errors
        print(width, lang, '8 modes, 4 Journal tabs, 3 artworks, 3 display settings, 6 panels, keyboard return OK', flush=True)
    except Exception:
        print(width, errors, page.evaluate('document.activeElement.outerHTML.slice(0,120)'), flush=True)
        page.screenshot(path=args.output / f'failed-{width}.png')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4173/')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/nexus-gamepad'))
    options = parser.parse_args()
    options.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=options.chromium, args=['--disable-dev-shm-usage'])
        for dimensions in [(1440, 900, 'fr'), (390, 844, 'en'), (844, 390, 'fr'), (320, 640, 'fr')]:
            exercise(chromium, options, *dimensions)
        chromium.close()
