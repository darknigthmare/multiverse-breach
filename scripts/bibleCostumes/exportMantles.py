"""Export the standalone costume Bible's transparent expedition strips."""
from pathlib import Path
from base64 import b64decode
from hashlib import sha256
from io import BytesIO
from shutil import which
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import argparse
import json
import re
from PIL import Image
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--file', type=Path, default=Path(__file__).resolve().parents[2]/'docs/bible/costumes.html')
parser.add_argument('--output', type=Path, required=True)
opts = parser.parse_args()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(offline=True)
    page.route('http://localhost/costumes.html*', lambda route: route.fulfill(
        body=opts.file.read_bytes(), content_type='text/html'))
    page.goto('http://localhost/costumes.html')
    # Capture the exact native download instead of reimplementing its renderer.
    catalog = []
    for start in range(0,1912,64):
        catalog.extend(page.evaluate("""start => {
      const out = [];
      const click = HTMLAnchorElement.prototype.click;
      try {
        for (const [id, pair] of Object.entries(mantles).slice(start,start+64)) {
          const record = records.find(r=>r.id===id);
          const strips = {};
          fitMantles(record);
          HTMLAnchorElement.prototype.click = function () { strips[this.download] = this.href; };
          for(const button of document.querySelectorAll('#mantles .pair button')) button.click();
          out.push({id, name:record.name, universe:record.universe, pair, strips});
        }
      } finally { HTMLAnchorElement.prototype.click=click; }
      return out;
    }""",start))
    browser.close()

files = {}
index = {'width':64, 'height':56, 'frames':4, 'pivot':[32,12], 'order':['dos','body','plastron'], 'items':[]}
assert len(catalog) == 1912
for record in catalog:
    actor = record['id']
    assert re.fullmatch(r'[a-zA-Z0-9_]+',actor)
    strips = record['strips']
    assert len(strips)==4
    for piece in record['pair']:
        variant = 'cross' if piece['guest'] else 'nexus'
        item = {key:piece[key] for key in ('id', 'heroId', 'universe', 'name', 'style', 'host')}
        item['heroName'] = record['name']
        item['layers'] = {}
        for side in ['dos','plastron']:
            name = actor+'-'+variant+'-'+side+'.png'
            uri = strips[name]
            assert uri.startswith('data:image/png;base64,')
            raw = b64decode(uri.split(',',1)[1], validate=True)
            with Image.open(BytesIO(raw)) as im:
                assert im.format=='PNG' and im.mode=='RGBA' and im.size==(256,56)
                for x in range(0,256,64):
                    frame = im.crop((x,0,x+64,56))
                    assert frame.getchannel('A').getextrema()==(0,255)
                    left,top,right,bottom = frame.getbbox()
                    assert left>0 and top>0 and right<64 and bottom<56
            path = actor+'/'+name
            files[path] = raw
            item['layers'][side] = {'file':path, 'sha256':sha256(raw).hexdigest()}
        index['items'].append(item)
assert len(files)==7648 and len(index['items'])==3824
files['manifest.json'] = json.dumps(index, ensure_ascii=False, indent=2).encode()
files['LIRE-MOI.txt'] = """Expéditions · Nexus et Crossover
1 912 dossiers de porteurs, 3 824 pièces et 7 648 bandes transparentes.
Chaque PNG contient 4 images de 64 × 56 px en ligne, sans espacement.
L’attache est au point (32, 12) de chaque image, à partir du bord haut gauche.
Afficher le dos, puis le personnage, puis le plastron, toujours à la même phase.
Le plastron correspond au calque avant. On peut le combiner avec les deux dos du même porteur.
Le personnage et son animation restent indépendants et ne figurent pas dans cette archive.
Le fichier manifest.json indique les noms, univers, identifiants du vestiaire et empreintes SHA-256.
""".encode()
with ZipFile(opts.output,'w') as archive:
    for name,raw in sorted(files.items()):
        archive.writestr(ZipInfo(name), raw, compress_type=ZIP_DEFLATED)
with ZipFile(opts.output) as archive:
    assert archive.testzip() is None
    assert all(archive.read(k)==v for k,v in files.items())
print('1912 wearers, 3824 pieces, 7648 PNG strips, 30592 verified frames,',opts.output.stat().st_size,'bytes')
