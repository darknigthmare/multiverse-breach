export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-godzilla", universe: "Godzilla", lead: "exhibit", recall: [1, 2],
    heroId: "godzilla_1954", name: "Original Godzilla 1954",
    itemId: "oxygen_destroyer_trace", item: { name: t("Trace d’Oxygen Destroyer", "Oxygen Destroyer Trace") },
    source: "DLC/Godzilla/data/requestedUniverseWave.js#godzilla_1954",
    sourceRefs: ["DLC/Godzilla/data/requestedUniverseWave.js#godzilla_1954", "DLC/Godzilla/data/requestedUniverseWave.js#oxygen_destroyer_trace", "src/game/mosaicPlaceProfiles.js#Godzilla"],
    contentFile: "DLC/Godzilla/data/mosaicCharacterMissions.js",
    title: t("Évacuation côtière", "Coastal evacuation"),
    premise: t("Le rail vibre.", "Rails vibrate."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Balise de travaux ».", "Help me understand what is happening near Roadwork beacon."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Balise de travaux ».", "The display case holds a clue. Look for Roadwork beacon as well."),
    clue: t("Une onde arrive.", "A wave approaches."),
    site: field("beacon", point(490, 580, "Borne d’alerte", "Alarm post"),
      t("Poser « Borne d’alerte » au repère « Balise de travaux ».", "Place the alarm post at Roadwork beacon."),
      t("« Borne d’alerte » · Le signal est visible depuis les deux chemins.", "Alarm post · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Évacuation côtière » ?", "Which lead should you follow for “Coastal evacuation”?"),
    paths: [
      route("railcar", t("Évacuer la rame", "Clear the train"),
        t("Itinéraire retenu. Rejoins « Tour de télécommunications », puis « Boutique basse aux fenêtres éclairées » et termine au repère « Voiture de train urbain à l’arrêt ».", "Route chosen. Go to Communications tower, then Lit shop and finish at Stalled city train."),
        t("Le quai se vide.", "Platforms empty."),
        point(820, 550, "Tour de télécommunications", "Communications tower"),
        point(1300, 380, "Boutique basse aux fenêtres éclairées", "Lit shop"),
        point(505, 285, "Voiture de train urbain à l’arrêt", "Stalled city train")),
      route("tanker", t("Appeler les secours", "Call the rescuers"),
        t("Itinéraire retenu. Rejoins « Navette de réserve du sud », puis « Tour éventrée inclinée vers le carrefour » et termine au repère « Camion de secours orange ».", "Route chosen. Go to South backup shuttle, then Leaning tower and finish at Orange rescue truck."),
        t("Le camion démarre.", "The truck starts."),
        point(1150, 1030, "Navette de réserve du sud", "South backup shuttle"),
        point(1120, 550, "Tour éventrée inclinée vers le carrefour", "Leaning tower"),
        point(1480, 550, "Camion de secours orange", "Orange rescue truck"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Balise de travaux ».", "Witnesses need to see the signal from Roadwork beacon.")]
  });
}
