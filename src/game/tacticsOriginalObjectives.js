// These missions identify a single local commander. A one-entry origin
// list on an expanded stage is provenance, even when the encounter uses
// the second or third boss in the local catalogue.
export function isNativeTacticsSector(stage, field) {
  return !!field?.sectorRule && !stage.isCustomBattle
    && stage.universe === field.source.universe
    && (stage.stageKey || stage.contentStageId) === field.source.stageKey;
}

export function usesLocalTacticsRoster(stage, field) {
  if (stage.sourceUniverses?.length !== 1 || stage.sourceUniverses[0] !== stage.universe) return false;
  return isNativeTacticsSector(stage, field) || (!!field?.campaignQuorum && !stage.isCustomBattle
    && Number(stage.id) === field.campaignQuorum.mission && stage.universe === field.source.universe);
}

// State belongs to a single battle. Replaying a shared board starts with
// fresh seals, witnesses and gates. No campaign or preset data is mutated.
const square = s => String.fromCharCode(65 + s.x) + (s.y + 1);
const ordered = new Set(['decrees', 'locks']);

export class SectorObjective {
  constructor(engine) {
    this.rule = engine.battlefield.sectorRule;
    this.sites = engine.terrain.surfaces.filter(s => s.sectorSite).sort((a, b) => a.sectorSite - b.sectorSite);
    this.gates = engine.terrain.surfaces.filter(s => Number.isInteger(s.gateIndex));
    this.done = new Set();
    this.carriers = new Map();
    this.control = ['decrees', 'boilers'].includes(this.rule);
    this.manual = this.control || ['locks', 'glyphs', 'witnesses'].includes(this.rule);
  }

  gateOpen(engine, gate) {
    return gate.gateIndex % 2 === Math.floor(engine.alliedTurnsElapsed / 3) % 2;
  }

  goals(engine, actor = engine.activeUnit) {
    if (ordered.has(this.rule)) return this.sites.slice(this.done.size, this.done.size + 1);
    if (this.carriers.has(actor)) return this.gates.filter(gate => this.gateOpen(engine, gate));
    const travelling = new Set(this.carriers.values());
    return this.sites.filter(s => !this.done.has(s.sectorSite) && !travelling.has(s.sectorSite));
  }

  arrive(engine, actor, site) {
    if (!this.manual || this.control || !this.goals(engine, actor).includes(site)) return;
    if (this.rule === 'witnesses') {
      if (!this.carriers.has(actor)) {
        this.carriers.set(actor, site.sectorSite);
      } else {
        this.done.add(this.carriers.get(actor));
        this.carriers.delete(actor);
      }
    } else {
      this.done.add(site.sectorSite);
    }
    engine.objectiveEvents++;
    engine.updateTacticsObjective();
  }

  update(engine, endTurn) {
    if (!this.manual) return false;
    // A fallen carrier's witness returns to the original refuge.
    for (const actor of this.carriers.keys()) if (actor.currentHp <= 0) this.carriers.delete(actor);
    if (this.control && endTurn && engine.activeUnitType === 'hero') {
      const actor = engine.activeUnit;
      const site = this.goals(engine).find(s => s.id === actor?.surfaceId);
      if (site && actor.currentHp > 0 && !actor.terrainMotion) {
        this.done.add(site.sectorSite);
        engine.objectiveEvents++;
      }
    }
    engine.objectiveProgress = this.done.size;
    if (this.done.size >= engine.objectiveTarget) engine.completeBattle('victory');
    else if (this.rule === 'witnesses' && engine.alliedTurnsElapsed >= engine.battlefield.objectiveTurnLimit) {
      engine.completeBattle('defeat');
    }
    return true;
  }

