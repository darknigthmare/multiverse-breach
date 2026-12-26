"""Compare the wardrobe panels on real Hub renders and change the stored slot."""
from pathlib import Path
from shutil import which
import argparse
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5173')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for hero,width,lang in [('arca_nova',1280,'fr'),('nyra_vale',390,'fr'),('harry',320,'en'),('dallas',390,'fr'),('cortana_fragment',320,'en')]:
        page=browser.new_page(viewport=dict(width=width,height=900),has_touch=True,reduced_motion='reduce')
        page.on('pageerror',lambda e: (errors.append(str(e)),print(e.stack[:180])))
        page.set_default_timeout(12000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&palette='+hero+'&lang='+lang,wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        room=detail.locator('.expedition-room')
        for pose in ['idle','run','attack','defense']:
            room.locator('select').select_option(pose)
            page.wait_for_function("""() => {
              const images=[...document.querySelectorAll('.expedition-room .expedition-line canvas')].map(c=>
                c.getContext('2d').getImageData(0,0,c.width,c.height).data);
              return images.length===2 && images[0].some((v,i)=>i%4===3 && v!==images[1][i]);
            }""")
        room.locator('select').select_option('idle')
        for key in ['nexus','cross']:
            apply=room.locator('[data-mantle="'+key+'"]')
            apply.tap()
            page.wait_for_function("""([id,key])=>window.__hubQA.model.heroSkins[id]==='nexus-mantle-v1:'+id+':'+key""",arg=[hero,key])
            expect(apply).to_have_attribute('aria-pressed','true')
            assert room.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            if key=='cross' and opts.output:room.screenshot(path=opts.output/(hero+'-'+str(width)+'.png'))
        mix=room.locator('.expedition-mix')
        mix.tap()
        expect(mix).to_have_attribute('aria-pressed','true')
        apply.tap()
        page.wait_for_function("""id=>window.__hubQA.model.heroSkins[id]==='nexus-mantle-v1:'+id+':cross:swap'""",arg=hero)
        expect(apply).to_have_attribute('aria-pressed','true')
        if opts.output:room.screenshot(path=opts.output/(hero+'-mix-'+str(width)+'.png'))
        button=room.locator('.expedition-actions button')
        still=room.locator('canvas').first.evaluate('c=>c.toDataURL()')
        button.tap()
        page.wait_for_function("before=>document.querySelector('.expedition-room .expedition-line canvas').toDataURL()!==before",arg=still)
        button.tap()
        apply.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'two silhouettes, four poses, motion, equipment and removal OK',flush=True)
        page.close()
    browser.close()
