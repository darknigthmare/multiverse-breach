import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "springfield-solo", universe: "The Simpsons", lead: "archive",
    heroId: "lisa_simpson", name: "Lisa Simpson", place: createUniverseHubPlaces(),
    itemId: "simpsons_sax", item: { name: t("Saxophone baryton de Lisa", "Lisa’s baritone saxophone") },
    source: "DLC/TheSimpsons/data/heroes.js#lisa_simpson",
    sourceRefs: ["DLC/TheSimpsons/data/heroes.js#lisa_simpson", "DLC/TheSimpsons/data/expandedUniverses.js#simpsons_sax",
      "DLC/TheSimpsons/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/TheSimpsons/data/mosaicCharacterMissions.js",
    title: t("Le solo du bus", "The bus solo"),
    premise: t("À Springfield, le bus scolaire joue une note de saxophone en passant devant la centrale.", "In Springfield the school bus plays a saxophone note as it passes the plant."),
    request: t("Je répétais à la maison. Tout le monde dit pourtant m’avoir entendue au secteur 7-G.", "I was practising at home. Everyone says they heard me at sector 7-G."),
    dialogue: t("Écoute la note enregistrée près du saxophone.", "Listen to the note recorded beside the saxophone."),
    clue: t("La note se répète exactement au rythme du clignotant du bus.", "The note repeats exactly in time with the bus indicator."),
    site: field("repair", point(515, 775, "Panneau de l’arrêt", "Bus stop sign"),
      t("Redresser le panneau qui vibre au passage du bus.", "Straighten the sign that shakes as the bus passes."),
      t("Le panneau renvoie le son du moteur vers les fenêtres de la centrale.", "The sign echoes the engine noise towards the plant windows.")),
    question: t("Où faire écouter la différence ?", "Where can people hear the difference?"),
    paths: [
      route("school", t("Comparer les sons dans la cour d’école.", "Compare sounds in the schoolyard."),
        t("Les élèves distinguent le moteur du saxophone.", "The pupils can tell the engine from the saxophone."),
        t("Ils m’ont demandé de jouer un duo avec le bus.", "They asked me to play a duet with the bus."),
        point(410, 545, "Portail", "Gate"),
        point(505, 285, "Cour", "Yard")),
      route("plant", t("Suivre le bus jusqu’à la relève.", "Follow the bus to shift change."),
        t("À l’arrêt du moteur, la note disparaît.", "The note stops with the engine."),
        t("Papa vient de réclamer un rappel au chauffeur.", "Dad just asked the driver for an encore."),
        point(820, 550, "Carrefour", "Crossing"),
        point(1240, 825, "Navette", "Shuttle"),
        point(1380, 570, "Secteur 7-G", "Sector 7-G"))
    ],
    refused: [t("Confisquer le saxophone.", "Confiscate the saxophone."),
      t("Le bus continuera son solo demain matin.", "The bus will still play its solo tomorrow morning.")]
  });
}
