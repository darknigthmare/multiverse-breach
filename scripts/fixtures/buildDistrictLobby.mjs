// For browserFighterDistricts.py and browserSmashDistricts.py. These hooks
// apply to this isolated build only. Serve its output on loopback.
import { mkdtemp, realpath } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { build } from 'vite';

const base = await realpath(process.argv[2] || '/tmp');
if (base !== '/tmp' && !base.startsWith('/tmp/')) {
  throw new Error('Choose an existing temporary directory under /tmp');
}
const outDir = await mkdtemp(join(base, 'district-lobby-'));

function patch(code, match, replacement, id) {
  const result = code.replace(match, replacement);
  if (result === code) throw new Error('District fixture no longer matches ' + id);
  return result;
}

const observeLobby = {
  name: 'observe-district-lobby',
  enforce: 'pre',
  transform(code, id) {
    if (id.endsWith('/customBattleLobbyHarness.jsx')) {
      const roster = patch(code, /const heroes =[\s\S]*?const archive =/, `import { HEROES_DB as heroes } from '../../src/game/heroes.js';
const mode = new URLSearchParams(location.search).get('mode') || 'Tactics';
const unlockedHeroes = heroes.map(hero => hero.id);
const activeTeam = ['cloud_ff7'];
const archive =`, id);
      return patch(roster, 'playerTeamIds: activeTeam',
        'mode, playerTeamIds: activeTeam, opponentControl: "cpu", opponentTeamIds: ["isaac"], items: false', id);
    }
    const engine = id.match(/\/engine(Tactics|Fighter|Smash)\.js$/);
    if (engine) {
      return patch(code, 'this.width = width;', 'window.qa' + engine[1] + ' = this; this.width = width;', id);
    }
  }
};

await build({
  plugins: [observeLobby],
  logLevel: 'silent',
  build: {
    minify: false, copyPublicDir: false, outDir, emptyOutDir: false,
    rolldownOptions: { input: resolve('scripts/fixtures/custom-battle-lobby.html') }
  }
});
console.log(outDir);
