#!/usr/bin/env python3
"""Verify native frames, old comparisons and measured floors locally."""
import argparse, hashlib, json, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

def run(args):
    gallery = args.root.resolve() / 'docs/dev/art-review'
    raw = (gallery / 'continuous-production.json').read_bytes()
    data = json.loads(raw)
    code = {name:(gallery/name).read_bytes() for name in ['production.html','production.css','production.js','runtime/continuousRuntime.js']}
    args.output.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(gallery)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    results = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True, executable_path=args.chromium, args=['--no-sandbox'])
            for width, height in [(1280,920),(390,844),(320,568),(568,320)]:
                context = browser.new_context(viewport={'width':width,'height':height})
                page = context.new_page()
                errors, bad, external = [], [], []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('response', lambda r: bad.append(r.url) if r.status >= 400 else None)
                page.on('request', lambda r: external.append(r.url) if urlparse(r.url).hostname not in ['127.0.0.1','localhost'] else None)
                page.goto(base+'production.html', wait_until='networkidle')
                expect(page.locator('#checkpoint')).to_contain_text(data['checkpoint'])
                expect(page.locator('#error')).to_be_hidden()
                expect(page.locator('.card')).to_have_count(min(12,data['totals']['currentCandidates']))
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width,'page overflow')
                page.screenshot(path=str(args.output/f'production-{width}.png'))
                check_roster(page)
                check_frames(page,data['entries'])
                check_history(page,data['entries'])
                check_runtime_receipt(page,data['entries'])
                check_floor(page,data['entries'])
                page.screenshot(path=str(args.output/f'floor-{width}.png'))
                assets = sorted({r['candidate']['src'] for r in data['entries'] if r.get('candidate')})
                decoded = page.evaluate('''async paths=>{let out=[];for(const path of paths){const i=new Image();i.src=path;await i.decode();out.push([path,i.naturalWidth,i.naturalHeight]);}return out}''',assets)
                assert all(w>0 and h>0 for _,w,h in decoded)
                assert not errors,errors
                assert not bad,bad
                assert not external,external
                results.append({'viewport':[width,height],'decodedImages':len(decoded),'realFrames':True,'oldVersionPersistent':True,'measuredMovement':True,'inputReset':True,'runtimeReceipts':True,'passed':True})
                context.close()
            browser.close()
        assert raw == (gallery/'continuous-production.json').read_bytes()
        assert all((gallery/name).read_bytes()==source for name,source in code.items()), 'review code changed during test'
        report={'checkpoint':data['checkpoint'],'manifestSha256':hashlib.sha256(raw).hexdigest(),'codeSha256':{name:hashlib.sha256(source).hexdigest() for name,source in code.items()},'viewports':results,'sourceUnchanged':True,'complete':True}
        (args.output/'continuous-browser.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
        print(json.dumps(report,ensure_ascii=False))
    finally: server.shutdown()

def check_roster(page):
    expect(page.locator('#coverage-rows tr')).to_have_count(0)
    page.locator('#coverage-panel > summary').click()
    expect(page.locator('#coverage-rows tr')).to_have_count(30)
    expect(page.locator('#coverage-count')).to_contain_text('1469 correspondances sur 4937')
    page.locator('#coverage-next').click()
    expect(page.locator('#coverage-page')).to_have_text('2 / 49')
    page.locator('#coverage-filter').select_option('all')
    expect(page.locator('#coverage-count')).to_contain_text('4937 correspondances sur 4937')
    page.locator('#coverage-search').fill('identité certainement inexistante 987654')
    expect(page.locator('#coverage-rows tr')).to_have_count(0)
    page.locator('#coverage-search').fill('')
    page.locator('#coverage-kind').select_option('worldBoss')
    expect(page.locator('#coverage-rows tr')).to_have_count(30)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'roster overflow'
    page.locator('#coverage-panel > summary').click()

def check_frames(page, rows):
    for lane in sorted({r['lane'] for r in rows}):
        page.locator('#lane').select_option(lane)
        count=sum(r['lane']==lane and bool(r.get('candidate')) for r in rows)
        expect(page.locator('.card')).to_have_count(min(12,count))
        expect(page.locator('#results')).to_contain_text(f'{count} propositions')
    page.locator('#lane').select_option('')
    page.locator('#status').select_option('blocked')
    expect(page.locator('.card')).to_have_count(min(12,sum(r['generation']['status']=='blocked' for r in rows)))
    page.locator('#status').select_option('generated')
    row=next(r for r in rows if r.get('candidate') and len(r.get('renderContract',{}).get('frames',[]))==4 and r.get('old'))
    page.locator('#search').fill(row['id'])
    expect(page.locator('.card')).to_have_count(1)
    page.locator('.card button').click()
    expect(page.locator('#bench-canvas')).to_have_attribute('data-item',row['id'])
    page.locator('#step').click()
    expect(page.locator('#bench-canvas')).to_have_attribute('data-frame','1')
    page.locator('#play').click()
    page.wait_for_function("document.querySelector('#bench-canvas').dataset.frame !== '1'")
    page.locator('#play').click()
    paused=page.locator('#bench-canvas').get_attribute('data-frame')
    page.wait_for_timeout(180)
    expect(page.locator('#bench-canvas')).to_have_attribute('data-frame',paused)
    page.locator('#old-version').check()
    expect(page.locator('#bench-status')).to_contain_text('Ancien fichier')
    expect(page.locator('#play')).to_be_disabled()
    page.wait_for_timeout(150)
    original=page.locator('#bench-canvas').evaluate('(c)=>c.toDataURL()')
    page.wait_for_timeout(80)
    assert original==page.locator('#bench-canvas').evaluate('(c)=>c.toDataURL()'), 'old image overwritten by RAF'
    page.reload(wait_until='networkidle')
    expect(page.locator('#old-version')).to_be_checked()
    page.locator('#old-version').uncheck()

def check_floor(page,rows):
    row=next(r for r in rows if r.get('candidateGeometry',{}).get('supportPolygon') and r.get('candidate'))
    page.locator('#search').fill(row['id'])
    page.locator('.card button').click()
    bench=page.locator('#bench-canvas')
    expect(bench).to_have_attribute('data-item',row['id'])
    expect(bench).to_have_attribute('data-moving-surface','true')
    bench.focus()
    start=float(bench.get_attribute('data-foot-x'))
    page.keyboard.down('ArrowRight')
    page.wait_for_timeout(180)
    page.keyboard.up('ArrowRight')
    page.locator('#pause-scene').click()
    expect(bench).to_have_attribute('data-paused','true')
    bench.focus()
    stopped=float(bench.get_attribute('data-foot-x'))
    page.keyboard.down('ArrowLeft')
    page.wait_for_timeout(100)
    assert abs(float(bench.get_attribute('data-foot-x'))-stopped)<.001,'pause did not stop movement'
    page.keyboard.up('ArrowLeft')
    page.locator('#pause-scene').click()
    expect(bench).to_have_attribute('data-paused','false')
    end=float(bench.get_attribute('data-foot-x'))
    assert end>start+.005,(start,end,'movement did not advance')
    bench.focus()
    before_hold=float(bench.get_attribute('data-foot-x'))
    page.keyboard.down('ArrowRight')
    page.wait_for_timeout(80)
    assert float(bench.get_attribute('data-foot-x'))>before_hold+.003,'held key never latched'
    page.locator('#search').focus()
    stopped=float(bench.get_attribute('data-foot-x'))
    page.wait_for_timeout(100)
    assert abs(float(bench.get_attribute('data-foot-x'))-stopped)<.001,'blur did not clear input'
    bench.focus()
    bench.dispatch_event('keydown',{'code':'ArrowRight','repeat':True})
    page.wait_for_timeout(100)
    assert abs(float(bench.get_attribute('data-foot-x'))-stopped)<.001,'repeat relatched input'
    page.keyboard.up('ArrowRight')

def check_runtime_receipt(page,rows):
    integrated=next((r for r in rows if r.get('runtimeIntegrated')),None)
    if not integrated:return
    page.locator('#search').fill(integrated['id'])
    page.locator('.card button').click()
    details=json.loads(page.locator('#bench-details').text_content())
    assert details['runtimeIntegrated'] is True
    assert details['canonicalFidelityApproved'] is False
    proof=page.locator('[data-runtime-proof]')
    expect(proof).to_have_attribute('data-runtime-proof',integrated['id'])
    response=page.request.get(proof.get_attribute('href'))
    assert response.ok and response.json()['complete']
    pending=next(r for r in rows if r.get('candidate') and not r.get('runtimeIntegrated') and r['category']=='sprite')
    page.locator('#search').fill(pending['id']);page.locator('.card button').click()
    expect(page.locator('[data-runtime-proof]')).to_have_count(0)
    assert json.loads(page.locator('#bench-details').text_content())['runtimeIntegrated'] is False

def check_history(page,rows):
    def versions(row):return [e for e in [*(row.get('attempts') or row.get('generationEvents') or []),*row.get('candidateHistory',[])] if e.get('candidate') and e['candidate']['sha256']!=row.get('candidate',{}).get('sha256')]
    for row in [next(r for r in rows if r['category']=='sprite' and versions(r)),next(r for r in rows if r['lane']=='stages' and versions(r))]:
        old=versions(row)[0]['candidate']
        page.locator('#search').fill(row['id'])
        page.locator('.card button').click()
        page.locator('#attempt-version').select_option('0')
        expect(page.locator('#bench-canvas')).to_have_attribute('data-source',old['src'])
        expect(page.locator('#play')).to_be_disabled()
        expect(page.locator('#bench-status')).to_contain_text('Tentative conservée')
        if row['lane']=='stages':expect(page.locator('#bench-canvas')).to_have_attribute('data-moving-surface','false')
        page.wait_for_timeout(80)
        expect(page.locator('#bench-canvas')).to_have_attribute('data-source',old['src'])
        page.locator('#attempt-version').select_option('')
    atlas=next(r for r in rows if r.get('candidate') and r.get('layout',{}).get('columns')==2 and len(r.get('renderContract',{}).get('frames',[]))==4)
    page.locator('#search').fill(atlas['id'])
    page.locator('.card button').click()
    page.locator('#step').click();page.locator('#step').click()
    expect(page.locator('#bench-canvas')).to_have_attribute('data-frame','2')
    assert atlas['renderContract']['frames'][2]['sourceRect']['y']>0
    page.reload(wait_until='networkidle')
    expect(page.locator('#bench-canvas')).to_have_attribute('data-item',atlas['id'])

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2])
    parser.add_argument('--output',type=Path,required=True)
    parser.add_argument('--chromium',default='/usr/bin/chromium')
    run(parser.parse_args())
