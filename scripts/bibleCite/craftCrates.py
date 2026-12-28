"""Download an artisan's complete sprite set and verify the actual PNGs.

By default, export one example of all sixteen original props. Use --item
to select a master or --world, --lot, --bench for any placed workbench.
"""
import csv
from argparse import ArgumentParser
from io import BytesIO, StringIO
from json import loads
from pathlib import Path
from shutil import which
from subprocess import check_output
from tempfile import TemporaryDirectory
from urllib.parse import urlencode
from zipfile import ZipFile

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright, expect
from workshopCrates import root, book, origin, metadata, write, check_image

parts = ['socle', 'corps', 'garniture', 'mobile']
maps = ['lit', 'albedo', 'normal', 'orm', 'emission', 'depth', 'shadow']


def examples():
    return loads(check_output(['node', '--input-type=module', '-e', """
        import {horizonWorlds} from './src/game/architecturalHorizons.js';
        import {watchPlan} from './src/game/watch/round.js';
        import {roomPlan} from './src/game/watch/roomPlans.js';
        import {workbenches} from './src/game/watch/shopFloor.js';
        const chosen={};
        for(const world of horizonWorlds()){
          const plan=watchPlan(world);
          if(plan.street.view.room)continue;
          for(const post of plan.posts){
            const room=roomPlan(plan,post);
            for(const b of workbenches(room))chosen[b.item]??={world,atelier:post.index+1,artisan:b.index+1};
          }
        }
        console.log(JSON.stringify(chosen));
    """], cwd=root))


def inspect(z):
    assert z.testzip() is None and len(z.namelist()) == len(set(z.namelist()))
    assert not any('/' in n for n in z.namelist())
    data = loads(z.read('etabli.json'))
    sprites = data['sprites']
    assert sprites['cell'] == 384 and sprites['anchor'] == [192, 305]
    assert sprites['columns'] == 4 and sprites['rows'] == 2 and len(sprites['views']) == 8
    assert sprites['layerOrder'] == parts and sprites['maps'] == maps
    motion = sprites['motion']
    assert motion['frames'] == 16 and motion['seconds'] == 4
    assert motion['start'] == data['artisans']['phase']
    for name in ['etabli', 'objet']:
        model = metadata(z.read(name+'.glb'))
        assert [a['name'] for a in model['animations']] == ['Geste', 'Plateau']
        info = model['scenes'][0]['extras']
        assert info['item'] == sprites['item']
        assert all(any(o['name'] == part for o in model['nodes']) for part in parts)
        if name == 'objet':
            assert info['action'] == motion['joint']
    for name in ['vue', 'plan', 'vitrail']:
        check_image(z.read(name+'.png'))
    assert 'geste-libre' in z.read('guide.txt').decode()

    def sheet(name):
        with Image.open(BytesIO(z.read(name+'.png'))) as im:
            rows = 4 if name.startswith('geste') else 2
            assert im.mode == 'RGBA' and im.size == (1536, 384*rows)
            pixels = np.array(im)
        # 15px guard against adjacent cells, including every moving tip.
        cells = pixels.reshape(rows, 384, 4, 384, 4)
        alpha = cells[..., 3]
        assert not alpha[:, :14].any() and not alpha[:, -14:].any(), name
        assert not alpha[:, :, :, :14].any() and not alpha[:, :, :, -14:].any(), name
        return pixels

    def stack(reference, layers):
        visible = np.zeros(reference.shape[:2], dtype=bool)
        for name in layers:
            plane = sheet(name)
            on = plane[..., 3] != 0
            assert not (visible & on).any(), name
            assert np.array_equal(reference[on], plane[on]), name
            visible |= on
        assert np.array_equal(visible, reference[..., 3] != 0)

    still = sheet('lit')
    assert still[..., 3].max() == 255 and ((still[..., 3] > 0) & (still[..., 3] < 255)).any()
    stack(still, parts)
    for name in parts:
        raw = sheet('libre-'+name)
        assert np.count_nonzero(raw[..., 3]) > 50, name
    for name in maps[1:]:
        texture = sheet(name)
        assert np.array_equal(texture[..., 3], still[..., 3]), name
        rgb = texture[texture[..., 3] == 255, :3]
        if name == 'normal':
            length = np.linalg.norm(rgb.astype(np.float32)/127.5 - 1, axis=1)
            assert np.max(np.abs(length-1)) < .008
        elif name == 'depth':
            assert 0 < rgb.min() < rgb.max() < 255
        elif name == 'orm':
            assert all(a > 8 for a in np.ptp(rgb, axis=0))
        elif name == 'shadow':
            assert rgb.min() == 0 and rgb.max() == 255
    gesture = sheet('geste')
    assert np.array_equal(gesture[:384, :384], still[:384, :384])
    stack(gesture, ['geste-support', 'geste-mobile'])
    layer = sheet('geste-libre')
    cells = layer.reshape(4, 384, 4, 384, 4)
    assert np.all(np.count_nonzero(cells[..., 3], axis=(1, 3)) > 0)
    assert not np.array_equal(cells[0, :, 0], cells[0, :, 1])
    return data


