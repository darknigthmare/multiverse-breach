"""Equip sealed field suits through the real compiled roster. Check pose and save changes."""
import argparse
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5173')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:
    opts.output.mkdir(exist_ok=True,parents=True)
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for hero,width,lang in [('eira_solenne',1280,'fr'),('oryn_pell',390,'fr'),('mousse_noeud',320,'en'),
                            ('nyra_vale',844,'fr'),('bramm_treize',1280,'en'),('ysolde_quarz',390,'fr')]:
        page=browser.new_page(viewport=dict(width=width,height=1000),has_touch=True,
                              reduced_motion='reduce' if width==320 else 'no-preference')
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.set_default_timeout(22000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&palette='+hero+'&lang='+lang,
                  wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        workshop=detail.locator('[data-crossing-room="'+hero+'"]')
        expect(workshop.locator('.crossing-silhouette canvas')).to_have_count(2)
        expect(workshop.locator('.crossing-gear canvas')).to_have_count(2)
        assert workshop.evaluate('e=>[e,...e.querySelectorAll("article")].every(el=>el.scrollWidth<=el.clientWidth+1)')
        for kind in ['home','cross']:
            button=workshop.locator('[data-crossing="'+kind+'"]')
            button.tap()
            page.wait_for_function("([id,k])=>window.__hubQA.model.heroSkins[id]==='nexus-crossing-v1:'+id+':'+k",arg=[hero,kind])
            expect(button).to_have_attribute('aria-pressed','true')
            expect(workshop.locator('[aria-pressed="true"][data-crossing]')).to_have_count(1)
        poses=[]
        for pose in [0,1,2,3,5,6,7,4]:
            workshop.locator('[data-crossing-pose]').select_option(str(pose))
            values=workshop.locator('.crossing-silhouette canvas').evaluate_all("""all=>all.map(c=>{
              const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
              return data.filter((v,i)=>i%4===3&&v>90).length>1200?c.toDataURL():null;
            })""")
            assert values[0] and values[1] and values[0]!=values[1]
            poses.append(values[0])
        assert len(set(poses))==8
        play=workshop.locator('[data-crossing-play]')
        if width==320:
            expect(play).to_have_count(0)
        else:
            play.tap()
            page.wait_for_function("""a=>document.querySelector('[data-crossing-room="'+a[0]+'"] canvas').toDataURL()!==a[1]""",
                                   arg=[hero,poses[-1]])
            play.tap()
        if opts.output:
            workshop.locator('[data-crossing-pose]').select_option('0' if width<800 else '4')
            workshop.scroll_into_view_if_needed()
            workshop.screenshot(path=opts.output/(hero+'-passeurs.png'))
        for kind in ['home','cross']:
            drawer=workshop.locator('[data-fit="'+kind+'"]')
            preview=drawer.locator('xpath=..').locator('.crossing-silhouette canvas')
            original=preview.evaluate('c=>c.toDataURL()')
            drawer.locator('summary').tap()
            field=drawer.locator('[data-fit-code]')
            factory=field.input_value()
            target='12-04-3' if factory!='12-04-3' else '11-02-6'
            field.fill('12-13-5')
            expect(drawer.locator('[data-fit-apply]')).to_be_disabled()
            field.fill(target)
            drawer.locator('[data-fit-apply]').tap()
            expect(drawer.locator('summary b')).to_have_text(target)
            assert preview.evaluate('c=>c.toDataURL()')!=original
            key='multiverse-crossing-parts-v1:nexus-crossing-v1:'+hero+':'+kind
            assert page.evaluate('key=>localStorage.getItem(key)',key)==target
            drawer.locator('[data-fit-part="2"]').select_option('7')
            expect(field).to_have_value(target[:-1]+'8')
            assert drawer.evaluate('el=>el.scrollWidth<=el.clientWidth+1')
            drawer.locator('[data-fit-reset]').tap()
            expect(field).to_have_value(factory)
            assert page.evaluate('key=>localStorage.getItem(key)',key) is None
            assert preview.evaluate('c=>c.toDataURL()')==original
            drawer.locator('summary').tap()
        button.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'two variants, eight poses, equipment and removal OK',flush=True)
        page.close()
    browser.close()
