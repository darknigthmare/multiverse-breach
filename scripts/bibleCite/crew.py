"""Exercise the offline Nexus gallery. Export original stand-ins only."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED
import json
import subprocess
from urllib.parse import unquote
from base64 import b64decode

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright,expect

def png(data):
    img=Image.open(BytesIO(data))
    assert img.mode=='RGBA' and img.size==(896,512)
    return img

def verify(data,record):
    layers={key:png(blob) for key,blob in data.items()}
    combined=Image.alpha_composite(layers['gear'],layers['body'])
    combined=Image.alpha_composite(combined,layers['effects'])
    # Two procedural blades retain the renderer's native Canvas glow.
    # Rounding during browser premultiplication can affect the final channels.
    diffs=ImageChops.difference(combined,layers['all']).getextrema()
    assert max(mx for _,mx in diffs)<=2,(record['agent'],diffs)
    special=[]
    assert record['sourceApproval'] is False
    assert record['anchor']==dict(x=56,y=56)
    assert record['compositeOrder']==['gear','body','effects']
    for j,row in enumerate(record['rows']):
        assert row['row']==j and row['frames']==8
        name=row['name']
        for i in range(8):
            box=(i*112,j*64,(i+1)*112,(j+1)*64)
            for layer,sheet in layers.items():
                cell=sheet.crop(box)
                bounds=cell.getbbox()
                if layer=='effects' and name in ('idle','run','jump','dead'):
                    assert not bounds,(record['agent'],name,i,layer,bounds)
                    continue
                assert bounds and bounds[0]>0 and bounds[1]>0 and bounds[2]<112 and bounds[3]<64,(record['agent'],name,i,layer,bounds)
                if layer=='all':
                    if name=='special':
                        special.append(cell.tobytes())
                    if name=='dead' or record['build'] in ('bastion','runner','crawler'):
                        assert bounds[3]==56,(record['agent'],name,i,bounds)
                    else:
                        assert bounds[3]<56,(record['agent'],name,i,bounds)
    assert len(set(special))==8,record['agent']

def export(page,archive,rescue=False):
    # Collect local URLs before dispatch. Batch export does not require the
    # browser to launch 95 downloads. exercise() verifies actual downloads.
    page.evaluate('''() => {
      const click=HTMLAnchorElement.prototype.click;
      window.collect=id=>{
        let result;
        HTMLAnchorElement.prototype.click=function(){result=this.href};
        try { document.getElementById(id).click(); return result; }
        finally { HTMLAnchorElement.prototype.click=click; }
      };
    }''')
    if rescue:page.locator('#rescue').click()
    agents=[]
    for card in page.locator('.card').all():
        card.click()
        sheets={}
        for layer in ['all','body','gear','effects']:
            page.select_option('#layer',layer)
            header,payload=page.evaluate("collect('export')").split(',',1)
            assert header=='data:image/png;base64'
            sheets[layer]=b64decode(payload)
        page.select_option('#layer','all')
        record=json.loads(unquote(page.evaluate("collect('meta')").split(',',1)[1]))
        assert record['id']=='nexus-crew-'+card.get_attribute('data-gear')+('-rescue' if rescue else '')
        assert record['outfit']==('nexus-sentinel-v1:'+card.get_attribute('data-gear') if rescue else None)
        assert record['agent']==card.locator('strong').inner_text()
        assert record['facing']==1 and record['palette']=='origin'
        verify(sheets,record)
        folder=record['id']+'/'
        for key,image in sheets.items():
            archive.writestr(folder+key+'.png',image)
        record['files']={k:k+'.png' for k in sheets}
        archive.writestr(folder+'manifest.json',json.dumps(record,ensure_ascii=False,indent=2))
        agents.append(record['id'])
    assert len(set(agents))==19
    print('19 original stand-ins, 76 sheets, 1216 composite frames and 152 special frames',flush=True)

def exercise(p,width,shots):
    expect(p.locator('.card')).to_have_count(19)
    expect(p.locator('#sequence button')).to_have_count(8)
    def fits():
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    def snap(name,full=False):
        if shots:
            p.screenshot(path=shots/f'{width}-{name}.png',full_page=full)
    fits()
    original=p.locator('#large').evaluate('c=>c.toDataURL()')
    p.click('#rescue')
    expect(p.locator('#rescue')).to_have_attribute('aria-pressed','true')
    assert original!=p.locator('#large').evaluate('c=>c.toDataURL()')
    snap('rescue',width==1280)
    p.click('#rescue')
    assert original==p.locator('#large').evaluate('c=>c.toDataURL()')
    snap('gallery',width==1280)
    for name in ['signal','pistons','pincer','radar','fan']:
        p.locator('[data-gear="'+name+'"]').click()
        expect(p.locator('#pose')).to_be_focused()
        p.click('#play')
        p.wait_for_function('document.querySelector("#sequence [aria-pressed=true]").innerText.trim() !== "5"')
        p.locator('#sequence button').nth(4).click()
        expect(p.locator('#play')).to_have_text('Animer')
        assert p.locator('#sequence [aria-pressed=true]').inner_text().strip()=='5'
        fits()
    p.click('#lang')
    p.select_option('#palette','2')
    p.click('#flip')
    p.select_option('#layer','effects')
    expect(p.locator('#export')).to_have_text('PNG sheet')
    with p.expect_download() as job:
        p.click('#meta')
    record=json.loads(job.value.path().read_text())
    with p.expect_download() as job:
        p.click('#export')
    png(job.value.path().read_bytes())
    assert record['facing']==-1 and record['palette']!='origin' and record['layer']=='effects'
    fits()
    snap('effects')
    p.select_option('#pose','idle')
    expect(p.locator('#info')).to_contain_text('no effects')
    p.select_option('#layer','body')
    p.select_option('#pose','hud')
    expect(p.locator('#play')).to_be_disabled()
    expect(p.locator('#export')).to_be_disabled()
    p.select_option('#pose','special')
    p.select_option('#layer','all')
    expect(p.locator('#export')).to_be_enabled()
    fits()
    print(width,'FR/EN, motion, step, palette, flip, layers and HUD OK',flush=True)

if __name__=='__main__':
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('--html',type=Path,default=Path(__file__).resolve().parents[2]/'docs/bible/doublures.html')
    parser.add_argument('--zip',type=Path)
    parser.add_argument('--shots',type=Path)
    parser.add_argument('--rescue',action='store_true',help='Export the optional rescue uniforms.')
    args=parser.parse_args()
    if args.shots:
        args.shots.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=which('chromium'))
        errors=[]
        for width,height in [(1280,860),(390,844),(320,620),(844,390)]:
            p=browser.new_page(viewport=dict(width=width,height=height),offline=True,has_touch=width<1000)
            p.set_default_timeout(5000)
            p.on('pageerror',lambda e: errors.append(str(e)))
            p.set_content(args.html.read_text())
            if width==1280 and args.zip:
                with ZipFile(args.zip,'w',compression=ZIP_DEFLATED) as z:
                    export(p,z,args.rescue)
                with ZipFile(args.zip) as z:
                    assert len(z.namelist())==95 and z.testzip() is None
                p.goto('about:blank')
                p.set_content(args.html.read_text())
            exercise(p,width,args.shots)
            p.close()
        if args.shots:
            code="""import {rolldown} from 'rolldown';
            const bundle=await rolldown({input:'scripts/bibleCite/crewScale.mjs'});
            try{
                const {output}=await bundle.generate({format:'iife',minify:true});
                if(output.length!==1)throw Error('Expected a single preview');
                process.stdout.write(output[0].code);
            }finally{await bundle.close()}"""
            script=subprocess.check_output(['node','--input-type=module','-e',code],
                cwd=Path(__file__).resolve().parents[2],text=True)
            page=browser.new_page(viewport=dict(width=1040,height=850),offline=True)
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.set_content('<style>body{margin:0}canvas{display:block}</style>')
            page.add_script_tag(content=script)
            expect(page.locator('canvas')).to_be_visible()
            page.screenshot(path=args.shots/'72px.png')
            page.close()
        browser.close()
        assert not errors,errors[:5]
