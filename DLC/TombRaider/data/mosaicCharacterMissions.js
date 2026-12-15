import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "valley-catalogue", universe: "Tomb Raider", lead: "field",
    heroId: "lara_croft_tr", name: "Lara Croft", place: createUniverseHubPlaces(),
    itemId: "jade_dragon", item: { name: t("Dragon de jade", "Jade dragon") },
    source: "DLC/TombRaider/data/expandedUniverses.js#lara_croft_tr",
    sourceRefs: ["DLC/TombRaider/data/expandedUniverses.js#lara_croft_tr", "DLC/TombRaider/data/expandedUniverses.js#jade_dragon",
      "DLC/TombRaider/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/TombRaider/data/mosaicCharacterMissions.js",
    title: t("L’étiquette déplacée", "The misplaced label"),
    premise: t("Dans la reconstruction de la Vallée perdue, une étiquette de jade désigne une pierre nue.", "In the Lost Valley reconstruction a jade label points to bare stone."),
    request: t("Deux relevés d’archives ont dû se croiser. Observe la roche avant de lire la vitrine.", "Two archive surveys may have crossed. Look at the rock before reading the display."),
    dialogue: t("Je cherche une trace de support dans la pierre sous la cascade.", "I’m looking for a stand’s imprint in the stone under the waterfall."),
    clue: t("Le dragon est une pièce d’une autre archive. Sa fiche ne mentionne jamais cette vallée.", "The dragon belongs to a separate archive. Its record never mentions this valley."),
    site: field("scan", point(410, 545, "Rocher lavé", "Washed stone"),
      t("Relever les creux sous la chute d’eau.", "Trace the hollows beneath the waterfall."),
      t("La surface ne porte que les stries régulières de l’eau.", "Only the regular grooves of water mark the surface.")),
    question: t("Comment corriger le relevé de la Cité ?", "How should the City survey be corrected?"),
    paths: [
      route("label", t("Rapporter la notice aux archives de la Cité.", "Return the label to the City archives."),
        t("La vitrine retrouve sa provenance séparée.", "The display recovers its separate provenance."),
        t("Une erreur de classement vaut mieux qu’une découverte inventée.", "I’ll take a filing error over an invented discovery."),
        point(505, 285, "Terrasse", "Terrace"),
        point(990, 335, "Bureau des cartes", "Map desk")),
      route("stone", t("Cartographier la pierre sous la cascade.", "Map the stone beneath the waterfall."),
        t("Le relevé indique désormais une formation naturelle.", "The survey now records a natural formation."),
        t("Le dessin de ces stries me servira pour la prochaine montée.", "The sketch of those grooves will help on my next climb."),
        point(515, 775, "Vasque", "Pool"),
        point(550, 1000, "Pied de chute", "Waterfall foot"),
        point(1080, 1040, "Terrasse basse", "Lower terrace"))
    ],
    refused: [t("Attribuer le dragon à la Vallée perdue.", "Assign the dragon to the Lost Valley."),
      t("Aucune trace ne relie ces deux archives.", "No evidence links these two records.")]
  });
}
