"""Walk handcrafted districts and return to the Gallery through the real portal.

Serve the built scripts/fixtures/city-extinction.html with its public files.
The fixture restores the arrival through a saved location. All subsequent
changes use in-game controls. The optional annex test also closes and reopens
the scene from its checkpoint via the fixture, without changing its save.
"""
import argparse
import json
import subprocess
from pathlib import Path
from urllib.parse import urlencode, urlsplit

from playwright.sync_api import expect, sync_playwright


def districts():
    # Keep coordinates in one place. Walk against the actual game bundle,
    # reading expected relay positions separately from the district data.
    script = """
        import { districts } from './scripts/fixtures/mosaicDistricts.mjs';
        import { getCityStory } from './src/game/mosaicCityStories.js';
        import { getCustomCityCore } from './src/game/mosaicCustomCores.js';
        import { getMosaicCityLayout } from './src/game/mosaicCityLayout.js';
        console.log(JSON.stringify(districts.filter(getCustomCityCore).map(d => {
          const { sites, promenades } = getMosaicCityLayout(d);
          return [d.universe, d.id, d.place.biome, sites.map(s => [s.label, s.x, s.y]).reverse(),
            promenades.filter(p => p.noteFr), getCityStory(d.universe), promenades[1]];
        })));
    """
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script],
                                              cwd=Path(__file__).resolve().parents[1]))


