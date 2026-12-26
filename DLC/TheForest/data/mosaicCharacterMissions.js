export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-forest", universe: "The Forest", lead: "exhibit", recall: [1, 2],
    heroId: "the_forest_eric_leblanc", name: "Eric LeBlanc",
    itemId: "the_forest_plane_axe", item: { name: t("Hache de l’avion", "Plane Axe") },
    source: "DLC/TheForest/data/canonRosterWavePartK.js#Eric LeBlanc",
    sourceRefs: ["DLC/TheForest/data/canonRosterWavePartK.js#Eric LeBlanc", "DLC/TheForest/data/canonRosterWavePartK.js#Plane Axe", "src/game/mosaicPlaceProfiles.js#The Forest"],
    contentFile: "DLC/TheForest/data/mosaicCharacterMissions.js",
    title: t("Valise orange", "Orange suitcase"),
    premise: t("Une valise bouge.", "A suitcase shifts."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Bagages abandonnés ».", "Help me understand what is happening near Lost luggage."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Bagages abandonnés ».", "The display case holds a clue. Look for Lost luggage as well."),
    clue: t("Le manche est humide.", "The handle feels damp."),
    site: field("beacon", point(550, 1000, "Fanion de survie", "Survival flag"),
      t("Poser « Fanion de survie » au repère « Bagages abandonnés ».", "Place the survival flag at Lost luggage."),
      t("« Fanion de survie » · Le signal est visible depuis les deux chemins.", "Survival flag · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Valise orange » ?", "Which lead should you follow for “Orange suitcase”?"),
    paths: [
      route("fort", t("Baliser le refuge", "Mark the shelter"),
        t("Itinéraire retenu. Rejoins « Pins du sentier », puis « Réserve de pieux » et termine au repère « Refuge des bois ».", "Route chosen. Go to Trail pines, then Stake store and finish at Woodland shelter."),
        t("Eric retrouve le camp.", "Eric finds camp."),
        point(1300, 380, "Pins du sentier", "Trail pines"),
        point(1150, 1030, "Réserve de pieux", "Stake store"),
        point(820, 550, "Refuge des bois", "Woodland shelter")),
      route("scout", t("Grimper au guet", "Climb the lookout"),
        t("Itinéraire retenu. Rejoins « Bûcher du refuge », puis « Palissade de la pente » et termine au repère « Poste de guet ».", "Route chosen. Go to Shelter woodpile, then Hillside fence and finish at Lookout post."),
        t("Une fumée apparaît.", "Smoke appears."),
        point(505, 285, "Bûcher du refuge", "Shelter woodpile"),
        point(1420, 790, "Palissade de la pente", "Hillside fence"),
        point(1510, 305, "Poste de guet", "Lookout post"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Bagages abandonnés ».", "Witnesses need to see the signal from Lost luggage.")]
  });
}