  hud(engine, lang) {
    const en = lang === 'en';
    const cells = this.goals(engine).map(square).join(' ');
    const n = this.done.size + 1;
    if (engine.battleResult === 'victory') {
      return [engine.battlefield.label[en ? 'en' : 'fr'], en ? 'Mission complete' : 'Mission accomplie'];
    }
    if (this.rule === 'witnesses') {
      const carrying = this.carriers.has(engine.activeUnit);
      const gates = this.gates.filter(g => this.gateOpen(engine, g)).map(square).join(' ');
      const remaining = engine.battlefield.objectiveTurnLimit - engine.alliedTurnsElapsed;
      const rotate = 3 - engine.alliedTurnsElapsed % 3;
      return [
        carrying ? (en ? 'Lead witness to ' : 'Guidez le témoin en ') + gates
          : cells ? (en ? 'Find witness at ' : 'Témoin à rejoindre en ') + cells
          : (en ? 'Guard the witnesses' : 'Protégez les témoins'),
        (en ? 'Gates ' : 'Portes ') + gates + ' · ↻ ' + rotate + ' · ' + remaining + (en ? ' turns' : ' tours')
      ];
    }
    if (this.rule === 'airlock') {
      const rover = engine.escortUnit;
      return [en ? 'Move civilians to J5' : 'Guidez les civils en J5',
        (en ? 'Stay beside the rover · ' : 'Longez le rover · ') + square({ x: rover.gridX, y: rover.gridY })];
    }
    if (this.rule === 'scales' || this.rule === 'roots') {
      const labels = this.rule === 'scales'
        ? en ? ['Feather', 'Heart', 'Ledger'] : ['Plume', 'Cœur', 'Registre']
        : en ? ['Crown', 'Trunk', 'Stump'] : ['Cime', 'Tronc', 'Souche'];
      return [this.rule === 'scales' ? en ? 'Protect all three relics' : 'Protégez les trois reliques'
        : en ? 'Defend all three roots' : 'Défendez les trois racines',
        engine.protectedArtifacts.map((a, i) => labels[i] + ' ' + Math.ceil(100 * a.hp / a.maxHp) + '%').join('  ')];
    }
    const hint = (en ? 'End turn at ' : 'Finissez le tour en ') + cells;
    switch (this.rule) {
      case 'boilers': return [en ? 'Reclaim three boilers' : 'Reprenez trois chaudières', hint];
      case 'decrees': return [(en ? 'Decree ' : 'Décret ') + n + (n === 2 || n === 3 ? en ? ' · Upper' : ' · Haut' : en ? ' · Lower' : ' · Bas'), hint];
      case 'locks': return [(en ? 'Step on lock ' : 'Rejoignez le verrou ') + n + ' · ' + cells,
        en ? 'Follow the clock from 1 to 6' : 'Suivez le cadran de 1 à 6'];
      case 'glyphs': return [en ? 'Step on any three glyphs' : 'Rejoignez trois glyphes au choix', cells];
    }
  }

  drawMarker(engine, ctx, surface, point, active) {
    const site = surface.sectorSite;
    const gate = Number.isInteger(surface.gateIndex);
    if (!site && !gate) return;
    const artifact = engine.protectedArtifacts.find(a => a.surfaceId === surface.id);
    const open = gate ? this.gateOpen(engine, surface) : active;
    const done = this.done.has(site);
    const carrying = this.rule === 'witnesses' && [...this.carriers.values()].includes(site);
    const label = artifact ? site + ' · ' + artifact.hp : gate ? open ? '↗' : '×'
      : done ? '✓' : carrying ? '→' : String(site);
    ctx.save();
    ctx.translate(point.x, point.y - 8 * engine.cameraZoom);
    const width = artifact ? 49 : 19;
    ctx.fillStyle = this.rule === 'decrees' && open ? '#992d33' : '#0d1428';
    ctx.fillRect(-width / 2, -8, width, 16);
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = done || carrying ? '#8dffe4' : open ? '#ffe381' : '#a0aec0';
    ctx.fillText(label, 0, 4);
    if (artifact) {
      ctx.fillStyle = artifact.hp / artifact.maxHp > .3 ? '#69ffe0' : '#ff755f';
      ctx.fillRect(-width / 2, 7, width * artifact.hp / artifact.maxHp, 3);
    }
    ctx.restore();
  }
}

// The vehicle has its own silhouette and never borrows a hero portrait.
export function drawCivilianRover(ctx, actor, scale) {
  ctx.save();
  ctx.translate(actor.x, actor.y);
  ctx.scale(scale * actor.facing, scale);
  ctx.fillStyle = '#243348';
  ctx.fillRect(-24, -22, 48, 16);
  ctx.fillStyle = '#f0e4c6';
  ctx.fillRect(-21, -24, 44, 13);
  ctx.fillRect(-15, -33, 30, 12);
  ctx.fillStyle = '#23a9b0';
  ctx.fillRect(-11, -30, 22, 9);
  ctx.fillStyle = '#e8503d';
  ctx.fillRect(-21, -17, 44, 3);
  for (const x of [-15, 0, 15]) {
    ctx.fillStyle = '#141d2f';
    ctx.fillRect(x - 6, -10, 12, 10);
    ctx.fillStyle = '#8ea5b0';
    ctx.fillRect(x - 3, -8, 6, 6);
  }
  ctx.restore();
}
