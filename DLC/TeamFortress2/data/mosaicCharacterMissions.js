export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-team-fortress2", universe: "Team Fortress 2", lead: "exhibit", recall: [1, 2],
    heroId: "team_fortress_2_scout", name: "Scout",
    itemId: "team_fortress_2_scattergun", item: { name: t("Scattergun", "Scattergun") },
    source: "DLC/TeamFortress2/data/expandedUniverses.js#Team Fortress 2",
    sourceRefs: ["DLC/TeamFortress2/data/expandedUniverses.js#Team Fortress 2", "DLC/TeamFortress2/data/signatureSourceWave2.js#Scattergun", "src/game/mosaicPlaceProfiles.js#Team Fortress 2"],
    contentFile: "DLC/TeamFortress2/data/mosaicCharacterMissions.js",
    title: t("Vent contraire", "Headwind"),
    premise: t("Les plans volent vers BLU.", "Plans are flying towards BLU."),
    request: t("Intercepte les papiers.", "Intercept the papers."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Éolienne de la cour ».", "The display case holds a clue. Look for Yard turbine as well."),
    clue: t("De l’encre rouge.", "Red ink."),
    site: field("recover", point(765, 325, "Rotor peint", "Painted rotor"),
      t("Récupérer « Rotor peint » au repère « Éolienne de la cour ».", "Collect the painted rotor at Yard turbine."),
      t("Le vent change.", "The wind shifts."), "rotor"),
    question: t("Quelle piste suivre pour « Vent contraire » ?", "Which lead should you follow for “Headwind”?"),
    paths: [
      route("barn", t("Rabattre vers RED", "Blow towards RED"),
        t("Itinéraire retenu. Rejoins « Pont de l’horloge », puis « Garage rouge » et termine au repère « Grange rouge ».", "Route chosen. Go to Clock bridge, then Red garage and finish at Red barn."),
        t("Dossier récupéré.", "Folder recovered."),
        point(820, 550, "Pont de l’horloge", "Clock bridge"),
        point(550, 1000, "Garage rouge", "Red garage"),
        point(505, 285, "Grange rouge", "Red barn")),
      route("factory", t("Glisser un faux", "Slip in a fake"),
        t("Itinéraire retenu. Rejoins « Quai bleu », puis « Réserve d’eau » et termine au repère « Entrepôt bleu ».", "Route chosen. Go to Blue dock, then Water store and finish at Blue warehouse."),
        t("BLU reçoit le menu.", "BLU gets the menu."),
        point(1340, 770, "Quai bleu", "Blue dock"),
        point(1120, 550, "Réserve d’eau", "Water store"),
        point(1300, 380, "Entrepôt bleu", "Blue warehouse"))
    ],
    refused: [t("Courir après", "Chase them"),
      t("Plus vite que le vent ?", "Faster than wind?")]
  });
}
