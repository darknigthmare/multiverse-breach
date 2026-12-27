"""Exercise the standalone pattern book and inspect genuine downloads in Chromium."""
import argparse
import json
from pathlib import Path
import struct
import tempfile
import xml.etree.ElementTree as ET
import zipfile
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default='/usr/bin/chromium')
parser.add_argument('--out',type=Path)
o=parser.parse_args()
root=Path(__file__).resolve().parents[2]/'docs/bible'
if o.out:
    o.out.mkdir(exist_ok=True,parents=True)

def png(data,size):
    assert data[:8]==b'\x89PNG\r\n\x1a\n'
    assert struct.unpack('>II',data[16:24])==size
    assert data[25]==6  # RGBA

def svg(data,width,height,layers,frames):
    ns='{http://www.w3.org/2000/svg}'
    doc=ET.fromstring(data)
    assert doc.attrib['viewBox']==f'0 0 {width} {height}'
    assert not list(doc.iter(ns+'image')) and not list(doc.iter(ns+'script'))
    groups=doc.findall(ns+'g')
    assert [g.attrib['id'].split('-')[-1] for g in groups]==layers
    assert all(len(group.findall(ns+'g'))==frames for group in groups)
    assert all(len(list(group.iter(ns+'path')))>0 for group in groups)

def inspect(path):
    with zipfile.ZipFile(path) as book:
        assert len(set(book.namelist()))==len(book.namelist())==24
        assert book.testzip() is None
        meta=json.loads(book.read('placement.json'))
        assert meta['id']=='nexus-crossing-v1:neris_vale:cross' and meta['rig']=='12-04-3'
        assert meta['sheets']['combat']['pin']==[100,172]
        assert meta['sheets']['walk']['pin']==[88,160]
        assert meta['sheets']['kart']['pin']==[88,153]
        png(book.read('badge.png'),(400,400))
        for mode,size in [('combat',(1792,1600)),('walk',(1408,2304)),('kart',(1408,1476)),('fps',(2560,1400))]:
            parts=meta['sheets'][mode]['planes']
            for name in ['all',*parts]:
                png(book.read(f'{mode}-{name}.png'),size)
                if mode=='combat':
                    svg(book.read(f'combat-{name}.svg'),*size,parts if name=='all' else [name],64)

with sync_playwright() as pw,tempfile.TemporaryDirectory() as work:
    browser=pw.chromium.launch(executable_path=o.chromium)
    for width in [1280,844,390,320]:
        errors=[]
        page=browser.new_page(viewport=dict(width=width,height=1000),has_touch=True,
                              reduced_motion='reduce' if width==320 else 'no-preference')
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.route('http://127.0.0.1/**',lambda r:r.fulfill(path=root/'patrons.html',
                                                           content_type='text/html; charset=utf-8'))
        page.goto('http://127.0.0.1/patrons.html?driver=neris_vale&suit=cross&rig=12-04-3&palette=2')
        def item(key):
            return page.locator('#'+key)
        def download(key):
            with page.expect_download(timeout=60000) as action:
                item(key).tap()
            path=Path(work)/action.value.suggested_filename
            action.value.save_as(path)
            return path
        def layout():
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
            assert page.evaluate("""Array.from(document.querySelectorAll('button,select,input'))
                .filter(el=>el.offsetWidth).every(el=>el.getBoundingClientRect().right<=innerWidth+1)""")
        expect(page.locator('#driver option')).to_have_count(81)
        expect(item('rig')).to_have_value('12-04-3')
        layout()
        original=item('view').evaluate('c=>c.toDataURL()')
        item('compare').tap()
        assert item('view').evaluate('c=>c.toDataURL()')!=original
        item('compare').tap()
        assert item('view').evaluate('c=>c.toDataURL()')==original
        item('rig').fill('13-12-8')
        expect(item('apply')).to_be_disabled()
        item('rig').fill('07-05-6')
        item('apply').tap()
        expect(item('tool')).to_have_value('5')
        item('reset').tap()
        expect(item('dye')).to_have_value('0')
        item('rig').fill('12-04-3')
        item('apply').tap()
        item('dye').select_option('2')
        if width in (320,844):
            item('lang').tap()
        for mode in ['walk','kart','fps','combat']:
            page.locator('[data-form="'+mode+'"]').tap()
            assert item('svg-pose').is_visible()==(mode=='combat')
            item('pose').select_option('3')
            layout()
            if o.out:
                item('stage').screenshot(path=o.out/f'{mode}-{width}.png')
        item('pose').select_option('7')
        item('tick').evaluate("e=>{e.value=6;e.dispatchEvent(new Event('input'))}")
        png(download('still').read_bytes(),(224,200))
        data=download('svg-pose').read_text(encoding='utf-8')
        svg(data,224,200,['wake','frame','mask','tool'],1)
        # Compare actual rasterized SVG with the game canvas at the same density.
        metrics=page.evaluate("""async svg=>{
          const src=document.getElementById('view'),{width,height}=src;
          const link=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
          const img=new Image(width,height);img.src=link;
          try{
            await img.decode();
            const c=document.createElement('canvas');c.width=width;c.height=height;
            const ctx=c.getContext('2d');ctx.drawImage(img,0,0,width,height);
            const a=ctx.getImageData(0,0,width,height).data;
            const b=src.getContext('2d').getImageData(0,0,width,height).data;
            let either=0,both=0,delta=0,lowest=0;
            for(let i=0;i<a.length;i+=4){
              const p=a[i+3]/255,q=b[i+3]/255;
              if(p>.5||q>.5)either++;
              if(p>.5&&q>.5)both++;
              for(let j=0;j<3;j++)delta+=Math.abs(a[i+j]*p-b[i+j]*q);
              if(p>.5)lowest=Math.floor(i/(4*width));
            }
            return [both/either,delta/(3*either),lowest/3];
          }finally{URL.revokeObjectURL(link);}
        }""",data)
        assert metrics[0]>.96 and metrics[1]<9 and 169<=metrics[2]<=174,metrics
        if width in (1280,320):
            inspect(download('kit'))
        item('lamp').select_option('dusk')
        expect(item('surface')).to_have_value('lit')
        if o.out:
            item('stage').screenshot(path=o.out/f'light-{width}.png')
        item('surface').select_option('normal')
        if o.out:
            item('stage').screenshot(path=o.out/f'normal-{width}.png')
        with zipfile.ZipFile(download('maps')) as book:
            assert len(book.namelist())==10 and book.testzip() is None
            meta=json.loads(book.read('placement.json'))
            assert meta['sky']=='dusk' and meta['row']==7 and meta['col']==6
            assert meta['normal']=='RGB +Y up'
            assert len(meta['maps'])==9
            for name in meta['maps']:
                png(book.read(name+'.png'),(224,200))
            assert book.read('base.png')!=book.read('lit.png')
            assert book.read('normal.png')==download('still').read_bytes()
        item('density').select_option('4')
        png(download('still').read_bytes(),(896,800))
        item('density').select_option('1')
        item('surface').select_option('base')
        item('home').tap()
        item('cross').tap()
        expect(item('rig')).to_have_value('12-04-3')
        page.reload()
        expect(item('rig')).to_have_value('12-04-3')
        layout()
        assert not errors,errors[:5]
        print(width,metrics,flush=True)
        page.close()
    browser.close()
