// Isolated movement fixture. Step a fixed number of real GameCanvas updates per
// keyboard action so captures are reproducible regardless of rendering speed.
import React from 'react';
import { createRoot } from 'react-dom/client';
import GameCanvas from '../../src/components/GameCanvas.jsx';
import { EngineSmash } from '../../src/game/engineSmash.js';
import { getOcCampaignMission } from '../../src/game/ocCampaign.js';
import '../../src/index.css';

const params = new URLSearchParams(location.search);
const stage = getOcCampaignMission(params.get('mission'));
const lang = params.get('lang') === 'en' ? 'en' : 'fr';
const audit = { left: 0, engine: null };
window.__meleeCourse = audit;
const update = EngineSmash.prototype.update;
EngineSmash.prototype.update = function (...args) {
  if (audit.engine !== this) {
    audit.engine = this;
    this.syncPreMatchFromServer(3000);
    this.preMatchReleaseCueMs = 0;
    const h = this.getActiveHero();
    h.x = this.arena.field.pads[0] * this.width;
    h.y = this.platforms[0].y;
  }
  if (audit.left > 0) {
    audit.left--;
    return update.apply(this, args);
  }
};
createRoot(document.getElementById('root')).render(
  <GameCanvas stage={stage} lang={lang} playerProfile={{ name: 'Ancre' }} activeTeam={['arca_mirelle']}
    heroLevels={{}} equippedGear={{}} equippedEventItems={{}} heroTalents={{}} heroSkins={{}}
    completedStages={[]} onBattleEnd={() => {}} />
);
