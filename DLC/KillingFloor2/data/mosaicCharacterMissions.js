export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-killing-floor2", universe: "Killing Floor 2", lead: "exhibit", recall: [1, 2],
    heroId: "killing_floor_2_mr_foster_masque_a_gaz", name: "Mr Foster",
    itemId: "killing_floor_2_trader_pod", item: { name: t("Capsule du marchand", "Trader Pod") },
    source: "DLC/KillingFloor2/data/wardrobeOfficialR12.js#killing_floor_2_mr_foster_masque_a_gaz",
    sourceRefs: ["DLC/KillingFloor2/data/wardrobeOfficialR12.js#killing_floor_2_mr_foster_masque_a_gaz", "DLC/KillingFloor2/data/canonRosterWavePartJ.js#Trader Pod", "src/game/mosaicPlaceProfiles.js#Killing Floor 2"],
    contentFile: "DLC/KillingFloor2/data/mosaicCharacterMissions.js",
    title: t("Soldes de survie", "Survival sale"),
    premise: t("La boutique change d’adresse.", "The shop moves."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Cônes de balisage ».", "Help me understand what is happening near Traffic cones."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Cônes de balisage ».", "The display case holds a clue. Look for Traffic cones as well."),
    clue: t("Le compteur descend.", "Time runs down."),
    site: field("beacon", point(1150, 1030, "Signal marchand", "Trader signal"),
      t("Poser « Signal marchand » au repère « Cônes de balisage ».", "Place the trader signal at Traffic cones."),
      t("« Signal marchand » · Le signal est visible depuis les deux chemins.", "Trader signal · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Soldes de survie » ?", "Which lead should you follow for “Survival sale”?"),
    paths: [
      route("arcade", t("Ouvrir la galerie", "Open the mall"),
        t("Itinéraire retenu. Rejoins « Épave de voiture », puis « Café incendié » et termine au repère « Galerie marchande ».", "Route chosen. Go to Car wreck, then Burning café and finish at Shopping arcade."),
        t("Les provisions arrivent.", "Supplies arrive."),
        point(700, 790, "Épave de voiture", "Car wreck"),
        point(510, 550, "Café incendié", "Burning café"),
        point(820, 550, "Galerie marchande", "Shopping arcade")),
      route("bus", t("Marquer le bus", "Mark the bus"),
        t("Itinéraire retenu. Rejoins « Briques éparses », puis « Immeuble en feu » et termine au repère « Bus calciné ».", "Route chosen. Go to Scattered bricks, then Blazing apartment block and finish at Burnt-out bus."),
        t("Le vendeur embarque.", "The trader boards."),
        point(1450, 790, "Briques éparses", "Scattered bricks"),
        point(1510, 305, "Immeuble en feu", "Blazing apartment block"),
        point(1300, 380, "Bus calciné", "Burnt-out bus"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Cônes de balisage ».", "Witnesses need to see the signal from Traffic cones.")]
  });
}
