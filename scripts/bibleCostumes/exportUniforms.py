"""Pack the two original fitting layers as drawn by the offline workshop."""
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
    page.select_option('#scope', 'uniform')
    assert page.evaluate('matches.length') == 1828
    checked = page.evaluate('''() => {
      const designs=new Map(matches.flatMap(uniformPair).map(item=>[item.index,item]));
      let count=0;
      for(const item of designs.values())for(const front of [true,false]){
        const sheet=uniformSheet(item,front),ctx=sheet.getContext('2d');
        const data=ctx.getImageData(0,0,sheet.width,sheet.height).data;
        for(let top=0;top<sheet.height;top+=96)for(let left=0;left<sheet.width;left+=96){
          let ink=0;
          for(let y=0;y<96;y++)for(let x=0;x<96;x++){
            if(data[4*((top+y)*sheet.width+left+x)+3]<=90)continue;
            if(x===0||x===95||y===0||y===95)throw Error('Clipped '+item.id);
            ink++;
          }
          if(ink<12)throw Error('Empty '+item.id);
          count++;
        }
      }
      return count;
    }''')
    assert checked == 40 * 2 * 7 * 6
    print(checked, 'animated cells verified over 40 patterns', flush=True)
    for start in range(0, 1828, 24):
        batch = page.evaluate("""offset=>{
          const canvas=document.createElement('canvas');
          canvas.width=96; canvas.height=192;
          const ctx=canvas.getContext('2d',{willReadFrequently:true});
          return matches.slice(offset,offset+24).flatMap(record=>uniformPair(record).map(item=>{
            ctx.clearRect(0,0,96,192);
            for(const front of [false,true]){
              ctx.save();ctx.translate(0,front?96:0);paintUniform(ctx,item,0,0,front);ctx.restore();
              const data=ctx.getImageData(0,front?96:0,96,96).data;
              let opaque=0;
              for(let i=3;i<data.length;i+=4)if(data[i]>90){
                const x=(i>>2)%96,y=(i>>2)/96|0;
                if(x===0||x===95||y===0||y===95)throw Error('Clipped '+item.id);
                opaque++;
              }
              if(opaque<12)throw Error('Empty '+item.id);
            }
            return {id:item.id,actor:item.heroId,universe:item.universe,host:item.host,
              crew:item.crew,cut:item.index,model:item.name.fr,seal:item.symbolName.fr,
              file:item.heroId+(item.guest?'-cross.png':'-nexus.png'),image:canvas.toDataURL()};
          }));
        }""", start)
        for record in batch:
            data = b64decode(record.pop('image').split(',', 1)[1], validate=True)
            assert data.startswith(b'\x89PNG') and int.from_bytes(data[16:20], 'big') == 96
            assert int.from_bytes(data[20:24], 'big') == 192
            archive.writestr(record['file'], data)
            index.append(record)
    assert len(set(row['id'] for row in index)) == 3656
    assert len(set(row['cut'] for row in index)) == 40
    archive.writestr('index.json', json.dumps(index, ensure_ascii=False))
    archive.writestr('LIRE.txt', """Atelier de coupe · Nexus
1 828 porteurs. Deux adaptations de patrons par porteur. Les 3 656 planches se répartissent entre 40 patrons réutilisés.
Chaque PNG contient la pose au repos. Deux calques transparents de 96 × 96 pixels, dos en haut, avant en bas.
Le point de montage de chaque calque se situe en (48, 16). Placer le corps existant entre les deux calques.
Les planches de mouvement complètes sont exportables depuis la fiche du porteur dans la Bible des costumes.
Les corps, portraits et dessins d’origine ne figurent pas dans cette archive.
""")
    print('Packed', len(index), 'fittings', flush=True)
    for hero, width in [('harry', 1280), ('dallas', 390), ('cortana_fragment', 320)]:
        page.set_viewport_size(dict(width=width, height=920))
        page.evaluate('id=>set(records.find(r=>r.id===id),"replaceState")', hero)
        area = page.locator('#uniforms')
        expect(area).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        page.select_option('#uniform-pose', index=1)
        page.locator('#uniform-next').click()
        expect(page.locator('#uniform-frame')).to_have_text('2 / 6')
        if opts.shots:
            area.screenshot(path=opts.shots / ('atelier-' + str(width) + '.png'))
        for i in [0, 3]:
            with page.expect_download() as downloaded:
                area.locator('.pair button').nth(i).click()
            data = downloaded.value.path().read_bytes()
            assert int.from_bytes(data[16:20], 'big') == 576
            assert int.from_bytes(data[20:24], 'big') == 672
    assert not errors, errors[:2]
    print('Six animation exports and three offline widths OK')
    browser.close()
