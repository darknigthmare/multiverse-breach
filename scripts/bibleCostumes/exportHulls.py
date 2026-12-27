"""Export the 38 full Nexus crew hulls and test alpha margins and foot pivots."""
import argparse
import json
from base64 import b64decode
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED

from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--guide', type=Path, default=Path('docs/bible/costumes.html'))
parser.add_argument('--output', type=Path, required=True)
parser.add_argument('--shots', type=Path)
opts = parser.parse_args()
if opts.shots:
    opts.shots.mkdir(exist_ok=True, parents=True)
errors = []
index = []
with sync_playwright() as pw, ZipFile(opts.output, 'w', compression=ZIP_DEFLATED) as archive:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(viewport=dict(width=1280, height=920), offline=True)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('http://localhost/costumes.html*', lambda r: r.fulfill(
        body=opts.guide.read_bytes(), content_type='text/html'))
    page.goto('http://localhost/costumes.html')
    page.locator('#filters summary').click()
    page.select_option('#scope', 'hull')
    assert page.evaluate('matches.length') == 19
    expect(page.locator('#hulls')).to_be_visible()
    page.select_option('#hull-pose', index=4)
    for _ in range(4):
        page.locator('#hull-next').click()
    expect(page.locator('#hull-frame')).to_have_text('5 / 8')
    if opts.shots:
        page.locator('#hulls').screenshot(path=opts.shots/'bible-coques.png')
    with page.expect_download() as downloaded:
        page.locator('#hulls .pair button').first.click()
    assert downloaded.value.suggested_filename.endswith('-rail-all.png')
    for layer in ['body','gear','fx','all']:
        page.select_option('#hull-layer',layer)
        assert page.locator('#hulls canvas').first.evaluate(
            "c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>90)")
    items = page.evaluate('matches.flatMap(record=>hulls[record.id])')
    assert len(items) == 38
    page.evaluate('window.masks=new Set()')
    count, contacts, aerial = 0, 0, 0
    for item in items:
        folder = item['gear'] + ('/reef' if item['series'] else '/rail')
        for layer in ['all', 'gear', 'body', 'fx']:
            result = page.evaluate("""([item,layer])=>{
              const sheet=hullSheet(item,layer);
              let contacts=0,air=0;
              if(layer==='all'){
                const data=sheet.getContext('2d').getImageData(0,0,1920,1600).data;
                for(let row=0;row<8;row++)for(let col=0;col<8;col++){
                  let last=0,ink=0,mask='';
                  for(let y=0;y<200;y++)for(let x=0;x<240;x++){
                    const alpha=data[4*((200*row+y)*1920+240*col+x)+3];
                    if(!alpha)continue;
                    if(!x||!y||x===239||y===199)throw Error('Clipped '+item.id);
                    if(alpha<=90)continue;
                    ink++;last=y;
                    if(!row&&!col)mask+=String.fromCharCode(y*240+x);
                  }
                  if(ink<1000)throw Error('Empty '+item.id);
                  if(mask)window.masks.add(mask);
                  if(['runner','bastion','crawler'].includes(item.build)){
                    if(row===2){
                      if(last>177)throw Error('Jump '+item.id+' '+col);
                      air++;
                    }else{
                      if(last!==181)throw Error('Contact '+item.id+' '+row+'/'+col+' '+last);
                      contacts++;
                    }
                  }
                }
              }
              return [sheet.toDataURL().split(',')[1],contacts,air];
            }""", [item,layer])
            archive.writestr(folder + '/' + layer + '.png', b64decode(result[0]))
            contacts += result[1]
            aerial += result[2]
        count += 64
        index.append({**item, 'folder':folder})
        if len(index)%6 == 0:
            print(len(index), 'hulls verified',flush=True)
    assert page.evaluate('window.masks.size') == 38
    assert contacts == 24*56 and aerial == 24*8
    archive.writestr('coques.json',json.dumps({
        'cell':[240,200], 'anchor':[108,182], 'frames':8, 'layers':['gear','body','fx'],
        'composite':'all', 'rows':['idle','run','jump','attack','special','defense','hit','dead'],
        'items':index
    },ensure_ascii=False,indent=2))
    if opts.shots:
        page.set_viewport_size(dict(width=1400,height=1380))
        page.evaluate("""items=>{
          document.body.replaceChildren();
          document.body.style='display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:20px;max-width:100%;margin:0;background:#0b1528;color:#f8edc7;font:bold 16px system-ui;text-align:center';
          for(const item of items){
            const tile=document.createElement('div'),c=document.createElement('canvas');
            tile.style='background:radial-gradient(ellipse,#34445f,#0e1728);border:1px solid #264452;padding:0 0 10px';
            c.width=240;c.height=200;c.style='display:block;width:100%;height:auto;margin:auto';
            paintHull(c.getContext('2d'),item,0,0);
            tile.append(c,item.name.fr);document.body.append(tile);
          }
        }""",items)
        page.screenshot(path=opts.shots/'38-coques.png',full_page=True)
    browser.close()
    assert not errors, errors[:5]
    print(count, 'composite cells,',contacts,'grounded,',aerial,'jump,',count-contacts-aerial,'suspended')
