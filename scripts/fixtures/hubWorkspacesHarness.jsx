import { NEXUS_TIDES } from '../../src/game/nexusTides.js';
// Actual production Hub and production catalogues. Only initial ownership and
// parent save state are prepared; actions use the ordinary Hub callbacks.
import React, { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import HubScreen from '../../src/components/HubScreen.jsx';
import { getQuarantinedCanonSprite } from '../../src/game/runtimeSpriteQuarantine.js';
import { nexusStandIn } from '../../src/game/nexusStandIns.js';
import { getHeroById, EQUIP_ITEMS_DB, EVENT_ITEMS_DB } from '../../src/game/heroes.js';
import { wardrobeInlays, wardrobeInsignia } from '../../src/game/wardrobe.js';
import { PROFILE_TITLE_CATALOG } from '../../src/game/universeUnlockables.js';
import '../../src/index.css';

const params = new URLSearchParams(location.search);
const lang = params.get('lang') === 'en' ? 'en' : 'fr';
document.documentElement.lang = lang;
const allowedTabs = ['inventory', 'shop', 'party', 'roster', 'codex', 'anchorProfile', 'admin', 'fighter'];
const initialTab = allowedTabs.includes(params.get('tab')) ? params.get('tab') : 'inventory';
const owned = params.get('owned') === 'none' ? [] : ['player_anchor', 'arca_mirelle', 'arca_bastion', 'arca_nova', 'cloud_ff7'];
const sample = params.get('palette');
if (['masterchief', 'arca_nova', 'nyra_vale', 'dallas', 'cortana_fragment'].includes(sample)
    || NEXUS_TIDES.some(outfit=>outfit.heroId===sample)
    || (sample && nexusStandIn(getQuarantinedCanonSprite(getHeroById(sample))))) {
  const pos = owned.indexOf(sample);
  if (pos >= 0) owned.splice(pos, 1);
  owned.unshift(sample);
}
const relics = EQUIP_ITEMS_DB.slice(0, 4).map(item => item.id);
const events = Object.values(EVENT_ITEMS_DB).slice(0, 2).map(item => item.id);
const initialModel = {
  gold: 50000, breachShards: 400, eventTokens: params.get('funds') === 'empty' ? 0 : 120, unlockedHeroes: owned,
  heroLevels: sample ? { [sample]: Number(params.get('level')) || 1 } : {},
  activeTeam: owned.slice(0, 3), inventory: [...relics, ...events, ...(sample === 'masterchief' ? ['char_masterchief_atrium'] : [])],
  equippedGear: {}, equippedEventItems: {}, heroTalents: {}, heroSkins: {}, heroPalettes: {},
  activityProgress: {}, portalCollection: params.get('rewards') === 'owned' ? { profileTitles: PROFILE_TITLE_CATALOG.slice(0, 2).map(item => item.id) } : {}, publicProfile: {}, hiddenUniverses: [], disabledAssets: {}
};
if(sample && params.get('trim')==='expedition'){
  const option=wardrobeInlays(getHeroById(sample)).find(item=>item.key==='expedition');
  if(option)initialModel.inventory.push(option.right);
}
if(sample && params.get('trim')==='badge'){
  const option=wardrobeInsignia(getHeroById(sample))[0];
  if(option)initialModel.inventory.push(option.right);
}
const audit = { changes: [], launches: [], portalVisits: 0, initialTab, lang };
window.__hubQA = audit;

function Harness() {
  const [model, setModel] = useState(initialModel);
  const previousModel = useRef(initialModel);
  const setters = useMemo(() => Object.fromEntries(Object.keys(initialModel).map(key => [
    `set${key[0].toUpperCase()}${key.slice(1)}`,
    update => setModel(previous => {
      const value = typeof update === 'function' ? update(previous[key]) : update;
      return { ...previous, [key]: value };
    })
  ])), []);
  useEffect(() => {
    for (const key of Object.keys(initialModel)) {
      if (model[key] !== previousModel.current[key]) {
        audit.changes.push({ key, before: structuredClone(previousModel.current[key]), after: structuredClone(model[key]) });
      }
    }
    previousModel.current = model;
  }, [model]);
  audit.model = model;
  return <HubScreen lang={lang} initialTab={initialTab} {...model} {...setters}
    playerProfile={{ name: 'Ancre QA' }} completedStages={[]}
    audioSettings={{ muted: true, musicVolume: 0, sfxVolume: 0 }}
    onChangeAudioSetting={() => {}} onToggleMute={() => {}}
    onLaunchStage={stage => audit.launches.push(stage.id)}
    onGoToPortal={() => { audit.portalVisits++; }} />;
}
createRoot(document.getElementById('root')).render(<StrictMode><Harness /></StrictMode>);
