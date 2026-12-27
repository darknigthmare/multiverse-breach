"""Verify the offline FPS simulator and export the seven maps of each pilaster."""
import argparse
from base64 import b64decode
from contextlib import nullcontext
import io
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED

from PIL import Image, ImageStat
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--archive',type=Path)
parser.add_argument('--shots',type=Path)
parser.add_argument('--guide',type=Path,default=Path(__file__).resolve().parents[2]/'docs/bible/extinction.html')
parser.add_argument('--all',action='store_true')
args=parser.parse_args()
layers=['albedo','normal','occlusion','height','roughness','metal','emission']
if args.shots:
    args.shots.mkdir(exist_ok=True,parents=True)
url='http://127.0.0.1/extinction.html?maps&world=Mythos%20Primordia&sky=night'
def offline(route):
    if route.request.url!=url:route.abort()
    else:route.fulfill(content_type='text/html; charset=utf-8',path=args.guide)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),
        args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    errors=[]
    page=browser.new_page(viewport={'width':1280,'height':912})
    page.on('pageerror',lambda exc:errors.append(exc.stack))
    page.route('**/*',offline)
    page.goto(url)
    page.wait_for_function("document.querySelectorAll('#enamel a').length===7")
    assert page.locator('#panelLabel').text_content()=='Mythos Primordia'
    page.locator('#pause').click()
    assert page.locator('#sky').input_value()=='night'
    assert page.locator('html').get_attribute('data-game-effects')=='15'
    assert page.locator('#webgl').get_attribute('aria-pressed')=='true'
    assert page.locator('#status').get_attribute('data-fallback') is None
    with page.expect_download() as downloaded:
        page.locator('#enamel [data-channel="normal"]').click()
    assert downloaded.value.suggested_filename=='Mythos-Primordia-normal.png'
    for width in [1280,844,390,320]:
        page.set_viewport_size({'width':width,'height':860})
        page.locator('#workshop').scroll_into_view_if_needed()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
        if args.shots:
            page.locator('#workshop').screenshot(path=args.shots/f'atelier-fps-{width}.png')
    page.locator('#classic').click()
    page.select_option('#sky','dusk')
    assert page.locator('#webgl').get_attribute('aria-pressed')=='true'
    page.select_option('#quality','balanced')
    assert page.locator('html').get_attribute('data-game-quality')=='balanced'
    page.uncheck('#weather')
    assert page.locator('html').get_attribute('data-game-weather')=='0'
    page.select_option('#sky','')
    assert page.locator('html').get_attribute('data-game-effects')=='0'
    assert page.locator('#edges').is_disabled()
    assert not errors,errors[:1]
    page.close()
    print('Offline controls, sizes and PNG download OK',flush=True)
    # Use the same DOM and drawing code for the batch. The additional page
    # does not need to submit 525 playable scenes to the GPU.
    batch=browser.new_page()
    batch.on('pageerror',lambda exc:errors.append(exc.stack))
    batch.add_init_script('window.requestAnimationFrame=()=>0')
    batch.route('**/*',offline)
    batch.goto(url)
    batch.wait_for_function("document.querySelectorAll('#enamel a').length===7",polling=100)
    total=batch.locator('#world option').count()-1
    assert total==525
    index={}
    seen=set()
    with (ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else nullcontext()) as out:
        for i in range(total if args.all or out else 3):
            title,pngs=batch.evaluate("""i=>{
              const select=document.querySelector('#world');
              select.value=String(i);
              select.dispatchEvent(new Event('change'));
              const maps=Array.from(document.querySelectorAll('#enamel a'),a=>[a.dataset.channel,a.href.split(',')[1]]);
              return [document.querySelector('#panelLabel').textContent,Object.fromEntries(maps)];
            }""",i)
            assert title and title not in index and list(pngs)==layers,title
            folder=f'pilier-{i+1:03d}'
            index[title]=folder
            for key,source in pngs.items():
                data=b64decode(source)
                with Image.open(io.BytesIO(data)) as img:
                    assert img.size==(96,192)
                    assert 'A' not in img.getbands() or img.getchannel('A').getextrema()==(255,255)
                    assert max(ImageStat.Stat(img).var)>1,(title,key)
                    if key=='normal':
                        assert img.getchannel('B').getextrema()[0]>=127
                    if key=='albedo':
                        assert data not in seen,title
                        seen.add(data)
                if out:
                    out.writestr(folder+'/'+key+'.png',data)
            if len(seen)%100==0:print(len(seen),'panels',flush=True)
        if out:
            out.writestr('index.json',json.dumps(index,ensure_ascii=False,indent=2))
            out.writestr('LIRE.txt',"""Multiverse Breach · Émaux de la Zone d’Extinction
Chaque abri est ou ouest porte le motif local. Le fichier index.json relie chaque lieu à son dossier.
Les sept images de 96 × 192 pixels partagent les mêmes coordonnées de texture.
albedo donne la couleur en sRGB. Les autres cartes sont des données linéaires.
normal représente les normales en espace tangent, avec V dirigé vers le bas.
occlusion va du noir à la lumière, height du creux à la saillie, roughness du poli au mat.
metal indique les métaux et emission contrôle les zones lumineuses de l’albédo.
""")
    if args.archive:
        with ZipFile(args.archive) as z:
            assert len(z.namelist())==3677 and z.testzip() is None
    assert not errors,errors[:2]
    print('Distinct panels',len(index),'maps',len(index)*7)
    browser.close()
