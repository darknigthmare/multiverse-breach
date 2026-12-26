export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-land-of-the-dead", universe: "Land of the Dead", lead: "exhibit", recall: [1, 2],
    heroId: "riley_denbo_lotd", name: "Riley Denbo",
    itemId: "land_of_the_dead_dead_reckoning", item: { name: t("Ciblage de Dead Reckoning", "Dead Reckoning Targeter") },
    source: "DLC/LandOfTheDead/data/expandedUniverses.js#riley_denbo_lotd",
    sourceRefs: ["DLC/LandOfTheDead/data/expandedUniverses.js#riley_denbo_lotd", "DLC/LandOfTheDead/data/expandedUniverses.js#Ciblage de Dead Reckoning", "src/game/mosaicPlaceProfiles.js#Land of the Dead"],
    contentFile: "DLC/LandOfTheDead/data/mosaicCharacterMissions.js",
    title: t("Convoi du quai", "Dock convoy"),
    premise: t("Le quai déborde.", "The dock overflows."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Camion blindé des quais ».", "Help me understand what is happening near Armoured dock truck."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Camion blindé des quais ».", "The display case holds a clue. Look for Armoured dock truck as well."),
    clue: t("La cible marche.", "The target walks."),
    site: field("secure", point(980, 790, "Blindage arrière", "Rear armour"),
      t("Sécuriser « Blindage arrière » au repère « Camion blindé des quais ».", "Secure the rear armour at Armoured dock truck."),
      t("« Blindage arrière » · La voie est sûre. Les deux itinéraires sont praticables.", "Rear armour · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Convoi du quai » ?", "Which lead should you follow for “Dock convoy”?"),
    paths: [
      route("cage", t("Lever la clôture", "Lift the fence"),
        t("Itinéraire retenu. Rejoins « Réserve du débarcadère », puis « Cuves du port » et termine au repère « Clôture du quai ».", "Route chosen. Go to Dockside drums, then Harbour tanks and finish at Dock fence."),
        t("Le camion passe.", "The truck crosses."),
        point(1480, 790, "Réserve du débarcadère", "Dockside drums"),
        point(1300, 380, "Cuves du port", "Harbour tanks"),
        point(1180, 580, "Clôture du quai", "Dock fence")),
      route("shacks", t("Embarquer les familles", "Help families aboard"),
        t("Itinéraire retenu. Rejoins « Pied de Fiddler’s Green », puis « Cargaison du quai » et termine au repère « Habitat de fortune ».", "Route chosen. Go to Base of Fiddler’s Green, then Pier cargo and finish at Makeshift housing."),
        t("Le camp se vide.", "Camp empties."),
        point(820, 550, "Pied de Fiddler’s Green", "Base of Fiddler’s Green"),
        point(700, 790, "Cargaison du quai", "Pier cargo"),
        point(505, 285, "Habitat de fortune", "Makeshift housing"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Camion blindé des quais » doit rester sûr.", "The route past Armoured dock truck must stay safe.")]
  });
}
