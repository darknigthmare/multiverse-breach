"""Offline smoke test. Requires Python Playwright and Chromium."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

html = (Path(__file__).parents[2] / "docs/bible/plateformes.html").resolve().read_text(encoding="utf-8")
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which("chromium"), args=["--no-sandbox"])
    page = browser.new_page(offline=True, viewport={"width": 1440, "height": 1000})
    failures = []
    page.on("pageerror", lambda e: failures.append(str(e)))
    page.on("request", lambda r: failures.append(r.url))
    page.set_default_timeout(30000)
    page.set_content(html)
    assert not failures, failures
    assert page.locator("nav a").count() == 1672
    assert page.locator("svg [data-deck]").count() == 4
    page.screenshot(path="/tmp/melee-nexus.png")
    page.locator("#search").fill("8812")
    page.locator("#search").press("Enter")
    page.wait_for_selector("[data-time]")
    page.get_by_text("Plan 2", exact=False).first.click()
    page.locator("#live").get_by_text("Plan 2", exact=False).wait_for()
    page.locator("#direction").select_option("1")
    assert page.locator("#map polyline").count() == 1
    page.evaluate("s => location.hash=s", "#niveau-3")
    page.get_by_text("Extraction", exact=False).last.wait_for()
    page.evaluate("s => location.hash=s", "#libre-Halo")
    page.locator("#topology").select_option("4")
    assert page.locator("svg [data-deck]").count() == 3
    page.locator("#variant").select_option("1")
    assert "désactivés" in page.locator("#live").inner_text()
    page.locator("#power").select_option("0")
    page.locator("#origin").select_option(label="DLC")
    page.locator("#group").select_option(label="Libre")
    assert page.locator("nav a").count() == 504
    page.locator("#clear").click()
    page.evaluate("s => location.hash=s", "#niveau-10")
    page.locator("#production").get_by_text("Cristal de soin 3", exact=False).wait_for()
    page.set_viewport_size({"width":390, "height":844})
    page.evaluate("s => location.hash=s", "#niveau-18")
    page.locator("#live").get_by_text("Descente").wait_for()
    page.wait_for_function("trial != null")
    assert page.locator("svg [data-deck]").count() == 1
    assert page.locator("#production li").count() == 9
    assert "Indice 8" in page.locator("#production").inner_text()
    assert "Sortie" in page.locator("#production").inner_text()
    assert "Écart avec la consigne" not in page.locator("#schedule").inner_text()
    assert page.evaluate("map.scrollWidth === map.clientWidth")
    page.screenshot(path="/tmp/melee-epreuve.png")
    page.locator("#zoom").click()
    assert page.evaluate("map.scrollWidth > map.clientWidth")
    page.locator("#zoom").click()
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.evaluate(r"""() => {
      for (const row of rows.filter(m => m.config)) {
        current=row;
        configure();
        const body = document.querySelector('main').textContent;
        if (/undefined|NaN|\[object Object\]/.test(body)) throw Error(row.hash+' '+body);
        if (document.querySelectorAll('#map [data-deck]').length !== pool[config.maps[0]].length) throw Error(row.hash);
      }
    }""")
    page.evaluate("s => location.hash=s", "#libre-Halo")
    page.wait_for_function("current.hash === 'libre-Halo'")
    page.evaluate(r"""() => {
      for (const row of rows.filter(m => m.configs)) {
        current=row;
        const full = row.name === 'Halo' || row.name === 'Neon Requiem';
        for (const n of full ? row.configs.keys() : [2]) {
          $('topology').value=Math.floor(n/6);
          $('variant').value=Math.floor(n/3)%2;
          $('power').value=n%3;
          configure();
          if (pool[row.configs[n][0]] !== config) throw Error(row.hash+' index '+n);
          const body = document.querySelector('main').textContent;
          if (/undefined|NaN|\[object Object\]/.test(body)) throw Error(row.hash+' '+body);
        }
      }
    }""")
    assert not failures, failures
    print("Offline browser checks passed, including all missions and templates.")
    browser.close()
