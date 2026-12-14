import { getPortalBoosterArt, PERMANENT_OC_BOOSTERS } from './portalBoosterCatalog.js';
import { normalizeCgSearch } from './cg/cgGallerySelection.js';

const nexus = 'Nexus de Convergence';
const permanent = new Set(PERMANENT_OC_BOOSTERS.flatMap(pack => pack.heroIds));
export const recruitName = (hero, lang) => typeof hero.name === 'string'
  ? hero.name : hero.name?.[lang] || hero.name?.fr || hero.id;

// Presence in a dossier does not imply a current rotation or a guaranteed draw.
export function journalRecruitmentRoutes({ heroes, unlockedHeroes, hiddenUniverses, disabledHeroes, completedStages }) {
  const owned = new Set(unlockedHeroes);
  const disabled = new Set(disabledHeroes);
  const hidden = new Set(hiddenUniverses);
  const visible = heroes.filter(hero => hero.id !== 'player_anchor'
    && !hidden.has(hero.universe) && !disabled.has(hero.id));
  const multiverse = completedStages.length >= 6
    && visible.some(hero => hero.universe !== nexus && !hero.campaignExclusive);
  const routes = new Map();
  for (const hero of visible) {
    if (owned.has(hero.id)) continue;
    if (hero.campaignExclusive) routes.set(hero.id, 'story');
    else if (permanent.has(hero.id) || multiverse || (hero.universe !== nexus && getPortalBoosterArt(hero.universe))) {
      routes.set(hero.id, 'recruit');
    }
  }
  return routes;
}

export function matchJournalWorlds(rows, metric, query, lang) {
  const match = normalizeCgSearch(query);
  if (!match) return rows;
  return rows.filter(row => normalizeCgSearch(row.name).includes(match)
    || row.targets.some(hero => (metric === 'heroes' || hero.art > 0) &&
      normalizeCgSearch(recruitName(hero, lang)).includes(match)));
}
