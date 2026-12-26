export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-jo-jos-bizarre-adventure", universe: "JoJo's Bizarre Adventure", lead: "exhibit", recall: [1, 2],
    heroId: "jotaro_kujo", name: "Jotaro Kujo",
    itemId: "stand_arrow", item: { name: t("Flèche de Stand", "Stand Arrow") },
    source: "DLC/JoJosBizarreAdventure/data/requestedUniverseWave.js#jotaro_kujo",
    sourceRefs: ["DLC/JoJosBizarreAdventure/data/requestedUniverseWave.js#jotaro_kujo", "DLC/JoJosBizarreAdventure/data/requestedUniverseWave.js#stand_arrow", "src/game/mosaicPlaceProfiles.js#JoJo's Bizarre Adventure"],
    contentFile: "DLC/JoJosBizarreAdventure/data/mosaicCharacterMissions.js",
    title: t("Sable immobile", "Still sand"),
    premise: t("Le patio perd neuf secondes.", "The patio loses nine seconds."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Sablier des neuf secondes ».", "Help me understand what is happening near Nine-second hourglass."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Sablier des neuf secondes ».", "The display case holds a clue. Look for Nine-second hourglass as well."),
    clue: t("La flèche reste suspendue.", "The arrow hangs still."),
    site: field("scan", point(820, 550, "Grain suspendu", "Floating grain"),
      t("Examiner « Grain suspendu » au repère « Sablier des neuf secondes ».", "Inspect the floating grain at Nine-second hourglass."),
      t("« Grain suspendu » · Le relevé confirme les deux pistes.", "Floating grain · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Sable immobile » ?", "Which lead should you follow for “Still sand”?"),
    paths: [
      route("minaret", t("Chronométrer la tour", "Time the tower"),
        t("Itinéraire retenu. Rejoins « Vase de cuivre », puis « Salle de la coupole » et termine au repère « Tour du patio ».", "Route chosen. Go to Copper vase, then Dome room and finish at Patio tower."),
        t("L’horloge rattrape Jotaro.", "The clock catches up."),
        point(765, 325, "Vase de cuivre", "Copper vase"),
        point(1300, 380, "Salle de la coupole", "Dome room"),
        point(410, 545, "Tour du patio", "Patio tower")),
      route("well", t("Observer le jet", "Watch the fountain"),
        t("Itinéraire retenu. Rejoins « Galerie fatimide », puis « Loggia de la cour » et termine au repère « Fontaine du patio ».", "Route chosen. Go to Fatimid gallery, then Courtyard loggia and finish at Patio fountain."),
        t("Les gouttes repartent.", "Drops resume."),
        point(610, 570, "Galerie fatimide", "Fatimid gallery"),
        point(1480, 550, "Loggia de la cour", "Courtyard loggia"),
        point(1150, 1030, "Fontaine du patio", "Patio fountain"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Grain suspendu ».", "Go back and check “Floating grain”.")]
  });
}
