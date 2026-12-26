export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-war-of-the-worlds", universe: "War of the Worlds", lead: "exhibit", recall: [1, 2],
    heroId: "ray_wotw", name: "Ray Ferrier",
    itemId: "wotw_fuse", item: { name: t("Boîtier fusible mort", "Dead fuse box") },
    source: "DLC/WarOfTheWorlds/data/expandedUniverses.js#ray_wotw",
    sourceRefs: ["DLC/WarOfTheWorlds/data/expandedUniverses.js#ray_wotw", "DLC/WarOfTheWorlds/data/expandedUniverses.js#wotw_fuse", "src/game/mosaicPlaceProfiles.js#War of the Worlds"],
    contentFile: "DLC/WarOfTheWorlds/data/mosaicCharacterMissions.js",
    title: t("Dernier bac", "Last ferry"),
    premise: t("Le courant tombe à Bayonne.", "Bayonne loses power."),
    request: t("Organise le départ.", "Arrange departure."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Voiture de service ».", "The display case holds a clue. Look for Service car as well."),
    clue: t("Le fusible a fondu.", "The fuse melted."),
    site: field("repair", point(410, 545, "Feu de quai", "Dock light"),
      t("Réparer « Feu de quai » au repère « Voiture de service ».", "Repair the dock light at Service car."),
      t("Une lampe répond.", "One lamp answers.")),
    question: t("Quelle piste suivre pour « Dernier bac » ?", "Which lead should you follow for “Last ferry”?"),
    paths: [
      route("boat", t("Guider le pilote", "Guide the pilot"),
        t("Itinéraire retenu. Rejoins « Fret de la rive », puis « Ducs-d’Albe » et termine au repère « Bac à voitures ».", "Route chosen. Go to River freight, then Mooring posts and finish at Car ferry."),
        t("Le bac accoste.", "The ferry docks."),
        point(1420, 550, "Fret de la rive", "River freight"),
        point(1300, 380, "Ducs-d’Albe", "Mooring posts"),
        point(820, 550, "Bac à voitures", "Car ferry")),
      route("station", t("Rassembler les familles", "Gather families"),
        t("Itinéraire retenu. Rejoins « Poids lourd en attente », puis « Dernière berline » et termine au repère « Gare maritime ».", "Route chosen. Go to Waiting lorry, then Last sedan and finish at Ferry terminal."),
        t("La file avance ensemble.", "The line moves together."),
        point(700, 790, "Poids lourd en attente", "Waiting lorry"),
        point(1150, 1030, "Dernière berline", "Last sedan"),
        point(505, 285, "Gare maritime", "Ferry terminal"))
    ],
    refused: [t("Klaxonner", "Honk"),
      t("Les tripodes approchent.", "Tripods approach.")]
  });
}
