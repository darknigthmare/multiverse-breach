import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "edge-coach", universe: "Final Fantasy XIII", lead: "archive",
    heroId: "sazh_ff13", name: "Sazh Katzroy", place: createUniverseHubPlaces(),
    itemId: "paradigm_shift_chip", item: { name: t("Puce de changement de paradigme", "Paradigm Shift Chip") },
    source: "DLC/FinalFantasyXIII/data/heroes.js#sazh_ff13",
    sourceRefs: ["DLC/FinalFantasyXIII/data/heroes.js#sazh_ff13", "DLC/FinalFantasyXIII/data/expandedUniverses.js#paradigm_shift_chip",
      "DLC/FinalFantasyXIII/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/FinalFantasyXIII/data/mosaicCharacterMissions.js",
    title: t("Le wagon sans quai", "The coach without a platform"),
    premise: t("À Hanging Edge, le plan du convoi de la Purge saute un wagon entier.", "At Hanging Edge the Purge train diagram skips a whole coach."),
    request: t("Depuis là-haut je vois deux rangées de vitres de plus. Tu peux compter les marques au sol ?", "From above I see two extra rows of windows. Can you count the marks on the ground?"),
    dialogue: t("La puce en vitrine est photographiée sur un ancien plan de Cocoon.", "The chip on display was photographed on an old map of Cocoon."),
    clue: t("Un pli du plan cache le raccord entre deux voies suspendues.", "A crease in the diagram hides the join between two suspended lines."),
    site: field("scan", point(1510, 305, "Relevé du viaduc", "Viaduct survey"),
      t("Comparer les numéros sous le viaduc.", "Compare numbers beneath the viaduct."),
      t("Les numéros reprennent à un sur la voie voisine. Le wagon est sur le second relevé.", "Numbering restarts at one on the next track. The second survey shows the coach.")),
    question: t("Où raccorder les relevés ?", "Where should the two surveys meet?"),
    paths: [
      route("windows", t("Longer les rangées de vitres.", "Follow the rows of windows."),
        t("Les reflets des vitres alignent les deux plans.", "The window reflections align both diagrams."),
        t("Avec ça, même d’en haut je vois où finit la rame.", "Now I can see the end of the train even from above."),
        point(1300, 380, "Rangée haute", "Upper row"),
        point(1380, 570, "Dernière vitre", "Last window")),
      route("platform", t("Descendre les quais numérotés.", "Walk the numbered platforms."),
        t("La marque au sol relie le wagon à la bonne voie.", "The floor marking links the coach to its track."),
        t("On garde les deux numéros. Il y a des noms derrière.", "We keep both numbers. There are names behind them."),
        point(990, 335, "Panneau", "Sign"),
        point(980, 790, "Quai un", "Platform one"),
        point(1080, 1040, "Raccord", "Join"))
    ],
    refused: [t("Effacer la seconde liste de voyageurs.", "Erase the second passenger list."),
      t("La numérotation recommence, pas les voyageurs.", "The numbers repeat. The passengers don’t.")]
  });
}
