"""Inspect the field suits at game scale in the roster and try all cuts offline."""
import argparse
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright,expect

args=argparse.ArgumentParser()
args.add_argument('--url',default='http://127.0.0.1:5173')
args.add_argument('--output',type=Path)
args.add_argument('--offline-only',action='store_true')
args.add_argument('--zip',type=Path)
opts=args.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
ids=['neris_vale','oryn_pell','sio_lume','kael_venn','ysolde_quarz','bramm_treize',
     'eira_solenne','cael_rhizome','mousse_noeud']
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for i,hero in enumerate([] if opts.offline_only else ids+['harry','bob_minions']):
        width=[390,1280,320][i%3]
        lang='en' if i%2 else 'fr'
        page=browser.new_page(viewport=dict(width=width,height=920),has_touch=True,reduced_motion='reduce')
        page.on('pageerror',lambda e: errors.append(e.stack[:300]))
        page.set_default_timeout(12000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&trim=expedition&palette='+hero+'&lang='+lang,wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        if hero in ids:
            card=detail.locator('.character-wardrobe__card').filter(has=page.locator('img[src*="/tides/"]')).first
            art=card.locator('img').first
            art.scroll_into_view_if_needed()
            art.evaluate('async el=>{ await el.decode(); if(el.naturalWidth!==240 || el.naturalHeight!==300) throw Error(el.src) }')
            button=card.locator('button').last
            value='nexus-outfit-v1:tides-'+hero
        else:
            card=detail.locator('.crew-rescue')
            card.scroll_into_view_if_needed()
            button=card.locator('[data-sentinel]')
            value=button.get_attribute('data-sentinel')
            for pose in ['idle','run','attack','defense']:
                detail.locator('.expedition-actions select').select_option(pose)
                assert card.locator('canvas').evaluate('c=>c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(x=>x>0)')
        button.tap()
        page.wait_for_function('([id,value])=>window.__hubQA.model.heroSkins[id]===value',arg=[hero,value])
        expect(button).to_have_attribute('aria-pressed','true')
        assert card.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        if opts.output:card.screenshot(path=opts.output/(hero+'-game.png'))
        button.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        if hero in ids:
            variant=detail.locator('.character-wardrobe__card').filter(has=page.locator('[data-field-variant=expedition]')).first
            variant.locator('button').last.tap()
            page.wait_for_function("id=>window.__hubQA.model.heroSkins[id]?.endsWith(':original-expedition')",arg=hero)
        assert not errors,errors[:3]
        print(hero,lang,width,'equip, remove, preview OK',flush=True)
        page.close()
    art={}
    for hero in ids:
        page=browser.new_page(offline=True,viewport=dict(width=390,height=920))
        page.on('pageerror',lambda e: errors.append(e.stack[:300]))
        source=Path('docs/bible/costumes.html').read_bytes()
        page.route('http://localhost/costumes.html*',lambda r:r.fulfill(body=source,content_type='text/html'))
        page.goto('http://localhost/costumes.html#'+hero)
        expect(page.locator('#field-art svg')).to_be_visible()
        for fit in ['-1','0','1','2','3']:
            page.locator('#field-fit').select_option(fit)
            with page.expect_download() as downloaded:page.locator('#field-download').click()
            assert downloaded.value.suggested_filename.startswith(hero+'-')
            svg=downloaded.value.path().read_bytes()
            assert svg.startswith(b'<svg')
            art[downloaded.value.suggested_filename]=svg
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        if opts.output and hero==ids[0]:page.locator('#tides').screenshot(path=opts.output/'guide.png')
        page.close()
    assert not errors,errors[:3]
    assert len(art)==len(set(art.values()))==45
    if opts.zip:
        from zipfile import ZipFile,ZIP_DEFLATED
        with ZipFile(opts.zip,'w',compression=ZIP_DEFLATED) as z:
            for file,svg in art.items():z.writestr(file,svg)
        with ZipFile(opts.zip) as z:assert z.testzip() is None
    print('45 downloads OK',flush=True)
    browser.close()
