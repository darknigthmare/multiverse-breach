"""Portable fabric picker. Use a neutral reference panel, with no imported art."""
from pathlib import Path
from shutil import which
import argparse
from playwright.sync_api import sync_playwright,expect
parser=argparse.ArgumentParser()
parser.add_argument('--file',type=Path,default=Path(__file__).resolve().parents[2]/'docs/bible/costumes.html')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for hero,width in [('arca_nova',1270),('dallas',390),('nyra_vale',320)]:
        page=browser.new_page(viewport=dict(width=width,height=890),offline=True)
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.set_default_timeout(6000)
        page.route('http://localhost/costumes.html*',lambda route:route.fulfill(body=opts.file.read_bytes(),content_type='text/html'))
        page.goto('http://localhost/costumes.html#'+hero)
        expect(page.locator('#pieces select')).to_have_count(2)
        pick=page.locator('#pieces select').first
        n=pick.locator('option').count()
        assert n==35 if hero=='dallas' else n==6
        second=page.locator('#pieces canvas').last.evaluate('c=>c.toDataURL()')
        images=set()
        for i in range(n):
            pick.select_option(index=i)
            images.add(page.locator('#pieces canvas').first.evaluate('c=>c.toDataURL()'))
        assert len(images)==n
        assert second==page.locator('#pieces canvas').last.evaluate('c=>c.toDataURL()')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        if opts.output:page.locator('#pieces').screenshot(path=opts.output/(hero+'-guide.png'))
        assert not errors,errors[:5]
        print(hero,width,n,'distinct coupons',flush=True)
        page.close()
    browser.close()
