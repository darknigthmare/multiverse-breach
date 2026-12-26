"""Offline inspection with the same Canvas layers as the City and no asset server."""
import argparse
import base64
import json
from hashlib import sha256
from pathlib import Path
from struct import unpack
from zipfile import ZipFile, ZIP_DEFLATED
from shutil import which
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--pack', type=Path, help='Also export all independent sprites and briefs in a ZIP file.')
args=parser.parse_args()
html = (Path(__file__).parents[2] / 'docs/bible/cite.html').read_text(encoding='utf-8')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    p = browser.new_page(offline=True, viewport={'width':1366,'height':920})
    errors = []
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('request',lambda r: errors.append(r.url))
    p.set_content(html)
    assert not errors, errors
    expect(p.locator('#places a')).to_have_count(525)
    expect(p.locator('#type option')).to_have_count(25)
    expect(p.locator('#world')).to_have_text('Naruto')
    p.screenshot(path='/tmp/land-guide.png')
    expect(p.locator('#element')).to_have_value('office')
    p.locator('#element').select_option('ramen')
    assert 'Ichiraku' in p.locator('#brief').input_value()
    for control, ext in [('extract', '.png'), ('savebrief','.txt')]:
        with p.expect_download() as grab:
            p.locator('#'+control).click()
        assert grab.value.suggested_filename=='universe-naruto-ramen'+ext
        assert grab.value.path().stat().st_size>500
    for control, name in [('baseLayer','sol.png'), ('districtLayer','decor-passage-ferme.png'), ('sceneBrief','quartier.txt')]:
        with p.expect_download() as grab:
            p.locator('#'+control).click()
        assert grab.value.suggested_filename=='universe-naruto-'+name
        assert grab.value.path().stat().st_size>1000
        if name.endswith('.png'):
            with grab.value.path().open('rb') as png:
                assert unpack('>II',png.read(24)[16:24])==(2880,1800)
    p.locator('#open').click()
    with p.expect_download() as grab:
        p.locator('#districtLayer').click()
    assert grab.value.suggested_filename=='universe-naruto-decor-passage-ouvert.png'
    p.locator('#open').click()
    p.locator('#studio').scroll_into_view_if_needed()
    p.screenshot(path='/tmp/k-studio.png')
    for w in [1366,390,320]:
        p.set_viewport_size({'width':w,'height':820})
        p.locator('#browse').click()
        expect(p.locator('#cards a')).to_have_count(6)
        assert p.evaluate("gallery.scrollWidth <= gallery.clientWidth")
        first = p.locator('#cards a').first.get_attribute('href')
        p.locator('#later').click()
        assert p.locator('#cards a').first.get_attribute('href') != first
        p.locator('#earlier').click()
        assert p.locator('#cards a').first.get_attribute('href') == first
        p.locator('#galleryQuery').fill('zzzzzz')
        expect(p.locator('#later')).to_be_disabled()
        expect(p.locator('#cards a')).to_have_count(0)
        p.locator('#galleryQuery').fill('allee domestiques')
        expect(p.locator('#cards a')).to_have_count(1)
        expect(p.locator('#cards a')).to_contain_text('Tintin')
        p.locator('#galleryQuery').fill('ile melee')
        expect(p.locator('#cards a')).to_have_count(1)
        expect(p.locator('#cards')).to_have_attribute('aria-busy','false')
        assert p.locator('#cards canvas').evaluate("c => c.getContext('2d').getImageData(300,175,1,1).data[3]===255")
        p.locator('#cards a').click()
        expect(p.locator('#world')).to_have_text('Secret of Monkey Island')
        p.locator('#browse').click()
        p.locator('#galleryQuery').fill('')
        p.keyboard.press('Escape')
        expect(p.locator('#gallery')).to_be_hidden()
        p.locator('#custom').click()
        custom_count = int(p.locator('#custom').inner_text().split()[-1])
        assert custom_count==525
        expect(p.locator('#places a')).to_have_count(custom_count)
        p.locator('#original').click()
        expect(p.locator('#places a')).to_have_count(24)
        p.get_by_role('link', name='Port Sans Pavillon',exact=True).click()
        expect(p.locator('#world')).to_have_text('The Crownless Sea')
        assert 'pirate_port_no_flag.png' in p.locator('#brief').input_value()
        assert 'Palette de l’illustration du jeu' in p.locator('#brief').input_value()
        assert 'Quai des voix portées' in p.locator('#scene').input_value()
        p.locator('#original').click()
        p.locator('#narrated').click()
        narrated_count = int(p.locator('#narrated').inner_text().split()[-1])
        assert narrated_count==501
        expect(p.locator('#places a')).to_have_count(narrated_count)
        p.locator('#search').fill('laying ledger')
        p.locator('#search').press('Enter')
        expect(p.locator('#world')).to_have_text('Chicken Run')
        p.locator('#storyTitle').click()
        expect(p.locator('#storyFr')).to_contain_text('poulailler')
        expect(p.locator('#storyEn')).to_contain_text('coop')
        p.locator('#toStory').click()
        expect(p.locator('#route')).to_contain_text('Machine à tourtes')
        p.locator('#open').click()
        expect(p.locator('#route')).to_contain_text('Machine à tourtes')
        p.locator('#narrated').click()
        p.locator('#search').fill('namek')
        p.locator('#search').press('Enter')
        expect(p.locator('#world')).to_have_text('Dragon Ball Z')
        expect(p.locator('#story')).to_be_visible()
        expect(p.locator('#storyTitle')).to_contain_text('Plateau des trois soleils')
        expect(p.locator('#places a')).to_have_count(1)
        expect(p.locator('#surface')).to_contain_text('Centre sur mesure')
        p.locator('#locate').click()
        expect(p.locator('#zoom')).to_have_attribute('aria-pressed','true')
        box=p.evaluate('''() => {
            const field=document.querySelector('#field'), base=JSON.parse(document.querySelector('#sample').dataset.geometry).base;
            return [base.x-field.scrollLeft, base.y+24-field.scrollTop, field.clientWidth, field.clientHeight];
        }''')
        assert 0<=box[0]<=box[2] and 0<=box[1]<=box[3],box
        p.locator('#zoom').click()
        p.locator('#search').fill('raccoon')
        p.locator('#search').press('Enter')
        expect(p.locator('#name')).to_have_text('Raccoon City')
        p.locator('#to').select_option('1')
        expect(p.locator('#route')).to_contain_text('unités')
        p.locator('#course').click()
        expect(p.locator('#route')).to_contain_text('cinq étapes')
        p.locator('#open').click()
        expect(p.locator('#route')).to_contain_text('cinq étapes')
        expect(p.locator('#open')).to_have_attribute('aria-pressed','true')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        p.locator('#zoom').click()
        assert p.evaluate("document.getElementById('field').scrollWidth===2880")
        p.locator('#zoom').click()
        p.get_by_role('link', name='Viridienne',exact=True).click()
        expect(p.locator('#world')).to_have_text('Viridienne Ultime')
        expect(p.locator('#custom')).to_have_attribute('aria-pressed','true')
        p.locator('#custom').click()
        expect(p.locator('#places a')).to_have_count(525)
        expect(p.locator('#open')).to_have_attribute('aria-pressed','false')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if w==390:
            p.screenshot(path='/tmp/land-guide-390.png', full_page=True)
    assert not errors, errors
    print('3 viewport checks, 525 districts, links, zoom, detours and gate controls OK',flush=True)
    # Compare every gallery page, including a partial last page, to the filter.
    p.set_viewport_size({'width':1366,'height':920})
    p.locator('#custom').click()
    expected = p.locator('#places a').evaluate_all('links => links.map(a => a.hash)')
    p.locator('#custom').click()
    p.locator('#browse').click()
    shown = []
    images = set()
    while len(shown) < len(expected):
        expect(p.locator('#cards')).to_have_attribute('aria-busy','false',timeout=15000)
        assert p.locator('#cards canvas').evaluate_all("""canvases => canvases.length &&
            canvases.every(c => c.getContext('2d').getImageData(300,175,1,1).data[3]===255)""")
        shown.extend(p.locator('#cards a').evaluate_all('links => links.map(a => a.hash)'))
        images.update(p.locator('#cards canvas').evaluate_all("""canvases => canvases.map(c => {
            const thumb = document.createElement('canvas');
            thumb.width=72; thumb.height=42;
            thumb.getContext('2d').drawImage(c,0,0,72,42);
            return thumb.toDataURL();
        })"""))
        if p.locator('#later').is_disabled():
            break
        p.locator('#later').click()
    assert shown == expected and len(images) == len(expected)
    p.locator('#dismiss').click()
    print(len(images),'distinct arrivals in the offline gallery',flush=True)
    # Force every district through the actual drawing and route handlers.
    archive=ZipFile(args.pack,'w',compression=ZIP_DEFLATED) if args.pack else None
    if archive:
        # Two props with different ids can still share every pixel if the
        # renderer falls through to the same drawing branch.
        rendered, duplicates = {}, []
        def save(folder, brief, sprites):
            archive.writestr(folder + '/quartier.txt',brief)
            archive.writestr(folder + '/ancrages.json',json.dumps({s['id']:s['geometry'] for s in sprites},indent=2))
            for s in sprites:
                file=folder + '/' + s['id']
                png=base64.b64decode(s['png'])
                digest=sha256(png).digest()
                if digest in rendered:
                    duplicates.append((rendered[digest],file))
                else:
                    rendered[digest]=file
                archive.writestr(file+'.png',png)
                archive.writestr(file+'.txt',s['text'])
        p.expose_function('saveSprites',save)
    total = p.evaluate("""async () => {
      const byId = id => document.getElementById(id);
      const canvas = byId('plan'), ctx = canvas.getContext('2d');
      const samples = new Set(), titles = new Set();
      let spriteCount=0, calibratedCount=0;
      const links = Array.from(byId('places').children);
      for(const a of links) {
        history.replaceState(null,'',a.hash);
        window.onhashchange();
        if(byId('world').textContent !== a.firstChild.textContent) throw Error(a.hash);
        const element=byId('element'), sprite=byId('sample'), bundle=[];
        const options=Array.from(element.options).map(o=>o.value);
        if(options.length<4) throw Error(a.hash+' missing props');
        let closedPivot, closedImage;
        for(const [id,open] of [...options.map(k=>[k,false]),['pass',true]]) {
          if(open) byId('open').click();
          element.value=id;
          element.onchange();
          const name=id==='pass'?(open?'pass-open':'pass-closed'):id;
          const geometry=JSON.parse(sprite.dataset.geometry);
          if(sprite.hidden || !geometry.pivot || geometry.pivot.w!==sprite.width || geometry.pivot.h!==sprite.height)
            throw Error(a.hash+' invisible '+name);
          const {x,y,w,h}=geometry.pivot;
          if(x<0 || y<0 || x>=w || y>=h) throw Error(a.hash+' misplaced pivot '+id);
          const image=sprite.toDataURL();
          if(id==='pass') {
            const pivot=JSON.stringify(geometry.pivot);
            if(!open) {closedPivot=pivot;closedImage=image;}
            else if(closedImage===image) throw Error(a.hash+' identical gate states');
            else if(closedPivot!==pivot) throw Error(a.hash+' unstable gate alignment');
          }
          const text=byId('brief').value;
          if(!text.includes('https://github.com/') || !text.includes('pivot') || !text.includes(id))
            throw Error(a.hash+' brief '+name);
          if(window.saveSprites) bundle.push({id:name,text,geometry,png:image.split(',')[1]});
          spriteCount++;
          const toggle=byId('calibrate');
          if(!toggle.hidden) {
            if(geometry.calibrated!==false) throw Error(a.hash+' unexpected initial state '+id);
            toggle.click();
            const active=JSON.parse(sprite.dataset.geometry);
            const png=sprite.toDataURL(), prompt=byId('brief').value;
            if(!active.calibrated || png===image || prompt===text ||
              JSON.stringify(active.pivot)!==JSON.stringify(geometry.pivot))
              throw Error(a.hash+' invalid workshop variant '+id);
            if(window.saveSprites) bundle.push({id:id+'-calibrated',text:prompt,geometry:active,png:png.split(',')[1]});
            toggle.click();
            if(sprite.toDataURL()!==image) throw Error(a.hash+' failed to restore '+id);
            spriteCount++;
            calibratedCount++;
          }
        }
        if(window.saveSprites) await window.saveSprites(a.hash.slice(1),byId('scene').value,bundle);
        byId('open').click();
        const to=byId('to');
        to.value='0';
        to.onchange({target:to});
        if(!byId('route').textContent.includes('unités')) throw Error(a.hash+' no path');
        byId('course').click();
        if(!byId('route').textContent.includes('cinq étapes')) throw Error(a.hash+' no crossing');
        byId('course').click();
        const thumb = document.createElement('canvas');
        thumb.width=96;thumb.height=59;
        thumb.getContext('2d').drawImage(canvas,0,0,96,59);
        samples.add(thumb.toDataURL());
        titles.add(byId('name').textContent);
        if(ctx.getImageData(960,590,1,1).data[3]!==255) throw Error(a.hash+' alpha');
      }
      if(calibratedCount!==18) throw Error('Expected 18 workshop variants, got '+calibratedCount);
      return [links.length,samples.size,titles.size,spriteCount];
    }""")
    if archive:
        archive.close()
        assert not duplicates, duplicates
        assert len(rendered)==total[3], (len(rendered),total[3])
        print(len(rendered),'distinct PNG exports',flush=True)
    print('Rendered districts, distinct previews, names, sprite layers',total,flush=True)
    assert total[:3]==[525,525,525] and total[3]>=8673 and not errors, errors
    browser.close()
