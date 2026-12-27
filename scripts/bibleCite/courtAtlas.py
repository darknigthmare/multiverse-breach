"""Render every playable atrium in Chromium and optionally capture six original worlds."""
import argparse
from base64 import b64decode
import json
from zipfile import ZipFile, ZIP_DEFLATED
from collections import Counter
from pathlib import Path
from shutil import which
import subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]


def viewer(index):
    source = Path(__file__).with_suffix('.html').read_text(encoding='utf-8')
    data = json.dumps(index, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return source.replace('__ARCADES__', data)



parser = argparse.ArgumentParser()
parser.add_argument('--sheet', type=Path, help='PNG overview')
parser.add_argument('--gallery-sheet', type=Path, help='PNG upper floor overview')
parser.add_argument('--nexus-sheet', type=Path, help='PNG of six revised ground floors')
parser.add_argument('--district-sheet', type=Path, help='PNG of six ground floors with individual glass')
parser.add_argument('--fronts', type=Path, help='PNG of all ten workshop front families')
parser.add_argument('--panoramas', type=Path, help='PNG of twelve district skylines')
parser.add_argument('--layers', type=Path, help='New ZIP file with independent rooms and glass')
opts = parser.parse_args()
script = """
    import { rolldown } from 'rolldown';
    const bundle=await rolldown({input:'scripts/bibleCite/courtAtlas.mjs'});
    const {output}=await bundle.generate({format:'iife',name:'library'});
    console.log(output[0].code);
    await bundle.close();
"""
bundle = subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=root).decode()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    p = browser.new_page(offline=True, viewport=dict(width=1728, height=1190))
    p.set_content("""<!doctype html><html lang="fr"><style>
    *{box-sizing:border-box}body{margin:0;padding:24px 30px;background:#060f20;color:#edf9ff;font:500 16px/1.35 system-ui}
    header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
    h1{font-size:30px;font-weight:780;line-height:1.28;margin:0;color:#ffdc91}
    header aside{text-align:right;font-size:16px;line-height:1.6}
    header span{font-size:13px;font-weight:700;letter-spacing:2px;color:#7af4ce}
    main{display:grid;grid-template-columns:repeat(3,544px);gap:18px}
    article{background:#122335;overflow:hidden;border-radius:8px;outline:1px solid #334757}
    article div{display:flex;align-items:baseline;justify-content:space-between;padding:11px 13px 10px;gap:8px}
    b{color:#ffdc91;font-weight:700;font-size:16px}article span{color:#81ffd9;font-size:14px;font-weight:700}
    canvas{display:block;width:544px;height:432px;image-rendering:pixelated}
    </style><header><div><span>MULTIVERSE BREACH   /   CITÉ-MOSAÏQUE</span><h1>Les atriums des guildes</h1></div>
    <aside>Envol   ·   Résonance   ·   Marée<br>Six plans originaux des Arcades</aside></header><main></main></html>""")
    p.add_script_tag(content=bundle)
    if opts.sheet:
        sample = ['Neon Requiem', 'The Aether Crown', 'The Crownless Sea', 'Viridienne Ultime',
                  'Aegea: War of the Moirai', 'Nine Realms: Last Twilight']
        p.evaluate('worlds=>worlds.forEach(w=>library.render(w,true))', sample)
        p.locator('body').screenshot(path=opts.sheet)
    if opts.nexus_sheet:
        p.locator('main').evaluate('el=>el.replaceChildren()')
        p.locator('h1').evaluate("el=>el.textContent='Les comptoirs du Nexus'")
        p.locator('aside').evaluate("el=>el.innerHTML='Envol · Résonance · Marée<br>Six atriums redessinés'")
        sample = ['Halo', 'Resident Evil', 'Naruto', 'Tomb Raider', 'Naruto Shippuden', 'BioShock']
        p.evaluate('worlds=>worlds.forEach(w=>library.render(w,true))', sample)
        p.locator('body').screenshot(path=opts.nexus_sheet)
    if opts.district_sheet:
        p.locator('main').evaluate('el=>el.replaceChildren()')
        p.locator('h1').evaluate("el=>el.textContent='Les vitraux des Arcades'")
        p.locator('aside').evaluate("el=>el.innerHTML='Trois épreuves · 525 vitraux<br>Six des 477 nouveaux dessins'")
        sample = ['The Matrix', 'Fallout', 'Alien', 'Rammstein', 'The Ring', 'Rayman']
        p.evaluate('worlds=>worlds.forEach(w=>library.render(w,true))', sample)
        p.locator('body').screenshot(path=opts.district_sheet)
    if opts.gallery_sheet:
        p.locator('main').evaluate('el=>el.replaceChildren()')
        p.locator('h1').evaluate("el=>el.textContent='Les étages des guildes'")
        p.locator('aside').evaluate("el=>el.innerHTML='Commandes des habitants<br>Six étages des Arcades'")
        sample = ['Neon Requiem', 'The Aether Crown', 'The Crownless Sea', 'Viridienne Ultime',
                  'Aegea: War of the Moirai', 'Helios 56']
        p.evaluate('worlds=>worlds.forEach(w=>library.render(w,true,true))', sample)
        p.locator('body').screenshot(path=opts.gallery_sheet)
    if opts.fronts:
        p.locator('main').evaluate('el=>el.replaceChildren()')
        p.set_viewport_size(dict(width=1374, height=1300))
        p.add_style_tag(content='main{grid-template-columns:repeat(2,648px)}canvas{width:648px;height:168px;background:#1a3352}')
        p.locator('h1').evaluate("el=>el.textContent='Les devantures des guildes'")
        p.locator('aside').evaluate("el=>el.innerHTML='Dix métiers à reconnaître dans la rue<br>Trois comptoirs par quartier'")
        sample = ['Minecraft', 'The Crownless Sea', 'Harry Potter', 'Kaamelott', 'Predator',
                  'Helios 56', 'Rammstein', 'The Aether Crown', 'Neon Requiem', 'Halo']
        p.evaluate('worlds=>worlds.forEach(w=>library.frontCard(w))', sample)
        p.locator('body').screenshot(path=opts.fronts)
    if opts.panoramas:
        p.locator('main').evaluate('el=>el.replaceChildren()')
        p.set_viewport_size(dict(width=1392, height=1040))
        p.add_style_tag(content='main{grid-template-columns:repeat(3,432px)}canvas{width:432px;height:144px}')
        p.locator('h1').evaluate("el=>el.textContent='Les toits de la Cité'")
        p.locator('aside').evaluate("el=>el.innerHTML='Trois repères par quartier<br>Les légendes indiquent les motifs des vitraux'")
        sample = ['The Matrix','Naruto','Halo','The Crownless Sea','The Aether Crown','Neon Requiem',
                  'Rammstein','The Ring','Alien','BioShock','Stargate Atlantis','Kaamelott']
        p.evaluate('worlds=>worlds.forEach(w=>library.panoramaCard(w))', sample)
        p.locator('body').screenshot(path=opts.panoramas)
    counts = Counter()
    size = p.evaluate('library.worlds.length')
    if opts.layers:
        horizons = set()
        ids, rooms, glass, galleries, fronts, index = set(), set(), set(), set(), set(), []
        with ZipFile(opts.layers, 'x', compression=ZIP_DEFLATED) as archive:
            for i, world in enumerate(p.evaluate('library.worlds'), 1):
                data = p.evaluate('w=>library.layers(w)', world)
                meta = data['meta']
                key = meta['id']
                assert key not in ids and '/' not in key and '..' not in key
                ids.add(key)
                counts[meta['event']] += 1
                index.append(meta)
                for layer, unique in [('room', rooms), ('glass', glass), ('gallery', galleries), ('residents', None), ('frontage', fronts), ('panorama', horizons)]:
                    png = b64decode(data[layer])
                    if unique is not None:
                        assert png not in unique, (world, layer)
                        unique.add(png)
                    archive.writestr(meta[layer]['file'], png)
                if i % 75 == 0:
                    print(i, '/', size, 'rooms, glass, galleries and residents', flush=True)
            assert len(ids) == len(index) == len(rooms) == len(glass) == len(galleries) == len(fronts) == len(horizons) == 525
            archive.writestr('VISITE.html', viewer(index))
            archive.writestr('index.json', json.dumps(index, ensure_ascii=False, indent=2))
            archive.writestr('LISEZMOI.txt', """Multiverse Breach · Atriums des guildes

Décompressez l’archive complète puis ouvrez VISITE.html dans un navigateur.
La visionneuse fonctionne hors ligne. Activez les repères pour voir les
ponts changer d’état au fil des tours, les socles et les accès de l’étage.

Chaque dossier contient six images aux dimensions natives du jeu.
salle.png · 544 × 432 px. Décor fixe sans le motif central ni les éléments mobiles.
vitrail.png · 45 × 45 px. Motif du vitrail éclairé sur fond transparent.
Placez le coin supérieur gauche du vitrail au pixel (250, 32) de la salle.
Les deux images assemblées reproduisent le décor du jeu au pixel près.
etage.png · 544 × 432 px. Étage fixe avec mobilier et vue du quartier.
habitants.png · 544 × 432 px. Comptoirs animés figés après la remise de la commande.
Superposez les habitants au coin supérieur gauche de l’étage, sans décalage.
facades.png · 648 × 168 px. Trois devantures séparables de 216 × 168 px.
frontage.shops indique les trois découpes et leur position streetX et streetY
dans le décor de rue avant projection de la caméra.
panorama.png · 432 × 144 px. Ciel et trois bâtiments du quartier.
panorama.buildings indique leur nom et le centre du socle au pied du bâtiment.

index.json recense les 525 quartiers, les noms français et anglais des atriums,
les portes, les socles, la dalle du vitrail et les passerelles mobiles.
Les coordonnées x et y partent du coin supérieur gauche, vers la droite et le bas.
Elles indiquent le centre des dalles. Les colonnes et rangées commencent à zéro.
Chaque dalle mesure 32 × 32 px. La grille de 17 × 11 commence à (0, 80).
Le tracé loop suit la luciole de chaque socle. Le pont est ouvert si le reste
de la division de (tour + offset) par 6 est inférieur à 3.

Dans grid, un point désigne le sol et = une passerelle mobile. Les obstacles
sont # pour la maçonnerie, | pour les cloisons, ^ pour les plantations,
~ pour les bassins et * pour les mécanismes.
Le champ event vaut hunt pour Envol, beat pour Résonance et tide pour Marée.
Le champ authored identifie les 525 plans fixes de rez-de-chaussée.
plan les décrit en trois rangées de cinq travées. A, B et C désignent
les socles, X la commande centrale. Chaque vitrail est encodé sur neuf lignes
de neuf bits dans glass.panes. glass.emblem donne le nom français du dessin.
Chaque motif est saisi pour le quartier sur une grille de neuf cases de côté.
gallery.authored identifie les 525 plans d’étage dessinés à la main.
gallery.trade donne le métier et gallery.items les trois choix de l’atelier.
Dans gallery.plan, A, B et C désignent les comptoirs. Les minuscules indiquent
les meubles. Dans gallery.grid, seuls les points sont praticables.
residents.stalls précise le lieu, le métier des habitants, leur dalle actor
et la position contact où le joueur peut leur parler.
""")
        with ZipFile(opts.layers) as archive:
            assert len(archive.namelist()) == 3153 and archive.testzip() is None
    else:
        for start in range(0, size, 15):
            counts.update(p.evaluate('i=>library.worlds.slice(i,i+15).map(w=>library.render(w))', start))
    assert set(counts) == {'hunt', 'beat', 'tide'} and sum(counts.values()) == size == 525
    print(size, 'opaque atriums', dict(counts))
    browser.close()
