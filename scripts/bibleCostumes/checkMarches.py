"""Validate the full 1,912-entry walking catalogue in the actual offline costume guide."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit
from shutil import which
from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--all',action='store_true')
parser.add_argument('--report',type=Path)
parser.add_argument('--out',type=Path)
args=parser.parse_args()
if args.out:args.out.mkdir(exist_ok=True,parents=True)
base='http://127.0.0.1/'
blocked=[]
def serve(route):
    page=urlsplit(route.request.url).path[1:]
    if page in ('passeurs.html','promenades.html'):
        route.fulfill(path=root/'docs/bible'/page,content_type='text/html; charset=utf-8')
    else:
        blocked.append(page);route.abort()
def verify(page):
    page.evaluate("""()=>{
      const buf=document.createElement('canvas'),ctx=buf.getContext('2d',{willReadFrequently:true});
      const w=176,h=192,n=w*8;
      window.verifyWalk=(index)=>{
        const item=cast[index>>1].pair[index&1];
        const src=walkerSheet(buf,item).getContext('2d').getImageData(0,0,n,h*12).data;
        let edge=300,solid=100000,lo=300,hi=0;
        for(let d=0;d<8;d++){
          const hashes=new Set();
          for(let k=0;k<12;k++){
            let heel=0,pixels=0,hash=1;
            for(let y=0;y<h;y++)for(let x=0;x<w;x++){
              const i=((k*h+y)*n+d*w+x)*4;
              if(!src[i+3])continue;
              edge=Math.min(edge,x,y,w-x-1,h-y-1);
              if(src[i+3]===255){pixels++;heel=y;}
              hash=Math.imul(hash^(src[i]+src[i+1]*256+src[i+2]*65536),65599)>>>0;
            }
            solid=Math.min(solid,pixels);
            lo=Math.min(lo,heel);hi=Math.max(hi,heel);
            if(pixels<2500||edge<1||heel<146||heel>182||hashes.has(hash)){
              throw Error([item.id,d,k,pixels,edge,heel,hashes.has(hash)].join(' / '));
            }
            hashes.add(hash);
          }
        }
        return {id:item.id,edge,solid,lo,hi};
      };
    }""")
    total=page.evaluate('cast.length*2')
    assert total==3824
    rows=[]
    for i in (range(total) if args.all else [0,1,total//2,total-1]):
        rows.append(page.evaluate('i=>verifyWalk(i)',i))
        if (i+1)%200==0:print(i+1,'suits',flush=True)
    assert len({r['id'] for r in rows})==len(rows)
    print(len(rows),'suits',len(rows)*96,'checked poses, minimum margin',min(r['edge'] for r in rows),
          'solid pixels',min(r['solid'] for r in rows),'sole range',min(r['lo'] for r in rows),max(r['hi'] for r in rows),flush=True)
    if args.report:args.report.write_text(json.dumps(rows,ensure_ascii=False))

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),args=['--disable-gpu'])
    errors=[]
    for w,h in [(1280,860),(844,390),(390,844),(320,680)]:
        page=browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce',has_touch=True)
        page.on('pageerror',lambda e: errors.append(e.stack))
        page.route('**/*',serve)
        page.goto(base+'passeurs.html?walk&world=Thalassa%20Mn%C3%A9mique#neris_vale')
        assert not errors,errors[:1]
        expect(page.locator('#walkControls')).to_be_visible()
        expect(page.locator('#walkAction option')).to_have_count(12)
        page.locator('#walkAction').select_option('9')
        page.locator('#frame').fill('3')
        expect(page.locator('#current')).to_have_text('135°')
        page.locator('#colour').select_option(index=2)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        if args.out:
            page.locator('#viewer').screenshot(path=args.out/('guide-'+str(w)+'.png'))
        if w==1280:
            for i,part in enumerate(['stride','helm','hand','all']):
                page.locator('#walkLayer').select_option(part)
                with page.expect_download() as grab:
                    page.locator('article button').nth(i%2).click()
                file=grab.value
                assert '-walk-'+part+'-' in file.suggested_filename
                with Image.open(file.path()) as image:
                    assert image.size==(1408,2304) and image.getchannel('A').getextrema()==(0,255)
                file.delete()
            # A non-original entry uses the same opaque shell, without a new
            # character portrait or any permission to change game ownership.
            key=page.evaluate('cast.find(v=>!v.original).id')
            page.evaluate('key=>location.hash=key',key)
            page.wait_for_function('id=>subject.id===id',arg=key)
            page.locator('#crossLane').click()
            expect(page.locator('[data-ridge-map]')).to_have_attribute('data-walker','nexus-crossing-v1:'+key+':cross')
            page.go_back()
            expect(page.locator('#walkControls')).to_be_visible()
        if w==320:verify(page)
        assert not errors and not blocked,(errors[:1],blocked[:1])
        print(w,'costume guide OK',flush=True)
        page.close()
    browser.close()
