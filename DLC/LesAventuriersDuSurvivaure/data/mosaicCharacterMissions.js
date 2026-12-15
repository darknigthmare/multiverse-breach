import { createUniverseHubPlaces } from './mosaicUniversePlaces.js';

// Original City investigation in the reconstructed district. The archive
// display is a point of reference, not a requirement to own the item.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "bridge-soup", universe: "Les Aventuriers du Survivaure", lead: "archive", recall: [3, 2],
    heroId: "survivaure_rasmusen", name: "Ingénieur Thobias Rasmusen", place: createUniverseHubPlaces(),
    itemId: "survivaure_console_diagnostic", item: { name: t("Console de diagnostic", "Engineering Diagnostic Console") },
    source: "DLC/LesAventuriersDuSurvivaure/data/canonRosterWavePartC.js#survivaure_rasmusen",
    sourceRefs: ["DLC/LesAventuriersDuSurvivaure/data/canonRosterWavePartC.js#survivaure_rasmusen", "DLC/LesAventuriersDuSurvivaure/data/canonRosterWavePartC.js#survivaure_console_diagnostic",
      "DLC/LesAventuriersDuSurvivaure/data/mosaicUniversePlaces.js"],
    contentFile: "DLC/LesAventuriersDuSurvivaure/data/mosaicCharacterMissions.js",
    title: t("Soupe en passerelle", "Soup on deck"),
    premise: t("Le NHL2987 annonce le potage à chaque changement de cap.", "The NHL2987 announces soup at every course change."),
    request: t("Le capitaine a commandé un virage et reçu deux bols.", "The captain ordered a turn and got two bowls."),
    dialogue: t("Je viens de changer deux prises identiques.", "I just replaced two identical plugs."),
    clue: t("La console affiche la cantine comme poste de navigation.", "The console lists the mess as a navigation post."),
    site: field("repair", point(980, 790, "Interphone", "Intercom"),
      t("Rebrancher l’interphone.", "Reconnect the intercom."),
      t("Le cuisinier demande notre destination.", "The cook asks for our destination.")),
    question: t("Où envoyer la réponse ?", "Where should we send the reply?"),
    paths: [
      route("deck", t("Rappeler la passerelle.", "Call the bridge back."),
        t("Le cap s’affiche enfin en degrés.", "The heading finally reads in degrees."),
        t("Celsius, mais on progresse.", "Celsius, but we’re getting there."),
        point(990, 335, "Câble", "Cable"),
        point(1510, 305, "Écran", "Screen"),
        point(1300, 380, "Barre", "Helm")),
      route("mess", t("Confirmer la commande en cuisine.", "Confirm the order in the galley."),
        t("Toute la soute reçoit son repas.", "The whole hold gets lunch."),
        t("Et le capitaine son virage, bien chaud.", "And the captain gets his turn, piping hot."),
        point(1080, 1040, "Marmite", "Pot"),
        point(515, 775, "Chariot", "Trolley"),
        point(1240, 825, "Soute", "Hold"))
    ],
    refused: [t("Commander le dessert.", "Order dessert."),
      t("Le four commande les sas.", "The oven controls the airlocks.")]
  });
}
