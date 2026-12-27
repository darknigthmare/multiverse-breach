"""Verify that the illustrated sector sheet exports the actual in-game layers."""
import argparse
from base64 import b64decode
from io import BytesIO
from pathlib import Path
from shutil import which
from urllib.parse import urlencode

from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
args=parser.parse_args()
if args.out:args.out.mkdir(parents=True,exist_ok=True)
base='http://127.0.0.1/promenades.html'
errors=[]
def local(route):
    if route.request.url.split('?')[0]==base:
        route.fulfill(path=root/'docs/bible/promenades.html',content_type='text/html; charset=utf-8')
    else:
        errors.append(route.request.url);route.abort()

def grab(p,selector):
    with p.expect_download() as job:p.locator(selector).click()
    data=job.value.path().read_bytes()
    job.value.delete()
    return data

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for width,height,world,lang in [
        (1280,790,'Thalassa Mnémique','fr'),(844,390,'Halo','en'),
        (390,844,'Naruto Shippuden','fr'),(320,620,'28 Days Later','en')]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(10000)
        p.route('**/*',local)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(base+'?'+urlencode(dict(world=world,driver='neris_vale',suit='cross',traverse=1,lang=lang)))
        ui=p.locator('.street-plate')
        ui.locator(':scope > summary').tap()
        expect(ui.locator('.street-choices button')).to_have_count(9)
        for west in [False,True]:
            if west:p.locator('[data-post-turn]').tap()
            expect(p.locator('.post-run')).to_have_attribute('data-post-west',str(west).lower())
            options=ui.locator('.street-choices button')
            options.nth(1).focus()
            options.nth(1).click()
            p.keyboard.press('ArrowRight')
            expect(options.nth(2)).to_have_attribute('aria-pressed','true')
            expect(p.locator('.post-run')).to_have_attribute('data-post-state','ready')
            if not west:
                p.locator('[data-post-cycle]').click()
            else:
                p.locator('[data-hike-effects]').click()
            sheets={}
            if width==1280:
                p.locator('.ridge-export summary').click()
                for part in ('fronts','walkway'):
                    data=grab(p,'[data-post-layer='+part+']')
                    sheets[part]=Image.open(BytesIO(data)).convert('RGBA')
                p.locator('.ridge-export summary').click()
            notes=grab(p,'[data-plate-text]').decode().split('\n\n')
            assert len(notes)==9 and len(set(notes))==9,(world,west)
            for k,brief in enumerate(notes):
                options.nth(k).click()
                expect(ui.locator('[data-plate-brief]')).to_have_text(brief)
                direction=('Return' if lang=='en' else 'Retour') if west else ('Outbound' if lang=='en' else 'Aller')
                assert direction in brief.split('\n')[0]
                if width==1280 or k==3:
                    for part in ('fronts','walkway'):
                        ui.locator('[data-plate-view='+part+']').click()
                        data=grab(p,'[data-plate-file='+part+']')
                        with Image.open(BytesIO(data)) as img:
                            assert img.size==(432,540) and img.getchannel('A').getextrema()==(0,255)
                            if width==1280:
                                target=sheets[part].crop((432*k,0,432*(k+1),540))
                                assert img.convert('RGBA').tobytes()==target.tobytes(),(part,k,west)
                            actual=ui.locator('.street-cut').evaluate("c=>c.toDataURL().split(',')[1]")
                            assert b64decode(actual)==data,(part,k,west)
            options.nth(4 if not west else 3).click()
            ui.locator('[data-plate-view=all]').tap()
            for item in ui.locator('.street-readings summary').all():item.click()
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(world,width)
            assert ui.evaluate('e=>[...e.querySelectorAll("button,summary")].every(b=>b.offsetHeight>=44&&b.offsetWidth>=44)')
            if args.out:
                ui.screenshot(path=args.out/f'secteurs-{width}-{int(west)}.png')
            assert not errors,errors[:2]
        for k in range(9):
            options.nth(k).tap()
            if ui.locator('.street-swap').count():
                ui.locator('.street-swap').tap()
                expect(options.nth(k)).to_have_attribute('aria-pressed','true')
                expect(p.locator('.post-run')).to_have_attribute('data-post-west','false')
                expect(ui.locator('.street-swap')).to_have_count(0)
                break
        else: raise AssertionError(world)
        assert not errors,errors[:2]
        p.close()
        print(width,lang,world,'· both directions, nine briefs, transparent layers and key isolation OK',flush=True)
    browser.close()
