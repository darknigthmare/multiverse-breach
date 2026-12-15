import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "reef-names", universe: "Thalassa Mnémique", lead: "archive", recall: [2, 3],
    heroId: "neris_vale", name: "Neris Vale", place: createUniverseHubPlaces(),
    itemId: "thalassa_compas_mnemique", item: { name: t("Compas mnémique", "Mnemonic Compass") },
    source: "DLC/ThalassaMnemique/data/ocDlcPacks.js#neris_vale",
    sourceRefs: ["DLC/ThalassaMnemique/data/ocDlcPacks.js#neris_vale", "DLC/ThalassaMnemique/data/ocDlcPacks.js#thalassa_compas_mnemique",
      "DLC/ThalassaMnemique/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/ThalassaMnemique/data/mosaicCharacterMissions.js",
    title: t("Le nom du gué", "The crossing’s name"),
    premise: t("La marée mnémique efface le nom du gué sur les cartes de l’Archive de Sel.", "The mnemonic tide erases the crossing’s name from the Salt Archive charts."),
    request: t("Je veux que les gens du récif puissent encore rentrer.", "I want the reef families to find their way home."),
    dialogue: t("Le compas se souvient de leurs passages.", "The compass remembers their crossings."),
    clue: t("Son aiguille change de cap quand on lit les noms.", "Its needle turns when names are read aloud."),
    site: field("recover", point(1240, 825, "Sonde d’écho", "Echo probe"),
      t("Prendre la sonde au ponton.", "Collect the probe at the pier."),
      t("Deux voix donnent deux noms au même gué.", "Two voices name the same crossing differently."), "probe"),
    question: t("Quel souvenir suivre ?", "Whose memory should we follow?"),
    paths: [
      route("child", t("Écouter la voix de l’enfant.", "Listen to the child."),
        t("Le nom familier suit les pierres plates.", "The familiar name follows flat stones."),
        t("J’inscris son nom d’enfance en marge.", "I’ll add the childhood name in the margin."),
        point(1380, 570, "Conque", "Conch"),
        point(1300, 380, "Dalles", "Slabs"),
        point(505, 285, "Gué", "Crossing")),
      route("pilot", t("Écouter la navigatrice.", "Listen to the pilot."),
        t("Le nom d’usage suit le chenal profond.", "The working name follows the deep channel."),
        t("Les deux noms auront leur place sur la carte.", "Both names belong on the chart."),
        point(980, 790, "Bouée", "Buoy"),
        point(515, 775, "Chenal", "Channel"),
        point(550, 1000, "Phare", "Lighthouse"))
    ],
    refused: [t("Effacer les deux voix.", "Erase both voices."),
      t("Même le compas perdrait le nord.", "Even the compass would lose north.")]
  });
}
