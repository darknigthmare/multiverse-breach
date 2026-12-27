"""Export the four actual collision decks per quay from the offline guide."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from io import BytesIO
import json
from pathlib import Path
from shutil import which
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED
from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser()
parser.add_argument('--layers', type=Path, help='ZIP of transparent PNGs with registration index')
args = parser.parse_args()
catalog = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
  import { posts } from './src/game/swallowLetters.js';
  import { sealPlaces } from './src/game/sealPlaces.js';
  import { deckTypes, deckSpan } from './src/game/sealDecks.js';
  console.log(JSON.stringify(posts.map(p=>({
    id:p.id,place:p.place,world:p.world,pier:sealPlaces[p.id].pier,lifts:sealPlaces[p.id].lifts,
    layers:deckTypes.map(type=>({type,width:deckSpan(p,type),file:p.id+'-'+type+'.png'}))
  }))));
"""], cwd=root))
class Guide(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        return str(root/'docs/bible/courrier.html' if path == '/courrier.html?essai=revers'
                   else root/'__not_available__')
    def log_message(self, *args):
        pass

layers = {}
with ThreadingHTTPServer(('127.0.0.1',0), Guide) as http, sync_playwright() as pw:
    Thread(target=http.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:'+str(http.server_port)+'/courrier.html?essai=revers'
    browser = pw.chromium.launch(executable_path=which('chromium'))
    p = browser.new_page()
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('**/*',lambda r: r.continue_() if r.request.url == url else r.abort())
    p.goto(url, wait_until='domcontentloaded')
    assert len(catalog) == p.locator('select option').count() == 21
    for row in catalog:
        p.locator('select').select_option(row['id'])
        p.locator('[data-sample=AC]').click()
        p.locator('.sl-files summary').click()
        for layer in row['layers']:
            with p.expect_download() as downloaded:
                p.locator('[data-seal-file='+layer['type']+']').click()
            file = downloaded.value.suggested_filename
            assert file == layer['file'] and file not in layers, file
            layers[file] = downloaded.value.path().read_bytes()
            with Image.open(BytesIO(layers[file])) as image:
                assert image.mode == 'RGBA'
                w = layer['width']
                assert image.width == (w+8)*2
                assert image.height == (184 if layer['type'] in ('duel','pier') else 104)
                assert image.getpixel((0,0))[3] == 0
                assert all(image.getpixel((x,16))[3] == 255 for x in range(8,8+2*w)), file
                layer.update(anchor=[w+8,16],scale=2)
            downloaded.value.delete()
        p.locator('[data-seal-exit]').click()
    browser.close()
    http.shutdown()
    assert not errors, errors[:5]
assert len(layers) == len(set(layers.values())) == 84
if args.layers:
    with ZipFile(args.layers,'w',ZIP_DEFLATED) as z:
        z.writestr('index.json',json.dumps(catalog,indent=2,ensure_ascii=False))
        z.writestr('LIRE.txt',"""Multiverse Breach · Les passeurs du revers
21 quais, 4 plateformes par lieu. Les silhouettes, le reflet, le fond et les effets sont séparés.
Les PNG sont dessinés au double de leur taille en jeu. Le point anchor de chaque image est le centre de la ligne de contact.
Le bord commence à x = 8 pixels. La largeur de collision en unités de jeu figure dans width.
pier donne les bords du quai. lifts indique pour chaque bras le centre x, le sol y, la demi-largeur et les excursions x et y.
""")
        for file,data in layers.items():
            z.writestr(file,data)
print(len(catalog),'quays,',len(layers),'registered layers,',len(set(layers.values())),'distinct PNGs')
