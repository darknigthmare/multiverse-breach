"""Exercise the actual export buttons and verify sprite sheets without a server."""
import argparse
from contextlib import nullcontext
import io
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED

from PIL import Image,ImageChops,ImageStat
from playwright.sync_api import sync_playwright,expect

arg=argparse.ArgumentParser(description=__doc__)
arg.add_argument('--shots',type=Path)
arg.add_argument('--archive',type=Path)
args=arg.parse_args()
if args.shots:args.shots.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[2]
url='http://127.0.0.1/bestiaire.html?world=Meridian%20Clockwork'
variants=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport=dict(width=1280,height=950),reduced_motion='reduce')
    p.set_default_timeout(12000)
    p.route('**/*',lambda r:r.fulfill(path=root/'docs/bible/bestiaire.html',content_type='text/html; charset=utf-8')
            if r.request.url==url else r.abort())
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.goto(url)
    expect(p.locator('#enemy-world option')).to_have_count(525)
    expect(p.locator('[data-form]')).to_have_count(10)
    atelier=p.locator('#atelier')
    def export(kind):
        with p.expect_download() as downloaded:
            p.locator('[data-export='+kind+']').click()
        file=downloaded.value
        data=file.path().read_bytes()
        file.delete()
        return data
    def read_image(data):
        with Image.open(io.BytesIO(data)) as img:
            assert img.mode=='RGBA'
            return img.copy()
    p.locator('[data-form=hunt]').click()
    p.locator('#enemy-phase').select_option('fire')
    p.locator('#enemy-play').click()
    p.wait_for_function('document.querySelector("#atelier input[type=range]").value>1')
    p.locator('input[type=range]').fill('6')
    expect(p.locator('#enemy-play')).to_have_attribute('aria-pressed','false')
    for w,h in [(1280,950),(844,390),(390,844),(320,688)]:
        p.set_viewport_size(dict(width=w,height=h))
        assert p.evaluate('document.documentElement.scrollWidth-innerWidth')<=1,w
        assert read_image(export('cell')).size==(192,336)
        if args.shots:atelier.screenshot(path=args.shots/('atelier-'+str(w)+'.png'))
    p.set_viewport_size(dict(width=1280,height=950))
    p.locator('#enemy-night').click()
    dusk=read_image(export('cell'))
    p.locator('#enemy-night').click()
    assert dusk.tobytes()!=read_image(export('cell')).tobytes()
    ids=p.locator('[data-form]').evaluate_all('a=>a.map(e=>e.dataset.form)')
    with ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=3) if args.archive else nullcontext() as z:
        for actor in ids:
            p.locator('[data-form='+actor+']').click()
            shield=p.locator('#enemy-shield')
            for active in ([False,True] if shield.count() else [False]):
                if shield.count() and (shield.get_attribute('aria-pressed')=='true')!=active:shield.click()
                spec=json.loads(export('data'))
                assert spec['id']==actor and spec['enemy']['shieldActive']==active
                assert spec['cell']['core']==[96,128] and spec['columns']==8 and len(spec['rows'])==5
                folder=actor+('-bouclier' if active else '')
                layers={}
                for name in ['all',*spec['layers']]:
                    p.locator('#enemy-layer').select_option(name)
                    data=export('atlas')
                    sheet=layers[name]=read_image(data)
                    assert sheet.size==(1536,1680)
                    for row in range(5):
                        unique=set()
                        for col in range(8):
                            x=col*192;y=row*336
                            frame=sheet.crop((x,y,x+192,y+336))
                            a,b,c,d=frame.getbbox()
                            assert a>=2 and b>=2 and c<=190 and d<=334,(actor,name,row,col,(a,b,c,d))
                            if name=='all':
                                assert frame.getpixel((96,128))[3]==255
                                unique.add(frame.tobytes())
                        if name=='all':assert len(unique)==8,(actor,row,len(unique))
                    if z:z.writestr(folder+'/'+name+'.png',data)
                mix=layers['wake']
                for name in ['frame','armour','signal']:mix=Image.alpha_composite(mix,layers[name])
                # Compare over an opaque background. Pre-multiplication can
                # change low alpha channel RGB by a few rounding units.
                cover=Image.new('RGBA',mix.size,(16,32,56,255))
                a,b=(Image.alpha_composite(cover,img).convert('RGB') for img in (mix,layers['all']))
                mean=max(ImageStat.Stat(ImageChops.difference(a,b)).mean)
                assert mean<.5,(actor,mean)
                spec['folder']=folder
                variants.append(spec)
                print(folder,'40 poses, layers, bounds and core OK',round(mean,4),flush=True)
        assert not errors,errors[:1]
        assert len(variants)==15
        if z:
            z.writestr('index.json',json.dumps(variants,ensure_ascii=False,indent=2))
            z.writestr('LIRE.txt',"""Multiverse Breach — Entités de la Trame
Dix formes et cinq présentations avec bouclier. Le Champion sans gardien est une coque de référence.
Une planche de 8 colonnes et 5 lignes par calque. Cellules de 192 × 336 px. Pivot du noyau à 96, 128.
Superposer wake (propulseurs), frame (châssis), armour (armure), signal. Le fichier all est déjà assemblé.
Lignes dans l’ordre — patrouille, préparation du tir, impact, reprise, fissures.
La charge suit le délai de l’attaque. Les huit poses d’impact occupent huit pas à 60 Hz. La reprise dure quatorze pas.
Ces images sont indépendantes du terrain, du champ de protection, des jauges et du marquage au sol.
""")
    browser.close()
if args.archive:
    with ZipFile(args.archive) as z:
        assert len(z.namelist())==77 and z.testzip() is None
        print(args.archive,len(z.namelist()),args.archive.stat().st_size)
