// Test-only Vite page. Not an application entry point or a production debug hook.
import React, { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import GameCanvas from '../../src/components/GameCanvas.jsx';
import { EngineRpg } from '../../src/game/engineRpg.js';
import { getOcCampaignMission } from '../../src/game/ocCampaign.js';
import { getExpandedStages } from '../../src/game/expandedUniverses.js';
import { HEROES_DB } from '../../src/game/heroes.js';
import { wardrobeEntryId } from '../../src/game/wardrobe.js';
import '../../src/index.css';
import './combatHarness.css';

const audit = { engine: null, results: [], updates: 0 };
window.__rpgAudit = audit;
const original = EngineRpg.prototype.update;
EngineRpg.prototype.update = function (...args) {
  audit.engine = this;
  audit.updates++;
  return original.apply(this, args);
};
const eventName = new URLSearchParams(location.search).get('events');
const withEvent = eventName !== null;
const mission = new URLSearchParams(location.search).get('mission');
const nexus = mission && getOcCampaignMission(mission);
const campaign = mission && (nexus?.mode === 'RPG' ? nexus
  : getExpandedStages().find(stage => stage.stageKey === mission && stage.mode === 'RPG'));
if (mission && !campaign) throw new Error('Unknown RPG mission: ' + mission);
const team = campaign && !nexus && !campaign.districtSuture ? HEROES_DB.filter(hero => hero.universe === campaign.universe).map(hero => hero.id)
  : ['player_anchor', 'arca_mirelle', 'arca_bastion'];
// A saved selection can survive a missing right. Exercise both cases through
// the same GameCanvas path as a regular campaign launch.
const outfit = new URLSearchParams(location.search).get('outfit');
const actor = outfit && HEROES_DB.find(hero => hero.id === team[0]);
const right = actor && wardrobeEntryId(actor, 'original-convergence');
const inventory = right && outfit === 'owned' ? [right] : [];
const heroSkins = right ? { [actor.id]: right } : {};
const eventItems = eventName === 'rhythm' ? { seyra_tal: 'evt_bit_trip_perfect_chain' }
  : !withEvent ? {} : mission === 'alien_pale_lattice'
  ? { seyra_tal: 'alien_concordat_unbroken' }
  : { arca_mirelle: 'evt_re_cure' };
const enemy = { name: 'QA target', id: 'qa-target', hp: 500, atk: 5, def: 0, spd: 1, color: '#888888', universe: 'Nexus de Convergence' };
const stage = { id: 'qa-rpg-lifecycle', name: 'RPG synthetic fixture', universe: 'Nexus de Convergence', mode: 'RPG', disableItems: !withEvent,
  customBattle: { singleRoster: true, opponentControl: 'p2', enemyData: { customRoster: [enemy], monsters: [enemy], bosses: [], worldBoss: null } } };
export function Harness() {
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(true);
  const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
  return <>
    {!campaign && <header className="combat-qa-toolbar" style={{ padding: 12 }}>
      <span>QA: synthetic RPG fixture, production controls and renderer. </span>
      <button id="qa-pause" type="button" onClick={() => setPaused(value => !value)}>QA pause</button>
      <button type="button" onClick={() => setMounted(false)}>QA unmount</button>
    </header>}
    {mounted && <GameCanvas lang={lang} playerProfile={{ name: 'QA Anchor' }} activeTeam={team} stage={campaign || stage}
      heroLevels={{}} equippedGear={{}} equippedEventItems={eventItems} heroTalents={{}} heroSkins={heroSkins} inventory={inventory} completedStages={[]}
      sessionPaused={paused} onBattleEnd={(...result) => audit.results.push(result)} onSessionComplete={(...result) => audit.results.push(result)} />}
  </>;
}
createRoot(document.getElementById('root')).render(<StrictMode><Harness /></StrictMode>);
