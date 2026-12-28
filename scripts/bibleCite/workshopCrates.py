"""Collect real workshop downloads from the self-contained field book.

The default set contains the 76 original sites. Use --world to export a
single district, or --world and --lot for a single workshop.
"""
from argparse import ArgumentParser
import csv
from io import BytesIO, StringIO
from json import loads
from pathlib import Path
from shutil import which
from struct import unpack_from
from subprocess import check_output
from tempfile import TemporaryDirectory
from urllib.parse import urlencode
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from PIL import Image
from playwright.sync_api import sync_playwright, expect


root = Path(__file__).resolve().parents[2]
book = root / 'docs/bible/vigies.html'
origin = 'http://127.0.0.1/vigies.html'
objects = ['maquette', 'glass', 'gears']


def catalogue():
    return loads(check_output(['node', '--input-type=module', '-e', """
        import {horizonWorlds} from './src/game/architecturalHorizons.js';
        import {watchPlan} from './src/game/watch/round.js';
        const rows=horizonWorlds().map(world=>{
          const p=watchPlan(world);
          return {world,original:!p.street.view.room,id:p.id,posts:p.posts.length};
        });
        console.log(JSON.stringify(rows));
    """], cwd=root))


def metadata(raw):
    magic, version, length, n, tag = unpack_from('<5I', raw)
    assert (magic, version, length, tag) == (0x46546C67, 2, len(raw), 0x4E4F534A)
    assert unpack_from('<2I', raw, 20+n) == (len(raw)-28-n, 0x004E4942)
    return loads(raw[20:20+n])


def check_image(raw):
    with Image.open(BytesIO(raw)) as im:
        assert im.format == 'PNG' and min(im.size) > 160
        assert any(lo != hi for lo, hi in im.convert('RGB').getextrema())


def study(page, options, world, lot, folder):
    params = dict(world=world, atelier=lot, engine='auto' if options.gpu else 'cpu',
                  lang=options.lang, sky=options.sky, effects=15, edges=1, still=1, quality='quality')
    files = {}
    for part in range(4):
        if part:
            params['vitrine'] = part
        page.goto(origin+'?'+urlencode(params), wait_until='domcontentloaded')
        ui = page.locator('#watch')
        expect(ui).to_have_attribute('data-panel', 'exhibit' if part else 'mechanism')
        expect(ui.locator('.vig-scene')).to_have_attribute('data-backend', 'webgl' if options.gpu else 'software')
        page.locator('#options').click()
        with page.expect_download(timeout=60000) as request:
            page.locator('#kit').click()
        tmp = folder / 'export.zip'
        request.value.save_as(tmp)
        with ZipFile(tmp) as z:
            assert z.testzip() is None
            raw = z.read('vue.png')
            check_image(raw)
            if not part:
                data = loads(z.read('atelier.json'))
                assert data['world'] == world and data['lot'] == lot-1
                main = metadata(z.read('atelier.glb'))
                assert len(main['animations']) == 8 and len(main['cameras']) == 2
                assert main['scenes'][0]['extras']['guide'] == data['tour']['guide']
                for filename in z.namelist():
                    assert '/' not in filename
                    files[filename] = z.read(filename)
            else:
                name = objects[part-1]
                display = loads(z.read('vitrine.json'))
                assert display['entry'] == data['entry'] and display['exhibit'] == part-1
                assert display['tour']['seen'] == 1 << (part-1)
                solo = z.read('objet.glb')
                model = metadata(solo)
                assert [m['name'] for m in model['meshes']] == [name]
                assert len(model['animations']) == 1
                files[name+'.glb'] = solo
                files[name+'.png'] = raw
    return files, data


def write(z, name, data):
    info = ZipInfo(name, (2026, 12, 28, 0, 0, 0))
    z.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=6)


def make(browser, options, rows):
    page = browser.new_page(viewport=dict(width=1176, height=786), reduced_motion='reduce')
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda e: errors.append(e.stack[:420]))

    def serve(route):
        if route.request.url.split('?')[0] == origin:
            route.fulfill(path=book, content_type='text/html; charset=utf-8')
        else:
            errors.append(route.request.url)
            route.abort()

    page.route('**/*', serve)
    catalog = StringIO()
    table = csv.writer(catalog, delimiter=';', quoting=csv.QUOTE_ALL)
    table.writerow(['Dossier', 'Quartier', 'Atelier', 'Machine', 'Gestes', 'Crans', 'Lien'])
    expected = sum(1 if options.lot else row['posts'] for row in rows)
    count = 0
    with TemporaryDirectory(dir=options.out.parent) as tmp:
        folder = Path(tmp)
        part = folder / 'ateliers.zip'
        with ZipFile(part, 'w') as archive:
            for row in rows:
                lots = [options.lot] if options.lot else range(1, row['posts']+1)
                world = row['world']
                for lot in lots:
                    assert 0 < lot <= row['posts']
                    prefix = row['id']+'-'+str(lot)
                    files, info = study(page, options, world, lot, folder)
                    assert not errors, errors[:2]
                    for name, blob in files.items():
                        write(archive, prefix+'/'+name, blob)
                    link = 'vigies.html?'+urlencode(dict(world=world, atelier=lot, lang=options.lang))
                    line = [prefix, world, info['entry']['name'][0], info['machine']['name'][0],
                            info['tour']['par'], info['machine']['par'], link]
                    table.writerow(["'"+s if s[:1] in '=+-@' else s for s in map(str, line)])
                    count += 1
                    print(count, '/', expected, world, lot, len(files), flush=True)
            assert count == expected
            write(archive, 'index.csv', catalog.getvalue().encode('utf-8-sig'))
            write(archive, 'LIRE.txt', (
                'Chaque dossier contient une salle avec deux caméras, les trois objets seuls, '
                'la vue, le plan et les instructions de dessin. Les liens partent du dossier de la Bible.\n'
                'Each folder contains the room with two cameras, three separate objects, '
                'the view, the plan and drawing instructions. Links start in the field book folder.\n'
            ).encode())
        with ZipFile(part) as z:
            assert len(z.namelist()) == len(set(z.namelist())) and z.testzip() is None
            assert len([n for n in z.namelist() if n.endswith('.glb')]) == 4*count
        part.replace(options.out)
    print(options.out, count, 'workshops,', 4*count, 'GLB files,', options.out.stat().st_size, 'bytes')


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--out', required=True, type=Path)
    parser.add_argument('--lang', choices=['fr', 'en'], default='fr')
    parser.add_argument('--sky', choices=['dawn', 'day', 'dusk', 'night'], default='dusk')
    parser.add_argument('--world')
    parser.add_argument('--lot', type=int, choices=range(1, 5))
    parser.add_argument('--gpu', action='store_true', help='Use WebGL for scene captures')
    args = parser.parse_args()
    if args.out.suffix != '.zip' or (args.lot and not args.world):
        parser.error('Choose an output ZIP. --lot requires --world.')
    rows = [r for r in catalogue() if (r['world'] == args.world if args.world else r['original'])]
    if not rows or (args.lot and args.lot > rows[0]['posts']):
        parser.error('Unknown district or lot')
    if not args.world:
        assert len(rows) == 24 and sum(r['posts'] for r in rows) == 76
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=which('chromium'),
            args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] if args.gpu else [])
        make(browser, args, rows)
        browser.close()


if __name__ == '__main__':
    main()