def download(page, folder, options, where):
    params = {**where, 'lang': options.lang, 'engine': 'auto' if options.gpu else 'cpu',
              'sky': options.sky, 'effects': 15, 'edges': 1, 'quality': 'quality', 'still': 1}
    url = origin+'?'+urlencode(params)
    page.goto(url, wait_until='domcontentloaded')
    ui = page.locator('#watch')
    expect(ui).to_have_attribute('data-panel', 'exhibit')
    expect(ui).to_have_attribute('data-inspection', str(where['artisan']-1))
    expect(ui.locator('.vig-scene')).to_have_attribute('data-backend', 'webgl' if options.gpu else 'software')
    page.locator('#options').click()
    with page.expect_download(timeout=90000) as request:
        page.locator('#kit').click()
    target = folder / 'export.zip'
    request.value.save_as(target)
    with ZipFile(target) as z:
        info = inspect(z)
        assert info['world'] == where['world'] and info['lot'] == where['atelier']-1
        assert info['artisans']['bench'] == where['artisan']-1
        files = {key:z.read(key) for key in z.namelist()}
    return files, info, url.split('/')[-1]


def collect(browser, options, jobs):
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
    table.writerow(['Dossier', 'Quartier', 'Atelier', 'Établi', 'Meuble', 'Lien'])
    with TemporaryDirectory(dir=options.out.parent) as tmp:
        folder = Path(tmp)
        part = folder / 'artisans.zip'
        with ZipFile(part, 'w') as archive:
            for i, (item, where) in enumerate(jobs.items()):
                print(i+1, '/', len(jobs), item, where, flush=True)
                files, info, link = download(page, folder, options, where)
                assert not errors, errors[:2]
                key = info['sprites']['item']
                assert item is None or item == key
                bench = info['card']['benches'][where['artisan']-1]
                label = bench['name'][int(options.lang == 'en')]
                table.writerow([key, where['world'], where['atelier'], where['artisan'], label, link])
                for name, data in files.items():
                    write(archive, key+'/'+name, data)
            write(archive, 'index.csv', catalog.getvalue().encode('utf-8-sig'))
            write(archive, 'LIRE.txt', (
                'Les liens partent du dossier de la Bible. Chaque guide.txt décrit les calques, '
                'la vue, le mouvement et les canaux des textures. Le dossier contient les deux modèles 3D.\n'
                'Links start from the field book folder. Each guide.txt explains layers, '
                'view, motion and texture channels. Both 3D models are in the same folder.\n'
            ).encode())
        with ZipFile(part) as z:
            assert len(z.namelist()) == len(set(z.namelist())) and z.testzip() is None
            assert len([n for n in z.namelist() if n.endswith('.glb')]) == 2*len(jobs)
        part.replace(options.out)
    print(options.out, len(jobs), 'props,', 2*len(jobs), 'GLB files,', options.out.stat().st_size, 'bytes')


def main():
    choices = examples()
    assert len(choices) == 16
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--out', required=True, type=Path)
    parser.add_argument('--lang', choices=['fr', 'en'], default='fr')
    parser.add_argument('--sky', choices=['dawn', 'day', 'dusk', 'night'], default='day')
    parser.add_argument('--gpu', action='store_true', help='Use WebGL for scene captures')
    parser.add_argument('--item', choices=choices)
    parser.add_argument('--world')
    parser.add_argument('--lot', type=int, choices=range(1, 5))
    parser.add_argument('--bench', type=int, choices=range(1, 5))
    args = parser.parse_args()
    if args.out.suffix != '.zip':
        parser.error('Choose an output ZIP.')
    address = [args.world, args.lot, args.bench]
    if any(address):
        if not all(address) or args.item:
            parser.error('Specify --world, --lot and --bench together without --item.')
        from workshopCrates import catalogue
        if not any(row['world'] == args.world and row['posts'] >= args.lot for row in catalogue()):
            parser.error('Unknown workshop address.')
        jobs = {None: dict(world=args.world, atelier=args.lot, artisan=args.bench)}
    else:
        jobs = {args.item:choices[args.item]} if args.item else choices
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=which('chromium'),
            args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] if args.gpu else [])
        collect(browser, args, jobs)
        browser.close()


if __name__ == '__main__':
    main()
