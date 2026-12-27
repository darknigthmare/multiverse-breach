"""Play the fourth costume in the compiled wardrobe and inspect each live pose."""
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
                            ('nyra_vale',390,'fr'),('bramm_treize',1280,'en'),('ysolde_quarz',390,'fr')]:
        page=browser.new_page(viewport=dict(width=width,height=920),has_touch=True,
                              reduced_motion='reduce' if width==320 else 'no-preference')
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.set_default_timeout(45000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&palette='+hero+'&lang='+lang,
                  wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        expect(detail.locator('.outfit-motion')).to_have_count(4)
        card=detail.locator('.character-wardrobe__card').filter(has=page.locator('[data-series="midnight"]'))
        card.scroll_into_view_if_needed()
        expect(card.locator('.character-wardrobe__ownership')).to_have_count(0)
        card.locator('img').evaluate('async e=>{await e.decode(); if(e.naturalWidth!==240) throw Error(e.src)}')
        apply=card.locator('button').last
        apply.tap()
        page.wait_for_function("id=>window.__hubQA.model.heroSkins[id]==='nexus-outfit-v1:minuit-'+id",arg=hero)
        expect(apply).to_have_attribute('aria-pressed','true')
        for pose in ['run','attack','defense','special','hit','jump','dead','special']:
            card.locator('select').select_option(pose)
            page.wait_for_function("""()=>{
              const c=document.querySelector('[data-series="midnight"] canvas');
              if(!c)return false;
              const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
              return data.filter((v,i)=>i%4===3&&v>90).length>1200;
            }""")
        assert card.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        play=card.locator('[data-series="midnight"] button')
        if width==320:
            expect(play).to_have_count(0)
        else:
            before=card.locator('canvas').evaluate('c=>c.toDataURL()')
            play.tap()
            page.wait_for_function("""before=>document.querySelector('[data-series="midnight"] canvas').toDataURL()!==before""",arg=before)
            play.tap()
        if opts.output:
            card.screenshot(path=opts.output/(hero+'-minuit.png'))
        apply.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'four outfits, eight poses, equipment and removal OK',flush=True)
        page.close()
    browser.close()
