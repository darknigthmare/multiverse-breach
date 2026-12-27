"""Fit the actual stand-ins and registered sprite poses using the production Hub."""
import argparse
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:5173')
parser.add_argument('--output', type=Path)
opts = parser.parse_args()
if opts.output:
    opts.output.mkdir(exist_ok=True, parents=True)
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    for hero,width,lang in [('harry',1280,'fr'), ('dallas',390,'fr'), ('cortana_fragment',320,'en'),
                            ('cyber_spider_kelly',390,'fr')]:
        page=browser.new_page(viewport=dict(width=width,height=920),has_touch=True,
                              reduced_motion='reduce' if width==320 else 'no-preference')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_default_timeout(45000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&palette='+hero+'&lang='+lang,
                  wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        room=detail.locator('.uniform-workshop')
        expect(room).to_be_visible()
        for pose in ['idle','run','attack','defense','special','hit','jump']:
            room.locator('select').nth(1).select_option(pose)
            page.wait_for_function("""() => {
              const images=[...document.querySelectorAll('.uniform-workshop canvas')].map(c=>
                c.getContext('2d').getImageData(0,0,c.width,c.height).data);
              return images.length===2 && images[0].some((v,i)=>i%4===3 && v!==images[1][i]);
            }""")
        room.locator('select').nth(1).select_option('idle')
        for key in ['nexus','cross']:
            apply=room.locator('[data-uniform="'+key+'"]')
            apply.tap()
            page.wait_for_function("""([id,key])=>window.__hubQA.model.heroSkins[id]==='nexus-uniform-v1:'+id+':'+key""",
                                   arg=[hero,key])
            expect(apply).to_have_attribute('aria-pressed','true')
        assert room.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        play=room.locator('.uniform-tools button')
        if width==320:
            expect(play).to_have_count(0)
        else:
            before=room.locator('canvas').first.evaluate('c=>c.toDataURL()')
            play.tap()
            page.wait_for_function("before=>document.querySelector('.uniform-workshop canvas').toDataURL()!==before",arg=before)
            play.tap()
        if opts.output and hero in ['harry','cyber_spider_kelly']:
            room.screenshot(path=opts.output/('doublure-'+str(width)+'.png'))
        for view in ['front','back','both']:
            room.locator('select').first.select_option(view)
        if opts.output:
            room.screenshot(path=opts.output/('coupe-'+hero+'.png'))
        apply.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'two designs, seven poses, equipment and removal OK',flush=True)
        page.close()
    browser.close()
