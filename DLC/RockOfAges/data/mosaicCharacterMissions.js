export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rock-of-ages", universe: "Rock of Ages", lead: "commission", recall: [3, 1],
    heroId: "rock_of_ages_sisyphus", name: "Sisyphus",
    itemId: "rock_of_ages_war_boulder", item: { name: t("Rocher de guerre", "War Boulder") },
    source: "DLC/RockOfAges/data/canonRosterWavePartK.js#Sisyphus",
    sourceRefs: ["DLC/RockOfAges/data/canonRosterWavePartK.js#Sisyphus", "DLC/RockOfAges/data/canonRosterWavePartK.js#War Boulder", "src/game/mosaicPlaceProfiles.js#Rock of Ages"],
    contentFile: "DLC/RockOfAges/data/mosaicCharacterMissions.js",
    title: t("Marbre roulant", "Rolling marble"),
    premise: t("Le décor dévale.", "Scenery rolls downhill."),
    request: t("On hésite entre « Fort du camp rouge » et « Fragment de marbre ». Retrouve la bonne piste.", "We have two leads, Red fort and Marble fragment. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Rocher du grand virage ».", "Use the exhibit to pick a lead first. Then head for Bend boulder."),
    clue: t("La pierre s’effrite.", "Stone crumbles."),
    site: field("secure", point(1120, 550, "Bloc instable", "Loose block"),
      t("Sécuriser « Bloc instable » au repère « Rocher du grand virage ».", "Secure the loose block at Bend boulder."),
      t("« Bloc instable » · La voie est sûre. Les deux itinéraires sont praticables.", "Loose block · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Marbre roulant » ?", "Which lead should you follow for “Rolling marble”?"),
    paths: [
      route("red", t("Renforcer le fort", "Fortify the walls"),
        t("Itinéraire retenu. Rejoins « Fronton de théâtre », puis « Gradins de carton » et termine au repère « Fort du camp rouge ».", "Route chosen. Go to Theatre pediment, then Cardboard stands and finish at Red fort."),
        t("Le siège tient.", "Walls stand."),
        point(765, 325, "Fronton de théâtre", "Theatre pediment"),
        point(1150, 1030, "Gradins de carton", "Cardboard stands"),
        point(1480, 550, "Fort du camp rouge", "Red fort")),
      route("bust", t("Recoller le marbre", "Mend the marble"),
        t("Itinéraire retenu. Rejoins « Trésor du virage », puis « Cyprès de décor » et termine au repère « Fragment de marbre ».", "Route chosen. Go to Treasure by the bend, then Scenery cypress and finish at Marble fragment."),
        t("Sisyphe repart.", "Sisyphus resumes."),
        point(1510, 305, "Trésor du virage", "Treasure by the bend"),
        point(1480, 790, "Cyprès de décor", "Scenery cypress"),
        point(550, 1000, "Fragment de marbre", "Marble fragment"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Rocher du grand virage » doit rester sûr.", "The route past Bend boulder must stay safe.")]
  });
}
