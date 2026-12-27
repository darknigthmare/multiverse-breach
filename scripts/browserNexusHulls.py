"""Fit both full bodies of each original Nexus crew build using the production Hub."""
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
    for hero,gear,width,lang in [('harry','signal',1280,'fr'), ('hermione','fan',390,'fr'),
                                 ('vader','pistons',1280,'en'),('kevin_minions','radar',320,'en'),
                                 ('cyber_spider_kelly','pincer',390,'fr')]:
        page=browser.new_page(viewport=dict(width=width,height=920),has_touch=True,
                              reduced_motion='reduce' if width==320 else 'no-preference')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_default_timeout(45000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&palette='+hero+'&lang='+lang,
                  wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        room=detail.locator('.hull-workshop')
        expect(room).to_be_visible()
        for pose in ['idle','run','attack','defense','special','hit','jump','dead']:
            room.locator('select').first.select_option(pose)
            page.wait_for_function("""() => {
              const images=[...document.querySelectorAll('.hull-workshop canvas')].map(c=>
                c.getContext('2d').getImageData(0,0,c.width,c.height).data);
              return images.length===2 && images[0].some((v,i)=>i%4===3 && v!==images[1][i]);
            }""")
        room.locator('select').first.select_option('idle')
        for key in ['rail','reef']:
            apply=room.locator('[data-hull="'+key+'"]')
            apply.tap()
            page.wait_for_function("""([id,gear,key])=>window.__hubQA.model.heroSkins[id]==='nexus-hull-v1:'+gear+':'+key""",
                                   arg=[hero,gear,key])
            expect(apply).to_have_attribute('aria-pressed','true')
        assert room.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        play=room.locator('.uniform-tools button')
        if width==320:
            expect(play).to_have_count(0)
        else:
            before=room.locator('canvas').first.evaluate('c=>c.toDataURL()')
            play.tap()
            page.wait_for_function("before=>document.querySelector('.hull-workshop canvas').toDataURL()!==before",arg=before)
            play.tap()
        if opts.output:
            room.screenshot(path=opts.output/('coque-'+gear+'.png'))
        apply.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'two designs, eight poses, equipment and removal OK',flush=True)
        page.close()
    browser.close()
