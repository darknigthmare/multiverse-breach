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
        expect(workshop.locator('canvas')).to_have_count(2)
        assert workshop.evaluate('e=>[e,...e.querySelectorAll("article")].every(el=>el.scrollWidth<=el.clientWidth+1)')
        for kind in ['home','cross']:
            button=workshop.locator('[data-crossing="'+kind+'"]')
            button.tap()
            page.wait_for_function("([id,k])=>window.__hubQA.model.heroSkins[id]==='nexus-crossing-v1:'+id+':'+k",arg=[hero,kind])
            expect(button).to_have_attribute('aria-pressed','true')
            expect(workshop.locator('[aria-pressed="true"][data-crossing]')).to_have_count(1)
        poses=[]
        for pose in [0,1,2,3,5,6,7,4]:
            workshop.locator('select').select_option(str(pose))
            values=workshop.locator('canvas').evaluate_all("""all=>all.map(c=>{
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
            workshop.locator('select').select_option('0' if width<800 else '4')
            workshop.scroll_into_view_if_needed()
            workshop.screenshot(path=opts.output/(hero+'-passeurs.png'))
        button.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'two variants, eight poses, equipment and removal OK',flush=True)
        page.close()
    browser.close()
