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
    for hero,width,lang in [('arca_nova',1280,'fr'),('nyra_vale',390,'fr'),('harry',320,'en')]:
        page=browser.new_page(viewport=dict(width=width,height=900),has_touch=True,reduced_motion='reduce')
        page.on('pageerror',lambda e: (errors.append(str(e)),print(e.stack[:180])))
        page.set_default_timeout(12000)
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&trim=expedition&palette='+hero+'&lang='+lang,wait_until='domcontentloaded')
        detail=page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        room=detail.locator('.inlay-room')
        apply=room.locator('[data-inlay-wear]')
        seen=set()
        for key in ['nexus','cross','expedition','nocturne','commando','convergence']:
            room.locator('[data-inlay="'+key+'"]').tap()
            page.wait_for_function("""() => {
              const images=[...document.querySelectorAll('.inlay-looks canvas')].map(c=>
                c.getContext('2d').getImageData(0,0,c.width,c.height).data);
              return images.length===2 && images[0].some((v,i)=>v!==images[1][i])
                && images[0].every((v,i)=>i%4!==3 || v===images[1][i]);
            }""")
            seen.add(room.locator('canvas').last.evaluate('c=>c.toDataURL()'))
            if key in ['nexus','cross','expedition']:
                apply.tap()
                page.wait_for_function("""([id,key])=>window.__hubQA.model.heroSkins[id]?.endsWith(':inlay-'+key)""",arg=[hero,key])
                if key=='cross' and opts.output:room.screenshot(path=opts.output/(hero+'-cross.png'))
            else:expect(apply).to_be_disabled()
            assert room.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        assert len(seen)==6,(hero,len(seen))
        room.locator('[data-inlay="expedition"]').tap()
        room.locator('select').select_option('run')
        room.locator('.inlay-motion button').tap()
        expect(room.locator('.inlay-motion button')).to_have_attribute('aria-pressed','true')
        room.locator('.inlay-motion button').tap()
        if opts.output:room.screenshot(path=opts.output/(hero+'-expedition.png'))
        apply.tap()
        page.wait_for_function('id=>window.__hubQA.model.heroSkins[id]===null',arg=hero)
        assert page.evaluate("window.__hubQA.changes.every(row=>row.key==='heroSkins')")
        assert not errors,errors[:5]
        print(hero,width,'six previews, three equips, lock and removal OK',flush=True)
        page.close()
    page=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,reduced_motion='reduce')
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_default_timeout(12000)
    page.goto(opts.url.rstrip('/')+'/scripts/fixtures/hub-workspaces.html?tab=roster&trim=badge&palette=masterchief&lang=en',wait_until='domcontentloaded')
    detail=page.locator('details[data-hero="masterchief"]')
    detail.locator('summary').first.tap()
    detail.locator('.character-wardrobe summary').first.tap()
    select=detail.locator('.inlay-extras select')
    button=detail.locator('[data-inlay-wear]')
    select.select_option(index=2)
    expect(button).to_be_disabled()
    select.select_option(index=1)
    expect(button).to_be_enabled()
    button.tap()
    page.wait_for_function("() => window.__hubQA.model.heroSkins.masterchief.includes(':inlay-badge-')")
    button.tap()
    page.wait_for_function("() => window.__hubQA.model.heroSkins.masterchief===null")
    assert not errors,errors[:5]
    print('390 archive badge lock, equip and removal OK',flush=True)
    page.close()
    browser.close()
