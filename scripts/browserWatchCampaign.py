"""Run The Watch in the full HubScreen via the mission-directory fixture."""
from pathlib import Path
from shutil import which
import argparse
import json
import subprocess
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:4823')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
routes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {watchTrial} from './scripts/fixtures/watchTrial.mjs';
import {watchRoute} from './scripts/fixtures/watchRoute.mjs';
import {watchPlan} from './src/game/watchCampaign.js';
console.log(JSON.stringify(['Halo','Neon Requiem'].map(world=>{
  const plan=watchPlan(world);
  return [watchRoute(plan,0),watchRoute(plan,1),watchTrial(plan,0)];
})));
"""],cwd=Path(__file__).resolve().parents[1]))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for i,(world,width,height,lang) in enumerate([('Halo',1280,880,'fr'),('Neon Requiem',390,844,'en')]):
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(12000)
        errors=[]
        p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack[:380],flush=True)))
        p.goto(opts.url+'/scripts/fixtures/mission-directory.html?route=originalWorlds&lang='+lang,wait_until='domcontentloaded')
        p.locator('.mission-view-hero-content button').first.click()
        p.locator('[data-watch-open]').click()
        d=p.locator('dialog[data-watch]')
        expect(d).to_be_visible()
        print('accessible',d.locator('[data-watch-world] option').count(),flush=True)
        d.locator('[data-watch-world]').select_option(world)
        d.locator(f'[data-watch-route="{1-i}"]').tap()
        if opts.output:p.screenshot(path=opts.output/f'watch-{width}.png')
        def complete(orders):
            for action,k in orders:
                if k is not None:d.locator(f'[data-watch-marker="{k}"]').tap()
                d.locator(f'[data-watch-order={action}]').tap()
            d.locator('[data-watch-claim]').tap()
            d.locator('[data-watch-home]').tap()
        complete(routes[i][1-i])
        d.locator('[data-watch-slot="0"]').tap()
        d.locator('[data-watch-slot="0"]').tap()
        p.keyboard.press('Escape')
        expect(d).to_have_count(0)
        p.locator('[data-watch-open]').click()
        expect(d.locator('[data-watch-slot="0"]')).to_have_attribute('aria-pressed','true')
        assert p.evaluate("""world=>{
          const {model,launches,initial}=window.__missionDirectoryQA;
          return model.activityProgress.watchModule.world===world && model.gold===initial.gold && !launches.length;
        }""",world)
        # Unequip the module to use the second route's stock solution.
        d.locator('[data-watch-slot="0"]').tap()
        d.locator(f'[data-watch-route="{i}"]').tap()
        complete(routes[i][i])
        d.locator('[data-watch-academy]').tap()
        d.locator('[data-watch-trial="0"]').tap()
        complete(routes[i][2])
        choice=d.locator('[data-watch-module="0"] [data-watch-choice="1"]')
        choice.tap()
        d.locator('[data-watch-wear="0"]').tap()
        p.keyboard.press('Escape')
        expect(d).to_have_count(0)
        p.locator('[data-watch-open]').click()
        d.locator('[data-watch-academy]').tap()
        expect(choice).to_have_attribute('aria-pressed','true')
        assert p.evaluate('''world=>{
          const {model,launches,initial}=window.__missionDirectoryQA;
          return model.activityProgress.watchTrials[world][0].choice===1 &&
            model.activityProgress.watchModule.world===world && model.gold===initial.gold && !launches.length;
        }''',world)
        d.locator('[data-watch-base]').tap()
        d.locator('[data-watch-route="0"]').tap()
        d.locator('[data-watch-marker="0"]').tap()
        d.locator('[data-watch-order=skill]').tap()
        expect(d.locator('[data-watch-order=skill]')).to_be_disabled()
        if opts.output:p.screenshot(path=opts.output/f'watch-skill-{width}.png')
        d.locator('[data-watch-undo]').tap()
        expect(d.locator('[data-watch-order=skill]')).to_be_enabled()
        print(world,'real hub, both routes, gear, mastery, reopen, skill and undo OK',flush=True)
        assert not errors,errors[:3]
        p.close()
    browser.close()
