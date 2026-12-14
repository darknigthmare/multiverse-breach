"""Regression for the production app, with isolated Chromium profiles and no login."""
import argparse
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def exercise(browser, args, width, height):
    page = browser.new_page(viewport={"width": width, "height": height}, has_touch=width < 800,
                            locale="fr-FR", reduced_motion="reduce")
    page.set_default_timeout(25000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append((r.status, r.url))
            if r.url.startswith(args.url) and r.status >= 400 else None)

    def capture(name):
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(280)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), name
        assert not errors, errors
        page.screenshot(path=str(args.output / f"{name}-{width}.png"))

    def action(key):
        return page.locator(f'[data-action="{key}"]')

    def ready():
        page.locator(".nexus-title nav").wait_for()
        page.locator(".nexus-title-art").evaluate("e => e.decode()")

    def modes():
        page.locator(".nexus-mode-grid").wait_for()
        page.locator(".nexus-mode-grid img").evaluate_all("images => Promise.all(images.map(i => i.decode()))")

    page.goto(args.url, wait_until="domcontentloaded", timeout=60000)
    ready()
    expect(action("resume")).to_have_count(0)
    capture("accueil")
    action("modes").click()
    modes()
    expect(page.locator(".nexus-mode-grid article")).to_have_count(8)
    expect(page.locator(".nexus-mode-grid button")).to_have_count(0)
    capture("decouverte")
    page.keyboard.press("Escape")
    expect(action("modes")).to_be_focused()
    action("gallery").click()
    page.locator(".nexus-edition-pose").evaluate("e => e.decode()")
    expect(page.locator(".nexus-wardrobe-link")).to_have_count(0)
    capture("galerie")
    for name in ["seraphine", "bastion", "mirelle"]:
        page.keyboard.press("ArrowRight")
        expect(page.locator(".nexus-edition-scene")).to_have_attribute("src", re.compile(name))
        page.locator(".nexus-edition-scene").evaluate("e => e.decode()")
        capture(name)
    page.keyboard.press("Escape")
    action("options").click()
    expect(page.locator(".intro-title-dialog")).to_be_visible()
    page.keyboard.press("Escape")
    action("start").click()
    player = page.locator("#player-name-input")
    player.fill("   ")
    expect(page.locator(".intro-local-action")).to_be_disabled()
    player.fill("Raven")
    capture("profil")
    page.locator(".intro-local-action").click()
    page.locator(".prologue-topbar").wait_for()
    capture("prologue")
    page.locator(".prologue-topbar button").click()
    page.locator(".hub-modes-launcher").wait_for()
    page.wait_for_function("""() => JSON.parse(localStorage.getItem('multiverse_breach_save_v2'))?.onboarding?.prologueCompleted""")
    page.reload(wait_until="domcontentloaded")
    ready()
    expect(action("resume")).to_be_visible()
    page.keyboard.press("ArrowRight")
    expect(page.locator(".nexus-title-art")).to_have_attribute("src", "/visuals/nexus/seraphine-expedition.webp")
    capture("reprise")
    page.keyboard.press("ArrowLeft")
    if width == 390:
        language = page.locator(".intro-language-button")
        for lang in ("en", "fr"):
            language.click()
            expect(page.locator(".nexus-title h1")).to_have_attribute("lang", lang)
            for w, h in [(844, 390), (360, 740)]:
                page.set_viewport_size({"width": w, "height": h})
                page.evaluate("document.fonts.ready")
                page.wait_for_function("""() => {
                    const title = document.querySelector('.nexus-title');
                    const menu = title.querySelector('nav').getBoundingClientRect();
                    return title.scrollWidth <= innerWidth && menu.top >= 0 && menu.bottom <= innerHeight;
                }""")
                capture(f"reprise-{lang}-{w}x{h}")
        page.set_viewport_size({"width": width, "height": height})
    action("gallery").click()
    page.locator(".nexus-wardrobe-link").click()
    wardrobe = page.locator(".character-wardrobe")
    outfit = wardrobe.locator(".nexus-costume")
    expect(outfit).to_be_visible()
    outfit.scroll_into_view_if_needed()
    outfit.get_by_role("button", name="Équiper la tenue", exact=True).click()
    page.wait_for_function("""() => JSON.parse(localStorage.getItem('multiverse_breach_save_v2')).heroSkins?.arca_mirelle === 'nexus-outfit-v1:mirelle-nocturne'""")
    capture("tenue")
    outfit.get_by_role("button", name="Voir l’illustration").click()
    page.keyboard.press("Escape")
    expect(outfit.get_by_role("button", name="Équipé", exact=True)).to_have_attribute("aria-pressed", "true")
    page.reload(wait_until="domcontentloaded")
    ready()
    action("modes").click()
    modes()
    expect(page.locator(".nexus-mode-grid button")).to_have_count(8)
    page.keyboard.press("ArrowDown")
    expect(page.locator('[data-mode="rpg"]')).to_be_focused()
    capture("modes")
    page.locator('[data-mode="tactics"]').click()
    for index, key in enumerate(["tactics", "rpg", "smash"]):
        if index:
            page.locator(".hub-modes-launcher").click()
            page.locator(f'[data-mode="{key}"]').click()
        expect(page.locator(".mission-directory-list")).to_be_visible()
        result = page.locator(".mission-directory-results").inner_text()
        selected = page.locator('.mission-mode-filter [aria-pressed="true"]').inner_text()
        assert selected == ["TACTIQUE", "RPG", "MÊLÉE"][index], selected
        print(width, key, result, flush=True)
        capture(key)
    page.locator(".mode-free-battle").click()
    expect(page.locator('.custom-mode-choice[aria-pressed="true"]').first).to_contain_text("MELEE", ignore_case=True)
    for key in ["fps", "fighter", "kart", "custom", "city"]:
        page.locator(".hub-modes-launcher").click()
        page.locator(f'[data-mode="{key}"]').click()
        expect(page.locator(".nexus-mode-grid")).to_have_count(0)
        if key == "city":
            scene = page.locator("canvas.mosaic-rpg-canvas")
            scene.wait_for()
            page.wait_for_timeout(750)
            for w, h in [(width, height)] + ([(844, 390), (390, 844)] if width == 390 else []):
                page.set_viewport_size({"width": w, "height": h})
                page.wait_for_function("""() => {
                    const scene = document.querySelector('canvas.mosaic-rpg-canvas');
                    const box = scene.getBoundingClientRect();
                    return Math.abs(box.height - innerHeight) < 2 && Math.abs(box.width - innerWidth) < 2 &&
                        Math.abs(scene.width - scene.height * innerWidth / innerHeight) <= 1;
                }""")
                print("City viewport", w, h, "canvas", scene.evaluate("e => [e.width, e.height]"), flush=True)
                if w == 844:
                    capture("city-landscape")
        else:
            page.wait_for_timeout(520)
        capture(key)
    print(width, "OK", errors, flush=True)
    page.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:4173/")
    parser.add_argument("--output", type=Path, default=Path("/tmp/nexus-title-proof"))
    parser.add_argument("--chromium")
    options = parser.parse_args()
    options.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        chromium = playwright.chromium.launch(executable_path=options.chromium, args=["--disable-dev-shm-usage"])
        try:
            for size in [(1440, 900), (390, 844)]:
                exercise(chromium, options, *size)
        finally:
            chromium.close()
