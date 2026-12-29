#!/usr/bin/env python3
"""Check real field-item rendering with unchanged menu illustrations."""
import argparse,hashlib,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];GALLERY=ROOT/'docs/dev/art-review'
def run(args):
    data=json.loads((GALLERY/'continuous/oc-props.json').read_text())
    rows=[r for r in data['entries'] if r.get('candidate')]
    sources={r['itemId']:GALLERY/r['old']['src'] for r in rows}
    code={p:(ROOT/p).read_bytes() for p in ['src/game/originalPickupSprites.js','src/game/spriteAssets.js','src/game/renderer.js','src/components/GameCanvas.jsx']}
    args.output.mkdir(parents=True,exist_ok=True);results=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        for width,height in [(1280,920),(390,844)]:
            context=browser.new_context(viewport={'width':width,'height':height});page=context.new_page();errors=[];bad=[];external=[]
            def serve(route):
                identity=Path(urlparse(route.request.url).path).stem
                if identity in sources:route.fulfill(path=str(sources[identity]),content_type='image/png')
                else:route.abort()
            page.route('**/images/oc-worlds/v2/neon_requiem/items/*.png*',serve)
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
            page.on('request',lambda r:external.append(r.url) if urlparse(r.url).hostname not in ['127.0.0.1','localhost'] else None)
            page.goto(args.url,wait_until='networkidle',timeout=120000)
            expect(page.locator('html')).to_have_attribute('data-ready','true',timeout=60000)
            proof=page.evaluate('window.pickupProof');assert proof['catalogUnchanged'];assert len(proof['measurements'])==3
            for item in proof['measurements']:
                assert item['drawn'] and item['legacyDrawn'],item
                assert all(a<=8 for a in item['corners']),item
                assert item['oldCorners']==[255]*4,item
                assert item['visible']>100,item
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert not errors,errors
            assert not bad,bad
            assert not external,external
            page.screenshot(path=str(args.output/f'pickups-{width}.png'))
            results.append({'viewport':[width,height],**proof,'javascriptErrors':errors,'httpErrors':bad,'externalRequests':external,'passed':True})
            context.close()
        browser.close()
    assert all((ROOT/p).read_bytes()==raw for p,raw in code.items())
    report={'scope':'Actual drawItemIcon helper/catalog at36and72logical pixels. Historical references served read-only from verified source copies. No full RPG/Fighter/Melee playthrough or1:1 approval.','codeSha256':{p:hashlib.sha256(raw).hexdigest() for p,raw in code.items()},'viewports':results,'complete':True}
    (args.output/'pickup-renderer.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--url',required=True);p.add_argument('--output',type=Path,required=True);run(p.parse_args())
