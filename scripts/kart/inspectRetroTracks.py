"""Drive actual lessons, then inspect the same circuit on the replay timeline."""
import argparse
import base64
from pathlib import Path
from shutil import which
from urllib.parse import quote

from playwright.sync_api import sync_playwright,expect

arg=argparse.ArgumentParser(description=__doc__)
arg.add_argument('--output',type=Path,required=True)
arg.add_argument('--sample',type=int,default=5)
opts=arg.parse_args()
opts.output.mkdir(parents=True,exist_ok=True)
root=Path(__file__).resolve().parents[2]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),args=['--disable-gpu'])
    page=browser.new_page(viewport=dict(width=1280,height=960),reduced_motion='reduce')
    page.set_default_timeout(12000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack))
    page.route('**/*',lambda r:r.fulfill(path=root/'docs/bible/pilotage.html',content_type='text/html; charset=utf-8')
               if 'pilotage.html' in r.request.url else r.abort())
    circuits=[('Thalassa Mnémique','ecluses',0),('Meridian Clockwork','horloge',1),
              ('Viridienne Ultime','racines',1),('The Aether Crown','cable',0),('Yomi no Kage','fleurs',0),
              ('Ilyr Concordat','verre',1),('The Drowned Testament','brise-lames',1),
              ('Infernum: Nine Pits','lave',1),('Nine Realms: Last Twilight','glace',1)]
    for name,file,target in circuits[:opts.sample]:
        page.goto('http://127.0.0.1/pilotage.html?world='+quote(name)+'&view=2d')
        school=page.locator('.kart-school')
        def check(phase):
            expect(school).to_have_attribute('data-phase',phase)
            assert not errors,errors[:1]
        def save(view):
            canvas=school.locator('canvas.ks-retro')
            data=canvas.evaluate('e=>e.toDataURL().split(",")[1]')
            (opts.output/(file+'-'+view+'.png')).write_bytes(base64.b64decode(data))
            return data
        check('ready')
        assert page.title().startswith(name),page.title()
        work=school.locator(f'[data-work="{target}"]')
        work.click()
        expect(work).to_have_attribute('aria-pressed','true')
        check('ready')
        before=save('depart')
        side=school.get_attribute('data-side')
        key='ArrowLeft' if side=='-1' else 'ArrowRight'
        school.focus()
        page.keyboard.down(key)
        check('drive')
        expect(school).to_have_attribute('data-mark','1',timeout=8000)
        page.keyboard.up(key)
        check('result')
        assert school.get_attribute('data-result')=='clear'
        end=int(school.get_attribute('data-frame'))
        scrub=school.locator('input[type=range]')
        def seek(k):
            scrub.fill(str(k))
            expect(school).to_have_attribute('data-frame',str(k))
        seek(0)
        assert before==save('depart'),name
        seek(end-40)
        approach=save('approche')
        seek(end-19)
        assert approach!=save('ouvrage'),name
        seek(end-40)
        assert approach==save('approche'),name
        print(name,end,'frames · rewind and scrub OK',flush=True)
    browser.close()
