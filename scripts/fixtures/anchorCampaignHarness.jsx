// Test-only entry. Real campaign stages, prepared cosmetic ownership and event boundaries.
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/index.css';
import GameCanvas from '../../src/components/GameCanvas.jsx';
import { EngineRpg } from '../../src/game/engineRpg.js';
import { EngineTactics } from '../../src/game/engineTactics.js';
import { EngineSmash } from '../../src/game/engineSmash.js';
import { OC_CAMPAIGN_MISSIONS } from '../../src/game/ocCampaign.js';
import { getUniverseUnlockables } from '../../src/game/universeUnlockables.js';
import { resolveActiveHudTheme } from '../../src/game/cosmeticVisualAssets.js';

const query = new URLSearchParams(location.search);
const mode = query.get('mode') || 'RPG';
const stage = OC_CAMPAIGN_MISSIONS.find(entry => entry.mode === mode);
const { prototype } = { RPG: EngineRpg, Tactics: EngineTactics, Smash: EngineSmash }[mode];
const update = prototype.update;
const check = { engine: null, knockOut: false, results: [] };
window.__anchorCheck = check;
prototype.update = function (...inputs) {
  check.engine = this;
  const output = update.apply(this, inputs);
  if (check.knockOut) {
    const target = this.enemies.find(unit => unit.currentHp > 0);
    if (target) {
      target.currentHp = 0;
      check.knockOut = false;
    }
  }
  return output;
};
const world = 'Nexus de Convergence';
const items = getUniverseUnlockables(world);
const theme = { id: 'hud:' + world, universe: world };
const collection = { hudThemes: [theme], activeHudTheme: theme.id, customLoadout: {} };
for (const kind of ['introPose', 'koEffect', 'victoryPose', 'npcAssist']) {
  collection[kind + 's'] = [items[kind].id];
  collection.customLoadout[kind] = items[kind].id;
}
const hidden = query.has('reserve') ? [world] : [];
createRoot(document.getElementById('root')).render(
  <GameCanvas lang={query.get('lang') || 'fr'} playerProfile={{ name: 'Ancre' }}
    activeTeam={['player_anchor', 'arca_mirelle', 'arca_bastion']} stage={stage}
    heroLevels={{}} equippedGear={{}} equippedEventItems={{}} heroTalents={{}} heroSkins={{}}
    completedStages={[]} hiddenUniverses={hidden} hudTheme={resolveActiveHudTheme(collection, hidden)}
    anchorCollection={collection} onBattleEnd={() => {}}
    onSessionComplete={result => check.results.push(result)} />
);
