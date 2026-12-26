export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-28-days-later", universe: "28 Days Later", lead: "exhibit", recall: [1, 2],
    heroId: "jim_28dl", name: "Jim",
    itemId: "twenty_eight_days_later_machete", item: { name: t("Machette de Selena", "Selena’s machete") },
    source: "DLC/28DaysLater/data/expandedUniverses.js#jim_28dl",
    sourceRefs: ["DLC/28DaysLater/data/expandedUniverses.js#jim_28dl", "DLC/28DaysLater/data/expandedUniverses.js#Machette de Selena", "src/game/mosaicPlaceProfiles.js#28 Days Later"],
    contentFile: "DLC/28DaysLater/data/mosaicCharacterMissions.js",
    title: t("Le veilleur du pont", "The bridge watch"),
    premise: t("Un éclat traverse Westminster chaque nuit.", "A glint crosses Westminster each night."),
    request: t("Trouve qui appelle depuis la rive.", "Find out who’s signalling from the bank."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Rambarde du portillon ».", "The display case holds a clue. Look for Gate railing as well."),
    clue: t("Trois traits rayent la lame.", "Three lines score the blade."),
    site: field("recover", point(550, 1000, "Lanterne de secours", "Emergency lantern"),
      t("Récupérer « Lanterne de secours » au repère « Rambarde du portillon ».", "Collect the emergency lantern at Gate railing."),
      t("Le verre porte les mêmes rayures.", "The glass bears the same scratches."), "lamp"),
    question: t("Quelle piste suivre pour « Le veilleur du pont » ?", "Which lead should you follow for “The bridge watch”?"),
    paths: [
      route("clock", t("Éclairer le cadran", "Light the clock face"),
        t("Itinéraire retenu. Rejoins « Taxi abandonné », puis « Cabine du pont » et termine au repère « Tour de Westminster ».", "Route chosen. Go to Abandoned cab, then Bridge phone box and finish at Westminster tower."),
        t("La garde a répondu à minuit.", "The watch answered at midnight."),
        point(1150, 1030, "Taxi abandonné", "Abandoned cab"),
        point(620, 570, "Cabine du pont", "Bridge phone box"),
        point(505, 285, "Tour de Westminster", "Westminster tower")),
      route("bus", t("Inspecter le bus", "Inspect the bus"),
        t("Itinéraire retenu. Rejoins « Galerie du fleuve », puis « Réverbère du terminus » et termine au repère « Autobus immobilisé ».", "Route chosen. Go to Riverside gallery, then Terminus lamp and finish at Stranded double-decker bus."),
        t("Un passager attendait au dernier rang.", "A passenger was waiting in the back row."),
        point(1420, 550, "Galerie du fleuve", "Riverside gallery"),
        point(1300, 380, "Réverbère du terminus", "Terminus lamp"),
        point(990, 335, "Autobus immobilisé", "Stranded double-decker bus"))
    ],
    refused: [t("Briser la lampe", "Break the lamp"),
      t("Sans lumière, aucun signal.", "No light, no signal.")]
  });
}
