"""Render and validate the 525 panoramic rides as independent art layers."""
import argparse
from base64 import b64decode
import json
from pathlib import Path
from shutil import which
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED

from playwright.sync_api import sync_playwright


def export(dest):
    root = Path(__file__).resolve().parents[2]
    script = """
        import { rolldown } from 'rolldown';
        const bundle=await rolldown({input:'scripts/bibleCite/panoramaLayers.mjs'});
        const {output}=await bundle.generate({format:'iife',name:'library'});
        console.log(output[0].code);
        await bundle.close();
    """
    bundle = subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=root).decode()
    with sync_playwright() as pw, ZipFile(dest, 'x', compression=ZIP_DEFLATED) as archive:
        browser = pw.chromium.launch(executable_path=which('chromium'))
        page = browser.new_page(offline=True)
        page.add_script_tag(content=bundle)
        ids, views, routes = set(), set(), set()
        worlds = page.evaluate('library.worlds')
        for index, world in enumerate(worlds, 1):
            entry = page.evaluate('world=>library.exportLine(world)', world)
            meta = entry['meta']
            key = meta['id']
            assert key not in ids and '/' not in key and '..' not in key
            ids.add(key)
            views.add(entry['files']['vue.png'])
            routes.update(json.dumps(r['track']) for r in meta['routes'])
            for name, image in entry['files'].items():
                archive.writestr(key + '/' + name, b64decode(image))
            archive.writestr(key + '/ligne.json', json.dumps(meta, ensure_ascii=False))
            if index % 75 == 0:
                print(index, '/', len(worlds), 'panoramas', flush=True)
        browser.close()
        assert len(views) == len(ids) == len(worlds) == 525
        assert len(routes) == 6 * len(worlds)
        archive.writestr('README.txt', """Multiverse Breach · Lignes panoramiques

Chaque quartier possède six images et sa fiche ligne.json.
vue.png · vue complète au départ du trajet 1 → 2, 480 × 288 px.
ciel.png · horizon opaque de 432 × 144 px.
ville.png · façades locales sur fond transparent, 1 140 × 166 px.
navette.png · véhicule détouré de 128 × 80 px. Point de contact (64, 68).
porte-1.png et porte-2.png · entrées des ateliers de 128 × 128 px. Seuil (64, 116).
ligne.json · nom, véhicule, biome, relief du linteau, arrêts et six tracés.
Les arrêts et les voies sont numérotés à partir de zéro dans les données.
Pour chaque travée, les bits 1, 2 et 4 de open indiquent la voie haute, médiane ou basse.
lens vaut −1 pour une travée sans lentille.
""")
    with ZipFile(dest) as archive:
        assert archive.testzip() is None


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('destination', type=Path, help='New ZIP file')
    export(parser.parse_args().destination)
