export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-house-of-the-dead2", universe: "House of the Dead 2", lead: "commission", recall: [3, 1],
    heroId: "james_taylor_hotd2", name: "James Taylor",
    itemId: "house_of_the_dead_2_sigil", item: { name: t("Pistolet Cougar Inox", "Cougar Inox Handgun") },
    source: "DLC/HouseOfTheDead2/data/expandedUniverses.js#james_taylor_hotd2",
    sourceRefs: ["DLC/HouseOfTheDead2/data/expandedUniverses.js#james_taylor_hotd2", "DLC/HouseOfTheDead2/data/loreItemOverrides.js#Pistolet Cougar Inox", "src/game/mosaicPlaceProfiles.js#House of the Dead 2"],
    contentFile: "DLC/HouseOfTheDead2/data/mosaicCharacterMissions.js",
    title: t("Eaux mortes", "Dead waters"),
    premise: t("Les amarres cèdent.", "Moorings snap."),
    request: t("On hésite entre « Gondole du grand quai » et « Campanile des canaux ». Retrouve la bonne piste.", "We have two leads, Main quay gondola and Canal bell tower. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Amarres du ponton ».", "Use the exhibit to pick a lead first. Then head for Pier moorings."),
    clue: t("De la vase fraîche.", "Fresh mud."),
    site: field("secure", point(550, 1000, "Anneau du quai", "Dock ring"),
      t("Sécuriser « Anneau du quai » au repère « Amarres du ponton ».", "Secure the dock ring at Pier moorings."),
      t("« Anneau du quai » · La voie est sûre. Les deux itinéraires sont praticables.", "Dock ring · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Eaux mortes » ?", "Which lead should you follow for “Dead waters”?"),
    paths: [
      route("gondola", t("Sauver la gondole", "Save the gondola"),
        t("Itinéraire retenu. Rejoins « Auberge du retour », puis « Marché du chenal » et termine au repère « Gondole du grand quai ».", "Route chosen. Go to Inn on the return route, then Channel market and finish at Main quay gondola."),
        t("Deux civils embarquent.", "Two civilians board."),
        point(1480, 550, "Auberge du retour", "Inn on the return route"),
        point(1420, 790, "Marché du chenal", "Channel market"),
        point(980, 790, "Gondole du grand quai", "Main quay gondola")),
      route("campanile", t("Sonner l’alarme", "Ring the alarm"),
        t("Itinéraire retenu. Rejoins « Palais de la marée », puis « Café des marches » et termine au repère « Campanile des canaux ».", "Route chosen. Go to Tide palace, then Café by the steps and finish at Canal bell tower."),
        t("Le marché évacue.", "The market empties."),
        point(1300, 380, "Palais de la marée", "Tide palace"),
        point(820, 550, "Café des marches", "Café by the steps"),
        point(505, 285, "Campanile des canaux", "Canal bell tower"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Amarres du ponton » doit rester sûr.", "The route past Pier moorings must stay safe.")]
  });
}
