"""Upgrade a stock module, select its technique, equip, reload and use it."""
from pathlib import Path
from shutil import which
import json
import subprocess
import sys
from playwright.sync_api import sync_playwright,expect

repo=Path(__file__).resolve().parents[2]
html=(repo/'docs/bible/veilleurs.html').read_bytes()
guide=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {watchRoute} from './scripts/fixtures/watchRoute.mjs';
import {watchTrial} from './scripts/fixtures/watchTrial.mjs';
import {watchPlan} from './src/game/watchCampaign.js';
const p=watchPlan('Halo');
console.log(JSON.stringify({routes:[watchRoute(p,0),watchRoute(p,1)],trials:[watchTrial(p,0),watchTrial(p,1)]}));
"""], cwd=repo))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for width,height,lang in [(390,844,'fr'),(1280,790,'fr'),(320,620,'en'),(844,390,'en')]:
        p=browser.new_page(offline=True,has_touch=True,viewport=dict(width=width,height=height))
        p.on('pageerror',lambda e: (print(e.stack,flush=True),errors.append(str(e))))
        p.set_default_timeout(6000)
        p.route('http://localhost/veilleurs.html*',lambda r:r.fulfill(body=html,content_type='text/html'))
        p.goto(f'http://localhost/veilleurs.html?world=Halo&lang={lang}')
        def shot(name):
            if len(sys.argv)>1:
                p.screenshot(path=f'{sys.argv[1]}-{width}-{name}.png')
            assert p.locator('dialog').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
        def control(attr):
            return p.locator('[data-watch-'+attr+']')
        def play(orders):
            for action,k in orders:
                if k is not None:control(f'marker="{k}"').tap()
                control(f'order={action}').tap()
        expect(control('world')).to_have_value('Halo')
        control('academy').tap()
        expect(control('trial="0"')).to_be_disabled()
        control('base').tap()
        for i,orders in enumerate(guide['routes']):
            control(f'route="{i}"').tap()
            play(orders)
            control('claim').tap()
            control('home').tap()
            control(f'slot="{i}"').tap()
        p.locator('.wc-search select').first.select_option('trials')
        expect(control('world').locator('option')).to_have_count(1)
        control('trial="0"').tap()
        play([['brace',0],['brace',1]]+[['brace',None]]*5)
        expect(control('claim')).to_have_count(0)
        control('undo').tap()
        expect(control('drill')).to_be_visible()
        play([['brace',None]])
        control('home').tap()
        for i,orders in enumerate(guide['trials']):
            control(f'trial="{i}"').tap()
            p.keyboard.press('p')
            expect(control('drill')).to_have_count(0)
            p.keyboard.press('p')
            expect(control('order=skill')).to_have_count(0)
            play(orders[:2])
            if not i:shot('trial')
            play(orders[2:])
            control('claim').tap()
            control('home').tap()
            module=control(f'module="{i}"')
            expect(module.locator('[data-watch-choice="0"]')).to_have_attribute('aria-pressed','true')
            module.locator('[data-watch-choice="1"]').tap()
        control('wear="0"').tap()
        p.reload()
        p.locator('.wc-search select').first.select_option('trained')
        expect(control('wear="0"')).to_have_attribute('aria-pressed','true')
        choice=control('module="0"').locator('[data-watch-choice="1"]')
        expect(choice).to_have_attribute('aria-pressed','true')
        choice.scroll_into_view_if_needed()
        shot('workshop')
        control('base').tap()
        control('route="0"').tap()
        p.keyboard.press('1')
        p.keyboard.press('d')
        expect(control('order=skill')).to_be_disabled()
        p.keyboard.press('Backspace')
        expect(control('order=skill')).to_be_enabled()
        control('order=skill').tap()
        control('marker="1"').tap()
        expect(control('order=skill')).to_be_disabled()
        control('order=skill').scroll_into_view_if_needed()
        shot('skill')
        p.close()
        print(width,'two trials, timeout, choice, reload, D and undo OK',flush=True)
    assert not errors,errors[:4]
    browser.close()
