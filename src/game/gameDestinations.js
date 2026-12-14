// Routes choose an existing preparation screen. Only that screen can
// validate unlocks, assemble a team and start a session.
const route = (id, tab, fr, en, detailFr, detailEn, art, missionMode = null) => Object.freeze({
  id, tab, title: { fr, en }, detail: { fr: detailFr, en: detailEn },
  art: '/visuals/nexus/mode-' + id + '.webp', source: '/images/campaign-oc/' + art + '.png', missionMode
});

export const GAME_DESTINATIONS = Object.freeze([
  route('rpg', 'missions', 'RPG', 'RPG', 'Combats en équipe', 'Party battles', 'chapter-07-veyr-observatory-v1', 'RPG'),
  route('fighter', 'fighter', 'Combat', 'Fighter', 'Duels et relais', 'Duels and tags', 'chapter-02-origin-forge-v1'),
  route('tactics', 'missions', 'Tactique', 'Tactics', 'Batailles sur grille', 'Grid battles', 'chapter-03-black-ledger-v1', 'Tactics'),
  route('smash', 'missions', 'Mêlée', 'Melee', 'Arènes et plateformes', 'Platform battles', 'chapter-08-primordial-breach-v1', 'Smash'),
  route('fps', 'battleRoyale', 'Extinction', 'Extinction', 'Survie à la première personne', 'First-person survival', 'chapter-05-white-threshold-v1'),
  route('kart', 'race', 'Kart', 'Kart', 'Courses et chrono', 'Races and time trials', 'chapter-06-route-x-v1'),
  route('city', 'mosaicHub', 'Cité-Mosaïque', 'Mosaic City', 'Quartiers et quêtes', 'Districts and quests', 'chapter-01-atrium-v1'),
  route('custom', 'customBattle', 'Libre', 'Custom', 'Créer un affrontement', 'Create a battle', 'chapter-04-broken-portal-yard-v1')
]);

export function destinationNavigation(id) {
  const target = GAME_DESTINATIONS.find(item => item.id === id);
  if (!target) return null;
  if (!target.missionMode) return { activeTab: target.tab };
  return {
    activeTab: target.tab, missionScreen: 'modeMissions', missionWorkspaceView: 'missions',
    missionModeFilter: target.missionMode, directoryQuery: '', directoryStatus: 'all',
    briefingStageId: null, mediaFilter: 'all', selectedNarrativeArcId: null,
    selectedNarrativeGroupId: null, showMissionArchive: false
  };
}
