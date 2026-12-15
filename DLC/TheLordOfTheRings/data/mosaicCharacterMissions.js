import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "ash-path", universe: "The Lord of the Rings", lead: "field", recall: [1, 2],
    heroId: "aragorn_lotr", name: "Aragorn", place: createUniverseHubPlaces(),
    itemId: "lord_of_the_rings_mithril", item: { name: t("Cotte de mithril", "Mithril Mail") },
    source: "DLC/TheLordOfTheRings/data/expandedUniverses.js#aragorn_lotr",
    sourceRefs: ["DLC/TheLordOfTheRings/data/expandedUniverses.js#aragorn_lotr", "DLC/TheLordOfTheRings/data/expandedUniverses.js#lord_of_the_rings_mithril",
      "DLC/TheLordOfTheRings/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/TheLordOfTheRings/data/mosaicCharacterMissions.js",
    title: t("Fil d’argent", "Silver thread"),
    premise: t("Une trace de pas se perd dans les cendres du Mordor.", "A trail disappears in the ashes of Mordor."),
    request: t("Retrouve la piste avant que le vent tourne.", "Find the trail before the wind shifts."),
    dialogue: t("Une maille brille entre les pierres.", "A link glints between the stones."),
    clue: t("Les mailles de mithril sont bien plus fines.", "Mithril links are much finer."),
    site: field("secure", point(1300, 380, "Cairn renversé", "Fallen cairn"),
      t("Redresser le cairn.", "Set the cairn upright."),
      t("Une chaîne de pont sort de terre.", "A bridge chain emerges.")),
    question: t("Où passe l’ancien chemin ?", "Where does the old road run?"),
    paths: [
      route("ridge", t("Suivre les anneaux.", "Follow the links."),
        t("Le pont est tombé mais le col tient.", "The bridge fell but the pass holds."),
        t("La troupe passera en file.", "The company will walk single file."),
        point(1510, 305, "Chaîne", "Chain"),
        point(1240, 825, "Éboulis", "Scree"),
        point(1080, 1040, "Col", "Pass")),
      route("dust", t("Lire les traces sous le vent.", "Read the sheltered tracks."),
        t("Des sabots indiquent un gué.", "Hoofprints reveal a ford."),
        t("Les poneys arriveront avant nous.", "The ponies will arrive before us."),
        point(990, 335, "Repli", "Hollow"),
        point(515, 775, "Sillons", "Ruts"),
        point(410, 545, "Gué", "Ford"))
    ],
    refused: [t("Chercher une cotte.", "Look for a mail shirt."),
      t("La maille est trop large.", "The link is too wide.")]
  });
}
