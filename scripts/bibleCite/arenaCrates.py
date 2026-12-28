"""Check the arena atlas in Chromium. Export one site or all 24 original sites."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path
from shutil import which
from tempfile import TemporaryDirectory
from urllib.parse import urlencode
from xml.etree import ElementTree
from zipfile import ZipFile, ZIP_DEFLATED
import json
import struct
import subprocess

from PIL import Image
from playwright.sync_api import sync_playwright, expect


ROOT = Path(__file__).resolve().parents[2]
URL = 'http://127.0.0.1/bible/extinction.html'
BOOK = ROOT / 'docs/bible/extinction.html'
ORIGINALS = """
import {originalHorizons} from './src/game/originalHorizons.js';
console.log(JSON.stringify(Object.entries(originalHorizons).map(([name,s])=>[name,s.key])));
"""
SIZES = [(1280,920),(390,844),(844,390),(320,620)]


def catalogue():
    data = subprocess.check_output(['node','--input-type=module','-e',ORIGINALS],cwd=ROOT,text=True)
    return json.loads(data)


def take(page, kind):
    with page.expect_download(timeout=90000) as f:
        page.locator('[data-save="'+kind+'"]').click()
    item=f.value
    assert item.suggested_filename.endswith('.'+kind)
    data=item.path().read_bytes()
    item.delete()
    return data


def verify(contents, world, separate):
    with ZipFile(BytesIO(contents)) as z:
        names=z.namelist()
        assert z.testzip() is None and len(set(names))==len(names)
        assert all('/' not in f and '\\' not in f for f in names)
        survey=json.loads(z.read('arene.json'))
        assert survey['world']==world and len(survey['street'])==14
        assert {k['number'] for k in survey['street']}==set(range(1,15))
        plan=ElementTree.fromstring(z.read('plan.svg'))
        assert len(plan.findall('.//*[@data-lot]'))==28
        for attachment,raw in separate.items():
            assert z.read(attachment)==raw, (world,attachment)
        model=z.read('arene.glb')
        magic,version,length,jlen=struct.unpack_from('<4sIII',model)
        assert magic==b'glTF' and version==2 and length==len(model)
        gltf=json.loads(model[20:20+jlen])
        assert len(gltf['cameras'])==16 and len(gltf['animations'])==1
        assert gltf['animations'][0]['channels'][0]['target']['path']=='rotation'
        assert gltf['scenes'][0]['extras']['world']==world
        assert all(any(obj['name']==n for obj in gltf['nodes']) for n in ('Terrain','Rue','Belvédère'))
        base=28+jlen
        for src in gltf['images']:
            buf=gltf['bufferViews'][src['bufferView']]
            start=base+buf.get('byteOffset',0)
            raw=model[start:start+buf['byteLength']]
            name=src['name']
            assert z.read(name if name.endswith('.png') else name+'.png')==raw
            with Image.open(BytesIO(raw)) as im:
                im.verify()
        margins=[]
        for i in range(1,15):
            with Image.open(BytesIO(z.read(f'rue-{i:02}.png'))) as im:
                assert im.size==(1280,720) and im.mode=='RGBA'
                x,y,r,b=im.getchannel('A').getbbox()
                margins.append(min(x,y,1280-r,720-b))
        assert min(margins)>=24, (world,margins)
        return model,{**survey['geometry'],'world':world,'maps':len(gltf['images']),
            'cameras':len(gltf['cameras']),'margin':min(margins),'files':len(names)}


def site(browser,out,name,key,index,check):
    width,height=SIZES[index%4]
    page=browser.new_page(viewport={'width':width,'height':height},accept_downloads=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
    page.route('**/*',lambda r:r.fulfill(path=BOOK,content_type='text/html') if r.request.url.startswith(URL) else r.abort())
    page.set_default_timeout(30000)
    params={'lot':1,'engine':'cpu','world':name,'sky':['dusk','day','dawn','night'][index%4]}
    page.goto(URL+'?'+urlencode(params))
    slot=page.locator('#field-number')
    expect(slot).to_have_value('1')
    expect(page.locator('#field-number option')).to_have_count(14)
    expect(page.locator('#pause')).to_contain_text('Reprendre')
    expect(page.locator('#classic')).to_have_attribute('aria-pressed','true')
    separate={}
    if check:
        panel=page.locator('#field-kit')
        panel.screenshot(path=out/(key+'-plan.png'))
        assert not page.evaluate('document.documentElement.scrollWidth>innerWidth+1')
        page.locator('#field-prev').click()
        expect(slot).to_have_value('14')
        page.locator('#field-next').click()
        expect(slot).to_have_value('1')
        narrow=page.locator('#field-pages').is_visible()
        if narrow:
            page.locator('#field-show-key').click()
        page.locator('#field-plan #name-6').click()
        expect(slot).to_have_value('6')
        if narrow:
            page.locator('#field-show-plan').click()
        page.locator('#field-plan #lot-3').click()
        expect(slot).to_have_value('3')
        slot.select_option('1')
        page.locator('#quarters').uncheck()
        expect(page.locator('#field-capture')).to_be_hidden()
        page.locator('#quarters').check()
        expect(slot).to_have_value('1')
        for path,kind in [('rue-01.png','png'),('plan.svg','svg'),('arene.glb','glb')]:
            separate[path]=take(page,kind)
    raw=take(page,'zip')
    assert not errors, (name,errors[:2])
    page.close()
    model,summary=verify(raw,name,separate)
    folder=out/'models'
    folder.mkdir(exist_ok=True)
    (folder/(key+'.glb')).write_bytes(model)
    return raw,{**summary,'key':key,'width':width,'height':height,'sky':params['sky']}


def run(args):
    targets=catalogue()
    if args.world:
        targets=[(name,key) for name,key in targets if name==args.world]
        if not targets:
            raise ValueError('Choose an original world')
    args.output.parent.mkdir(exist_ok=True,parents=True)
    with TemporaryDirectory() as tmp, sync_playwright() as sync:
        out=args.work or Path(tmp)
        out.mkdir(exist_ok=True,parents=True)
        browser=sync.chromium.launch(executable_path=args.chromium,
            args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
        rows=[]
        with ZipFile(args.output,'w',compression=ZIP_DEFLATED,compresslevel=6) as archive:
            for index,(name,key) in enumerate(targets):
                raw,summary=site(browser,out,name,key,index,index<4)
                rows.append(summary)
                with ZipFile(BytesIO(raw)) as source:
                    for part in source.namelist():
                        archive.writestr((key+'/' if not args.world else '')+part,source.read(part))
                print(index+1,len(targets),summary,flush=True)
            data=json.dumps(rows,ensure_ascii=False,indent=2)+'\n'
            (out/'report.json').write_text(data,encoding='utf-8')
            if not args.world:
                archive.writestr('index.json',data)
        browser.close()
    with ZipFile(args.output) as z:
        assert not z.testzip()
        print(len(z.filelist),'files',args.output.stat().st_size,'bytes',flush=True)


if __name__=='__main__':
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('--world')
    parser.add_argument('--chromium',default=which('chromium'))
    parser.add_argument('--output',type=Path,required=True)
    parser.add_argument('--work',type=Path)
    run(parser.parse_args())
