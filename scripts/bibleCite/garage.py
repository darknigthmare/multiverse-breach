"""Rendered workshop comparison and transparent PNG sheet in both languages."""
from pathlib import Path
from shutil import which
import sys
import struct
from playwright.sync_api import sync_playwright,expect

html=(Path(__file__).resolve().parents[2]/'docs/bible/garage.html').read_bytes()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for width,height in [(1280,920),(390,844),(320,620)]:
        page=browser.new_page(viewport=dict(width=width,height=height),offline=True)
        page.set_default_timeout(6000)
        page.on('pageerror',lambda e: (errors.append(str(e)),print(str(e),flush=True)))
        page.route('http://localhost/garage.html*',lambda r:r.fulfill(body=html,content_type='text/html'))
        page.goto('http://localhost/garage.html?world=Halo')
        expect(page.locator('#world')).to_have_value('Halo')
        page.locator('#world').select_option('')
        assert page.locator('.choice').first.locator('option').count()==1912
        if width==1280:
            page.locator('.choice').first.select_option(index=17)
            page.locator('.choice').last.select_option(index=77)
        else:
            page.locator('#query').fill('regina')
        if len(sys.argv)>1:page.screenshot(path=f'{sys.argv[1]}-{width}.png',full_page=True)
        for i in [2,3,4,5,6,7,0,1]:
            page.locator('#next').click()
            expect(page.locator('#angles')).to_have_value(str(i))
            assert page.evaluate("""() => [...document.querySelectorAll('article:not([hidden])')].every(card=>{
                const read=el=>el.getContext('2d').getImageData(0,0,128,128).data;
                const current=read(card.querySelector('.stage canvas'));
                const thumb=read(card.querySelector('[aria-pressed=true] canvas'));
                return current.some(n=>n>0) && current.every((n,i)=>n===thumb[i]);
            })""")
        page.locator('#lang').click()
        with page.expect_download() as downloaded:
            page.locator('.png').first.click()
        body=downloaded.value.path().read_bytes()
        assert struct.unpack('>II',body[16:24])==(1024,128)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        page.locator('#query').fill('!!!!!!!')
        expect(page.locator('#none')).to_be_visible()
        page.locator('#query').fill('regina')
        page.locator('#query').fill('')
        assert page.locator('.choice').first.input_value()!=page.locator('.choice').last.input_value()
        page.close()
        print(width,'rotation, thumbnails, PNG download OK',flush=True)
    browser.close()
    assert not errors,errors[:5]