def walk(browser, args, world, district, biome, relays, notes, story, p2, width, height):
    mobile = width < 600
    lang = 'en' if mobile else 'fr'
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=mobile,
                            reduced_motion='reduce' if mobile else 'no-preference')
    page.set_default_timeout(45000)
    # Match the atlas test. Keep every movement frame within the 50 ms
    # simulation limit without jumping the player or mutating QA state.
    page.add_init_script('''{
        const raf = window.requestAnimationFrame.bind(window);
        let clock = performance.now(), last;
        window.requestAnimationFrame = f => raf(t => {
            if (t !== last) { clock += 50; last = t; }
            f(clock);
        });
    }''')
    origin = urlsplit(args.url).netloc
    page.route('**/*', lambda route: route.continue_() if urlsplit(route.request.url).netloc == origin else route.abort())
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    plan = page.locator('.mosaic-district-map')
    choice = plan.locator('.mosaic-local-routes select')

    def press(control):
        control.tap() if mobile else control.click()

    def capture(step):
        page.screenshot(path=args.output / f'{district}-{width}-{step}.png',
                        style='.combat-qa-toolbar { visibility: hidden !important }')

    def here():
        return page.evaluate('''() => {
            const {t, player: {x,y}} = __sceneQA.snapshot();
            return {t, x, y};
        }''')

    def show_map():
        if mobile and args.depths_only:
            press(page.locator('button.mosaic-compass'))
        else:
            page.keyboard.press('m')
        expect(plan).to_be_visible()
        expect(plan).to_have_attribute('data-map-biome', biome)
        assert plan.evaluate('node => node.scrollWidth <= node.clientWidth + 1')

    def interior():
        script = """
          import { findInteriorRoute } from './scripts/fixtures/mosaicInteriorRoute.mjs';
          import { interiorFor } from './src/game/mosaicInterior.js';
          console.log(findInteriorRoute(interiorFor(process.argv[1])));
        """
        moves = subprocess.check_output(['node', '--input-type=module', '-e', script, world],
                                        cwd=Path(__file__).resolve().parents[1], text=True).strip()
        assert moves and set(moves) <= set('URDLW')
        dialog = page.locator('.mb-interior')
        expect(dialog).to_be_visible()
        assert dialog.evaluate('p => p.scrollWidth <= p.clientWidth + 1')
        keys = dict(U='ArrowUp', D='ArrowDown', L='ArrowLeft', R='ArrowRight', W='e')

        def step(ch):
            if mobile:
                press(dialog.locator(f'[data-move="{ch}"]'))
            else:
                page.keyboard.press(keys[ch])

        def operation(name):
            press(dialog.locator(f'[data-room-op="{name}"]'))

        capture('interior')
        step(moves[0])
        expect(dialog).to_have_attribute('data-turn', '1')
        operation('undo')
        expect(dialog).to_have_attribute('data-turn', '0')
        step(moves[0])
        operation('reset')
        operation('pause')
        page.keyboard.press(keys[moves[0]])
        expect(dialog).to_have_attribute('data-turn', '0')
        operation('pause')
        operation('leave')
        expect(dialog).to_be_hidden()
        assert page.evaluate('__sceneQA.state().trialRun.next') == 1
        interact()
        expect(dialog).to_be_visible()
        for i,ch in enumerate(moves):
            step(ch)
            if i == len(moves)//2:
                capture('interior-mid')
        expect(dialog).to_have_attribute('data-turn', str(len(moves)))
        assert page.evaluate('__sceneQA.state().trialRun.next') == 1
        capture('interior-exit')
        if mobile:
            operation('exit')
        else:
            page.keyboard.press('e')
        expect(dialog).to_be_hidden()
        page.wait_for_function('''([id,n]) => __sceneQA.characterMissions.districtTrials[id]?.bestTurns===n''',
                               arg=[district,len(moves)])
        return len(moves)

    def workshop(mechanism, n):
        dialog = page.locator('.mosaic-workshop')
        expect(dialog).to_be_visible()
        expect(dialog).to_have_attribute('data-station', mechanism)
        assert dialog.evaluate('p => p.scrollWidth <= p.clientWidth + 1')
        if not n:
            page.keyboard.press('Escape')
            expect(dialog).to_be_hidden()
            assert not page.evaluate('id => __sceneQA.characterMissions?.districtTrials?.[id]', district)
            interact()
            expect(dialog).to_be_visible()
            page.keyboard.press('p')
            expect(dialog.locator('fieldset button').first).to_be_disabled()
            frozen = here()
            page.keyboard.press('ArrowLeft')
            page.wait_for_timeout(160)
            assert frozen == here()
            page.keyboard.press('p')
        capture('station-' + str(n))

        def command(verb, key):
            if mobile:
                press(dialog.locator('[data-operation="' + verb + '"]'))
            else:
                page.keyboard.press(key)

        if mechanism in ('optics', 'grid'):
            flips = ([1], [1, 3], [0, 3, 4, 5]) if mechanism == 'optics' else ([1, 3], [1, 2, 4], [0, 2, 3, 6])
            selected = 0
            for relay in flips[n]:
                if mobile:
                    press(dialog.locator(f'[data-switch="{relay}"]'))
                    continue
                while selected < relay:
                    command('right', 'ArrowRight')
                    selected += 1
                command('flip', 'e')
        elif mechanism == 'cart':
            for _ in range(n + 1):
                command('right', 'ArrowRight')
                page.wait_for_function("""() => /Freine maintenant|Brake now/.test(document.querySelector('.mosaic-workshop output').textContent)""",
                                       polling='raf')
                command('brake', 'e')
                page.wait_for_function("""() => /Pousse le chariot|Push the cart/.test(document.querySelector('.mosaic-workshop output').textContent)""",
                                       polling='raf')
            command('right', 'ArrowRight')
        elif mechanism == 'arms':
            for joint, count in enumerate([(4,), (-4,), (-3, 4)][n]):
                if joint:
                    command('select', 'q')
                for _ in range(abs(count)):
                    command('right', 'ArrowRight') if count > 0 else command('left', 'ArrowLeft')
            command('lock', 'e')
        elif mechanism == 'pulse':
            # Test the step mode without editing the clock or game state.
            mode = dialog.locator('[data-operation="mode"]')
            if not mobile:
                press(mode)
            expect(mode).to_have_attribute('aria-pressed', 'true')
            for beat in range(3 + n):
                for _ in range(8):
                    if any(f' {slot} · ' in dialog.locator('output').inner_text() for slot in (4, 5)):
                        break
                    command('advance', 'ArrowRight')
                else:
                    raise AssertionError('No playable beat in a full cycle')
                command('hit', 'e')
                if beat < 2+n:
                    for _ in range(6):
                        command('advance', 'ArrowRight')
        elif mechanism == 'jade':
            command('left', 'ArrowLeft') if n == 1 else command('right', 'ArrowRight')
            page.wait_for_function("""() => /Freine maintenant|Brake now/.test(document.querySelector('.mosaic-workshop output').textContent)""",
                                   polling='raf')
            command('brake', 'e')
        confirm = dialog.locator('[data-confirm]')
        expect(confirm).to_be_enabled()
        assert page.evaluate('__sceneQA.state().trialRun.next') == n
        if n == 2:
            capture('station-complete')
        press(confirm)
        expect(dialog).to_be_hidden()

    def streets():
        panel = page.locator('.street-menu')
        for variant in range(3):
            show_map()
            press(panel.locator('summary'))
            press(panel.locator('input'))
            button = panel.locator(f'[data-street="{variant}"]')
            expect(button).to_contain_text('◇')
            press(button)
            expect(plan).to_be_hidden()
            for n in range(3):
                if n:
                    show_map()
                    expect(plan.locator('[data-trial="street"]')).to_have_attribute('data-step', str(n))
                    press(plan.locator('[data-trial-walk]'))
                    expect(plan).to_be_hidden()
                for hit in range((1, 0, 2)[variant]):
                    page.wait_for_function('''hit => {
                        const {trialRun:r, destination} = __sceneQA.state();
                        return r && !destination && !!r.echo===!!hit && r.held>=r.trial.points[r.next].period*.7;
                    }''',arg=hit)
                    if n == 0:
                        capture(f'street-{variant}-{hit}')
                    interact()
                page.wait_for_function('''n => {
                    const state = __sceneQA.state();
                    return !state.destination && (!state.trialRun || state.trialRun.next===n+1);
                }''',arg=n)
            page.wait_for_function('''([id,mask]) => !__sceneQA.state().trialRun &&
                __sceneQA.characterMissions.streetEvents?.[id]===mask''',arg=[district, (2<<variant)-1])
            assert not page.evaluate('id => __sceneQA.characterMissions?.districtTrials?.[id]',district)
        show_map()
        press(panel.locator('summary'))
        expect(panel.locator('button')).to_have_count(3)
        assert all('◆' in text for text in panel.locator('button').all_text_contents())
        panel.scroll_into_view_if_needed()
        capture('street-seals')
        print(world, width, 'three street seals OK', flush=True)

    def depths_visit():
        # Obtain commands from the same reference solver as the route tests.
        # This process has no access to the page or its progression.
        script = """
          import { descentRoute } from './scripts/fixtures/descentRoute.mjs';
          import { sanctumRoute } from './scripts/fixtures/sanctumRoute.mjs';
          import { interiorFor } from './src/game/mosaicInterior.js';
          import { descentFor, enterDescent, descentMove } from './src/game/mosaicDescent.js';
          const room = interiorFor(process.argv[1]), plan = descentFor(room);
          let state = enterDescent(plan);
          const door = state.at;
          const steps = [...descentRoute(room)].map(key => {
            state = descentMove(plan, state, key);
            const { turn, level, life, at, energy, linked, boss } = state;
            return { key, turn, level, life, at, energy, linked, boss };
          });
          console.log(JSON.stringify({ steps, door, kit: plan.kit, title: plan.site.title, sanctum: sanctumRoute(room) }));
        """
        route = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script, world],
                                                  cwd=Path(__file__).resolve().parents[1], text=True))
        turns = len(route['steps'])
        assert route['steps'][-1]['boss'] == 0 and route['steps'][-1]['life'] > 0
        kit = route['kit'][int(mobile)]
        dialog = page.locator('dialog.mb-depth[open]')
        board = dialog.locator('canvas')
        entrance = plan.locator('[data-trial-depths]')
        suit = dialog.locator('[data-depth-suit]')
        keys = dict(U='ArrowUp', D='ArrowDown', L='ArrowLeft', R='ArrowRight', E='e', G='g', F='f', W='t')

        def check_atlas(done):
            summary = plan.locator('.mosaic-atlas-index summary')
            total = plan.locator('[data-depths-total]')
            press(summary)
            plan.locator('.mosaic-atlas-filters select').select_option('depths')
            expect(total).to_contain_text(f'{int(done)}/525')
            plan.locator('.mosaic-atlas-filters input').fill(world)
            expect(plan.locator(f'[data-atlas-district="{district}"]')).to_have_count(0 if done else 1)
            if done:
                total.scroll_into_view_if_needed()
                capture('depths-atlas')
            else:
                press(summary)

        def check_sanctums(won):
            summary=plan.locator('.mosaic-atlas-index summary')
            select=plan.locator('.mosaic-atlas-filters select')
            row=plan.locator(f'[data-atlas-district="{district}"] [data-sanctum-label]')
            if not won:
                press(summary)
                plan.locator('.mosaic-atlas-filters input').fill(world)
            select.select_option('sanctums')
            expect(row).to_have_count(0 if won else 1)
            select.select_option('camps')
            expect(row).to_have_count(0 if won else 1)
            if not won:
                expect(row).to_contain_text('6')
            select.select_option('crests')
            expect(row).to_have_count(1 if won else 0)
            total=plan.locator('[data-sanctum-total]')
            expect(total).to_contain_text(f'{int(won)}/525')
            if won:
                expect(row).to_contain_text('★ '+str(len(route['sanctum'])))
                total.scroll_into_view_if_needed()
                capture('sanctum-atlas')
            else:
                press(summary)

        def enter(revisit=False,resume=False):
            show_map()
            if resume:
                expect(plan.locator('[data-trial-sanctum]')).to_contain_text('6')
                check_sanctums(False)
            if not revisit:
                check_atlas(False)
            expect(entrance).to_have_count(1)
            expect(entrance).to_contain_text('★ ' + str(turns) if revisit else ('Nexus suit' if mobile else 'Tenue Nexus'))
            entrance.scroll_into_view_if_needed()
            if not revisit:
                capture('depths-entrance')
            press(entrance)
            expect(plan).to_be_hidden()
            if not revisit:
                page.wait_for_function("""() => {
                    const {trialRun:r, destination, player:p} = __sceneQA.state();
                    const d = Math.hypot(p.x-820,p.y-760);
                    return r?.depths && !!destination && d>20 && d<500;
                }""")
            page.wait_for_function("""({id,x,y}) => {
                const {trialRun:r, destination, player:p} = __sceneQA.state();
                if (!r?.depths || destination || r.next !== 1) return false;
                const point = r.trial.points[1];
                return point.id===id && point.x===x && point.y===y && Math.hypot(x-p.x,y-p.y)<3;
            }""", arg=p2)
            if not revisit:
                capture('depths-p2')
            interact()
            expect(dialog).to_be_visible()
            expect(dialog).to_have_attribute('data-depth-turn', '0')
            expect(dialog.locator('#depth-title')).to_have_text(route['title'][int(mobile)])
            assert dialog.evaluate('d => d.scrollWidth <= d.clientWidth + 1')
            expect(suit).to_have_count(int(revisit))

        def command(key):
            button = dialog.locator(f'[data-depth-action="{key}"]')
            expect(button).to_be_enabled()
            if mobile:
                press(button)
            else:
                page.keyboard.press(keys[key])

        def scout_pixels():
            # Read the explorer's tile once the React painting effect has run.
            return board.evaluate("""async (node, tile) => {
                await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
                const pixels = node.getContext('2d').getImageData(tile%13*64, Math.floor(tile/13)*64, 64, 64);
                return Array.from(new Uint32Array(pixels.data.buffer));
            }""", route['door'])

        def check_reward():
            page.wait_for_function("""([id,world,turns]) => {
                const progress = __sceneQA.characterMissions, entry = progress?.cityDepths?.[id];
                return entry?.world === world && entry?.best === turns && progress.cityOutfit?.suit === id;
            }""", arg=[district, world, turns])
            # This independent entrance must not advance the local errand.
            assert not page.evaluate('id => __sceneQA.characterMissions.districtTrials?.[id]', district)
            expect(suit).to_contain_text('Remove' if mobile else 'Retirer')
            expect(suit).to_contain_text(kit)
            expect(suit).to_contain_text('★ ' + str(turns))

        enter()
        frozen = here()
        plain = scout_pixels()
        assert len(set(plain)) > 8, 'Empty scout tile'
        capture('depths-annex')
        # Check touch hit testing on the actual 13 x 9 canvas, then undo.
        first = route['steps'][0]
        if mobile and first['key'] in 'UDLR':
            box = board.bounding_box()
            board.tap(position=dict(x=(first['at'] % 13 + .5) * box['width'] / 13,
                                    y=(first['at'] // 13 + .5) * box['height'] / 9))
        else:
            command(first['key'])
        expect(dialog).to_have_attribute('data-depth-turn', '1')
        press(dialog.locator('[data-depth-undo]'))
        expect(dialog).to_have_attribute('data-depth-turn', '0')
        command('W')
        expect(dialog).to_have_attribute('data-depth-turn', '1')
        press(dialog.locator('[data-depth-reset]'))
        expect(dialog).to_have_attribute('data-depth-turn', '0')
        press(dialog.locator('[data-depth-pause]'))
        expect(dialog.locator('.mc-frozen')).to_be_visible()
        page.keyboard.press(keys[first['key']])
        expect(dialog).to_have_attribute('data-depth-turn', '0')
        press(dialog.locator('[data-depth-pause]'))
        seen = {0}
        linked = False
        for expected in route['steps']:
            command(expected['key'])
            expect(dialog).to_have_attribute('data-depth-turn', str(expected['turn']))
            expect(dialog).to_have_attribute('data-depth', str(expected['level']))
            expect(dialog.locator('.mc-heading strong')).to_contain_text(str(expected['life']) + '/10')
            expect(dialog.locator('.md-stats span').first).to_contain_text(str(expected['energy']) + '/5')
            if expected['level'] not in seen:
                assert dialog.evaluate('d => d.scrollWidth <= d.clientWidth + 1')
                capture('depths-underground' if expected['level'] == 1 else 'depths-vault')
                seen.add(expected['level'])
            if expected['linked'] and not linked:
                expect(dialog.locator('output')).to_contain_text('Linked' if mobile else 'Enchaînement')
                linked = True
                capture('depths-linked')
        assert seen == {0, 1, 2} and linked
        assert here() == frozen, 'City clock or player moved during descent'
        assert not page.evaluate('id => __sceneQA.characterMissions?.cityDepths?.[id]', district)
        claim = dialog.locator('[data-depth-claim]')
        expect(claim).to_be_enabled()
        capture('depths-victory')
        if mobile:
            press(claim)
        else:
            page.keyboard.press('e')
        expect(claim).to_have_count(0)
        check_reward()
        capture('depths-equipped')
        press(dialog.locator('[data-depth-done]'))
        expect(dialog).to_be_hidden()
        page.wait_for_function('!__sceneQA.state().trialRun')
        capture('depths-street')

        # Remount the real scene with the fixture's parent-held checkpoint.
        # No game state is injected and no persistent/cloud save is involved.
        before = here()
        press(page.locator('#qa-unmount'))
        expect(page.locator('.mosaic-rpg-panel')).to_have_count(0)
        page.evaluate('window.__sceneQA.remount()')
        page.wait_for_function('id => __sceneQA.saved?.districtId === id && __sceneQA.snapshot()?.t > 12', arg=district)
        after = here()
        assert abs(after['x'] - before['x']) < .02 and abs(after['y'] - before['y']) < .02
        enter(revisit=True)
        check_reward()
        equipped = scout_pixels()
        assert equipped != plain, 'Suit missing on the explorer'
        capture('depths-restored')
        press(suit)
        expect(suit).to_contain_text('Wear' if mobile else 'Équiper')
        assert page.evaluate('__sceneQA.characterMissions.cityOutfit.suit') is None
        assert scout_pixels() == plain
        press(suit)
        check_reward()
        assert scout_pixels() == equipped
        press(dialog.locator('[data-sanctum-open]'))
        expect(dialog).to_have_attribute('data-sanctum-turn','0')
        for turn,order in enumerate(route['sanctum']):
            if turn == 6:
                press(dialog.locator('[data-sanctum-pause]'))
                press(dialog.locator('[data-sanctum-camp]'))
                expect(dialog).to_be_hidden()
                page.wait_for_function('!__sceneQA.state().trialRun')
                enter(revisit=True,resume=True)
                press(dialog.locator('[data-sanctum-open]'))
                expect(dialog).to_have_attribute('data-sanctum-turn','6')
                capture('sanctum-return')
            press(dialog.locator('[data-sanctum-action='+order+']'))
        press(dialog.locator('[data-sanctum-claim]'))
        crest=dialog.locator('[data-sanctum-wear]')
        expect(crest).to_be_enabled()
        assert page.evaluate('__sceneQA.characterMissions.cityOutfit.crest')==district
        capture('sanctum-crest')
        press(crest)
        assert page.evaluate('__sceneQA.characterMissions.cityOutfit.crest') is None
        press(crest)
        assert page.evaluate('__sceneQA.characterMissions.cityOutfit.crest')==district
        press(dialog.locator('[data-sanctum-done]'))
        expect(dialog).to_be_hidden()
        page.wait_for_function('!__sceneQA.state().trialRun')
        show_map()
        check_atlas(True)
        check_sanctums(True)
        print(world, width, lang, 'vault, remount, sanctum, crest and atlas OK', turns, kit, flush=True)

    def counter_visit(panel, record):
        script = """
          import { findGuardianRoute } from './scripts/fixtures/mosaicGuardianRoute.mjs';
          import { interiorFor } from './src/game/mosaicInterior.js';
          const room=interiorFor(process.argv[1]);
          console.log(JSON.stringify([false,true].map(expert=>findGuardianRoute(room,expert,'spark'))));
        """
        routes = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script, world],
                                                   cwd=Path(__file__).resolve().parents[1], text=True))
        show_map()
        press(panel.locator('[data-trial-counter]'))
        page.wait_for_function('''() => __sceneQA.state().trialRun?.counter && !__sceneQA.state().destination''')
        interact()
        dlg = page.locator('dialog.mb-counter[open]')
        expect(dlg).to_be_visible()
        expect(dlg.locator('[data-mc-start=expert]')).to_be_disabled()
        press(dlg.locator('[data-mc-talk=memory]'))
        capture('counter-memory')
        for mode, moves in zip(['normal','expert'],routes):
            press(dlg.locator('[data-mc-talk=tactic]'))
            press(dlg.locator(f'[data-mc-start={mode}]'))
            press(dlg.locator('[data-mc-pause]'))
            page.keyboard.press('ArrowUp')
            expect(dlg).to_have_attribute('data-round','0')
            press(dlg.locator('[data-mc-pause]'))
            capture('guardian-'+mode)
            for i,move in enumerate(moves):
                if mobile:
                    press(dlg.locator('[data-mc-move='+move+']'))
                else:
                    page.keyboard.press(dict(U='ArrowUp',L='ArrowLeft',R='ArrowRight',D='ArrowDown',E='e')[move])
                expect(dlg).to_have_attribute('data-round',str(i+1))
            press(dlg.locator('[data-mc-claim]'))
            expect(dlg).to_have_attribute('data-counter','shop')
            if mode=='normal':
                expect(dlg.locator('[data-mc-coins]')).to_have_attribute('data-mc-coins','4')
                for item in ['scarf','coat']:
                    press(dlg.locator('[data-mc-buy='+item+']'))
                expect(dlg.locator('[data-mc-coins]')).to_have_attribute('data-mc-coins','0')
                capture('guardian-outfit')
                press(dlg.locator('[data-mc-meet]'))
        expect(dlg.locator('[data-mc-coins]')).to_have_attribute('data-mc-coins','3')
        expect(dlg.locator('[data-mc-buy=orbit]')).to_be_disabled()
        press(dlg.locator('[data-mc-back]'))
        press(dlg.locator('[data-mc-back]'))
        expect(dlg).to_have_count(0)
        page.wait_for_function('''id => __sceneQA.characterMissions?.cityCounters?.[id]?.expert &&
            !__sceneQA.state().trialRun''', arg=district)
        save = page.evaluate('__sceneQA.characterMissions')
        assert save['districtTrials'][district] == record
        assert save['cityCounters'][district] == dict(normal=len(routes[0]),expert=len(routes[1]),world=world,owned=3)
        assert save['cityOutfit']['coat'] == save['cityOutfit']['scarf'] == district
        print(world, width, 'counter OK', save['cityCounters'][district], flush=True)

    def challenge():
        show_map()
        panel = plan.locator('[data-trial]')
        kind = panel.get_attribute('data-trial')
        panel.scroll_into_view_if_needed()
        expect(panel.locator('.trial-lights')).to_have_css('display', 'flex')
        assert panel.evaluate('p => p.scrollWidth <= p.clientWidth + 1')
        capture('trial')
        checklist = panel.locator('.trial-route:not(.street-menu)')
        press(checklist.locator('summary'))
        expect(checklist.locator('[aria-current=step]')).to_have_count(1)
        assert checklist.evaluate('p => p.scrollWidth <= p.clientWidth + 1')
        press(checklist.locator('summary'))
        press(panel.locator('[data-trial-start]'))
        expect(plan).to_be_hidden()
        total = page.evaluate('__sceneQA.state().trialRun.trial.points.length')
        mechanism = page.evaluate('__sceneQA.state().trialRun.trial.workshop')
        room_turns = None
        for n in range(total):
            if n:
                show_map()
                expect(panel).to_have_attribute('data-step', str(n))
                before = page.evaluate('JSON.stringify(__sceneQA.state().trialRun)')
                if n == 1:
                    page.wait_for_timeout(200)
                    assert before == page.evaluate('JSON.stringify(__sceneQA.state().trialRun)')
                press(panel.locator('[data-trial-walk]'))
                expect(plan).to_be_hidden()
            if n in [0,1] or (kind == 'motorball' and n == 11):
                page.wait_for_timeout(260)
                capture('trial-run-' + str(n))
            if kind in ('arches','errand'):
                page.wait_for_function('''n => {
                    const state = __sceneQA.state();
                    const point = state.trialRun.trial.points[n];
                    return !state.destination && Math.hypot(point.x-state.player.x, point.y-state.player.y) < 54;
                }''',arg=n)
                if n == 0:
                    capture('trial-action')
                    assert not page.evaluate('id => __sceneQA.characterMissions?.districtTrials?.[id]',district)
                interact()
                if mechanism:
                    workshop(mechanism, n)
                elif n == 1 and page.evaluate('!!__sceneQA.state().trialRun?.trial.interior'):
                    room_turns = interior()
            page.wait_for_function('''n => {
                const state = __sceneQA.state();
                return !state.destination && (!state.trialRun || state.trialRun.next===n+1);
            }''',arg=n)
            if n < total - 1:
                assert page.evaluate('__sceneQA.state().trialRun.next') == n + 1
        page.wait_for_function('''id => __sceneQA.characterMissions?.districtTrials?.[id] &&
            !__sceneQA.state().trialRun''',arg=district)
        record = page.evaluate('id => __sceneQA.characterMissions.districtTrials[id]',district)
        assert record['id'] == kind
        if kind == 'motorball':
            a,b,c = record['splits']
            assert 0 < a < b < c - 1000
        else:
            assert record['complete']
            if room_turns:
                assert record['bestTurns'] == room_turns
        capture('trial-finish')
        show_map()
        expect(panel).to_have_attribute('data-step', str(total))
        panel.scroll_into_view_if_needed()
        assert panel.evaluate('p => p.scrollWidth <= p.clientWidth + 1')
        expect(panel.locator('.trial-lights [data-lit=true]')).to_have_count(total)
        capture('trial-record')
        if room_turns:
            press(panel.locator('[data-trial-room]'))
            expect(plan).to_be_hidden()
            page.wait_for_function('''() => __sceneQA.state().trialRun?.roomOnly && !__sceneQA.state().destination''')
            assert page.evaluate('__sceneQA.state().trialRun.next') == 1
            interact()
            expect(page.locator('.mb-interior')).to_be_visible()
            page.keyboard.press('Escape')
            show_map()
            press(panel.locator('[data-trial-stop]'))
            assert page.evaluate('id => __sceneQA.characterMissions.districtTrials[id]',district)==record
        elif kind == 'arches':
            press(panel.locator('[data-arch="sun"]'))
            page.wait_for_function('''() => Math.hypot(__sceneQA.state().player.x - 205,
                __sceneQA.state().player.y - 550) < 1''')
            capture('arch-arrival')
        else:
            page.keyboard.press('Escape')
        expect(plan).to_be_hidden()
        if args.counter_only:
            assert room_turns, 'Select an itinerary with an interior at the second step'
            counter_visit(panel, record)
        print(world, width, 'challenge', kind, record, flush=True)

    def photo_hunt():
        show_map()
        panel = plan.locator('.mosaic-rally')
        if not panel.evaluate('p => p.open'):
            press(panel.locator('summary'))
        expect(panel.locator('[data-subject]')).to_have_count(3)
        expect(panel.locator('[data-save-triptych]')).to_have_count(0)
        subjects = panel.locator('[data-subject]').evaluate_all('els => els.map(el => el.dataset.subject)')
        assert len(set(subjects)) == 3
        for n, subject in enumerate(subjects):
            item = panel.locator(f'[data-subject="{subject}"]')
            expect(item).to_have_attribute('data-taken', 'false')
            if not item.locator('[data-shutter=true]').count():
                press(item.locator('button'))
                expect(choice).to_have_value('scenery/' + subject)
                expect(plan.locator('[data-map-scenery]')).to_have_attribute('data-map-scenery', subject)
                assert not page.evaluate('([id,k]) => __sceneQA.characterMissions?.cityPhotos?.[id]?.includes(k)', [district,subject])
                x,y = map(float, plan.locator('svg polyline').first.get_attribute('points').split()[-1].split(','))
                press(plan.locator(f'[data-map-walk="scenery/{subject}"]'))
                expect(plan).to_be_hidden()
                page.wait_for_function('''([x,y]) => {
                    const state = __sceneQA.snapshot();
                    return state && !state.destination && Math.hypot(x-state.player.x, y-state.player.y) < 3;
                }''', arg=[x,y], timeout=75000)
                show_map()
            expect(item.locator('[data-shutter=true]')).to_be_visible()
            press(item.locator('button'))
            expect(item).to_have_attribute('data-taken', 'true')
            assert page.evaluate('id => __sceneQA.characterMissions.cityPhotos[id]', district) == subjects[:n+1]
            assert plan.evaluate('node => node.scrollWidth <= node.clientWidth + 1')
        panel.scroll_into_view_if_needed()
        capture('photos')
        expect(plan.locator('[data-atlas-photos]')).to_have_attribute('data-atlas-photos', '3')
        with page.expect_download() as grab:
            press(panel.locator('[data-save-triptych]'))
        result = grab.value
        assert result.suggested_filename == district + '-triptyque.png'
        output = args.output / f'{district}-{width}-triptych.png'
        result.save_as(output)
        header = output.read_bytes()[:24]
        assert header[:4] == b'\x89PNG'
        assert (int.from_bytes(header[16:20], 'big'), int.from_bytes(header[20:24], 'big')) == (1400,600)
        press(plan.locator('.mosaic-atlas-index summary'))
        select = plan.locator('.mosaic-atlas-filters select')
        select.select_option('triptychs')
        card = plan.locator(f'[data-atlas-district="{district}"]')
        expect(card.locator('[data-photo-count]')).to_have_attribute('data-photo-count', '3')
        expect(plan.locator('[data-atlas-district]')).to_have_count(1)
        select.select_option('hunts')
        expect(card).to_have_count(0)
        page.keyboard.press('Escape')
        expect(plan).to_be_hidden()
        print(world, width, 'photos 3/3', subjects, flush=True)

    def travel(key, x, y):
        show_map()
        before = here()
        gate_closed = page.evaluate('__sceneQA.state().obstacles.some(o => o.id === "landmark-pass")')
        assert gate_closed == key.startswith('relay/'), (key, gate_closed)
        expect(plan.locator('.mosaic-plan-key .open')).to_have_count(0 if gate_closed else 1)
        lines = plan.locator('svg polyline')
        line_count = lines.count()
        if key.startswith('walk/'):
            keys = [stop['id'] for stop in notes] if notes else ['cascade', 'baths', 'lotus']
            press(plan.locator('.mosaic-walk-stops button').nth(keys.index(key.split('/')[1])))
            expect(choice).to_have_value(key)
        else:
            choice.select_option(key)
        go = plan.locator('[data-map-walk="' + key + '"]')
        expect(go).to_be_visible()
        if key.startswith('scenery/'):
            expect(plan.locator('.mosaic-plan-art')).to_be_visible()
            expect(plan.locator('[data-map-scenery]')).to_have_attribute('data-map-scenery', key.split('/')[1])
            expect(lines).to_have_count(6)
            assert plan.evaluate('node => node.scrollWidth <= node.clientWidth + 1')
            x, y = map(float, lines.first.get_attribute('points').split()[-1].split(','))
            plan.locator('.mosaic-plan-graphic').scroll_into_view_if_needed()
            capture('scenery')
        else:
            expect(lines).to_have_count(line_count + 2)
        if key == 'relay/relay-B':
            plan.locator('.mosaic-plan-graphic').scroll_into_view_if_needed()
            capture('plan')
            controls = plan.locator('.mosaic-survey-controls button')
            press(controls.first)
            art = plan.locator('.mosaic-plan-art')
            expect(art).to_be_visible()
            assert art.evaluate('''canvas => {
                const c = canvas.getContext('2d');
                const sample = c.getImageData(180, 80, 600, 260).data;
                return new Set(new Uint32Array(sample.buffer)).size > 32;
            }''')
            expect(lines).to_have_count(6)  # Four course legs and the outlined walking route
            capture('illustrated')
            press(controls.last)
            expect(plan.locator('.mosaic-plan-viewport')).to_have_attribute('data-zoom', 'true')
            assert plan.evaluate('node => node.scrollWidth <= node.clientWidth + 1')
            press(controls.last)
            press(controls.first)
            expect(art).to_have_count(0)
            expect(choice).to_have_value(key)
        assert here() == before, 'Map did not pause the simulation'
        press(go)
        expect(plan).to_be_hidden()
        page.wait_for_function('''([x,y]) => {
            const state = __sceneQA.snapshot();
            return state?.destination && Math.hypot(state.player.x-x, state.player.y-y) > 30;
        }''', arg=[before['x'], before['y']])
        page.wait_for_function('''([x,y]) => {
            const state = __sceneQA.snapshot();
            return state && !state.destination && Math.hypot(x-state.player.x, y-state.player.y) < 3;
        }''', arg=[x, y])
        after = here()
        assert after['t'] > before['t'] + 100, 'Expected a walk, not a jump to the destination'
        print(world, width, key, 'walked', after, flush=True)

    def interact():
        if mobile:
            press(page.locator('.mosaic-world-controls button').last)
        else:
            page.keyboard.press('e')

    try:
        query = urlencode(dict(mode='city', lang=lang, catalog='full', district=world))
        page.goto(args.url + '?' + query, wait_until='domcontentloaded')
        page.locator('.mosaic-rpg-canvas').wait_for()
        page.wait_for_function('''id => __sceneQA.saved?.districtId === id && __sceneQA.snapshot()?.t > 12''', arg=district)
        initial = here()
        assert (initial['x'], initial['y']) == (820, 760), initial
        capture('arrival')
        # Hide only the external fixture toolbar in the player-facing capture.
        toolbar = page.locator('.combat-qa-toolbar')
        toolbar.evaluate("el => el.style.visibility='hidden'")
        page.locator('.mosaic-rpg-panel').screenshot(path=args.output / f'{district}-{width}.jpg', quality=92)
        toolbar.evaluate("el => el.style.removeProperty('visibility')")
        # The toolbar toggles the same sessionPaused prop as the parent game.
        pause = page.locator('#qa-pause')
        press(pause)
        page.wait_for_timeout(200)
        frozen = here()
        page.keyboard.down('ArrowLeft')
        page.wait_for_timeout(260)
        page.keyboard.up('ArrowLeft')
        assert here() == frozen
        press(pause)
        page.wait_for_function('t => __sceneQA.snapshot().t > t + 3', arg=frozen['t'])
        assert here()['x'] == initial['x']
        if args.depths_only:
            depths_visit()
            assert not errors, errors
            return
        if args.street_only:
            streets()
            assert not errors, errors
            return
        if args.challenge or args.challenge_only or args.counter_only:
            challenge()
            if args.challenge_only or args.counter_only:
                assert not errors, errors
                return
        if args.photos:
            photo_hunt()
        for label, x, y in relays:
            travel('relay/relay-' + label, x, y)
            capture('relay-' + label)
            interact()
            page.wait_for_function('''([id,label]) => __sceneQA.characterMissions?.cityRelays?.[id]?.[label] === true''',
                                   arg=[district, label])
        if args.notes and story:
            show_map()
            press(plan.locator('[data-vista="horizon"]'))
            page.wait_for_function('''id => __sceneQA.characterMissions?.cityAtlas?.[id]?.includes('horizon')
                                      && !__sceneQA.snapshot().destination''', arg=district)
            show_map()
            press(plan.locator('.mosaic-atlas-index summary'))
            plan.locator('.mosaic-atlas-filters select').select_option('stories')
            plan.locator('.mosaic-atlas-filters input').fill(world)
            card = plan.locator(f'[data-atlas-district="{district}"]')
            expect(card.locator('.mosaic-arrival-story')).to_have_text(story[lang])
            expect(card.locator('.mosaic-arrival small')).to_have_attribute('data-open', 'true')
            expect(card.locator('canvas')).to_have_attribute('data-ready', 'true')
            card.scroll_into_view_if_needed()
            capture('story')
            page.keyboard.press('Escape')
            expect(plan).to_be_hidden()
        if args.notes and notes:
            for item in notes:
                travel('walk/' + item['id'], item['x'], item['y'])
                page.wait_for_function('''([id,stop]) => __sceneQA.characterMissions?.cityPromenades?.[id]?.includes(stop)''',
                                       arg=[district, item['id']])
            show_map()
            entries = plan.locator('.mosaic-walk-note')
            expect(entries).to_have_text([item['noteEn' if mobile else 'noteFr'] for item in notes])
            entries.first.scroll_into_view_if_needed()
            capture('notes')
            page.keyboard.press('Escape')
            expect(plan).to_be_hidden()
        if world == 'Naruto':
            for key, x, y in [('lotus', 1090, 1620), ('baths', 2540, 810), ('cascade', 2225, 416)]:
                travel('walk/' + key, x, y)
                page.wait_for_function('''([id,stop]) => __sceneQA.characterMissions?.cityPromenades?.[id]?.includes(stop)''',
                                       arg=[district, key])
                capture(key)
            show_map()
            expect(plan.locator('.mosaic-walk-stops strong')).to_contain_text('3/3')
            page.keyboard.press('Escape')
            expect(plan).to_be_hidden()
        if args.scenery:
            travel('scenery/' + ('bath' if world == 'Naruto' else 'outer-hall'), None, None)
            capture('at-scenery')
        travel('portal/back-' + district, 820, 910)
        interact()
        page.wait_for_function('''() => __sceneQA.saved?.districtId === 'threads' ''')
        assert (here()['x'], here()['y']) == (220, 700)
        capture('gallery')
        assert not errors, errors
        print(world, width, lang, 'pause, two relays, gate and portal OK', flush=True)
    except Exception:
        print(world, width, errors, page.evaluate('window.__sceneQA?.snapshot()?.player'), flush=True)
        capture('failure')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', required=True, help='Local URL of city-extinction.html without a query')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--world', action='append', help='Limit to these universes. Repeat for multiple districts.')
    parser.add_argument('--notes', action='store_true', help='Read a discovered lookout story or walk the three field notes in original worlds.')
    parser.add_argument('--scenery', action='store_true', help='Follow an illustrated route to a piece of scenery.')
    parser.add_argument('--photos', action='store_true', help='Walk to all three photo subjects and export the triptych.')
    parser.add_argument('--street-only', action='store_true', help='Complete three street events and verify seals.')
    parser.add_argument('--depths-only', action='store_true', help='Visit the annex, clear the vault, restore a suit, resume the sanctum and equip its crest.')
    parser.add_argument('--counter-only', action='store_true', help='Complete an interior route, both guardian duels and a shopping trip.')
    parser.add_argument('--challenge', action='store_true', help='Complete the local challenge and verify its record.')
    parser.add_argument('--challenge-only', action='store_true', help='Stop after verifying the local challenge record.')
    parser.add_argument('--profile', choices=('desktop', 'mobile', 'both'), default='both')
    options = parser.parse_args()
    worlds = districts()
    if options.world:
        unknown = set(options.world) - {entry[0] for entry in worlds}
        if unknown:
            parser.error('Unknown district(s): ' + ', '.join(sorted(unknown)))
        worlds = [entry for entry in worlds if entry[0] in options.world]
    if urlsplit(options.url).hostname not in {'localhost', '127.0.0.1', '::1'}:
        parser.error('Use a local fixture server')
    options.output.mkdir(exist_ok=True, parents=True)
    expect.set_options(timeout=12000)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=options.chromium)
        for name, profile in [('desktop', (1280, 760)), ('mobile', (390, 844))]:
            if options.profile not in (name, 'both'):
                continue
            for entry in worlds:
                walk(chromium, options, *entry, *profile)
        chromium.close()
