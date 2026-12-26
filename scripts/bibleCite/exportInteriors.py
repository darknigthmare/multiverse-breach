"""Export independent environment, transparent example overlays and grid metadata."""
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
        import { getUniverseHubId } from './src/game/mosaicCityAtlas.js';
        import { interiorPlans } from './src/game/mosaicInteriorPlans.js';
        const bundle=await rolldown({input:'scripts/bibleCite/interiorLayers.mjs'});
        const {output}=await bundle.generate({format:'iife',name:'library'});
        const ids=Object.fromEntries(Object.keys(interiorPlans).map(w=>[w,getUniverseHubId(w)]));
        console.log(JSON.stringify({code:output[0].code,ids}));
        await bundle.close();
    """
    bundle = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=root))
    ids = bundle['ids']
    assert len(set(ids.values())) == len(ids) == 525
    hashes = set()
    with sync_playwright() as pw, ZipFile(dest, 'x', compression=ZIP_DEFLATED) as archive:
        browser = pw.chromium.launch(executable_path=which('chromium'))
        page = browser.new_page(offline=True)
        page.add_script_tag(content=bundle['code'])
        catalog = []
        for world in page.evaluate('library.worlds'):
            entry = page.evaluate('world=>library.layers(world)', world)
            folder = ids[world] + '/'
            catalog.append(dict(universe=world, directory=folder, levels=len(entry['result'])))
            for level, assets in enumerate(entry['result']):
                suffix = '-etage' if level else ''
                data = b64decode(assets['background'])
                hashes.add(hash(data))
                archive.writestr(folder + 'salle' + suffix + '.png', data)
                archive.writestr(folder + 'partie' + suffix + '.png', b64decode(assets['overlay']))
            archive.writestr(folder + 'ancrages.json', json.dumps(entry['meta'], ensure_ascii=False, indent=2))
        archive.writestr('index.json', json.dumps(catalog, ensure_ascii=False, indent=2))
        archive.writestr('LISEZ-MOI.txt', '''Cité-Mosaïque / Intérieurs
Les fichiers salle.png et partie.png se superposent à l’origine en 832 × 576 pixels.
Le premier contient le décor, le second donne un exemple de partie avec transparence.
Les deux fichiers portant le suffixe -etage correspondent au palier supérieur à l’arrivée par A.
ancrages.json décrit les centres des cases en pixels depuis le coin supérieur gauche.
Le niveau 0 désigne le rez-de-chaussée, le niveau 1 le premier étage.
Dans chaque grille, # représente un obstacle et . une case libre avant les mécanismes.
''')
        browser.close()
    assert len(hashes) == 588
    with ZipFile(dest) as archive:
        assert archive.testzip() is None
    print(len(ids), 'rooms,', len(hashes), 'distinct backgrounds with transparent gameplay layers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dest', type=Path, help='New zip archive')
    export(parser.parse_args().dest)
