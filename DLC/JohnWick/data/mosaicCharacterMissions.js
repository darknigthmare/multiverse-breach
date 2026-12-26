export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-john-wick", universe: "John Wick", lead: "commission", recall: [3, 1],
    heroId: "john_wick", name: "John Wick",
    itemId: "john_wick_combat_pistol", item: { name: t("Pistolet de combat de Wick", "Wick’s combat pistol") },
    source: "DLC/JohnWick/data/expandedUniverses.js#john_wick",
    sourceRefs: ["DLC/JohnWick/data/expandedUniverses.js#john_wick", "DLC/JohnWick/data/expandedUniverses.js#Pistolet de combat de Wick", "src/game/mosaicPlaceProfiles.js#John Wick"],
    contentFile: "DLC/JohnWick/data/mosaicCharacterMissions.js",
    title: t("Vestiaire treize", "Locker thirteen"),
    premise: t("Un client sort avec mon manteau.", "A guest walks out wearing my coat."),
    request: t("Retrouve le jeton.", "Recover the token."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Linge de l’étuve ».", "Use the exhibit to pick a lead first. Then head for Steam room linens."),
    clue: t("Une fibre rouge sous la garde.", "A red fibre under the guard."),
    site: field("secure", point(1510, 305, "Vestiaire ouvert", "Open locker"),
      t("Sécuriser « Vestiaire ouvert » au repère « Linge de l’étuve ».", "Secure the open locker at Steam room linens."),
      t("La doublure manque.", "The lining is missing.")),
    question: t("Quelle piste suivre pour « Vestiaire treize » ?", "Which lead should you follow for “Locker thirteen”?"),
    paths: [
      route("glass", t("Observer les miroirs", "Watch the mirrors"),
        t("Itinéraire retenu. Rejoins « Colonne du salon », puis « Mur d’eau » et termine au repère « Miroirs du salon ».", "Route chosen. Go to Lounge pillar, then Water wall and finish at Lounge mirrors."),
        t("Il recoud sa poche.", "He’s stitching his pocket."),
        point(1120, 550, "Colonne du salon", "Lounge pillar"),
        point(490, 550, "Mur d’eau", "Water wall"),
        point(990, 335, "Miroirs du salon", "Lounge mirrors")),
      route("recliner", t("Fouiller la banquette", "Search the bench"),
        t("Itinéraire retenu. Rejoins « Puits de lumière rouge », puis « Cascade du bassin sud » et termine au repère « Banquette de repos ».", "Route chosen. Go to Red skylight, then South cascade and finish at Lounge bench."),
        t("Le jeton roule sous le siège.", "The token rolls under the seat."),
        point(1300, 380, "Puits de lumière rouge", "Red skylight"),
        point(550, 1000, "Cascade du bassin sud", "South cascade"),
        point(1150, 1030, "Banquette de repos", "Lounge bench"))
    ],
    refused: [t("Faire du bruit", "Make noise"),
      t("Le client fuirait.", "The guest would flee.")]
  });
}
