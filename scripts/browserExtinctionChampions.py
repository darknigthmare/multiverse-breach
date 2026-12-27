"""Play the production Extinction scene with keyboard, mouse and its fixed-step clock.

Serve the compiled game and supply --url. This isolated browser profile seeds
only a completed onboarding and three playable Nexus residents. The observer
reads the scene for steering and assertions. Events never modify the run.
"""
import argparse
import json
import math
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright
from browserSceneServices import aim, state
from browserResidentViewmodels import prepare_fps_clock

MODES = ('extraction', 'last_signal', 'infestation', 'hunt')
KEY = 'multiverse_breach_save_v2'
ROSTER = ['player_anchor', 'arca_mirelle', 'arca_bastion']
OBSERVER = """()=>{
  window.__sceneQA={state:()=>{
    const n=document.querySelector('.extinction-panel');
    let f=n[Object.keys(n).find(k=>k.startsWith('__reactFiber$'))];
    while(f){
      let hook=f.memoizedState;
      while(hook){
        const v=hook.memoizedState?.current;
        if(v&&v.phase&&v.enemies&&'px' in v)return v;
        hook=hook.next;
      }
      f=f.return;
    }
  }};
}"""


def campaign(page, args, mode):
    mobile = args.mobile
    lang = 'en' if mobile else 'fr'
    save = dict(saveVersion=7, lang=lang, completedStages=[8801], hiddenUniverses=[],
                onboarding=dict(profileCreated=True, prologueCompleted=True, prologueStep=5, introSeen=True),
                unlockedHeroes=ROSTER, activeTeam=ROSTER, activityProgress=dict(
                    mosaicTutorial=dict(welcomeSeen=True, status='skipped')))
    page.add_init_script(f'if(!localStorage.getItem("{KEY}"))localStorage.setItem("{KEY}",{json.dumps(json.dumps(save))})')
    page.route('**/*', lambda r: r.continue_() if urlsplit(r.request.url).netloc == urlsplit(args.url).netloc else r.abort())
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror', lambda e: errors.append(e.stack))
    prefix = ('titan-' if args.titan else '') + mode + ('-mobile' if mobile else '') + ('-3d' if args.webgl else '')

    def shot(name):
        page.screenshot(path=args.output / f'{prefix}-{name}.png')

    def press(selector):
        b = page.locator(selector).first
        b.tap() if mobile else b.click()

    def advance(n=1):
        for _ in range(n):
            page.clock.fast_forward(96)

    def read():
        return page.evaluate('''() => {
          const s = window.__sceneQA.state();
          return { ...s.assault, z:s.jumpHeight, mode:s.runMode, layout:s.arena.layout,
            champion:s.enemies.find(e=>e.warden)?.warden, titan:s.enemies.find(e=>e.titan)?.titan,
            stage:s.siege?.phase, shattered:s.siege?.shattered,
            prisms:s.siege?.nodes.map(n=>({hp:n.hp,x:n.wx,y:n.wy,height:n.height,battery:n.battery})) };
        }''')

    def move(current, x, y, count):
        aim(page, current, x, y)
        page.keyboard.down('w')
        advance(count)
        page.keyboard.up('w')
        advance(2)

    def anchors():
        return page.evaluate("""() => {
          const s = window.__sceneQA.state();
          return { ...s.breach, blocks:s.arena.obstacles.filter(b => b.anchor).length,
            renderer:document.querySelector('.extinction-panel').dataset.fpsRendering };
        }""")

    def recover_cores():
        # Extraction waits for E after the first wave. Use this quiet interval
        # to test solid cover, break it with the plasma rifle and walk through.
        before = anchors()
        assert before['blocks'] == 2 and before['mode'] == 'signal', before
        for index, node in enumerate(before['nodes']):
            x, y = node['wx'], node['wy']
            distance = lambda s: math.hypot(s['px'] - x, s['py'] - y)
            aim(page, state(page), x, y)
            advance(2)
            shot(node['id'] + '-intact')
            for n in range(7):
                if not anchors()['nodes'][index]['hp']:
                    break
                key('Space')
                advance(4)
                if n == 0:
                    shot(node['id'] + '-hit')
            assert anchors()['blocks'] == 1 - index, anchors()
            shot(node['id'] + '-open')
            for _ in range(9):
                if anchors()['recovered'] > index:
                    break
                current = state(page)
                move(current, x, y, min(4, max(1, round(distance(current) / 1.25))))
            print('CORE', index + 1, 'ticks', state(page)['t'], 'distance', distance(state(page)), anchors(), flush=True)
            assert anchors()['recovered'] == index + 1
        advance(4)
        after = anchors()
        assert after['bonus'] and not after['blocks'], after
        assert state(page)['armor'] >= 35, state(page)['armor']
        assert '2/2' in page.locator('[data-fps-breach]').inner_text()
        assert after['renderer'] == ('webgl' if args.webgl else 'classic')
        shot('cores')

    key = page.keyboard.press
    try:
        page.goto(args.url, wait_until='domcontentloaded')
        press('[data-action=modes]')
        press('[data-mode=fps]')
        press(f'[data-variant={mode}]')
        page.locator('select[data-fps-starting-weapon]').select_option('plasma')
        if args.titan:
            page.locator('select[data-fps-encounter]').select_option('titan')
        if args.resonance:
            press('[data-fps-layout=resonance]')
        if args.webgl:
            page.locator('[data-fps-renderer]').select_option('webgl')
            page.wait_for_function('document.querySelector(".extinction-panel").dataset.fpsRendering==="webgl"')
        page.locator(f'[data-fps-warden={mode}]').evaluate('el=>el.scrollIntoView({block:"center"})')
        shot('brief')
        page.evaluate(OBSERVER)
        prepare_fps_clock(page)
        press('button[title*="Extinction Zone run"],button[title*="run Zone d Extinction"]')
        advance(2)
        canvas = page.locator('.fps-royale-canvas')
        canvas.focus()
        assert state(page)['weaponType'] == 'plasma'
        assert read()['mode'] == mode
        key('v')
        advance()
        assert state(page)['weaponType'] == 'pistol'
        key('b')
        advance(7)
        assert state(page)['weaponType'] == 'plasma'
        shot('start')
        prev = state(page)['t']
        press('.extinction-intel-button')
        advance(4)
        assert state(page)['t'] == prev
        key('Escape')
        canvas.focus()
        advance()
        if args.titan:
            prisms = read()['prisms']
            assert len(prisms) == 4 and len([n for n in prisms if n['height'] < 1]) == 2
            # Fire along one low battery before the Titan arrives. Preserve
            # the other flank to see it rise and collapse in the encounter.
            aim(page, state(page), prisms[0]['x'], prisms[0]['y'])
            for _ in range(5):
                if read()['shattered']:
                    break
                key('Space')
                advance(2)
            assert read()['shattered'] >= 1
            shot('arc')
        phases = set()
        for turn in range(500):
            s = state(page)
            a = read()
            if turn % 15 == 0 or s['phase'] == 'ended':
                print(mode, turn, 't', s['t'], 'wave', s['wave'], 'hp', s['hp'], 'kills', s['kills'],
                      'ammo', s['ammo'], 'phase', a['phase'], 'beacons', s['beacons'], 'dodges', a['dodges'],
                      round(s['px'], 1), round(s['py'], 1), flush=True)
            if s['phase'] == 'ended':
                break
            if mode != 'infestation' and s['skillCooldown'] == 0:
                key('Shift')
            targets = [e for e in s['enemies'] if e['hp'] > 0]
            if not targets and mode == 'extraction':
                if args.breach and not s['beacons'] and not anchors()['recovered']:
                    recover_cores()
                    continue
                beacon = next((e for e in s['loot'] if e['type'] == 'beacon' and not e.get('used')), None)
                if beacon:
                    d = math.hypot(s['px'] - beacon['wx'], s['py'] - beacon['wy'])
                    if d < 1.15:
                        key('e')
                        advance()
                    else:
                        move(s, beacon['wx'], beacon['wy'], min(4, max(1, round(d / 1.25))))
                    continue
            if not targets:
                advance()
                continue
            distance = lambda t: math.hypot(s['px'] - t['wx'], s['py'] - t['wy'])
            threat = a['pending']
            hit_in = threat['impact'] - s['t'] if threat else 999
            rift = any(distance(g) < g['r'] and g['timer'] < 34 for g in s['glitchZones'])
            if mode == 'infestation' and len(targets) == 1 and not targets[0].get('warden'):
                # Preserve one slow pursuer between waves. Run across the clear
                # central lane to dodge a locked target or an approaching rift.
                cache = next((e for e in s['loot'] if e.get('effect') == 'heal' and not e.get('used')), None)
                if hit_in < 26:
                    if s['protocols']['cooldowns'].get('defense', 0) == 0:
                        key('c')
                    # Step across the locked sight line rather than walking down it.
                    points = [(s['px'] + k * threat['dy'], s['py'] - k * threat['dx']) for k in [-2.5, 2.5]]
                    x, y = min(points, key=lambda pt: math.hypot(pt[0], pt[1] - 4.5))
                    move(s, x, y, 2)
                    advance(2)
                elif cache and s['hp'] < 105:
                    if distance(cache) < 1.15:
                        key('e')
                        advance()
                    else:
                        move(s, cache['wx'], cache['wy'], min(3, max(1, round(distance(cache) / 1.25))))
                elif rift or distance(targets[0]) < 2:
                    move(s, -2.45 if s['px'] > 0 else 2.45, 5.0, 3)
                else:
                    advance(3)
                continue
            drones = [e for e in targets if e['kind'] == 'Drone Protecteur']
            # In survival, clear close threats before the slower marksman.
            moving = [e for e in targets if e['kind'] != 'Sniper'] if mode == 'infestation' else []
            target = min(drones or moving or targets, key=distance)
            aim(page, s, target['wx'], target['wy'])
            if a['phase'] and a['phase'] not in phases:
                phases.add(a['phase'])
                assert a['champion'] == mode
                if args.titan:
                    assert a['titan'] == mode and a['stage'] == a['phase']
                    if a['phase'] == 3:
                        assert all(not n['hp'] if n['battery'] else n['height'] < 1 for n in a['prisms'])
                    print('TITAN', mode, a['phase'], a['prisms'], flush=True)
                advance(4)
                shot('phase' + str(a['phase']))
            if s['ammo'] == 0 and s['reserveAmmo']:
                key('r')
                advance(7)
                continue
            if s['protocols']['cooldowns'].get('defense', 0) == 0:
                key('c')
            if (mode != 'infestation' or len(targets) > 3) and s['protocols']['cooldowns'].get('secondary', 0) == 0:
                key('f')
            if s['protocols']['charge'] >= 100 and (mode != 'infestation' or len(targets) > 3):
                key('x')
            if a['z'] == 0 and (any(distance(g) < g['r'] and 4 < g['timer'] < 25 for g in s['glitchZones']) or (hit_in < 22 and (threat.get('jumpable') or threat['key'] in ['nova', 'quake']))):
                key('j')
            if s['ammo'] == 0 and not s['reserveAmmo'] and s['weaponType'] != 'pistol':
                key('v')
            if s['weaponType'] == 'pistol' and distance(target) > 1.8:
                move(s, target['wx'], target['wy'], 1)
            key('Space')
            advance(2)
        result = state(page)
        shot('result')
        assert result['result'] == 'victory', result['result']
        assert phases == {1, 2, 3}, phases
        assert not errors, errors
        if args.breach:
            assert anchors()['bonus'] and not anchors()['blocks']
        if mode == 'extraction':
            assert result['beacons'] == 3
        if mode == 'infestation':
            assert result['t'] == 3600 and read()['brood']
        print('SUCCESS', prefix, 'ticks', result['t'], 'kills', result['kills'], 'hp', result['hp'], flush=True)
    except Exception:
        shot('error')
        raise


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', required=True)
    parser.add_argument('--mode', choices=MODES, action='append')
    parser.add_argument('--mobile', action='store_true')
    parser.add_argument('--webgl', action='store_true')
    parser.add_argument('--titan', action='store_true', help='Face the Titan and shatter one prism')
    parser.add_argument('--resonance', action='store_true')
    parser.add_argument('--breach', action='store_true', help='Extract both cores in Nexus Resonance')
    parser.add_argument('--output', type=Path, default=Path('/tmp/extinction-champions'))
    parser.add_argument('--chromium', default=which('chromium'))
    args = parser.parse_args()
    if args.breach:
        args.resonance = True
        args.mode = ['extraction']
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium,
            args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] if args.webgl else ['--disable-gpu'])
        viewport = dict(width=390, height=844) if args.mobile else dict(width=1140, height=790)
        for mode in args.mode or MODES:
            page = browser.new_page(viewport=viewport, has_touch=True, reduced_motion='reduce')
            campaign(page, args, mode)
            page.close()
        browser.close()
