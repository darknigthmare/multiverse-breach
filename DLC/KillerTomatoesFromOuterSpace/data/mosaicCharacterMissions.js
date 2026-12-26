export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "crate-draft", universe: "Killer Tomatoes from Outer Space", lead: "exhibit", recall: [1, 2],
    heroId: "wilbur_tomatoes", name: "Wilbur Finletter",
    itemId: "killer_tomatoes_sigil", item: { name: t("Parachute de Finletter", "Finletter’s parachute") },
    source: "DLC/KillerTomatoesFromOuterSpace/data/expandedUniverses.js#wilbur_tomatoes",
    sourceRefs: ["DLC/KillerTomatoesFromOuterSpace/data/expandedUniverses.js#wilbur_tomatoes", "src/game/heroes.js#killer_tomatoes_sigil", "src/game/mosaicPlaceProfiles.js#Killer Tomatoes from Outer Space"],
    contentFile: "DLC/KillerTomatoesFromOuterSpace/data/mosaicCharacterMissions.js",
    title: t("Le vent tourne", "The wind turns"),
    premise: t("Toutes les étiquettes des cagettes se sont envolées.", "Every label has blown off the crates."),
    request: t("Remets la ventilation en marche et retrouve mon bordereau.", "Get the fan working and find my delivery slip."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Ventilateur d’extraction ».", "The display case holds a clue. Look for Extractor fan as well."),
    clue: t("Un coin de papier dépasse des suspentes.", "A paper corner sticks out of the shroud lines."),
    site: field("repair", point(470, 1020, "Extracteur bloqué", "Jammed extractor"),
      t("Réparer « Extracteur bloqué » au repère « Ventilateur d’extraction ».", "Repair the jammed extractor at Extractor fan."),
      t("Le courant d’air emporte une étiquette rouge.", "The draught carries a red label away.")),
    question: t("Quelle piste suivre pour « Le vent tourne » ?", "Which lead should you follow for “The wind turns”?"),
    paths: [
      route("glass", t("Suivre le papier vers la serre", "Follow the paper to the greenhouse"),
        t("Itinéraire retenu. Rejoins « Conduites verticales », puis « Tubes de contrôle » et termine au repère « Serre du laboratoire ».", "Route chosen. Go to Upright pipes, then Test tubes and finish at Laboratory greenhouse."),
        t("On a récupéré le numéro de rangée.", "We got the row number back."),
        point(1150, 1030, "Conduites verticales", "Upright pipes"),
        point(490, 550, "Tubes de contrôle", "Test tubes"),
        point(820, 550, "Serre du laboratoire", "Laboratory greenhouse")),
      route("harvest", t("Vérifier les cagettes", "Check the tomato crates"),
        t("Itinéraire retenu. Rejoins « Cuve à bulles », puis « Caisses croisillonnées » et termine au repère « Cagette de tomates ».", "Route chosen. Go to Bubbling tank, then Braced crates and finish at Tomato crate."),
        t("La dernière caisse portait ma signature.", "The last crate had my signature on it."),
        point(1510, 305, "Cuve à bulles", "Bubbling tank"),
        point(1480, 790, "Caisses croisillonnées", "Braced crates"),
        point(1300, 380, "Cagette de tomates", "Tomato crate"))
    ],
    refused: [t("Inverser le ventilateur", "Reverse the fan"),
      t("Le bordereau partirait dans les conduites.", "The slip would disappear down the pipes.")]
  });
}
